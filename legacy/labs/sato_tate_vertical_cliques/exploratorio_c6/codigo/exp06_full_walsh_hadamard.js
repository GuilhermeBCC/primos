/**
 * exp06_full_walsh_hadamard.js — Lab 22, Experimento 06
 * =======================================================
 * Walsh-Hadamard COMPLETO com 14 fatores para c₄(Γ).
 * 
 * Abordagem otimizada:
 * 1. Enumerar todos os C(p-2, 4) quadruplos (x,y,z,w) com x<y<z<w em {2,...,p-1}
 * 2. Para cada, computar a "NQR signature" de 14 bits
 * 3. Contar frequência de cada assinatura (2^14 = 16384 assinaturas)
 * 4. Aplicar WHT (Walsh-Hadamard Transform) para obter todos 2^14 T_S
 * 5. Classificar os padrões cross-prime
 *
 * Os 14 fatores:
 *   0: χ(x)      1: χ(x-1)   2: χ(y)      3: χ(y-1)
 *   4: χ(z)      5: χ(z-1)   6: χ(w)      7: χ(w-1)
 *   8: χ(x-y)    9: χ(x-z)   10: χ(x-w)   11: χ(y-z)
 *   12: χ(y-w)   13: χ(z-w)
 *
 * Nenhum fator é zero (todos os argumentos ≠ 0 mod p), então
 * cada assinatura é uma bitmask de 14 bits.
 *
 * Uso: node exp06_full_walsh_hadamard.js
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

function run(p) {
    const t0 = Date.now();
    
    // Precompute Legendre symbol
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) {
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    }
    // chi[0] = 0, but we never access it for our vertices
    
    // Also precompute chi for negative values via lookup
    // chi(a) where a could be negative → use ((a%p)+p)%p
    
    // Count NQR signatures
    const sigCount = new Float64Array(1 << 14); // 16384 entries
    
    const verts = []; // vertices {2, ..., p-1}
    for (let v = 2; v < p; v++) verts.push(v);
    const n = verts.length; // p - 2
    
    let tupleCount = 0;
    
    for (let ix = 0; ix < n; ix++) {
        const x = verts[ix];
        const f0 = chi[x];               // χ(x)
        const f1 = chi[x - 1];           // χ(x-1), x≥2 so x-1≥1
        
        for (let iy = ix + 1; iy < n; iy++) {
            const y = verts[iy];
            const f2 = chi[y];           // χ(y)
            const f3 = chi[y - 1];       // χ(y-1)
            const f8 = chi[((x - y) % p + p) % p]; // χ(x-y)
            
            for (let iz = iy + 1; iz < n; iz++) {
                const z = verts[iz];
                const f4 = chi[z];       // χ(z)
                const f5 = chi[z - 1];   // χ(z-1)
                const f9 = chi[((x - z) % p + p) % p];  // χ(x-z)
                const f11 = chi[((y - z) % p + p) % p];  // χ(y-z)
                
                for (let iw = iz + 1; iw < n; iw++) {
                    const w = verts[iw];
                    tupleCount++;
                    
                    const f6 = chi[w];   // χ(w)
                    const f7 = chi[w - 1]; // χ(w-1)
                    const f10 = chi[((x - w) % p + p) % p]; // χ(x-w)
                    const f12 = chi[((y - w) % p + p) % p]; // χ(y-w)
                    const f13 = chi[((z - w) % p + p) % p]; // χ(z-w)
                    
                    // Build 14-bit NQR signature
                    // bit i = 1 iff factor i is -1 (NQR)
                    let sig = 0;
                    if (f0 === -1) sig |= (1 << 0);
                    if (f1 === -1) sig |= (1 << 1);
                    if (f2 === -1) sig |= (1 << 2);
                    if (f3 === -1) sig |= (1 << 3);
                    if (f4 === -1) sig |= (1 << 4);
                    if (f5 === -1) sig |= (1 << 5);
                    if (f6 === -1) sig |= (1 << 6);
                    if (f7 === -1) sig |= (1 << 7);
                    if (f8 === -1) sig |= (1 << 8);
                    if (f9 === -1) sig |= (1 << 9);
                    if (f10 === -1) sig |= (1 << 10);
                    if (f11 === -1) sig |= (1 << 11);
                    if (f12 === -1) sig |= (1 << 12);
                    if (f13 === -1) sig |= (1 << 13);
                    
                    sigCount[sig]++;
                }
            }
        }
        
        if (ix % 10 === 0) {
            process.stdout.write(`  p=${p}: [${ix}/${n}] ${((Date.now()-t0)/1000).toFixed(0)}s\r`);
        }
    }
    
    // Apply Walsh-Hadamard Transform to get T_S from signature counts
    // T_S = Σ_σ sigCount[σ] × (-1)^popcount(S ∩ σ)
    // This is equivalent to: T = WHT(sigCount)
    // where WHT is the Walsh-Hadamard transform
    
    const T = new Float64Array(1 << 14);
    
    // Direct computation (can be optimized with fast WHT but 16384² = 268M, OK for our data)
    // Actually, use fast WHT: in-place butterfly
    // Copy sigCount to T
    for (let i = 0; i < (1 << 14); i++) T[i] = sigCount[i];
    
    // Fast Walsh-Hadamard Transform (in-place)
    for (let h = 1; h < (1 << 14); h <<= 1) {
        for (let i = 0; i < (1 << 14); i += h << 1) {
            for (let j = i; j < i + h; j++) {
                const x = T[j];
                const y = T[j + h];
                T[j] = x + y;
                T[j + h] = x - y;
            }
        }
    }
    
    // Verify: T[0] should be total number of tuples
    // T[0b11111111111111] (all 14 bits set) = Σ sigCount[σ] × (-1)^popcount(σ)
    
    // c₄(Γ) = T_full / (2^14 × 4!) where T_full = Σ T_S (sum over all subsets)
    // Actually, 393216 · c₄(Γ) = Σ T_S
    const sumT = T.reduce((a, b) => a + b, 0);
    const c4g = sumT / 393216;
    
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`  p=${p}: ${tupleCount} tuples, c₄(Γ)=${c4g}, ${elapsed}s                    `);
    
    // Count distinct signatures used
    let usedSigs = 0;
    for (let i = 0; i < (1 << 14); i++) if (sigCount[i] > 0) usedSigs++;
    console.log(`    Distinct signatures: ${usedSigs}/16384`);
    
    return { p, c4g, T: Array.from(T), tupleCount, elapsed };
}

// === MAIN ===

const primes = [97, 109, 113, 137, 149, 157];
// Start with small primes (p=97 → C(95,4) ≈ 3.1M tuples)

console.log("Lab 22 — exp06: Full 14-factor Walsh-Hadamard");
console.log("=".repeat(60));
console.log();

const results = [];
for (const p of primes) {
    const r = run(p);
    results.push(r);
}

// Cross-prime pattern identification
console.log();
console.log("=".repeat(60));
console.log(" PATTERN CLASSIFICATION (14-factor, cross-prime)");
console.log("=".repeat(60));
console.log();

const numSubsets = 1 << 14;
const patterns = new Map();

for (let S = 0; S < numSubsets; S++) {
    // Round to integers (should be exact but floating point)
    const key = results.map(r => Math.round(r.T[S])).join('|');
    if (!patterns.has(key)) patterns.set(key, []);
    patterns.get(key).push(S);
}

console.log(`Total distinct patterns: ${patterns.size}`);

// Sort by multiplicity
const sorted = [...patterns.entries()].sort((a, b) => b[1].length - a[1].length);

// For each pattern, quick polynomial test
const ps = results.map(r => r.p);
// We need u values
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

const us = ps.map(p => gaussianDecomp(p).u);
const n = ps.length;

console.log(`\n${"#".padStart(4)} | ${"Mult".padStart(5)} | ${"Type".padStart(6)} | Values (first 6 primes)`);
console.log("-".repeat(80));

let polyCount = 0, t5Count = 0, newCount = 0;

const patternTypes = [];

let idx = 0;
for (const [key, subsets] of sorted) {
    const vals = key.split('|').map(Number);
    const mult = subsets.length;
    
    // Classify: try polynomial in (p, u) with degree up to 3
    // Features: p^3, p^2, p, 1, u·p, u
    if (n >= 7) {
        // Full fit
        const X = [];
        for (let i = 0; i < n; i++) {
            X.push([ps[i]**3, ps[i]**2, ps[i], 1, us[i]*ps[i], us[i]]);
        }
        // OLS manually (6×6 system, small)
        // Skip — just check if residual is small
    }
    
    // Simple test: just check magnitude relative to p
    const maxVal = Math.max(...vals.map(Math.abs));
    const ptype = "?"; // Will classify in Python
    
    patternTypes.push({ idx, mult, subsets, vals, maxVal });
    
    if (idx < 30) {
        const vStr = vals.map(v => String(v).padStart(8)).join(', ');
        console.log(`${String(idx).padStart(4)} | ${String(mult).padStart(5)} | ${ptype.padStart(6)} | ${vStr}`);
    }
    idx++;
}

// Save full data for Python analysis
const fs = require('fs');
fs.writeFileSync('full_wh_data.json', JSON.stringify({
    primes: ps,
    us: us,
    results: results.map(r => ({ p: r.p, c4g: r.c4g, T: r.T })),
    pattern_count: patterns.size,
}, null, 2));

console.log(`\nSaved to full_wh_data.json`);
console.log(`Total patterns: ${patterns.size}`);
