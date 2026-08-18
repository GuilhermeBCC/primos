#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// ANÁLISE DE S₅: Buscar fórmula fechada
//
// Dados do run anterior:
//   P_41: S₅ = 26640,  S₅/(p-1) = 666
//   P_53: S₅ = 229320, S₅/(p-1) = 4410
//   P_61: S₅ = -75240, S₅/(p-1) = -1254
//   P_73: S₅ = -546480,S₅/(p-1) = -7590
//   P_89: S₅ = -583440,S₅/(p-1) = -6630
//
// Hipótese: S₅/(p-1) = f(a, b) onde p = a²+b²
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// First: analyze the "other" (polynomial) part of c₅
// Need to find WHAT these intermediate terms are.
// For c₄, we had: 32 zeros, 15×(-(p-1)(p-3)), 15×(2(p-1)), 1×T₀, 1×S₄
// Total: 32+15+15+1+1 = 64 ✓
//
// For c₅: 1024 subsets of 10 pairs.
// Let me enumerate for P_41.

function computeC5Details(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    
    // Fix a=0, compute sum over ordered (b,c,d,e) distinct ∈ F_p^*
    // For each of the 1024 subsets, compute T_S
    // But this is 1024 × O(p⁴) which is VERY expensive.
    // Instead, compute the full product expansion in ONE pass.
    
    let full_sum = 0;
    let S5 = 0;
    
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
                    
                    full_sum += (1+cb)*(1+cc)*(1+cd)*(1+ce)*
                               (1+cbc)*(1+cbd)*(1+cbe)*
                               (1+ccd)*(1+cce)*(1+cde);
                    
                    S5 += cb*cc*cd*ce*cbc*cbd*cbe*ccd*cce*cde;
                }
            }
        }
    
    const T0 = (p-1)*(p-2)*(p-3)*(p-4);
    const other = full_sum - T0 - S5;
    const c5 = p * full_sum / (120 * 1024);
    
    return { full_sum, T0, S5, other, c5 };
}

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║          S₅: BUSCA DE FÓRMULA FECHADA VIA GAUSS                       ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

// Collect data
const data = [];
for (const p of [41, 53, 61, 73, 89]) {
    console.log(`  Computando P_${p}...`);
    const r = computeC5Details(p);
    const [a, b] = gaussCanonical(p);
    data.push({ p, a, b, ...r });
}

console.log(`\n  Resultados:\n`);
console.log(`  p   │ a  │ b  │ S₅        │ S₅/(p-1) │ other`);
console.log(`  ────┼────┼────┼───────────┼──────────┼─────────────`);
for (const d of data) {
    console.log(
        `  ${String(d.p).padStart(3)} │ ${String(d.a).padStart(2)} │ ${String(d.b).padStart(2)} │ ` +
        `${String(d.S5).padStart(9)} │ ${String(d.S5/(d.p-1)).padStart(8)} │ ${d.other}`
    );
}

// Try to find S₅/(p-1) as a polynomial in a, b
console.log(`\n  Tentando: S₅/(p-1) = f(a, b)`);
console.log(`  ────────────────────────────────\n`);

for (const d of data) {
    const { p, a, b } = d;
    const ratio = d.S5 / (d.p - 1);
    
    // Try various polynomials
    const tests = {
        '2(a²-b²)²': 2 * (a*a - b*b) * (a*a - b*b),
        '(a²-b²)²': (a*a - b*b) * (a*a - b*b),
        '2(a⁴-b⁴)': 2 * (a*a*a*a - b*b*b*b),
        '(a⁴-b⁴)': a*a*a*a - b*b*b*b,
        '2(a⁴-6a²b²+b⁴)': 2*(a**4 - 6*a*a*b*b + b**4),
        '(a⁴-6a²b²+b⁴)': a**4 - 6*a*a*b*b + b**4,
        '2a⁴-12a²b²+2b⁴': 2*a**4 - 12*a*a*b*b + 2*b**4,
        '2ab(a²-b²)': 2*a*b*(a*a - b*b),
        'a⁴+b⁴': a**4 + b**4,
        'a⁴-b⁴': a**4 - b**4,
        '(a²-b²)(a²-3b²)': (a*a-b*b)*(a*a-3*b*b),
        '(a²-b²)(3a²-b²)': (a*a-b*b)*(3*a*a-b*b),
        '2(a²-b²)(a²+b²)': 2*(a*a-b*b)*(a*a+b*b),
        '2(a²-b²)·p': 2*(a*a-b*b)*p,
    };
    
    console.log(`  P_${p} (a=${a}, b=${b}): S₅/(p-1) = ${ratio}`);
    for (const [name, val] of Object.entries(tests)) {
        if (val === ratio) console.log(`    ✅ MATCH: ${name} = ${val}`);
    }
}

// Let me try to find the relation more systematically
console.log(`\n  Busca sistemática: S₅/(p-1) = αa⁴ + βa²b² + γb⁴`);
console.log(`  ──────────────────────────────────────────────────────\n`);

// We have 5 data points, 3 unknowns. Solve the linear system.
// ratio_i = α·a_i⁴ + β·a_i²·b_i² + γ·b_i⁴
// Using first 3 data points to solve:

const d0 = data[0], d1 = data[1], d2 = data[2];
const r0 = d0.S5/(d0.p-1), r1 = d1.S5/(d1.p-1), r2 = d2.S5/(d2.p-1);

console.log(`  Sistema 3×3:`);
console.log(`    ${d0.a}⁴α + ${d0.a}²${d0.b}²β + ${d0.b}⁴γ = ${r0}`);
console.log(`    ${d1.a}⁴α + ${d1.a}²${d1.b}²β + ${d1.b}⁴γ = ${r1}`);
console.log(`    ${d2.a}⁴α + ${d2.a}²${d2.b}²β + ${d2.b}⁴γ = ${r2}`);

// Compute coefficients
const A = [
    [d0.a**4, d0.a**2 * d0.b**2, d0.b**4],
    [d1.a**4, d1.a**2 * d1.b**2, d1.b**4],
    [d2.a**4, d2.a**2 * d2.b**2, d2.b**4]
];
const R = [r0, r1, r2];

// Solve with Cramer's rule
function det3(m) {
    return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])
         - m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])
         + m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
}

const D = det3(A);
const Da = det3([
    [R[0], A[0][1], A[0][2]],
    [R[1], A[1][1], A[1][2]],
    [R[2], A[2][1], A[2][2]]
]);
const Db = det3([
    [A[0][0], R[0], A[0][2]],
    [A[1][0], R[1], A[1][2]],
    [A[2][0], R[2], A[2][2]]
]);
const Dc = det3([
    [A[0][0], A[0][1], R[0]],
    [A[1][0], A[1][1], R[1]],
    [A[2][0], A[2][1], R[2]]
]);

const alpha = Da / D;
const beta = Db / D;
const gamma = Dc / D;

console.log(`\n  D = ${D}, Da = ${Da}, Db = ${Db}, Dc = ${Dc}`);
console.log(`  α = ${alpha}, β = ${beta}, γ = ${gamma}`);

// Verify on all 5 data points
console.log(`\n  Verificação: S₅/(p-1) = ${alpha}a⁴ + ${beta}a²b² + ${gamma}b⁴\n`);
for (const d of data) {
    const pred = alpha * d.a**4 + beta * d.a**2 * d.b**2 + gamma * d.b**4;
    const real = d.S5 / (d.p - 1);
    console.log(`    P_${d.p}: pred = ${pred.toFixed(2)}, real = ${real}, ${Math.abs(pred - real) < 0.01 ? '✅' : '❌'}`);
}

// Also try S₅/(p-1) as polynomial in a, b with more terms
console.log(`\n  Tentando: S₅/(p-1) = αa⁴ + βa²b² + γb⁴ + δa²p + εb²p + ζp²`);
// 6 unknowns, 5 data points - underdetermined. Let me try lower degree first.

// Try: S₅/(p-1) = α(a²-b²)² + β(a²-b²) + γ
console.log(`\n  Tentando: S₅/(p-1) = α(a²-b²)² + β(a²-b²) + γ`);
const u = data.map(d => d.a*d.a - d.b*d.b);
const y = data.map(d => d.S5 / (d.p - 1));

// 3 unknowns, 5 data points
const M = [
    [u[0]**2, u[0], 1],
    [u[1]**2, u[1], 1],
    [u[2]**2, u[2], 1]
];
const Y = [y[0], y[1], y[2]];

const Dm = det3(M);
const Da2 = det3([[Y[0], M[0][1], M[0][2]], [Y[1], M[1][1], M[1][2]], [Y[2], M[2][1], M[2][2]]]);
const Db2 = det3([[M[0][0], Y[0], M[0][2]], [M[1][0], Y[1], M[1][2]], [M[2][0], Y[2], M[2][2]]]);
const Dc2 = det3([[M[0][0], M[0][1], Y[0]], [M[1][0], M[1][1], Y[1]], [M[2][0], M[2][1], Y[2]]]);

const a1 = Da2/Dm, b1 = Db2/Dm, c1 = Dc2/Dm;
console.log(`  α = ${a1}, β = ${b1}, γ = ${c1}`);

for (const d of data) {
    const ui = d.a*d.a - d.b*d.b;
    const pred = a1*ui*ui + b1*ui + c1;
    const real = d.S5 / (d.p - 1);
    console.log(`    P_${d.p}: u=a²-b²=${ui}, pred = ${pred.toFixed(2)}, real = ${real}, ${Math.abs(pred - real) < 0.01 ? '✅' : '❌'}`);
}

// Try even: S₅/(p-1) as a cubic in (a²-b²)
// S₅/(p-1) = α(a²-b²)³ + β(a²-b²)² + γ(a²-b²) + δ
console.log(`\n  Tentando S₅/(p-1) como cúbica em u = a²-b²:`);
// Solve 4×4 system with first 4 data points
function solve4(A, b) {
    // Gaussian elimination
    const n = 4;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
        let maxRow = col;
        for (let row = col + 1; row < n; row++)
            if (Math.abs(M[row][col]) > Math.abs(M[maxRow][col])) maxRow = row;
        [M[col], M[maxRow]] = [M[maxRow], M[col]];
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

const uv = data.map(d => d.a*d.a - d.b*d.b);
const yv = data.map(d => d.S5 / (d.p - 1));

const A4 = uv.slice(0, 4).map(u => [u**3, u**2, u, 1]);
const Y4 = yv.slice(0, 4);
const sol = solve4(A4, Y4);
console.log(`  α=${sol[0].toFixed(6)}, β=${sol[1].toFixed(6)}, γ=${sol[2].toFixed(6)}, δ=${sol[3].toFixed(6)}`);

for (const d of data) {
    const ui = d.a*d.a - d.b*d.b;
    const pred = sol[0]*ui**3 + sol[1]*ui**2 + sol[2]*ui + sol[3];
    const real = d.S5 / (d.p - 1);
    console.log(`    P_${d.p}: u=${ui}, pred = ${pred.toFixed(2)}, real = ${real}, ${Math.abs(pred - real) < 0.01 ? '✅' : '❌'}`);
}

// Maybe the "other" (polynomial in p) part of full_sum has a simple form
console.log(`\n${'═'.repeat(70)}`);
console.log(`  ANÁLISE DO TERMO "other" (termos intermediários)`);
console.log(`${'═'.repeat(70)}\n`);

for (const d of data) {
    const T0 = d.T0; // (p-1)(p-2)(p-3)(p-4)
    const poly_c4 = (d.p-1)*(d.p*d.p - 20*d.p + 81); // from c₄ analysis
    
    // For c₅, "other" should be a polynomial in p (from SRG params)
    // Let's compute other/(p-1)
    const ratio = d.other / (d.p - 1);
    console.log(`  P_${d.p}: other = ${d.other}, other/(p-1) = ${ratio}`);
}

// Try: full_sum/(p-1) should factor nicely
console.log(`\n  full_sum, T₀/(p-1), other/(p-1):`);
for (const d of data) {
    console.log(`  P_${d.p}: full_sum/(p-1) = ${d.full_sum/(d.p-1)}, T₀/(p-1) = ${(d.p-2)*(d.p-3)*(d.p-4)}, other/(p-1) = ${d.other/(d.p-1)}`);
}

// The formula for c₅ = p × full_sum / (120 × 1024) = p × full_sum / 122880
// If full_sum = (p-1) × [polynomial + S₅_correction]
// Then c₅ = p(p-1) × [...] / 122880

console.log(`\n  c₅ = p(p-1) × [(polynomial part) + S₅/(p-1)] / 122880`);
console.log(`  poly_part = (full_sum - S₅) / (p-1):`);
for (const d of data) {
    const poly_part = (d.full_sum - d.S5) / (d.p - 1);
    console.log(`    P_${d.p}: poly = ${poly_part}, full_sum/(p-1) = ${d.full_sum/(d.p-1)}, S₅/(p-1) = ${d.S5/(d.p-1)}`);
    console.log(`      poly + S₅/(p-1) = ${poly_part + d.S5/(d.p-1)}, full_sum/(p-1) = ${d.full_sum/(d.p-1)}`);
}

// Let's check the poly part as a polynomial in p
console.log(`\n  poly_part como f(p):`);
const ppData = data.map(d => ({
    p: d.p,
    poly: (d.full_sum - d.S5) / (d.p - 1)
}));

for (const d of ppData) {
    // Try: poly = (p-2)(p-3)(p-4) + correction
    const leading = (d.p-2)*(d.p-3)*(d.p-4);
    const correction = d.poly - leading;
    console.log(`  P_${d.p}: poly = ${d.poly}, (p-2)(p-3)(p-4) = ${leading}, correction = ${correction}, corr/(p-2) = ${correction/(d.p-2)}`);
}
