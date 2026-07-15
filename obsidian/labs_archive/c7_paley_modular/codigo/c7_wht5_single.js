/**
 * c7_wht5_single.js — Compute WHT5 for a single prime and save to a temporary JSON file
 */

const fs = require('fs');

if (process.argv.length < 3) {
    console.error("Usage: node c7_wht5_single.js <prime_p>");
    process.exit(1);
}

const p = parseInt(process.argv[2]);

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

    const table1 = new Int32Array(N);
    const table2 = new Int32Array(N);
    for (let s = 0; s < N; s++) { table1[s] = applyPerm(s, gen1); table2[s] = applyPerm(s, gen2); }

    const orbitOf = new Int32Array(N).fill(-1);
    const orbitSizes = [];
    const orbitReps = [];
    let numOrbits = 0;
    const queue = [];
    for (let s = 0; s < N; s++) {
        if (orbitOf[s] !== -1) continue;
        queue.length = 0; queue.push(s); orbitOf[s] = numOrbits;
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
    return { orbitOf, numOrbits, orbitSizes, orbitReps };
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
    }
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

// Main execution
console.log(`Processing p=${p}...`);
const t0 = Date.now();

const { orbitOf, numOrbits, orbitSizes, orbitReps } = computeS5Orbits();
const sigCount = computeSignatureCounts(p);
walshHadamardTransform(sigCount);
const orbSums = computeOrbitSums(sigCount, orbitOf, numOrbits);

const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`p=${p}: done in ${elapsed}s`);

// Format output sums
const orbitSumsJson = {};
for (let oi = 0; oi < numOrbits; oi++) {
    if (orbSums[oi] !== 0.0) {
        const key = `${oi}_rep0x${orbitReps[oi].toString(16)}_sz${orbitSizes[oi]}`;
        orbitSumsJson[key] = orbSums[oi];
    }
}

const output = {
    p: p,
    elapsed: parseFloat(elapsed),
    orbitSums: orbitSumsJson
};

const outPath = `orbit_sums_p${p}.json`;
fs.writeFileSync(outPath, JSON.stringify(output, null, 2));
console.log(`Results saved to ${outPath}`);
