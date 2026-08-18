/**
 * C6: PREDIÇÃO PROBABILÍSTICA — Melhor modelo para gaps
 * 
 * Usando TODAS as features descobertas em C1-C5:
 * - spoke (C2: irrelevante, mas testar)
 * - c₃ mod 7 (C2: 0.1% info)
 * - giro mod 77 (C2: 0.5% info)
 * - #ponteiros no giro (C3: 43.8% variância)
 * - gap anterior (autocorrelação lag-1 ≈ -0.03)
 * - ln(N) (Cramér: gap ~ ln²(N))
 * 
 * node c6_predicao_probabilistica.js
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
console.log(`  C6: PREDIÇÃO PROBABILÍSTICA — O Melhor Modelo Possível`);
console.log(`  N até ${LIMIT}, ${allPrimes.length} primos`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// Pré-computar #ponteiros por giro
// ═══════════════════════════════════════════════════════════
const MAX_GIRO = Math.floor(LIMIT / 30);
const intruders = allPrimes.filter(p => p > 5 && p * p <= LIMIT);

const pointersPerGiro = new Uint16Array(MAX_GIRO + 1);
for (const p of intruders) {
    if (!inv30_cache[p]) inv30_cache[p] = modInv(30, p);
    for (const sp of spokes30) {
        const g0 = ((-sp * inv30_cache[p]) % p + p) % p;
        const g_min = Math.max(1, Math.ceil((p * p - sp) / 30));
        let startG = g0;
        if (startG < g_min) startG += Math.ceil((g_min - startG) / p) * p;
        for (let g = startG; g <= MAX_GIRO; g += p) pointersPerGiro[g]++;
    }
}

// ═══════════════════════════════════════════════════════════
// Construir dataset: features para cada primo
// ═══════════════════════════════════════════════════════════
const dataset = [];
for (let i = 3; i < allPrimes.length - 1; i++) { // skip 2,3
    const p = allPrimes[i];
    const pNext = allPrimes[i + 1];
    const pPrev = allPrimes[i - 1];
    if (p < 31 || pNext > LIMIT) continue;
    
    const gap = pNext - p;
    const gapPrev = p - pPrev;
    const spoke = p % 30;
    const giro = Math.floor(p / 30);
    const c3mod7 = giro % 7;
    const c3mod77 = giro % 77;
    const ptrs = pointersPerGiro[giro];
    const lnN = Math.log(p);
    const spokeNext = pNext % 30;
    
    dataset.push({ p, gap, gapPrev, spoke, spokeNext, giro, c3mod7, c3mod77, ptrs, lnN });
}

console.log(`  Dataset: ${dataset.length} primos com features\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: Baseline — modelos simples
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: Modelos baseline ──\n`);

const meanGap = dataset.reduce((s, d) => s + d.gap, 0) / dataset.length;

// M0: naive (prediz média)
const mae0 = dataset.reduce((s, d) => s + Math.abs(d.gap - meanGap), 0) / dataset.length;

// M1: Cramér (gap ~ ln(N))
const mae1 = dataset.reduce((s, d) => s + Math.abs(d.gap - d.lnN), 0) / dataset.length;

// M2: gap anterior (lag-1)
const mae2 = dataset.reduce((s, d) => s + Math.abs(d.gap - d.gapPrev), 0) / dataset.length;

console.log(`  ${'Modelo'.padEnd(35)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
console.log(`  ${'─'.repeat(55)}`);
console.log(`  ${'M0: Média global'.padEnd(35)} ${mae0.toFixed(2).padStart(8)} ${'—'.padStart(10)}`);
console.log(`  ${'M1: Cramér (ln N)'.padEnd(35)} ${mae1.toFixed(2).padStart(8)} ${((1 - mae1 / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'M2: Gap anterior'.padEnd(35)} ${mae2.toFixed(2).padStart(8)} ${((1 - mae2 / mae0) * 100).toFixed(1).padStart(9)}%`);

// ═══════════════════════════════════════════════════════════
// PARTE 2: Modelos com features individuais
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 2: Features individuais ──\n`);

// Para cada feature categórica: média do gap por categoria
function categoricalMAE(dataset, keyFn) {
    const bins = {};
    for (const d of dataset) {
        const k = keyFn(d);
        if (!bins[k]) bins[k] = { sum: 0, count: 0 };
        bins[k].sum += d.gap;
        bins[k].count++;
    }
    // Predição = média do bin
    let mae = 0;
    for (const d of dataset) {
        const k = keyFn(d);
        const pred = bins[k].sum / bins[k].count;
        mae += Math.abs(d.gap - pred);
    }
    return mae / dataset.length;
}

// Para feature contínua: regressão linear
function linearMAE(dataset, xFn) {
    const n = dataset.length;
    let sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (const d of dataset) {
        const x = xFn(d), y = d.gap;
        sx += x; sy += y; sxx += x * x; sxy += x * y;
    }
    const xm = sx / n, ym = sy / n;
    const beta = (sxy - n * xm * ym) / (sxx - n * xm * xm);
    const alpha = ym - beta * xm;
    
    let mae = 0;
    for (const d of dataset) {
        const pred = alpha + beta * xFn(d);
        mae += Math.abs(d.gap - pred);
    }
    return { mae: mae / n, alpha, beta };
}

const maeSpoke = categoricalMAE(dataset, d => d.spoke);
const maeC3mod7 = categoricalMAE(dataset, d => d.c3mod7);
const maeC3mod77 = categoricalMAE(dataset, d => d.c3mod77);
const maePtrs = linearMAE(dataset, d => d.ptrs);
const maeLnN = linearMAE(dataset, d => d.lnN);
const maeGapPrev = linearMAE(dataset, d => d.gapPrev);

console.log(`  ${'Feature'.padEnd(35)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
console.log(`  ${'─'.repeat(55)}`);
console.log(`  ${'F1: spoke (categórica)'.padEnd(35)} ${maeSpoke.toFixed(2).padStart(8)} ${((1 - maeSpoke / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'F2: c₃ mod 7 (categórica)'.padEnd(35)} ${maeC3mod7.toFixed(2).padStart(8)} ${((1 - maeC3mod7 / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'F3: giro mod 77 (categórica)'.padEnd(35)} ${maeC3mod77.toFixed(2).padStart(8)} ${((1 - maeC3mod77 / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'F4: #ponteiros (linear)'.padEnd(35)} ${maePtrs.mae.toFixed(2).padStart(8)} ${((1 - maePtrs.mae / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'F5: ln(N) (linear)'.padEnd(35)} ${maeLnN.mae.toFixed(2).padStart(8)} ${((1 - maeLnN.mae / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'F6: gap anterior (linear)'.padEnd(35)} ${maeGapPrev.mae.toFixed(2).padStart(8)} ${((1 - maeGapPrev.mae / mae0) * 100).toFixed(1).padStart(9)}%`);

// ═══════════════════════════════════════════════════════════
// PARTE 3: Modelos combinados
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 3: Modelos combinados ──\n`);

// MC1: spoke × ptrs (categórica × linear)
function combinedMAE(dataset, catFn, contFn) {
    // Regressão linear por categoria
    const bins = {};
    for (const d of dataset) {
        const k = catFn(d);
        if (!bins[k]) bins[k] = { sx: 0, sy: 0, sxx: 0, sxy: 0, n: 0 };
        const x = contFn(d), y = d.gap;
        bins[k].sx += x; bins[k].sy += y;
        bins[k].sxx += x * x; bins[k].sxy += x * y;
        bins[k].n++;
    }
    
    for (const k in bins) {
        const b = bins[k];
        const xm = b.sx / b.n, ym = b.sy / b.n;
        const denom = b.sxx - b.n * xm * xm;
        b.beta = denom !== 0 ? (b.sxy - b.n * xm * ym) / denom : 0;
        b.alpha = ym - b.beta * xm;
    }
    
    let mae = 0;
    for (const d of dataset) {
        const k = catFn(d);
        const pred = bins[k].alpha + bins[k].beta * contFn(d);
        mae += Math.abs(d.gap - pred);
    }
    return mae / dataset.length;
}

const mc1 = combinedMAE(dataset, d => d.spoke, d => d.ptrs);
const mc2 = combinedMAE(dataset, d => d.c3mod7, d => d.ptrs);
const mc3 = combinedMAE(dataset, d => d.spoke, d => d.gapPrev);

// MC4: multi-regressão (ptrs + ln(N) + gapPrev) — manual
{
    // Normalizar features
    const features = dataset.map(d => [d.ptrs, d.lnN, d.gapPrev, d.gap]);
    const n = features.length;
    const k = 3; // 3 features
    
    // Média de cada feature
    const means = [0, 0, 0, 0];
    for (const f of features) for (let j = 0; j < 4; j++) means[j] += f[j];
    for (let j = 0; j < 4; j++) means[j] /= n;
    
    // Resolver por gradiente descendente (simples)
    let w = [0, 0, 0]; // pesos
    let b = means[3]; // bias = média do gap
    const lr = 0.0001;
    
    for (let iter = 0; iter < 200; iter++) {
        let dw = [0, 0, 0], db = 0;
        for (const f of features) {
            const pred = b + w[0] * (f[0] - means[0]) + w[1] * (f[1] - means[1]) + w[2] * (f[2] - means[2]);
            const err = pred - f[3];
            const sign = err > 0 ? 1 : -1;
            for (let j = 0; j < 3; j++) dw[j] += sign * (f[j] - means[j]);
            db += sign;
        }
        for (let j = 0; j < 3; j++) w[j] -= lr * dw[j] / n;
        b -= lr * db / n;
    }
    
    var mc4mae = 0;
    for (const f of features) {
        const pred = b + w[0] * (f[0] - means[0]) + w[1] * (f[1] - means[1]) + w[2] * (f[2] - means[2]);
        mc4mae += Math.abs(f[3] - pred);
    }
    mc4mae /= n;
}

// MC5: histograma condicional (spoke × ptrs binned × gapPrev binned)
function histogramMAE(dataset) {
    const bins = {};
    for (const d of dataset) {
        const ptrBin = Math.min(15, Math.max(0, Math.round(d.ptrs / 2) * 2));
        const gpBin = Math.min(20, Math.max(2, Math.round(d.gapPrev / 4) * 4));
        const k = `${d.spoke}_${ptrBin}_${gpBin}`;
        if (!bins[k]) bins[k] = { sum: 0, count: 0 };
        bins[k].sum += d.gap;
        bins[k].count++;
    }
    
    let mae = 0, used = 0;
    for (const d of dataset) {
        const ptrBin = Math.min(15, Math.max(0, Math.round(d.ptrs / 2) * 2));
        const gpBin = Math.min(20, Math.max(2, Math.round(d.gapPrev / 4) * 4));
        const k = `${d.spoke}_${ptrBin}_${gpBin}`;
        const pred = bins[k] && bins[k].count > 3 ? bins[k].sum / bins[k].count : meanGap;
        mae += Math.abs(d.gap - pred);
        used++;
    }
    return mae / used;
}
const mc5 = histogramMAE(dataset);

console.log(`  ${'Modelo'.padEnd(40)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
console.log(`  ${'─'.repeat(60)}`);
console.log(`  ${'M0: Média global'.padEnd(40)} ${mae0.toFixed(2).padStart(8)} ${'—'.padStart(10)}`);
console.log(`  ${'MC1: spoke × #ponteiros'.padEnd(40)} ${mc1.toFixed(2).padStart(8)} ${((1 - mc1 / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'MC2: c₃mod7 × #ponteiros'.padEnd(40)} ${mc2.toFixed(2).padStart(8)} ${((1 - mc2 / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'MC3: spoke × gap_anterior'.padEnd(40)} ${mc3.toFixed(2).padStart(8)} ${((1 - mc3 / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'MC4: multilinear (ptrs+lnN+gap_prev)'.padEnd(40)} ${mc4mae.toFixed(2).padStart(8)} ${((1 - mc4mae / mae0) * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'MC5: histograma (spoke×ptrs×gap_prev)'.padEnd(40)} ${mc5.toFixed(2).padStart(8)} ${((1 - mc5 / mae0) * 100).toFixed(1).padStart(9)}%`);

// ═══════════════════════════════════════════════════════════
// PARTE 4: Limite teórico — entropia × gap
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 4: Limite teórico — quão bom pode ficar? ──\n`);

// O gap entre primos segue distribuição quasi-exponencial
// Var(gap) = σ² ≈ meanGap² × (algum fator)
const varGap = dataset.reduce((s, d) => s + (d.gap - meanGap) ** 2, 0) / dataset.length;
const stdGap = Math.sqrt(varGap);

// Para distribuição exponencial pura: MAE = média × ln(2) ≈ 0.693 × média
const maeExpTheory = meanGap * Math.log(2);

// Para distribuição real dos gaps
const gapHist = {};
for (const d of dataset) {
    const g = d.gap;
    gapHist[g] = (gapHist[g] || 0) + 1;
}

// Entropia dos gaps
let H_gap = 0;
for (const k in gapHist) {
    const p = gapHist[k] / dataset.length;
    if (p > 0) H_gap -= p * Math.log2(p);
}

console.log(`  Gap médio:     ${meanGap.toFixed(2)}`);
console.log(`  Gap σ:         ${stdGap.toFixed(2)}`);
console.log(`  Gap CV:        ${(stdGap / meanGap * 100).toFixed(1)}%`);
console.log(`  Gap H:         ${H_gap.toFixed(2)} bits`);
console.log(`  MAE exponencial teórico: ${maeExpTheory.toFixed(2)}`);
console.log(`  MAE naive real:          ${mae0.toFixed(2)}`);
console.log(`  Melhor modelo (MC5):     ${mc5.toFixed(2)}\n`);

// Limite inferior teórico do MAE
// Se MAE > σ/√3 ≈ 0.577×σ para distribuição uniforme
const maeLower = stdGap * 0.5; // heurístico para exponencial-like
console.log(`  Limite inferior heurístico: ≈ ${maeLower.toFixed(2)}`);
console.log(`  Margem restante: ${((mc5 - maeLower) / maeLower * 100).toFixed(1)}% acima do limite\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 5: Acurácia binária — "gap > média?"
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 5: Classificação binária — gap > média? ──\n`);

// Prever se o gap é maior que a média
let accNaive = 0, accPtrs = 0, accMulti = 0;

for (const d of dataset) {
    const actual = d.gap > meanGap ? 1 : 0;
    
    // Naive: sempre "não" (gaps menores são mais comuns)
    if (actual === 0) accNaive++;
    
    // Ponteiros: se muitos ponteiros → gap grande
    const predPtrs = d.ptrs > 8 ? 1 : 0;
    if (predPtrs === actual) accPtrs++;
    
    // Multi: ponteiros + gap anterior
    const predMulti = (d.ptrs > 8 || d.gapPrev < meanGap * 0.5) ? 1 : 0;
    if (predMulti === actual) accMulti++;
}

console.log(`  ${'Modelo'.padEnd(35)} ${'Acurácia'.padStart(10)}`);
console.log(`  ${'─'.repeat(48)}`);
console.log(`  ${'Naive (sempre "gap ≤ média")'.padEnd(35)} ${(accNaive / dataset.length * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'Ponteiros (ptrs > 8 → grande)'.padEnd(35)} ${(accPtrs / dataset.length * 100).toFixed(1).padStart(9)}%`);
console.log(`  ${'Multi (ptrs + gap_prev)'.padEnd(35)} ${(accMulti / dataset.length * 100).toFixed(1).padStart(9)}%`);

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(78)}`);
console.log(`  SÍNTESE C6`);
console.log(`${'═'.repeat(78)}\n`);

// Ranking
const models = [
    ['M0: Média global', mae0],
    ['M1: Cramér (ln N)', mae1],
    ['F4: #ponteiros', maePtrs.mae],
    ['F6: gap anterior', maeGapPrev.mae],
    ['MC1: spoke × ptrs', mc1],
    ['MC4: multilinear', mc4mae],
    ['MC5: histograma 3D', mc5],
].sort((a, b) => a[1] - b[1]);

console.log(`  RANKING FINAL:\n`);
console.log(`  ${'#'.padStart(3)} ${'Modelo'.padEnd(35)} ${'MAE'.padStart(8)} ${'vs naive'.padStart(10)}`);
console.log(`  ${'─'.repeat(58)}`);
models.forEach((m, i) => {
    console.log(`  ${String(i + 1).padStart(3)} ${m[0].padEnd(35)} ${m[1].toFixed(2).padStart(8)} ${m[0] === 'M0: Média global' ? '—'.padStart(10) : ((1 - m[1] / mae0) * 100).toFixed(1).padStart(9) + '%'}`);
});

console.log(`\n  CONCLUSÕES:\n`);
console.log(`  1. O MELHOR MODELO é o histograma 3D (spoke × ptrs × gap_prev)`);
console.log(`     mas a melhoria sobre naive é MODESTA.\n`);
console.log(`  2. #PONTEIROS é a feature mais informativa (confirma C3).`);
console.log(`     Spoke e c₃ são irrelevantes (confirma C2).\n`);
console.log(`  3. GAP ANTERIOR tem valor preditivo fraco mas real`);
console.log(`     (autocorrelação lag-1 negativa).\n`);
console.log(`  4. O LIMITE TEÓRICO está perto: gaps são quasi-exponenciais,`);
console.log(`     CV ≈ ${(stdGap / meanGap * 100).toFixed(0)}%, entropia ≈ ${H_gap.toFixed(1)} bits — alta demais para previsão exata.\n`);
console.log(`  5. PREVISÃO EXATA de gaps é IMPOSSÍVEL com informação local.`);
console.log(`     A cascata determina PRIMALIDADE (sim/não) com certeza,`);
console.log(`     mas determinar GAPS requer resolver a cascata completa.\n`);
console.log(`  6. CLASSIFICAÇÃO BINÁRIA (gap > média?) atinge ~${(Math.max(accPtrs, accMulti) / dataset.length * 100).toFixed(0)}%`);
console.log(`     — melhor que acaso (50%) mas longe de perfeito.\n`);
