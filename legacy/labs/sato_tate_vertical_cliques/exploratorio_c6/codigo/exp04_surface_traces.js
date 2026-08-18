/**
 * exp04_surface_traces.js — Lab 22, Experimento 04
 * ==================================================
 * Computar traços de Frobenius de superfícies candidatas para c₆.
 *
 * O resíduo de c₆ após subtrair poly(p,u) + α·T₅ deve ser explicado
 * por um invariante de uma superfície algébrica sobre F_p.
 *
 * Candidatos:
 *
 * 1) Superfície S₁: y² = x(x-1)(x-t)(t-1)(t-s)(s-1)
 *    → Produto de 3 curvas de Legendre com parâmetros ligados
 *
 * 2) Superfície S₂: Σ_{x,y} χ(x)·χ(y)·aₓ·aᵧ·χ(x-y)
 *    → "Twisted bilinear Frobenius sum" (vem da Walsh-Hadamard)
 *
 * 3) Superfície S₃: Σ_{x} χ(x)·aₓ·a_{1-x}  
 *    → Convolução de Frobenius sob a involução x↦1-x
 *
 * 4) Superfície S₄: Σ_{x,y} χ(x(x-1)(x-y))·χ(y(y-1))
 *    → Soma de caracteres bidimensional (4-clique structure)
 *
 * Uso: node exp04_surface_traces.js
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

function frobeniusTrace(x, p, chi) {
    let sum = 0;
    for (let z = 0; z < p; z++) {
        let val = (z * ((z - 1 + p) % p) * ((z - x + p) % p)) % p;
        sum += chi[val];
    }
    return -sum;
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

function computeForPrime(p) {
    // Precompute
    const chi = new Int8Array(p);
    for (let x = 0; x < p; x++) chi[x] = legendreSymbol(x, p);
    
    // Frobenius traces a_x for x ∈ {2, ..., p-1}
    const ax = new Array(p).fill(0);
    for (let x = 2; x < p; x++) {
        ax[x] = frobeniusTrace(x, p, chi);
    }
    
    // Known moments
    let T5 = 0; // Σ χ(x)·a_x² + (p-3)
    for (let x = 2; x < p; x++) {
        T5 += chi[x] * ax[x] * ax[x];
    }
    T5 += (p - 3);
    
    // === CANDIDATE INVARIANTS ===
    
    // S1: Σ χ(x)·a_x·a_{1-x} — "Frobenius convolution under involution"
    // This measures the correlation of Frobenius traces under x↦1-x
    let S1 = 0;
    for (let x = 2; x < p; x++) {
        const x1 = ((1 - x) % p + p) % p;
        if (x1 >= 2 && x1 < p) {
            S1 += chi[x] * ax[x] * ax[x1];
        }
    }
    
    // S2: Σ a_x · a_{1-x} — pure (no twist)
    let S2 = 0;
    for (let x = 2; x < p; x++) {
        const x1 = ((1 - x) % p + p) % p;
        if (x1 >= 2 && x1 < p) {
            S2 += ax[x] * ax[x1];
        }
    }
    
    // S3: Σ_{x,y ≠ 0,1, x≠y} χ(x-y) · a_x · a_y
    // This is the "cross Frobenius sum" that naturally appears from Walsh-Hadamard
    let S3 = 0;
    for (let x = 2; x < p; x++) {
        for (let y = 2; y < p; y++) {
            if (x === y) continue;
            S3 += chi[((x - y) % p + p) % p] * ax[x] * ax[y];
        }
    }
    
    // S4: Σ χ(x) · a_x · a_{x/(x-1)} — rational involution
    // x/(x-1) = 1 + 1/(x-1) maps Legendre params
    let S4 = 0;
    for (let x = 2; x < p; x++) {
        const xm1 = ((x - 1) % p + p) % p;
        if (xm1 === 0) continue;
        const inv_xm1 = modpow(xm1, p - 2, p);
        const y = (x * inv_xm1) % p;
        if (y >= 2 && y < p) {
            S4 += chi[x] * ax[x] * ax[y];
        }
    }
    
    // S5: Σ_{x≠0,1} a_x³·χ(x(x-1))  — a potential weight-3 contributor
    let S5 = 0;
    for (let x = 2; x < p; x++) {
        const xx1 = (x * ((x - 1 + p) % p)) % p;
        S5 += ax[x] * ax[x] * ax[x] * chi[xx1];
    }
    
    // S6: Σ_{x≠0,1} a_x² · a_{1-x} — mixed cubic moment with involution
    let S6 = 0;
    for (let x = 2; x < p; x++) {
        const x1 = ((1 - x) % p + p) % p;
        if (x1 >= 2 && x1 < p) {
            S6 += ax[x] * ax[x] * ax[x1];
        }
    }
    
    // S7: #F_p-points on the "diagonal" surface 
    // Count: #{(x,y) ∈ (F_p\{0,1})² | χ(x)=χ(y)=χ(x-y)=χ(x-1)=χ(y-1)=1}
    // This is |Γ ∩ Γ| type count — common neighbors forming edges
    let S7 = 0;
    for (let x = 2; x < p; x++) {
        if (chi[x] !== 1 || chi[((x-1)%p+p)%p] !== 1) continue;
        for (let y = 2; y < p; y++) {
            if (x === y) continue;
            if (chi[y] !== 1 || chi[((y-1)%p+p)%p] !== 1) continue;
            if (chi[((x-y)%p+p)%p] === 1) S7++;
        }
    }
    
    return { T5, S1, S2, S3, S4, S5, S6, S7 };
}

// === MAIN ===

const fs = require('fs');
const data = JSON.parse(fs.readFileSync('c6_data_corrected.json', 'utf8'));

console.log("Lab 22 — exp04: Surface Traces for c₆ residual");
console.log("=".repeat(72));
console.log();

console.log(`${"p".padStart(5)} | ${"c4g".padStart(7)} | ${"T5".padStart(7)} | ${"S1".padStart(8)} ${"S2".padStart(8)} ${"S3".padStart(10)} ${"S4".padStart(8)} ${"S5".padStart(10)} ${"S6".padStart(10)} ${"S7".padStart(8)}`);
console.log("-".repeat(100));

const output = [];

for (const d of data) {
    if (d.c6 === 0) continue;
    
    const p = d.p;
    const t0 = Date.now();
    const inv = computeForPrime(p);
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    
    const c4g = d.c4_gamma || Math.round(60 * d.c6 / (p * (p-1)));
    
    console.log(`${String(p).padStart(5)} | ${String(c4g).padStart(7)} | ${String(inv.T5).padStart(7)} | ${String(inv.S1).padStart(8)} ${String(inv.S2).padStart(8)} ${String(inv.S3).padStart(10)} ${String(inv.S4).padStart(8)} ${String(inv.S5).padStart(10)} ${String(inv.S6).padStart(10)} ${String(inv.S7).padStart(8)} | ${elapsed}s`);
    
    output.push({ p, c4g, ...inv, a: d.a, b: d.b, u: d.u });
    
    if (Date.now() - t0 > 120000) break;
}

fs.writeFileSync('surface_traces.json', JSON.stringify(output, null, 2));
console.log(`\nSaved ${output.length} entries to surface_traces.json`);
