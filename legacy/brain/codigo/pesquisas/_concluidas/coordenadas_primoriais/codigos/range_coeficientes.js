/**
 * Range dos coeficientes por base primorial
 * 
 * node range_coeficientes.js
 */

console.log(`\n${'═'.repeat(70)}`);
console.log(`  Range dos Coeficientes por Base Primorial`);
console.log(`${'═'.repeat(70)}\n`);

// Primos e primorials
const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23];
const primorials = [1]; // P₀# = 1
for (const p of primes) primorials.push(primorials[primorials.length - 1] * p);

// ══════════════════════════════════════════════
// 1. Tabela fundamental
// ══════════════════════════════════════════════
console.log(`── 1. Tabela dos coeficientes ──\n`);
console.log(`  ${'Nível'.padStart(6)} ${'Base'.padStart(8)} ${'P_k#'.padStart(8)} ${'Radix'.padStart(7)} ${'Range cₖ'.padStart(15)} ${'#valores'.padStart(9)} ${'Morto (÷pₖ₊₁)'.padStart(14)}`);
console.log(`  ${'─'.repeat(72)}`);

// Semente
console.log(`  ${'s'.padStart(6)} ${'1'.padStart(8)} ${'1'.padStart(8)} ${'2'.padStart(7)} ${'  {0, 1}'.padStart(15)} ${'2'.padStart(9)} ${'0 (par)'.padStart(14)}`);

for (let k = 1; k <= 7; k++) {
    const base = primorials[k];     // P_k#
    const radix = primes[k];        // p_{k+1} = ratio between consecutive primorials
    const range = `{0..${radix - 1}}`;
    
    // Dead value: c_k such that the accumulated sum is ≡ 0 mod p_{k+1}
    // At this level, the dead value depends on context (lower digits)
    // But for c_k ALONE (isolated), it's the value that makes N ÷ p_{k+1}
    
    console.log(`  ${'c' + k}`.padStart(6) + ` ${String(base).padStart(8)} ${String(primorials[k]).padStart(8)} ${String(radix).padStart(7)} ${range.padStart(15)} ${String(radix).padStart(9)} ${'context-dep.'.padStart(14)}`);
}

// ══════════════════════════════════════════════
// 2. Por que o radix = primo seguinte?
// ══════════════════════════════════════════════
console.log(`\n── 2. Por que o radix de cₖ = p_{k+1}? ──\n`);

console.log(`  A razão entre primorials consecutivos:\n`);
console.log(`  ${'P_{k+1}# / P_k#'.padEnd(20)} ${'Valor'.padStart(8)} ${'= p_{k+1}'.padStart(10)}`);
console.log(`  ${'─'.repeat(40)}`);

for (let k = 0; k < 7; k++) {
    const ratio = primorials[k + 1] / primorials[k];
    console.log(`  ${`P${k + 1}# / P${k}# = ${primorials[k + 1]}/${primorials[k]}`.padEnd(20)} ${String(ratio).padStart(8)} ${`= ${primes[k]}`.padStart(10)}`);
}

console.log(`\n  Cada cₖ "conta" quantos blocos de P_k# cabem dentro de P_{k+1}#.`);
console.log(`  Como P_{k+1}# = p_{k+1} × P_k#, cabem exatamente p_{k+1} blocos.`);
console.log(`  Logo cₖ ∈ {0, 1, ..., p_{k+1} - 1}.\n`);

// ══════════════════════════════════════════════
// 3. Verificação: decomposição de N=1 a 30
// ══════════════════════════════════════════════
console.log(`── 3. Decomposição completa de N=1 a 30 ──\n`);

function decompose(N) {
    const bases = [2, 6, 30, 210, 2310];
    const coeffs = [];
    let curr = N;
    
    for (let i = bases.length - 1; i >= 0; i--) {
        const k = Math.floor(curr / bases[i]);
        curr = curr % bases[i];
        coeffs.unshift(k);
    }
    const seed = curr;
    return { seed, coeffs };
}

console.log(`  ${'N'.padStart(4)} ${'s'.padStart(3)} ${'c₁'.padStart(4)} ${'c₂'.padStart(4)} ${'c₃'.padStart(4)}  ${'Fórmula'.padEnd(30)} ${'P?'.padStart(3)}`);
console.log(`  ${'─'.repeat(55)}`);

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
}

for (let N = 1; N <= 30; N++) {
    const { seed, coeffs } = decompose(N);
    const [c1, c2, c3] = coeffs;
    
    let formula = `${seed}`;
    if (c1) formula += ` + ${c1}×2`;
    if (c2) formula += ` + ${c2}×6`;
    if (c3) formula += ` + ${c3}×30`;
    
    const prime = isPrime(N) ? ' ✓' : '';
    const dead = (seed === 0) ? ' ←par' : (c1 === 1 ? ' ←÷3' : '');
    
    console.log(`  ${String(N).padStart(4)} ${String(seed).padStart(3)} ${String(c1).padStart(4)} ${String(c2).padStart(4)} ${String(c3).padStart(4)}  ${formula.padEnd(30)} ${prime}${dead}`);
}

// ══════════════════════════════════════════════
// 4. Ranges e valores mortos por nível
// ══════════════════════════════════════════════
console.log(`\n── 4. Análise por nível: valores vivos vs mortos ──\n`);

console.log(`  Nível s (base 1, radix 2):`);
console.log(`    Range: {0, 1}`);
console.log(`    Morto: s=0 (par → ÷2)`);
console.log(`    Vivo:  s=1`);
console.log(`    Taxa:  1/2 = 50% vivos\n`);

console.log(`  Nível c₁ (base 2, radix 3):`);
console.log(`    Range: {0, 1, 2}`);
console.log(`    Morto: c₁=1 (→ N≡3 mod 6 → ÷3)`);
console.log(`    Vivos: {0, 2}`);
console.log(`    Taxa:  2/3 = 66.7% vivos\n`);

console.log(`  Nível c₂ (base 6, radix 5):`);
console.log(`    Range: {0, 1, 2, 3, 4}`);
console.log(`    Morto: DEPENDE de c₁!`);

// Mostrar qual c₂ é morto para cada c₁ vivo
for (const c1 of [0, 2]) {
    for (let c2 = 0; c2 < 5; c2++) {
        const N_mod5 = (1 + c1 * 2 + c2 * 6) % 5;
        if (N_mod5 === 0) {
            console.log(`      c₁=${c1}: c₂=${c2} é morto (N ≡ ${1 + c1*2 + c2*6} ≡ 0 mod 5)`);
        }
    }
}
console.log(`    Taxa:  4/5 = 80% vivos (1 morto por primo p=5)\n`);

console.log(`  Nível c₃ (base 30, radix 7):`);
console.log(`    Range: {0, 1, 2, 3, 4, 5, 6}`);
console.log(`    Morto: DEPENDE de (c₁, c₂)!`);

// Para cada spoke vivo de mod 30, qual c₃ é morto?
const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];
for (const sp of spokes30) {
    for (let c3 = 0; c3 < 7; c3++) {
        const N = sp + c3 * 30;
        if (N % 7 === 0) {
            console.log(`      spoke ${String(sp).padStart(2)}: c₃=${c3} é morto (N=${N}=${N/7}×7)`);
        }
    }
}
console.log(`    Taxa:  6/7 = 85.7% vivos (1 morto por primo p=7)\n`);

// ══════════════════════════════════════════════
// 5. A estrutura piramidal
// ══════════════════════════════════════════════
console.log(`── 5. Estrutura piramidal — o afunilamento ──\n`);

console.log(`  Nível    Radix   Vivos/Total   Fração    Acumulado`);
console.log(`  ${'─'.repeat(58)}`);

let accum = 1.0;
const levels = [
    { name: 's', radix: 2, alive: 1, total: 2 },
    { name: 'c₁', radix: 3, alive: 2, total: 3 },
    { name: 'c₂', radix: 5, alive: 4, total: 5 },
    { name: 'c₃', radix: 7, alive: 6, total: 7 },
    { name: 'c₄', radix: 11, alive: 10, total: 11 },
    { name: 'c₅', radix: 13, alive: 12, total: 13 },
    { name: 'c₆', radix: 17, alive: 16, total: 17 },
    { name: 'c₇', radix: 19, alive: 18, total: 19 },
];

for (const L of levels) {
    accum *= L.alive / L.total;
    console.log(`  ${L.name.padStart(6)}    ${String(L.radix).padStart(5)}    ${L.alive}/${L.total}`.padEnd(35) + 
                `${(L.alive/L.total*100).toFixed(1)}%`.padStart(10) + 
                `${(accum*100).toFixed(2)}%`.padStart(12));
}

console.log(`\n  Cada nível remove exatamente 1/p do que resta.`);
console.log(`  O acumulado converge para φ(P#)/P# → 2e^{-γ}/ln(P#) → 0.\n`);

// ══════════════════════════════════════════════
// SÍNTESE
// ══════════════════════════════════════════════
console.log(`${'═'.repeat(70)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(70)}\n`);
console.log(`  REGRA: cₖ ∈ {0, 1, ..., p_{k+1} - 1}  onde p_{k+1} é o (k+1)-ésimo primo.\n`);
console.log(`  MOTIVO: P_{k+1}# / P_k# = p_{k+1}, então cₖ conta blocos de P_k#`);
console.log(`          dentro de P_{k+1}#, e cabem exatamente p_{k+1} blocos.\n`);
console.log(`  MORTO: em cada nível, exatamente 1 dos p_{k+1} valores é morto.`);
console.log(`         Qual valor é morto DEPENDE dos níveis inferiores.\n`);
console.log(`  PIRÂMIDE: s filtra 1/2, c₁ filtra 1/3, c₂ filtra 1/5, c₃ filtra 1/7...`);
console.log(`            Produtório: (1/2)(2/3)(4/5)(6/7)(10/11)... → 0\n`);
console.log(`  CHAVE: o range CRESCE (2, 3, 5, 7, 11, 13...) mas a fração morta`);
console.log(`         DIMINUI (50%, 33%, 20%, 14%, 9%...). O filtro fica mais`);
console.log(`         fraco a cada nível — por isso Σ1/p diverge lentamente.\n`);
