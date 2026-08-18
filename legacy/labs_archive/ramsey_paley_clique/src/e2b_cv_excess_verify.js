#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E2b: CV of extensions vs Excess Ratio Verification
//
// Formula: excess = M0/(M0-1) * (1 + CV(M1)^2) - |Gamma| / ((omega-2)*(M0-1))
// We will verify this algebraic identity on Paley graphs for different primes.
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

const isPrime = (n) => {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
};

// We will test some interesting primes modulo 4 equal to 1
const primes = [149, 157, 173, 193, 229, 233, 241, 257, 269, 277, 281, 293, 313, 317, 337, 349, 353, 373, 389, 397, 401, 409, 421, 433, 449];

console.log('═══ E2b: COV OF EXTENSIONS VS EXCESS RATIO VERIFICATION ═══\n');
console.log(`${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(6)} ${'meanOL'.padStart(7)} ${'exc_pair'.padStart(8)} ${'CV²'.padStart(7)} ${'exc_formula'.padStart(11)} ${'diff'.padStart(9)}`);
console.log('-'.repeat(70));

for (const p of primes) {
    if (p % 4 !== 1 || !isPrime(p)) continue;
    const adj = buildPaleyAdj(p);
    const cliques = findMaxCliques01(adj, p);
    
    if (cliques.length < 2) continue; // Skip singletons
    
    const omega = cliques[0].length;
    const M0 = cliques.length;
    const t = omega - 2;
    
    // 2. Compute M1(x) for each candidate x in Gamma
    const Gamma = [];
    for (let v = 2; v < p; v++) {
        if (adj[0][v] && adj[1][v]) Gamma.push(v);
    }
    const b0 = Gamma.length;
    
    // 1. Compute mean overlap by direct pair comparison
    let totalOL = 0, pairs = 0;
    for (let i = 0; i < M0; i++) {
        const S = new Set(cliques[i]);
        for (let j = i + 1; j < M0; j++) {
            let ol = 0;
            for (const v of cliques[j]) if (v > 1 && S.has(v)) ol++;
            totalOL += ol; pairs++;
        }
    }
    const meanOL = totalOL / pairs;
    const olRand = t * t / b0;
    const excPair = meanOL / olRand;
    
    const M1 = {};
    for (const x of Gamma) M1[x] = 0;
    
    for (const c of cliques) {
        for (const v of c) {
            if (v > 1) {
                M1[v]++;
            }
        }
    }
    
    const counts = Gamma.map(x => M1[x]);
    const sumM1 = counts.reduce((a, b) => a + b, 0);
    
    // Verify sum of M1(x) is M0 * (omega - 2)
    const expectedSum = M0 * (omega - 2);
    if (sumM1 !== expectedSum) {
        console.error(`Error: sumM1 = ${sumM1}, expected = ${expectedSum}`);
    }
    
    const meanM1 = sumM1 / Gamma.length;
    const sumSqM1 = counts.reduce((a, b) => a + b * b, 0);
    const varianceM1 = (sumSqM1 / Gamma.length) - meanM1 * meanM1;
    const cv2 = varianceM1 / (meanM1 * meanM1);
    
    // Formula check
    // excess = M0/(M0-1) * (1 + CV^2) - |Gamma| / ((omega-2)*(M0-1))
    const term1 = (M0 / (M0 - 1)) * (1 + cv2);
    const term2 = Gamma.length / ((omega - 2) * (M0 - 1));
    const excFormula = term1 - term2;
    
    const diff = Math.abs(excPair - excFormula);
    
    console.log(
        `${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(M0).padStart(6)} ` +
        `${meanOL.toFixed(4).padStart(7)} ${excPair.toFixed(4).padStart(8)} ` +
        `${cv2.toFixed(4).padStart(7)} ${excFormula.toFixed(4).padStart(11)} ${diff.toExponential(2).padStart(9)}`
    );
}
