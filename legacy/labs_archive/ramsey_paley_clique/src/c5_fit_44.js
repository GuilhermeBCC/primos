#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: FIT DEFINITIVO com 44 data points
//
// full(p, u) = polynomial in (p, u)
// Degree d: C(d+2,2) terms
//   d=4: 15 terms → 29 DOF
//   d=5: 21 terms → 23 DOF
//   d=6: 28 terms → 16 DOF
//   d=7: 36 terms → 8 DOF
//   d=8: 45 terms → -1 DOF (not enough)
//
// Strategy: try degree 4, 5, 6, 7 in sequence.
// For each, train on N terms, validate on 44-N.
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

// Load data
const data = require('./c5_data_full.json');
console.log(`  Loaded ${data.length} data points\n`);

// Build basis generators for different degrees in (p,u)
function genBasis(d) {
    const terms = [];
    for (let i = 0; i <= d; i++) {
        for (let j = 0; j <= d - i; j++) {
            terms.push({ pi: i, uj: j, name: `p${i>0?`^${i}`:'⁰'}u${j>0?`^${j}`:'⁰'}` });
        }
    }
    // Better names
    const betterNames = terms.map(t => {
        let s = '';
        if (t.pi === 0 && t.uj === 0) s = '1';
        else {
            if (t.pi === 1) s += 'p';
            else if (t.pi > 1) s += `p^${t.pi}`;
            if (t.uj === 1) s += 'u';
            else if (t.uj > 1) s += `u^${t.uj}`;
        }
        return s || '1';
    });
    return { terms, names: betterNames };
}

function evalBasis(d, dat) {
    const basis = genBasis(d);
    return basis.terms.map(t => dat.p ** t.pi * dat.u ** t.uj);
}

// Test each degree
for (const deg of [4, 5, 6, 7]) {
    const basis = genBasis(deg);
    const nVars = basis.terms.length;
    if (nVars > data.length) {
        console.log(`  Degree ${deg}: ${nVars} terms > ${data.length} data → SKIP\n`);
        continue;
    }
    
    const nDOF = data.length - nVars;
    console.log(`  ═══ Degree ${deg}: ${nVars} terms, ${nDOF} DOF ═══\n`);
    
    // Compute full values
    const fullVals = data.map(d => (d.p - 1) * 1024 * d.F);
    
    // Train on first nVars points
    const A = data.slice(0, nVars).map(d => evalBasis(deg, d));
    const b = fullVals.slice(0, nVars);
    
    const sol = solveExact(A, b);
    if (!sol) { console.log(`  SINGULAR!\n`); continue; }
    
    // Validate on remaining
    let maxTrainErr = 0, maxTestErr = 0;
    let testFails = 0;
    for (let i = 0; i < data.length; i++) {
        const pred = predictVal(sol, evalBasis(deg, data[i]));
        const err = Math.abs(pred - fullVals[i]);
        if (i < nVars) maxTrainErr = Math.max(maxTrainErr, err);
        else {
            maxTestErr = Math.max(maxTestErr, err);
            if (err >= 0.5) testFails++;
        }
    }
    
    console.log(`  maxTrainErr = ${maxTrainErr.toFixed(2)}`);
    console.log(`  maxTestErr  = ${maxTestErr.toFixed(2)}`);
    console.log(`  testFails   = ${testFails} / ${data.length - nVars}`);
    
    if (maxTestErr < 0.5) {
        console.log(`\n  ✅ DEGREE ${deg} PASSES VALIDATION!\n`);
        
        // Print formula
        let lcd = 1n;
        for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
        
        // Check for zeros
        const nonZero = sol.filter(s => s[0] !== 0n).length;
        console.log(`  LCD = ${lcd}`);
        console.log(`  Non-zero terms: ${nonZero} / ${nVars}`);
        
        for (let i = 0; i < nVars; i++) {
            if (sol[i][0] !== 0n) {
                const coeff = sol[i][0] * (lcd / sol[i][1]);
                console.log(`    ${basis.names[i].padEnd(6)}: ${sol[i][0]}/${sol[i][1]}  (×LCD = ${coeff})`);
            }
        }
        
        // Verify ALL data points with F values
        console.log(`\n  Full verification:`);
        for (const d of data) {
            const full_pred = predictVal(sol, evalBasis(deg, d));
            const F_pred = full_pred / ((d.p - 1) * 1024);
            console.log(`    P_${String(d.p).padStart(3)}: F_pred=${F_pred.toFixed(1).padStart(8)}, F_real=${String(d.F).padStart(8)} ${Math.abs(F_pred-d.F)<0.5?'✅':'❌'}`);
        }
        
        break; // Found the degree, stop
    }
    console.log();
}
