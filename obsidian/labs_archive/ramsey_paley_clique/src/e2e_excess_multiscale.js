#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E2e: Multiscale Validation of Clique Repulsion
// Verifies excess_k vs C_V(M_{k+1})^2 for k >= 0 (multiple prefixes/scales).
// ═══════════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) {
        if (exp & 1n) r = r * base % mod;
        base = base * base % mod;
        exp >>= 1n;
    }
    return Number(r) === 1 ? 1 : -1;
}

function isQR(a, p) {
    return ((a % p) + p) % p !== 0 && legendreSymbol(a, p) === 1;
}

function buildPaleyAdj(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) adj[i] = new Uint8Array(p);
    for (let i = 0; i < p; i++)
        for (let j = i + 1; j < p; j++)
            if (isQR(j - i, p)) { adj[i][j] = 1; adj[j][i] = 1; }
    return adj;
}

function findMaxCliques(adj, p) {
    const results = [];
    let maxSz = 0;
    const initP = [];
    for (let v = 2; v < p; v++) {
        if (adj[0][v] && adj[1][v]) initP.push(v);
    }
    function bk(R, P, X) {
        if (P.length === 0 && X.length === 0) {
            if (R.length > maxSz) {
                maxSz = R.length;
                results.length = 0;
                results.push([...R]);
            } else if (R.length === maxSz) {
                results.push([...R]);
            }
            return;
        }
        if (R.length + P.length < maxSz) return;
        
        let pivot = -1;
        let maxDeg = -1;
        const candidates = P.concat(X);
        for (let i = 0; i < candidates.length; i++) {
            const u = candidates[i];
            let deg = 0;
            const adjU = adj[u];
            for (let j = 0; j < P.length; j++) {
                if (adjU[P[j]]) deg++;
            }
            if (deg > maxDeg) {
                maxDeg = deg;
                pivot = u;
            }
        }
        
        const branch = [];
        const adjPivot = adj[pivot];
        for (let i = 0; i < P.length; i++) {
            const v = P[i];
            if (v === pivot || !adjPivot[v]) branch.push(v);
        }
        
        let curP = [...P];
        let curX = [...X];
        for (let i = 0; i < branch.length; i++) {
            const v = branch[i];
            const nP = [];
            const adjV = adj[v];
            for (let j = 0; j < curP.length; j++) {
                const u = curP[j];
                if (adjV[u]) nP.push(u);
            }
            const nX = [];
            for (let j = 0; j < curX.length; j++) {
                const u = curX[j];
                if (adjV[u]) nX.push(u);
            }
            R.push(v); bk(R, nP, nX); R.pop();
            curP = curP.filter(u => u !== v); curX.push(v);
        }
    }
    bk([0, 1], initP, []);
    return results.filter(c => c.length === maxSz);
}

// Primes to test
const primes = [149, 281, 353, 509, 613];

console.log('═══ E2e: MULTISCALE CLIQUE REPULSION VALIDATION ═══\n');

for (const p of primes) {
    const adj = buildPaleyAdj(p);
    const cliques = findMaxCliques(adj, p);
    if (cliques.length === 0) continue;
    
    const omega = cliques[0].length;
    console.log(`Prime p = ${p} (omega = ${omega}, total max cliques = ${cliques.length})`);
    console.log('-'.repeat(85));
    console.log(`${'Scale k'.padStart(7)} ${'Prefix'.padStart(20)} ${'M_k'.padStart(6)} ${'Cand_k'.padStart(6)} ${'exc_pair'.padStart(9)} ${'CV²'.padStart(7)} ${'exc_formula'.padStart(12)} ${'diff'.padStart(9)}`);
    console.log('-'.repeat(85));
    
    // Choose one clique to define our nested prefixes
    const baseClique = cliques[0].sort((a,b) => a - b);
    
    for (let k = 0; k <= omega - 3; k++) {
        // Prefix C_k has size k + 2
        const C_k = baseClique.slice(0, k + 2);
        const prefixSet = new Set(C_k);
        
        // Find all max cliques containing C_k
        const cliquesK = cliques.filter(c => C_k.every(v => c.includes(v)));
        const Mk = cliquesK.length;
        if (Mk < 2) {
            console.log(`${String(k).padStart(7)} [${C_k.join(',')}] ${String(Mk).padStart(6)} ${'-'.padStart(6)} ${'-'.padStart(9)} ${'-'.padStart(7)} ${'-'.padStart(12)} ${'-'.padStart(9)} (singleton)`);
            continue;
        }
        
        // Find candidates: adjacent to all vertices of C_k (and not in C_k)
        const Cand_k = [];
        for (let v = 0; v < p; v++) {
            if (prefixSet.has(v)) continue;
            let adjAll = true;
            for (const u of C_k) {
                if (!adj[u][v]) { adjAll = false; break; }
            }
            if (adjAll) Cand_k.push(v);
        }
        const bk_size = Cand_k.length;
        const t = omega - k - 2;
        
        // Compute mean overlap of pairs containing C_k (overlap outside C_k)
        let totalOL = 0, pairs = 0;
        for (let i = 0; i < Mk; i++) {
            const S = new Set(cliquesK[i]);
            for (let j = i + 1; j < Mk; j++) {
                let ol = 0;
                for (const v of cliquesK[j]) {
                    if (!prefixSet.has(v) && S.has(v)) ol++;
                }
                totalOL += ol; pairs++;
            }
        }
        const meanOL = totalOL / pairs;
        const olRand = t * t / bk_size;
        const excPair = meanOL / olRand;
        
        // Compute M_{k+1}(x) for candidates
        const M1 = {};
        for (const x of Cand_k) M1[x] = 0;
        for (const c of cliquesK) {
            for (const v of c) {
                if (!prefixSet.has(v)) M1[v]++;
            }
        }
        const counts = Cand_k.map(x => M1[x]);
        const sumM1 = counts.reduce((a, b) => a + b, 0);
        const meanM1 = sumM1 / bk_size;
        const sumSqM1 = counts.reduce((a, b) => a + b * b, 0);
        const varianceM1 = (sumSqM1 / bk_size) - meanM1 * meanM1;
        const cv2 = meanM1 > 0 ? varianceM1 / (meanM1 * meanM1) : 0;
        
        // Formula check
        const term1 = (Mk / (Mk - 1)) * (1 + cv2);
        const term2 = bk_size / (t * (Mk - 1));
        const excFormula = term1 - term2;
        const diff = Math.abs(excPair - excFormula);
        
        const prefixStr = `[${C_k.join(',')}]`;
        console.log(
            `${String(k).padStart(7)} ${prefixStr.substring(0, 20).padStart(20)} ${String(Mk).padStart(6)} ${String(bk_size).padStart(6)} ` +
            `${meanOL > 0 ? excPair.toFixed(4).padStart(9) : '0.0000'.padStart(9)} ${cv2.toFixed(4).padStart(7)} ` +
            `${meanOL > 0 ? excFormula.toFixed(4).padStart(12) : '0.0000'.padStart(12)} ${diff.toExponential(2).padStart(9)}`
        );
    }
    console.log();
}
