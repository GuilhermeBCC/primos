#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Augmented basis with χ(3) and Eisenstein parameters
//
// Discovery: residuals correlate with p mod 3.
// → formula involves χ(3) = Legendre(3, p)
//
// Approach 1: Augment basis with χ(3) × even monomials
// Approach 2: Split by mod 3, include (c,d) for p≡1 mod 3
// ═══════════════════════════════════════════════════════════

const allData = require('./c5_data_1000.json');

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

function leastSquares(data, basisFn, targetFn) {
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
    if (!sol) return { maxErr: Infinity, sol: null };
    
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

// Even monomials in (a,b) up to degree d
function genEvenMonoms(maxDeg) {
    const terms = [];
    for (let d = 0; d <= maxDeg; d += 2)
        for (let i = 0; i <= d; i++)
            terms.push([i, d-i]);
    return terms;
}

// Legendre symbol (a/p)
function legendre(a, p) {
    const m = ((a % p) + p) % p;
    if (m === 0) return 0;
    const e = (p - 1) / 2;
    let r = 1, base = m;
    let exp = e;
    while (exp > 0) {
        if (exp % 2 === 1) r = (r * base) % p;
        base = (base * base) % p;
        exp = Math.floor(exp / 2);
    }
    return r === 1 ? 1 : -1;
}

// Enrich data
for (const d of allData) {
    d.chi3 = legendre(3, d.p);
    d.chi5 = legendre(5, d.p);
    d.chi6 = legendre(6, d.p);
    d.chi7 = legendre(7, d.p);
}

console.log(`  ${allData.length} primes\n`);

// ═══ APPROACH 1: Augment with χ(3) ═══
console.log(`  ═══ APPROACH 1: Even(a,b) + χ(3)×Even(a,b) ═══\n`);

for (const maxDeg of [6, 8]) {
    const emonoms = genEvenMonoms(maxDeg);
    const basisFn = d => {
        const base = emonoms.map(([i,j]) => d.a**i * d.b**j);
        const chi3_base = base.map(v => d.chi3 * v);
        return [...base, ...chi3_base];
    };
    
    const r = leastSquares(allData, basisFn, d => d.c3);
    console.log(`  Even≤${maxDeg} + χ(3)×Even≤${maxDeg}: ${r.M}t → maxErr=${r.maxErr.toFixed(2)} ${r.maxErr<0.5?'✅':r.fails+'f'}`);
}

// ═══ APPROACH 2: Augment with χ(3), χ(5) ═══
console.log(`\n  ═══ APPROACH 2: + χ(5) ═══\n`);

for (const maxDeg of [6, 8]) {
    const emonoms = genEvenMonoms(maxDeg);
    const basisFn = d => {
        const base = emonoms.map(([i,j]) => d.a**i * d.b**j);
        const chi3_base = base.map(v => d.chi3 * v);
        const chi5_base = base.map(v => d.chi5 * v);
        return [...base, ...chi3_base, ...chi5_base];
    };
    
    const r = leastSquares(allData, basisFn, d => d.c3);
    console.log(`  +χ(3)+χ(5) Even≤${maxDeg}: ${r.M}t → maxErr=${r.maxErr.toFixed(2)} ${r.maxErr<0.5?'✅':r.fails+'f'}`);
}

// ═══ APPROACH 3: χ(3), χ(5), χ(3)χ(5) ═══
console.log(`\n  ═══ APPROACH 3: + χ(3), χ(5), χ(15) ═══\n`);

for (const maxDeg of [6, 8]) {
    const emonoms = genEvenMonoms(maxDeg);
    const basisFn = d => {
        const base = emonoms.map(([i,j]) => d.a**i * d.b**j);
        return [
            ...base,
            ...base.map(v => d.chi3 * v),
            ...base.map(v => d.chi5 * v),
            ...base.map(v => d.chi3 * d.chi5 * v),
        ];
    };
    
    const r = leastSquares(allData, basisFn, d => d.c3);
    console.log(`  +χ(3,5,15) Even≤${maxDeg}: ${r.M}t → maxErr=${r.maxErr.toFixed(2)} ${r.maxErr<0.5?'✅':r.fails+'f'}`);
}

// ═══ APPROACH 4: All chi(2..19) ═══
console.log(`\n  ═══ APPROACH 4: Exhaustive character search ═══\n`);

const chars = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
for (const d of allData) {
    d.chis = {};
    for (const c of chars) d.chis[c] = legendre(c, d.p);
}

// Test each individual character
const emonoms6 = genEvenMonoms(6);
for (const c of chars) {
    const basisFn = d => {
        const base = emonoms6.map(([i,j]) => d.a**i * d.b**j);
        return [...base, ...base.map(v => d.chis[c] * v)];
    };
    const r = leastSquares(allData, basisFn, d => d.c3);
    console.log(`  +χ(${String(c).padStart(2)}) Even≤6: maxErr=${r.maxErr.toFixed(2).padStart(8)} ${r.maxErr<0.5?'✅':''}`);
}

// Test pairs
console.log(`\n  Pairs:`);
const bestPairs = [];
for (let i = 0; i < chars.length; i++) {
    for (let j = i+1; j < chars.length; j++) {
        const c1 = chars[i], c2 = chars[j];
        const basisFn = d => {
            const base = emonoms6.map(([i,j]) => d.a**i * d.b**j);
            return [
                ...base,
                ...base.map(v => d.chis[c1] * v),
                ...base.map(v => d.chis[c2] * v),
                ...base.map(v => d.chis[c1] * d.chis[c2] * v),
            ];
        };
        const r = leastSquares(allData, basisFn, d => d.c3);
        bestPairs.push({ c1, c2, maxErr: r.maxErr });
    }
}
bestPairs.sort((a,b) => a.maxErr - b.maxErr);
for (const bp of bestPairs.slice(0, 10)) {
    console.log(`  χ(${bp.c1})×χ(${bp.c2}): maxErr=${bp.maxErr.toFixed(2)} ${bp.maxErr<0.5?'✅':''}`);
}
