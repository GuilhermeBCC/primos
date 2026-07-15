#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Residual has DEGREE 4 in (p,u), not degree 3!
//
// full = (p-1)₄ + R(p,u)
// where R includes ALL u-dependent monomials up to degree 4:
// {u, pu, u², p²u, pu², u³, p³u, p²u², pu³, u⁴}
// = 10 terms (degree ≤ 4 with u ≥ 1)
//
// Plus degree-3 pure-p terms: {1, p, p², p³}
// But (p-1)₄ already has p⁴, p³, p², p, 1 terms.
// So R must include corrections to {1, p, p², p³} too.
//
// Total unknowns for R: 14 terms
//   Pure-p: {1, p, p², p³} = 4
//   u-dependent: {u, pu, u², p²u, pu², u³, p³u, p²u², pu³, u⁴} = 10
//
// 18 data points → 4 DOF for validation
// ═══════════════════════════════════════════════════════════

function Rational(n) { return [BigInt(n), 1n]; }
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
function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }

function solveExact(rows, rhs) {
    const n = rows.length;
    const M = rows.map((row, i) => [...row.map(v => Rational(v)), Rational(rhs[i])]);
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

function predictVal(sol, row) {
    let v = [0n, 1n];
    for (let i = 0; i < sol.length; i++) v = radd(v, rmul(sol[i], Rational(row[i])));
    return Number(v[0]) / Number(v[1]);
}

function falling4(p) { return (p-1)*(p-2)*(p-3)*(p-4); }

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

for (const d of data) {
    d.u = d.a**2 - d.b**2;
    d.full = (d.p - 1) * 1024 * d.F;
    d.lead = falling4(d.p);
    d.resid = d.full - d.lead;
}

// Full degree-4 in (p,u) = 15 terms
// Subtract leading (p-1)₄ which uses {p⁴, p³, p², p, 1}
// Remaining: ALL u-dependent terms + corrections to pure-p terms
// Basis for residual: 14 terms = 
//   pure p corrections: {1, p, p², p³}
//   u-dependent: {u, pu, u², p²u, pu², u³, p³u, p²u², pu³, u⁴}
const names = ['1','p','p²','p³', 'u','pu','u²','p²u','pu²','u³','p³u','p²u²','pu³','u⁴'];
function basis(d) {
    const p = d.p, u = d.u;
    return [
        1, p, p**2, p**3,
        u, p*u, u**2, p**2*u, p*u**2, u**3,
        p**3*u, p**2*u**2, p*u**3, u**4
    ];
}

console.log(`  ═══════════════════════════════════════════════════════════════`);
console.log(`  Residual R(p,u) = degree ≤ 4 em (p,u) com u-dependência`);
console.log(`  14 termos, 18 pontos → 4 DOF`);
console.log(`  ═══════════════════════════════════════════════════════════════\n`);

// Train on first 14 points, validate on last 4
const nTrain = 14;
const A = data.slice(0, nTrain).map(d => basis(d));
const b = data.slice(0, nTrain).map(d => d.resid);

const sol = solveExact(A, b);

if (sol) {
    let lcd = 1n;
    for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
    
    console.log(`  LCD = ${lcd}`);
    for (let i = 0; i < 14; i++) {
        const n = sol[i][0] * (lcd / sol[i][1]);
        const isZero = sol[i][0] === 0n;
        console.log(`    ${names[i].padEnd(5)}: ${sol[i][0]}/${sol[i][1]}${isZero ? '  ← ZERO' : `  → ×LCD = ${n}`}`);
    }
    
    // Count zeros
    const nZero = sol.filter(s => s[0] === 0n).length;
    console.log(`\n  Zero coefficients: ${nZero} / 14`);
    
    // Verify all
    let maxTrainErr = 0, maxTestErr = 0;
    console.log(`\n  Verificação:`);
    for (let i = 0; i < data.length; i++) {
        const d = data[i];
        const R_pred = predictVal(sol, basis(d));
        const full_pred = d.lead + R_pred;
        const F_pred = full_pred / ((d.p - 1) * 1024);
        const err = Math.abs(F_pred - d.F);
        
        if (i < nTrain) maxTrainErr = Math.max(maxTrainErr, err);
        else maxTestErr = Math.max(maxTestErr, err);
        
        const tag = i < nTrain ? 'TRAIN' : 'TEST ';
        console.log(`    P_${String(d.p).padStart(3)} (u=${String(d.u).padStart(4)}): F_pred=${F_pred.toFixed(2).padStart(10)}, F_real=${String(d.F).padStart(6)} ${err<0.5?'✅':'❌'} [${tag}]`);
    }
    
    console.log(`\n  maxTrainErr = ${maxTrainErr.toFixed(6)}`);
    console.log(`  maxTestErr  = ${maxTestErr.toFixed(6)}`);
    
    if (maxTestErr < 0.5) {
        console.log(`\n  ${'═'.repeat(60)}`);
        console.log(`  ✅ FÓRMULA VALIDADA COM 4 PONTOS DE TESTE!`);
        console.log(`  ${'═'.repeat(60)}`);
        
        // Convert to final formula for c₅
        // full = (p-1)₄ + R(p,u)
        // (p-1)₄ = p⁴ - 10p³ + 35p² - 50p + 24
        // c₅ = p × full / 122880
        console.log(`\n  FÓRMULA:`);
        console.log(`  full(p,u) = p⁴ - 10p³ + 35p² - 50p + 24 + R(p,u)`);
        console.log(`  c₅(P_p) = p × full(p,u) / 122880`);
        
        // Express R in simplified form
        const intCoeffs = sol.map(s => Number(s[0] * (lcd / s[1])));
        let g = 0;
        for (const c of intCoeffs) g = gcd_num(g, Math.abs(c));
        if (g === 0) g = 1;
        const sim = intCoeffs.map(c => c/g);
        const D = Number(lcd) / g;
        
        console.log(`  ${D}·R(p,u) = `);
        for (let i = 0; i < 14; i++) {
            if (sim[i] !== 0) {
                console.log(`    ${sim[i] >= 0 ? '+' : ''}${sim[i]} × ${names[i]}`);
            }
        }
    }
}
