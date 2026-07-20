/**
 * exp01b_c6_corrected.js — Lab 22, Versão CORRIGIDA
 * ====================================================
 * Bug encontrado: Bron-Kerbosch com pivoting pula k-cliques não-maximais.
 * Correção: backtracking simples sem pivot.
 *
 * Diagnóstico: c₄(Γ) = 60·c₆/(p(p-1)) DEVE ser inteiro (edge-transitivity).
 *   p=97:  c₄(Γ) = 70 ✓
 *   p=113: c₄(Γ) = 19.9 ✗ ← BUG
 *
 * Uso: node exp01b_c6_corrected.js
 */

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

function legendreSymbol(a, p) {
    a = ((a % p) + p) % p;
    if (a === 0) return 0;
    let r = modpow(a, (p - 1) / 2, p);
    return r === p - 1 ? -1 : r === 1 ? 1 : 0;
}

function gaussianDecomp(p) {
    for (let a = 1; a * a < p; a++) {
        let rem = p - a * a;
        let b = Math.round(Math.sqrt(rem));
        if (b * b === rem) {
            if (a % 2 === 0 && b % 2 === 1) [a, b] = [b, a];
            if (a % 2 === 0) continue;
            return { a, b, u: a * a - b * b };
        }
    }
    return null;
}

function frobeniusTrace(x, p) {
    let sum = 0;
    for (let z = 0; z < p; z++) {
        let val = (z * (z - 1) * (z - x)) % p;
        val = ((val % p) + p) % p;
        sum += legendreSymbol(val, p);
    }
    return -sum;
}

// === CORRECT CLIQUE COUNTING (no pivot, guaranteed correct) ===

function countKCliques(adjBits, p, k) {
    // adjBits[v] = Set of neighbors of v (only v' > v for ordered enumeration)
    // Simple backtracking: build cliques incrementally
    let count = 0;
    
    function backtrack(clique, candidates) {
        if (clique.length === k) {
            count++;
            return;
        }
        if (clique.length + candidates.length < k) return;
        
        for (let i = 0; i < candidates.length; i++) {
            const v = candidates[i];
            // New candidates: vertices after v that are adjacent to v AND all clique members
            const newCand = [];
            for (let j = i + 1; j < candidates.length; j++) {
                if (adjBits[v].has(candidates[j])) {
                    newCand.push(candidates[j]);
                }
            }
            clique.push(v);
            backtrack(clique, newCand);
            clique.pop();
        }
    }
    
    const vertices = [];
    for (let i = 0; i < p; i++) vertices.push(i);
    backtrack([], vertices);
    return count;
}

function buildAdjacency(p) {
    const qr = new Set();
    for (let i = 1; i < p; i++) qr.add((i * i) % p);
    
    const adj = new Array(p);
    for (let i = 0; i < p; i++) adj[i] = new Set();
    
    for (let i = 0; i < p; i++) {
        for (let j = i + 1; j < p; j++) {
            if (qr.has(((j - i) % p + p) % p)) {
                adj[i].add(j);
                adj[j].add(i);
            }
        }
    }
    return adj;
}

function computeInvariants(p) {
    const gauss = gaussianDecomp(p);
    if (!gauss) return null;
    const { a, b, u } = gauss;
    
    let M2_twisted = 0, M3_twisted = 0, M2_pure = 0, M3_pure = 0, M4_pure = 0;
    
    for (let x = 2; x < p; x++) {
        const ax = frobeniusTrace(x, p);
        const chi_x = legendreSymbol(x, p);
        M2_twisted += chi_x * ax * ax;
        M3_twisted += chi_x * ax * ax * ax;
        M2_pure += ax * ax;
        M3_pure += ax * ax * ax;
        M4_pure += ax * ax * ax * ax;
    }
    
    const T5 = M2_twisted + (p - 3);
    return { p, a, b, u, M2_twisted, M3_twisted, M2_pure, M3_pure, M4_pure, T5 };
}

// === MAIN ===

function main() {
    console.log("=".repeat(72));
    console.log(" Lab 22 — exp01b: c₆ CORRECTED (no pivot BK)");
    console.log("=".repeat(72));
    console.log();
    
    const primes = [];
    for (let n = 5; n <= 500; n++) {
        if (n % 4 !== 1) continue;
        let isPrime = true;
        for (let d = 2; d * d <= n; d++) { if (n % d === 0) { isPrime = false; break; } }
        if (isPrime) primes.push(n);
    }
    
    console.log(`Primos: ${primes.length}`);
    console.log();
    console.log(`${"p".padStart(5)} | ${"c6".padStart(10)} | ${"c4(G)".padStart(8)} | ${"a".padStart(3)} ${"b".padStart(3)} ${"u".padStart(5)} | ${"M2tw".padStart(8)} ${"M3tw".padStart(10)} | ${"time".padStart(6)} | ${"check".padStart(5)}`);
    console.log("-".repeat(90));
    
    const results = [];
    
    for (const p of primes) {
        const t0 = Date.now();
        const adj = buildAdjacency(p);
        const c6 = countKCliques(adj, p, 6);
        const inv = computeInvariants(p);
        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        
        // Edge-transitivity check: c₄(Γ) = 60·c₆/(p(p-1)) must be integer
        const c4g_num = 60 * c6;
        const c4g_den = p * (p - 1);
        const c4g = c4g_num / c4g_den;
        const isInt = c4g_den > 0 && c4g_num % c4g_den === 0;
        const check = isInt ? "✓" : "✗";
        
        if (inv) {
            console.log(`${String(p).padStart(5)} | ${String(c6).padStart(10)} | ${String(isInt ? Math.round(c4g) : c4g.toFixed(2)).padStart(8)} | ${String(inv.a).padStart(3)} ${String(inv.b).padStart(3)} ${String(inv.u).padStart(5)} | ${String(inv.M2_twisted).padStart(8)} ${String(inv.M3_twisted).padStart(10)} | ${elapsed}s | ${check}`);
            results.push({ p, c6, c4_gamma: isInt ? Math.round(c4g) : c4g, ...inv });
        }
        
        if (Date.now() - t0 > 180000) {
            console.log(`  [!] p=${p} took ${elapsed}s — stopping`);
            break;
        }
    }
    
    const fs = require('fs');
    fs.writeFileSync('c6_data_corrected.json', JSON.stringify(results, null, 2));
    console.log(`\nSaved ${results.length} entries to c6_data_corrected.json`);
    
    // Verify all c₄(Γ) are integer
    const allInt = results.every(r => Number.isInteger(r.c4_gamma) || r.c6 === 0);
    console.log(`\nAll c₄(Γ) integer: ${allInt}`);
}

main();
