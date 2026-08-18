#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: VERIFY T₅ = Σ_{x ∈ F_p\{0,1}} χ(x) × a_x² + (p-3)
//
// where a_x = Frobenius trace of the Legendre elliptic curve
// E_x: Y² = z(z-1)(z-x)
//
// a_x = p + 1 - #E_x(F_p)
// ═══════════════════════════════════════════════════════════

const allData = require('./c5_data_1000.json');

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) / 2;
    while (exp > 0) {
        if (exp % 2 === 1) r = (r * base) % p;
        base = (base * base) % p;
        exp = Math.floor(exp / 2);
    }
    return r === 1 ? 1 : -1;
}

function frobeniusTrace(p, lambda) {
    // a_λ = -Σ_{z∈F_p} χ(z(z-1)(z-λ))
    let sum = 0;
    for (let z = 0; z < p; z++) {
        const val = (z * ((z - 1 + p) % p) % p * ((z - lambda + p) % p)) % p;
        sum += legendreSymbol(val, p);
    }
    return -sum; // a_λ = -Σ χ(f(z)) because #E = p + 1 - a, and Σ(1+χ) = #E - 1
    // Actually: #E(F_p) = 1 + Σ_{z=0}^{p-1} (1 + χ(z(z-1)(z-λ)))
    //         = 1 + p + Σ χ(z(z-1)(z-λ))
    // So a_λ = p + 1 - #E = -Σ χ(z(z-1)(z-λ))
}

function computeT5_formula(p) {
    // T₅ = Σ_{x ∈ F_p\{0,1}} χ(x) × a_x² + (p-3)
    let weightedSum = 0;
    for (let x = 2; x < p; x++) {
        const chi_x = legendreSymbol(x, p);
        const a_x = frobeniusTrace(p, x);
        weightedSum += chi_x * a_x * a_x;
    }
    return weightedSum + (p - 3);
}

function pureP(p) {
    return (p-2)*(p-3)*(p-4) + 180*(p-7) + 300*(p-4) - 45*(p-3)*(p-4) + 45*(p-3) - 60 - 360;
}

function uTerms(p, u) {
    return 12 * u * (p - 19);
}

console.log(`  ═══ VERIFICATION: T₅ = Σ χ(x) × a_x² + (p-3) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'T₅(data)'.padStart(10)} ${'T₅(form)'.padStart(10)} ${'Σχa²'.padStart(10)} ${'match'.padStart(6)}`);

for (const d of allData.slice(0, 30)) {
    const u = d.a * d.a - d.b * d.b;
    const t5_data = (3072 * d.c3 - pureP(d.p) - uTerms(d.p, u)) / 15;
    const t5_formula = computeT5_formula(d.p);
    const weighted = t5_formula - (d.p - 3);
    const match = Math.abs(t5_data - t5_formula) < 1 ? '✅' : '❌';
    
    console.log(`  ${String(d.p).padStart(5)} ${String(d.a).padStart(3)} ${String(d.b).padStart(3)} ${String(t5_data).padStart(10)} ${String(t5_formula).padStart(10)} ${String(weighted).padStart(10)} ${match}`);
}

// If verified, we have the COMPLETE formula:
console.log(`\n  ═══ COMPLETE FORMULA FOR c₅(Paley(p)) ═══\n`);
console.log(`  3072 × c₃(Γ) = p³ - 54p² + 866p - 3579 + 12u(p-19) + 15×T₅`);
console.log(`  where:`);
console.log(`    u = a² - b²  (p = a² + b², a odd, b even)`);
console.log(`    T₅ = Σ_{x=2}^{p-1} χ(x) × a_x² + (p-3)`);
console.log(`    a_x = -Σ_{z=0}^{p-1} χ(z(z-1)(z-x))  [Frobenius trace]`);
console.log(`    χ = Legendre symbol (·/p)`);
console.log(`\n  c₅ = p(p-1) × c₃(Γ) / 40\n`);

// Verify full c₅ for a few primes
console.log(`  Full c₅ verification:`);
for (const d of allData.slice(0, 15)) {
    const u = d.a * d.a - d.b * d.b;
    const t5 = computeT5_formula(d.p);
    const c3_formula = (pureP(d.p) + uTerms(d.p, u) + 15 * t5) / 3072;
    const c5_formula = d.p * (d.p - 1) * c3_formula / 40;
    const c5_actual = d.p * (d.p - 1) * d.c3 / 40;
    
    console.log(`  P_${String(d.p).padStart(3)}: c₃(formula)=${c3_formula.toFixed(0)}, c₃(actual)=${d.c3}, c₅=${c5_actual} ${Math.abs(c3_formula-d.c3)<0.5?'✅':'❌'}`);
}
