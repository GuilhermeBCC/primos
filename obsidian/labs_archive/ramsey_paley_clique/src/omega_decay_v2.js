#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// DECAY ANALYSIS v2 — using pre-computed data
// Key question: Can ω be predicted from c_2, c_3, c_4 alone?
// ═══════════════════════════════════════════════════════════

const data = [
    { p:5,   ck:[1, 5, 5] },
    { p:13,  ck:[1, 13, 39, 26] },
    { p:17,  ck:[1, 17, 68, 68] },
    { p:29,  ck:[1, 29, 203, 406, 203] },
    { p:37,  ck:[1, 37, 333, 888, 555] },
    { p:41,  ck:[1, 41, 410, 1230, 1025, 205] },
    { p:53,  ck:[1, 53, 689, 2756, 3445, 1378] },
    { p:61,  ck:[1, 61, 915, 4270, 6100, 1830] },
    { p:73,  ck:[1, 73, 1314, 7446, 13140, 5256] },
    { p:89,  ck:[1, 89, 1958, 13706, 31328, 19580] },
    { p:97,  ck:[1, 97, 2328, 17848, 46560, 41904, 10864] },
    { p:101, ck:[1, 101, 2525, 20200, 53025, 36360] },
    { p:109, ck:[1, 109, 2943, 25506, 73575, 64746, 13734] },
    { p:113, ck:[1, 113, 3164, 28476, 87010, 87010, 22148, 3164] },
    { p:137, ck:[1, 137, 4658, 51238, 197965, 272493, 130424, 27948] },
    { p:149, ck:[1, 149, 5513, 66156, 275650, 385910, 154364, 22052] },
    { p:157, ck:[1, 157, 6123, 77558, 346970, 551070, 285740, 40820] },
    { p:173, ck:[1, 173, 7439, 104146, 520730, 981948, 729022, 208292, 22317] },
    { p:181, ck:[1, 181, 8145, 119460, 619020, 1143558, 711330, 130320] },
    { p:193, ck:[1, 193, 9264, 145136, 802880, 1537824, 907872, 148224] },
    { p:197, ck:[1, 197, 9653, 154448, 868770, 1660316, 945994, 231672, 28959] },
    { p:229, ck:[1, 229, 13053, 243656, 1644678, 4229172, 4263980, 1670784, 234954, 26106] },
    { p:233, ck:[1, 233, 13514, 256766, 1756820, 4486648, 4162312, 1189232] },
    { p:241, ck:[1, 241, 14460, 284380, 2024400, 5436960, 5398400, 1619520] },
    { p:257, ck:[1, 257, 16448, 345408, 2590560, 6899936, 5871936, 1430976] },
];

function comb(n, k) {
    if (k > n) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r *= (n - i) / (i + 1);
    return r;
}

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// ═══ 1. SUPPRESSION FACTOR σ_k ═══
// σ_k = c_k(Paley) / c_k(random) where c_k(random) = C(p,k) × 2^{-C(k,2)}

console.log(`  ═══ SUPPRESSION FACTOR σ_k = c_k / C(p,k)·2^{-C(k,2)} ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'σ₂'.padStart(8)} ${'σ₃'.padStart(8)} ${'σ₄'.padStart(8)} ${'σ₅'.padStart(8)} ${'σ₆'.padStart(8)} ${'σ₇'.padStart(8)} ${'σ₈'.padStart(8)}`);

for (const d of data) {
    const omega = d.ck.length - 1;
    const sigmas = [];
    for (let k = 2; k <= Math.min(omega, 8); k++) {
        const expected = comb(d.p, k) * Math.pow(2, -k*(k-1)/2);
        sigmas.push(d.ck[k] / expected);
    }
    const sStr = sigmas.map(s => s.toFixed(4).padStart(8)).join('');
    console.log(`  ${String(d.p).padStart(5)} ${String(omega).padStart(2)} ${sStr}`);
}

// ═══ 2. RATIO BETWEEN CONSECUTIVE σ ═══
console.log(`\n  ═══ RATIO σ_{k+1}/σ_k (how fast suppression grows) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'σ₃/σ₂'.padStart(8)} ${'σ₄/σ₃'.padStart(8)} ${'σ₅/σ₄'.padStart(8)} ${'σ₆/σ₅'.padStart(8)} ${'σ₇/σ₆'.padStart(8)}`);

for (const d of data) {
    const omega = d.ck.length - 1;
    const sigmas = [];
    for (let k = 2; k <= Math.min(omega, 8); k++) {
        const expected = comb(d.p, k) * Math.pow(2, -k*(k-1)/2);
        sigmas.push(d.ck[k] / expected);
    }
    const ratios = [];
    for (let i = 1; i < sigmas.length; i++) ratios.push(sigmas[i] / sigmas[i-1]);
    const rStr = ratios.map(r => r.toFixed(4).padStart(8)).join('');
    console.log(`  ${String(d.p).padStart(5)} ${String(omega).padStart(2)} ${rStr}`);
}

// ═══ 3. LOG-LINEAR FIT of σ_k ═══
// Hypothesis: log(σ_k) = α + β·k + γ·k²
// If this holds, we can extrapolate to find where c_k = 0

console.log(`\n  ═══ LOG σ_k vs k (looking for regularity) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'lnσ₂'.padStart(8)} ${'lnσ₃'.padStart(8)} ${'lnσ₄'.padStart(8)} ${'lnσ₅'.padStart(8)} ${'lnσ₆'.padStart(8)} ${'lnσ₇'.padStart(8)}`);

for (const d of data) {
    const omega = d.ck.length - 1;
    const logSigmas = [];
    for (let k = 2; k <= Math.min(omega, 8); k++) {
        const expected = comb(d.p, k) * Math.pow(2, -k*(k-1)/2);
        logSigmas.push(Math.log(d.ck[k] / expected));
    }
    const lStr = logSigmas.map(s => s.toFixed(3).padStart(8)).join('');
    console.log(`  ${String(d.p).padStart(5)} ${String(omega).padStart(2)} ${lStr}`);
}

// ═══ 4. CRITICAL QUESTION: ω vs log₂(p) ═══
console.log(`\n  ═══ ω vs log₂(p) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'log₂p'.padStart(7)} ${'ω/log₂p'.padStart(8)} ${'2log₂p'.padStart(8)}`);

for (const d of data) {
    const omega = d.ck.length - 1;
    const lgp = Math.log2(d.p);
    console.log(`  ${String(d.p).padStart(5)} ${String(omega).padStart(2)} ${lgp.toFixed(2).padStart(7)} ${(omega/lgp).toFixed(3).padStart(8)} ${(2*lgp).toFixed(1).padStart(8)}`);
}

// ═══ 5. PREDICTIVE MODEL ═══
// Model: c_k ≈ C(p,k) × 2^{-C(k,2)} × σ_k
// where σ_k = exp(α + β·k)  (exponential decay)
// Fit α, β from σ₂, σ₃ (the two we can compute in O(1))
// Then predict: ω = max k such that c_k > 1

console.log(`\n  ═══ PREDICTIVE MODEL: σ_k = exp(α + β·k) ═══\n`);
console.log(`  Fit from σ₂, σ₃ only. Predict ω.\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'α'.padStart(8)} ${'β'.padStart(8)} ${'ω_pred'.padStart(7)} ${'match'.padStart(6)}`);

let correct = 0, total = 0;
for (const d of data) {
    const omega = d.ck.length - 1;
    const s2 = d.ck[2] / (comb(d.p, 2) * Math.pow(2, -1));
    const s3 = d.ck[3] / (comb(d.p, 3) * Math.pow(2, -3));
    
    const ls2 = Math.log(s2);
    const ls3 = Math.log(s3);
    const beta = ls3 - ls2;  // β = ln(σ₃) - ln(σ₂)
    const alpha = ls2 - 2 * beta;  // α = ln(σ₂) - 2β
    
    // Predict: find max k where C(p,k) × 2^{-C(k,2)} × exp(α + βk) > 0.5
    let omega_pred = 1;
    for (let k = 2; k <= 30; k++) {
        const logCk = Math.log(comb(d.p, k)) - k*(k-1)/2 * Math.log(2) + alpha + beta * k;
        if (logCk > Math.log(0.5)) omega_pred = k;
        else break;
    }
    
    const match = omega_pred === omega ? '✅' : `${omega_pred > omega ? '↑' : '↓'}${Math.abs(omega_pred-omega)}`;
    if (omega_pred === omega) correct++;
    total++;
    
    console.log(`  ${String(d.p).padStart(5)} ${String(omega).padStart(2)} ${alpha.toFixed(4).padStart(8)} ${beta.toFixed(4).padStart(8)} ${String(omega_pred).padStart(7)} ${match}`);
}
console.log(`\n  Accuracy: ${correct}/${total} = ${(100*correct/total).toFixed(0)}%\n`);

// ═══ 6. IMPROVED MODEL: use σ₂, σ₃, σ₄ ═══
console.log(`  ═══ IMPROVED MODEL: σ_k = exp(α + β·k + γ·k²) ═══\n`);
console.log(`  Fit from σ₂, σ₃, σ₄ (all computable in O(1) for Paley).\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'γ'.padStart(8)} ${'ω_pred'.padStart(7)} ${'match'.padStart(6)}`);

let correct2 = 0;
for (const d of data) {
    const omega = d.ck.length - 1;
    if (omega < 4) continue;
    
    const s2 = d.ck[2] / (comb(d.p, 2) * Math.pow(2, -1));
    const s3 = d.ck[3] / (comb(d.p, 3) * Math.pow(2, -3));
    const s4 = d.ck[4] / (comb(d.p, 4) * Math.pow(2, -6));
    
    const ls2 = Math.log(s2), ls3 = Math.log(s3), ls4 = Math.log(s4);
    
    // Solve: ls2 = α + 2β + 4γ
    //        ls3 = α + 3β + 9γ
    //        ls4 = α + 4β + 16γ
    // (ls3-ls2) = β + 5γ
    // (ls4-ls3) = β + 7γ
    // (ls4-ls3)-(ls3-ls2) = 2γ
    const gamma = ((ls4-ls3)-(ls3-ls2))/2;
    const beta = (ls3-ls2) - 5*gamma;
    const alpha = ls2 - 2*beta - 4*gamma;
    
    let omega_pred = 1;
    for (let k = 2; k <= 30; k++) {
        const logSigma = alpha + beta*k + gamma*k*k;
        const logCk = Math.log(comb(d.p, k)) - k*(k-1)/2 * Math.log(2) + logSigma;
        if (logCk > Math.log(0.5)) omega_pred = k;
        else break;
    }
    
    const match = omega_pred === omega ? '✅' : `${omega_pred > omega ? '↑' : '↓'}${Math.abs(omega_pred-omega)}`;
    if (omega_pred === omega) correct2++;
    
    console.log(`  ${String(d.p).padStart(5)} ${String(omega).padStart(2)} ${gamma.toFixed(4).padStart(8)} ${String(omega_pred).padStart(7)} ${match}`);
}
console.log(`\n  Accuracy: ${correct2}/${total-2} = ${(100*correct2/(total-2)).toFixed(0)}%`);
