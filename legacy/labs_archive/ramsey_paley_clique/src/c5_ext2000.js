#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Extended to p=2000, then fit with Eisenstein
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function eisenstein(p) {
    if (p % 3 === 2) return null;
    for (let d = 1; 3*d*d < p; d++)
        for (let c = 1; c*c + 3*d*d <= p; c++)
            if (c*c + 3*d*d === p) return [c, d];
    return null;
}

function computeC5_fast(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const isQR = x => { const m = ((x % p) + p) % p; return m !== 0 && QR.has(m); };
    const gamma = [];
    for (let x = 2; x < p; x++) if (isQR(x) && isQR(x - 1)) gamma.push(x);
    let c3 = 0;
    const n = gamma.length;
    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) {
            if (!isQR(gamma[i] - gamma[j])) continue;
            for (let k = j + 1; k < n; k++)
                if (isQR(gamma[i] - gamma[k]) && isQR(gamma[j] - gamma[k])) c3++;
        }
    return c3;
}

function isPrime(n) {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
}

const allData = [];
const t0 = Date.now();
for (let p = 5; p <= 2000; p++) {
    if (p % 4 !== 1 || !isPrime(p)) continue;
    const [a, b] = gaussCanonical(p);
    const c3 = computeC5_fast(p);
    const ei = eisenstein(p);
    allData.push({
        p, a, b, u: a*a - b*b, c3,
        c_eis: ei ? ei[0] : 0,
        d_eis: ei ? ei[1] : 0,
        mod3: p % 3
    });
}
console.log(`  Computed ${allData.length} primes up to 2000 in ${((Date.now()-t0)/1000).toFixed(1)}s\n`);

const fs = require('fs');
fs.writeFileSync('c5_data_2000.json', JSON.stringify(allData, null, 2));

// Fitting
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

function lsqFit(data, basisFn) {
    const rows = data.map(d => basisFn(d));
    const vals = data.map(d => d.c3);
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

const mod3_1 = allData.filter(d => d.mod3 === 1);
const mod3_2 = allData.filter(d => d.mod3 === 2);
console.log(`  p ≡ 1 mod 3: ${mod3_1.length} primes`);
console.log(`  p ≡ 2 mod 3: ${mod3_2.length} primes\n`);

// ═══ p ≡ 1 mod 3: polynomial in (p, a, c) ═══
console.log(`  ═══ p ≡ 1 mod 3: polynomial in (p, a, c) ═══\n`);

for (const maxDeg of [3, 4, 5]) {
    const basisFn = d => {
        const terms = [];
        for (let i = 0; i <= maxDeg; i++)
            for (let j = 0; j <= maxDeg - i; j++)
                for (let k = 0; k <= maxDeg - i - j; k++)
                    terms.push(d.p ** i * d.a ** j * d.c_eis ** k);
        return terms;
    };
    const r = lsqFit(mod3_1, basisFn);
    console.log(`  Deg ${maxDeg}: ${r.M}t, ${mod3_1.length} data → maxErr=${r.maxErr < 1e9 ? r.maxErr.toFixed(2) : 'NaN'} ${r.maxErr<0.5?'✅':r.fails+'f'}`);
}

// ═══ p ≡ 2 mod 3: polynomial in (p, a) ═══
console.log(`\n  ═══ p ≡ 2 mod 3: polynomial in (p, a) ═══\n`);

for (const maxDeg of [3, 4, 5, 6, 7]) {
    const basisFn = d => {
        const terms = [];
        for (let i = 0; i <= maxDeg; i++)
            for (let j = 0; j <= maxDeg - i; j++)
                terms.push(d.p ** i * d.a ** j);
        return terms;
    };
    const r = lsqFit(mod3_2, basisFn);
    console.log(`  Deg ${maxDeg}: ${r.M}t, ${mod3_2.length} data → maxErr=${r.maxErr < 1e9 ? r.maxErr.toFixed(2) : 'NaN'} ${r.maxErr<0.5?'✅':r.fails+'f'}`);
}

// ═══ p ≡ 2 mod 3: polynomial in (p, a, b) ═══
console.log(`\n  ═══ p ≡ 2 mod 3: polynomial in (p, a, b) ═══\n`);

for (const maxDeg of [3, 4, 5]) {
    const basisFn = d => {
        const terms = [];
        for (let i = 0; i <= maxDeg; i++)
            for (let j = 0; j <= maxDeg - i; j++)
                for (let k = 0; k <= maxDeg - i - j; k++)
                    terms.push(d.p ** i * d.a ** j * d.b ** k);
        return terms;
    };
    const r = lsqFit(mod3_2, basisFn);
    console.log(`  Deg ${maxDeg}: ${r.M}t → maxErr=${r.maxErr < 1e9 ? r.maxErr.toFixed(2) : 'NaN'} ${r.maxErr<0.5?'✅':r.fails+'f'}`);
}
