/**
 * exp16_wht5.js — 5-variable Walsh-Hadamard Transform for Paley graphs
 * =====================================================================
 * For each prime p ≡ 1 (mod 4):
 *  1. Enumerate 5-tuples (x,y,z,w,v) from V={2,...,p-1}, compute 20-bit signatures
 *  2. Apply WHT to get T_S for all 2^20 subsets S
 *  3. Compute S₅ orbits and orbit sums
 *  4. Polynomial fitting and residual analysis
 */

const fs = require('fs');

// ─── Utilities ───────────────────────────────────────────────────────────────

function modpow(base, exp, mod) {
    base = ((base % mod) + mod) % mod;
    let result = 1n, b = BigInt(base), e = BigInt(exp), m = BigInt(mod);
    while (e > 0n) {
        if (e & 1n) result = (result * b) % m;
        b = (b * b) % m;
        e >>= 1n;
    }
    return Number(result);
}

function decomposePrime(p) {
    for (let a = 1; a * a <= p; a += 2) {
        const rem = p - a * a;
        const b = Math.round(Math.sqrt(rem));
        if (b > 0 && b * b === rem && b % 2 === 0) {
            return { a, b, u: a * a - b * b };
        }
    }
    throw new Error(`Cannot decompose ${p}`);
}

// ─── S₅ Orbit Computation (done once) ────────────────────────────────────────

function computeS5Orbits() {
    const N = 1 << 20;

    // Edge pair (i,j) with i<j → bit index
    const edgePairs = [[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
    const pairToIdx = new Map();
    edgePairs.forEach(([a,b], idx) => pairToIdx.set(a * 5 + b, 10 + idx));

    function computeBitMap(sigma) {
        const bm = new Uint8Array(20);
        for (let i = 0; i < 5; i++) {
            bm[2*i] = 2*sigma[i];
            bm[2*i+1] = 2*sigma[i]+1;
        }
        for (let e = 0; e < 10; e++) {
            const [i, j] = edgePairs[e];
            const si = sigma[i], sj = sigma[j];
            const ni = Math.min(si, sj), nj = Math.max(si, sj);
            bm[10 + e] = pairToIdx.get(ni * 5 + nj);
        }
        return bm;
    }

    // Build lookup tables for two generators of S₅
    const gen1 = computeBitMap([1,2,3,4,0]); // 5-cycle
    const gen2 = computeBitMap([1,0,2,3,4]); // transposition (0 1)

    function applyPerm(s, bm) {
        let r = 0;
        for (let i = 0; i < 20; i++) {
            if (s & (1 << i)) r |= (1 << bm[i]);
        }
        return r;
    }

    // Build full perm tables for speed
    console.log('  Building S₅ permutation tables...');
    const table1 = new Int32Array(N);
    const table2 = new Int32Array(N);
    for (let s = 0; s < N; s++) {
        table1[s] = applyPerm(s, gen1);
        table2[s] = applyPerm(s, gen2);
    }

    // BFS to find orbits
    console.log('  Computing orbits via BFS...');
    const orbitOf = new Int32Array(N).fill(-1);
    const orbitSizes = [];
    const orbitReps = [];
    let numOrbits = 0;

    const queue = [];
    for (let s = 0; s < N; s++) {
        if (orbitOf[s] !== -1) continue;
        queue.length = 0;
        queue.push(s);
        orbitOf[s] = numOrbits;
        let front = 0;
        let minRep = s;
        while (front < queue.length) {
            const cur = queue[front++];
            if (cur < minRep) minRep = cur;
            const n1 = table1[cur], n2 = table2[cur];
            if (orbitOf[n1] === -1) { orbitOf[n1] = numOrbits; queue.push(n1); }
            if (orbitOf[n2] === -1) { orbitOf[n2] = numOrbits; queue.push(n2); }
        }
        orbitSizes.push(queue.length);
        orbitReps.push(minRep);
        numOrbits++;
    }

    console.log(`  Found ${numOrbits} orbits`);
    return { orbitOf, numOrbits, orbitSizes, orbitReps };
}

// ─── Signature Count Computation ─────────────────────────────────────────────

function computeSignatureCounts(p) {
    // Build Legendre symbol table
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;

    // V = {2, ..., p-1}
    const V = [];
    for (let i = 2; i < p; i++) V.push(i);
    const n = V.length;

    // Vertex type: 2 bits per element
    // bit 0 = (chi(v)==-1)?1:0, bit 1 = (chi(v-1)==-1)?1:0
    const vertexType = new Uint8Array(p);
    for (let v = 2; v < p; v++) {
        vertexType[v] = (chi[v] === -1 ? 1 : 0) | ((chi[v - 1] === -1 ? 1 : 0) << 1);
    }

    // chiDiffBit[a*p+b] = (chi((a-b) mod p)==-1)?1:0; 0 when a=b
    const chiDiffBit = new Uint8Array(p * p);
    for (let a = 0; a < p; a++) {
        const aOff = a * p;
        for (let b = 0; b < p; b++) {
            if (a !== b) {
                chiDiffBit[aOff + b] = chi[(a - b + p) % p] === -1 ? 1 : 0;
            }
        }
    }

    // Precompute combined v-bits for inner loops
    // For xy level: combinedXY[v] = (vertexType[v] << 8) | (chiDiffBit[xOff+v] << 13) | (chiDiffBit[yOff+v] << 16)
    const combinedXY = new Int32Array(p);
    const combinedXYZ = new Int32Array(p);

    const sigCount = new Float64Array(1 << 20);

    const t0 = Date.now();
    let tupleCount = 0;

    for (let xi = 0; xi < n; xi++) {
        const x = V[xi], xOff = x * p;
        const sig_x = vertexType[x]; // bits 0,1

        for (let yi = 0; yi < n; yi++) {
            if (yi === xi) continue;
            const y = V[yi], yOff = y * p;
            const sig_xy = sig_x | (vertexType[y] << 2) | (chiDiffBit[xOff + y] << 10);

            // Precompute combinedXY for all v
            for (let i = 0; i < n; i++) {
                const v = V[i];
                combinedXY[v] = (vertexType[v] << 8) | (chiDiffBit[xOff + v] << 13) | (chiDiffBit[yOff + v] << 16);
            }

            for (let zi = 0; zi < n; zi++) {
                if (zi === xi || zi === yi) continue;
                const z = V[zi], zOff = z * p;
                const sig_xyz = sig_xy | (vertexType[z] << 4) | (chiDiffBit[xOff + z] << 11) | (chiDiffBit[yOff + z] << 14);

                // Precompute combinedXYZ
                for (let i = 0; i < n; i++) {
                    const v = V[i];
                    combinedXYZ[v] = combinedXY[v] | (chiDiffBit[zOff + v] << 18);
                }

                for (let wi = 0; wi < n; wi++) {
                    if (wi === xi || wi === yi || wi === zi) continue;
                    const w = V[wi], wOff = w * p;
                    const partial = sig_xyz | (vertexType[w] << 6)
                        | (chiDiffBit[xOff + w] << 12)
                        | (chiDiffBit[yOff + w] << 15)
                        | (chiDiffBit[zOff + w] << 17);

                    // Inner loop: iterate ALL v, correct afterwards
                    for (let vi = 0; vi < n; vi++) {
                        const v = V[vi];
                        sigCount[partial | combinedXYZ[v] | (chiDiffBit[wOff + v] << 19)]++;
                    }

                    // Undo 4 invalid entries (v = x, y, z, w)
                    sigCount[partial | combinedXYZ[x] | (chiDiffBit[wOff + x] << 19)]--;
                    sigCount[partial | combinedXYZ[y] | (chiDiffBit[wOff + y] << 19)]--;
                    sigCount[partial | combinedXYZ[z] | (chiDiffBit[wOff + z] << 19)]--;
                    sigCount[partial | combinedXYZ[w] | (chiDiffBit[wOff + w] << 19)]--;
                }
            }
        }

        if (xi % Math.max(1, Math.floor(n/10)) === 0) {
            const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
            const pct = ((xi / n) * 100).toFixed(0);
            process.stdout.write(`\r    p=${p}: sig counting ${pct}% (${elapsed}s)`);
        }
    }
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`\r    p=${p}: sig counting done in ${elapsed}s                `);

    // Verify total count
    let total = 0;
    for (let i = 0; i < (1 << 20); i++) total += sigCount[i];
    const expected = n * (n-1) * (n-2) * (n-3) * (n-4);
    console.log(`    Total tuples: ${total}, expected P(${n},5)=${expected}, match=${total === expected}`);

    return sigCount;
}

// ─── Walsh-Hadamard Transform ────────────────────────────────────────────────

function walshHadamardTransform(f) {
    const n = f.length;
    for (let h = 1; h < n; h <<= 1) {
        for (let i = 0; i < n; i += h << 1) {
            for (let j = i; j < i + h; j++) {
                const x = f[j], y = f[j + h];
                f[j] = x + y;
                f[j + h] = x - y;
            }
        }
    }
}

// ─── Orbit Sums ──────────────────────────────────────────────────────────────

function computeOrbitSums(T, orbitOf, numOrbits) {
    const sums = new Float64Array(numOrbits);
    const N = T.length;
    for (let s = 0; s < N; s++) {
        sums[orbitOf[s]] += T[s];
    }
    return sums;
}

// ─── Polynomial Fitting ──────────────────────────────────────────────────────

function buildBasisMatrix(primes, uValues) {
    // Basis: {1, p, p², p³, p⁴, p⁵, u, up, up², u², u²p, u²p², up³, u²p³, up⁴}
    // Use up to degree 5 total (deg(p)=1, deg(u)=1), with u power ≤ 2
    // 15 functions, but only 11 data points → column space ≤ 11
    const basis = [];
    const basisNames = [];
    for (let b = 0; b <= 2; b++) {
        const maxA = 5 - b;
        for (let a = 0; a <= maxA; a++) {
            basisNames.push(b === 0 ? (a === 0 ? '1' : `p^${a}`) : `u^${b}·p^${a}`);
            const col = primes.map((p, i) => Math.pow(uValues[i], b) * Math.pow(p, a));
            basis.push(col);
        }
    }
    return { basis, basisNames };
}

function qrDecomposition(columns, m) {
    // Thin QR via modified Gram-Schmidt
    const Q = [];
    const n = columns.length;
    const rank_tol = 1e-8;

    for (let j = 0; j < n; j++) {
        let v = new Float64Array(columns[j]);
        // Project out previous Q vectors
        for (let i = 0; i < Q.length; i++) {
            let dot = 0;
            for (let k = 0; k < m; k++) dot += Q[i][k] * v[k];
            for (let k = 0; k < m; k++) v[k] -= dot * Q[i][k];
        }
        let norm = 0;
        for (let k = 0; k < m; k++) norm += v[k] * v[k];
        norm = Math.sqrt(norm);
        if (norm > rank_tol) {
            for (let k = 0; k < m; k++) v[k] /= norm;
            Q.push(v);
        }
    }
    return Q; // Q columns span the column space
}

function projectAndResidual(Q, y) {
    const m = y.length;
    const proj = new Float64Array(m);
    for (const q of Q) {
        let dot = 0;
        for (let k = 0; k < m; k++) dot += q[k] * y[k];
        for (let k = 0; k < m; k++) proj[k] += dot * q[k];
    }
    const resid = new Float64Array(m);
    let residNorm = 0;
    for (let k = 0; k < m; k++) {
        resid[k] = y[k] - proj[k];
        residNorm += resid[k] * resid[k];
    }
    return { proj, resid, residNorm: Math.sqrt(residNorm) };
}

// ─── SVD for residual dimensionality ─────────────────────────────────────────

function computeResidualDimensionality(residualVectors, tolerance = 0.5) {
    // residualVectors: array of Float64Array (each length = numPrimes)
    if (residualVectors.length === 0) return 0;
    const m = residualVectors[0].length; // numPrimes
    const n = residualVectors.length;

    // Use QR on the residual matrix to find rank
    const Q = qrDecomposition(residualVectors, m);
    return Q.length;
}

// ─── Main ────────────────────────────────────────────────────────────────────

function main() {
    const allPrimes = [29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113];
    const results = {};

    // Step 1: Compute S₅ orbits
    console.log('=== Step 1: Computing S₅ orbits ===');
    const { orbitOf, numOrbits, orbitSizes, orbitReps } = computeS5Orbits();
    results.numOrbits = numOrbits;
    results.orbitSizeDistribution = {};
    for (const sz of orbitSizes) {
        results.orbitSizeDistribution[sz] = (results.orbitSizeDistribution[sz] || 0) + 1;
    }
    console.log(`  Orbit size distribution: ${JSON.stringify(results.orbitSizeDistribution)}`);
    console.log();

    // Step 2: Compute p decompositions
    const uValues = allPrimes.map(p => decomposePrime(p).u);
    console.log('Prime decompositions:');
    allPrimes.forEach((p, i) => {
        const d = decomposePrime(p);
        console.log(`  p=${p}: ${d.a}² + ${d.b}² = ${p}, u = ${d.u}`);
    });
    console.log();

    // Step 3: Process each prime
    const allOrbitSums = []; // [primeIdx] → Float64Array(numOrbits)
    const primeTimings = [];

    // Process primes sequentially - start with test primes
    const testPrimes = [29, 37];
    const fullPrimes = allPrimes;

    console.log('=== Step 2: Test phase (p=29, 37) ===');
    for (const p of testPrimes) {
        const t0 = Date.now();
        console.log(`\n  Processing p=${p}...`);

        const sigCount = computeSignatureCounts(p);
        walshHadamardTransform(sigCount); // in-place, now sigCount = T_S
        const orbSums = computeOrbitSums(sigCount, orbitOf, numOrbits);
        
        // Quick sanity: T_∅ should equal P(p-2, 5)
        const n = p - 2;
        const expected_T0 = n * (n-1) * (n-2) * (n-3) * (n-4);
        console.log(`    T_∅ = ${sigCount[0]}, expected = ${expected_T0}, match = ${sigCount[0] === expected_T0}`);

        // Count nonzero orbits
        let nonzero = 0;
        for (let i = 0; i < numOrbits; i++) if (orbSums[i] !== 0) nonzero++;
        console.log(`    Nonzero orbit sums: ${nonzero} / ${numOrbits}`);

        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(`    Total time: ${elapsed}s`);
        primeTimings.push({ p, elapsed: parseFloat(elapsed) });
    }

    console.log('\n=== Step 3: Full computation (all primes) ===');
    for (const p of fullPrimes) {
        const t0 = Date.now();
        console.log(`\n  Processing p=${p}...`);

        const sigCount = computeSignatureCounts(p);
        walshHadamardTransform(sigCount);
        const orbSums = computeOrbitSums(sigCount, orbitOf, numOrbits);
        allOrbitSums.push(orbSums);

        const n = p - 2;
        const expected_T0 = n * (n-1) * (n-2) * (n-3) * (n-4);
        console.log(`    T_∅ = ${sigCount[0]}, expected = ${expected_T0}, match = ${sigCount[0] === expected_T0}`);

        let nonzero = 0;
        for (let i = 0; i < numOrbits; i++) if (orbSums[i] !== 0) nonzero++;
        console.log(`    Nonzero orbit sums: ${nonzero} / ${numOrbits}`);

        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        primeTimings.push({ p, elapsed: parseFloat(elapsed) });
        console.log(`    Total time: ${elapsed}s`);
    }

    // Step 4: Polynomial fitting
    console.log('\n=== Step 4: Polynomial Fitting ===');
    const numPrimes = allPrimes.length;
    const { basis, basisNames } = buildBasisMatrix(allPrimes, uValues);
    console.log(`  Basis functions (${basisNames.length}): ${basisNames.join(', ')}`);

    // QR decomposition of basis
    const Q = qrDecomposition(basis, numPrimes);
    const basisRank = Q.length;
    console.log(`  Basis rank: ${basisRank} (out of ${basisNames.length} functions, ${numPrimes} data points)`);

    // For each orbit, compute residual
    let orbitsWithResidual = 0;
    let orbitsZero = 0;
    const residualVectors = [];
    const residualOrbitIds = [];
    const orbitResidualNorms = [];

    for (let oi = 0; oi < numOrbits; oi++) {
        // Build the orbit sum vector across all primes
        const y = new Float64Array(numPrimes);
        let allZero = true;
        for (let pi = 0; pi < numPrimes; pi++) {
            y[pi] = allOrbitSums[pi][oi];
            if (y[pi] !== 0) allZero = false;
        }
        if (allZero) { orbitsZero++; continue; }

        const { resid, residNorm } = projectAndResidual(Q, y);
        
        // Scale tolerance relative to the norm of y
        let yNorm = 0;
        for (let k = 0; k < numPrimes; k++) yNorm += y[k] * y[k];
        yNorm = Math.sqrt(yNorm);

        if (residNorm > 1e-6 * yNorm && residNorm > 1) {
            orbitsWithResidual++;
            residualVectors.push(resid);
            residualOrbitIds.push(oi);
            orbitResidualNorms.push(residNorm);
        }
    }

    console.log(`\n  All-zero orbits: ${orbitsZero}`);
    console.log(`  Orbits fitting polynomial basis: ${numOrbits - orbitsZero - orbitsWithResidual}`);
    console.log(`  Orbits with residuals: ${orbitsWithResidual}`);

    // Step 5: PCA/SVD of residuals
    console.log('\n=== Step 5: Residual PCA ===');
    if (residualVectors.length > 0) {
        // Normalize residuals for PCA
        const normalizedResids = residualVectors.map(r => {
            let norm = 0;
            for (let k = 0; k < numPrimes; k++) norm += r[k] * r[k];
            norm = Math.sqrt(norm);
            const nr = new Float64Array(numPrimes);
            for (let k = 0; k < numPrimes; k++) nr[k] = r[k] / norm;
            return nr;
        });

        const dim = computeResidualDimensionality(residualVectors);
        console.log(`  Residual space dimensionality: ${dim}`);
        console.log(`  Number of independent W₅ invariants: ${dim}`);

        // Show top residual orbits
        const sorted = orbitResidualNorms.map((n, i) => ({ norm: n, idx: i }))
            .sort((a, b) => b.norm - a.norm);
        console.log(`\n  Top 10 residual orbits:`);
        for (let i = 0; i < Math.min(10, sorted.length); i++) {
            const { norm, idx } = sorted[i];
            const oi = residualOrbitIds[idx];
            console.log(`    orbit ${oi} (rep=0x${orbitReps[oi].toString(16)}, size=${orbitSizes[oi]}): |resid|=${norm.toFixed(2)}`);
        }
    } else {
        console.log('  No residual orbits found — all orbit sums are polynomial in p,u');
        console.log('  Number of independent W₅ invariants: 0');
    }

    // Build output
    const output = {
        numOrbits,
        orbitSizeDistribution: results.orbitSizeDistribution,
        primes: allPrimes,
        uValues,
        basisNames,
        basisRank,
        orbitsZero,
        orbitsFittingPoly: numOrbits - orbitsZero - orbitsWithResidual,
        orbitsWithResidual,
        residualDimensionality: residualVectors.length > 0 ? computeResidualDimensionality(residualVectors) : 0,
        primeTimings,
        // Store orbit sums for non-zero orbits (compact)
        orbitSums: {}
    };

    for (let oi = 0; oi < numOrbits; oi++) {
        let allZ = true;
        for (let pi = 0; pi < numPrimes; pi++) {
            if (allOrbitSums[pi][oi] !== 0) { allZ = false; break; }
        }
        if (!allZ) {
            const key = `${oi}_rep0x${orbitReps[oi].toString(16)}_sz${orbitSizes[oi]}`;
            output.orbitSums[key] = allPrimes.map((_, pi) => allOrbitSums[pi][oi]);
        }
    }

    // Save
    const outPath = 'exp16_wht5_results.json';
    fs.writeFileSync(outPath, JSON.stringify(output, null, 2));
    console.log(`\nResults saved to ${outPath}`);
    console.log('DONE.');
}

main();
