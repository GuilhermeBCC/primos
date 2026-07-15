#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: EVEN total degree ≤ 8 in (a, b) — THE CORRECT BASIS
//
// Leading term (p-1)₄ = (a²+b²-1)(a²+b²-2)(a²+b²-3)(a²+b²-4)
// is DEGREE 8 in (a,b). Previous attempts with degree ≤ 7
// couldn't represent this!
//
// Even total degree ≤ 8:
//   d=0: 1                                        (1)
//   d=2: a², ab, b²                               (3)
//   d=4: a⁴, a³b, a²b², ab³, b⁴                  (5)
//   d=6: a⁶, a⁵b, a⁴b², a³b³, a²b⁴, ab⁵, b⁶    (7)
//   d=8: a⁸, a⁷b, ..., b⁸                        (9)
//   Total: 25 terms
//
// 44 data points → 19 DOF for validation!
// ═══════════════════════════════════════════════════════════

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

const data = require('./c5_data_full.json');
console.log(`  ${data.length} data points\n`);

// Even total degree ≤ 8
function genEvenMonoms() {
    const terms = [];
    for (const d of [0, 2, 4, 6, 8]) {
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

function evalMonoms(terms, d) {
    return terms.map(t => {
        let v = 1;
        for (let i = 0; i < t.ai; i++) v *= d.a;
        for (let i = 0; i < t.bj; i++) v *= d.b;
        return v;
    });
}

const terms = genEvenMonoms();
const nVars = terms.length;
const nDOF = data.length - nVars;

console.log(`  Even-degree ≤ 8: ${nVars} monomials`);
console.log(`  ${nVars} terms, ${data.length} data → ${nDOF} DOF\n`);
console.log(`  Monomials: ${terms.map(monomName).join(', ')}\n`);

const fullVals = data.map(d => (d.p - 1) * 1024 * d.F);

// Train on first nVars, validate on rest
const A = data.slice(0, nVars).map(d => evalMonoms(terms, d));
const b = fullVals.slice(0, nVars);

const sol = solveExact(A, b);
if (!sol) { console.log(`SINGULAR!`); process.exit(1); }

let maxTestErr = 0, testFails = 0;
for (let i = nVars; i < data.length; i++) {
    const pred = predictVal(sol, evalMonoms(terms, data[i]));
    const err = Math.abs(pred - fullVals[i]);
    maxTestErr = Math.max(maxTestErr, err);
    if (err >= 0.5) testFails++;
}

console.log(`  maxTestErr = ${maxTestErr.toFixed(2)} ${maxTestErr < 0.5 ? '✅' : `❌ (${testFails} fails)`}`);

if (maxTestErr < 0.5) {
    let lcd = 1n;
    for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
    
    const nonZero = sol.filter(s => s[0] !== 0n).length;
    console.log(`\n  ✅ VALIDATED! LCD = ${lcd}, non-zero = ${nonZero}/${nVars}\n`);
    
    for (let i = 0; i < nVars; i++) {
        const c = sol[i][0] * (lcd / sol[i][1]);
        const mark = sol[i][0] === 0n ? ' ← ZERO' : '';
        console.log(`    ${monomName(terms[i]).padEnd(6)}: ${sol[i][0]}/${sol[i][1]} (×LCD=${c})${mark}`);
    }
    
    // Print full verification
    console.log(`\n  Full verification:`);
    for (const d of data) {
        const pred = predictVal(sol, evalMonoms(terms, d));
        const F_pred = pred / ((d.p - 1) * 1024);
        const tag = data.indexOf(d) < nVars ? 'TRAIN' : 'TEST ';
        console.log(`    P_${String(d.p).padStart(3)}: F=${F_pred.toFixed(1).padStart(8)}, real=${String(d.F).padStart(8)} ${Math.abs(F_pred-d.F)<0.5?'✅':'❌'} [${tag}]`);
    }
} else {
    // Print worst test errors
    console.log(`\n  Worst test errors:`);
    const errs = [];
    for (let i = nVars; i < data.length; i++) {
        const pred = predictVal(sol, evalMonoms(terms, data[i]));
        const err = Math.abs(pred - fullVals[i]);
        errs.push({ p: data[i].p, err, pred, real: fullVals[i] });
    }
    errs.sort((a,b) => b.err - a.err);
    for (const e of errs.slice(0, 5)) {
        console.log(`    P_${e.p}: err=${e.err.toFixed(0)}`);
    }
    
    // Also check if the EVEN-EVEN subset (no ab terms) works better
    console.log(`\n  ═══ EVEN-EVEN only (both a,b even power) ═══\n`);
    const eeTerms = terms.filter(t => t.ai % 2 === 0 && t.bj % 2 === 0);
    console.log(`  ${eeTerms.length} terms`);
    
    const eeA = data.slice(0, eeTerms.length).map(d => eeTerms.map(t => d.a ** t.ai * d.b ** t.bj));
    const eeB = fullVals.slice(0, eeTerms.length);
    const eeSol = solveExact(eeA, eeB);
    if (eeSol) {
        let maxEE = 0;
        for (let i = eeTerms.length; i < data.length; i++) {
            const pred = predictVal(eeSol, eeTerms.map(t => data[i].a ** t.ai * data[i].b ** t.bj));
            maxEE = Math.max(maxEE, Math.abs(pred - fullVals[i]));
        }
        console.log(`  maxTestErr = ${maxEE.toFixed(2)} ${maxEE < 0.5 ? '✅' : '❌'}`);
    }
    
    // ODD-ODD: ab × polynomial(a²,b²) degree ≤ 3
    console.log(`\n  ═══ MIXED: EE(deg≤8) + OO(deg≤8) subsets ═══\n`);
    const ooTerms = terms.filter(t => t.ai % 2 === 1 && t.bj % 2 === 1);
    console.log(`  Even-even: ${eeTerms.length} terms, Odd-odd: ${ooTerms.length} terms`);
    console.log(`  Total: ${eeTerms.length + ooTerms.length} terms, DOF: ${data.length - eeTerms.length - ooTerms.length}`);
    
    const allTerms = [...eeTerms, ...ooTerms];
    const allA = data.slice(0, allTerms.length).map(d => allTerms.map(t => d.a ** t.ai * d.b ** t.bj));
    const allB = fullVals.slice(0, allTerms.length);
    const allSol = solveExact(allA, allB);
    if (allSol) {
        let maxAll = 0;
        for (let i = allTerms.length; i < data.length; i++) {
            const pred = predictVal(allSol, allTerms.map(t => data[i].a ** t.ai * data[i].b ** t.bj));
            maxAll = Math.max(maxAll, Math.abs(pred - fullVals[i]));
        }
        console.log(`  maxTestErr = ${maxAll.toFixed(2)} ${maxAll < 0.5 ? '✅' : '❌'}`);
    }
}
