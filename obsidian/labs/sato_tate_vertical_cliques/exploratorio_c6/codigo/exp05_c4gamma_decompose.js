/**
 * exp05_c4gamma_decompose.js — Lab 22
 * =====================================
 * Computa c₄(Γ) diretamente (sem edge-transitivity) via Walsh-Hadamard
 * para APENAS os vértices em Γ = N(0) ∩ N(1).
 * 
 * Γ é tipicamente |Γ| ≈ (p-5)/4 vértices.
 * Para p=461: |Γ| ≈ 114 vértices.
 * 4-tuples em Γ: C(114,4) ≈ 7M — gerenciável!
 * 
 * Mas ao invés de Walsh-Hadamard de 2^14 subsets, vamos decompor
 * c₄(Γ) nos subconjuntos de ARESTAS (6 arestas para 4 vértices).
 * 
 * c₄(Γ) = Σ_{(x,y,z,w) ordered in Γ} Π_{edges} (1+χ(diff))/2 / 4!
 * 
 * Os vértices JÁ estão em Γ, então os fatores de vértice = 1.
 * Restam apenas 6 fatores de aresta → 2^6 = 64 subconjuntos!
 * 
 * Uso: node exp05_c4gamma_decompose.js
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
    return r === p - 1 ? -1 : 1;
}

function computeGamma(p) {
    // Γ = N(0) ∩ N(1) = {v : v is QR and v-1 is QR, v ≠ 0, 1}
    const qr = new Set();
    for (let i = 1; i < p; i++) qr.add((i * i) % p);
    
    const gamma = [];
    for (let v = 2; v < p; v++) {
        if (qr.has(v) && qr.has(((v - 1) % p + p) % p)) {
            gamma.push(v);
        }
    }
    return gamma;
}

function run(p) {
    console.log(`\n${"=".repeat(60)}`);
    console.log(` p = ${p}: c₄(Γ) decomposition (6-edge Walsh-Hadamard)`);
    console.log(`${"=".repeat(60)}`);
    
    const chi = new Int8Array(p);
    for (let x = 0; x < p; x++) chi[x] = legendreSymbol(x, p);
    
    const gamma = computeGamma(p);
    const gLen = gamma.length;
    console.log(`  |Γ| = ${gLen} (expected ≈ ${Math.round((p-5)/4)})`);
    
    // The 6 edge factors for 4 vertices (x,y,z,w):
    // edge 0: χ(x-y)
    // edge 1: χ(x-z)
    // edge 2: χ(x-w)
    // edge 3: χ(y-z)
    // edge 4: χ(y-w)
    // edge 5: χ(z-w)
    
    // 2^6 = 64 subsets
    const T = new Float64Array(64);
    let tupleCount = 0;
    
    for (let ix = 0; ix < gLen; ix++) {
        const x = gamma[ix];
        for (let iy = ix + 1; iy < gLen; iy++) {
            const y = gamma[iy];
            const e0 = chi[((x - y) % p + p) % p]; // χ(x-y)
            
            for (let iz = iy + 1; iz < gLen; iz++) {
                const z = gamma[iz];
                const e1 = chi[((x - z) % p + p) % p]; // χ(x-z)
                const e3 = chi[((y - z) % p + p) % p]; // χ(y-z)
                
                for (let iw = iz + 1; iw < gLen; iw++) {
                    const w = gamma[iw];
                    tupleCount++;
                    
                    const e2 = chi[((x - w) % p + p) % p]; // χ(x-w)
                    const e4 = chi[((y - w) % p + p) % p]; // χ(y-w)
                    const e5 = chi[((z - w) % p + p) % p]; // χ(z-w)
                    
                    // Build NQR signature (which edges have χ = -1)
                    let sig = 0;
                    if (e0 === -1) sig |= 1;
                    if (e1 === -1) sig |= 2;
                    if (e2 === -1) sig |= 4;
                    if (e3 === -1) sig |= 8;
                    if (e4 === -1) sig |= 16;
                    if (e5 === -1) sig |= 32;
                    
                    // Check for zeros (shouldn't happen since x≠y≠z≠w all in Gamma)
                    let hasZero = (e0 === 0 || e1 === 0 || e2 === 0 || 
                                   e3 === 0 || e4 === 0 || e5 === 0);
                    
                    if (!hasZero) {
                        // For each subset S ⊆ [6]:
                        // T_S += (-1)^|S ∩ sig|
                        for (let S = 0; S < 64; S++) {
                            const bits = S & sig;
                            // Popcount parity
                            let tmp = bits;
                            let parity = 0;
                            while (tmp) { parity ^= 1; tmp &= (tmp - 1); }
                            T[S] += (parity ? -1 : 1);
                        }
                    }
                    // If hasZero: T_S gets +1 for S not overlapping zero positions
                    // For simplicity, handle separately
                    else {
                        let zeroMask = 0;
                        if (e0 === 0) zeroMask |= 1;
                        if (e1 === 0) zeroMask |= 2;
                        if (e2 === 0) zeroMask |= 4;
                        if (e3 === 0) zeroMask |= 8;
                        if (e4 === 0) zeroMask |= 16;
                        if (e5 === 0) zeroMask |= 32;
                        
                        for (let S = 0; S < 64; S++) {
                            if (S & zeroMask) continue;
                            const bits = S & sig;
                            let tmp = bits;
                            let parity = 0;
                            while (tmp) { parity ^= 1; tmp &= (tmp - 1); }
                            T[S] += (parity ? -1 : 1);
                        }
                    }
                }
            }
        }
    }
    
    // c₄(Γ) × 2^6 = Sum T_S
    const c4g_x64 = T.reduce((a, b) => a + b, 0);
    const c4g = c4g_x64 / 64;
    
    console.log(`  Tuples: ${tupleCount}, c₄(Γ) = ${c4g}`);
    
    // Show all 64 T_S values
    const vals = {};
    for (let S = 0; S < 64; S++) {
        const v = T[S];
        if (!vals[v]) vals[v] = 0;
        vals[v]++;
    }
    
    console.log(`  Distinct T_S values: ${Object.keys(vals).length}`);
    
    return { p, c4g, T: Array.from(T), gamma_size: gLen };
}

// Run for several primes
const primes = [97, 109, 113, 137, 149, 157, 173, 181, 193, 197, 229, 233, 241, 257, 269, 277, 281, 293];
const results = [];

for (const p of primes) {
    const r = run(p);
    results.push(r);
}

// Cross-tabulate: identify patterns across primes
console.log("\n" + "=".repeat(60));
console.log(" PATTERN IDENTIFICATION");
console.log("=".repeat(60));

const patterns = new Map();
for (let S = 0; S < 64; S++) {
    const key = results.map(r => r.T[S]).join('|');
    if (!patterns.has(key)) patterns.set(key, []);
    patterns.get(key).push(S);
}

console.log(`\nDistinct patterns across ${results.length} primes: ${patterns.size}`);
console.log();

// Show patterns sorted by multiplicity
const sorted = [...patterns.entries()].sort((a, b) => b[1].length - a[1].length);
let idx = 0;
for (const [key, subsets] of sorted) {
    const vals = key.split('|').map(Number);
    const bitmasks = subsets.map(s => s.toString(2).padStart(6, '0'));
    const popcount = subsets.map(s => {
        let c = 0, tmp = s;
        while (tmp) { c++; tmp &= (tmp - 1); }
        return c;
    });
    
    console.log(`Pattern #${idx} (mult=${subsets.length}, |S|=${popcount.join(',')}):`);
    console.log(`  Subsets: ${bitmasks.join(', ')}`);
    console.log(`  Values:  [${vals.slice(0, 8).join(', ')}${vals.length > 8 ? '...' : ''}]`);
    console.log();
    idx++;
    if (idx > 20) break;
}

// Save
const fs = require('fs');
fs.writeFileSync('c4gamma_patterns.json', JSON.stringify({
    primes: primes,
    results: results.map(r => ({ p: r.p, c4g: r.c4g, T: r.T })),
    patterns: sorted.map(([key, subsets]) => ({ values: key.split('|').map(Number), subsets }))
}, null, 2));
console.log("Saved to c4gamma_patterns.json");
