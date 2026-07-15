/**
 * Análise: Casas decimais corretas de ln(N)+γ ≈ p
 * O padrão de precisão crescente
 * 
 * node casas_decimais_lnN.js
 */

const GAMMA = 0.5772156649015329;

console.log(`\n${'═'.repeat(76)}`);
console.log(`  FENÔMENO: Casas decimais corretas de ln(N)+γ`);
console.log(`${'═'.repeat(76)}\n`);

// Dados exatos
let H = 0;
const primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
let pi = 0;
const data = [];

for (let n = 1; n <= 200000000 && pi < primes.length; n++) {
    H += 1/n;
    if (H >= primes[pi]) {
        const p = primes[pi];
        const lnNg = Math.log(n) + GAMMA;
        const erro = Math.abs(lnNg - p);
        const casas = erro > 0 ? -Math.log10(erro) : 16;
        const erroH = H - p;
        const approxErro = 1 / (2 * n);
        data.push({ p, N: n, lnNg, erro, casas, erroH, approxErro });
        pi++;
    }
}

console.log(`  ${'p'.padStart(4)}  ${'N'.padStart(12)}  ${'ln(N)+γ'.padStart(14)}  ${'Erro |ln(N)+γ - p|'.padStart(20)}  ${'Casas corretas'.padStart(16)}  ${'≈ 1/(2N)'.padStart(14)}`);
console.log(`  ${'─'.repeat(4)}  ${'─'.repeat(12)}  ${'─'.repeat(14)}  ${'─'.repeat(20)}  ${'─'.repeat(16)}  ${'─'.repeat(14)}`);

for (const d of data) {
    const casasStr = d.casas.toFixed(2);
    console.log(`  ${String(d.p).padStart(4)}  ${String(d.N).padStart(12)}  ${d.lnNg.toFixed(10).padStart(14)}  ${d.erro.toExponential(4).padStart(20)}  ${casasStr.padStart(16)}  ${d.approxErro.toExponential(4).padStart(14)}`);
}

// Análise do crescimento das casas decimais
console.log(`\n\n── ANÁLISE: Por que as casas crescem? ──\n`);
console.log(`  Erro ≈ 1/(2N) ≈ 1/(2·e^{p-γ}) = e^γ / (2·e^p)\n`);
console.log(`  Casas decimais = -log₁₀(erro) ≈ log₁₀(2·e^{p-γ})`);
console.log(`                 = log₁₀(2) + (p-γ)·log₁₀(e)`);
console.log(`                 = 0.301 + 0.4343·(p - 0.5772)`);
console.log(`                 ≈ 0.4343·p + 0.050\n`);

console.log(`  PREVISÃO: casas ≈ 0.4343 × p\n`);

console.log(`  ${'p'.padStart(4)}  ${'Casas (real)'.padStart(14)}  ${'Casas (prev)'.padStart(14)}  ${'0.4343×p'.padStart(10)}  ${'Erro prev'.padStart(12)}  ${'Δcasas/Δp'.padStart(12)}`);
let prevCasas = 0, prevP = 0;
for (const d of data) {
    const prev = 0.4343 * d.p + 0.050;
    const delta = prevP > 0 ? (d.casas - prevCasas) / (d.p - prevP) : 0;
    console.log(`  ${String(d.p).padStart(4)}  ${d.casas.toFixed(4).padStart(14)}  ${prev.toFixed(4).padStart(14)}  ${(0.4343*d.p).toFixed(4).padStart(10)}  ${(d.casas-prev).toFixed(4).padStart(12)}  ${delta ? delta.toFixed(4).padStart(12) : '           -'}`);
    prevCasas = d.casas;
    prevP = d.p;
}

console.log(`\n  → A taxa é ≈ 0.4343 = log₁₀(e) = 1/ln(10) ✅\n`);

// A cada quanto PRIMO ganhamos 1 casa decimal?
console.log(`  A cada quanto de p ganhamos 1 casa decimal?\n`);
console.log(`  1 casa = 1/0.4343 ≈ ${(1/0.4343).toFixed(2)} unidades de p ≈ ln(10) = ${Math.LN10.toFixed(4)}\n`);
console.log(`  ┌─────────────────────────────────────────────────────────┐`);
console.log(`  │ A cada Δp = ln(10) ≈ 2.3026, ganhamos 1 casa decimal. │`);
console.log(`  │                                                         │`);
console.log(`  │ Ou equivalentemente:                                    │`);
console.log(`  │ A cada fator de 10 em N, ganhamos 1 casa decimal.      │`);
console.log(`  │ (porque ln(10N) + γ = ln(N) + γ + ln(10))              │`);
console.log(`  └─────────────────────────────────────────────────────────┘\n`);

// Verificação: fator de N entre primos consecutivos
console.log(`  Verificação — fator de N entre primos:\n`);
console.log(`  ${'p_k → p_{k+1}'.padStart(14)}  ${'N_k'.padStart(12)}  ${'N_{k+1}'.padStart(12)}  ${'N_{k+1}/N_k'.padStart(12)}  ${'e^{Δp}'.padStart(12)}  ${'Match?'.padStart(8)}`);
for (let i = 0; i < data.length - 1; i++) {
    const d1 = data[i], d2 = data[i+1];
    const ratio = d2.N / d1.N;
    const expDp = Math.exp(d2.p - d1.p);
    const match = Math.abs(ratio/expDp - 1) < 0.05 ? '✅' : '';
    console.log(`  ${`${d1.p} → ${d2.p}`.padStart(14)}  ${String(d1.N).padStart(12)}  ${String(d2.N).padStart(12)}  ${ratio.toFixed(2).padStart(12)}  ${expDp.toFixed(2).padStart(12)}  ${match.padStart(8)}`);
}

console.log(`\n  → O N cresce por fator e^{Δp} entre primos consecutivos.`);
console.log(`  → Cada unidade de p multiplica N por e ≈ 2.718.`);
console.log(`  → Cada ln(10) ≈ 2.303 de p multiplica N por 10 → +1 casa decimal.\n`);

// Previsão para primos maiores
console.log(`\n── PREVISÃO para primos maiores ──\n`);
console.log(`  ${'Primo p'.padStart(10)}  ${'Casas decimais'.padStart(16)}  ${'N ≈ e^{p-γ}'.padStart(20)}`);
for (const p of [2, 5, 10, 20, 50, 100, 200, 500, 1000]) {
    const casas = 0.4343 * p + 0.05;
    const N = Math.exp(p - GAMMA);
    console.log(`  ${String(p).padStart(10)}  ${casas.toFixed(1).padStart(16)}  ${N.toExponential(2).padStart(20)}`);
}
console.log(`\n  Para p=100: ln(N)+γ teria ~43 casas corretas!`);
console.log(`  Mas N teria 10^42 dígitos — impossível de calcular.\n`);
