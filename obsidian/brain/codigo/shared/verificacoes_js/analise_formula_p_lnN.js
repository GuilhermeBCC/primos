/**
 * Análise: p ≈ ln(N) + γ — é circular?
 * Qual a dificuldade de encontrar N para cada primo?
 * 
 * node analise_formula_p_lnN.js
 */

const GAMMA = 0.5772156649015329;

console.log(`\n${'═'.repeat(76)}`);
console.log(`  ANÁLISE: p ≈ ln(N) + γ — utilidade e circularidade`);
console.log(`${'═'.repeat(76)}\n`);

// ═══════════════════════════════════════════════════
// PARTE 1: O problema da circularidade
// ═══════════════════════════════════════════════════
console.log(`── PARTE 1: A circularidade ──\n`);
console.log(`  Caminho A: Dado p, encontrar N`);
console.log(`    N ≈ e^{p-γ}  →  MAS preciso já saber p!\n`);
console.log(`  Caminho B: Dado N, encontrar p`);
console.log(`    p ≈ ln(N)+γ  →  MAS que N escolher?\n`);
console.log(`  Vamos testar o Caminho B — escolher N arbitrários:\n`);

console.log(`  ${'N'.padStart(12)}  ${'ln(N)+γ'.padStart(12)}  ${'Arredondado'.padStart(12)}  ${'É primo?'.padStart(10)}  ${'Primo mais próx'.padStart(16)}`);

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6)
        if (n % i === 0 || n % (i+2) === 0) return false;
    return true;
}

function nearestPrime(n) {
    const r = Math.round(n);
    for (let d = 0; d <= 10; d++) {
        if (isPrime(r + d)) return r + d;
        if (isPrime(r - d)) return r - d;
    }
    return '?';
}

const testNs = [1, 2, 3, 4, 5, 10, 11, 20, 50, 83, 100, 200, 500, 616, 1000, 
                5000, 10000, 33617, 100000, 248397, 1000000, 13562027, 100210581];

for (const N of testNs) {
    const val = Math.log(N) + GAMMA;
    const rounded = Math.round(val);
    const prime = isPrime(rounded);
    const nearest = nearestPrime(val);
    const marker = prime ? '✅ SIM' : `   não (→${nearest})`;
    console.log(`  ${String(N).padStart(12)}  ${val.toFixed(6).padStart(12)}  ${String(rounded).padStart(12)}  ${marker.padStart(10)}  ${String(nearest).padStart(16)}`);
}

// ═══════════════════════════════════════════════════
// PARTE 2: O custo computacional
// ═══════════════════════════════════════════════════
console.log(`\n── PARTE 2: Custo computacional de encontrar N ──\n`);
console.log(`  Para cada primo p, N ≈ e^{p-γ}. O custo de VERIFICAR é O(N):`);
console.log(`  (precisa somar 1+1/2+1/3+...+1/N para confirmar que H(N)≥p)\n`);

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 
                53, 59, 67, 71, 97, 101, 127, 199, 521, 1009];

console.log(`  ${'Primo p'.padStart(8)}  ${'N ≈ e^(p-γ)'.padStart(18)}  ${'Operações'.padStart(18)}  ${'Tempo (1GHz)'.padStart(16)}  ${'Viável?'.padStart(10)}`);

for (const p of primes) {
    const N = Math.exp(p - GAMMA);
    let tempo, viavel;
    const ops = N;
    
    if (ops < 1e3) { tempo = `${(ops/1e9*1e6).toFixed(0)} ns`; viavel = '✅ trivial'; }
    else if (ops < 1e6) { tempo = `${(ops/1e9*1e3).toFixed(1)} μs`; viavel = '✅ fácil'; }
    else if (ops < 1e9) { tempo = `${(ops/1e9).toFixed(2)} s`; viavel = '✅ ok'; }
    else if (ops < 1e12) { tempo = `${(ops/1e12*1e3).toFixed(0)} s`; viavel = '⚠️ lento'; }
    else if (ops < 1e15) { tempo = `${(ops/1e15*1e6).toFixed(0)} min`; viavel = '⚠️ muito lento'; }
    else if (ops < 1e18) { tempo = `${(ops/3.15e16).toFixed(1)} anos`; viavel = '❌ impossível'; }
    else { tempo = `${(ops/3.15e16).toExponential(1)} anos`; viavel = '❌ absurdo'; }
    
    console.log(`  ${String(p).padStart(8)}  ${N.toExponential(4).padStart(18)}  ${ops.toExponential(4).padStart(18)}  ${tempo.padStart(16)}  ${viavel.padStart(10)}`);
}

// ═══════════════════════════════════════════════════
// PARTE 3: Comparação com métodos diretos
// ═══════════════════════════════════════════════════
console.log(`\n── PARTE 3: Comparação com métodos diretos ──\n`);
console.log(`  Para encontrar o primo p, qual método é mais rápido?\n`);

console.log(`  ${'Primo p'.padStart(8)}  ${'Via H(N)'.padStart(18)}  ${'Via crivo'.padStart(18)}  ${'Via divisão'.padStart(18)}  ${'Vencedor'.padStart(12)}`);
for (const p of [2, 7, 19, 47, 97, 199, 521, 1009]) {
    const viaH = Math.exp(p - GAMMA);
    const viaCrivo = p * Math.log(Math.log(p)); // O(N log log N) ~ p
    const viaDiv = Math.sqrt(p);
    
    console.log(`  ${String(p).padStart(8)}  ${viaH.toExponential(2).padStart(18)}  ${viaCrivo.toFixed(1).padStart(18)}  ${viaDiv.toFixed(1).padStart(18)}  ${(viaDiv < viaCrivo ? 'Divisão' : 'Crivo').padStart(12)}`);
}

// ═══════════════════════════════════════════════════
// PARTE 4: O veredito
// ═══════════════════════════════════════════════════
console.log(`\n── PARTE 4: O veredito ──\n`);
console.log(`  ┌──────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ PROBLEMA 1: CIRCULARIDADE                                           │`);
console.log(`  │                                                                      │`);
console.log(`  │ Para usar p = ln(N)+γ, preciso saber N.                             │`);
console.log(`  │ Para saber N, preciso saber p (N ≈ e^{p-γ}).                        │`);
console.log(`  │ → A fórmula NÃO gera primos. Ela os DESCREVE.                      │`);
console.log(`  │                                                                      │`);
console.log(`  │ PROBLEMA 2: CUSTO EXPONENCIAL                                       │`);
console.log(`  │                                                                      │`);
console.log(`  │ Mesmo sem circularidade, verificar H(N)≥p custa O(e^p) operações.   │`);
console.log(`  │ Para p=47: N ≈ 10^20 operações. Para p=97: N ≈ 10^42.              │`);
console.log(`  │ O crivo de Eratóstenes encontra p=97 em ~97 operações.              │`);
console.log(`  │ → A fórmula é EXPONENCIALMENTE mais cara que métodos diretos.       │`);
console.log(`  │                                                                      │`);
console.log(`  │ PROBLEMA 3: IMPRECISÃO                                              │`);
console.log(`  │                                                                      │`);
console.log(`  │ ln(N)+γ dá um REAL, não um inteiro. Arredondar nem sempre dá primo. │`);
console.log(`  │ ln(50)+γ = 4.49 → arredonda para 4, que NÃO é primo.               │`);
console.log(`  │ → Só funciona nos N "mágicos", não em N arbitrários.                │`);
console.log(`  │                                                                      │`);
console.log(`  │ CONCLUSÃO:                                                           │`);
console.log(`  │ p = ln(N)+γ é uma IDENTIDADE TEÓRICA, não uma ferramenta prática.   │`);
console.log(`  │ Seu valor é CONCEITUAL: mostra que inteiros, primos, ln, e, γ       │`);
console.log(`  │ são uma única estrutura. Mas para CALCULAR primos, é inútil.        │`);
console.log(`  └──────────────────────────────────────────────────────────────────────┘\n`);

console.log(`  MAS A FÓRMULA TEM UM VALOR PROFUNDO:\n`);
console.log(`  Ela revela que a DIFICULDADE de encontrar primos cresce como e^p.`);
console.log(`  Isso é equivalente ao PNT: π(N) ≈ N/ln(N), ou seja,`);
console.log(`  os primos ficam mais RAROS exponencialmente.\n`);
console.log(`  A fórmula H(N)=ln(N)+γ é outra forma de dizer:`);
console.log(`  "a densidade dos primos é 1/ln(N)" — o mesmo que o PNT.\n`);
console.log(`  Não é uma ferramenta nova. É a ferramenta ANTIGA (PNT) vista`);
console.log(`  pelo espelho da série harmônica.\n`);
