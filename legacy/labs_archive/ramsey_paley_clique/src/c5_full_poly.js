#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: FIT de FULL como polinômio em (a,b)
//
// INSIGHT CHAVE: F = full / ((p-1) × 1024) NÃO é polinomial
// em (a,b) porque (p-1) = a²+b²-1 é um divisor.
//
// Mas FULL é um CHARACTER SUM e deve SER polinomial em (a,b).
//
// Estratégia:
//   R = full - (p-1)(p-2)(p-3)(p-4)   (subtrair leading term)
//   Fit R como polynomial degree ≤ 6 em (a,b)
//   18 data points, 16 monomials → 2 DOF
// ═══════════════════════════════════════════════════════════

function R(n) { return [BigInt(n), 1n]; }
function radd([an,ad], [bn,bd]) { return simplify([an*bd + bn*ad, ad*bd]); }
function rsub([an,ad], [bn,bd]) { return simplify([an*bd - bn*ad, ad*bd]); }
function rmul([an,ad], [bn,bd]) { return simplify([an*bn, ad*bd]); }
function rdiv([an,ad], [bn,bd]) { return simplify([an*bd, ad*bn]); }
function simplify([n, d]) {
    if (n === 0n) return [0n, 1n];
    const g = gcd(n < 0n ? -n : n, d < 0n ? -d : d);
    let nn = n/g, dd = d/g;
    if (dd < 0n) { nn = -nn; dd = -dd; }
    return [nn, dd];
}
function gcd(a, b) { while (b > 0n) { [a, b] = [b, a % b]; } return a; }

function solveExact(rows, rhs) {
    const n = rows.length;
    const M = rows.map((row, i) => [...row.map(v => R(v)), R(rhs[i])]);
    for (let col = 0; col < n; col++) {
        let piv = -1;
        for (let row = col; row < n; row++) if (M[row][col][0] !== 0n) { piv = row; break; }
        if (piv === -1) { console.log(`SINGULAR at col ${col}`); return null; }
        [M[col], M[piv]] = [M[piv], M[col]];
        for (let row = col + 1; row < n; row++) {
            if (M[row][col][0] === 0n) continue;
            const f = rdiv(M[row][col], M[col][col]);
            for (let j = col; j <= n; j++) M[row][j] = rsub(M[row][j], rmul(f, M[col][j]));
        }
    }
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        let v = M[i][n];
        for (let j = i + 1; j < n; j++) v = rsub(v, rmul(M[i][j], x[j]));
        x[i] = rdiv(v, M[i][i]);
    }
    return x;
}

function predictR(sol, row) {
    let v = [0n, 1n];
    for (let i = 0; i < sol.length; i++) v = radd(v, rmul(sol[i], R(row[i])));
    return v;
}

function falling4(p) { return (p-1)*(p-2)*(p-3)*(p-4); }

// 18 data points: full = (p-1) × 1024 × F
const data = [
    { p: 5, a: 1, b: 2, F: 0 },
    { p: 13, a: 3, b: 2, F: 0 },
    { p: 17, a: 1, b: 4, F: 0 },
    { p: 29, a: 5, b: 2, F: 0 },
    { p: 37, a: 1, b: 6, F: 0 },
    { p: 41, a: 5, b: 4, F: 15 },
    { p: 53, a: 7, b: 2, F: 60 },
    { p: 61, a: 5, b: 6, F: 60 },
    { p: 73, a: 3, b: 8, F: 120 },
    { p: 89, a: 5, b: 8, F: 300 },
    { p: 97, a: 9, b: 4, F: 540 },
    { p: 101, a: 1, b: 10, F: 432 },
    { p: 109, a: 3, b: 10, F: 660 },
    { p: 113, a: 7, b: 8, F: 825 },
    { p: 137, a: 11, b: 4, F: 1755 },
    { p: 149, a: 7, b: 10, F: 2100 },
    { p: 157, a: 11, b: 6, F: 2700 },
    { p: 173, a: 13, b: 2, F: 3960 },
];

// Compute full and residual
for (const d of data) {
    d.full = (d.p - 1) * 1024 * d.F;
    d.lead = falling4(d.p);
    d.residual = d.full - d.lead;
}

console.log(`  Data (18 points):\n`);
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'F'.padStart(8)} ${'full'.padStart(14)} ${'(p-1)₄'.padStart(14)} ${'residual'.padStart(14)}`);
for (const d of data) {
    console.log(`  ${String(d.p).padStart(5)} ${String(d.a).padStart(3)} ${String(d.b).padStart(3)} ${String(d.F).padStart(8)} ${String(d.full).padStart(14)} ${String(d.lead).padStart(14)} ${String(d.residual).padStart(14)}`);
}

// ═══════════════════════════════════════════════════════════
// Degree ≤ 6 even-parity monomials (16 terms)
// Train on first 16, validate on P_157 and P_173
// ═══════════════════════════════════════════════════════════

const names6 = ['1', 'a²', 'ab', 'b²', 'a⁴', 'a³b', 'a²b²', 'ab³', 'b⁴',
                'a⁶', 'a⁵b', 'a⁴b²', 'a³b³', 'a²b⁴', 'ab⁵', 'b⁶'];

function basis6(d) {
    const a = d.a, b = d.b;
    return [
        1, a**2, a*b, b**2,
        a**4, a**3*b, a**2*b**2, a*b**3, b**4,
        a**6, a**5*b, a**4*b**2, a**3*b**3, a**2*b**4, a*b**5, b**6
    ];
}

console.log(`\n  ═══ TEST 1: Fit RESIDUAL (degree ≤ 6, 16 terms, train=16, test=2) ═══\n`);

const train16 = data.slice(0, 16);
const test2 = data.slice(16);

const A16 = train16.map(d => basis6(d));
const b16 = train16.map(d => d.residual);

const sol16 = solveExact(A16, b16);
if (sol16) {
    // Validate on P_157 and P_173
    for (const d of test2) {
        const pred = predictR(sol16, basis6(d));
        const predVal = Number(pred[0]) / Number(pred[1]);
        console.log(`  P_${d.p}: R_pred = ${predVal.toFixed(1)}, R_real = ${d.residual} ${Math.abs(predVal - d.residual) < 0.5 ? '✅' : `❌ (Δ=${(predVal-d.residual).toFixed(1)})`}`);
    }
}

// ═══════════════════════════════════════════════════════════
// Maybe degree 6 isn't enough for residual either.
// Try FULL directly with degree ≤ 8
// ═══════════════════════════════════════════════════════════

console.log(`\n  ═══ TEST 2: Fit FULL directly (degree ≤ 8) ═══\n`);

// Degree ≤ 8 even-parity: 1+3+5+7+9 = 25 terms
// Too many for 18 points!

// Alternative: degree ≤ 8 BUT with known leading term
// full = (p-1)₄ + lower-order terms
// (p-1)₄ in (a,b): p = a²+b², so
// (p-1)(p-2)(p-3)(p-4) = polynomial in a² and b²
// = (a²+b²-1)(a²+b²-2)(a²+b²-3)(a²+b²-4)
// This is degree 8 in (a,b) with KNOWN coefficients.
// The degree-8 space has 25 terms, and the leading term uses 5 of them
// (coefficients of a⁸, a⁶b², a⁴b⁴, a²b⁶, b⁸ from (a²+b²)⁴).
// So the RESIDUAL = full - leading = at most degree 7... but we want even parity.
// Degree 6 even: 16 terms. With 18 data points: 2 DOF. ← Test 1 above.

// Try fitting residual with degree ≤ 4 (if leading order is truly degree 8, 
// corrections might be lower degree).
console.log(`  ═══ TEST 3: Fit RESIDUAL (degree ≤ 4, 9 terms, test=9) ═══\n`);

function basis4(d) {
    const a = d.a, b = d.b;
    return [1, a**2, a*b, b**2, a**4, a**3*b, a**2*b**2, a*b**3, b**4];
}
const names4 = ['1', 'a²', 'ab', 'b²', 'a⁴', 'a³b', 'a²b²', 'ab³', 'b⁴'];

const A9 = data.slice(0, 9).map(d => basis4(d));
const b9 = data.slice(0, 9).map(d => d.residual);
const sol9 = solveExact(A9, b9);

if (sol9) {
    let maxTestErr = 0;
    for (let i = 0; i < data.length; i++) {
        const d = data[i];
        const pred = predictR(sol9, basis4(d));
        const predVal = Number(pred[0]) / Number(pred[1]);
        const err = Math.abs(predVal - d.residual);
        if (i >= 9) maxTestErr = Math.max(maxTestErr, err);
        const tag = i < 9 ? 'TRAIN' : 'TEST ';
        console.log(`    P_${String(d.p).padStart(3)}: R_pred=${predVal.toFixed(0).padStart(12)}, R_real=${String(d.residual).padStart(12)} ${err<0.5?'✅':'❌'} [${tag}]`);
    }
    console.log(`  maxTestErr = ${maxTestErr.toFixed(1)}`);
}

// ═══════════════════════════════════════════════════════════
// TEST 4: Degree ≤ 4 for residual with additional monomials 
// (selected degree 6)
// ═══════════════════════════════════════════════════════════

console.log(`\n  ═══ TEST 4: Degree ≤ 4 + selected degree 6 terms ═══\n`);
const deg6add = [
    { name: 'a⁶', fn: d => d.a**6 },
    { name: 'a⁵b', fn: d => d.a**5*d.b },
    { name: 'a⁴b²', fn: d => d.a**4*d.b**2 },
    { name: 'a³b³', fn: d => d.a**3*d.b**3 },
    { name: 'a²b⁴', fn: d => d.a**2*d.b**4 },
    { name: 'ab⁵', fn: d => d.a*d.b**5 },
    { name: 'b⁶', fn: d => d.b**6 },
];

for (const extra of deg6add) {
    const fn = d => [...basis4(d), extra.fn(d)];
    const A10 = data.slice(0, 10).map(d => fn(d));
    const b10 = data.slice(0, 10).map(d => d.residual);
    const sol10 = solveExact(A10, b10);
    if (!sol10) { console.log(`  + ${extra.name}: SINGULAR`); continue; }
    
    let maxTestErr = 0;
    for (let i = 10; i < data.length; i++) {
        const pred = predictR(sol10, fn(data[i]));
        const predVal = Number(pred[0]) / Number(pred[1]);
        maxTestErr = Math.max(maxTestErr, Math.abs(predVal - data[i].residual));
    }
    console.log(`  + ${extra.name}: maxTestErr = ${maxTestErr.toFixed(1)}`);
}

// Two degree-6 extras (11 vars, 7 DOF)
console.log(`\n  Two degree-6 extras:`);
for (let i = 0; i < deg6add.length; i++) {
    for (let j = i+1; j < deg6add.length; j++) {
        const fn = d => [...basis4(d), deg6add[i].fn(d), deg6add[j].fn(d)];
        const A11 = data.slice(0, 11).map(d => fn(d));
        const b11 = data.slice(0, 11).map(d => d.residual);
        const sol11 = solveExact(A11, b11);
        if (!sol11) continue;
        
        let maxTestErr = 0;
        for (let k = 11; k < data.length; k++) {
            const pred = predictR(sol11, fn(data[k]));
            const predVal = Number(pred[0]) / Number(pred[1]);
            maxTestErr = Math.max(maxTestErr, Math.abs(predVal - data[k].residual));
        }
        if (maxTestErr < 1) {
            console.log(`  ✅ + ${deg6add[i].name}, ${deg6add[j].name}: maxTestErr = ${maxTestErr.toFixed(4)}`);
            
            // Print formula
            let lcd = 1n;
            for (const s of sol11) lcd = lcd * s[1] / gcd(lcd, s[1]);
            console.log(`    LCD = ${lcd}`);
            const names = [...names4, deg6add[i].name, deg6add[j].name];
            for (let k = 0; k < names.length; k++) {
                const n = sol11[k][0] * (lcd / sol11[k][1]);
                if (sol11[k][0] !== 0n)
                    console.log(`      ${names[k].padEnd(5)}: ${sol11[k][0]}/${sol11[k][1]} → ×LCD = ${n}`);
            }
            
            // Verify all
            for (const d of data) {
                const pred = predictR(sol11, fn(d));
                const predVal = Number(pred[0]) / Number(pred[1]);
                const full_pred = predVal + d.lead;
                const F_pred = full_pred / ((d.p-1) * 1024);
                console.log(`      P_${String(d.p).padStart(3)}: F=${F_pred.toFixed(1)}, real=${d.F} ${Math.abs(F_pred-d.F)<0.5?'✅':'❌'}`);
            }
        }
    }
}
