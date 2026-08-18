/**
 * exp16_wht5_extra.js — Compute WHT5 for additional primes to get more DOF
 * We need > 15 primes to detect W₅ invariants with the full deg≤5 basis.
 * Add primes: 137, 149, 157, 173, 181 (all ≡ 1 mod 4)
 */

const fs = require('fs');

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

// Load existing data
const data = JSON.parse(fs.readFileSync('exp16_wht5_results.json', 'utf8'));

// Load orbit structure from existing computation
// We need the orbitOf array - recompute it
function computeS5Orbits() {
    const N = 1 << 20;
    const edgePairs = [[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
    const pairToIdx = new Map();
    edgePairs.forEach(([a,b], idx) => pairToIdx.set(a * 5 + b, 10 + idx));

    function computeBitMap(sigma) {
        const bm = new Uint8Array(20);
        for (let i = 0; i < 5; i++) { bm[2*i] = 2*sigma[i]; bm[2*i+1] = 2*sigma[i]+1; }
        for (let e = 0; e < 10; e++) {
            const [i, j] = edgePairs[e];
            const si = sigma[i], sj = sigma[j];
            const ni = Math.min(si, sj), nj = Math.max(si, sj);
            bm[10 + e] = pairToIdx.get(ni * 5 + nj);
        }
        return bm;
    }

    const gen1 = computeBitMap([1,2,3,4,0]);
    const gen2 = computeBitMap([1,0,2,3,4]);
    function applyPerm(s, bm) {
        let r = 0;
        for (let i = 0; i < 20; i++) { if (s & (1 << i)) r |= (1 << bm[i]); }
        return r;
    }

    console.log('  Building S₅ permutation tables...');
    const table1 = new Int32Array(N);
    const table2 = new Int32Array(N);
    for (let s = 0; s < N; s++) { table1[s] = applyPerm(s, gen1); table2[s] = applyPerm(s, gen2); }

    console.log('  Computing orbits via BFS...');
    const orbitOf = new Int32Array(N).fill(-1);
    let numOrbits = 0;
    const queue = [];
    for (let s = 0; s < N; s++) {
        if (orbitOf[s] !== -1) continue;
        queue.length = 0; queue.push(s); orbitOf[s] = numOrbits;
        let front = 0;
        while (front < queue.length) {
            const cur = queue[front++];
            const n1 = table1[cur], n2 = table2[cur];
            if (orbitOf[n1] === -1) { orbitOf[n1] = numOrbits; queue.push(n1); }
            if (orbitOf[n2] === -1) { orbitOf[n2] = numOrbits; queue.push(n2); }
        }
        numOrbits++;
    }
    console.log(`  ${numOrbits} orbits`);
    return { orbitOf, numOrbits };
}

function computeSignatureCounts(p) {
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;

    const V = []; for (let i = 2; i < p; i++) V.push(i);
    const n = V.length;

    const vertexType = new Uint8Array(p);
    for (let v = 2; v < p; v++)
        vertexType[v] = (chi[v] === -1 ? 1 : 0) | ((chi[v - 1] === -1 ? 1 : 0) << 1);

    const chiDiffBit = new Uint8Array(p * p);
    for (let a = 0; a < p; a++) {
        const aOff = a * p;
        for (let b = 0; b < p; b++) {
            if (a !== b) chiDiffBit[aOff + b] = chi[(a - b + p) % p] === -1 ? 1 : 0;
        }
    }

    const combinedXY = new Int32Array(p);
    const combinedXYZ = new Int32Array(p);
    const sigCount = new Float64Array(1 << 20);
    const t0 = Date.now();

    for (let xi = 0; xi < n; xi++) {
        const x = V[xi], xOff = x * p;
        const sig_x = vertexType[x];
        for (let yi = 0; yi < n; yi++) {
            if (yi === xi) continue;
            const y = V[yi], yOff = y * p;
            const sig_xy = sig_x | (vertexType[y] << 2) | (chiDiffBit[xOff + y] << 10);
            for (let i = 0; i < n; i++) {
                const v = V[i];
                combinedXY[v] = (vertexType[v] << 8) | (chiDiffBit[xOff + v] << 13) | (chiDiffBit[yOff + v] << 16);
            }
            for (let zi = 0; zi < n; zi++) {
                if (zi === xi || zi === yi) continue;
                const z = V[zi], zOff = z * p;
                const sig_xyz = sig_xy | (vertexType[z] << 4) | (chiDiffBit[xOff + z] << 11) | (chiDiffBit[yOff + z] << 14);
                for (let i = 0; i < n; i++) { const v = V[i]; combinedXYZ[v] = combinedXY[v] | (chiDiffBit[zOff + v] << 18); }
                for (let wi = 0; wi < n; wi++) {
                    if (wi === xi || wi === yi || wi === zi) continue;
                    const w = V[wi], wOff = w * p;
                    const partial = sig_xyz | (vertexType[w] << 6) | (chiDiffBit[xOff + w] << 12) | (chiDiffBit[yOff + w] << 15) | (chiDiffBit[zOff + w] << 17);
                    for (let vi = 0; vi < n; vi++) {
                        const v = V[vi];
                        sigCount[partial | combinedXYZ[v] | (chiDiffBit[wOff + v] << 19)]++;
                    }
                    sigCount[partial | combinedXYZ[x] | (chiDiffBit[wOff + x] << 19)]--;
                    sigCount[partial | combinedXYZ[y] | (chiDiffBit[wOff + y] << 19)]--;
                    sigCount[partial | combinedXYZ[z] | (chiDiffBit[wOff + z] << 19)]--;
                    sigCount[partial | combinedXYZ[w] | (chiDiffBit[wOff + w] << 19)]--;
                }
            }
        }
        if (xi % Math.max(1, Math.floor(n/10)) === 0) {
            const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
            process.stdout.write(`\r    p=${p}: ${((xi/n)*100).toFixed(0)}% (${elapsed}s)`);
        }
    }
    console.log(`\r    p=${p}: done in ${((Date.now() - t0) / 1000).toFixed(1)}s            `);

    let total = 0;
    for (let i = 0; i < (1 << 20); i++) total += sigCount[i];
    const expected = n * (n-1) * (n-2) * (n-3) * (n-4);
    console.log(`    Tuples: ${total} = ${expected}, ok=${total === expected}`);
    return sigCount;
}

function walshHadamardTransform(f) {
    const n = f.length;
    for (let h = 1; h < n; h <<= 1)
        for (let i = 0; i < n; i += h << 1)
            for (let j = i; j < i + h; j++) {
                const x = f[j], y = f[j + h];
                f[j] = x + y; f[j + h] = x - y;
            }
}

function computeOrbitSums(T, orbitOf, numOrbits) {
    const sums = new Float64Array(numOrbits);
    for (let s = 0; s < T.length; s++) sums[orbitOf[s]] += T[s];
    return sums;
}

// ─── Main ────────────────────────────────────────────────────────────────────

function main() {
    // Extra primes ≡ 1 (mod 4) beyond 113
    const extraPrimes = [137, 149, 157, 173, 181];

    console.log('Computing S₅ orbits...');
    const { orbitOf, numOrbits } = computeS5Orbits();

    // Process each extra prime
    const extraOrbitSums = {};
    const extraUValues = [];

    for (const p of extraPrimes) {
        const d = decomposePrime(p);
        extraUValues.push(d.u);
        console.log(`\n  p=${p}: a=${d.a}, b=${d.b}, u=${d.u}`);

        const sigCount = computeSignatureCounts(p);
        walshHadamardTransform(sigCount);
        const orbSums = computeOrbitSums(sigCount, orbitOf, numOrbits);

        // Store orbit sums keyed same way as original
        for (const key of Object.keys(data.orbitSums)) {
            const oi = parseInt(key.split('_')[0]);
            if (!extraOrbitSums[key]) extraOrbitSums[key] = [];
            extraOrbitSums[key].push(orbSums[oi]);
        }

        const n = p - 2;
        console.log(`    T_∅ = ${sigCount[0]}, expected = ${n*(n-1)*(n-2)*(n-3)*(n-4)}`);
    }

    // Merge with existing data
    const allPrimes = [...data.primes, ...extraPrimes];
    const allUValues = [...data.uValues, ...extraUValues];
    const mergedOrbitSums = {};

    for (const key of Object.keys(data.orbitSums)) {
        mergedOrbitSums[key] = [...data.orbitSums[key], ...extraOrbitSums[key]];
    }

    // ─── Analysis with full basis ────────────────────────────────────────────
    const numP = allPrimes.length; // 16

    function qrWithRelativeTol(columns, m, relTol = 1e-10) {
        const Q = [];
        const colNorms = columns.map(c => { let s = 0; for (let k = 0; k < m; k++) s += c[k]*c[k]; return Math.sqrt(s); });
        const maxColNorm = Math.max(...colNorms);
        const absTol = relTol * maxColNorm;
        for (let j = 0; j < columns.length; j++) {
            let v = new Float64Array(columns[j]);
            for (let i = 0; i < Q.length; i++) {
                let dot = 0; for (let k = 0; k < m; k++) dot += Q[i][k] * v[k];
                for (let k = 0; k < m; k++) v[k] -= dot * Q[i][k];
            }
            let norm = 0; for (let k = 0; k < m; k++) norm += v[k]*v[k]; norm = Math.sqrt(norm);
            if (norm > absTol) { for (let k = 0; k < m; k++) v[k] /= norm; Q.push(v); }
        }
        return Q;
    }

    function projectAndResidual(Q, y) {
        const m = y.length;
        const proj = new Float64Array(m);
        for (const q of Q) { let dot = 0; for (let k = 0; k < m; k++) dot += q[k]*y[k]; for (let k = 0; k < m; k++) proj[k] += dot*q[k]; }
        const resid = new Float64Array(m);
        let rn = 0; for (let k = 0; k < m; k++) { resid[k] = y[k]-proj[k]; rn += resid[k]*resid[k]; }
        return { proj, resid, residNorm: Math.sqrt(rn) };
    }

    function buildBasis(maxDeg, maxU) {
        const cols = [], names = [];
        for (let b = 0; b <= maxU; b++)
            for (let a = 0; a + b <= maxDeg; a++) {
                names.push(b===0?(a===0?'1':`p^${a}`):(a===0?`u^${b}`:`u^${b}·p^${a}`));
                cols.push(allPrimes.map((p, i) => Math.pow(allUValues[i], b) * Math.pow(p, a)));
            }
        return { cols, names };
    }

    console.log(`\n=== Analysis with ${numP} primes ===\n`);
    console.log(`Primes: ${allPrimes.join(', ')}`);
    console.log(`u values: ${allUValues.join(', ')}\n`);

    const orbitKeys = Object.keys(mergedOrbitSums);

    const basisConfigs = [
        { maxDeg: 4, maxU: 1, label: 'deg≤4, u≤1' },
        { maxDeg: 4, maxU: 2, label: 'deg≤4, u≤2' },
        { maxDeg: 5, maxU: 1, label: 'deg≤5, u≤1' },
        { maxDeg: 5, maxU: 2, label: 'deg≤5, u≤2 (full)' },
    ];

    for (const cfg of basisConfigs) {
        const { cols, names } = buildBasis(cfg.maxDeg, cfg.maxU);
        const Q = qrWithRelativeTol(cols, numP);
        const rank = Q.length;
        const dof = numP - rank;

        let orbitsWithResid = 0;
        const residVecs = [];
        for (const key of orbitKeys) {
            const y = new Float64Array(mergedOrbitSums[key]);
            const { residNorm } = projectAndResidual(Q, y);
            let yNorm = 0; for (let k = 0; k < numP; k++) yNorm += y[k]*y[k]; yNorm = Math.sqrt(yNorm);
            if (residNorm > 1e-6 * yNorm && residNorm > 0.5) {
                orbitsWithResid++;
                residVecs.push(Array.from(projectAndResidual(Q, y).resid));
            }
        }

        const residQ = residVecs.length > 0 ? qrWithRelativeTol(residVecs, numP, 1e-8) : [];
        console.log(`Basis: ${cfg.label} → ${names.length} funcs, rank=${rank}, DOF=${dof}`);
        console.log(`  Orbits w/ resid: ${orbitsWithResid}, resid dim: ${residQ.length}`);
        console.log();
    }

    // Save merged data
    const output = {
        numOrbits: data.numOrbits,
        orbitSizeDistribution: data.orbitSizeDistribution,
        primes: allPrimes,
        uValues: allUValues,
        orbitSums: mergedOrbitSums,
    };
    fs.writeFileSync('exp16_wht5_results.json', JSON.stringify(output, null, 2));
    console.log('Merged results saved.');
}

main();
