#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: FULL é polinomial em (p, u) — NÃO em (a, b)!
//
// ARGUMENTO DE SIMETRIA:
//   full(a,b) = full(-a,b) = full(a,-b) → só a², b² aparecem
//   Polinomial em (a², b²) ≡ polinomial em (p, u)
//
// full = (p-1)₄ + R(p, u)
//
// R tem grau ≤ 3 em (p, u): 10 termos
// 18 data points → 8 DOF para validação!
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
function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }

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

function predictVal(sol, row) {
    let v = [0n, 1n];
    for (let i = 0; i < sol.length; i++) v = radd(v, rmul(sol[i], R(row[i])));
    return Number(v[0]) / Number(v[1]);
}

function falling4(p) { return (p-1)*(p-2)*(p-3)*(p-4); }

// 18 data points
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

// Basis: polynomial in (p, u) of degree ≤ 3
// {1, p, u, p², pu, u², p³, p²u, pu², u³} = 10 terms
const names = ['1', 'p', 'u', 'p²', 'pu', 'u²', 'p³', 'p²u', 'pu²', 'u³'];
function basis(d) {
    const p = d.p, u = d.u;
    return [1, p, u, p**2, p*u, u**2, p**3, p**2*u, p*u**2, u**3];
}

console.log(`  ═══════════════════════════════════════════════════════════════`);
console.log(`  FULL = (p-1)₄ + R(p,u), R = degree ≤ 3 polynomial`);
console.log(`  10 termos, 18 pontos → 8 DOF`);
console.log(`  ═══════════════════════════════════════════════════════════════\n`);

// Train on first 10, validate on remaining 8
const nTrain = 10;
const A = data.slice(0, nTrain).map(d => basis(d));
const b = data.slice(0, nTrain).map(d => d.resid);

const sol = solveExact(A, b);

if (sol) {
    // Print coefficients
    let lcd = 1n;
    for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
    
    console.log(`  LCD = ${lcd}\n`);
    const intCoeffs = sol.map(s => Number(s[0] * (lcd / s[1])));
    let g = Math.abs(intCoeffs[0]);
    for (const c of intCoeffs) g = gcd_num(g, Math.abs(c));
    const sim = intCoeffs.map(c => c/g);
    const D = Number(lcd) / g;
    
    console.log(`  ${D}·R = ${sim.map((c,i) => `${c>=0&&i>0?'+':''}${c}·${names[i]}`).join(' ')}\n`);
    
    for (let i = 0; i < 10; i++) {
        console.log(`    ${names[i].padEnd(4)}: ${sol[i][0]}/${sol[i][1]}`);
    }
    
    // Verify ALL 18 points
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
    
    console.log(`\n  maxTrainErr = ${maxTrainErr.toFixed(4)}`);
    console.log(`  maxTestErr  = ${maxTestErr.toFixed(4)}`);
    
    if (maxTestErr < 0.5) {
        console.log(`\n  ═══════════════════════════════════════════════════════`);
        console.log(`  ✅ FÓRMULA VALIDADA com 8 pontos de teste!`);
        console.log(`  ═══════════════════════════════════════════════════════`);
        
        // Final formula
        console.log(`\n  FÓRMULA DEFINITIVA:`);
        console.log(`  full = (p-1)(p-2)(p-3)(p-4) + R(p, u)`);
        console.log(`  ${D}·R = ${sim.map((c,i) => `${c>=0&&i>0?'+':''}${c}·${names[i]}`).join(' ')}`);
        console.log(`  c₅ = p × full / 122880`);
        console.log(`  Onde u = a²-b², p = a²+b²`);
        console.log(`\n  COMPLEXIDADE: O(√p)`);
        
        // Can we simplify? Factor (p-1) out?
        console.log(`\n  Verificação de divisibilidade:`);
        for (const d of data) {
            const R_val = predictVal(sol, basis(d));
            const full_val = d.lead + R_val;
            const div_p = full_val / d.p;
            const div_120 = full_val / 120;
            const div_1024 = full_val / 1024;
            console.log(`    P_${String(d.p).padStart(3)}: full=${full_val}, /p=${div_p}, /120=${div_120}, /1024=${div_1024}`);
        }
    }
}

// Also try degree ≤ 2 for the residual (6 terms, 12 DOF)
console.log(`\n\n  ═══ BONUS: Degree ≤ 2 residual (6 terms, 12 DOF) ═══\n`);
function basis2(d) {
    const p = d.p, u = d.u;
    return [1, p, u, p**2, p*u, u**2];
}
const names2 = ['1', 'p', 'u', 'p²', 'pu', 'u²'];

const A2 = data.slice(0, 6).map(d => basis2(d));
const b2 = data.slice(0, 6).map(d => d.resid);
const sol2 = solveExact(A2, b2);
if (sol2) {
    let maxErr2 = 0;
    for (let i = 6; i < data.length; i++) {
        const pred = predictVal(sol2, basis2(data[i]));
        maxErr2 = Math.max(maxErr2, Math.abs(pred - data[i].resid));
    }
    console.log(`  Degree ≤ 2: maxTestErr = ${maxErr2.toFixed(1)}`);
}
