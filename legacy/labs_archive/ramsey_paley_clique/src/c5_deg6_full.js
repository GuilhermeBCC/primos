#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: FIT COMPLETO degree 6 em (a,b) — 16 × 16
//
// Monomials: 1, a², ab, b², a⁴, a³b, a²b², ab³, b⁴,
//            a⁶, a⁵b, a⁴b², a³b³, a²b⁴, ab⁵, b⁶
//
// 16 unknowns, 16 data points → exact fit, 0 DOF
// Check if coefficients reveal structure.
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
        if (piv === -1) { console.log(`Singular at col ${col}`); return null; }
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
    return v;
}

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

const names = ['1', 'a²', 'ab', 'b²', 'a⁴', 'a³b', 'a²b²', 'ab³', 'b⁴',
               'a⁶', 'a⁵b', 'a⁴b²', 'a³b³', 'a²b⁴', 'ab⁵', 'b⁶'];

function basis(d) {
    const a = d.a, b = d.b;
    return [
        1, a**2, a*b, b**2,
        a**4, a**3*b, a**2*b**2, a*b**3, b**4,
        a**6, a**5*b, a**4*b**2, a**3*b**3, a**2*b**4, a*b**5, b**6
    ];
}

const A = data.map(d => basis(d));
const bvec = data.map(d => d.F);

console.log(`  ═══ FIT COMPLETO: degree 6 em (a,b) — 16×16 ═══\n`);

const sol = solveExact(A, bvec);
if (!sol) { console.log('SINGULAR!'); process.exit(1); }

// Find LCD
let lcd = 1n;
for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);

console.log(`  LCD = ${lcd}\n`);
console.log(`  Coeficientes (${lcd} × F = ...):\n`);

let nonZero = 0;
for (let i = 0; i < 16; i++) {
    const [n, d] = sol[i];
    const intCoeff = n * (lcd / d);
    const isZero = n === 0n;
    if (!isZero) nonZero++;
    console.log(`    ${names[i].padEnd(5)}: ${n}/${d}${isZero ? '  ← ZERO' : `  → ×LCD = ${intCoeff}`}`);
}

console.log(`\n  Non-zero terms: ${nonZero} / 16`);

// Verify
console.log(`\n  Verificação:`);
for (const d of data) {
    const pred = predict(sol, basis(d));
    const predF = Number(pred[0]) / Number(pred[1]);
    const c5 = d.p * (d.p-1) * predF / 120;
    console.log(`    P_${String(d.p).padStart(3)}: F_pred = ${predF.toFixed(1)}, F_real = ${d.F}, c₅ = ${c5.toFixed(0)} ${Math.abs(predF-d.F)<0.5 ? '✅' : '❌'}`);
}

// ═══════════════════════════════════════════════════════════
// If some coefficients are zero, we can drop them for a 
// reduced model with DOF > 0
// ═══════════════════════════════════════════════════════════

if (nonZero < 16) {
    console.log(`\n  ═══ MODELO REDUZIDO (${nonZero} termos) ═══`);
    console.log(`  Podemos remover ${16 - nonZero} termos, dando ${16 - nonZero} DOF.`);
    
    // Test reduced model
    const reducedNames = [];
    const reducedFn = d => {
        const full = basis(d);
        return full.filter((_, i) => sol[i][0] !== 0n);
    };
    
    for (let i = 0; i < 16; i++) {
        if (sol[i][0] !== 0n) reducedNames.push(names[i]);
    }
    
    console.log(`  Termos: ${reducedNames.join(', ')}`);
}

// Also: express in terms of p and u where possible
console.log(`\n  ═══ FÓRMULA em termos de p, u, a, b ═══`);
// Group by powers: a² = (p+u)/2, b² = (p-u)/2
// a²b² = (p²-u²)/4
// Even-power terms: polynomial in p, u
// Odd-power terms (ab, a³b, ab³, a⁵b, a³b³, ab⁵): involve ab = √((p²-u²)/4)
console.log(`  Termos pares em a e b → polinomial em p, u`);
console.log(`  Termos com ab → multiplicados por ab = √((p²-u²)/4)`);

// Separate into even and odd parts
console.log(`\n  Parte PAR (polinomial em p, u):`);
const evenIdx = [0, 1, 3, 4, 6, 8, 9, 11, 13, 15]; // 1, a², b², a⁴, a²b², b⁴, a⁶, a⁴b², a²b⁴, b⁶
console.log(`  Parte ÍMPAR (× ab):`);
const oddIdx = [2, 5, 7, 10, 12, 14]; // ab, a³b, ab³, a⁵b, a³b³, ab⁵

let evenPart = '', oddPart = '';
for (const i of evenIdx) {
    if (sol[i][0] !== 0n) evenPart += `  + (${sol[i][0]}/${sol[i][1]})${names[i]}`;
}
for (const i of oddIdx) {
    if (sol[i][0] !== 0n) oddPart += `  + (${sol[i][0]}/${sol[i][1]})${names[i]}`;
}
console.log(`  Even: ${evenPart || '(all zero)'}`);
console.log(`  Odd:  ${oddPart || '(all zero)'}`);
