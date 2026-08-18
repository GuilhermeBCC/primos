#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E2d: Excess and CV for Huge Primes (p > 2000)
// Using a highly optimized array-based Bron-Kerbosch.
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

// Optimized array-based Bron-Kerbosch with pivot selection
function findMaxCliques01(adj, p) {
    const results = [];
    let maxSz = 0;
    
    // Find initial candidates adjacent to both 0 and 1
    const initP = [];
    for (let v = 2; v < p; v++) {
        if (adj[0][v] && adj[1][v]) initP.push(v);
    }
    
    // BK with arrays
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
        
        // Pivot selection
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
        
        // Branch on vertices in P not adjacent to pivot
        const branch = [];
        const adjPivot = adj[pivot];
        for (let i = 0; i < P.length; i++) {
            const v = P[i];
            if (v === pivot || !adjPivot[v]) {
                branch.push(v);
            }
        }
        
        // Loop over branch
        let curP = [...P];
        let curX = [...X];
        
        for (let i = 0; i < branch.length; i++) {
            const v = branch[i];
            
            // Build nP and nX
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
            
            R.push(v);
            bk(R, nP, nX);
            R.pop();
            
            // Move v from P to X
            curP = curP.filter(u => u !== v);
            curX.push(v);
        }
    }
    
    bk([0, 1], initP, []);
    return results.filter(c => c.length === maxSz);
}

const targetPrimes = [2029, 2381];

console.log('═══ E2d: EXCESS AND CV FOR HUGE PRIMES (p > 2000) ═══\n');
console.log(`${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(7)} ${'meanOL'.padStart(7)} ${'excess'.padStart(7)} ${'CV²'.padStart(7)} ${'time'.padStart(8)}`);
console.log('-'.repeat(60));

for (const p of targetPrimes) {
    const t0 = Date.now();
    const adj = buildPaleyAdj(p);
    const cliques = findMaxCliques01(adj, p);
    const elapsed = Date.now() - t0;
    
    if (cliques.length === 0) {
        console.log(`  ${p}: no cliques found (${elapsed}ms)`);
        continue;
    }
    
    const omega = cliques[0].length;
    const M0 = cliques.length;
    
    const Gamma = [];
    for (let v = 2; v < p; v++) {
        if (adj[0][v] && adj[1][v]) Gamma.push(v);
    }
    const b0 = Gamma.length;
    const t = omega - 2;
    
    const M1 = {};
    for (const x of Gamma) M1[x] = 0;
    for (const c of cliques) {
        for (const v of c) {
            if (v > 1) M1[v]++;
        }
    }
    
    const counts = Gamma.map(x => M1[x]);
    const sumM1 = counts.reduce((a, b) => a + b, 0);
    const meanM1 = sumM1 / Gamma.length;
    const sumSqM1 = counts.reduce((a, b) => a + b * b, 0);
    const varianceM1 = (sumSqM1 / Gamma.length) - meanM1 * meanM1;
    const cv2 = varianceM1 / (meanM1 * meanM1);
    
    // Compute meanOL via sumSqM1
    let meanOL;
    if (M0 > 1) {
        meanOL = (sumSqM1 - M0 * t) / (M0 * (M0 - 1));
    } else {
        meanOL = 0;
    }
    
    const olRand = t * t / b0;
    const excess = olRand > 0 ? meanOL / olRand : 0;
    
    console.log(
        `${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(M0).padStart(7)} ` +
        `${meanOL.toFixed(4).padStart(7)} ${excess.toFixed(4).padStart(7)} ${cv2.toFixed(4).padStart(7)} ` +
        `${(elapsed / 1000).toFixed(2).padStart(7)}s`
    );
}
