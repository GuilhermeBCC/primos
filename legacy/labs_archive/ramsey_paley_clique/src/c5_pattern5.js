#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Identify Pattern #5 (15 subsets) — the LAST unknown
//
// Known patterns:
// #0: 180 subsets → p - 7
// #1: 150 subsets → 2(p - 4)
// #2:  90 subsets → -2u - 4          [u = a²-b²]
// #3:  45 subsets → -(p-3)(p-4)
// #4:  15 subsets → 3(p - 3)
// #5:  15 subsets → ???               ← FIND THIS
// #6:  10 subsets → -6
// #7:   6 subsets → 2(p-4)u
// #8:   1 subset  → (p-2)(p-3)(p-4)
// ═══════════════════════════════════════════════════════════

// Pattern #5 values for primes [29, 41, 53, 61, 73, 89, 97, 101, 109, 113]:
const data = [
    { p: 29,  a: 5,  b: 2,  T: -202 },
    { p: 41,  a: 5,  b: 4,  T: 194 },
    { p: 53,  a: 7,  b: 2,  T: 238 },
    { p: 61,  a: 5,  b: 6,  T: -554 },
    { p: 73,  a: 3,  b: 8,  T: -158 },
    { p: 89,  a: 5,  b: 8,  T: -718 },
    { p: 97,  a: 9,  b: 4,  T: 474 },
    { p: 101, a: 1,  b: 10, T: -1570 },
    { p: 109, a: 3,  b: 10, T: 1990 },
    { p: 113, a: 7,  b: 8,  T: -3270 },
];

for (const d of data) d.u = d.a*d.a - d.b*d.b;

function Rat(n) { return [BigInt(n), 1n]; }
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
    const M = rows.map((row, i) => [...row.map(v => Rat(v)), Rat(rhs[i])]);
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

// Try different basis sets
const bases = [
    // Degree 3 in (a, b): 10 monomials — EXACTLY fits 10 data points
    {
        name: 'Degree 3 in (a,b)',
        monomials: ['1', 'a', 'b', 'a²', 'ab', 'b²', 'a³', 'a²b', 'ab²', 'b³'],
        fn: d => [1, d.a, d.b, d.a**2, d.a*d.b, d.b**2, d.a**3, d.a**2*d.b, d.a*d.b**2, d.b**3]
    },
    // Degree 2 in (p, a, b): 10 monomials
    {
        name: 'Degree 2 in (p,a,b)',
        monomials: ['1', 'p', 'a', 'b', 'p²', 'pa', 'pb', 'a²', 'ab', 'b²'],
        fn: d => [1, d.p, d.a, d.b, d.p**2, d.p*d.a, d.p*d.b, d.a**2, d.a*d.b, d.b**2]
    },
    // Mixed: (p, u, ab): 
    {
        name: 'Degree 2 in (p, u, ab)',
        monomials: ['1', 'p', 'u', 'ab', 'p²', 'pu', 'p·ab', 'u²', 'u·ab', '(ab)²'],
        fn: d => [1, d.p, d.u, d.a*d.b, d.p**2, d.p*d.u, d.p*d.a*d.b, d.u**2, d.u*d.a*d.b, d.a**2*d.b**2]
    },
];

for (const basis of bases) {
    console.log(`  ═══ ${basis.name} ═══`);
    const rows = data.map(d => basis.fn(d));
    const rhs = data.map(d => d.T);
    
    const sol = solveExact(rows, rhs);
    if (!sol) { console.log('    SINGULAR\n'); continue; }
    
    // Display non-zero coefficients
    let lcd = 1n;
    for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
    
    const nonZero = sol.filter(s => s[0] !== 0n).length;
    console.log(`    LCD = ${lcd}, non-zero = ${nonZero}/${sol.length}`);
    
    for (let i = 0; i < sol.length; i++) {
        const coeff = `${sol[i][0]}/${sol[i][1]}`;
        const scaled = sol[i][0] * (lcd / sol[i][1]);
        console.log(`    ${basis.monomials[i].padEnd(8)}: ${coeff.padEnd(12)} (×LCD = ${scaled})`);
    }
    
    // Verify
    console.log(`    Verification:`);
    for (const d of data) {
        const row = basis.fn(d);
        let pred = [0n, 1n];
        for (let j = 0; j < sol.length; j++) pred = radd(pred, rmul(sol[j], Rat(row[j])));
        const pval = Number(pred[0]) / Number(pred[1]);
        console.log(`      P_${d.p}: pred=${pval.toFixed(0)}, actual=${d.T} ${Math.abs(pval-d.T)<0.5?'✅':'❌'}`);
    }
    console.log();
}

// Also derive the FULL CLOSED FORM for c₃(Γ) and c₅
console.log(`  ═══ Deriving closed form for c₃(Γ) ═══\n`);
console.log(`  3072 × c₃(Γ) = Σ multiplicities × patterns:\n`);
console.log(`    1 × (p-2)(p-3)(p-4)`);
console.log(`  + 180 × (p-7)`);
console.log(`  + 150 × 2(p-4)`);
console.log(`  + 90 × (-2u-4)`);
console.log(`  + 45 × (-(p-3)(p-4))`);
console.log(`  + 15 × 3(p-3)`);
console.log(`  + 10 × (-6)`);
console.log(`  + 6 × 2(p-4)u`);
console.log(`  + 15 × T₅\n`);

// Expand polynomial-in-p part:
// (p-2)(p-3)(p-4) = p³ - 9p² + 26p - 24
// -45(p-3)(p-4) = -45p² + 315p - 540
// 180(p-7) = 180p - 1260
// 300(p-4) = 300p - 1200
// 45(p-3) = 45p - 135
// -60
// Sum: p³ - 54p² + 866p - 3219

// u-dependent: 12(p-4)u + 90(-2u) = 12pu - 48u - 180u = 12pu - 228u
// u-const: 90(-4) = -360 → already in const

// Wait, let me redo this more carefully
// Pattern #2 = -2u - 4, mult 90: contribution = 90(-2u-4) = -180u - 360
// Pattern #7 = 2(p-4)u, mult 6: contribution = 6 × 2(p-4)u = 12(p-4)u = 12pu - 48u

// Pure p terms:
// (p-2)(p-3)(p-4) + 180(p-7) + 300(p-4) - 45(p-3)(p-4) + 45(p-3) - 60 - 360
const pureP = (p) => {
    return (p-2)*(p-3)*(p-4) + 180*(p-7) + 300*(p-4) - 45*(p-3)*(p-4) + 45*(p-3) - 60 - 360;
};

// u terms: -180u + 12pu - 48u = 12pu - 228u = u(12p - 228) = 12u(p-19)
const uTerms = (p, u) => 12 * u * (p - 19);

// Verify
console.log(`  Verification of partial formula:\n`);
for (const d of data) {
    const partial = pureP(d.p) + uTerms(d.p, d.u);
    const c3x3072 = 3072 * (data.indexOf(d) >= 0 ? [0, 5, 20, 20, 40, 100, 180, 144, 220, 275][data.indexOf(d)] : 0);
    const residual = c3x3072 - partial;
    console.log(`    P_${d.p}: pureP=${pureP(d.p)}, uTerms=${uTerms(d.p, d.u)}, residual=${residual}, 15T₅=${15*d.T}, match=${Math.abs(residual - 15*d.T) < 1 ? '✅' : '❌'}`);
}
