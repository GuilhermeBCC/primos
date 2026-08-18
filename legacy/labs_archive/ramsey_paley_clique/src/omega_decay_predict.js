#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// DECAY ANALYSIS: Can we predict ω(P_p) from the decay 
// pattern of c_k WITHOUT computing all c_k?
//
// Strategy:
// 1. Compute full clique polynomial for P_p (p ≤ 300)
// 2. Analyze ratios r_k = c_{k+1}/c_k
// 3. Look for a predictor of ω
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) >> 1;
    while (exp > 0) {
        if (exp & 1) r = (r * base) % p;
        base = (base * base) % p;
        exp >>= 1;
    }
    return r === 1 ? 1 : -1;
}

function buildPaleyAdj(p) {
    // adjacency as bitsets for speed
    const adj = new Array(p);
    for (let i = 0; i < p; i++) adj[i] = new Uint8Array(p);
    for (let i = 0; i < p; i++)
        for (let j = i + 1; j < p; j++)
            if (legendreSymbol(j - i, p) === 1) {
                adj[i][j] = 1;
                adj[j][i] = 1;
            }
    return adj;
}

function countCliques(adj, p) {
    // Count c_k for all k using BFS/enumeration
    // c_k = number of k-cliques
    const cliques = [1, p]; // c_0 = 1, c_1 = p
    
    // For k >= 2: enumerate k-cliques by extension
    // Start with edges, extend to triangles, etc.
    let prevLevel = []; // list of (k-1)-cliques as sorted arrays
    
    // Level 2: edges
    const edges = [];
    for (let i = 0; i < p; i++)
        for (let j = i + 1; j < p; j++)
            if (adj[i][j]) edges.push([i, j]);
    cliques.push(edges.length);
    prevLevel = edges;
    
    // Level k >= 3: extend each (k-1)-clique by one vertex
    for (let k = 3; k <= 20; k++) {
        const nextLevel = [];
        const seen = new Set();
        
        for (const clique of prevLevel) {
            const maxV = clique[clique.length - 1];
            for (let v = maxV + 1; v < p; v++) {
                // Check if v is adjacent to all vertices in clique
                let ok = true;
                for (const u of clique) {
                    if (!adj[u][v]) { ok = false; break; }
                }
                if (ok) {
                    const newClique = [...clique, v];
                    const key = newClique.join(',');
                    if (!seen.has(key)) {
                        seen.add(key);
                        nextLevel.push(newClique);
                    }
                }
            }
        }
        
        if (nextLevel.length === 0) break;
        cliques.push(nextLevel.length);
        prevLevel = nextLevel;
    }
    
    return cliques;
}

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// ═══ COMPUTE FULL CLIQUE POLYNOMIALS ═══

console.log(`  ═══ FULL CLIQUE POLYNOMIALS OF PALEY GRAPHS ═══\n`);

const primes = [];
for (let p = 5; p <= 300; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    primes.push(p);
}

const allResults = [];

for (const p of primes) {
    const t0 = Date.now();
    const adj = buildPaleyAdj(p);
    const ck = countCliques(adj, p);
    const dt = Date.now() - t0;
    const omega = ck.length - 1;
    const [a, b] = gaussCanonical(p);
    
    allResults.push({ p, a, b, omega, ck, dt });
    
    const ckStr = ck.map((c, i) => `c${i}=${c}`).join(', ');
    console.log(`  P_${String(p).padStart(3)} (ω=${omega}): ${ckStr}  [${dt}ms]`);
}

// ═══ DECAY ANALYSIS ═══

console.log(`\n  ═══ DECAY RATIOS r_k = c_{k+1}/c_k ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'r1'.padStart(8)} ${'r2'.padStart(8)} ${'r3'.padStart(8)} ${'r4'.padStart(8)} ${'r5'.padStart(8)} ${'r6'.padStart(8)}`);

for (const r of allResults) {
    const ratios = [];
    for (let k = 1; k < r.ck.length; k++) {
        ratios.push(r.ck[k] / r.ck[k-1]);
    }
    const rStr = ratios.map(v => v.toFixed(3).padStart(8)).join('');
    console.log(`  ${String(r.p).padStart(5)} ${String(r.omega).padStart(2)} ${rStr}`);
}

// ═══ NORMALIZED DECAY ═══
// For random G(n, 1/2): c_k ≈ C(n,k) × 2^{-C(k,2)}
// So r_k = c_{k+1}/c_k ≈ (n-k)/(k+1) × 2^{-k}
// Define: ρ_k = r_k / [(p-k)/(k+1) × 2^{-k}]
// If ρ_k ≈ 1, Paley behaves like random

console.log(`\n  ═══ NORMALIZED RATIO ρ_k = r_k / r_k(random) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'ρ2'.padStart(8)} ${'ρ3'.padStart(8)} ${'ρ4'.padStart(8)} ${'ρ5'.padStart(8)} ${'ρ6'.padStart(8)}`);

for (const r of allResults) {
    const rhos = [];
    for (let k = 1; k < r.ck.length; k++) {
        const rk = r.ck[k] / r.ck[k-1];
        const rk_random = (r.p - k) / (k + 1) * Math.pow(2, -k);
        rhos.push(rk / rk_random);
    }
    const rStr = rhos.slice(1).map(v => v.toFixed(4).padStart(8)).join('');
    console.log(`  ${String(r.p).padStart(5)} ${String(r.omega).padStart(2)} ${rStr}`);
}

// ═══ KEY QUESTION: r_{ω-1} → 0 pattern ═══
// The LAST ratio before extinction

console.log(`\n  ═══ LAST RATIO BEFORE EXTINCTION ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c_{ω-1}'.padStart(10)} ${'c_ω'.padStart(10)} ${'r_last'.padStart(10)} ${'1/r_last'.padStart(10)}`);

for (const r of allResults) {
    const omega = r.omega;
    const c_prev = r.ck[omega - 1];
    const c_last = r.ck[omega];
    const r_last = c_last / c_prev;
    console.log(`  ${String(r.p).padStart(5)} ${String(omega).padStart(2)} ${String(c_prev).padStart(10)} ${String(c_last).padStart(10)} ${r_last.toFixed(6).padStart(10)} ${(1/r_last).toFixed(2).padStart(10)}`);
}

// ═══ PREDICTION: Can we predict ω from c_1, c_2, c_3 alone? ═══

console.log(`\n  ═══ PREDICTION FROM LOW-ORDER TERMS ═══\n`);
console.log(`  For each p, estimate ω from the formula:`);
console.log(`    ω_est = max k such that C(p,k) × 2^{-C(k,2)} > 1\n`);

for (const r of allResults) {
    // Quasi-random estimate
    let omega_est = 1;
    for (let k = 2; k <= 50; k++) {
        // C(p,k) × 2^{-C(k,2)}
        let logVal = 0;
        for (let i = 0; i < k; i++) logVal += Math.log2(r.p - i) - Math.log2(i + 1);
        logVal -= k * (k - 1) / 2;
        if (logVal > 0) omega_est = k;
        else break;
    }
    
    // Also try: use c_3/c_2 extrapolation
    const r2 = r.ck[2] / r.ck[1]; // c2/c1
    const r3 = r.ck.length > 3 ? r.ck[3] / r.ck[2] : 0; // c3/c2
    
    const match = omega_est === r.omega ? '✅' : (Math.abs(omega_est - r.omega) <= 1 ? '≈' : '❌');
    console.log(`  P_${String(r.p).padStart(3)}: ω_real=${r.omega}, ω_QR=${omega_est} ${match}  r₂=${r2.toFixed(3)}, r₃=${r3.toFixed(3)}`);
}
