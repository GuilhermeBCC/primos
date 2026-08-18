/**
 * Conexão: Bits do primorial ↔ Harmônica ↔ N
 * bits(P#) ≈ bits(N) ≈ p/ln(2)
 * 
 * node conexao_bits_harmonica.js
 */

const GAMMA = 0.5772156649015329;
const LN2 = Math.LN2;

const primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71];

// Primorials
let primorial = 1;
const primorials = [1];
for (const p of primes) { primorial *= p; primorials.push(primorial); }

// N onde H(N) ≥ p
let H = 0, pi = 0;
const harmN = {};
for (let n = 1; n <= 200000000 && pi < primes.length; n++) {
    H += 1/n;
    if (H >= primes[pi]) { harmN[primes[pi]] = n; pi++; }
}

console.log(`\n${'═'.repeat(80)}`);
console.log(`  CONEXÃO: Bits do Primorial ↔ N da Harmônica`);
console.log(`${'═'.repeat(80)}\n`);

console.log(`  Descoberta "12 Bits": bits(P#) ≈ p/ln(2)`);
console.log(`  Descoberta Harmônica: N ≈ e^{p-γ}, logo bits(N) = ln(N)/ln(2) ≈ (p-γ)/ln(2)`);
console.log(`  → bits(P#) ≈ bits(N) ≈ p/ln(2) !\n`);

let prim = 1;
console.log(`  ${'p'.padStart(4)} ${'P#'.padStart(16)} ${'bits(P#)'.padStart(10)} ${'p/ln2'.padStart(10)} ${'N harm'.padStart(12)} ${'bits(N)'.padStart(10)} ${'(p-γ)/ln2'.padStart(10)} ${'P#/N'.padStart(10)} ${'e^γ'.padStart(8)}`);
console.log(`  ${'─'.repeat(4)} ${'─'.repeat(16)} ${'─'.repeat(10)} ${'─'.repeat(10)} ${'─'.repeat(12)} ${'─'.repeat(10)} ${'─'.repeat(10)} ${'─'.repeat(10)} ${'─'.repeat(8)}`);

for (let k = 0; k < primes.length; k++) {
    const p = primes[k];
    prim = primorials[k + 1];
    const bitsP = Math.log2(prim);
    const predBitsP = p / LN2;
    const N = harmN[p] || Math.round(Math.exp(p - GAMMA));
    const bitsN = Math.log2(N);
    const predBitsN = (p - GAMMA) / LN2;
    const ratio = prim / N;
    const eg = Math.exp(GAMMA);

    if (k < 12) {
        console.log(`  ${String(p).padStart(4)} ${String(prim).padStart(16)} ${bitsP.toFixed(2).padStart(10)} ${predBitsP.toFixed(2).padStart(10)} ${String(N).padStart(12)} ${bitsN.toFixed(2).padStart(10)} ${predBitsN.toFixed(2).padStart(10)} ${ratio.toFixed(4).padStart(10)} ${eg.toFixed(4).padStart(8)}`);
    }
}

console.log(`\n  → bits(P#) e bits(N) são QUASE IGUAIS!`);
console.log(`  → A diferença é constante: bits(P#) - bits(N) ≈ γ/ln(2) = ${(GAMMA/LN2).toFixed(4)}`);
console.log(`  → E P#/N → e^γ = ${Math.exp(GAMMA).toFixed(6)}\n`);

// A relação exata
console.log(`\n── A RELAÇÃO EXATA ──\n`);
console.log(`  P# = e^{θ(p)}     onde θ(p) = Σ ln(p_i) ≈ p  (Chebyshev)`);
console.log(`  N  = e^{p-γ}      onde γ = 0.5772...          (Euler-Maclaurin)\n`);
console.log(`  Portanto:`);
console.log(`    P#/N = e^{θ(p)} / e^{p-γ} = e^{θ(p) - p + γ}\n`);
console.log(`  Como θ(p) → p (PNT), temos P#/N → e^γ ≈ 1.7811\n`);

console.log(`  VERIFICAÇÃO:\n`);
prim = 1;
console.log(`  ${'p'.padStart(4)} ${'θ(p)'.padStart(12)} ${'p'.padStart(6)} ${'θ-p'.padStart(10)} ${'θ-p+γ'.padStart(10)} ${'e^{θ-p+γ}'.padStart(12)} ${'P#/N real'.padStart(12)}`);
let theta = 0;
for (let k = 0; k < 8; k++) {
    const p = primes[k];
    theta += Math.log(p);
    prim = primorials[k + 1];
    const N = harmN[p] || Math.round(Math.exp(p - GAMMA));
    const diff = theta - p;
    const diffG = diff + GAMMA;
    const pred = Math.exp(diffG);
    const real = prim / N;
    console.log(`  ${String(p).padStart(4)} ${theta.toFixed(6).padStart(12)} ${String(p).padStart(6)} ${diff.toFixed(6).padStart(10)} ${diffG.toFixed(6).padStart(10)} ${pred.toFixed(6).padStart(12)} ${real.toFixed(6).padStart(12)}`);
}

// Tabela de bits lado a lado
console.log(`\n\n── TABELA: Os Três "Tamanhos" em Bits ──\n`);
console.log(`  Para um primo p, existem três quantidades com ≈ p/ln(2) bits:\n`);
console.log(`  ${'p'.padStart(4)} ${'bits(P#)'.padStart(10)} ${'bits(N)'.padStart(10)} ${'bits(e^p)'.padStart(10)} ${'p/ln2'.padStart(10)} ${'Δ bits P#-N'.padStart(14)}`);

prim = 1;
for (let k = 0; k < 8; k++) {
    const p = primes[k];
    prim = primorials[k + 1];
    const N = harmN[p] || Math.round(Math.exp(p - GAMMA));
    const bitsP = Math.log2(prim);
    const bitsN = Math.log2(N);
    const bitsE = p / LN2;
    const pln2 = p / LN2;
    const delta = bitsP - bitsN;
    console.log(`  ${String(p).padStart(4)} ${bitsP.toFixed(4).padStart(10)} ${bitsN.toFixed(4).padStart(10)} ${bitsE.toFixed(4).padStart(10)} ${pln2.toFixed(4).padStart(10)} ${delta.toFixed(4).padStart(14)}`);
}
console.log(`\n  Δ converge para γ/ln(2) = ${(GAMMA/LN2).toFixed(6)} ≈ 0.833 bits\n`);

console.log(`\n${'═'.repeat(80)}`);
console.log(`  SÍNTESE: A TRÍADE`);
console.log(`${'═'.repeat(80)}\n`);
console.log(`  Três quantidades têm o MESMO tamanho (≈ p/ln(2) bits):\n`);
console.log(`  ┌────────────────────────────────────────────────────────────────────┐`);
console.log(`  │  1. PRIMORIAL P#  = e^{θ(p)}  ≈ e^p        (θ → p por Chebyshev) │`);
console.log(`  │  2. N HARMÔNICO   = e^{p-γ}                 (da série harmônica)  │`);
console.log(`  │  3. e^p            = e^p                     (exponencial pura)    │`);
console.log(`  │                                                                    │`);
console.log(`  │  Razões:                                                           │`);
console.log(`  │  P# / e^p = e^{θ(p)-p} → 1         (PNT: θ→p)                    │`);
console.log(`  │  N  / e^p = e^{-γ}     = 0.561459   (constante de Mertens)        │`);
console.log(`  │  P# / N   = e^{θ(p)-p+γ} → e^γ = 1.7811  (Mertens!)             │`);
console.log(`  │                                                                    │`);
console.log(`  │  → O primorial é e^γ ≈ 1.78 vezes MAIOR que o N harmônico.       │`);
console.log(`  │  → A diferença em bits é constante: γ/ln(2) ≈ 0.833 bits.        │`);
console.log(`  └────────────────────────────────────────────────────────────────────┘\n`);
