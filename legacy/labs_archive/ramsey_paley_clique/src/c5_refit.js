#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: RE-FIT COM 14 PONTOS + VALIDAÇÃO EM P_137 e P_149
//
// Agora temos 14 data points:
//   p≡1(8): 17, 41, 73, 89, 97, 113  (6 pts)
//   p≡5(8): 5, 13, 29, 37, 53, 61, 101, 109  (8 pts)
//
// Vamos computar P_137 (≡1mod8) e P_149 (≡5mod8)
// para VALIDAÇÃO out-of-sample.
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    let full = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                for (let e = 1; e < p; e++) {
                    if (e === b || e === c || e === d) continue;
                    full += (1+chi(b))*(1+chi(c))*(1+chi(d))*(1+chi(e))*
                           (1+chi(b-c))*(1+chi(b-d))*(1+chi(b-e))*
                           (1+chi(c-d))*(1+chi(c-e))*(1+chi(d-e));
                }
            }
        }
    return { full, c5: p * full / 122880, F: full / ((p-1) * 1024) };
}

// BigInt rational solver
function R(n) { return [BigInt(n), 1n]; }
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
function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }

function solveRational(rows, rhs_arr) {
    const n = rows.length;
    const m = rows[0].length;
    const M = rows.map((row, i) => [...row.map(v => R(v)), R(rhs_arr[i])]);
    
    for (let col = 0; col < Math.min(n,m); col++) {
        let pivotRow = -1;
        for (let row = col; row < n; row++) {
            if (M[row][col][0] !== 0n) { pivotRow = row; break; }
        }
        if (pivotRow === -1) return null;
        [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
        
        for (let row = col + 1; row < n; row++) {
            if (M[row][col][0] === 0n) continue;
            const factor = rdiv(M[row][col], M[col][col]);
            for (let j = col; j <= m; j++) {
                M[row][j] = rsub(M[row][j], rmul(factor, M[col][j]));
            }
        }
    }
    
    // Check overdetermined consistency
    const residuals = [];
    if (n > m) {
        for (let row = m; row < n; row++) {
            if (M[row][m][0] !== 0n) {
                residuals.push({ row, val: `${M[row][m][0]}/${M[row][m][1]}` });
            }
        }
    }
    
    const x = new Array(m);
    for (let i = Math.min(n,m) - 1; i >= 0; i--) {
        let val = M[i][m];
        for (let j = i + 1; j < m; j++) {
            val = rsub(val, rmul(M[i][j], x[j]));
        }
        x[i] = rdiv(val, M[i][i]);
    }
    return { x, residuals };
}

// ═══════════════════════════════════════════════════════════
// All known data
// ═══════════════════════════════════════════════════════════

const allData = [
    { p: 5, a: 1, b: 2, F: 0 },
    { p: 13, a: 3, b: 2, F: 0 },
    { p: 17, a: 1, b: 4, F: 0 },
    { p: 29, a: 5, b: 2, F: 0 },
    { p: 37, a: 1, b: 6, F: 0 },
    { p: 41, a: 5, b: 4, F: 15 },
    { p: 53, a: 7, b: 2, F: 60 },
    { p: 61, a: 5, b: 6, F: 60 },
    { p: 73, a: 3, b: 8, F: 120 },
    { p: 89, a: 5, b: 8, F: 300 },
    { p: 97, a: 9, b: 4, F: 540 },
    { p: 101, a: 1, b: 10, F: 432 },
    { p: 109, a: 3, b: 10, F: 660 },
    { p: 113, a: 7, b: 8, F: 825 },
];

// Add derived fields
for (const d of allData) {
    d.u = d.a**2 - d.b**2;
    d.mod8 = d.p % 8;
}

// Compute P_137 and P_149
console.log(`  Computing validation primes...`);
for (const p of [137, 149]) {
    const [a, b] = gaussCanonical(p);
    console.log(`  P_${p}: a=${a}, b=${b}, computing...`);
    const start = Date.now();
    const { F } = computeC5(p);
    console.log(`  P_${p} (${((Date.now()-start)/1000).toFixed(1)}s): F=${F}`);
    allData.push({ p, a, b, F, u: a*a-b*b, mod8: p%8 });
}

// Separate by class
const c1 = allData.filter(d => d.mod8 === 1);
const c5 = allData.filter(d => d.mod8 === 5);

console.log(`\n  p≡1(8): ${c1.length} points`);
for (const d of c1) console.log(`    P_${d.p}: a=${d.a}, b=${d.b}, u=${d.u}, F=${d.F}`);
console.log(`  p≡5(8): ${c5.length} points`);
for (const d of c5) console.log(`    P_${d.p}: a=${d.a}, b=${d.b}, u=${d.u}, F=${d.F}`);

// ═══════════════════════════════════════════════════════════
// Try ALL models systematically for each class
// ═══════════════════════════════════════════════════════════

const modelDefs = [
    { name: 'p²+p+1+u', vars: d => [d.p**2, d.p, 1, d.u] },
    { name: 'p²+p+1+pu+u', vars: d => [d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p²+p+1+u+u²', vars: d => [d.p**2, d.p, 1, d.u, d.u**2] },
    { name: 'p²+p+1+pu+u+u²', vars: d => [d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2] },
    { name: 'p³+p²+p+1+u', vars: d => [d.p**3, d.p**2, d.p, 1, d.u] },
    { name: 'p³+p²+p+1+pu+u', vars: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p³+p²+p+1+u+u²', vars: d => [d.p**3, d.p**2, d.p, 1, d.u, d.u**2] },
    { name: 'p³+p²+p+1+pu+u+u²', vars: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2] },
    { name: 'p³+p²+p+1+pu+u+pu²+u²', vars: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.p*d.u**2, d.u**2] },
    { name: 'p³+p²+p+1+p²u+pu+u+u²', vars: d => [d.p**3, d.p**2, d.p, 1, d.p**2*d.u, d.p*d.u, d.u, d.u**2] },
    { name: 'p⁴+p³+p²+p+1+pu+u', vars: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p⁴+p³+p²+p+1+u', vars: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.u] },
    { name: 'p⁴+p³+p²+p+1+pu+u+u²', vars: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2] },
    { name: 'p⁴+p³+p²+p+1+pu+u+pu²+u²', vars: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.p*d.u**2, d.u**2] },
    { name: 'p³+p²+p+1+pu+u+u²+u³', vars: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2, d.u**3] },
    { name: 'p³+p²+p+1+p²u+pu+u+pu²+u²', vars: d => [d.p**3, d.p**2, d.p, 1, d.p**2*d.u, d.p*d.u, d.u, d.p*d.u**2, d.u**2] },
];

for (const cls of [{name:'p≡1(8)', data: c1}, {name:'p≡5(8)', data: c5}]) {
    console.log(`\n${'═'.repeat(70)}`);
    console.log(`  ${cls.name}: ${cls.data.length} pontos`);
    console.log(`${'═'.repeat(70)}`);
    
    for (const model of modelDefs) {
        const nVars = model.vars(cls.data[0]).length;
        if (nVars >= cls.data.length) continue; // need at least 1 DOF
        
        const A = cls.data.map(d => model.vars(d));
        const b_vec = cls.data.map(d => d.F);
        
        const result = solveRational(A, b_vec);
        if (!result) continue;
        
        const { x: sol, residuals } = result;
        
        if (residuals.length > 0) {
            // Check magnitude of residuals
            const maxRes = residuals.reduce((m, r) => {
                const [n, d] = r.val.split('/').map(BigInt);
                const v = Math.abs(Number(n) / Number(d));
                return Math.max(m, v);
            }, 0);
            if (maxRes > 0.5) {
                continue; // Model doesn't fit
            }
        }
        
        // Verify on all data
        let maxErr = 0;
        for (const d of cls.data) {
            const vals = model.vars(d);
            let pred = 0;
            for (let i = 0; i < nVars; i++) {
                pred += Number(sol[i][0]) / Number(sol[i][1]) * vals[i];
            }
            maxErr = Math.max(maxErr, Math.abs(pred - d.F));
        }
        
        if (maxErr < 0.5) {
            const nDOF = cls.data.length - nVars;
            console.log(`\n  ✅ ${model.name} (${nVars} vars, ${nDOF} DOF, maxErr=${maxErr.toFixed(4)})`);
            
            // Find LCD
            let lcd = 1n;
            for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
            
            const intCoeffs = sol.map(s => Number(s[0] * (lcd / s[1])));
            let g = Math.abs(intCoeffs[0]);
            for (const c of intCoeffs) g = gcd_num(g, Math.abs(c));
            const simCoeffs = intCoeffs.map(c => c / g);
            const D = Number(lcd) / g;
            
            console.log(`    ${D}·F = ${simCoeffs.map((c,i) => `${c>0&&i>0?'+':''}${c}·[${i}]`).join(' ')}`);
            
            // Print coefficients with fractions
            const varNames = model.name.split('+');
            for (let i = 0; i < nVars; i++) {
                console.log(`    ${sol[i][0]}/${sol[i][1]}`);
            }
            
            // Verify predictions
            console.log(`    Verificação:`);
            for (const d of cls.data) {
                const vals = model.vars(d);
                let pred = 0;
                for (let i = 0; i < nVars; i++) {
                    pred += Number(sol[i][0]) / Number(sol[i][1]) * vals[i];
                }
                const c5_pred = d.p * (d.p-1) * pred / 120;
                console.log(`      P_${String(d.p).padStart(3)}: F=${pred.toFixed(1)}, c₅=${c5_pred.toFixed(0)} ${Math.abs(pred-d.F) < 0.5 ? '✅' : '❌'}`);
            }
        }
    }
}
