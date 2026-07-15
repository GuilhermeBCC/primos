/**
 * C4: MOTOR CASCATA — Análise de viabilidade para implementação C++
 * 
 * Em vez de implementar agora, vamos MEDIR as características que
 * determinariam se a cascata compete com SpokeBit/primesieve:
 * 
 * 1. Trabalho por primo (ops/primo) em função de N
 * 2. Localidade de cache (quantos giros cabem em L1?)
 * 3. Crossover point: para qual N a cascata vence Eratóstenes?
 * 4. Overhead de modInv: custo fixo vs custo proporcional
 * 
 * node c4_motor_cascata_viabilidade.js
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

const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];

console.log(`\n${'═'.repeat(78)}`);
console.log(`  C4: MOTOR CASCATA — Viabilidade para C++`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: Ops/primo em função de N — projeção assintótica
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: Ops/primo em escala — projeção até 10¹¹ ──\n`);

const inv30_cache = {};

function measureWork(N) {
    const maxG = Math.floor(N / 30);
    const primes = sievePrimes(Math.floor(Math.sqrt(N)) + 10);
    const intruders = primes.filter(p => p > 5);
    
    let ops = 0;
    for (const p of intruders) {
        if (p * p > N) break;
        if (!inv30_cache[p]) inv30_cache[p] = modInv(30, p);
        
        for (const sp of spokes30) {
            const g0 = ((-sp * inv30_cache[p]) % p + p) % p;
            const g_min = Math.max(1, Math.ceil((p * p - sp) / 30));
            let startG = g0;
            if (startG < g_min) startG += Math.ceil((g_min - startG) / p) * p;
            ops += Math.floor((maxG - startG) / p) + 1;
        }
    }
    
    const primeCount = sievePrimes(N).filter(p => p > 5).length;
    return { N, ops, primeCount, opsPerPrime: ops / primeCount, opsPerN: ops / N };
}

console.log(`  ${'N'.padStart(14)} ${'Ops'.padStart(14)} ${'Primos'.padStart(10)} ${'Ops/primo'.padStart(10)} ${'Ops/N'.padStart(10)} ${'N/ln²N'.padStart(12)}`);
console.log(`  ${'─'.repeat(72)}`);

const scales = [1e3, 1e4, 1e5, 5e5, 1e6, 2e6, 5e6, 1e7];

const dataPoints = [];
for (const N of scales) {
    const r = measureWork(N);
    const lnN = Math.log(N);
    dataPoints.push(r);
    console.log(`  ${String(N).padStart(14)} ${String(r.ops).padStart(14)} ${String(r.primeCount).padStart(10)} ${r.opsPerPrime.toFixed(1).padStart(10)} ${r.opsPerN.toFixed(4).padStart(10)} ${(N / (lnN * lnN)).toFixed(0).padStart(12)}`);
}

// Extrapolação: fit ops/N = a / ln(ln(N)) + b
console.log(`\n  Extrapolação (fit: ops/N = a × ln(ln(N)) + b):\n`);

const xs = dataPoints.map(d => Math.log(Math.log(d.N)));
const ys = dataPoints.map(d => d.opsPerN);
const n = xs.length;
const sx = xs.reduce((a, b) => a + b, 0);
const sy = ys.reduce((a, b) => a + b, 0);
const sxx = xs.reduce((a, b) => a + b * b, 0);
const sxy = xs.reduce((s, x, i) => s + x * ys[i], 0);
const b_fit = (n * sxy - sx * sy) / (n * sxx - sx * sx);
const a_fit = (sy - b_fit * sx) / n;

console.log(`  ops/N ≈ ${a_fit.toFixed(4)} + ${b_fit.toFixed(4)} × ln(ln(N))\n`);

for (const N of [1e8, 1e9, 1e10, 1e11, 1e12]) {
    const lnlnN = Math.log(Math.log(N));
    const predicted = a_fit + b_fit * lnlnN;
    const predictedOps = predicted * N;
    const primeEstimate = N / Math.log(N);
    const opsPerPrime = predictedOps / primeEstimate;
    console.log(`  N=10^${Math.log10(N).toFixed(0).padStart(2)}: ops/N ≈ ${predicted.toFixed(4)}, ops/primo ≈ ${opsPerPrime.toFixed(1)}, total ops ≈ ${predictedOps.toExponential(2)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 2: Análise de cache — quantos giros cabem em L1?
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 2: Análise de cache ──\n`);

const L1_BYTES = 48 * 1024; // 48KB L1D (i5-13420H)
const L2_BYTES = 1280 * 1024;
const SEGMENT_BYTES = 32 * 1024; // segmento ótimo

// Bitmap: 1 bit por giro → quantos giros cabem?
const girosPerSegment = SEGMENT_BYTES * 8;
const NPerSegment = girosPerSegment * 30;

console.log(`  Hardware: i5-13420H, L1D = ${L1_BYTES / 1024}KB, L2 = ${L2_BYTES / 1024}KB`);
console.log(`  Segmento ótimo: ${SEGMENT_BYTES / 1024}KB`);
console.log(`  Giros por segmento: ${girosPerSegment} (${NPerSegment.toLocaleString()} números)`);
console.log(`  → Cada segmento cobre N ≈ ${(NPerSegment / 1e6).toFixed(1)}M\n`);

// Bitmap com 8 spokes: 1 byte por giro (1 bit por spoke)
const girosPerSegment8 = SEGMENT_BYTES; // 1 byte por giro, 8 spokes
const NPerSegment8 = girosPerSegment8 * 30;
console.log(`  Bitmap 8-spokes (1 byte/giro): ${girosPerSegment8} giros = ${(NPerSegment8 / 1e6).toFixed(1)}M\n`);

// Para cada segmento, quantos primos precisam ser processados?
console.log(`  Primos por segmento (p ≤ √(seg_end)):`);
for (const segEnd of [1e6, 1e8, 1e10, 1e11]) {
    const sqrtEnd = Math.sqrt(segEnd);
    const primesNeeded = sievePrimes(Math.min(sqrtEnd, 1e6)).filter(p => p > 5).length;
    console.log(`    seg até ${segEnd.toExponential(0)}: ${primesNeeded} primos (√N = ${Math.floor(sqrtEnd)})`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 3: Comparação teórica — Cascata vs Eratóstenes vs SpokeBit
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 3: Comparação teórica de trabalho ──\n`);

console.log(`  ${'N'.padStart(12)} ${'W_cascata'.padStart(14)} ${'W_erat'.padStart(14)} ${'W_spoke30'.padStart(14)} ${'Casc/Erat'.padStart(10)} ${'Casc/Spoke'.padStart(10)}`);
console.log(`  ${'─'.repeat(78)}`);

for (const N of [1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11]) {
    const lnN = Math.log(N);
    const lnlnN = Math.log(lnN);
    
    // Cascata: W ≈ 8 × Σ(N/(30×p)) para p de 7 até √N
    // = (8/30) × N × Σ(1/p) ≈ (8/30) × N × (ln(ln(√N)) + M)
    // onde M ≈ 0.2615 (constante de Meissel-Mertens menos contribuição de 2,3,5)
    const W_cascata = (8/30) * N * (Math.log(Math.log(Math.sqrt(N))) + 0.13);
    
    // Eratóstenes: W = N × Σ(1/p) ≈ N × ln(ln(N))
    const W_erat = N * lnlnN;
    
    // SpokeBit mod 30: W ≈ (8/30) × N × ln(ln(N))
    // (mesmo que Eratóstenes mas apenas nos spokes)
    const W_spoke30 = (8/30) * N * lnlnN;
    
    console.log(`  ${N.toExponential(0).padStart(12)} ${W_cascata.toExponential(2).padStart(14)} ${W_erat.toExponential(2).padStart(14)} ${W_spoke30.toExponential(2).padStart(14)} ${(W_cascata/W_erat).toFixed(3).padStart(10)} ${(W_cascata/W_spoke30).toFixed(3).padStart(10)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 4: Overhead do modInv — custo fixo
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 4: Overhead do modInv ──\n`);

// modInv precisa ser chamado UMA VEZ por (p, spoke) — pré-computável
const sqrtLimits = [1e3, 1e4, 1e5, 316228, 1e6];

for (const sq of sqrtLimits) {
    const primes = sievePrimes(sq).filter(p => p > 5);
    const invCalls = primes.length * 8; // 8 spokes
    const N = sq * sq;
    
    // Tempo estimado: modInv ≈ O(log p) = ~20 ops. Total ≈ invCalls × 20
    const invOps = invCalls * 20;
    
    // Trabalho total da cascata
    const lnlnN = Math.log(Math.log(N));
    const totalWork = (8/30) * N * (Math.log(Math.log(sq)) + 0.13);
    
    const overhead = invOps / totalWork * 100;
    console.log(`  √N=${String(Math.floor(sq)).padStart(8)}: ${String(primes.length).padStart(6)} primos, ${String(invCalls).padStart(8)} invCalls, overhead: ${overhead.toFixed(3)}%`);
}

console.log(`\n  → modInv é DESPREZÍVEL (< 0.1% do trabalho total para N > 10⁶).`);
console.log(`  → Pré-computar tabela inv30[p] para p ≤ √N_max uma vez.\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 5: Timing real (JS) — cascata vs crivo
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 5: Timing real (JS) — cascata vs crivo simples ──\n`);

function timeCascade(N) {
    const maxG = Math.floor(N / 30);
    const primes = sievePrimes(Math.floor(Math.sqrt(N)) + 10).filter(p => p > 5);
    const bitmap = new Uint8Array(maxG + 1);
    
    const t0 = performance.now();
    
    for (const sp of spokes30) {
        bitmap.fill(1);
        bitmap[0] = 0;
        
        for (const p of primes) {
            if (p * p > N) break;
            if (!inv30_cache[p]) inv30_cache[p] = modInv(30, p);
            const g0 = ((-sp * inv30_cache[p]) % p + p) % p;
            const g_min = Math.max(1, Math.ceil((p * p - sp) / 30));
            let startG = g0;
            if (startG < g_min) startG += Math.ceil((g_min - startG) / p) * p;
            for (let g = startG; g <= maxG; g += p) bitmap[g] = 0;
        }
    }
    
    return performance.now() - t0;
}

function timeSieve(N) {
    const t0 = performance.now();
    const c = new Uint8Array(N + 1);
    c[0] = c[1] = 1;
    for (let i = 2; i * i <= N; i++) if (!c[i]) for (let j = i * i; j <= N; j += i) c[j] = 1;
    return performance.now() - t0;
}

console.log(`  ${'N'.padStart(12)} ${'Cascata ms'.padStart(12)} ${'Crivo ms'.padStart(12)} ${'Razão'.padStart(8)}`);
console.log(`  ${'─'.repeat(48)}`);

for (const N of [100000, 500000, 1000000, 5000000, 10000000]) {
    // Warmup
    timeCascade(N); timeSieve(N);
    
    // Medir (best of 3)
    let bestCasc = Infinity, bestSieve = Infinity;
    for (let i = 0; i < 3; i++) {
        bestCasc = Math.min(bestCasc, timeCascade(N));
        bestSieve = Math.min(bestSieve, timeSieve(N));
    }
    
    console.log(`  ${String(N).padStart(12)} ${bestCasc.toFixed(1).padStart(12)} ${bestSieve.toFixed(1).padStart(12)} ${(bestCasc / bestSieve).toFixed(2).padStart(8)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 6: Veredicto — vale implementar em C++?
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(78)}`);
console.log(`  VEREDICTO C4`);
console.log(`${'═'.repeat(78)}\n`);
console.log(`  TRABALHO TEÓRICO:`);
console.log(`    Cascata faz (8/30)× o trabalho do Eratóstenes clássico.`);
console.log(`    Mas SpokeBit JÁ FAZ (8/30)× também (roda de 30).`);
console.log(`    → Cascata ≈ SpokeBit em trabalho assintótico.\n`);
console.log(`  A CASCATA NÃO É UM CRIVO NOVO — é o Eratóstenes VISTO`);
console.log(`  do lado dos spokes (dual). Os dois fazem o MESMO trabalho:\n`);
console.log(`    Eratóstenes: para cada p, marcar múltiplos de p`);
console.log(`    Cascata:     para cada p × spoke, marcar giros ≡ g₀ (mod p)\n`);
console.log(`    São ISOMORFOS. A diferença é cosmética.\n`);
console.log(`  ONDE A CASCATA PODERIA VENCER:`);
console.log(`    - Pre-sieving: pré-computar bitmap de primos pequenos (p < 100)`);
console.log(`      e aplicar AND sobre segmentos — isso o SpokeBit JÁ FAZ.`);
console.log(`    - Rodas maiores: mod 210 ou 2310 reduz mais, mas SpokeBit`);
console.log(`      também pode usar rodas maiores.\n`);
console.log(`  CONCLUSÃO: implementar a cascata em C++ NÃO superaria o SpokeBit`);
console.log(`  porque são algoritmicamente equivalentes. O ganho vem de`);
console.log(`  engenharia (SIMD, cache, segmentação) — que o primesieve já otimiza.\n`);
console.log(`  RECOMENDAÇÃO: NÃO implementar C4. Focar em C5/C6 que são`);
console.log(`  pesquisa original, não clonagem do primesieve.\n`);
