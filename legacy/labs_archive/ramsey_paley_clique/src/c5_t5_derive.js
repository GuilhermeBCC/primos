#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Derive T₅ from c₃(Γ) for ALL primes and find formula
//
// KNOWN: 3072 × c₃(Γ) = pureP(p) + 12u(p-19) + 15×T₅
//
// pureP(p) = (p-2)(p-3)(p-4) + 180(p-7) + 300(p-4)
//          - 45(p-3)(p-4) + 45(p-3) - 60 - 360
//
// u = a² - b²
//
// So: T₅ = (3072c₃ - pureP(p) - 12u(p-19)) / 15
// ═══════════════════════════════════════════════════════════

const allData = require('./c5_data_1000.json');

function pureP(p) {
    return (p-2)*(p-3)*(p-4) + 180*(p-7) + 300*(p-4) - 45*(p-3)*(p-4) + 45*(p-3) - 60 - 360;
}

function uTerms(p, u) {
    return 12 * u * (p - 19);
}

// Compute T₅ for each prime
const t5data = [];
for (const d of allData) {
    const u = d.a * d.a - d.b * d.b;
    const target = 3072 * d.c3;
    const partial = pureP(d.p) + uTerms(d.p, u);
    const residual = target - partial;
    
    if (residual % 15 !== 0) {
        console.log(`  WARNING: P_${d.p}: residual = ${residual} NOT divisible by 15!`);
    }
    
    const t5 = residual / 15;
    t5data.push({ ...d, u, t5 });
}

console.log(`  Computed T₅ for ${t5data.length} primes\n`);

// Display first 30
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'u'.padStart(5)} ${'c₃'.padStart(8)} ${'T₅'.padStart(10)}`);
for (const d of t5data.slice(0, 40)) {
    console.log(`  ${String(d.p).padStart(5)} ${String(d.a).padStart(3)} ${String(d.b).padStart(3)} ${String(d.u).padStart(5)} ${String(d.c3).padStart(8)} ${String(d.t5).padStart(10)}`);
}

// Now fit T₅ as polynomial in (a, b) using exact arithmetic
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

// Use normal equations for least squares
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
    const errors = [];
    for (let i = 0; i < N; i++) {
        let pred = 0;
        for (let j = 0; j < M; j++) pred += Number(sol[j][0]) / Number(sol[j][1]) * rows[i][j];
        const err = Math.abs(pred - vals[i]);
        maxErr = Math.max(maxErr, err);
        if (err >= 0.5) fails++;
        errors.push({ ...data[i], pred: Math.round(pred), err });
    }
    
    return { maxErr, fails, sol, M, N, errors, basisNames };
}

// Test different bases for T₅
console.log(`\n  ═══ Fitting T₅ as polynomial ═══\n`);

// Even monomials in (a,b) up to degree d
function genEvenMonoms(maxDeg) {
    const names = [];
    const fn = [];
    for (let d = 0; d <= maxDeg; d += 2)
        for (let i = 0; i <= d; i++) {
            names.push(`a^${i}b^${d-i}`);
            fn.push(dd => dd.a ** i * dd.b ** (d-i));
        }
    return { names, basisFn: dd => fn.map(f => f(dd)) };
}

// Odd monomials (total degree odd in a,b)
function genOddMonoms(maxDeg) {
    const names = [];
    const fn = [];
    for (let d = 1; d <= maxDeg; d += 2)
        for (let i = 0; i <= d; i++) {
            names.push(`a^${i}b^${d-i}`);
            fn.push(dd => dd.a ** i * dd.b ** (d-i));
        }
    return { names, basisFn: dd => fn.map(f => f(dd)) };
}

// All monomials
function genAllMonoms(maxDeg) {
    const names = [];
    const fn = [];
    for (let d = 0; d <= maxDeg; d++)
        for (let i = 0; i <= d; i++) {
            names.push(`a^${i}b^${d-i}`);
            fn.push(dd => dd.a ** i * dd.b ** (d-i));
        }
    return { names, basisFn: dd => fn.map(f => f(dd)) };
}

for (const label of ['even', 'odd', 'all']) {
    for (const maxDeg of [2, 3, 4, 5, 6]) {
        const gen = label === 'even' ? genEvenMonoms : label === 'odd' ? genOddMonoms : genAllMonoms;
        const { names, basisFn } = gen(maxDeg);
        const M = names.length;
        
        if (M >= t5data.length) continue;
        
        const r = lsqFit(t5data, basisFn, d => d.t5, names);
        const status = r.singular ? 'SINGULAR' : 
            r.maxErr < 0.5 ? `✅ maxErr=${r.maxErr.toFixed(4)}` :
            `maxErr=${r.maxErr.toFixed(2)} (${r.fails}f)`;
        console.log(`  ${label} deg≤${maxDeg}: ${M}t → ${status}`);
        
        if (r.maxErr < 0.5 && r.sol) {
            let lcd = 1n;
            for (const s of r.sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
            console.log(`    LCD = ${lcd}`);
            for (let i = 0; i < M; i++) {
                if (r.sol[i][0] !== 0n) {
                    const c = r.sol[i][0] * (lcd / r.sol[i][1]);
                    console.log(`      ${names[i].padEnd(8)}: ${r.sol[i][0]}/${r.sol[i][1]} (×LCD = ${c})`);
                }
            }
            
            // Show worst errors
            r.errors.sort((a, b) => b.err - a.err);
            console.log(`    Worst 5:`);
            for (const e of r.errors.slice(0, 5)) {
                console.log(`      P_${e.p}: pred=${e.pred}, actual=${e.t5}, err=${e.err.toFixed(4)}`);
            }
            break;
        }
    }
    console.log();
}
