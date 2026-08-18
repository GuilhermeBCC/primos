#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: POLINÔMIO EM (a, b) — abordagem fundamental
//
// F = polynomial in a and b with even total degree
//
// Degree ≤ 4: {1, a², ab, b², a⁴, a³b, a²b², ab³, b⁴}
//   = 9 monomials, 16 data points → 7 DOF!
//
// Degree ≤ 6: 9 + {a⁶, a⁵b, a⁴b², a³b³, a²b⁴, ab⁵, b⁶}
//   = 16 monomials = exact fit (0 DOF)
//
// Strategy: try degree ≤ 4 first. If fails, add degree 6
// terms one at a time until validation passes.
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
        if (piv === -1) return null;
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

function predict(sol, row) {
    let v = [0n, 1n];
    for (let i = 0; i < sol.length; i++) v = radd(v, rmul(sol[i], R(row[i])));
    return Number(v[0]) / Number(v[1]);
}

// 16 data points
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
];

// ═══════════════════════════════════════════════════════════
// TEST 1: Degree ≤ 4, even total degree
// Monomials: 1, a², ab, b², a⁴, a³b, a²b², ab³, b⁴
// ═══════════════════════════════════════════════════════════

const deg4 = {
    names: ['1', 'a²', 'ab', 'b²', 'a⁴', 'a³b', 'a²b²', 'ab³', 'b⁴'],
    fn: d => [1, d.a**2, d.a*d.b, d.b**2, d.a**4, d.a**3*d.b, d.a**2*d.b**2, d.a*d.b**3, d.b**4]
};

console.log(`  ═══ TEST 1: Degree ≤ 4 (9 monomials, 7 DOF) ═══\n`);

const trainN = 9;
const A9 = data.slice(0, trainN).map(d => deg4.fn(d));
const b9 = data.slice(0, trainN).map(d => d.F);

const sol9 = solveExact(A9, b9);
if (sol9) {
    let maxTestErr = 0;
    console.log(`  Verificação:`);
    for (let i = 0; i < data.length; i++) {
        const d = data[i];
        const pred = predict(sol9, deg4.fn(d));
        const err = Math.abs(pred - d.F);
        if (i >= trainN) maxTestErr = Math.max(maxTestErr, err);
        const tag = i < trainN ? 'TRAIN' : 'TEST ';
        console.log(`    P_${String(d.p).padStart(3)} (a=${d.a},b=${d.b.toString().padStart(2)}): F=${pred.toFixed(1).padStart(8)}, real=${String(d.F).padStart(6)} ${err<0.5?'✅':'❌'} [${tag}]`);
    }
    console.log(`\n  maxTestErr = ${maxTestErr.toFixed(2)}`);
    
    if (maxTestErr < 0.5) {
        console.log(`\n  ✅ DEGREE ≤ 4 FUNCIONA!`);
        let lcd = 1n;
        for (const s of sol9) lcd = lcd * s[1] / gcd(lcd, s[1]);
        console.log(`  LCD = ${lcd}`);
        for (let i = 0; i < 9; i++) {
            const n = sol9[i][0] * (lcd / sol9[i][1]);
            console.log(`    ${deg4.names[i].padEnd(4)}: ${sol9[i][0]}/${sol9[i][1]} → ×LCD = ${n}`);
        }
    }
}

// ═══════════════════════════════════════════════════════════
// TEST 2: Add degree 6 terms one at a time
// ═══════════════════════════════════════════════════════════

const deg6extras = [
    { name: 'a⁶', fn: d => d.a**6 },
    { name: 'a⁵b', fn: d => d.a**5*d.b },
    { name: 'a⁴b²', fn: d => d.a**4*d.b**2 },
    { name: 'a³b³', fn: d => d.a**3*d.b**3 },
    { name: 'a²b⁴', fn: d => d.a**2*d.b**4 },
    { name: 'ab⁵', fn: d => d.a*d.b**5 },
    { name: 'b⁶', fn: d => d.b**6 },
];

console.log(`\n  ═══ TEST 2: Degree ≤ 4 + single degree 6 term (10 monomials, 6 DOF) ═══\n`);

for (const extra of deg6extras) {
    const names = [...deg4.names, extra.name];
    const fn = d => [...deg4.fn(d), extra.fn(d)];
    
    const A10 = data.slice(0, 10).map(d => fn(d));
    const b10 = data.slice(0, 10).map(d => d.F);
    const sol10 = solveExact(A10, b10);
    if (!sol10) { console.log(`  ${extra.name}: singular`); continue; }
    
    let maxTestErr = 0;
    for (let i = 10; i < data.length; i++) {
        const pred = predict(sol10, fn(data[i]));
        maxTestErr = Math.max(maxTestErr, Math.abs(pred - data[i].F));
    }
    
    console.log(`  + ${extra.name}: maxTestErr = ${maxTestErr.toFixed(2)} ${maxTestErr < 0.5 ? '✅' : ''}`);
    
    if (maxTestErr < 0.5) {
        console.log(`    ✅ FOUND!`);
        for (let i = 0; i < data.length; i++) {
            const d = data[i];
            const pred = predict(sol10, fn(d));
            const tag = i < 10 ? 'TRAIN' : 'TEST ';
            console.log(`      P_${String(d.p).padStart(3)}: F=${pred.toFixed(1)}, real=${d.F} ${Math.abs(pred-d.F)<0.5?'✅':'❌'} [${tag}]`);
        }
    }
}

// ═══════════════════════════════════════════════════════════
// TEST 3: Add TWO degree 6 terms
// ═══════════════════════════════════════════════════════════

console.log(`\n  ═══ TEST 3: Degree ≤ 4 + two degree 6 terms (11 monomials, 5 DOF) ═══\n`);

for (let i = 0; i < deg6extras.length; i++) {
    for (let j = i+1; j < deg6extras.length; j++) {
        const names = [...deg4.names, deg6extras[i].name, deg6extras[j].name];
        const fn = d => [...deg4.fn(d), deg6extras[i].fn(d), deg6extras[j].fn(d)];
        
        const A11 = data.slice(0, 11).map(d => fn(d));
        const b11 = data.slice(0, 11).map(d => d.F);
        const sol11 = solveExact(A11, b11);
        if (!sol11) continue;
        
        let maxTestErr = 0;
        for (let k = 11; k < data.length; k++) {
            const pred = predict(sol11, fn(data[k]));
            maxTestErr = Math.max(maxTestErr, Math.abs(pred - data[k].F));
        }
        
        if (maxTestErr < 0.5) {
            console.log(`  ✅ + ${deg6extras[i].name}, ${deg6extras[j].name}: maxTestErr = ${maxTestErr.toFixed(4)}`);
            
            let lcd = 1n;
            for (const s of sol11) lcd = lcd * s[1] / gcd(lcd, s[1]);
            console.log(`    LCD = ${lcd}`);
            for (let k = 0; k < names.length; k++) {
                const n = sol11[k][0] * (lcd / sol11[k][1]);
                console.log(`      ${names[k].padEnd(5)}: ${sol11[k][0]}/${sol11[k][1]} → ×LCD = ${n}`);
            }
            
            for (let k = 0; k < data.length; k++) {
                const d = data[k];
                const pred = predict(sol11, fn(d));
                const tag = k < 11 ? 'TRAIN' : 'TEST ';
                console.log(`      P_${String(d.p).padStart(3)}: pred=${pred.toFixed(1)}, real=${d.F} ${Math.abs(pred-d.F)<0.5?'✅':'❌'} [${tag}]`);
            }
        } else if (maxTestErr < 20) {
            console.log(`  ⚠️ + ${deg6extras[i].name}, ${deg6extras[j].name}: maxTestErr = ${maxTestErr.toFixed(2)}`);
        }
    }
}
