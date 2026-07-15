#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// Investigação P5: Amplificação de triângulos Paley → K_m
// Verifica a fórmula R = 8m(m-1)(m-2) / [p(p-1)(p-5)]
// e o limite assintótico R → 2√2
// ═══════════════════════════════════════════════════════════

// Primos ≡ 1 (mod 4)
const primes = [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 
                101, 109, 113, 137, 149, 157, 173, 181, 193,
                197, 229, 233, 241, 257, 269, 277, 281, 293,
                313, 337, 349, 353, 373, 389, 397, 401, 409,
                421, 433, 449, 457, 461, 509, 521, 541, 557,
                569, 577, 593, 601, 613, 617, 641, 653, 661,
                673, 701, 709, 733, 757, 761, 769, 773, 797,
                809, 821, 829, 853, 857, 877, 881, 929, 937,
                941, 953, 977, 997];

// Filtrar apenas primos ≡ 1 (mod 4)
const p1mod4 = primes.filter(p => p % 4 === 1);

const SQRT2x2 = 2 * Math.sqrt(2);

console.log(`Limite teórico: 2√2 = ${SQRT2x2.toFixed(6)}\n`);

console.log(`${'─'.repeat(95)}`);
console.log(`  p    │  d   │ Arestas │  m   │ m(m-1)  │ p(p-1)/2 │  δ%   │  R_teórico │ 2√2    │ Erro%`);
console.log(`${'─'.repeat(95)}`);

const results = [];

for (const p of p1mod4) {
    const d = (p - 1) / 2;
    const edges = p * d / 2;
    
    // Max target size: largest m with m(m-1)/2 ≤ edges
    let m = 2;
    while (m * (m - 1) / 2 <= edges) m++;
    m--;
    
    const mm1 = m * (m - 1);
    const pp1_2 = p * (p - 1) / 2;
    const delta = mm1 / pp1_2;  // como m(m-1) é próximo de p(p-1)/2
    
    // c_3 de Paley
    const c3 = p * (p - 1) * (p - 5) / 48;
    
    // Triângulos no K_m
    const triKm = m * (m - 1) * (m - 2) / 6;
    
    // Razão teórica
    const R = triKm / c3;
    
    // Equivalente: 8*m*(m-1)*(m-2) / (p*(p-1)*(p-5))
    const R2 = 8 * m * (m - 1) * (m - 2) / (p * (p - 1) * (p - 5));
    
    // Erro relativo ao limite 2√2
    const err = ((R - SQRT2x2) / SQRT2x2 * 100);
    
    results.push({ p, d, edges, m, mm1, pp1_2, delta, R, err });
    
    if (p <= 101 || p % 100 < 10 || p > 900) {
        console.log(
            `  ${String(p).padStart(4)} │ ${String(d).padStart(3)}  │ ${String(edges).padStart(6)}  │ ${String(m).padStart(3)}  │ ${String(mm1).padStart(6)}  │ ${String(pp1_2).padStart(7)}  │ ${(delta * 100).toFixed(1).padStart(5)}% │  ${R.toFixed(5).padStart(7)}   │ ${SQRT2x2.toFixed(4)} │ ${err >= 0 ? '+' : ''}${err.toFixed(2)}%`
        );
    }
}

console.log(`${'─'.repeat(95)}`);

// --- Análise estatística ---
console.log(`\n${'═'.repeat(60)}`);
console.log(`  ANÁLISE ESTATÍSTICA`);
console.log(`${'═'.repeat(60)}`);

const Rs = results.map(r => r.R);
const mean = Rs.reduce((a, b) => a + b) / Rs.length;
const std = Math.sqrt(Rs.reduce((a, b) => a + (b - mean) ** 2, 0) / Rs.length);
const minR = Math.min(...Rs);
const maxR = Math.max(...Rs);

console.log(`  N = ${Rs.length} primos testados`);
console.log(`  R médio   = ${mean.toFixed(6)}`);
console.log(`  R std      = ${std.toFixed(6)}`);
console.log(`  R min      = ${minR.toFixed(6)} (p = ${results.find(r => r.R === minR).p})`);
console.log(`  R max      = ${maxR.toFixed(6)} (p = ${results.find(r => r.R === maxR).p})`);
console.log(`  2√2        = ${SQRT2x2.toFixed(6)}`);
console.log(`  |R_médio - 2√2| = ${Math.abs(mean - SQRT2x2).toFixed(6)}`);

// --- Convergência ---
console.log(`\n${'═'.repeat(60)}`);
console.log(`  CONVERGÊNCIA (agrupado por faixa de p)`);
console.log(`${'═'.repeat(60)}`);

const bands = [
    [5, 50], [50, 100], [100, 200], [200, 400], [400, 600], [600, 1000]
];

for (const [lo, hi] of bands) {
    const band = results.filter(r => r.p >= lo && r.p < hi);
    if (band.length === 0) continue;
    const bMean = band.reduce((a, r) => a + r.R, 0) / band.length;
    const bMin = Math.min(...band.map(r => r.R));
    const bMax = Math.max(...band.map(r => r.R));
    console.log(`  p ∈ [${String(lo).padStart(3)}, ${String(hi).padStart(4)}): n=${String(band.length).padStart(2)}, R_médio=${bMean.toFixed(4)}, range=[${bMin.toFixed(4)}, ${bMax.toFixed(4)}], err=${((bMean - SQRT2x2) / SQRT2x2 * 100).toFixed(2)}%`);
}

// --- A fórmula exata simplificada ---
console.log(`\n${'═'.repeat(60)}`);
console.log(`  FÓRMULA EXATA`);
console.log(`${'═'.repeat(60)}`);
console.log(`
  R = C(m,3) / c_3(P_p)
    = [m(m-1)(m-2)/6] / [p(p-1)(p-5)/48]
    = 8·m(m-1)(m-2) / [p(p-1)(p-5)]

  Onde m = max{ k : C(k,2) ≤ p(p-1)/4 }

  Fatorando com m(m-1) ≈ p(p-1)/2:
    R ≈ 4(m-2)/(p-5)

  Limite assintótico (p → ∞):
    m → p/√2
    R → 8·(p/√2)³/p³ = 8/(2√2) = 4/√2 = 2√2 ≈ 2.8284
`);

// --- Verificar a fórmula simplificada 4(m-2)/(p-5) ---
console.log(`\n${'═'.repeat(60)}`);
console.log(`  VERIFICAÇÃO: R vs 4(m-2)/(p-5)`);
console.log(`${'═'.repeat(60)}`);
console.log(`  p    │ R_exato  │ 4(m-2)/(p-5) │ δ(m)   │ Erro fórmula`);
console.log(`${'─'.repeat(60)}`);
for (const r of results.filter(r => r.p <= 101 || r.p > 900)) {
    const Rsimp = 4 * (r.m - 2) / (r.p - 5);
    const dm = r.mm1 / r.pp1_2;  // quão próximo m(m-1) está de p(p-1)/2
    console.log(`  ${String(r.p).padStart(4)} │ ${r.R.toFixed(5)} │   ${Rsimp.toFixed(5)}    │ ${dm.toFixed(4)} │ ${((Rsimp - r.R) / r.R * 100).toFixed(2)}%`);
}

// --- Relação δ com o erro ---
console.log(`\n${'═'.repeat(60)}`);
console.log(`  FATOR δ = m(m-1) / [p(p-1)/2] e o erro de R`);
console.log(`${'═'.repeat(60)}`);
console.log(`  Quando δ → 1 (m(m-1) ≈ p(p-1)/2), R → 2√2`);
console.log(`  Desvio de R correlaciona com 1-δ (efeito de discretização)\n`);

// Calcular correlação
const deltas = results.map(r => r.delta);
const errs = results.map(r => r.R - SQRT2x2);
const corrNum = deltas.reduce((a, _, i) => a + (deltas[i] - deltas.reduce((s,v) => s+v)/deltas.length) * (errs[i] - errs.reduce((s,v) => s+v)/errs.length), 0);
const corrDen1 = Math.sqrt(deltas.reduce((a, d) => a + (d - deltas.reduce((s,v) => s+v)/deltas.length) ** 2, 0));
const corrDen2 = Math.sqrt(errs.reduce((a, e) => a + (e - errs.reduce((s,v) => s+v)/errs.length) ** 2, 0));
const corr = corrNum / (corrDen1 * corrDen2);

console.log(`  Correlação(δ, R-2√2) = ${corr.toFixed(4)}`);
console.log(`  ${corr < -0.5 ? '✅ Confirmado: maior δ → R mais próximo de 2√2' : '❌ Correlação fraca'}`);
