#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Least-squares via normal equations in EXACT arithmetic
//
// Problem: data lives on 1D curve a²+b²=p (prime)
// → Vandermonde matrix is rank-deficient for direct solve
// → Use normal equations: (A^T A) x = A^T b
//
// This finds the BEST polynomial fit even when basis vectors
// are linearly dependent on the data manifold.
// ═══════════════════════════════════════════════════════════

function Rat(n) { return [BigInt(typeof n === 'number' ? Math.round(n) : n), 1n]; }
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

const allData = require('./c5_data_1000.json');
console.log(`  ${allData.length} primes\n`);

function monomName(t) {
    if (t.ai === 0 && t.bj === 0) return '1';
    let s = '';
    if (t.ai === 1) s += 'a';
    else if (t.ai > 1) s += `a^${t.ai}`;
    if (t.bj === 1) s += 'b';
    else if (t.bj > 1) s += `b^${t.bj}`;
    return s;
}

// Use EVEN total degree monomials in (a, b)
// These are linearly independent modulo the constraint a²+b²=p
// because the constraint DOES NOT reduce the rank of even-degree
// monomials (it relates a² and b² but odd powers are independent)

function genEvenMonoms(maxDeg) {
    const terms = [];
    for (let d = 0; d <= maxDeg; d += 2) {
        for (let i = 0; i <= d; i++) {
            terms.push({ ai: i, bj: d - i });
        }
    }
    return terms;
}

function evalRow(terms, d) {
    return terms.map(t => d.a ** t.ai * d.b ** t.bj);
}

// Try normal equations for different degrees
for (const maxDeg of [4, 6, 8]) {
    const terms = genEvenMonoms(maxDeg);
    const M = terms.length;
    const N = allData.length;
    
    console.log(`  ═══ Even degree ≤ ${maxDeg}: ${M} terms, ${N} data ═══`);
    
    // Build A (N×M) as numbers, then compute A^T A (M×M) and A^T b (M×1)
    const c3vals = allData.map(d => d.c3);
    const rows = allData.map(d => evalRow(terms, d));
    
    // A^T A
    const ATA = Array.from({length: M}, () => new Array(M).fill(0));
    const ATb = new Array(M).fill(0);
    
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < M; j++) {
            ATb[j] += rows[i][j] * c3vals[i];
            for (let k = 0; k < M; k++) {
                ATA[j][k] += rows[i][j] * rows[i][k];
            }
        }
    }
    
    // Solve ATA × x = ATb
    const sol = solveExact(ATA, ATb);
    if (!sol) { console.log(`    SINGULAR (normal equations)`); continue; }
    
    // Check residuals
    let maxErr = 0, sumSqErr = 0;
    let fails = 0;
    for (let i = 0; i < N; i++) {
        let pred = 0;
        for (let j = 0; j < M; j++) {
            pred += Number(sol[j][0]) / Number(sol[j][1]) * rows[i][j];
        }
        const err = Math.abs(pred - c3vals[i]);
        sumSqErr += err * err;
        maxErr = Math.max(maxErr, err);
        if (err >= 0.5) fails++;
    }
    
    console.log(`    maxErr = ${maxErr.toFixed(2)}, RMSE = ${Math.sqrt(sumSqErr/N).toFixed(2)}, fails = ${fails}/${N}`);
    
    if (maxErr < 0.5) {
        console.log(`\n    ✅ ALL PASS!`);
        let lcd = 1n;
        for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
        const nonZero = sol.filter(s => s[0] !== 0n).length;
        console.log(`    LCD = ${lcd}, non-zero = ${nonZero}/${M}`);
        for (let i = 0; i < M; i++) {
            if (sol[i][0] !== 0n) {
                const c = sol[i][0] * (lcd / sol[i][1]);
                console.log(`      ${monomName(terms[i]).padEnd(6)}: ${sol[i][0]}/${sol[i][1]} (×LCD=${c})`);
            }
        }
        break;
    }
    console.log();
}

// Also try with ALL monomials (not just even degree)
console.log(`\n  ═══ ALL monomials (not just even degree) ═══\n`);

function genAllMonoms(maxDeg) {
    const terms = [];
    for (let d = 0; d <= maxDeg; d++)
        for (let i = 0; i <= d; i++)
            terms.push({ ai: i, bj: d - i });
    return terms;
}

for (const maxDeg of [3, 4, 5, 6]) {
    const terms = genAllMonoms(maxDeg);
    const M = terms.length;
    const N = allData.length;
    
    const c3vals = allData.map(d => d.c3);
    const rows = allData.map(d => evalRow(terms, d));
    
    const ATA = Array.from({length: M}, () => new Array(M).fill(0));
    const ATb = new Array(M).fill(0);
    
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < M; j++) {
            ATb[j] += rows[i][j] * c3vals[i];
            for (let k = 0; k < M; k++) {
                ATA[j][k] += rows[i][j] * rows[i][k];
            }
        }
    }
    
    const sol = solveExact(ATA, ATb);
    if (!sol) { console.log(`  Degree ${maxDeg}: SINGULAR`); continue; }
    
    let maxErr = 0, fails = 0;
    for (let i = 0; i < N; i++) {
        let pred = 0;
        for (let j = 0; j < M; j++) {
            pred += Number(sol[j][0]) / Number(sol[j][1]) * rows[i][j];
        }
        const err = Math.abs(pred - c3vals[i]);
        maxErr = Math.max(maxErr, err);
        if (err >= 0.5) fails++;
    }
    
    console.log(`  Degree ${maxDeg}: ${M} terms → maxErr=${maxErr.toFixed(2)}, fails=${fails}/${N} ${maxErr<0.5?'✅':''}`);
    
    if (maxErr < 0.5) {
        let lcd = 1n;
        for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
        const nonZero = sol.filter(s => s[0] !== 0n).length;
        console.log(`    ✅ LCD = ${lcd}, non-zero = ${nonZero}/${M}`);
        for (let i = 0; i < M; i++) {
            if (sol[i][0] !== 0n) {
                console.log(`      ${monomName(terms[i]).padEnd(6)}: ${sol[i][0]}/${sol[i][1]}`);
            }
        }
        break;
    }
}
