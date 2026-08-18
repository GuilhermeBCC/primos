#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E1g: EXTEND ρ₀ VERIFICATION TO LARGER PRIMES
//
// Focus: primes p > 450 with ω ≥ 9
// For each prime: find all ω-cliques containing {0,1}
// Compute ρ₀ = (ω-2)²/(b₀·meanOL) directly
//
// KEY QUESTION: Does ρ₀ stay bounded away from 0 for larger p?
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

function findMaxCliques(adj, p, prefix) {
    const results = []; let maxSz = 0;
    const maxV = Math.max(...prefix);
    let initP = new Set();
    for (let v = maxV + 1; v < p; v++) {
        let ok = true;
        for (const r of prefix) if (!adj[r][v]) { ok = false; break; }
        if (ok) initP.add(v);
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
    bk([...prefix], initP, new Set());
    return results.filter(c => c.length === maxSz);
}

// Primes p ≡ 1 (mod 4), p > 450
const primes = [];
for (let p = 461; p <= 800; p++) {
    if (p % 4 !== 1) continue;
    // Quick primality test
    let isPrime = p > 1;
    for (let d = 2; d * d <= p; d++) {
        if (p % d === 0) { isPrime = false; break; }
    }
    if (isPrime) primes.push(p);
}

console.log('═══ ρ₀ FOR LARGER PRIMES (p > 450) ═══\n');
console.log(`${'p'.padStart(4)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(6)} ${'b₀'.padStart(4)} ${'meanOL'.padStart(7)} ${'ρ₀'.padStart(6)} ${'f₀_PZ'.padStart(7)} ${'time'.padStart(7)}`);
console.log('-'.repeat(55));

const results = [];

for (const p of primes) {
    const t0 = Date.now();
    const adj = buildPaleyAdj(p);
    const cliques = findMaxCliques(adj, p, [0, 1]);
    
    if (cliques.length < 2) {
        const omega = cliques.length > 0 ? cliques[0].length : 0;
        console.log(`${String(p).padStart(4)} ${String(omega).padStart(2)} ${String(cliques.length).padStart(6)}   (singleton — skip)`);
        continue;
    }
    
    const omega = cliques[0].length;
    const c01 = cliques.length;
    const b0 = Math.floor(p / 4); // approximate
    
    // Compute mean overlap (sample if too many pairs)
    const maxPairs = 200000;
    const totalPairs = c01 * (c01 - 1) / 2;
    let totalOL = 0, pairs = 0;
    
    if (totalPairs > maxPairs) {
        for (let s = 0; s < maxPairs; s++) {
            const i = Math.floor(Math.random() * c01);
            let j = Math.floor(Math.random() * (c01 - 1));
            if (j >= i) j++;
            let ol = 0;
            const S = new Set(cliques[i]);
            for (const v of cliques[j]) if (v !== 0 && v !== 1 && S.has(v)) ol++;
            totalOL += ol; pairs++;
        }
    } else {
        for (let i = 0; i < c01; i++) {
            const S = new Set(cliques[i]);
            for (let j = i + 1; j < c01; j++) {
                let ol = 0;
                for (const v of cliques[j]) if (v !== 0 && v !== 1 && S.has(v)) ol++;
                totalOL += ol; pairs++;
            }
        }
    }
    
    const meanOL = totalOL / pairs;
    const tailSize = omega - 2;
    const rho = tailSize * tailSize / (b0 * meanOL);
    
    const EYw = tailSize * c01 / b0;
    const trueDelta = (c01 - 1) * meanOL / tailSize;
    const f_PZ = Math.min(EYw / (1 + trueDelta), 1.0);
    
    const time = Date.now() - t0;
    
    console.log(
        `${String(p).padStart(4)} ${String(omega).padStart(2)} ${String(c01).padStart(6)} ` +
        `${String(b0).padStart(4)} ${meanOL.toFixed(3).padStart(7)} ` +
        `${rho.toFixed(3).padStart(6)} ${f_PZ.toFixed(3).padStart(7)} ${String(time).padStart(6)}ms`
    );
    
    results.push({ p, omega, c01, b0, meanOL, rho, f_PZ, time });
    
    if (time > 120000) {
        console.log('  ⚠ Too slow, stopping');
        break;
    }
}

console.log('\n═══ SUMMARY ═══\n');
if (results.length > 0) {
    const rhos = results.map(r => r.rho);
    console.log(`Primes tested: ${results.length}`);
    console.log(`ρ₀ range: [${Math.min(...rhos).toFixed(3)}, ${Math.max(...rhos).toFixed(3)}]`);
    console.log(`ρ₀ mean: ${(rhos.reduce((a,b)=>a+b)/rhos.length).toFixed(3)}`);
    console.log(`All ρ₀ ≥ 0.4? ${rhos.every(r => r >= 0.4) ? '✅' : '❌'}`);
    console.log(`f₀_PZ range: [${Math.min(...results.map(r=>r.f_PZ)).toFixed(3)}, ${Math.max(...results.map(r=>r.f_PZ)).toFixed(3)}]`);
}
