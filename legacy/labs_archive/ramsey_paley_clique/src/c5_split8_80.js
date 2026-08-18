#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Split by p mod 8 with 80 data points
//
// χ(2) = +1 if p ≡ 1 mod 8, -1 if p ≡ 5 mod 8
// This is a DISCRETE invariant not captured by (a,b) alone!
//
// For each class, fit c₃(Γ) as polynomial in (a, b)
// ~40 primes per class, degree 6 = 28 terms → ~12 DOF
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

const allData = require('./c5_data_1000.json');
console.log(`  ${allData.length} primes total\n`);

const class1 = allData.filter(d => d.p % 8 === 1);
const class5 = allData.filter(d => d.p % 8 === 5);
console.log(`  p ≡ 1 mod 8: ${class1.length} primes`);
console.log(`  p ≡ 5 mod 8: ${class5.length} primes\n`);

function monomName(t) {
    if (t.ai === 0 && t.bj === 0) return '1';
    let s = '';
    if (t.ai === 1) s += 'a';
    else if (t.ai > 1) s += `a^${t.ai}`;
    if (t.bj === 1) s += 'b';
    else if (t.bj > 1) s += `b^${t.bj}`;
    return s;
}

function genAllMonoms(maxDeg) {
    const terms = [];
    for (let d = 0; d <= maxDeg; d++)
        for (let i = 0; i <= d; i++)
            terms.push({ ai: i, bj: d - i });
    return terms;
}

function evalRow(terms, d) {
    return terms.map(t => d.a ** t.ai * d.b ** t.bj);
}

function testFit(classData, className) {
    console.log(`  ═══ ${className} (${classData.length} points) ═══\n`);
    
    for (const maxDeg of [3, 4, 5, 6]) {
        const terms = genAllMonoms(maxDeg);
        const nVars = terms.length;
        if (nVars >= classData.length) {
            console.log(`    Degree ${maxDeg}: ${nVars} terms ≥ ${classData.length} data → SKIP`);
            continue;
        }
        
        const nDOF = classData.length - nVars;
        const vals = classData.map(d => d.c3);
        
        const A = classData.slice(0, nVars).map(d => evalRow(terms, d));
        const b = vals.slice(0, nVars);
        
        const sol = solveExact(A, b);
        if (!sol) { console.log(`    Degree ${maxDeg}: SINGULAR`); continue; }
        
        let maxTestErr = 0, testFails = 0;
        for (let i = nVars; i < classData.length; i++) {
            const pred = predictVal(sol, evalRow(terms, classData[i]));
            const err = Math.abs(pred - vals[i]);
            maxTestErr = Math.max(maxTestErr, err);
            if (err >= 0.5) testFails++;
        }
        
        const pass = maxTestErr < 0.5;
        console.log(`    Degree ${maxDeg}: ${nVars}t, ${nDOF}DOF → maxErr=${maxTestErr.toFixed(2)} ${pass ? '✅' : `❌ (${testFails}/${nDOF}f)`}`);
        
        if (pass) {
            let lcd = 1n;
            for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
            const nonZero = sol.filter(s => s[0] !== 0n).length;
            console.log(`\n    ✅ LCD = ${lcd}, non-zero = ${nonZero}/${nVars}`);
            for (let i = 0; i < nVars; i++) {
                if (sol[i][0] !== 0n) {
                    const c = sol[i][0] * (lcd / sol[i][1]);
                    console.log(`      ${monomName(terms[i]).padEnd(6)}: ${sol[i][0]}/${sol[i][1]} (×LCD=${c})`);
                }
            }
            
            console.log(`\n    Verification:`);
            for (let i = 0; i < classData.length; i++) {
                const d = classData[i];
                const pred = predictVal(sol, evalRow(terms, d));
                const tag = i < nVars ? 'T' : 'V';
                console.log(`      P_${String(d.p).padStart(3)}: pred=${pred.toFixed(0).padStart(7)}, real=${String(d.c3).padStart(7)} ${Math.abs(pred-d.c3)<0.5?'✅':'❌'} [${tag}]`);
            }
            break;
        }
    }
    console.log();
}

testFit(class1, 'p ≡ 1 (mod 8)');
testFit(class5, 'p ≡ 5 (mod 8)');
