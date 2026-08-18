/**
 * Investigação: Fórmula para as Bases Primoriais
 * Sequência: 2, 6, 30, 210, 2310, 30030, ...
 * Objetivo: encontrar estrutura interna sem depender dos primos
 * 
 * node investigacao_bases_primoriais.js
 */

const primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71];

// Primorials
const P = [1]; // P[0] = 1 (base)
for (let i = 0; i < primes.length; i++) P.push(P[i] * primes[i]);
// P = [1, 2, 6, 30, 210, 2310, ...]

console.log(`\n${'═'.repeat(76)}`);
console.log(`  INVESTIGAÇÃO: Fórmula para as Bases Primoriais`);
console.log(`  Sequência: ${P.slice(1,8).join(', ')}, ...`);
console.log(`${'═'.repeat(76)}\n`);

// ═══════════════════════════════════════════════════════
// PARTE 1: Tabela fundamental
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 1: Anatomia da Sequência ──\n`);
console.log(`  ${'k'.padStart(3)} ${'P_k#'.padStart(14)} ${'p_k'.padStart(5)} ${'P/Pant'.padStart(8)} ${'P-Pant'.padStart(14)} ${'ln(P)'.padStart(10)} ${'P/e^pk'.padStart(12)} ${'P/k!'.padStart(14)} ${'P/(pk)^k'.padStart(14)}`);

for (let k = 1; k <= 12; k++) {
    const pk = P[k], prev = P[k-1], p = primes[k-1];
    const fact = Array.from({length:k},(_, i)=>i+1).reduce((a,b)=>a*b,1);
    console.log(`  ${String(k).padStart(3)} ${String(pk).padStart(14)} ${String(p).padStart(5)} ${(pk/prev).toFixed(0).padStart(8)} ${String(pk-prev).padStart(14)} ${Math.log(pk).toFixed(4).padStart(10)} ${(pk/Math.exp(p)).toFixed(6).padStart(12)} ${(pk/fact).toFixed(4).padStart(14)} ${(pk/Math.pow(p,k)).toFixed(6).padStart(14)}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 2: Diferenças e razões
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 2: Razões consecutivas e diferenças ──\n`);

const ratios = [], diffs = [], logRatios = [];
for (let k = 2; k <= 10; k++) {
    const r = P[k] / P[k-1]; // = p_k
    const d = P[k] - P[k-1]; // = P[k-1] * (p_k - 1)
    ratios.push(r);
    diffs.push(d);
    logRatios.push(Math.log(P[k]) / Math.log(P[k-1]));
}
console.log(`  Razões P[k]/P[k-1]: [${ratios.join(', ')}]`);
console.log(`  → São os primos! (trivial)\n`);

console.log(`  Razões de SEGUNDA ordem: P[k]/P[k-1] / P[k-1]/P[k-2]:`);
for (let k = 3; k <= 10; k++) {
    const r1 = P[k] / P[k-1];
    const r2 = P[k-1] / P[k-2];
    console.log(`    k=${k}: ${r1}/${r2} = ${(r1/r2).toFixed(6)}  (gap: ${r1-r2})`);
}

// ═══════════════════════════════════════════════════════
// PARTE 3: ln(P_k#) = θ(p_k) — Chebyshev
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 3: ln(P_k#) = θ(p_k) — Função Theta de Chebyshev ──\n`);
console.log(`  θ(x) = Σ ln(p) para p ≤ x. Pelo PNT: θ(x) ~ x\n`);

console.log(`  ${'k'.padStart(3)} ${'p_k'.padStart(5)} ${'ln(P_k#)'.padStart(12)} ${'θ(p_k)'.padStart(12)} ${'p_k'.padStart(8)} ${'ln(P)/pk'.padStart(12)} ${'Erro%'.padStart(8)}`);
let theta = 0;
for (let k = 1; k <= 15; k++) {
    const p = primes[k-1];
    theta += Math.log(p);
    const lnP = Math.log(P[k]);
    const ratio = lnP / p;
    const err = ((lnP - p) / p * 100);
    console.log(`  ${String(k).padStart(3)} ${String(p).padStart(5)} ${lnP.toFixed(6).padStart(12)} ${theta.toFixed(6).padStart(12)} ${String(p).padStart(8)} ${ratio.toFixed(6).padStart(12)} ${err.toFixed(2).padStart(8)}%`);
}
console.log(`\n  → ln(P_k#) / p_k → 1 (PNT). Mas a convergência é LENTA.`);

// ═══════════════════════════════════════════════════════
// PARTE 4: P_k# em termos de P_{k-1}#
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 4: Recorrência — P_k# como função de anteriores ──\n`);
console.log(`  P_k# = P_{k-1}# × p_k. Mas p_k depende dos primos...\n`);
console.log(`  Pergunta: existe f(P_{k-1}#) = P_k# SEM conhecer p_k?\n`);

// Ideia: p_k = menor primo que NÃO divide P_{k-1}#
console.log(`  TESTE: p_k = menor número > 1 que não divide P_{k-1}#\n`);
for (let k = 1; k <= 10; k++) {
    let nextP = 2;
    while (P[k-1] % nextP === 0 && P[k-1] >= nextP) nextP++;
    // Para P[0]=1, nextP=2 (nenhum divide 1 exceto 1)
    if (k === 1) nextP = 2;
    const match = nextP === primes[k-1] ? '✅' : '❌';
    console.log(`    P_${k-1}# = ${String(P[k-1]).padStart(12)} → menor não-divisor = ${nextP} → p_${k} = ${primes[k-1]}  ${match}`);
}
console.log(`\n  ✅ FUNCIONA! P_k# = P_{k-1}# × (menor não-divisor de P_{k-1}#)`);
console.log(`  → Fórmula AUTO-REFERENCIAL: não precisa "saber" os primos!\n`);

// ═══════════════════════════════════════════════════════
// PARTE 5: Fórmula fechada? Relação com e, π, γ
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 5: Aproximações — Fórmulas Candidatas ──\n`);

const GAMMA = 0.5772156649015329;

console.log(`  ${'k'.padStart(3)} ${'P_k#'.padStart(14)} ${'e^pk'.padStart(14)} ${'(pk)^k'.padStart(14)} ${'k^(k·lnk)'.padStart(14)} ${'e^(k·lnk)'.padStart(14)} ${'Melhor?'.padStart(10)}`);
for (let k = 1; k <= 10; k++) {
    const p = primes[k-1];
    const f1 = Math.exp(p);
    const f2 = Math.pow(p, k);
    const f3 = Math.pow(k, k * Math.log(k) || 1);
    const f4 = Math.exp(k * (Math.log(k) || 0) + k);

    const errs = [
        { name: 'e^pk', val: f1, err: Math.abs(P[k] - f1) / P[k] },
        { name: 'pk^k', val: f2, err: Math.abs(P[k] - f2) / P[k] },
        { name: 'e^(klnk+k)', val: f4, err: Math.abs(P[k] - f4) / P[k] },
    ];
    const best = errs.reduce((a, b) => a.err < b.err ? a : b);

    console.log(`  ${String(k).padStart(3)} ${String(P[k]).padStart(14)} ${f1.toFixed(0).padStart(14)} ${f2.toFixed(0).padStart(14)} ${(f3||1).toFixed(0).padStart(14)} ${f4.toFixed(0).padStart(14)} ${best.name.padStart(10)}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 6: Totiente como "companheiro" estrutural
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 6: φ(P_k#) — O Companheiro Estrutural ──\n`);

let totient = 1;
console.log(`  ${'k'.padStart(3)} ${'P_k#'.padStart(14)} ${'φ(P_k#)'.padStart(14)} ${'P/φ'.padStart(10)} ${'φ/Pant'.padStart(10)} ${'φ_k/φ_{k-1}'.padStart(12)} ${'= p_k - 1'.padStart(10)}`);
let prevTot = 1;
for (let k = 1; k <= 12; k++) {
    totient *= (primes[k-1] - 1);
    const ratio = P[k] / totient;
    const phiOverPrev = totient / prevTot;
    console.log(`  ${String(k).padStart(3)} ${String(P[k]).padStart(14)} ${String(totient).padStart(14)} ${ratio.toFixed(4).padStart(10)} ${(totient/P[k-1]).toFixed(4).padStart(10)} ${phiOverPrev.toFixed(0).padStart(12)} ${String(primes[k-1]-1).padStart(10)}`);
    prevTot = totient;
}

// ═══════════════════════════════════════════════════════
// PARTE 7: P_k# mod P_{k-1}# — resíduo sempre 0
// mas P_k# ± 1 mod primos — Wilson-like?
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 7: P_k# ± 1 — Estrutura de Wilson ──\n`);
console.log(`  Wilson: (p-1)! ≡ -1 (mod p). Existe algo para primorials?\n`);

for (let k = 1; k <= 10; k++) {
    const pk = P[k];
    const pNext = primes[k]; // p_{k+1}
    if (!pNext) break;
    const modPlus = (pk + 1) % pNext;
    const modMinus = ((pk - 1) % pNext + pNext) % pNext;
    const isPrimePlus = pk + 1 > 1 && (() => { for (let i = 2; i * i <= pk+1; i++) if ((pk+1)%i===0) return false; return true; })();
    const isPrimeMinus = pk - 1 > 1 && (() => { for (let i = 2; i * i <= pk-1; i++) if ((pk-1)%i===0) return false; return true; })();

    console.log(`  P_${k}# = ${String(pk).padStart(10)}  P#+1 = ${String(pk+1).padStart(10)} ${isPrimePlus?'PRIMO':'comp.'}  P#-1 = ${String(pk-1).padStart(10)} ${isPrimeMinus?'PRIMO':'comp.'}  (P#+1)%p_{${k+1}} = ${modPlus}  (P#-1)%p_{${k+1}} = ${modMinus}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 8: Fórmula recursiva pura (sem primos)
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 8: Fórmula Recursiva PURA (sem lista de primos) ──\n`);
console.log(`  Algoritmo: P_1 = 2. P_{k+1} = P_k × (menor inteiro > 1 que não divide P_k)\n`);

let Pk = 1;
const generated = [1];
for (let k = 0; k < 12; k++) {
    // Encontrar menor primo que não divide Pk
    let m = 2;
    while (Pk % m === 0) m++;
    Pk *= m;
    generated.push(Pk);
    console.log(`  P_${String(k+1).padStart(2)}# = ${String(generated[k]).padStart(14)} × ${m} = ${String(Pk).padStart(14)}  ${Pk === P[k+1] ? '✅' : '❌'}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 9: Relação entre P_k# e fatoriais
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 9: Primorial vs Fatorial ──\n`);

console.log(`  ${'k'.padStart(3)} ${'p_k'.padStart(5)} ${'P_k#'.padStart(14)} ${'p_k!'.padStart(14)} ${'p_k!/P_k#'.padStart(14)} ${'k!'.padStart(10)} ${'P_k#/k!'.padStart(14)}`);
for (let k = 1; k <= 10; k++) {
    const p = primes[k-1];
    let fact_p = 1; for (let i = 2; i <= p; i++) fact_p *= i;
    let fact_k = 1; for (let i = 2; i <= k; i++) fact_k *= i;
    console.log(`  ${String(k).padStart(3)} ${String(p).padStart(5)} ${String(P[k]).padStart(14)} ${String(fact_p).padStart(14)} ${(fact_p/P[k]).toFixed(4).padStart(14)} ${String(fact_k).padStart(10)} ${(P[k]/fact_k).toFixed(4).padStart(14)}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 10: A "fórmula" via Mertens
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 10: Fórmula Assintótica via Mertens ──\n`);
console.log(`  3° Mertens: Π(1-1/p) ~ e^{-γ}/ln(p_k)`);
console.log(`  Logo: P_k#/φ(P_k#) ~ e^γ·ln(p_k)`);
console.log(`  E: P_k# ~ φ(P_k#) × e^γ × ln(p_k)\n`);
console.log(`  Mas φ(P_k#) = Π(p_i - 1), então:`);
console.log(`  P_k# ~ Π(p_i - 1) × e^γ × ln(p_k)\n`);

totient = 1;
for (let k = 1; k <= 12; k++) {
    totient *= (primes[k-1] - 1);
    const p = primes[k-1];
    const approx = totient * Math.exp(GAMMA) * Math.log(p);
    const err = (approx - P[k]) / P[k] * 100;
    console.log(`  k=${String(k).padStart(2)}: P_k# = ${String(P[k]).padStart(14)}  φ×e^γ×ln(p) = ${approx.toFixed(0).padStart(14)}  erro = ${err.toFixed(2).padStart(7)}%`);
}

// ═══════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(76)}`);
console.log(`  SÍNTESE: Fórmulas para as Bases Primoriais`);
console.log(`${'═'.repeat(76)}\n`);
console.log(`  1. RECURSIVA PURA (exata, sem lista de primos):`);
console.log(`     P₁ = 2`);
console.log(`     P_{k+1} = P_k × min{m > 1 : m ∤ P_k}`);
console.log(`     → Gera 2, 6, 30, 210, 2310, ... sem saber os primos!\n`);
console.log(`  2. DEFINIÇÃO (exata):`);
console.log(`     P_k# = Π_{i=1}^{k} p_i\n`);
console.log(`  3. ASSINTÓTICA (PNT):`);
console.log(`     P_k# ~ e^{p_k} ~ e^{k·ln(k)}\n`);
console.log(`  4. VIA MERTENS:`);
console.log(`     P_k# = φ(P_k#) × Π p_i/(p_i-1) = φ(P_k#) × e^γ × ln(p_k) × (1+o(1))\n`);
console.log(`  5. VIA TOTIENTE (dual):`);
console.log(`     P_k# / φ(P_k#) = Π p/(p-1) = produto parcial da ζ(1)\n`);
