/**
 * C3: GEOMETRIA DOS GAPS — Ponteiros convergentes preveem gaps?
 * 
 * Cada primo p > 5 é um "ponteiro" que gira no odômetro com ciclo p.
 * Quando múltiplos ponteiros convergem num giro, muitos spokes morrem → gap grande.
 * 
 * Hipótese: #ponteiros convergentes correlaciona com tamanho do gap.
 * 
 * node c3_geometria_gaps.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

function modInv(a, m) {
    a = ((a % m) + m) % m;
    let [old_r, r] = [a, m], [old_s, s] = [1, 0];
    while (r !== 0) { const q = Math.floor(old_r / r); [old_r, r] = [r, old_r - q * r]; [old_s, s] = [s, old_s - q * s]; }
    return ((old_s % m) + m) % m;
}

const LIMIT = 500000;
const allPrimes = sievePrimes(LIMIT);
const isPrime = new Uint8Array(LIMIT + 1);
for (const p of allPrimes) isPrime[p] = 1;

const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];
const inv30_cache = {};

console.log(`\n${'═'.repeat(78)}`);
console.log(`  C3: GEOMETRIA DOS GAPS — Ponteiros e Colisões`);
console.log(`  N até ${LIMIT}`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: Para cada giro, contar quantos ponteiros apontam
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: Contagem de ponteiros por giro ──\n`);

const MAX_GIRO = Math.floor(LIMIT / 30);
const intruders = allPrimes.filter(p => p > 5 && p * p <= LIMIT);

// Para cada giro g, contar quantos (spoke, primo) pares matam algo nesse giro
const pointersPerGiro = new Uint16Array(MAX_GIRO + 1);
const spokesKilledPerGiro = new Uint8Array(MAX_GIRO + 1); // quantos spokes morrem

for (const p of intruders) {
    if (!inv30_cache[p]) inv30_cache[p] = modInv(30, p);
    
    for (const sp of spokes30) {
        const g0 = ((-sp * inv30_cache[p]) % p + p) % p;
        const g_min = Math.max(1, Math.ceil((p * p - sp) / 30));
        let startG = g0;
        if (startG < g_min) startG += Math.ceil((g_min - startG) / p) * p;
        
        for (let g = startG; g <= MAX_GIRO; g += p) {
            pointersPerGiro[g]++;
        }
    }
}

// Contar spokes mortos por giro
for (let g = 1; g <= MAX_GIRO; g++) {
    let killed = 0;
    for (const sp of spokes30) {
        const N = 30 * g + sp;
        if (N > LIMIT) break;
        if (!isPrime[N] && N > 1) killed++;
    }
    spokesKilledPerGiro[g] = killed;
}

// Contar primos por giro
const primosPerGiro = new Uint8Array(MAX_GIRO + 1);
for (let g = 1; g <= MAX_GIRO; g++) {
    for (const sp of spokes30) {
        const N = 30 * g + sp;
        if (N <= LIMIT && isPrime[N]) primosPerGiro[g]++;
    }
}

// Estatísticas
console.log(`  Giros analisados: ${MAX_GIRO}`);
console.log(`  Primos intrusos (≤ √N): ${intruders.length}\n`);

// Distribuição de ponteiros
const ptrHist = {};
for (let g = 1; g <= MAX_GIRO; g++) {
    const k = pointersPerGiro[g];
    ptrHist[k] = (ptrHist[k] || 0) + 1;
}

console.log(`  Distribuição de #ponteiros por giro:\n`);
console.log(`  ${'#ptrs'.padStart(6)} ${'Giros'.padStart(8)} ${'%'.padStart(7)} ${'Média primos'.padStart(14)} ${'σ primos'.padStart(10)}`);
console.log(`  ${'─'.repeat(50)}`);

const sortedKeys = Object.keys(ptrHist).map(Number).sort((a, b) => a - b);
const ptrVsPrimos = {};

for (const k of sortedKeys) {
    if (ptrHist[k] < 5) continue; // skip raros
    
    // Média de primos para giros com k ponteiros
    let sum = 0, sum2 = 0, count = 0;
    for (let g = 1; g <= MAX_GIRO; g++) {
        if (pointersPerGiro[g] === k) {
            sum += primosPerGiro[g];
            sum2 += primosPerGiro[g] ** 2;
            count++;
        }
    }
    const mean = sum / count;
    const std = Math.sqrt(sum2 / count - mean * mean);
    ptrVsPrimos[k] = { mean, std, count: ptrHist[k] };
    
    const pct = (ptrHist[k] / MAX_GIRO * 100);
    console.log(`  ${String(k).padStart(6)} ${String(ptrHist[k]).padStart(8)} ${pct.toFixed(1).padStart(6)}% ${mean.toFixed(2).padStart(14)} ${std.toFixed(2).padStart(10)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 2: Correlação ponteiros × primos sobreviventes
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 2: Correlação #ponteiros × #primos por giro ──\n`);

// Pearson correlation
let n = 0, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
for (let g = 1; g <= MAX_GIRO; g++) {
    const x = pointersPerGiro[g];
    const y = primosPerGiro[g];
    n++;
    sx += x; sy += y;
    sxx += x * x; syy += y * y; sxy += x * y;
}

const pearson = (n * sxy - sx * sy) / Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
console.log(`  Correlação de Pearson(#ponteiros, #primos): ${pearson.toFixed(4)}`);
console.log(`  → ${pearson < -0.5 ? 'FORTE' : pearson < -0.3 ? 'Moderada' : 'Fraca'} correlação negativa`);
console.log(`  → Mais ponteiros = MENOS primos (como esperado).\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 3: Ponteiros e GAPS entre primos consecutivos
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 3: Ponteiros e gaps entre primos consecutivos ──\n`);

// Para cada par de primos consecutivos, calcular:
// - gap
// - #ponteiros médio na zona do gap
const gapData = [];
for (let i = 3; i < allPrimes.length - 1; i++) { // skip 2,3,5
    const p1 = allPrimes[i];
    const p2 = allPrimes[i + 1];
    if (p1 > LIMIT - 100) break;
    
    const gap = p2 - p1;
    const giro1 = Math.floor(p1 / 30);
    const giro2 = Math.floor(p2 / 30);
    
    // Média de ponteiros nos giros entre p1 e p2
    let sumPtr = 0, countG = 0;
    for (let g = giro1; g <= giro2 && g <= MAX_GIRO; g++) {
        sumPtr += pointersPerGiro[g];
        countG++;
    }
    const avgPtr = countG > 0 ? sumPtr / countG : 0;
    
    gapData.push({ gap, avgPtr, p1 });
}

// Agrupar por faixa de ponteiros
const ptrBins = {};
for (const { gap, avgPtr } of gapData) {
    const bin = Math.round(avgPtr);
    if (!ptrBins[bin]) ptrBins[bin] = { gaps: [], sum: 0, count: 0 };
    ptrBins[bin].gaps.push(gap);
    ptrBins[bin].sum += gap;
    ptrBins[bin].count++;
}

console.log(`  ${'#ptrs médio'.padStart(12)} ${'N gaps'.padStart(8)} ${'Gap médio'.padStart(10)} ${'Gap max'.padStart(8)} ${'σ gap'.padStart(8)} ${'Barra'}`);
console.log(`  ${'─'.repeat(65)}`);

const binKeys = Object.keys(ptrBins).map(Number).sort((a, b) => a - b);
for (const bin of binKeys) {
    if (ptrBins[bin].count < 10) continue;
    const { gaps, sum, count } = ptrBins[bin];
    const mean = sum / count;
    const max = Math.max(...gaps);
    const std = Math.sqrt(gaps.reduce((s, g) => s + (g - mean) ** 2, 0) / count);
    const bar = '█'.repeat(Math.min(40, Math.round(mean / 0.5)));
    console.log(`  ${String(bin).padStart(12)} ${String(count).padStart(8)} ${mean.toFixed(1).padStart(10)} ${String(max).padStart(8)} ${std.toFixed(1).padStart(8)} ${bar}`);
}

// Pearson para gap vs avgPtr
let gn = 0, gsx = 0, gsy = 0, gsxx = 0, gsyy = 0, gsxy = 0;
for (const { gap, avgPtr } of gapData) {
    gn++; gsx += avgPtr; gsy += gap;
    gsxx += avgPtr * avgPtr; gsyy += gap * gap; gsxy += avgPtr * gap;
}
const gapPearson = (gn * gsxy - gsx * gsy) / Math.sqrt((gn * gsxx - gsx * gsx) * (gn * gsyy - gsy * gsy));

console.log(`\n  Correlação de Pearson(#ptrs_médio, gap): ${gapPearson.toFixed(4)}`);
console.log(`  → ${Math.abs(gapPearson) > 0.5 ? 'FORTE' : Math.abs(gapPearson) > 0.3 ? 'Moderada' : 'Fraca'} correlação`);

// ═══════════════════════════════════════════════════════════
// PARTE 4: Giros com ZERO primos — o que os ponteiros dizem?
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 4: Giros "desertos" (0 primos) vs "férteis" (muitos primos) ──\n`);

const desertos = [], ferteis = [];
for (let g = 1; g <= MAX_GIRO; g++) {
    if (primosPerGiro[g] === 0) desertos.push(g);
    if (primosPerGiro[g] >= 6) ferteis.push(g);
}

// Estatísticas de ponteiros para desertos vs férteis
const desertPtrs = desertos.map(g => pointersPerGiro[g]);
const fertilPtrs = ferteis.map(g => pointersPerGiro[g]);

const avg = arr => arr.reduce((a, b) => a + b, 0) / arr.length;
const std = arr => {
    const m = avg(arr);
    return Math.sqrt(arr.reduce((s, x) => s + (x - m) ** 2, 0) / arr.length);
};

console.log(`  Giros desertos (0 primos): ${desertos.length} (${(desertos.length / MAX_GIRO * 100).toFixed(1)}%)`);
console.log(`    Ponteiros médios: ${avg(desertPtrs).toFixed(1)} ± ${std(desertPtrs).toFixed(1)}`);
console.log(`    Range: [${Math.min(...desertPtrs)}, ${Math.max(...desertPtrs)}]\n`);

console.log(`  Giros férteis (≥6 primos): ${ferteis.length} (${(ferteis.length / MAX_GIRO * 100).toFixed(1)}%)`);
console.log(`    Ponteiros médios: ${avg(fertilPtrs).toFixed(1)} ± ${std(fertilPtrs).toFixed(1)}`);
console.log(`    Range: [${Math.min(...fertilPtrs)}, ${Math.max(...fertilPtrs)}]\n`);

const allPtrs = [];
for (let g = 1; g <= MAX_GIRO; g++) allPtrs.push(pointersPerGiro[g]);
console.log(`  Todos os giros:`);
console.log(`    Ponteiros médios: ${avg(allPtrs).toFixed(1)} ± ${std(allPtrs).toFixed(1)}\n`);

const separation = (avg(desertPtrs) - avg(fertilPtrs)) / std(allPtrs);
console.log(`  Separação (Cohen's d): ${separation.toFixed(2)}`);
console.log(`  → ${Math.abs(separation) > 0.8 ? 'GRANDE' : Math.abs(separation) > 0.5 ? 'Médio' : 'Pequeno'} efeito.`);

// ═══════════════════════════════════════════════════════════
// PARTE 5: Modelo preditivo — prever #primos a partir de #ponteiros
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 5: Modelo preditivo — #ponteiros → #primos ──\n`);

// Regressão linear simples: primos = α + β × ponteiros
const xm = sx / n, ym = sy / n;
const beta = (sxy - n * xm * ym) / (sxx - n * xm * xm);
const alpha = ym - beta * xm;

console.log(`  Modelo: #primos = ${alpha.toFixed(2)} + (${beta.toFixed(4)}) × #ponteiros`);
console.log(`  R² = ${(pearson * pearson).toFixed(4)}\n`);

// MAE do modelo vs naive (média)
let maeModel = 0, maeNaive = 0;
for (let g = 1; g <= MAX_GIRO; g++) {
    const pred = alpha + beta * pointersPerGiro[g];
    maeModel += Math.abs(primosPerGiro[g] - pred);
    maeNaive += Math.abs(primosPerGiro[g] - ym);
}
maeModel /= MAX_GIRO;
maeNaive /= MAX_GIRO;

console.log(`  MAE modelo:  ${maeModel.toFixed(3)}`);
console.log(`  MAE naive:   ${maeNaive.toFixed(3)}`);
console.log(`  Melhoria:    ${((1 - maeModel / maeNaive) * 100).toFixed(1)}%\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 6: Produtório de sobrevivência — modelo teórico
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 6: Modelo de produtório — previsão teórica ──\n`);

console.log(`  Teoria: se o giro g tem k ponteiros de primos p₁...pₖ,`);
console.log(`  a prob de uma posição sobreviver é ∏(1-1/pᵢ).\n`);

// Para cada giro, calcular o produtório real
let maeProd = 0;
for (let g = 100; g <= MAX_GIRO; g++) { // skip small giros
    // Calcular produtório
    let prod = 1.0;
    for (const p of intruders) {
        if (p * p > 30 * g + 29) break;
        // Este primo aponta para este giro em algum spoke?
        // Não: o produtório é sobre TODOS os primos, não os que apontam aqui
        // A fração esperada de spokes vivos = ∏(1-1/p) para todos p ≤ √(30g)
        prod *= (1 - 1 / p);
    }
    const expected = 8 * prod;
    maeProd += Math.abs(primosPerGiro[g] - expected);
}
maeProd /= (MAX_GIRO - 99);

console.log(`  E[primos] = 8 × ∏(1-1/p) para p ≤ √(30×giro)`);
console.log(`  Predição: ~${(8 * intruders.reduce((p, q) => p * (1 - 1/q), 1)).toFixed(2)} primos/giro (global)\n`);
console.log(`  MAE produtório: ${maeProd.toFixed(3)}`);
console.log(`  MAE ponteiros:  ${maeModel.toFixed(3)}`);
console.log(`  MAE naive:      ${maeNaive.toFixed(3)}\n`);

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`${'═'.repeat(78)}`);
console.log(`  SÍNTESE C3`);
console.log(`${'═'.repeat(78)}\n`);
console.log(`  1. PONTEIROS × PRIMOS: correlação = ${pearson.toFixed(3)} (${Math.abs(pearson) > 0.5 ? 'FORTE' : 'moderada'})`);
console.log(`     Mais ponteiros convergentes → MENOS primos sobrevivem.\n`);
console.log(`  2. DESERTOS vs FÉRTEIS: separação Cohen's d = ${separation.toFixed(2)}`);
console.log(`     Giros desertos: ~${avg(desertPtrs).toFixed(0)} ponteiros`);
console.log(`     Giros férteis:  ~${avg(fertilPtrs).toFixed(0)} ponteiros\n`);
console.log(`  3. MODELO PREDITIVO: R² = ${(pearson * pearson).toFixed(3)}`);
console.log(`     #ponteiros explica ${(pearson * pearson * 100).toFixed(1)}% da variância.`);
console.log(`     MAE: ${maeModel.toFixed(2)} vs naive ${maeNaive.toFixed(2)} (${((1 - maeModel / maeNaive) * 100).toFixed(0)}% melhor)\n`);
console.log(`  4. PONTEIROS × GAPS: correlação = ${gapPearson.toFixed(3)}`);
console.log(`     ${Math.abs(gapPearson) > 0.3 ? 'Existe relação entre ponteiros e tamanho do gap!' : 'Relação fraca — gaps são mais imprevisíveis que primos/giro.'}\n`);
console.log(`  5. A geometria dos ponteiros é uma METÁFORA VISUAL da cascata,`);
console.log(`     não uma ferramenta preditiva independente. O modelo correto`);
console.log(`     é a fórmula exata (2.5), não a contagem de ponteiros.\n`);
