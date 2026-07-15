/**
 * Erros da harmônica + séries geométricas dos primos
 * node erros_harmonica_series.js
 */

const GAMMA = 0.5772156649015329;

// Primos e sieve
function getPrimes(limit) {
    const s = new Uint8Array(limit + 1);
    for (let i = 2; i * i <= limit; i++)
        if (!s[i]) for (let j = i * i; j <= limit; j += i) s[j] = 1;
    const p = [];
    for (let i = 2; i <= limit; i++) if (!s[i]) p.push(i);
    return p;
}
const primes = getPrimes(200);

console.log(`${'═'.repeat(80)}`);
console.log(`  PARTE A: Erros da Harmônica H(N) - p`);
console.log(`${'═'.repeat(80)}\n`);

console.log(`  Fórmula do erro (Euler-Maclaurin):`);
console.log(`  H(N) = ln(N) + γ + 1/(2N) - 1/(12N²) + 1/(120N⁴) - ...\n`);
console.log(`  Erro de H(N) vs exato = H(N) - ln(N) - γ ≈ 1/(2N)\n`);

// Tabela de erros
let H = 0, pi = 0;
const results = [];

for (let n = 1; n <= 200000000 && pi < primes.length; n++) {
    H += 1 / n;
    while (pi < primes.length && H >= primes[pi]) {
        const p = primes[pi];
        const lnN = Math.log(n);

        // Erros
        const errExact = H - p;                              // H(N) - p (excesso)
        const errApprox1 = lnN + GAMMA - p;                  // ln(N)+γ - p
        const errApprox2 = 1 / (2 * n);                      // ≈ 1/(2N) (Euler-Maclaurin)
        const errApprox3 = 1 / (2 * n) - 1 / (12 * n * n);  // ≈ 1/(2N) - 1/(12N²)
        const errHvsLn = H - lnN - GAMMA;                    // H(N) - ln(N) - γ

        results.push({ k: pi+1, p, N: n, H, errExact, errApprox1, errApprox2, errApprox3, errHvsLn, lnN });
        pi++;
    }
}

console.log(`  ${'k'.padStart(2)} ${'p'.padStart(3)} ${'N'.padStart(12)} ${'H(N)-p'.padStart(14)} ${'1/(2N)'.padStart(14)} ${'Razão'.padStart(10)} ${'H-ln(N)-γ'.padStart(14)} ${'1/(2N)-1/(12N²)'.padStart(16)}`);
console.log(`  ${'─'.repeat(2)} ${'─'.repeat(3)} ${'─'.repeat(12)} ${'─'.repeat(14)} ${'─'.repeat(14)} ${'─'.repeat(10)} ${'─'.repeat(14)} ${'─'.repeat(16)}`);

for (const r of results) {
    const ratio = r.errExact / r.errApprox2;
    console.log(`  ${String(r.k).padStart(2)} ${String(r.p).padStart(3)} ${String(r.N).padStart(12)} ${r.errExact.toExponential(6).padStart(14)} ${r.errApprox2.toExponential(6).padStart(14)} ${ratio.toFixed(4).padStart(10)} ${r.errHvsLn.toExponential(6).padStart(14)} ${r.errApprox3.toExponential(6).padStart(16)}`);
}

console.log(`\n  → O erro H(N)-p ≈ 1/(2N) com precisão crescente.`);
console.log(`  → A fórmula exata do erro é: H(N) - ln(N) - γ = Σ B_{2k}/(2k·N^{2k})`);
console.log(`    onde B_{2k} são os números de Bernoulli.\n`);

// ═══════════════════════════════════════════════════
// PARTE B: Séries geométricas de cada primo
// ═══════════════════════════════════════════════════
console.log(`${'═'.repeat(80)}`);
console.log(`  PARTE B: Séries Geométricas de cada Primo`);
console.log(`${'═'.repeat(80)}\n`);

console.log(`  Série do primo p: S(p) = 1 + 1/p + 1/p² + ... = p/(p-1)`);
console.log(`  Após k termos: S_k(p) = (1 - 1/p^{k+1}) / (1 - 1/p)`);
console.log(`  Erro após k termos: |S - S_k| = 1 / (p^k × (p-1))\n`);

for (const p of [2, 3, 5, 7, 11, 13]) {
    const exact = p / (p - 1);
    console.log(`  ── Primo ${p}: série converge para ${p}/${p-1} = ${exact.toFixed(6)} ──`);
    console.log(`  ${'k termos'.padStart(9)} ${'Soma parcial'.padStart(16)} ${'Valor exato'.padStart(14)} ${'Erro'.padStart(14)} ${'Fórmula erro'.padStart(14)} ${'Match?'.padStart(8)}`);

    let sum = 0;
    for (let k = 0; k <= 12; k++) {
        sum += 1 / Math.pow(p, k);
        const err = exact - sum;
        const errFormula = 1 / (Math.pow(p, k) * (p - 1));
        const match = Math.abs(err - errFormula) < 1e-12 ? '✅' : '';

        if (k <= 6 || (p === 2 && k <= 10)) {
            const terms = k <= 3
                ? Array.from({length:k+1}, (_, i) => i === 0 ? '1' : `1/${Math.pow(p,i)}`).join('+')
                : `${k+1} termos`;
            console.log(`  ${terms.padStart(9).substring(0,9)} ${sum.toFixed(10).padStart(16)} ${exact.toFixed(10).padStart(14)} ${err.toExponential(4).padStart(14)} ${errFormula.toExponential(4).padStart(14)} ${match.padStart(8)}`);
        }
    }
    console.log();
}

// ═══════════════════════════════════════════════════
// PARTE C: Tabela unificada — todos os primos, suas séries, erros
// ═══════════════════════════════════════════════════
console.log(`${'═'.repeat(80)}`);
console.log(`  PARTE C: Tabela Unificada — Primos × Séries × Erros`);
console.log(`${'═'.repeat(80)}\n`);

console.log(`  Para cada primo p, mostrando: série, convergência, e termos necessários para erro < ε\n`);

console.log(`  ${'p'.padStart(4)} ${'p/(p-1)'.padStart(10)} ${'S₃(p)'.padStart(12)} ${'Erro₃'.padStart(12)} ${'S₅(p)'.padStart(12)} ${'Erro₅'.padStart(12)} ${'S₁₀(p)'.padStart(14)} ${'Erro₁₀'.padStart(14)} ${'k p/ε<10⁻⁶'.padStart(12)}`);
console.log(`  ${'─'.repeat(4)} ${'─'.repeat(10)} ${'─'.repeat(12)} ${'─'.repeat(12)} ${'─'.repeat(12)} ${'─'.repeat(12)} ${'─'.repeat(14)} ${'─'.repeat(14)} ${'─'.repeat(12)}`);

for (const p of primes.slice(0, 20)) {
    const exact = p / (p - 1);

    let s3 = 0, s5 = 0, s10 = 0;
    for (let k = 0; k <= 2; k++) s3 += 1/Math.pow(p,k);
    for (let k = 0; k <= 4; k++) s5 += 1/Math.pow(p,k);
    for (let k = 0; k <= 9; k++) s10 += 1/Math.pow(p,k);

    const e3 = exact - s3, e5 = exact - s5, e10 = exact - s10;

    // k para erro < 10^-6: 1/(p^k × (p-1)) < 10^-6 → p^k > 10^6/(p-1) → k > log(10^6/(p-1))/log(p)
    const kNeeded = Math.ceil(Math.log(1e6 / (p - 1)) / Math.log(p));

    console.log(`  ${String(p).padStart(4)} ${exact.toFixed(6).padStart(10)} ${s3.toFixed(8).padStart(12)} ${e3.toExponential(2).padStart(12)} ${s5.toFixed(8).padStart(12)} ${e5.toExponential(2).padStart(12)} ${s10.toFixed(10).padStart(14)} ${e10.toExponential(2).padStart(14)} ${String(kNeeded).padStart(12)}`);
}

console.log(`\n  → Primos maiores convergem MAIS RÁPIDO (menos termos para mesmo erro).`);
console.log(`  → O primo 2 é o mais "lento" (precisa de 20 termos para erro < 10⁻⁶).`);
console.log(`  → O primo 71 precisa de apenas 4 termos!\n`);

// Fórmula do erro
console.log(`  FÓRMULA DO ERRO DA SÉRIE GEOMÉTRICA:`);
console.log(`  ┌────────────────────────────────────────────────────────┐`);
console.log(`  │ Após k termos: erro = 1 / (p^{k-1} × (p-1))          │`);
console.log(`  │ Para erro < ε: k > log(1/(ε(p-1))) / log(p) + 1     │`);
console.log(`  └────────────────────────────────────────────────────────┘\n`);

console.log(`  FÓRMULA DO ERRO DA HARMÔNICA:`);
console.log(`  ┌────────────────────────────────────────────────────────┐`);
console.log(`  │ H(N) - ln(N) - γ = 1/(2N) - 1/(12N²) + 1/(120N⁴)    │`);
console.log(`  │ ≈ 1/(2N) para N grande                                │`);
console.log(`  │ (Fórmula de Euler-Maclaurin com números de Bernoulli) │`);
console.log(`  └────────────────────────────────────────────────────────┘\n`);
