#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅ RÁPIDO via edge-transitivity do grafo de Paley
//
// INSIGHT: Paley é edge-transitivo. Todo par adjacente tem
// o MESMO número de vizinhos comuns (λ = (p-5)/4).
//
// c₅ = p(p-1)/40 × c₃(Γ)
//
// onde Γ = N(0) ∩ N(1) = common neighborhood de edge (0,1)
// e c₃(Γ) = #triângulos no subgrafo induzido por Γ.
//
// Complexidade: O(λ³) ≈ O(p³/64) em vez de O(p⁴)!
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5_fast(p) {
    // Step 1: Build QR set
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const isQR = x => { const m = ((x % p) + p) % p; return m !== 0 && QR.has(m); };
    
    // Step 2: Compute Γ = N(0) ∩ N(1) = {x : x≠0, x≠1, χ(x)=1, χ(x-1)=1}
    const gamma = [];
    for (let x = 2; x < p; x++) {
        if (isQR(x) && isQR(x - 1)) {
            gamma.push(x);
        }
    }
    
    // Step 3: Count triangles in Γ (Paley-induced subgraph)
    const gammaSet = new Set(gamma);
    let c3_gamma = 0;
    const n = gamma.length;
    
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            // Check if edge (gamma[i], gamma[j]) exists in Paley
            if (!isQR(gamma[i] - gamma[j])) continue;
            for (let k = j + 1; k < n; k++) {
                if (isQR(gamma[i] - gamma[k]) && isQR(gamma[j] - gamma[k])) {
                    c3_gamma++;
                }
            }
        }
    }
    
    // Step 4: c₅ = p(p-1)/40 × c₃(Γ)
    const c5 = p * (p - 1) * c3_gamma / 40;
    const F = c5 * 120 / (p * (p - 1));
    
    return { c5, F, c3_gamma, lambda: gamma.length };
}

// Verify with known values first
console.log(`  ═══ Verificação contra valores conhecidos ═══\n`);
const known = [
    { p: 5, c5: 0 }, { p: 13, c5: 0 }, { p: 17, c5: 0 },
    { p: 29, c5: 0 }, { p: 37, c5: 0 }, { p: 41, c5: 205 },
    { p: 53, c5: 1378 }, { p: 61, c5: 1830 }, { p: 73, c5: 5256 },
    { p: 89, c5: 19580 }, { p: 97, c5: 41904 }, { p: 101, c5: 36360 },
    { p: 109, c5: 64746 }, { p: 113, c5: 87010 }, { p: 137, c5: 272493 },
    { p: 149, c5: 385910 }, { p: 157, c5: 551070 }, { p: 173, c5: 981948 },
];

let allOk = true;
for (const k of known) {
    const { c5 } = computeC5_fast(k.p);
    const ok = c5 === k.c5;
    if (!ok) { allOk = false; console.log(`  ❌ P_${k.p}: got ${c5}, expected ${k.c5}`); }
}
console.log(allOk ? `  ✅ All 18 known values verified!\n` : `  ❌ SOME FAILED!\n`);

// Now compute MANY more primes!
console.log(`  ═══ Computing c₅ for all p ≡ 1 (mod 4) up to 500 ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'p%8'.padStart(3)} ${'u'.padStart(5)} ${'λ'.padStart(4)} ${'c₃(Γ)'.padStart(8)} ${'F'.padStart(8)} ${'c₅'.padStart(10)} ${'time'.padStart(6)}`);

const allData = [];

for (let p = 5; p <= 500; p++) {
    if (p % 4 !== 1) continue;
    // Check primality
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    
    const start = Date.now();
    const { c5, F, c3_gamma, lambda } = computeC5_fast(p);
    const elapsed = Date.now() - start;
    
    console.log(`  ${String(p).padStart(5)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(p%8).padStart(3)} ${String(u).padStart(5)} ${String(lambda).padStart(4)} ${String(c3_gamma).padStart(8)} ${String(F).padStart(8)} ${String(c5).padStart(10)} ${(elapsed/1000).toFixed(2).padStart(5)}s`);
    
    allData.push({ p, a, b, u, F, c5, c3_gamma, lambda, mod8: p % 8 });
}

console.log(`\n  Total: ${allData.length} primes computed\n`);

// Save data for analysis
const fs = require('fs');
fs.writeFileSync('c5_data_full.json', JSON.stringify(allData, null, 2));
console.log(`  Data saved to c5_data_full.json`);
