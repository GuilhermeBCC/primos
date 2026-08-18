#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: MODELO UNIFICADO COM b
//
// p≡5(8) usa 'pb' → testar modelo unificado com b
// 16 pontos → modelos com até 10 vars → ≥6 DOF
// ═══════════════════════════════════════════════════════════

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

function solveExact(rows, rhs) {
    const n = rows.length;
    const M = rows.map((row, i) => [...row.map(v => R(v)), R(rhs[i])]);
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

function predict(sol, row) {
    let v = [0n, 1n];
    for (let i = 0; i < sol.length; i++) v = radd(v, rmul(sol[i], R(row[i])));
    return Number(v[0]) / Number(v[1]);
}

// ALL 16 data points
const data = [
    { p: 5, a: 1, b: 2, u: -3, F: 0 },
    { p: 13, a: 3, b: 2, u: 5, F: 0 },
    { p: 17, a: 1, b: 4, u: -15, F: 0 },
    { p: 29, a: 5, b: 2, u: 21, F: 0 },
    { p: 37, a: 1, b: 6, u: -35, F: 0 },
    { p: 41, a: 5, b: 4, u: 9, F: 15 },
    { p: 53, a: 7, b: 2, u: 45, F: 60 },
    { p: 61, a: 5, b: 6, u: -11, F: 60 },
    { p: 73, a: 3, b: 8, u: -55, F: 120 },
    { p: 89, a: 5, b: 8, u: -39, F: 300 },
    { p: 97, a: 9, b: 4, u: 65, F: 540 },
    { p: 101, a: 1, b: 10, u: -99, F: 432 },
    { p: 109, a: 3, b: 10, u: -91, F: 660 },
    { p: 113, a: 7, b: 8, u: -15, F: 825 },
    { p: 137, a: 11, b: 4, u: 105, F: 1755 },
    { p: 149, a: 7, b: 10, u: -51, F: 2100 },
];

// Candidate models with b
const models = [
    // With b and pb
    { name: 'p³,p²,p,1,pu,u,b', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.b] },
    { name: 'p³,p²,p,1,pu,u,pb', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.p*d.b] },
    { name: 'p³,p²,p,1,u,u²,b', fn: d => [d.p**3,d.p**2,d.p,1,d.u,d.u**2,d.b] },
    { name: 'p³,p²,p,1,u,u²,pb', fn: d => [d.p**3,d.p**2,d.p,1,d.u,d.u**2,d.p*d.b] },
    { name: 'p³,p²,p,1,pu,u,u²,b', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.b] },
    { name: 'p³,p²,p,1,pu,u,u²,pb', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.p*d.b] },
    { name: 'p³,p²,p,1,pu,u,b,ub', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.b,d.u*d.b] },
    { name: 'p³,p²,p,1,pu,u,pb,ub', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.p*d.b,d.u*d.b] },
    // With a
    { name: 'p³,p²,p,1,pu,u,a', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.a] },
    { name: 'p³,p²,p,1,pu,u,pa', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.p*d.a] },
    { name: 'p³,p²,p,1,u,u²,a', fn: d => [d.p**3,d.p**2,d.p,1,d.u,d.u**2,d.a] },
    { name: 'p³,p²,p,1,pu,u,u²,a', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.a] },
    { name: 'p³,p²,p,1,pu,u,u²,pa', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.p*d.a] },
    // With ab
    { name: 'p³,p²,p,1,pu,u,ab', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.a*d.b] },
    { name: 'p³,p²,p,1,pu,u,u²,ab', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.a*d.b] },
    { name: 'p³,p²,p,1,pu,u,pab', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.p*d.a*d.b] },
    // With Re(π³) = a(a²-3b²)
    { name: 'p³,p²,p,1,pu,u,Re3', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.a*(d.a**2-3*d.b**2)] },
    { name: 'p³,p²,p,1,u,u²,Re3', fn: d => [d.p**3,d.p**2,d.p,1,d.u,d.u**2,d.a*(d.a**2-3*d.b**2)] },
    { name: 'p³,p²,p,1,pu,u,u²,Re3', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.a*(d.a**2-3*d.b**2)] },
    { name: 'p³,p²,p,1,pu,u,pRe3', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.p*d.a*(d.a**2-3*d.b**2)] },
    // With a,b together
    { name: 'p³,p²,p,1,pu,u,a,b', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.a,d.b] },
    { name: 'p³,p²,p,1,pu,u,pa,pb', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.p*d.a,d.p*d.b] },
    { name: 'p³,p²,p,1,u,a,b', fn: d => [d.p**3,d.p**2,d.p,1,d.u,d.a,d.b] },
    { name: 'p³,p²,p,1,pu,u,u²,a,b', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.a,d.b] },
    { name: 'p³,p²,p,1,pu,u,u²,pa,pb', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.p*d.a,d.p*d.b] },
    // Deeper: b³, a³
    { name: 'p³,p²,p,1,pu,u,a³', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.a**3] },
    { name: 'p³,p²,p,1,pu,u,b³', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.b**3] },
    { name: 'p³,p²,p,1,pu,u,u²,b³', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.b**3] },
    { name: 'p³,p²,p,1,pu,u,u²,a³', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.a**3] },
    // Mixed higher
    { name: 'p³,p²,p,1,pu,u,u²,ab,pb', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.a*d.b,d.p*d.b] },
    { name: 'p³,p²,p,1,pu,u,u²,a²b,ab²', fn: d => [d.p**3,d.p**2,d.p,1,d.p*d.u,d.u,d.u**2,d.a**2*d.b,d.a*d.b**2] },
];

console.log(`  16 data points (5 zeros + 11 non-zero)\n`);

let found = false;
for (const model of models) {
    const nv = model.fn(data[0]).length;
    if (nv >= data.length) continue;
    
    // Train on first nv points, validate on rest
    const train = data.slice(0, nv);
    const test = data.slice(nv);
    
    const A = train.map(d => model.fn(d));
    const b = train.map(d => d.F);
    const sol = solveExact(A, b);
    if (!sol) continue;
    
    let maxTestErr = 0;
    for (const d of test) {
        const pred = predict(sol, model.fn(d));
        maxTestErr = Math.max(maxTestErr, Math.abs(pred - d.F));
    }
    
    if (maxTestErr < 0.5) {
        found = true;
        const nDOF = data.length - nv;
        console.log(`  ✅ ${model.name} (${nv}v, ${nDOF}DOF)`);
        
        let lcd = 1n;
        for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
        
        const varNamesArr = model.name.split(',');
        console.log(`    LCD = ${lcd}`);
        for (let i = 0; i < nv; i++) {
            const n = sol[i][0] * (lcd / sol[i][1]);
            console.log(`      ${varNamesArr[i] || i}: ${sol[i][0]}/${sol[i][1]} → ×LCD = ${n}`);
        }
        
        console.log(`    Verificação:`);
        for (let i = 0; i < data.length; i++) {
            const d = data[i];
            const pred = predict(sol, model.fn(d));
            const c5 = d.p * (d.p-1) * pred / 120;
            const tag = i < nv ? 'TRAIN' : 'TEST ';
            console.log(`      P_${String(d.p).padStart(3)}: F=${pred.toFixed(1).padStart(8)}, c₅=${c5.toFixed(0).padStart(7)} ${Math.abs(pred-d.F)<0.5?'✅':'❌'} [${tag}]`);
        }
        console.log();
    }
}

if (!found) {
    console.log(`  ❌ Nenhum modelo unificado encontrado.`);
    // Print best errors
    let results = [];
    for (const model of models) {
        const nv = model.fn(data[0]).length;
        if (nv >= data.length) continue;
        const train = data.slice(0, nv);
        const A = train.map(d => model.fn(d));
        const b = train.map(d => d.F);
        const sol = solveExact(A, b);
        if (!sol) continue;
        let maxErr = 0;
        for (const d of data) {
            const pred = predict(sol, model.fn(d));
            maxErr = Math.max(maxErr, Math.abs(pred - d.F));
        }
        results.push({ name: model.name, nv, maxErr });
    }
    results.sort((a,b) => a.maxErr - b.maxErr);
    console.log(`\n  Top 10 modelos por maxErr:`);
    for (const r of results.slice(0, 10)) {
        console.log(`    ${r.name}: ${r.nv}v, maxErr=${r.maxErr.toFixed(1)}`);
    }
}
