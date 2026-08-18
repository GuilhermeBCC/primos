// MODELO PROBABILÍSTICO DO LIXO
// Objetivo: prever a distribuição dos gaps SEM conhecer os primos
// Usando apenas: posição x, base primorial P#, e a mecânica Roda×Roda

function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

function gerarOffsets(raizes) {
    let M = 1; raizes.forEach(r => M *= r);
    let offsets = [];
    for (let i = 1; i < M; i += 2) {
        let ok = true;
        for (let r of raizes) { if (i % r === 0) { ok = false; break; } }
        if (ok) offsets.push(i);
    }
    return { M, offsets };
}

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i+2) === 0) return false;
    }
    return true;
}

const RAIZES = [2, 3, 5];
const { M, offsets } = gerarOffsets(RAIZES);
const LIMIT = 100000;
const spokeGapAvg = M / offsets.length; // 30/8 = 3.75
const phi_ratio = offsets.length / M;    // φ(P#)/P# = 8/30 = 0.2667

console.log(`Base: ${M} | Spokes: ${offsets.length} | Spoke gap médio: ${spokeGapAvg}`);
console.log(`φ(P#)/P# = ${phi_ratio.toFixed(4)}`);
console.log(`Limite: ${LIMIT}\n`);

// Gerar candidatos da roda
const candidatos = [];
let lambda = 0;
while (true) {
    let base = lambda * M;
    let done = false;
    for (let off of offsets) {
        let N = base + off;
        if (N <= 5) continue;
        if (N > LIMIT) { done = true; break; }
        candidatos.push(N);
    }
    if (done) break;
    lambda++;
}

// Verdade: quais são primos
const primeSet = new Set(sieve(LIMIT));
const primos = candidatos.filter(c => primeSet.has(c));
const lixoSet = new Set(candidatos.filter(c => !primeSet.has(c)));

// ============================================================
// MODELO 1: Probabilidade de primo entre candidatos = P#/(φ(P#)×ln(x))
// ============================================================
console.log("=== MODELO 1: P(candidato é primo) = P#/(φ(P#)×ln(x)) ===\n");

// O modelo do PNT diz: a probabilidade de um candidato da roda ser primo
// na posição x é approximately:
//   P_primo(x) = (P# / φ(P#)) / ln(x) = (1/phi_ratio) / ln(x)
// Portanto P_lixo(x) = 1 - P_primo(x)
// E o gap médio previsto = spokeGapAvg / P_primo(x) = spokeGapAvg × ln(x) × phi_ratio

const binSize = 5000;
console.log("Faixa\t\t%primo_real\t%primo_modelo\tgap_real\tgap_modelo\terro_gap");

for (let lo = 0; lo < LIMIT; lo += binSize) {
    const hi = lo + binSize;
    const mid = (lo + hi) / 2;
    
    const candInBin = candidatos.filter(c => c >= lo && c < hi);
    const primosInBin = candInBin.filter(c => primeSet.has(c));
    
    if (primosInBin.length < 2) continue;
    
    // Real
    const pctPrimoReal = primosInBin.length / candInBin.length;
    const primosArr = primosInBin.sort((a,b) => a-b);
    let gapSum = 0;
    for (let i = 0; i < primosArr.length - 1; i++) gapSum += primosArr[i+1] - primosArr[i];
    const gapReal = gapSum / (primosArr.length - 1);
    
    // Modelo
    const pctPrimoModelo = (M / offsets.length) / Math.log(mid);  // (P#/φ) / ln(x)
    // Mas pctPrimoModelo é a fração REAL (entre todos inteiros). 
    // Entre candidatos da roda: P_primo_cand = P#/(φ×ln(x)) = spokeGapAvg / ln(x)... 
    // Na verdade: π(x)/x ≈ 1/ln(x). Candidatos/x ≈ φ/P#. 
    // Fração primo entre candidatos = (π(x)/x) / (φ/P#) = P#/(φ×ln(x))
    const fracPrimoCand = (M / offsets.length) / Math.log(mid);
    const gapModelo = spokeGapAvg / Math.min(fracPrimoCand, 1);
    
    const erroGap = ((gapModelo - gapReal) / gapReal * 100).toFixed(1);
    
    console.log(`[${lo},${hi})\t${(pctPrimoReal*100).toFixed(1)}%\t\t${(fracPrimoCand*100).toFixed(1)}%\t\t${gapReal.toFixed(2)}\t\t${gapModelo.toFixed(2)}\t\t${erroGap}%`);
}

// ============================================================
// MODELO 2: Distribuição dos runs de lixo ~ Geométrica(p_trash)
// ============================================================
console.log("\n=== MODELO 2: Runs de lixo ~ Geom(p_trash(x)) ===\n");
console.log("A probabilidade de um run de lixo ter comprimento k:");
console.log("  P(run=k) = p_trash^k × (1-p_trash)");
console.log("  onde p_trash(x) = 1 - P#/(φ(P#)×ln(x))");
console.log("  e o gap resultante ≈ spokeGap × (k+1)\n");

// Medir p_trash real por faixa e comparar com modelo
console.log("Faixa\t\tp_trash_real\tp_trash_modelo\trun_medio_real\trun_medio_mod");

for (let lo = 5000; lo < LIMIT; lo += 10000) {
    const hi = lo + 10000;
    const mid = (lo + hi) / 2;
    
    const candInBin = candidatos.filter(c => c >= lo && c < hi);
    const lixoInBin = candInBin.filter(c => lixoSet.has(c));
    
    const pTrashReal = lixoInBin.length / candInBin.length;
    const pTrashModelo = 1 - (M / offsets.length) / Math.log(mid);
    
    // Run médio de geométrica com parâmetro p: E[run] = p/(1-p)
    const runMedReal = pTrashReal / (1 - pTrashReal);
    const runMedModelo = pTrashModelo / (1 - pTrashModelo);
    
    console.log(`[${lo},${hi})\t${pTrashReal.toFixed(4)}\t\t${pTrashModelo.toFixed(4)}\t\t${runMedReal.toFixed(3)}\t\t${runMedModelo.toFixed(3)}`);
}

// ============================================================
// MODELO 3: Distribuição prevista dos gaps vs real
// ============================================================
console.log("\n=== MODELO 3: Distribuição prevista dos gaps ===\n");

// Para uma faixa específica, prever a distribuição dos gaps
const testLo = 40000, testHi = 60000;
const testMid = 50000;

const testCand = candidatos.filter(c => c >= testLo && c < testHi);
const testPrimos = testCand.filter(c => primeSet.has(c)).sort((a,b)=>a-b);
const testGaps = [];
for (let i = 0; i < testPrimos.length - 1; i++) testGaps.push(testPrimos[i+1] - testPrimos[i]);

// Modelo: gap = soma de (k+1) spoke gaps, onde k ~ Geom(p_trash)
// p_trash na posição 50000
const pTrash = 1 - (M / offsets.length) / Math.log(testMid);
const pPrime = 1 - pTrash;

console.log(`Faixa [${testLo}, ${testHi}] | p_trash = ${pTrash.toFixed(4)} | p_prime = ${pPrime.toFixed(4)}`);
console.log(`Primos: ${testPrimos.length} | Gaps: ${testGaps.length}\n`);

// Spoke gaps do mod 30
const spokeGaps = [6,4,2,4,2,4,6,2]; // cyclic
// Para simplificar, assumimos spoke gap médio
// P(gap = spokeGap × (k+1)) ≈ pTrash^k × pPrime

// Distribuição real dos gaps
const gapFreqReal = {};
for (const g of testGaps) gapFreqReal[g] = (gapFreqReal[g]||0) + 1;

// Modelo: gap = spokeGapAvg × (k+1), peso = pTrash^k × pPrime
// Mas gaps reais são discretos e dependem dos spoke gaps específicos
// Vamos prever: para cada gap g, quantas vezes deve aparecer?

// Método: simular Monte Carlo
const N_SIM = 100000;
const gapFreqModelo = {};
for (let sim = 0; sim < N_SIM; sim++) {
    // Sortear: quantos lixos consecutivos?
    let k = 0;
    while (Math.random() < pTrash) k++;
    // O gap real é a soma de (k+1) spoke gaps consecutivos
    // Escolher posição aleatória no ciclo de spokes
    const startSpoke = Math.floor(Math.random() * spokeGaps.length);
    let totalGap = 0;
    for (let j = 0; j <= k; j++) {
        totalGap += spokeGaps[(startSpoke + j) % spokeGaps.length];
    }
    gapFreqModelo[totalGap] = (gapFreqModelo[totalGap]||0) + 1;
}

// Normalizar modelo
const totalModelo = N_SIM;

console.log("Gap\t%real\t\t%modelo\t\tErro abs");
const allGapValues = new Set([...Object.keys(gapFreqReal), ...Object.keys(gapFreqModelo)]);
const sortedGapValues = [...allGapValues].map(Number).sort((a,b)=>a-b);

for (const g of sortedGapValues.slice(0, 20)) {
    const pctReal = ((gapFreqReal[g]||0) / testGaps.length * 100).toFixed(2);
    const pctModelo = ((gapFreqModelo[g]||0) / totalModelo * 100).toFixed(2);
    const err = Math.abs(Number(pctReal) - Number(pctModelo)).toFixed(2);
    console.log(`${g}\t${pctReal}%\t\t${pctModelo}%\t\t${err}%`);
}

// ============================================================
// MODELO 4: Gap médio previsto vs real em cada ponto
// ============================================================
console.log("\n=== MODELO 4: Gap previsto ponto a ponto ===\n");
console.log("Para cada primo p_k, prever o gap usando apenas ln(p_k)");
console.log("Modelo: E[gap] = ln(p_k) (PNT puro)");
console.log("Modelo+: E[gap|spoke] ajustado pelo spoke\n");

// Spoke adjustment: gap mais provável por spoke
const spokeAdj = {1:6, 7:4, 11:2, 13:4, 17:2, 19:4, 23:6, 29:2};

let errPNT = 0, errSpoke = 0, count = 0;
// Testar em janela deslizante de 100 primos
const windowSize = 50;
console.log("Centro\t\tgap_real_med\tgap_PNT\t\tgap_spoke_adj\terro_PNT\terro_spoke");

for (let w = 0; w < primos.length - windowSize; w += Math.floor(primos.length / 20)) {
    const windowPrimos = primos.slice(w, w + windowSize);
    let gapSum = 0;
    for (let i = 0; i < windowPrimos.length - 1; i++) gapSum += windowPrimos[i+1] - windowPrimos[i];
    const gapReal = gapSum / (windowPrimos.length - 1);
    
    const centro = windowPrimos[Math.floor(windowSize/2)];
    const gapPNT = Math.log(centro);
    
    // Spoke adjustment: weighted average of spoke adjustments
    let spokeSum = 0;
    for (let i = 0; i < windowPrimos.length - 1; i++) {
        const s = windowPrimos[i] % 30;
        spokeSum += spokeAdj[s] || spokeGapAvg;
    }
    // Modelo spoke: base = spoke gap, multiplicado por ln(x) / spokeGapAvg
    const avgSpokeGap = spokeSum / (windowPrimos.length - 1);
    const gapSpokeAdj = avgSpokeGap * Math.log(centro) / spokeGapAvg;
    
    const ePNT = Math.abs(gapPNT - gapReal) / gapReal * 100;
    const eSpoke = Math.abs(gapSpokeAdj - gapReal) / gapReal * 100;
    
    console.log(`${centro}\t\t${gapReal.toFixed(2)}\t\t${gapPNT.toFixed(2)}\t\t${gapSpokeAdj.toFixed(2)}\t\t${ePNT.toFixed(1)}%\t\t${eSpoke.toFixed(1)}%`);
}

// ============================================================
// MODELO 5: PREDITOR COMBINADO — pTrash local + spoke
// ============================================================
console.log("\n=== MODELO 5: Preditor combinado ===\n");
console.log("Para cada primo, calcular:");
console.log("  1. p_trash(x) = 1 - (P#/φ)/ ln(x)");
console.log("  2. spoke = p mod 30");
console.log("  3. gap_previsto = spoke_gap(spoke) / (1 - p_trash(x))");
console.log("  4. Comparar com gap real\n");

let totalErr = 0, totalErrPNT = 0, totalTests = 0;
for (let i = 100; i < primos.length - 1; i++) {
    const p = primos[i];
    const gapReal = primos[i+1] - primos[i];
    
    // Modelo PNT puro
    const gapPNT = Math.log(p);
    
    // Modelo combinado
    const spoke = p % 30;
    const baseGap = spokeAdj[spoke] || spokeGapAvg;
    const pTrashLocal = 1 - (M / offsets.length) / Math.log(p);
    const gapPrev = baseGap / (1 - pTrashLocal);
    
    totalErr += Math.abs(gapPrev - gapReal);
    totalErrPNT += Math.abs(gapPNT - gapReal);
    totalTests++;
}

const maeCombi = totalErr / totalTests;
const maePNT = totalErrPNT / totalTests;
console.log(`MAE (Erro Absoluto Médio):`);
console.log(`  PNT puro (ln(p)):          ${maePNT.toFixed(4)}`);
console.log(`  Modelo spoke+trash:        ${maeCombi.toFixed(4)}`);
console.log(`  Melhoria:                  ${((1 - maeCombi/maePNT)*100).toFixed(1)}%`);

// ============================================================
// MODELO 6: Prever N_{k+1} a partir de N_k usando o modelo
// ============================================================
console.log("\n=== MODELO 6: Prever N_{k+1} sem conhecer p_{k+1} ===\n");
console.log("Usando: N_{k+1} ≈ N_k × e^{gap_previsto}");
console.log("Onde gap_previsto vem do modelo spoke+trash\n");

const gamma = 0.57721566490153286;
const testPrimosGlobal = [2,3,5,7,11,13,17,19];
const testNs = [4,11,83,616,33617,248397,13562027,100210581];

console.log("p_k\tN_k\t\tgap_real\tgap_modelo\tN_{k+1}_real\tN_{k+1}_prev\terro_N");
for (let i = 2; i < testPrimosGlobal.length - 1; i++) {
    const p = testPrimosGlobal[i];
    const N = testNs[i];
    const gapReal = testPrimosGlobal[i+1] - p;
    
    const spoke = p % 30;
    const baseGap = spokeAdj[spoke] || spokeGapAvg;
    const pTrashAt = 1 - (M / offsets.length) / Math.log(N);
    const gapPrev = baseGap / (1 - pTrashAt);
    
    const N_next_real = testNs[i+1];
    const N_next_prev = Math.round(N * Math.exp(gapPrev));
    const erroN = Math.abs(N_next_prev - N_next_real) / N_next_real * 100;
    
    console.log(`${p}\t${N}\t\t${gapReal}\t\t${gapPrev.toFixed(2)}\t\t${N_next_real}\t\t${N_next_prev}\t\t${erroN.toFixed(1)}%`);
}
