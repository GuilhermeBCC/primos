#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅ FÓRMULA: Regressão com aritmética racional EXATA
//
// O problema anterior: coeficientes com denominador 7
// indicam que ou (a) o modelo Q(p)+R(p)u é incorreto,
// ou (b) os coeficientes são REALMENTE racionais com denom 7.
//
// Solução: usar aritmética de BigInt para evitar erros
// de ponto flutuante, e adicionar P_101 como 7º ponto.
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5andFull(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    let full = 0, S5 = 0;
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
                    const prod = cb*cc*cd*ce*cbc*cbd*cbe*ccd*cce*cde;
                    full += (1+cb)*(1+cc)*(1+cd)*(1+ce)*
                           (1+cbc)*(1+cbd)*(1+cbe)*(1+ccd)*(1+cce)*(1+cde);
                    S5 += prod;
                }
            }
        }
    return { full, S5, c5: p * full / 122880 };
}

// Compute for key primes
const primes = [41, 53, 61, 73, 89, 97, 101];
const data = [];

console.log(`  Computando dados para ${primes.length} primos...\n`);

for (const p of primes) {
    const start = Date.now();
    const { full, S5, c5 } = computeC5andFull(p);
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    const fpm1 = full / (p - 1); // full_sum / (p-1)
    const N = 8 * c5 / (p * (p-1));
    const elapsed = ((Date.now()-start)/1000).toFixed(1);

    // Verify S₅ = 2(p-1)(p-4)(a²-b²)
    const S5_pred = 2 * (p-1) * (p-4) * u;

    data.push({ p, a, b, u, c5, N, full, fpm1, S5, S5_pred });
    console.log(`  P_${String(p).padStart(3)} (${elapsed}s): a=${a}, b=${b}, u=${u}, c₅=${c5}, N=${N}, S₅=${S5}=${S5_pred} ${S5===S5_pred ? '✅' : '❌'}`);
}

console.log(`\n${'═'.repeat(70)}`);

// ═══════════════════════════════════════════════════════════
// ABORDAGEM: Computar poly_part e arith_part separadamente
//
// full_sum/(p-1) = poly_part + S₅/(p-1)
// poly_part = "contribuição dos 1022 subsets intermediários"
// S₅/(p-1) = (2p-8)(a²-b²) = contribuição do subset K₅
//
// Hipótese: poly_part = P(p) + Q(p)·(a²-b²)
// onde P é polinomial em p e Q é polinomial em p
// (os subsets intermediários que contêm sub-K₄ contribuem
// termos proporcionais a (a²-b²))
// ═══════════════════════════════════════════════════════════

console.log(`\n  poly_part = full_sum/(p-1) - S₅/(p-1):\n`);
for (const d of data) {
    d.polyPart = d.fpm1 - d.S5 / (d.p - 1);
    console.log(`  P_${d.p}: poly=${d.polyPart}, arith=S₅/(p-1)=${d.S5/(d.p-1)}, total=${d.fpm1}`);
}

// ═══════════════════════════════════════════════════════════
// Para poly_part: tentar decompor em f(p) + g(p)·u
// com 7 data points e até 6 unknowns
// ═══════════════════════════════════════════════════════════

// poly_part = αp³ + βp² + γp + δ + (εp + ζ)·u
// 6 unknowns, 7 data points → overdetermined → can verify!

function solveExact(A, b) {
    // Solve A·x = b using Gaussian elimination with exact rational arithmetic
    // represented as [num, den] pairs
    const n = A.length;
    const m = A[0].length;
    // Augmented matrix
    const M = A.map((row, i) => [...row.map(v => [BigInt(Math.round(v)), 1n]), [BigInt(Math.round(b[i])), 1n]]);
    
    // Rational operations
    const radd = (a, b) => [a[0]*b[1] + b[0]*a[1], a[1]*b[1]];
    const rsub = (a, b) => [a[0]*b[1] - b[0]*a[1], a[1]*b[1]];
    const rmul = (a, b) => [a[0]*b[0], a[1]*b[1]];
    const rdiv = (a, b) => [a[0]*b[1], a[1]*b[0]];
    const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while(b) { [a,b] = [b, a%b]; } return a; };
    const simplify = (r) => { if (r[0] === 0n) return [0n, 1n]; const g = gcd(r[0] < 0n ? -r[0] : r[0], r[1] < 0n ? -r[1] : r[1]); let [n, d] = [r[0]/g, r[1]/g]; if (d < 0n) { n = -n; d = -d; } return [n, d]; };
    
    for (let col = 0; col < m; col++) {
        // Find pivot
        let pivotRow = -1;
        for (let row = col; row < n; row++) {
            if (M[row][col][0] !== 0n) { pivotRow = row; break; }
        }
        if (pivotRow === -1) continue;
        [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
        
        const pivot = M[col][col];
        for (let row = col + 1; row < n; row++) {
            if (M[row][col][0] === 0n) continue;
            const factor = simplify(rdiv(M[row][col], pivot));
            for (let j = col; j <= m; j++) {
                M[row][j] = simplify(rsub(M[row][j], rmul(factor, M[col][j])));
            }
        }
    }
    
    // Back substitution
    const x = new Array(m);
    for (let i = m - 1; i >= 0; i--) {
        let sum = M[i][m];
        for (let j = i + 1; j < m; j++) {
            sum = simplify(rsub(sum, rmul(M[i][j], x[j])));
        }
        x[i] = simplify(rdiv(sum, M[i][i]));
    }
    return x;
}

// Use first 6 data points to solve, verify on 7th
console.log(`\n  Resolvendo sistema 6×6 com aritmética racional exata...`);

const sys6 = data.slice(0, 6).map(d => [d.p**3, d.p**2, d.p, 1, d.u*d.p, d.u]);
const rhs6 = data.slice(0, 6).map(d => d.polyPart);
const sol6 = solveExact(sys6, rhs6);

console.log(`\n  Coeficientes (racionais exatos):`);
const names6 = ['α (p³)', 'β (p²)', 'γ (p)', 'δ (1)', 'ε (up)', 'ζ (u)'];
for (let i = 0; i < 6; i++) {
    const [n, d] = sol6[i];
    console.log(`    ${names6[i]} = ${n}/${d} = ${Number(n)/Number(d)}`);
}

// Verify on ALL 7 data points
console.log(`\n  Verificação (incluindo P_101 como teste):`);
for (const d of data) {
    let pred = 0;
    const vals = [d.p**3, d.p**2, d.p, 1, d.u*d.p, d.u];
    for (let i = 0; i < 6; i++) {
        pred += Number(sol6[i][0]) / Number(sol6[i][1]) * vals[i];
    }
    const diff = Math.abs(pred - d.polyPart);
    console.log(`    P_${d.p}: pred=${pred.toFixed(2)}, real=${d.polyPart} ${diff < 0.01 ? '✅' : `❌ (diff=${diff.toFixed(4)})`}`);
}

// ═══════════════════════════════════════════════════════════
// AGORA: Construir fórmula COMPLETA
// full_sum/(p-1) = poly_part + (2p-8)·u
//               = P(p) + Q(p)·u + (2p-8)·u
//               = P(p) + [Q(p) + 2p - 8]·u
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  FÓRMULA COMPLETA DE c₅`);
console.log(`${'═'.repeat(70)}\n`);

// P(p) = αp³ + βp² + γp + δ
// Q(p) + (2p-8) = (ε+2)p + (ζ-8) for the u coefficient

const eps_val = Number(sol6[4][0]) / Number(sol6[4][1]);
const zeta_val = Number(sol6[5][0]) / Number(sol6[5][1]);

console.log(`  poly_part = (${Number(sol6[0][0])}/${Number(sol6[0][1])})p³ + (${Number(sol6[1][0])}/${Number(sol6[1][1])})p² + (${Number(sol6[2][0])}/${Number(sol6[2][1])})p + (${Number(sol6[3][0])}/${Number(sol6[3][1])})`);
console.log(`           + [(${Number(sol6[4][0])}/${Number(sol6[4][1])})p + (${Number(sol6[5][0])}/${Number(sol6[5][1])})]·(a²-b²)`);
console.log(`\n  Total (a²-b²) coefficient: (${eps_val}+2)p + (${zeta_val}-8) = ${eps_val+2}p + ${zeta_val-8}`);

// Express c₅ = p(p-1)/122880 × full_sum/(p-1)
// = p(p-1)/122880 × [P(p) + R_total(p)·u]

// Find common denominator of all coefficients
const denoms = sol6.map(s => Number(s[1]));
function lcm(a, b) { return a * b / gcd_num(a, b); }
function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }
let D = denoms.reduce(lcm, 1);
console.log(`\n  Denominador comum dos coeficientes: ${D}`);

// Multiply through: D × full_sum/(p-1) = integer expression
const intCoeffs = sol6.map(s => Number(s[0]) * (D / Number(s[1])));
console.log(`  ${D} × poly_part = ${intCoeffs[0]}p³ + ${intCoeffs[1]}p² + ${intCoeffs[2]}p + ${intCoeffs[3]} + (${intCoeffs[4]}p + ${intCoeffs[5]})·u`);

// Total with S₅:
// D × full_sum/(p-1) = [integer poly] + [integer × u] + D × (2p-8)u
// = [integer poly] + [(intCoeffs[4] + 2D)p + (intCoeffs[5] - 8D)]·u
const total_u_p = intCoeffs[4] + 2*D;
const total_u_const = intCoeffs[5] - 8*D;
console.log(`  ${D} × full_sum/(p-1) = ${intCoeffs[0]}p³ + ${intCoeffs[1]}p² + ${intCoeffs[2]}p + ${intCoeffs[3]} + (${total_u_p}p + ${total_u_const})·u`);

// c₅ = p(p-1) × full_sum/(p-1) / 122880
// = p(p-1) / (122880 × D) × [integer expression]
const totalDenom = 122880 * D;
console.log(`\n  c₅ = p(p-1)/${totalDenom} × [${intCoeffs[0]}p³ + ${intCoeffs[1]}p² + ${intCoeffs[2]}p + ${intCoeffs[3]} + (${total_u_p}p + ${total_u_const})·(a²-b²)]`);

// Simplify by GCD
const allC = [intCoeffs[0], intCoeffs[1], intCoeffs[2], intCoeffs[3], total_u_p, total_u_const];
let g = Math.abs(allC[0]);
for (const c of allC) g = gcd_num(g, Math.abs(c));
g = gcd_num(g, totalDenom);
console.log(`  GCD(coeficientes, denominador) = ${g}`);
const simC = allC.map(c => c / g);
const simD = totalDenom / g;
console.log(`\n  SIMPLIFICADO:`);
console.log(`  c₅ = p(p-1)/${simD} × [${simC[0]}p³ + ${simC[1]}p² + ${simC[2]}p + ${simC[3]} + (${simC[4]}p + ${simC[5]})·(a²-b²)]`);

// Using u = 2a²-p:
console.log(`\n  Usando a²-b² = 2a²-p:`);
const a2_p_coeff = simC[0]; // p³
const a2_p2_coeff = simC[1] - simC[4]; // p² - ε·p from (εp+ζ)(2a²-p)
const a2_p1_coeff = simC[2] - simC[5]; // p - ζ from (εp+ζ)(2a²-p) 
const a2_const = simC[3]; // constant
const a2_a2p_coeff = 2 * simC[4]; // 2ε·p·a²
const a2_a2_coeff = 2 * simC[5]; // 2ζ·a²
console.log(`  = p(p-1)/${simD} × [${a2_p_coeff}p³ + ${a2_p2_coeff}p² + ${a2_p1_coeff}p + ${a2_const} + (${a2_a2p_coeff}p + ${a2_a2_coeff})·a²]`);

// FINAL VERIFICATION
console.log(`\n  ═══════════════════════════════════════════════════════════`);
console.log(`  VERIFICAÇÃO FINAL`);
console.log(`  ═══════════════════════════════════════════════════════════\n`);

for (const d of data) {
    const u = d.a**2 - d.b**2;
    const inner = simC[0]*d.p**3 + simC[1]*d.p**2 + simC[2]*d.p + simC[3] + (simC[4]*d.p + simC[5])*u;
    const c5_formula = d.p * (d.p-1) * inner / simD;
    console.log(`    P_${d.p}: formula=${c5_formula.toFixed(2)}, real=${d.c5} ${Math.abs(c5_formula - d.c5) < 0.01 ? '✅' : '❌'}`);
}

// Also verify for c₅=0 primes
console.log(`\n  Primos com c₅=0:`);
for (const p of [5, 13, 17, 29, 37]) {
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    const inner = simC[0]*p**3 + simC[1]*p**2 + simC[2]*p + simC[3] + (simC[4]*p + simC[5])*u;
    const c5_formula = p * (p-1) * inner / simD;
    console.log(`    P_${p}: formula=${c5_formula.toFixed(2)}, real=0 ${Math.abs(c5_formula) < 0.01 ? '✅' : `❌ (dá ${c5_formula.toFixed(4)})`}`);
}
