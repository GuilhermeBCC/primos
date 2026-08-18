#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Extended computation up to p=1000
// + Full degree ≤ 8 and ≤ 10 fit with ALL monomials
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5_fast(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const isQR = x => { const m = ((x % p) + p) % p; return m !== 0 && QR.has(m); };
    
    const gamma = [];
    for (let x = 2; x < p; x++) {
        if (isQR(x) && isQR(x - 1)) gamma.push(x);
    }
    
    let c3 = 0;
    const n = gamma.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (!isQR(gamma[i] - gamma[j])) continue;
            for (let k = j + 1; k < n; k++) {
                if (isQR(gamma[i] - gamma[k]) && isQR(gamma[j] - gamma[k])) c3++;
            }
        }
    }
    
    return { c5: p * (p - 1) * c3 / 40, F: 3 * c3, c3, lambda: n };
}

function isPrime(n) {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
}

const allData = [];
const t0 = Date.now();

for (let p = 5; p <= 1000; p++) {
    if (p % 4 !== 1 || !isPrime(p)) continue;
    const gb = gaussCanonical(p);
    if (!gb) continue;
    const [a, b] = gb;
    const { c5, F, c3, lambda } = computeC5_fast(p);
    allData.push({ p, a, b, u: a*a - b*b, F, c5, c3 });
}

console.log(`  Computed ${allData.length} primes in ${((Date.now()-t0)/1000).toFixed(1)}s\n`);

const fs = require('fs');
fs.writeFileSync('c5_data_1000.json', JSON.stringify(allData, null, 2));

// Now fit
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

function predictVal(sol, row) {
    let v = [0n, 1n];
    for (let i = 0; i < sol.length; i++) v = radd(v, rmul(sol[i], Rat(row[i])));
    return Number(v[0]) / Number(v[1]);
}

// Try fitting c₃(Γ) instead of full!
// c₃(Γ) grows as λ³ ≈ (p/4)³ = p³/64
// But c₃ depends on (a,b) through the Paley graph structure
// 
// c₃(Γ) as polynomial in (a,b):
// degree ≤ 6 → 28 terms (ALL monomials up to degree 6)
// We have 80+ data points → 50+ DOF

console.log(`  ═══ Fitting c₃(Γ) as polynomial in (a, b) ═══\n`);

function genAllMonoms(maxDeg) {
    const terms = [];
    for (let d = 0; d <= maxDeg; d++) {
        for (let i = 0; i <= d; i++) {
            terms.push({ ai: i, bj: d - i });
        }
    }
    return terms;
}

function monomName(t) {
    if (t.ai === 0 && t.bj === 0) return '1';
    let s = '';
    if (t.ai === 1) s += 'a';
    else if (t.ai > 1) s += `a^${t.ai}`;
    if (t.bj === 1) s += 'b';
    else if (t.bj > 1) s += `b^${t.bj}`;
    return s;
}

for (const maxDeg of [3, 4, 5, 6, 7, 8]) {
    const terms = genAllMonoms(maxDeg);
    const nVars = terms.length;
    if (nVars >= allData.length) {
        console.log(`  Degree ${maxDeg}: ${nVars} terms ≥ ${allData.length} data → SKIP`);
        continue;
    }
    
    const nDOF = allData.length - nVars;
    
    const c3vals = allData.map(d => d.c3);
    const A = allData.slice(0, nVars).map(d => terms.map(t => d.a ** t.ai * d.b ** t.bj));
    const b = c3vals.slice(0, nVars);
    
    const sol = solveExact(A, b);
    if (!sol) { console.log(`  Degree ${maxDeg}: SINGULAR`); continue; }
    
    let maxTestErr = 0, testFails = 0;
    for (let i = nVars; i < allData.length; i++) {
        const pred = predictVal(sol, terms.map(t => allData[i].a ** t.ai * allData[i].b ** t.bj));
        const err = Math.abs(pred - c3vals[i]);
        maxTestErr = Math.max(maxTestErr, err);
        if (err >= 0.5) testFails++;
    }
    
    const pass = maxTestErr < 0.5;
    console.log(`  Degree ${maxDeg}: ${nVars} terms, ${nDOF} DOF → maxErr=${maxTestErr.toFixed(2)} ${pass ? '✅' : `❌ (${testFails}/${nDOF} fails)`}`);
    
    if (pass) {
        let lcd = 1n;
        for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
        const nonZero = sol.filter(s => s[0] !== 0n).length;
        console.log(`\n  ✅ LCD = ${lcd}, non-zero = ${nonZero}/${nVars}`);
        for (let i = 0; i < nVars; i++) {
            if (sol[i][0] !== 0n) {
                const c = sol[i][0] * (lcd / sol[i][1]);
                console.log(`    ${monomName(terms[i]).padEnd(6)}: ${sol[i][0]}/${sol[i][1]} (×LCD=${c})`);
            }
        }
        break;
    }
}
