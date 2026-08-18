#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E2: EXCESS RATIO vs ω — Does excess grow as O(1), O(log ω), O(ω)?
//
// Strategy: Find primes with ω ≥ 12 by scanning larger p.
// For efficiency: use only ONE prefix {0,1} and sample overlaps.
// 
// Key: We need primes where ω is KNOWN. We'll compute ω(P_p) 
// first, then measure overlap. Focus on ω ≥ 10.
//
// TARGET: 5+ primes per ω level for ω = 10, 11, 12, 13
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

// Scan primes p ≡ 1 (mod 4) from 800 to 1300
// For each: find ω, find c₀₁, compute excess
const isPrime = (n) => {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
};

const primes = [];
for (let p = 809; p <= 1300; p++) {
    if (p % 4 !== 1 || !isPrime(p)) continue;
    primes.push(p);
}

console.log('═══ E2: EXCESS RATIO FOR LARGER PRIMES (p > 800) ═══\n');
console.log('Target: primes with ω ≥ 12 to test excess growth rate\n');
console.log(`${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(7)} ${'b₀'.padStart(4)} ${'meanOL'.padStart(7)} ${'excess'.padStart(7)} ${'ρ₀'.padStart(6)} ${'time'.padStart(7)}`);
console.log('-'.repeat(55));

const results = [];
let totalTime = 0;

for (const p of primes) {
    const t0 = Date.now();
    const adj = buildPaleyAdj(p);
    const cliques = findMaxCliques01(adj, p);
    const elapsed = Date.now() - t0;
    totalTime += elapsed;
    
    if (cliques.length < 2) {
        // Skip singletons
        if (elapsed > 5000) console.log(`  ${p}: ω=${cliques.length > 0 ? cliques[0].length : '?'}, singleton (${elapsed}ms)`);
        continue;
    }
    
    const omega = cliques[0].length;
    const c01 = cliques.length;
    const b0 = Math.floor(p / 4);
    const t = omega - 2;
    
    // Sample overlap
    const maxSamples = Math.min(c01 * (c01-1) / 2, 100000);
    let totalOL = 0, pairs = 0;
    
    if (c01 * (c01-1) / 2 <= maxSamples) {
        for (let i = 0; i < c01; i++) {
            const S = new Set(cliques[i]);
            for (let j = i + 1; j < c01; j++) {
                let ol = 0;
                for (const v of cliques[j]) if (v > 1 && S.has(v)) ol++;
                totalOL += ol; pairs++;
            }
        }
    } else {
        for (let s = 0; s < maxSamples; s++) {
            const i = Math.floor(Math.random() * c01);
            let j = Math.floor(Math.random() * (c01-1));
            if (j >= i) j++;
            let ol = 0;
            const S = new Set(cliques[i]);
            for (const v of cliques[j]) if (v > 1 && S.has(v)) ol++;
            totalOL += ol; pairs++;
        }
    }
    
    const meanOL = totalOL / pairs;
    const olRand = t * t / b0;
    const excess = meanOL / olRand;
    const rho = 1 / excess;
    
    console.log(
        `${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(c01).padStart(7)} ` +
        `${String(b0).padStart(4)} ${meanOL.toFixed(3).padStart(7)} ` +
        `${excess.toFixed(3).padStart(7)} ${rho.toFixed(3).padStart(6)} ${String(elapsed).padStart(6)}ms`
    );
    
    results.push({ p, omega, c01, b0, meanOL, excess, rho, elapsed });
    
    if (totalTime > 600000) { // 10 min max
        console.log('\n⚠ Time limit reached');
        break;
    }
}

// Summary by omega
console.log('\n═══ EXCESS BY ω (EXTENDED) ═══\n');

const byW = {};
for (const r of results) {
    if (!byW[r.omega]) byW[r.omega] = [];
    byW[r.omega].push(r);
}

console.log(`${'ω'.padStart(2)} ${'n'.padStart(3)} ${'mean_excess'.padStart(12)} ${'min'.padStart(6)} ${'max'.padStart(6)} ${'mean_ρ₀'.padStart(8)}`);
console.log('-'.repeat(42));

const omegaData = [];
for (const w of Object.keys(byW).map(Number).sort((a, b) => a - b)) {
    const group = byW[w];
    const exs = group.map(r => r.excess);
    const mean = exs.reduce((a, b) => a + b) / exs.length;
    const min = Math.min(...exs);
    const max = Math.max(...exs);
    const meanRho = group.map(r => r.rho).reduce((a, b) => a + b) / group.length;
    
    omegaData.push({ w, mean, n: group.length });
    
    console.log(
        `${String(w).padStart(2)} ${String(group.length).padStart(3)} ` +
        `${mean.toFixed(3).padStart(12)} ${min.toFixed(3).padStart(6)} ${max.toFixed(3).padStart(6)} ${meanRho.toFixed(3).padStart(8)}`
    );
}

// Fit: excess = a + b*ω
if (omegaData.length >= 2) {
    const n = omegaData.length;
    const sumW = omegaData.reduce((s, d) => s + d.w, 0);
    const sumE = omegaData.reduce((s, d) => s + d.mean, 0);
    const sumWE = omegaData.reduce((s, d) => s + d.w * d.mean, 0);
    const sumW2 = omegaData.reduce((s, d) => s + d.w * d.w, 0);
    
    const b = (n * sumWE - sumW * sumE) / (n * sumW2 - sumW * sumW);
    const a = (sumE - b * sumW) / n;
    
    console.log(`\nLinear fit: excess ≈ ${a.toFixed(3)} + ${b.toFixed(4)}·ω`);
    console.log(`Extrapolation: ω=20 → excess ≈ ${(a + 20*b).toFixed(2)}, ρ₀ ≈ ${(1/(a+20*b)).toFixed(3)}`);
    console.log(`              ω=30 → excess ≈ ${(a + 30*b).toFixed(2)}, ρ₀ ≈ ${(1/(a+30*b)).toFixed(3)}`);
    
    if (b > 0.05) {
        console.log('\n⚠ Excess grows with ω. If growth is O(ω):');
        console.log(`  • ρ₀ ~ 1/ω → f₀ ~ 1/ω → firstAlive ~ ω`);
        console.log(`  • σ* ~ ω² = O(log² p)`);
        console.log('  • BacktrackGreedy in O(p · log⁴ p) — still POLYLOG!');
    } else {
        console.log('\n✅ Excess is essentially constant — ρ₀ = Ω(1)!');
    }
}
