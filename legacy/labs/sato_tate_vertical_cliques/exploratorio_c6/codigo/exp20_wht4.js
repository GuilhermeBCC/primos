/**
 * exp20_wht4.js — 4-variable Walsh-Hadamard Transform for c₄(Γ) in Paley graphs
 * ================================================================================
 * For each prime p ≡ 1 (mod 4):
 *  1. Enumerate ordered 4-tuples (a,b,c,d) from V={2,...,p-1}, compute 14-bit signatures
 *  2. Apply fast WHT (butterfly) to get T_S for all 2^14 = 16384 subsets S
 *  3. Compute S₄ orbits (24 permutations on 16384 subsets)
 *  4. Sum T_S within each orbit → orbit sums
 *  5. Polynomial fitting in (p, u) and residual analysis
 *
 * Variable encoding (14 bits):
 *   Bits 0-7 (vertex): χ(v₀), χ(v₀-1), χ(v₁), χ(v₁-1), χ(v₂), χ(v₂-1), χ(v₃), χ(v₃-1)
 *   Bits 8-13 (edges): χ(v₀-v₁), χ(v₀-v₂), χ(v₀-v₃), χ(v₁-v₂), χ(v₁-v₃), χ(v₂-v₃)
 *
 * Bit encoding: 0 = factor is +1 (QR), 1 = factor is -1 (NQR)
 *
 * Usage: node exp20_wht4.js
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

// ─── S₄ Orbit Computation ───────────────────────────────────────────────────

function computeS4Orbits() {
    const N = 1 << 14;

    const edgePairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
    const pairToIdx = new Map();
    edgePairs.forEach(([a,b], idx) => pairToIdx.set(a * 4 + b, 8 + idx));

    function computeBitMap(sigma) {
        const bm = new Uint8Array(14);
        for (let i = 0; i < 4; i++) {
            bm[2*i] = 2*sigma[i];
            bm[2*i+1] = 2*sigma[i]+1;
        }
        for (let e = 0; e < 6; e++) {
            const [i, j] = edgePairs[e];
            const si = sigma[i], sj = sigma[j];
            const ni = Math.min(si, sj), nj = Math.max(si, sj);
            bm[8 + e] = pairToIdx.get(ni * 4 + nj);
        }
        return bm;
    }

    const gen1 = computeBitMap([1,2,3,0]);
    const gen2 = computeBitMap([1,0,2,3]);

    function applyPerm(s, bm) {
        let r = 0;
        for (let i = 0; i < 14; i++) {
            if (s & (1 << i)) r |= (1 << bm[i]);
        }
        return r;
    }

    console.log('  Building S₄ permutation tables...');
    const table1 = new Int32Array(N);
    const table2 = new Int32Array(N);
    for (let s = 0; s < N; s++) {
        table1[s] = applyPerm(s, gen1);
        table2[s] = applyPerm(s, gen2);
    }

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

    console.log(`  Found ${numOrbits} S₄ orbits`);
    return { orbitOf, numOrbits, orbitSizes, orbitReps };
}

// ─── Signature Count Computation ─────────────────────────────────────────────

function computeSignatureCounts(p) {
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;

    const V = [];
    for (let i = 2; i < p; i++) V.push(i);
    const n = V.length;

    const vertexType = new Uint8Array(p);
    for (let v = 2; v < p; v++) {
        vertexType[v] = (chi[v] === -1 ? 1 : 0) | ((chi[v - 1] === -1 ? 1 : 0) << 1);
    }

    const chiDiffBit = new Uint8Array(p * p);
    for (let a = 0; a < p; a++) {
        const aOff = a * p;
        for (let b = 0; b < p; b++) {
            if (a !== b) {
                chiDiffBit[aOff + b] = chi[(a - b + p) % p] === -1 ? 1 : 0;
            }
        }
    }

    const sigCount = new Float64Array(1 << 14);
    const combinedAB = new Int32Array(p);

    const t0 = Date.now();

    for (let ai = 0; ai < n; ai++) {
        const a = V[ai], aOff = a * p;
        const sig_a = vertexType[a];

        for (let bi = 0; bi < n; bi++) {
            if (bi === ai) continue;
            const b = V[bi], bOff = b * p;
            const sig_ab = sig_a | (vertexType[b] << 2) | (chiDiffBit[aOff + b] << 8);

            for (let i = 0; i < n; i++) {
                const v = V[i];
                combinedAB[v] = (vertexType[v] << 6) | (chiDiffBit[aOff + v] << 10) | (chiDiffBit[bOff + v] << 12);
            }

            for (let ci = 0; ci < n; ci++) {
                if (ci === ai || ci === bi) continue;
                const c = V[ci], cOff = c * p;
                const sig_abc = sig_ab
                    | (vertexType[c] << 4)
                    | (chiDiffBit[aOff + c] << 9)
                    | (chiDiffBit[bOff + c] << 11);

                for (let di = 0; di < n; di++) {
                    const d = V[di];
                    sigCount[sig_abc | combinedAB[d] | (chiDiffBit[cOff + d] << 13)]++;
                }

                sigCount[sig_abc | combinedAB[a] | (chiDiffBit[cOff + a] << 13)]--;
                sigCount[sig_abc | combinedAB[b] | (chiDiffBit[cOff + b] << 13)]--;
                sigCount[sig_abc | combinedAB[c] | (chiDiffBit[cOff + c] << 13)]--;
            }
        }

        if (ai % Math.max(1, Math.floor(n/10)) === 0) {
            const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
            const pct = ((ai / n) * 100).toFixed(0);
            process.stdout.write(`\r    p=${p}: sig counting ${pct}% (${elapsed}s)`);
        }
    }
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`\r    p=${p}: sig counting done in ${elapsed}s                `);

    let total = 0;
    for (let i = 0; i < (1 << 14); i++) total += sigCount[i];
    const expected = n * (n-1) * (n-2) * (n-3);
    console.log(`    Total tuples: ${total}, expected P(${n},4)=${expected}, match=${total === expected}`);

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

// ─── Verify c₄(Γ) ───────────────────────────────────────────────────────────

function verifyC4Gamma(T) {
    let sumT = 0;
    for (let i = 0; i < (1 << 14); i++) sumT += T[i];
    const c4g_ordered = sumT / (1 << 14);
    return { c4g_ordered, c4g: c4g_ordered / 24 };
}

// ─── Polynomial Fitting (improved) ──────────────────────────────────────────

function buildBasisMatrix(primes, uValues) {
    // Basis: polynomials in (p, u) up to total degree 4
    // u power ≤ 2
    const basis = [];
    const basisNames = [];
    for (let b = 0; b <= 2; b++) {
        const maxA = 4 - b;
        for (let a = 0; a <= maxA; a++) {
            basisNames.push(b === 0 ? (a === 0 ? '1' : `p^${a}`) : `u^${b}·p^${a}`);
            const col = primes.map((p, i) => Math.pow(uValues[i], b) * Math.pow(p, a));
            basis.push(col);
        }
    }
    return { basis, basisNames };
}

function qrDecomposition(columns, m) {
    // Thin QR via modified Gram-Schmidt with relative tolerance
    const Q = [];
    const n = columns.length;

    // Compute scale for relative tolerance
    let maxColNorm = 0;
    for (let j = 0; j < n; j++) {
        let norm = 0;
        for (let k = 0; k < m; k++) norm += columns[j][k] * columns[j][k];
        maxColNorm = Math.max(maxColNorm, Math.sqrt(norm));
    }
    const rank_tol = maxColNorm * 1e-10;

    for (let j = 0; j < n; j++) {
        let v = new Float64Array(columns[j]);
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
    return Q;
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

function computeResidualDimensionality(residualVectors) {
    if (residualVectors.length === 0) return 0;
    const m = residualVectors[0].length;
    const Q = qrDecomposition(residualVectors, m);
    return Q.length;
}

// ─── Classify orbit patterns ────────────────────────────────────────────────

function classifyOrbitPatterns(allOrbitSums, numOrbits, numPrimes, orbitSizes, orbitReps) {
    // Group orbits by their value pattern (up to scaling)
    const patterns = new Map();
    for (let oi = 0; oi < numOrbits; oi++) {
        const vals = [];
        for (let pi = 0; pi < numPrimes; pi++) vals.push(Math.round(allOrbitSums[pi][oi]));
        const key = vals.join(',');
        if (!patterns.has(key)) patterns.set(key, []);
        patterns.get(key).push(oi);
    }
    return patterns;
}

// ─── Main ────────────────────────────────────────────────────────────────────

function main() {
    // Load reference data
    let refData = [];
    try {
        refData = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf-8'));
    } catch(e) {
        console.log('Warning: c7_full_analysis.json not found');
    }

    // Use 18 primes: enough for overdetermined polynomial fit (12 basis funcs)
    // p=313 → |V|=311, 311⁴≈9.4×10⁹... that's too slow for O(p⁴)
    // Actually the inner loop trick makes it O(p³) + O(p²×n) per outer vertex
    // For p=313: 311³ ≈ 30M × 311 outer loops... ~10 sec
    // Let's go to p≤293, keep timing reasonable
    const allPrimes = [113, 137, 149, 157, 173, 181, 193, 197,
                       229, 233, 241, 257, 269, 277, 281, 293];
    const results = {};

    // Step 1: Compute S₄ orbits
    console.log('=== Step 1: Computing S₄ orbits ===');
    const t0_orb = Date.now();
    const { orbitOf, numOrbits, orbitSizes, orbitReps } = computeS4Orbits();
    results.numOrbits = numOrbits;
    results.orbitSizeDistribution = {};
    for (const sz of orbitSizes) {
        results.orbitSizeDistribution[sz] = (results.orbitSizeDistribution[sz] || 0) + 1;
    }
    console.log(`  Orbit size distribution: ${JSON.stringify(results.orbitSizeDistribution)}`);
    console.log(`  S₄ orbit computation: ${((Date.now() - t0_orb)/1000).toFixed(1)}s`);
    console.log();

    // Step 2: Prime decompositions
    const uValues = allPrimes.map(p => decomposePrime(p).u);
    console.log('Prime decompositions:');
    allPrimes.forEach((p, i) => {
        const d = decomposePrime(p);
        console.log(`  p=${p}: ${d.a}² + ${d.b}² = ${p}, u = ${d.u}`);
    });
    console.log();

    // Step 3: Process each prime
    console.log('=== Step 2: Computing WHT4 for each prime ===');
    const allOrbitSums = [];
    const primeTimings = [];
    const c4gResults = [];

    for (const p of allPrimes) {
        const t0 = Date.now();
        console.log(`\n  Processing p=${p}...`);

        const sigCount = computeSignatureCounts(p);
        walshHadamardTransform(sigCount);

        const n = p - 2;
        const expected_T0 = n * (n-1) * (n-2) * (n-3);
        console.log(`    T_∅ = ${sigCount[0]}, expected P(${n},4) = ${expected_T0}, match = ${sigCount[0] === expected_T0}`);

        const { c4g } = verifyC4Gamma(sigCount);
        const refEntry = refData.find(e => e.p === p);
        const refC4g = refEntry ? refEntry.c4g : '?';
        console.log(`    c₄(Γ) from WHT = ${c4g}, reference = ${refC4g}, match = ${c4g === refC4g}`);
        c4gResults.push({ p, c4g_wht: c4g, c4g_ref: refC4g, match: c4g === refC4g });

        const orbSums = computeOrbitSums(sigCount, orbitOf, numOrbits);
        allOrbitSums.push(orbSums);

        let nonzero = 0;
        for (let i = 0; i < numOrbits; i++) if (orbSums[i] !== 0) nonzero++;
        console.log(`    Nonzero orbit sums: ${nonzero} / ${numOrbits}`);

        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(`    Total time: ${elapsed}s`);
        primeTimings.push({ p, elapsed: parseFloat(elapsed) });
    }

    // c₄(Γ) verification
    console.log('\n=== c₄(Γ) Verification Summary ===');
    for (const r of c4gResults) {
        console.log(`  p=${r.p}: WHT=${r.c4g_wht}, ref=${r.c4g_ref}, ${r.match ? '✓' : '✗'}`);
    }

    // Step 4: Classify orbit value patterns
    console.log('\n=== Step 3: Orbit Pattern Classification ===');
    const numPrimes = allPrimes.length;
    const patterns = classifyOrbitPatterns(allOrbitSums, numOrbits, numPrimes, orbitSizes, orbitReps);
    console.log(`  Distinct orbit value patterns: ${patterns.size} (out of ${numOrbits} orbits)`);

    // Show top patterns by multiplicity
    const sortedPatterns = [...patterns.entries()]
        .sort((a, b) => b[1].length - a[1].length);
    console.log('\n  Top 20 patterns by multiplicity:');
    for (let i = 0; i < Math.min(20, sortedPatterns.length); i++) {
        const [key, orbits] = sortedPatterns[i];
        const vals = key.split(',').map(Number);
        const sizes = orbits.map(o => orbitSizes[o]);
        const totalSubsets = orbits.reduce((s, o) => s + orbitSizes[o], 0);
        console.log(`    Pattern ${i}: ${orbits.length} orbits (${totalSubsets} subsets), sizes=[${[...new Set(sizes)].join(',')}]`);
        console.log(`      Values: [${vals.slice(0, 8).map(v => v.toString().padStart(12)).join(',')}${numPrimes > 8 ? ',...' : ''}]`);
    }

    // Step 5: Polynomial fitting
    console.log('\n=== Step 4: Polynomial Fitting ===');
    const { basis, basisNames } = buildBasisMatrix(allPrimes, uValues);
    console.log(`  Basis functions (${basisNames.length}): ${basisNames.join(', ')}`);

    const Q = qrDecomposition(basis, numPrimes);
    const basisRank = Q.length;
    console.log(`  Basis rank: ${basisRank} (out of ${basisNames.length} functions, ${numPrimes} data points)`);

    let orbitsWithResidual = 0;
    let orbitsZero = 0;
    let orbitsPoly = 0;
    const residualVectors = [];
    const residualOrbitIds = [];
    const orbitResidualNorms = [];
    const orbitResidualRelNorms = [];

    for (let oi = 0; oi < numOrbits; oi++) {
        const y = new Float64Array(numPrimes);
        let allZero = true;
        for (let pi = 0; pi < numPrimes; pi++) {
            y[pi] = allOrbitSums[pi][oi];
            if (y[pi] !== 0) allZero = false;
        }
        if (allZero) { orbitsZero++; continue; }

        const { resid, residNorm } = projectAndResidual(Q, y);

        let yNorm = 0;
        for (let k = 0; k < numPrimes; k++) yNorm += y[k] * y[k];
        yNorm = Math.sqrt(yNorm);
        const relNorm = yNorm > 0 ? residNorm / yNorm : 0;

        if (relNorm > 1e-6 && residNorm > 1) {
            orbitsWithResidual++;
            residualVectors.push(resid);
            residualOrbitIds.push(oi);
            orbitResidualNorms.push(residNorm);
            orbitResidualRelNorms.push(relNorm);
        } else {
            orbitsPoly++;
        }
    }

    console.log(`\n  Total orbits: ${numOrbits}`);
    console.log(`  All-zero orbits: ${orbitsZero}`);
    console.log(`  Orbits fitting polynomial basis: ${orbitsPoly}`);
    console.log(`  Orbits with residuals (arithmetic): ${orbitsWithResidual}`);

    // Step 6: Residual analysis
    console.log('\n=== Step 5: Residual Analysis ===');
    if (residualVectors.length > 0) {
        const dim = computeResidualDimensionality(residualVectors);
        console.log(`  Residual space dimensionality: ${dim}`);
        console.log(`  Number of independent W₄ invariants: ${dim}`);

        // Top residual orbits by relative norm
        const sorted = orbitResidualRelNorms.map((n, i) => ({ norm: n, absNorm: orbitResidualNorms[i], idx: i }))
            .sort((a, b) => b.absNorm - a.absNorm);
        console.log(`\n  Top 30 residual orbits (by |resid|):`);
        for (let i = 0; i < Math.min(30, sorted.length); i++) {
            const { norm, absNorm, idx } = sorted[i];
            const oi = residualOrbitIds[idx];
            const rep = orbitReps[oi];
            const vertBits = rep & 0xFF;
            const edgeBits = (rep >> 8) & 0x3F;
            console.log(`    orb ${oi} (rep=0x${rep.toString(16).padStart(4,'0')}, ` +
                `v=${vertBits.toString(2).padStart(8,'0')}, ` +
                `e=${edgeBits.toString(2).padStart(6,'0')}, ` +
                `sz=${orbitSizes[oi]}): |resid|=${absNorm.toFixed(0)}, rel=${(norm*100).toFixed(4)}%`);
        }

        // Show orbit sum values for top residual orbits
        console.log('\n  Orbit sum values for top 15 residual orbits:');
        const hdr = '    ' + allPrimes.map(p => `p=${p}`.padStart(10)).join('');
        console.log(hdr);
        for (let i = 0; i < Math.min(15, sorted.length); i++) {
            const { idx } = sorted[i];
            const oi = residualOrbitIds[idx];
            const vals = allPrimes.map((_, pi) => Math.round(allOrbitSums[pi][oi]));
            console.log(`    orb${String(oi).padStart(4)}: ` +
                vals.map(v => String(v).padStart(10)).join(''));
        }

        // Group residual orbits by value pattern
        console.log('\n  Residual orbit value patterns:');
        const residPatterns = new Map();
        for (let i = 0; i < residualOrbitIds.length; i++) {
            const oi = residualOrbitIds[i];
            const vals = allPrimes.map((_, pi) => Math.round(allOrbitSums[pi][oi]));
            const key = vals.join(',');
            if (!residPatterns.has(key)) residPatterns.set(key, []);
            residPatterns.get(key).push(oi);
        }
        const residSorted = [...residPatterns.entries()]
            .sort((a, b) => b[1].length - a[1].length);
        console.log(`  Distinct residual patterns: ${residPatterns.size}`);
        for (let i = 0; i < Math.min(15, residSorted.length); i++) {
            const [key, orbits] = residSorted[i];
            const totalSubsets = orbits.reduce((s, o) => s + orbitSizes[o], 0);
            console.log(`    Pattern ${i}: ${orbits.length} orbits (${totalSubsets} subsets)`);
        }
    } else {
        console.log('  No residual orbits — all polynomial in p,u');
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
        orbitsFittingPoly: orbitsPoly,
        orbitsWithResidual,
        residualDimensionality: residualVectors.length > 0 ? computeResidualDimensionality(residualVectors) : 0,
        c4gVerification: c4gResults,
        primeTimings,
        distinctPatterns: patterns.size,
        orbitSums: {},
        residualOrbits: residualOrbitIds.map((oi, idx) => ({
            orbitId: oi,
            rep: orbitReps[oi],
            repHex: '0x' + orbitReps[oi].toString(16).padStart(4, '0'),
            size: orbitSizes[oi],
            residualNorm: orbitResidualNorms[idx],
            relNorm: orbitResidualRelNorms[idx],
            values: allPrimes.map((_, pi) => Math.round(allOrbitSums[pi][oi]))
        }))
    };

    for (let oi = 0; oi < numOrbits; oi++) {
        let allZ = true;
        for (let pi = 0; pi < numPrimes; pi++) {
            if (allOrbitSums[pi][oi] !== 0) { allZ = false; break; }
        }
        if (!allZ) {
            const key = `${oi}_rep0x${orbitReps[oi].toString(16).padStart(4,'0')}_sz${orbitSizes[oi]}`;
            output.orbitSums[key] = allPrimes.map((_, pi) => Math.round(allOrbitSums[pi][oi]));
        }
    }

    const outPath = 'exp20_wht4_results.json';
    fs.writeFileSync(outPath, JSON.stringify(output, null, 2));
    console.log(`\nResults saved to ${outPath}`);
    console.log('DONE.');
}

main();
