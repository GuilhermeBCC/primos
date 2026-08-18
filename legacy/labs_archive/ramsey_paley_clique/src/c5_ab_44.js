#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Polynomial in (a, b) — 44 data points
//
// A key problem: (p, u) are NOT independent variables.
// For each prime p, u = a²-b² is determined uniquely.
// So polynomial in (p,u) overfits because basis vectors
// are linearly dependent on the data manifold.
//
// Solution: fit full as polynomial in (a, b) directly.
// Both even and odd degree monomials allowed.
//
// d=4: C(6,2)=15 terms → 29 DOF
// d=5: C(7,2)=21 terms → 23 DOF
// d=6: C(8,2)=28 terms → 16 DOF
// d=7: C(9,2)=36 terms → 8 DOF
// d=8: C(10,2)=45 terms → too many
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

function genMonomials(maxDeg) {
    const terms = [];
    for (let d = 0; d <= maxDeg; d++) {
        for (let i = 0; i <= d; i++) {
            const j = d - i;
            terms.push({ ai: i, bj: j });
        }
    }
    return terms;
}

function monomName(t) {
    let s = '';
    if (t.ai === 0 && t.bj === 0) return '1';
    if (t.ai === 1) s += 'a';
    else if (t.ai > 1) s += `a^${t.ai}`;
    if (t.bj === 1) s += 'b';
    else if (t.bj > 1) s += `b^${t.bj}`;
    return s;
}

function evalMonoms(terms, d) {
    return terms.map(t => d.a ** t.ai * d.b ** t.bj);
}

for (const maxDeg of [4, 5, 6, 7]) {
    const terms = genMonomials(maxDeg);
    const nVars = terms.length;
    const nDOF = data.length - nVars;
    
    console.log(`  ═══ Degree ≤ ${maxDeg}: ${nVars} terms, ${nDOF} DOF ═══`);
    
    const fullVals = data.map(d => (d.p - 1) * 1024 * d.F);
    
    const A = data.slice(0, nVars).map(d => evalMonoms(terms, d));
    const b = fullVals.slice(0, nVars);
    
    const sol = solveExact(A, b);
    if (!sol) { console.log(`  SINGULAR!\n`); continue; }
    
    let maxTestErr = 0, testFails = 0;
    for (let i = nVars; i < data.length; i++) {
        const pred = predictVal(sol, evalMonoms(terms, data[i]));
        const err = Math.abs(pred - fullVals[i]);
        maxTestErr = Math.max(maxTestErr, err);
        if (err >= 0.5) testFails++;
    }
    
    const pass = maxTestErr < 0.5;
    console.log(`  maxTestErr = ${maxTestErr.toFixed(2)}  ${pass ? '✅' : `❌ (${testFails} fails)`}`);
    
    if (pass) {
        let lcd = 1n;
        for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
        
        const nonZero = sol.filter(s => s[0] !== 0n).length;
        console.log(`\n  LCD = ${lcd}, non-zero = ${nonZero}/${nVars}`);
        
        for (let i = 0; i < nVars; i++) {
            if (sol[i][0] !== 0n) {
                const c = sol[i][0] * (lcd / sol[i][1]);
                console.log(`    ${monomName(terms[i]).padEnd(6)}: ${c}`);
            }
        }
        
        // Verify all
        console.log(`\n  Full verification:`);
        for (const d of data) {
            const pred = predictVal(sol, evalMonoms(terms, d));
            const F_pred = pred / ((d.p - 1) * 1024);
            console.log(`    P_${String(d.p).padStart(3)}: F_pred=${F_pred.toFixed(1).padStart(8)}, F=${String(d.F).padStart(8)} ${Math.abs(F_pred-d.F)<0.5?'✅':'❌'}`);
        }
        break;
    }
    console.log();
}
