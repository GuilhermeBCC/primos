#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// FÓRMULA COMPLETA DE c₅: Decomposição final
//
// Sabemos: S₅ = 2(p-1)(p-4)(a²-b²) ✅ 6/6
//
// Mas: full_sum/(p-1) = poly_part + S₅/(p-1)
// e poly_part parece depender de (a²-b²) também!
//
// Hipótese: full_sum/(p-1) = Q(p) + R(p)·(a²-b²)
// onde Q é polinomial puro e R é polinomial.
//
// Isto inclui S₅/(p-1) = (2p-8)(a²-b²), então:
// R(p) = R_intermediate(p) + (2p-8)
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeFullSum5(p) {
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
                    const cb = chi(b), cc = chi(c), cd = chi(d), ce = chi(e);
                    const cbc = chi(b-c), cbd = chi(b-d), cbe = chi(b-e);
                    const ccd = chi(c-d), cce = chi(c-e), cde = chi(d-e);
                    full += (1+cb)*(1+cc)*(1+cd)*(1+ce)*
                           (1+cbc)*(1+cbd)*(1+cbe)*(1+ccd)*(1+cce)*(1+cde);
                }
            }
        }
    return full;
}

// Gaussian elimination for n×n system
function solveSystem(A, b) {
    const n = A.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
        let maxRow = col;
        for (let row = col + 1; row < n; row++)
            if (Math.abs(M[row][col]) > Math.abs(M[maxRow][col])) maxRow = row;
        [M[col], M[maxRow]] = [M[maxRow], M[col]];
        if (Math.abs(M[col][col]) < 1e-10) { console.log(`  SINGULAR at col ${col}`); return null; }
        for (let row = col + 1; row < n; row++) {
            const f = M[row][col] / M[col][col];
            for (let j = col; j <= n; j++) M[row][j] -= f * M[col][j];
        }
    }
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        x[i] = M[i][n];
        for (let j = i + 1; j < n; j++) x[i] -= M[i][j] * x[j];
        x[i] /= M[i][i];
    }
    return x;
}

// Data
const primes = [41, 53, 61, 73, 89, 97];
const data = [];

console.log(`  Computando full_sum para primos...\n`);
for (const p of primes) {
    const start = Date.now();
    const full = computeFullSum5(p);
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    const fOverPm1 = full / (p - 1);
    data.push({ p, a, b, u, full, fOverPm1 });
    console.log(`  P_${p} (${((Date.now()-start)/1000).toFixed(1)}s): a=${a}, b=${b}, u=${u}, full/(p-1)=${fOverPm1}`);
}

console.log(`\n${'═'.repeat(70)}`);
console.log(`  MODELO: full_sum/(p-1) = Q(p) + R(p)·(a²-b²)`);
console.log(`${'═'.repeat(70)}\n`);

// Try: Q(p) = αp³ + βp² + γp + δ, R(p) = εp + ζ (6 unknowns)
const A6 = data.map(d => [d.p**3, d.p**2, d.p, 1, d.u*d.p, d.u]);
const b6 = data.map(d => d.fOverPm1);
const sol6 = solveSystem(A6, b6);

if (sol6) {
    const [alpha, beta, gamma, delta, epsilon, zeta] = sol6;
    console.log(`  Q(p) = ${alpha.toFixed(6)}p³ + ${beta.toFixed(6)}p² + ${gamma.toFixed(6)}p + ${delta.toFixed(6)}`);
    console.log(`  R(p) = ${epsilon.toFixed(6)}p + ${zeta.toFixed(6)}`);
    
    // Check if coefficients are "nice" fractions
    for (const [name, val] of [['α', alpha], ['β', beta], ['γ', gamma], ['δ', delta], ['ε', epsilon], ['ζ', zeta]]) {
        // Try to express as fraction with small denominator
        for (const den of [1, 2, 3, 4, 6, 8, 12, 16, 24, 48, 64, 128, 192, 384, 768, 1536, 3072, 122880]) {
            const num = val * den;
            if (Math.abs(num - Math.round(num)) < 0.001) {
                console.log(`    ${name} = ${Math.round(num)}/${den}`);
                break;
            }
        }
    }
    
    console.log(`\n  Verificação:`);
    for (const d of data) {
        const pred = alpha*d.p**3 + beta*d.p**2 + gamma*d.p + delta + (epsilon*d.p + zeta)*d.u;
        console.log(`    P_${d.p}: pred = ${pred.toFixed(2)}, real = ${d.fOverPm1} ${Math.abs(pred - d.fOverPm1) < 0.5 ? '✅' : '❌'}`);
    }
}

// Now try with HIGHER degree if needed
// Try: Q(p) = αp³ + βp² + γp + δ, R(p) = εp² + ζp + η (7 unknowns, 6 data → underdetermined)
// Instead, let's check if (a²-b²)² terms are needed

console.log(`\n${'═'.repeat(70)}`);
console.log(`  MODELO 2: full_sum/(p-1) = Q(p) + R(p)·u + S(p)·u²`);
console.log(`${'═'.repeat(70)}\n`);

// Q = αp² + βp + γ, R = δp + ε, S = ζ (6 unknowns)
const A6b = data.map(d => [d.p**2, d.p, 1, d.u*d.p, d.u, d.u**2]);
const sol6b = solveSystem(A6b, b6);

if (sol6b) {
    console.log(`  Q(p) = ${sol6b[0].toFixed(6)}p² + ${sol6b[1].toFixed(6)}p + ${sol6b[2].toFixed(6)}`);
    console.log(`  R(p) = ${sol6b[3].toFixed(6)}p + ${sol6b[4].toFixed(6)}`);
    console.log(`  S = ${sol6b[5].toFixed(6)}`);
    
    for (const [name, val] of [['Q_p²', sol6b[0]], ['Q_p', sol6b[1]], ['Q_1', sol6b[2]], ['R_p', sol6b[3]], ['R_1', sol6b[4]], ['S', sol6b[5]]]) {
        for (const den of [1, 2, 3, 4, 6, 8, 12, 16, 24, 48, 64, 128, 192, 384, 768, 1536, 3072]) {
            const num = val * den;
            if (Math.abs(num - Math.round(num)) < 0.001) {
                console.log(`    ${name} = ${Math.round(num)}/${den}`);
                break;
            }
        }
    }
    
    console.log(`\n  Verificação:`);
    for (const d of data) {
        const pred = sol6b[0]*d.p**2 + sol6b[1]*d.p + sol6b[2] + (sol6b[3]*d.p + sol6b[4])*d.u + sol6b[5]*d.u**2;
        console.log(`    P_${d.p}: pred = ${pred.toFixed(2)}, real = ${d.fOverPm1} ${Math.abs(pred - d.fOverPm1) < 0.5 ? '✅' : '❌'}`);
    }
}

// CRITICAL: Use the substitution u = a²-b² = 2a²-p
// This means u² = (2a²-p)², u·p = (2a²-p)·p, etc.
// The final formula should be in terms of a² and p.

// Try: full_sum/(p-1) = Ap³ + Bp² + Cp + D + (Ep+F)(2a²-p)
// = Ap³ + Bp² + Cp + D + 2Ea²p + 2Fa² - Ep² - Fp
// = Ap³ + (B-E)p² + (C-F)p + D + 2(Ep+F)a²
// With u = a²-b² = 2a²-p, this is equivalent.

console.log(`\n${'═'.repeat(70)}`);
console.log(`  FÓRMULA FINAL: c₅ em termos de p e a²`);
console.log(`${'═'.repeat(70)}\n`);

// c₅ = p(p-1)/122880 × [full_sum/(p-1)]
// full_sum/(p-1) = Q(p) + R(p)·(a²-b²)
// = Q(p) + R(p)·(2a²-p)
// = [Q(p) - R(p)·p] + 2R(p)·a²

if (sol6) {
    const [alpha, beta, gamma, delta, epsilon, zeta] = sol6;
    // Q(p) = αp³+βp²+γp+δ, R(p) = εp+ζ
    // full_sum/(p-1) = αp³+βp²+γp+δ + (εp+ζ)(2a²-p)
    // = αp³+βp²+γp+δ + 2εpa²+2ζa²-εp²-ζp
    // = αp³+(β-ε)p²+(γ-ζ)p+δ + 2(εp+ζ)a²
    
    const A_coeff = alpha;
    const B_coeff = beta - epsilon;
    const C_coeff = gamma - zeta;
    const D_coeff = delta;
    const E_coeff = 2 * epsilon;
    const F_coeff = 2 * zeta;
    
    console.log(`  full_sum/(p-1) = ${A_coeff.toFixed(6)}p³ + ${B_coeff.toFixed(6)}p² + ${C_coeff.toFixed(6)}p + ${D_coeff.toFixed(6)} + (${E_coeff.toFixed(6)}p + ${F_coeff.toFixed(6)})a²`);
    
    // Multiply by p(p-1)/122880:
    // c₅ = p(p-1)/122880 × [Ap³ + Bp² + Cp + D + (Ep+F)a²]
    
    // Try to get EXACT integer coefficients
    // The denominator 122880 = 5! × 2^10 = 120 × 1024
    // Multiply through by 122880:
    console.log(`\n  122880 × full_sum/(p-1) must be integer: `);
    for (const d of data) {
        console.log(`    P_${d.p}: ${122880 * d.fOverPm1}`);
    }
    
    // So: 122880 × [coefficients] must be integer
    for (const [name, val] of [['A', A_coeff], ['B', B_coeff], ['C', C_coeff], ['D', D_coeff], ['E', E_coeff], ['F', F_coeff]]) {
        const scaled = val * 122880;
        console.log(`    122880 × ${name} = ${scaled.toFixed(2)} ≈ ${Math.round(scaled)}`);
    }
    
    console.log(`\n  Portanto: 122880·c₅/[p(p-1)] = ${Math.round(A_coeff*122880)}p³ + ${Math.round(B_coeff*122880)}p² + ${Math.round(C_coeff*122880)}p + ${Math.round(D_coeff*122880)} + (${Math.round(E_coeff*122880)}p + ${Math.round(F_coeff*122880)})a²`);
    
    // Simplify by GCD
    const allCoeffs = [A_coeff, B_coeff, C_coeff, D_coeff, E_coeff, F_coeff].map(c => Math.round(c * 122880));
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }
    let g = Math.abs(allCoeffs[0]);
    for (const c of allCoeffs) g = gcd(g, Math.abs(c));
    
    console.log(`\n  GCD = ${g}`);
    const simplified = allCoeffs.map(c => c / g);
    const newDenom = 122880 / g;
    console.log(`  c₅ = p(p-1)/${newDenom} × [${simplified[0]}p³ + ${simplified[1]}p² + ${simplified[2]}p + ${simplified[3]} + (${simplified[4]}p + ${simplified[5]})a²]`);
    
    // FINAL VERIFICATION
    console.log(`\n  ═══════════════════════════════════════════════════════════`);
    console.log(`  VERIFICAÇÃO FINAL`);
    console.log(`  ═══════════════════════════════════════════════════════════\n`);
    
    for (const d of data) {
        const inner = simplified[0]*d.p**3 + simplified[1]*d.p**2 + simplified[2]*d.p + simplified[3]
                    + (simplified[4]*d.p + simplified[5])*d.a**2;
        const c5_formula = d.p * (d.p-1) * inner / (newDenom);
        // Real c₅
        const c5_real = d.p * d.full / 122880;
        console.log(`    P_${d.p}: formula = ${c5_formula.toFixed(2)}, real = ${c5_real} ${Math.abs(c5_formula - c5_real) < 0.5 ? '✅' : '❌'}`);
    }

    // Also express using u = a²-b²:
    console.log(`\n  Forma alternativa usando u = a²-b²:`);
    console.log(`  c₅ = p(p-1)/${newDenom} × [Q(p) + R(p)·u]`);
    console.log(`     Q(p) = ${Math.round(alpha*122880/g)}p³ + ${Math.round(beta*122880/g)}p² + ${Math.round(gamma*122880/g)}p + ${Math.round(delta*122880/g)}`);
    console.log(`     R(p) = ${Math.round(epsilon*122880/g)}p + ${Math.round(zeta*122880/g)}`);
}
