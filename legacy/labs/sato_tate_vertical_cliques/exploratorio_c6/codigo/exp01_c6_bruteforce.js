/**
 * exp01_c6_bruteforce.js — Lab 22, Experimento 01
 * =================================================
 * Computar c₆(P_p) exato para primos p ≡ 1 (mod 4) até ~500.
 * Junto com todos os invariantes aritméticos necessários para regressão.
 *
 * Para cada primo p:
 * 1. Construir grafo de Paley P_p
 * 2. Contar 6-cliques via Bron-Kerbosch
 * 3. Computar p = a² + b², u = a² - b²
 * 4. Computar Frobenius traces aₓ para E_x: Y² = z(z-1)(z-x)
 * 5. Computar momentos: Σχ(x)aₓ², Σχ(x)aₓ³, Σaₓ², Σaₓ³
 *
 * Uso: node exp01_c6_bruteforce.js
 */

// === ARITHMETIC CORE ===

function legendreSymbol(a, p) {
    a = ((a % p) + p) % p;
    if (a === 0) return 0;
    let result = modpow(a, (p - 1) / 2, p);
    return result === p - 1 ? -1 : result === 1 ? 1 : 0;
}

function modpow(base, exp, mod) {
    base = ((base % mod) + mod) % mod;
    let result = 1n;
    let b = BigInt(base);
    let e = BigInt(exp);
    let m = BigInt(mod);
    while (e > 0n) {
        if (e & 1n) result = (result * b) % m;
        b = (b * b) % m;
        e >>= 1n;
    }
    return Number(result);
}

// Gaussian integer: find a, b such that p = a² + b², a odd, b even
function gaussianDecomp(p) {
    for (let a = 1; a * a < p; a++) {
        let rem = p - a * a;
        let b = Math.round(Math.sqrt(rem));
        if (b * b === rem) {
            // Ensure a odd, b even (swap if needed)
            if (a % 2 === 0 && b % 2 === 1) [a, b] = [b, a];
            if (a % 2 === 0) continue; // both even, skip
            return { a, b, u: a * a - b * b };
        }
    }
    return null;
}

// Frobenius trace of Legendre curve E_x: Y² = z(z-1)(z-x)
function frobeniusTrace(x, p) {
    let sum = 0;
    for (let z = 0; z < p; z++) {
        let val = (z * (z - 1) * (z - x)) % p;
        val = ((val % p) + p) % p;
        sum += legendreSymbol(val, p);
    }
    return -sum;
}

// === PALEY GRAPH CONSTRUCTION ===

function buildPaleyAdjacency(p) {
    // QR set
    const qr = new Set();
    for (let i = 1; i < p; i++) {
        let sq = (i * i) % p;
        qr.add(sq);
    }
    
    // Adjacency lists
    const adj = new Array(p);
    for (let i = 0; i < p; i++) adj[i] = [];
    
    for (let i = 0; i < p; i++) {
        for (let j = i + 1; j < p; j++) {
            let diff = ((j - i) % p + p) % p;
            if (qr.has(diff)) {
                adj[i].push(j);
                adj[j].push(i);
            }
        }
    }
    return { adj, qr };
}

// === CLIQUE COUNTING (Bron-Kerbosch) ===

function countCliques(adj, p, targetK) {
    let count = 0;
    
    // Adjacency as bitset for speed (for small p)
    const bitAdj = new Array(p);
    for (let i = 0; i < p; i++) {
        bitAdj[i] = new Set(adj[i]);
    }
    
    function bronKerbosch(R, P, X) {
        if (R.length === targetK) {
            count++;
            return;
        }
        if (R.length + P.length < targetK) return;
        
        // Pivot: choose vertex in P∪X with max connections to P
        let pivot = -1, maxDeg = -1;
        for (const v of P) {
            let d = 0;
            for (const u of P) if (bitAdj[v].has(u)) d++;
            if (d > maxDeg) { maxDeg = d; pivot = v; }
        }
        for (const v of X) {
            let d = 0;
            for (const u of P) if (bitAdj[v].has(u)) d++;
            if (d > maxDeg) { maxDeg = d; pivot = v; }
        }
        
        // Candidates: P \ N(pivot)
        const candidates = [];
        for (const v of P) {
            if (pivot === -1 || !bitAdj[pivot].has(v)) {
                candidates.push(v);
            }
        }
        
        for (const v of candidates) {
            const newR = [...R, v];
            const newP = P.filter(u => bitAdj[v].has(u));
            const newX = X.filter(u => bitAdj[v].has(u));
            bronKerbosch(newR, newP, newX);
            P = P.filter(u => u !== v);
            X.push(v);
        }
    }
    
    const vertices = [];
    for (let i = 0; i < p; i++) vertices.push(i);
    bronKerbosch([], vertices, []);
    return count;
}

// === ARITHMETIC INVARIANTS ===

function computeInvariants(p) {
    const gauss = gaussianDecomp(p);
    if (!gauss) return null;
    
    const { a, b, u } = gauss;
    
    // Frobenius traces for all x ∈ F_p \ {0, 1}
    const traces = {};
    let M2_twisted = 0;   // Σ χ(x) · aₓ²
    let M3_twisted = 0;   // Σ χ(x) · aₓ³
    let M2_pure = 0;      // Σ aₓ²
    let M3_pure = 0;      // Σ aₓ³
    let M4_pure = 0;      // Σ aₓ⁴
    let M2_twisted_abs = 0; // Σ |χ(x)| · aₓ² (= Σ aₓ² for x≠0,1)
    
    for (let x = 2; x < p; x++) {
        const ax = frobeniusTrace(x, p);
        const chi_x = legendreSymbol(x, p);
        traces[x] = ax;
        
        M2_twisted += chi_x * ax * ax;
        M3_twisted += chi_x * ax * ax * ax;
        M2_pure += ax * ax;
        M3_pure += ax * ax * ax;
        M4_pure += ax * ax * ax * ax;
    }
    
    // c₃(Γ) from c₅ formula (for verification)
    const T5 = M2_twisted + (p - 3);
    const c3_gamma_x3072 = (p*p*p - 54*p*p + 866*p - 3579) + 12*u*(p-19) + 15*T5;
    
    return {
        p, a, b, u,
        M2_twisted,  // Σ χ(x)·aₓ²
        M3_twisted,  // Σ χ(x)·aₓ³  ← CANDIDATE for c₆!
        M2_pure,     // Σ aₓ²
        M3_pure,     // Σ aₓ³       ← CANDIDATE for c₆!
        M4_pure,     // Σ aₓ⁴
        T5,
        c3_gamma_x3072,
    };
}

// === MAIN ===

function main() {
    console.log("=".repeat(72));
    console.log(" Lab 22 — exp01: c₆(P_p) Brute Force + Invariantes");
    console.log("=".repeat(72));
    console.log();
    
    // Primes p ≡ 1 (mod 4), ascending
    const primes = [];
    for (let n = 5; n <= 400; n++) {
        if (n % 4 !== 1) continue;
        let isPrime = true;
        for (let d = 2; d * d <= n; d++) {
            if (n % d === 0) { isPrime = false; break; }
        }
        if (isPrime) primes.push(n);
    }
    
    console.log(`Primos p ≡ 1 (mod 4) até 400: ${primes.length}`);
    console.log();
    
    const results = [];
    
    console.log(`${"p".padStart(5)} | ${"c6".padStart(10)} | ${"a".padStart(3)} ${"b".padStart(3)} ${"u".padStart(5)} | ${"M2tw".padStart(8)} ${"M3tw".padStart(10)} ${"M3pure".padStart(10)} | ${"time".padStart(6)}`);
    console.log("-".repeat(85));
    
    for (const p of primes) {
        const t0 = Date.now();
        
        // Build Paley graph
        const { adj } = buildPaleyAdjacency(p);
        
        // Count 6-cliques
        const c6 = countCliques(adj, p, 6);
        
        // Compute invariants
        const inv = computeInvariants(p);
        
        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        
        if (inv) {
            console.log(`${String(p).padStart(5)} | ${String(c6).padStart(10)} | ${String(inv.a).padStart(3)} ${String(inv.b).padStart(3)} ${String(inv.u).padStart(5)} | ${String(inv.M2_twisted).padStart(8)} ${String(inv.M3_twisted).padStart(10)} ${String(inv.M3_pure).padStart(10)} | ${elapsed}s`);
            
            results.push({
                p, c6,
                ...inv,
            });
        }
        
        // Stop if taking too long
        if (Date.now() - t0 > 120000) {
            console.log(`  [!] p=${p} took ${elapsed}s — stopping here`);
            break;
        }
    }
    
    // Save results
    const fs = require('fs');
    fs.writeFileSync('c6_data.json', JSON.stringify(results, null, 2));
    console.log();
    console.log(`Saved ${results.length} entries to c6_data.json`);
    
    // Quick analysis: compute residuals
    if (results.length >= 5) {
        console.log();
        console.log("=".repeat(72));
        console.log(" ANALYSIS: What does c₆ depend on beyond (p, u)?");
        console.log("=".repeat(72));
        console.log();
        
        // For c₅, the formula was:
        // c₅ = p(p-1)/40 · c₃(Γ)
        // 3072·c₃(Γ) = poly(p) + 12u(p-19) + 15·T₅
        // T₅ = Σχ(x)aₓ² + (p-3)
        
        // For c₆, by analogy (edge-transitivity):
        // c₆ = p(p-1)/2·15 · c₄(Γ) = p(p-1)/30 · c₄(Γ)
        // Wait: |E| = p(p-1)/4, and each 6-clique has C(6,2)=15 edges
        // c₆ = |E|/15 · c₄(Γ) = p(p-1)/(4·15) · c₄(Γ) = p(p-1)/60 · c₄(Γ)
        
        for (const r of results) {
            if (r.p < 13) continue;
            const c4_gamma = r.c6 * 60 / (r.p * (r.p - 1));
            
            // Subtract polynomial part (fit against known structure)
            // We need to find what c₄(Γ) looks like
            if (Number.isInteger(c4_gamma)) {
                console.log(`  p=${r.p}: c₆=${r.c6}, c₄(Γ)=${c4_gamma}`);
            } else {
                console.log(`  p=${r.p}: c₆=${r.c6}, c₄(Γ)=${c4_gamma.toFixed(4)} (NOT integer — check edge-trans)`);
            }
        }
    }
}

main();
