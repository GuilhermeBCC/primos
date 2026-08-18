/**
 * A BASE DE TUDO: H(N) atinge cada primo
 * Tabela expandida ao máximo + todas as relações
 * 
 * node tabela_harmonica_primos.js
 */

const GAMMA = 0.5772156649015329;

// Gerar primos até 100
function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    for (let i = 2; i * i <= limit; i++)
        if (!s[i]) for (let j = i * i; j <= limit; j += i) s[j] = 1;
    const p = [];
    for (let i = 2; i <= limit; i++) if (!s[i]) p.push(i);
    return p;
}

const primes = sieve(200);

console.log(`\n${'═'.repeat(80)}`);
console.log(`  A BASE DE TUDO: A Harmônica e os Primos`);
console.log(`  H(N) = 1 + 1/2 + 1/3 + ... + 1/N`);
console.log(`  Para H(N) ≥ p, N ≈ e^{p-γ}`);
console.log(`${'═'.repeat(80)}\n`);

// ═══════════════════════════════════════════════════
// TABELA EXPANDIDA
// ═══════════════════════════════════════════════════

const results = [];
let H = 0, pi = 0;
const MAX_N = 200000000; // 200M

for (let n = 1; n <= MAX_N && pi < primes.length; n++) {
    H += 1 / n;
    while (pi < primes.length && H >= primes[pi]) {
        const p = primes[pi];
        const Npred = Math.round(Math.exp(p - GAMMA));
        const lnN = Math.log(n);
        results.push({
            k: pi + 1,
            p,
            N: n,
            H: H,
            Npred,
            errN: ((n - Npred) / Npred * 100),
            lnN,
            lnNplusG: lnN + GAMMA,
            eP: Math.exp(p),
            ePminusG: Math.exp(p - GAMMA),
            ratio: n / Math.exp(p - GAMMA),
        });
        pi++;
    }

    // Progresso
    if (n % 50000000 === 0) process.stderr.write(`  ... N=${(n/1e6).toFixed(0)}M, H=${H.toFixed(4)}, primo atual=${primes[pi] || 'fim'}\n`);
}

// Tabela principal
console.log(`  TABELA: Quando H(N) atinge o valor de cada primo\n`);
console.log(`  ${'k'.padStart(3)}  ${'Primo p'.padStart(8)}  ${'N (exato)'.padStart(12)}  ${'H(N)'.padStart(14)}  ${'e^(p-γ)'.padStart(14)}  ${'N/e^(p-γ)'.padStart(10)}  ${'ln(N)+γ'.padStart(10)}  ${'≈ p ?'.padStart(8)}`);
console.log(`  ${'─'.repeat(3)}  ${'─'.repeat(8)}  ${'─'.repeat(12)}  ${'─'.repeat(14)}  ${'─'.repeat(14)}  ${'─'.repeat(10)}  ${'─'.repeat(10)}  ${'─'.repeat(8)}`);

for (const r of results) {
    const lnApprox = r.lnNplusG;
    const match = Math.abs(lnApprox - r.p) < 0.1 ? '✅' : (Math.abs(lnApprox - r.p) < 0.5 ? '~' : '');
    console.log(`  ${String(r.k).padStart(3)}  ${String(r.p).padStart(8)}  ${String(r.N).padStart(12)}  ${r.H.toFixed(8).padStart(14)}  ${r.ePminusG.toFixed(1).padStart(14)}  ${r.ratio.toFixed(6).padStart(10)}  ${lnApprox.toFixed(6).padStart(10)}  ${match.padStart(8)}`);
}

// ═══════════════════════════════════════════════════
// RELAÇÕES
// ═══════════════════════════════════════════════════
console.log(`\n\n  RELAÇÕES FUNDAMENTAIS:\n`);
console.log(`  1. H(N) = ln(N) + γ + O(1/N)        (Euler, 1734)`);
console.log(`  2. H(N) ≥ p quando N ≈ e^{p-γ}       (inversão da fórmula acima)`);
console.log(`  3. Logo: p ≈ ln(N) + γ                (o primo é o log + Euler-Mascheroni!)\n`);

console.log(`  VERIFICAÇÃO da fórmula p ≈ ln(N) + γ:\n`);
console.log(`  ${'Primo'.padStart(6)}  ${'N'.padStart(12)}  ${'ln(N)'.padStart(12)}  ${'ln(N)+γ'.padStart(12)}  ${'Erro'.padStart(10)}`);
for (const r of results) {
    const approx = Math.log(r.N) + GAMMA;
    const err = ((approx - r.p) / r.p * 100);
    console.log(`  ${String(r.p).padStart(6)}  ${String(r.N).padStart(12)}  ${Math.log(r.N).toFixed(6).padStart(12)}  ${approx.toFixed(6).padStart(12)}  ${err.toFixed(4).padStart(10)}%`);
}

// ═══════════════════════════════════════════════════
// Conexão com as BASES PRIMORIAIS
// ═══════════════════════════════════════════════════
console.log(`\n\n  CONEXÃO COM AS BASES PRIMORIAIS (P#):\n`);

let primorial = 1;
console.log(`  ${'k'.padStart(3)}  ${'p_k'.padStart(5)}  ${'P_k#'.padStart(14)}  ${'N p/ H≥p'.padStart(12)}  ${'P#/N'.padStart(12)}  ${'φ(P#)'.padStart(14)}  ${'P#/φ'.padStart(8)}  ${'H≈p#/φ?'.padStart(10)}`);

let phi = 1;
for (const r of results) {
    if (r.k <= primes.indexOf(r.p) + 1 && r.k <= 12) {
        primorial *= r.p;
        phi *= (r.p - 1);
        const ratio = primorial / r.N;
        const antiFilter = primorial / phi;
        console.log(`  ${String(r.k).padStart(3)}  ${String(r.p).padStart(5)}  ${String(primorial).padStart(14)}  ${String(r.N).padStart(12)}  ${ratio.toFixed(4).padStart(12)}  ${String(phi).padStart(14)}  ${antiFilter.toFixed(4).padStart(8)}  ${(antiFilter / r.p * 100).toFixed(1).padStart(9)}%`);
    }
}

// ═══════════════════════════════════════════════════
// A rede completa
// ═══════════════════════════════════════════════════
console.log(`\n\n  A REDE COMPLETA — tudo interligado:\n`);
console.log(`  ┌─────────────────────────────────────────────────────────────────────────┐`);
console.log(`  │                                                                         │`);
console.log(`  │   INTEIROS ──(soma 1/n)──→ HARMÔNICA H(N) = ln(N) + γ                  │`);
console.log(`  │      │                           │                                      │`);
console.log(`  │      │                           │ H(N) ≥ p quando                      │`);
console.log(`  │      │                           ↓                                      │`);
console.log(`  │      │                     N = e^{p-γ}  ←── número e + constante γ      │`);
console.log(`  │      │                           │                                      │`);
console.log(`  │      │                           ↓                                      │`);
console.log(`  │   (TFA: n = Π p^a)          PRIMOS p = ln(N) + γ                        │`);
console.log(`  │      │                           │                                      │`);
console.log(`  │      ↓                           ↓                                      │`);
console.log(`  │   EULER PRODUCT              BASES PRIMORIAIS                            │`);
console.log(`  │   Π 1/(1-1/p)                P# = 2×3×5×7×...                           │`);
console.log(`  │   = Σ 1/n                    = produto dos primos                       │`);
console.log(`  │   = P#/φ(P#)                 que H(N) descobre                          │`);
console.log(`  │      │                           │                                      │`);
console.log(`  │      ↓                           ↓                                      │`);
console.log(`  │   SÉRIE GEOMÉTRICA           TABELA 4                                   │`);
console.log(`  │   1+1/p+1/p²+...             N = c₁×2 + c₂×6 + c₃×30 + ...            │`);
console.log(`  │   = p/(p-1)                  = combinação aditiva das bases              │`);
console.log(`  │      │                           │                                      │`);
console.log(`  │      └────── MESMA ESTRUTURA ────┘                                      │`);
console.log(`  │              multiplicativa ↔ aditiva                                   │`);
console.log(`  │                                                                         │`);
console.log(`  └─────────────────────────────────────────────────────────────────────────┘`);
console.log();
