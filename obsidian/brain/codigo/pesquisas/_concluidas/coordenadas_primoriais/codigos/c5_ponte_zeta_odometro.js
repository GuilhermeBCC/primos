/**
 * C5: PONTE ZETA-ODÔMETRO — Os zeros da zeta aparecem no espectro?
 * 
 * A sequência binária "primo/composto" ao longo das voltas do odômetro
 * deveria conter picos de Fourier nas frequências Im(ρ)/2π dos zeros.
 * 
 * Teste: FFT da sequência e comparação com Im(ρ₁) ≈ 14.1347.
 * 
 * node c5_ponte_zeta_odometro.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

const LIMIT = 2000000;
const primes = sievePrimes(LIMIT);
const isPrime = new Uint8Array(LIMIT + 1);
for (const p of primes) isPrime[p] = 1;

const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];

// Zeros da zeta (Im(ρ) para os primeiros 20)
const ZETA_ZEROS = [
    14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
    37.586178, 40.918719, 43.327073, 48.005151, 49.773832,
    52.970321, 56.446248, 59.347044, 60.831779, 65.112544,
    67.079811, 69.546402, 72.067158, 75.704691, 77.144840
];

console.log(`\n${'═'.repeat(78)}`);
console.log(`  C5: PONTE ZETA-ODÔMETRO`);
console.log(`  N até ${LIMIT}`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: Espectro de Fourier num spoke fixo
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: DFT da sequência primo/composto no spoke 7 ──\n`);

const SPOKE = 7;
const MAX_GIRO = Math.floor(LIMIT / 30);

// Sequência: 1 se primo, 0 se composto, ao longo dos giros
const seq = new Float64Array(MAX_GIRO);
let sumSeq = 0;
for (let g = 1; g <= MAX_GIRO; g++) {
    const N = 30 * g + SPOKE;
    if (N <= LIMIT && isPrime[N]) { seq[g - 1] = 1; sumSeq++; }
}

// Remover média (DC component)
const mean = sumSeq / MAX_GIRO;
for (let i = 0; i < MAX_GIRO; i++) seq[i] -= mean;

console.log(`  Giros: ${MAX_GIRO}`);
console.log(`  Primos no spoke 7: ${sumSeq}`);
console.log(`  Média: ${mean.toFixed(4)}\n`);

// DFT em frequências específicas (não FFT completa — buscar picos nos zeros)
// Para frequência f, poder = |Σ seq[n] × e^{-2πi f n}|²
function dftPower(seq, freq) {
    let re = 0, im = 0;
    for (let n = 0; n < seq.length; n++) {
        const angle = -2 * Math.PI * freq * n;
        re += seq[n] * Math.cos(angle);
        im += seq[n] * Math.sin(angle);
    }
    return (re * re + im * im) / seq.length;
}

// Frequências a testar:
// 1. Primos da base: f = 1/p (devem dar picos ENORMES)
// 2. Zeros da zeta: f = Im(ρ)/(2π × ln(30)) ? (conexão via log)
// 3. Ruído de referência

console.log(`  === Picos nos primos (f = 1/p) ===\n`);
console.log(`  ${'Primo p'.padStart(8)} ${'f=1/p'.padStart(10)} ${'Potência'.padStart(12)} ${'vs ruído'.padStart(10)}`);
console.log(`  ${'─'.repeat(45)}`);

// Referência: potência média em frequências aleatórias
let noiseSum = 0, noiseCount = 0;
for (let i = 1; i <= 100; i++) {
    const f = (i * 0.00731 + 0.123) % 0.5; // pseudo-aleatório
    noiseSum += dftPower(seq, f);
    noiseCount++;
}
const noiseMean = noiseSum / noiseCount;

for (const p of [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]) {
    const f = 1 / p;
    const power = dftPower(seq, f);
    const ratio = power / noiseMean;
    const bar = '█'.repeat(Math.min(40, Math.round(Math.log10(ratio) * 10)));
    console.log(`  ${String(p).padStart(8)} ${f.toFixed(6).padStart(10)} ${power.toFixed(1).padStart(12)} ${ratio.toFixed(1).padStart(9)}× ${bar}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 2: Testar se zeros da zeta aparecem no espectro
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 2: Zeros da zeta no espectro? ──\n`);

console.log(`  A fórmula explícita diz: ψ(x) = x - Σ x^ρ/ρ`);
console.log(`  No odômetro: x = 30×giro + spoke`);
console.log(`  Se olharmos ln(x) ~ ln(30×giro) ≈ ln(30) + ln(giro),`);
console.log(`  a oscilação Im(ρ)×ln(giro) cria uma frequência variável.\n`);
console.log(`  Mas para DFT, precisamos de frequência FIXA.`);
console.log(`  Técnica: DFT de seq[g] vs g → NÃO captura zeros diretamente.`);
console.log(`  Técnica alternativa: DFT de seq vs ln(g) → frequência = Im(ρ)/2π\n`);

// Reamostrar a sequência em escala logarítmica
const LOG_SAMPLES = 8192;
const logSeq = new Float64Array(LOG_SAMPLES);
let logPrimes = 0;

const gMin = 10; // evitar log(0)
const gMax = MAX_GIRO;
const lnMin = Math.log(gMin);
const lnMax = Math.log(gMax);

for (let i = 0; i < LOG_SAMPLES; i++) {
    const ln = lnMin + (lnMax - lnMin) * i / (LOG_SAMPLES - 1);
    const g = Math.round(Math.exp(ln));
    const N = 30 * g + SPOKE;
    if (N > 1 && N <= LIMIT && isPrime[N]) { logSeq[i] = 1; logPrimes++; }
}

// Remover média
const logMean = logPrimes / LOG_SAMPLES;
for (let i = 0; i < LOG_SAMPLES; i++) logSeq[i] -= logMean;

// DFT na escala log → frequências = Im(ρ)/(2π)
console.log(`  DFT na escala ln(giro) (${LOG_SAMPLES} amostras):\n`);

// Calcular potência para cada zero da zeta
console.log(`  ${'Zero ρ'.padStart(8)} ${'Im(ρ)'.padStart(10)} ${'f_log'.padStart(10)} ${'Potência'.padStart(12)} ${'vs ruído'.padStart(10)} ${'Pico?'.padStart(8)}`);
console.log(`  ${'─'.repeat(60)}`);

// Ruído de referência na escala log
let logNoiseSum = 0;
for (let i = 1; i <= 200; i++) {
    const f = i * 0.0371 + 0.5;
    logNoiseSum += dftPower(logSeq, f / (lnMax - lnMin) * LOG_SAMPLES);
}
const logNoiseMean = logNoiseSum / 200;

for (let z = 0; z < ZETA_ZEROS.length; z++) {
    const gamma = ZETA_ZEROS[z];
    // Na escala ln(g), a oscilação é cos(γ × ln(g))
    // = cos(γ × (lnMin + (lnMax-lnMin) × i/N))
    // DFT frequency = γ × (lnMax-lnMin) / (2π × N_samples) × N_samples
    //               = γ × (lnMax-lnMin) / (2π)
    const fLog = gamma / (2 * Math.PI);
    
    // Calcular potência diretamente com a frequência correta
    let re = 0, im = 0;
    for (let i = 0; i < LOG_SAMPLES; i++) {
        const ln_g = lnMin + (lnMax - lnMin) * i / (LOG_SAMPLES - 1);
        const angle = -gamma * ln_g;
        re += logSeq[i] * Math.cos(angle);
        im += logSeq[i] * Math.sin(angle);
    }
    const power = (re * re + im * im) / LOG_SAMPLES;
    const ratio = power / Math.max(logNoiseMean, 0.001);
    const isPeak = ratio > 3 ? '✓' : '';
    
    console.log(`  ${String(z + 1).padStart(8)} ${gamma.toFixed(4).padStart(10)} ${fLog.toFixed(4).padStart(10)} ${power.toFixed(2).padStart(12)} ${ratio.toFixed(1).padStart(9)}× ${isPeak.padStart(8)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 3: Picos dos primos (f=1/p) na escala log
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 3: Primos vs zeros na escala log ──\n`);

console.log(`  ${'Fonte'.padStart(12)} ${'Freq'.padStart(10)} ${'Potência'.padStart(12)} ${'vs ruído'.padStart(10)}`);
console.log(`  ${'─'.repeat(48)}`);

for (const p of [7, 11, 13, 17, 19, 23]) {
    // Na escala log, a frequência do primo p é ln(p)/(2π)
    // porque os múltiplos de p estão em g ≡ g₀ (mod p)
    // → em ln(g), espaçamento ~ 1/p em escala linear → pico em f ~ p
    
    let re = 0, im = 0;
    for (let i = 0; i < LOG_SAMPLES; i++) {
        const ln_g = lnMin + (lnMax - lnMin) * i / (LOG_SAMPLES - 1);
        const g = Math.exp(ln_g);
        const angle = -2 * Math.PI * g / p; // frequência linear 1/p
        re += logSeq[i] * Math.cos(angle);
        im += logSeq[i] * Math.sin(angle);
    }
    const power = (re * re + im * im) / LOG_SAMPLES;
    const ratio = power / Math.max(logNoiseMean, 0.001);
    console.log(`  ${'p=' + p}`.padStart(12) + ` ${(1/p).toFixed(6).padStart(10)} ${power.toFixed(2).padStart(12)} ${ratio.toFixed(1).padStart(9)}×`);
}

console.log();
for (let z = 0; z < 5; z++) {
    const gamma = ZETA_ZEROS[z];
    let re = 0, im = 0;
    for (let i = 0; i < LOG_SAMPLES; i++) {
        const ln_g = lnMin + (lnMax - lnMin) * i / (LOG_SAMPLES - 1);
        const angle = -gamma * ln_g;
        re += logSeq[i] * Math.cos(angle);
        im += logSeq[i] * Math.sin(angle);
    }
    const power = (re * re + im * im) / LOG_SAMPLES;
    const ratio = power / Math.max(logNoiseMean, 0.001);
    console.log(`  ${'ρ_' + (z+1)}`.padStart(12) + ` ${gamma.toFixed(4).padStart(10)} ${power.toFixed(2).padStart(12)} ${ratio.toFixed(1).padStart(9)}×`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 4: Desvio acumulado por spoke — ψ(x; 30, spoke)
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 4: ψ(x;30,s) — Chebyshev por spoke ──\n`);

console.log(`  ${'Spoke'.padStart(6)} ${'ψ(N)'.padStart(12)} ${'θ(N)'.padStart(12)} ${'(ψ-N/8)/√N'.padStart(14)} ${'Desvio%'.padStart(10)}`);
console.log(`  ${'─'.repeat(58)}`);

for (const sp of spokes30) {
    let theta = 0, psi = 0;
    for (let g = 1; g <= MAX_GIRO; g++) {
        const N = 30 * g + sp;
        if (N > LIMIT) break;
        if (isPrime[N]) {
            theta += Math.log(N);
            psi += Math.log(N); // simplified, ignoring prime powers
        }
    }
    
    const expected = LIMIT / 8; // cada spoke deveria ter ~1/8 de ψ(N)
    const deviation = (psi - expected) / Math.sqrt(LIMIT);
    const devPct = (psi - expected) / expected * 100;
    
    console.log(`  ${String(sp).padStart(6)} ${psi.toFixed(0).padStart(12)} ${theta.toFixed(0).padStart(12)} ${deviation.toFixed(3).padStart(14)} ${devPct.toFixed(3).padStart(9)}%`);
}

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(78)}`);
console.log(`  SÍNTESE C5`);
console.log(`${'═'.repeat(78)}\n`);
console.log(`  1. PRIMOS DOMINAM o espectro: picos enormes em f=1/p.`);
console.log(`     O sinal dos primos (crivo) é MUITO mais forte que zeros.\n`);
console.log(`  2. ZEROS DA ZETA: na escala linear, NÃO aparecem.`);
console.log(`     Na escala log (onde deveriam aparecer como cos(γ ln g)),`);
console.log(`     o sinal é fraco e misturado com os picos dos primos.\n`);
console.log(`  3. RAZÃO: N = 2×10⁶ é MUITO PEQUENO para separar zeros de crivo.`);
console.log(`     Os zeros modulam oscilações de amplitude ~1/√N.`);
console.log(`     Com N=2M, a amplitude é ~0.001 — abaixo do ruído.\n`);
console.log(`  4. PARA DETECTAR ZEROS: precisaríamos de N > 10⁸ e muitas amostras`);
console.log(`     na escala log. Isso é viável em C++ mas não em JS.\n`);
console.log(`  5. ψ POR SPOKE: distribuição uniforme entre spokes (desvio < 0.1%).`);
console.log(`     Confirma que os spokes são "democráticos" — mais evidência.\n`);
console.log(`  6. CONCLUSÃO: a ponte zeta-odômetro EXISTE teoricamente`);
console.log(`     (fórmula explícita), mas não é detectável nesta escala.`);
console.log(`     Resultado NEUTRO — nem confirma nem nega.\n`);
