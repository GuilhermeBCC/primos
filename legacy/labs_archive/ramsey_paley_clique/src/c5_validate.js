#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// VALIDAÇÃO OUT-OF-SAMPLE: P_109 e P_113
//
// P_109: 109 ≡ 5 (mod 8) → fórmula com u²
// P_113: 113 ≡ 1 (mod 8) → fórmula sem u²
//
// Estas são previsões PURAS — nenhum desses primos
// foi usado para derivar a fórmula.
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    let full = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                for (let e = 1; e < p; e++) {
                    if (e === b || e === c || e === d) continue;
                    full += (1+chi(b))*(1+chi(c))*(1+chi(d))*(1+chi(e))*
                           (1+chi(b-c))*(1+chi(b-d))*(1+chi(b-e))*
                           (1+chi(c-d))*(1+chi(c-e))*(1+chi(d-e));
                }
            }
        }
    const c5 = p * full / 122880;
    const F = full / ((p-1) * 1024);
    return { full, c5, F };
}

function predictF(p, a, b) {
    const u = a*a - b*b;
    if (p % 8 === 1) {
        // 128·F = 13p² - 775p + 10798 + (p+75)·u
        return (13*p*p - 775*p + 10798 + (p+75)*u) / 128;
    } else {
        // 1536·F = 2p³ - 137p² + 2882p - 14682 + (42p-1356)u + u²
        return (2*p*p*p - 137*p*p + 2882*p - 14682 + (42*p-1356)*u + u*u) / 1536;
    }
}

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║         VALIDAÇÃO OUT-OF-SAMPLE DA FÓRMULA DE c₅(P_p)                 ║
║                                                                         ║
║  Nenhum destes primos foi usado na derivação da fórmula.               ║
║  Se a previsão acertar, a fórmula está CONFIRMADA.                     ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

for (const p of [109, 113]) {
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    const cls = p % 8 === 1 ? '1' : '5';
    
    console.log(`  ──── P_${p} (p ≡ ${cls} mod 8) ────`);
    console.log(`  Gauss: p = ${a}² + ${b}² = ${a*a}+${b*b}, u = a²-b² = ${u}`);
    
    // PREDICT first (before computing!)
    const F_pred = predictF(p, a, b);
    const c5_pred = p * (p-1) * F_pred / 120;
    console.log(`  PREVISÃO: F = ${F_pred}, c₅ = ${c5_pred}`);
    
    // COMPUTE brute force
    const start = Date.now();
    const { c5: c5_real, F: F_real } = computeC5(p);
    const elapsed = ((Date.now()-start)/1000).toFixed(1);
    console.log(`  COMPUTADO (${elapsed}s): F = ${F_real}, c₅ = ${c5_real}`);
    
    const match = Math.abs(c5_pred - c5_real) < 0.001;
    if (match) {
        console.log(`  ✅ PREVISÃO CONFIRMADA! Fórmula EXATA.\n`);
    } else {
        console.log(`  ❌ FALHOU! Diferença = ${c5_pred - c5_real}\n`);
    }
}

// Also predict for larger primes (without computing)
console.log(`  ──── Previsões para primos maiores (sem verificação) ────`);
for (const p of [137, 149, 157, 173, 181, 193, 197]) {
    if (p % 4 !== 1) continue;
    const [a, b] = gaussCanonical(p);
    if (!a) continue;
    const u = a*a - b*b;
    const F_pred = predictF(p, a, b);
    const c5_pred = p * (p-1) * F_pred / 120;
    const cls = p % 8;
    console.log(`  P_${p} (≡${cls}mod8, a=${a},b=${b}): F=${F_pred.toFixed(2)}, c₅=${c5_pred.toFixed(0)}`);
}
