#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E2c: Excess and CV for High Omega Primes (p > 1300)
//
// Target primes: 1381 (ω=12), 1597 (ω=13), 1997 (ω=14).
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

function findMaxCliques01(adj, p) {
    const results = []; let maxSz = 0;
    let initP = new Set();
    for (let v = 2; v < p; v++) {
        if (adj[0][v] && adj[1][v]) initP.add(v);
    }
    function bk(R, P, X) {
        if (!P.size && !X.size) {
            if (R.length > maxSz) { maxSz = R.length; results.length = 0; results.push([...R]); }
            else if (R.length === maxSz) results.push([...R]);
            return;
        }
        if (R.length + P.size < maxSz) return;
        let bu = -1, bc = -1;
        for (const u of P) { let c = 0; for (const v of P) if (adj[u][v]) c++; if (c > bc) { bc = c; bu = u; } }
        for (const u of X) { let c = 0; for (const v of P) if (adj[u][v]) c++; if (c > bc) { bc = c; bu = u; } }
        const cs = []; for (const v of P) if (bu < 0 || !adj[bu][v]) cs.push(v);
        for (const v of cs) {
            const nP = new Set(), nX = new Set();
            for (const u of P) if (adj[v][u]) nP.add(u);
            for (const u of X) if (adj[v][u]) nX.add(u);
            R.push(v); bk(R, nP, nX); R.pop(); P.delete(v); X.add(v);
        }
    }
    bk([0, 1], initP, new Set());
    return results.filter(c => c.length === maxSz);
}

const targetPrimes = [1217, 1381, 1597, 1997];

console.log('═══ E2c: EXCESS AND CV FOR HIGH OMEGA PRIMES ═══\n');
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
    // meanOL = (sumSqM1 - M0*(omega-2)) / (M0*(M0-1))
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
