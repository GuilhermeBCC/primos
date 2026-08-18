#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Split by p mod 3 + Eisenstein decomposition
//
// Key insight: J(χ,χ) = -1 for Legendre symbol (trivial!)
// The parameters (a,b) come from the 4th-power character.
// Triangle sums involve CUBIC structure → Eisenstein (c,d)
// where p = c² + 3d² (exists iff p ≡ 1 mod 3).
//
// For p ≡ 2 mod 3: try polynomial in (p, a) directly
//   (treating p as independent variable)
//
// For p ≡ 1 mod 3: polynomial in (p, a, c)
// ═══════════════════════════════════════════════════════════

const allData = require('./c5_data_1000.json');

// Eisenstein decomposition: p = c² + 3d²
function eisenstein(p) {
    if (p % 3 === 2) return null;
    for (let d = 1; 3*d*d < p; d++)
        for (let c = 1; c*c + 3*d*d <= p; c++)
            if (c*c + 3*d*d === p) return [c, d];
    return null;
}

for (const d of allData) {
    const ei = eisenstein(d.p);
    d.c_eis = ei ? ei[0] : 0;
    d.d_eis = ei ? ei[1] : 0;
    d.mod3 = d.p % 3;
}

function Rat(n) { return [BigInt(Math.round(n)), 1n]; }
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

function lsqFit(data, basisFn, targetFn, basisNames) {
    const rows = data.map(d => basisFn(d));
    const vals = data.map(d => targetFn(d));
    const M = rows[0].length;
    const N = data.length;
    
    const ATA = Array.from({length: M}, () => new Array(M).fill(0));
    const ATb = new Array(M).fill(0);
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < M; j++) {
            ATb[j] += rows[i][j] * vals[i];
            for (let k = 0; k < M; k++) ATA[j][k] += rows[i][j] * rows[i][k];
        }
    }
    
    const sol = solveExact(ATA, ATb);
    if (!sol) return { maxErr: Infinity, singular: true };
    
    let maxErr = 0, fails = 0;
    for (let i = 0; i < N; i++) {
        let pred = 0;
        for (let j = 0; j < M; j++) pred += Number(sol[j][0]) / Number(sol[j][1]) * rows[i][j];
        const err = Math.abs(pred - vals[i]);
        maxErr = Math.max(maxErr, err);
        if (err >= 0.5) fails++;
    }
    
    return { maxErr, fails, sol, M, N };
}

// ═══════════════════════════════════════════════════════
// TEST: Use (p, a) as independent variables
// This avoids the a²+b²=p constraint issue!
// p and a ARE independent (different p can share same a)
// ═══════════════════════════════════════════════════════

console.log(`  ${allData.length} primes total\n`);

// (p, a) basis: monomials p^i × a^j
function paBasis(maxDeg) {
    const names = [];
    const fns = [];
    for (let i = 0; i <= maxDeg; i++) {
        for (let j = 0; j <= maxDeg - i; j++) {
            names.push(`p^${i}a^${j}`);
            fns.push(d => d.p ** i * d.a ** j);
        }
    }
    return { names, basisFn: d => fns.map(f => f(d)) };
}

console.log(`  ═══ FIT c₃(Γ) as polynomial in (p, a) ═══\n`);

for (const maxDeg of [3, 4, 5, 6]) {
    const { names, basisFn } = paBasis(maxDeg);
    const r = lsqFit(allData, basisFn, d => d.c3, names);
    const status = r.singular ? 'SINGULAR' : `maxErr=${r.maxErr.toFixed(2)} ${r.maxErr<0.5?'✅':r.fails+'f'}`;
    console.log(`  Degree ${maxDeg}: ${r.M}t → ${status}`);
    
    if (r.maxErr < 0.5 && r.sol) {
        let lcd = 1n;
        for (const s of r.sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
        console.log(`  LCD = ${lcd}`);
        for (let i = 0; i < r.M; i++) {
            if (r.sol[i][0] !== 0n) {
                console.log(`    ${names[i]}: ${r.sol[i][0]}/${r.sol[i][1]}`);
            }
        }
    }
}

// ═══════════════════════════════════════════════════════
// TEST: (p, a) split by p mod 3
// ═══════════════════════════════════════════════════════

console.log(`\n  ═══ SPLIT by p mod 3, polynomial in (p, a) ═══\n`);

const mod3_1 = allData.filter(d => d.mod3 === 1);
const mod3_2 = allData.filter(d => d.mod3 === 2);

for (const [label, subset] of [['p≡1(3)', mod3_1], ['p≡2(3)', mod3_2]]) {
    console.log(`  ${label}: ${subset.length} primes`);
    for (const maxDeg of [3, 4, 5, 6]) {
        const { names, basisFn } = paBasis(maxDeg);
        const r = lsqFit(subset, basisFn, d => d.c3, names);
        const status = r.singular ? 'SINGULAR' : `maxErr=${r.maxErr.toFixed(2)} ${r.maxErr<0.5?'✅':r.fails+'f'}`;
        console.log(`    Deg ${maxDeg}: ${r.M}t → ${status}`);
    }
    console.log();
}

// ═══════════════════════════════════════════════════════
// For p ≡ 1 mod 3: add Eisenstein (c, d)
// Basis: p^i × a^j × c^k × d^l
// ═══════════════════════════════════════════════════════

console.log(`  ═══ p ≡ 1 mod 3: polynomial in (p, a, c, d) ═══\n`);

function pacBasis(maxDeg) {
    const names = [];
    const fns = [];
    for (let i = 0; i <= maxDeg; i++)
        for (let j = 0; j <= maxDeg - i; j++)
            for (let k = 0; k <= maxDeg - i - j; k++) {
                names.push(`p${i}a${j}c${k}`);
                fns.push(d => d.p ** i * d.a ** j * d.c_eis ** k);
            }
    return { names, basisFn: d => fns.map(f => f(d)) };
}

for (const maxDeg of [2, 3, 4]) {
    const { names, basisFn } = pacBasis(maxDeg);
    const r = lsqFit(mod3_1, basisFn, d => d.c3, names);
    const status = r.singular ? 'SINGULAR' : `maxErr=${r.maxErr.toFixed(2)} ${r.maxErr<0.5?'✅':r.fails+'f'}`;
    console.log(`  Deg ${maxDeg}: ${r.M}t → ${status}`);
}

// Add d_eis to the mix
console.log(`\n  ═══ p ≡ 1 mod 3: polynomial in (p, a, c, d_eis) ═══\n`);

function pacdBasis(maxDeg) {
    const names = [];
    const fns = [];
    for (let i = 0; i <= maxDeg; i++)
        for (let j = 0; j <= maxDeg - i; j++)
            for (let k = 0; k <= maxDeg - i - j; k++)
                for (let l = 0; l <= maxDeg - i - j - k; l++) {
                    names.push(`p${i}a${j}c${k}d${l}`);
                    fns.push(d => d.p ** i * d.a ** j * d.c_eis ** k * d.d_eis ** l);
                }
    return { names, basisFn: d => fns.map(f => f(d)) };
}

for (const maxDeg of [2, 3]) {
    const { names, basisFn } = pacdBasis(maxDeg);
    const r = lsqFit(mod3_1, basisFn, d => d.c3, names);
    const status = r.singular ? 'SINGULAR' : `maxErr=${r.maxErr.toFixed(2)} ${r.maxErr<0.5?'✅':r.fails+'f'}`;
    console.log(`  Deg ${maxDeg}: ${r.M}t (${mod3_1.length} data) → ${status}`);
}
