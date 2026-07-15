#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: FIT AND VALIDATE — método robusto
//
// Para cada modelo: resolver exatamente com N pontos,
// validar nos restantes. Testar TODAS as combinações
// de training/validation.
// ═══════════════════════════════════════════════════════════

function R(n) { return [BigInt(n), 1n]; }
function rsub([an,ad], [bn,bd]) { const g = gcd(ad < 0n ? -ad : ad, bd < 0n ? -bd : bd); return simplify([an*(bd/g) - bn*(ad/g), (ad/g)*(bd)]); }
function rmul([an,ad], [bn,bd]) { return simplify([an*bn, ad*bd]); }
function rdiv([an,ad], [bn,bd]) { return simplify([an*bd, ad*bn]); }
function simplify([n, d]) {
    if (n === 0n) return [0n, 1n];
    const g = gcd(n < 0n ? -n : n, d < 0n ? -d : d);
    let nn = n/g, dd = d/g;
    if (dd < 0n) { nn = -nn; dd = -dd; }
    return [nn, dd];
}
function radd([an,ad], [bn,bd]) { return simplify([an*bd + bn*ad, ad*bd]); }
function gcd(a, b) { while (b > 0n) { [a, b] = [b, a % b]; } return a; }
function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }

function solveExact(rows, rhs) {
    const n = rows.length;
    const M = rows.map((row, i) => [...row.map(v => R(v)), R(rhs[i])]);
    for (let col = 0; col < n; col++) {
        let piv = -1;
        for (let row = col; row < n; row++) {
            if (M[row][col][0] !== 0n) { piv = row; break; }
        }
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
    for (let i = 0; i < sol.length; i++) {
        v = radd(v, rmul(sol[i], R(row[i])));
    }
    return Number(v[0]) / Number(v[1]);
}

// ═══════════════════════════════════════════════════════════

const c1data = [
    { p: 17, u: -15, F: 0 },
    { p: 41, u: 9, F: 15 },
    { p: 73, u: -55, F: 120 },
    { p: 89, u: -39, F: 300 },
    { p: 97, u: 65, F: 540 },
    { p: 113, u: -15, F: 825 },
    { p: 137, u: 105, F: 1755 },
];

const c5data = [
    { p: 5, u: -3, F: 0 },
    { p: 13, u: 5, F: 0 },
    { p: 29, u: 21, F: 0 },
    { p: 37, u: -35, F: 0 },
    { p: 53, u: 45, F: 60 },
    { p: 61, u: -11, F: 60 },
    { p: 101, u: -99, F: 432 },
    { p: 109, u: -91, F: 660 },
    { p: 149, u: -51, F: 2100 },
];

const models = [
    { name: 'p²,p,1,u', fn: d => [d.p**2, d.p, 1, d.u] },
    { name: 'p²,p,1,pu,u', fn: d => [d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p²,p,1,u,u²', fn: d => [d.p**2, d.p, 1, d.u, d.u**2] },
    { name: 'p²,p,1,pu,u,u²', fn: d => [d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2] },
    { name: 'p³,p²,p,1,u', fn: d => [d.p**3, d.p**2, d.p, 1, d.u] },
    { name: 'p³,p²,p,1,pu,u', fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p³,p²,p,1,u,u²', fn: d => [d.p**3, d.p**2, d.p, 1, d.u, d.u**2] },
    { name: 'p³,p²,p,1,pu,u,u²', fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2] },
    { name: 'p³,p²,p,1,pu,u,pu²,u²', fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.p*d.u**2, d.u**2] },
    { name: 'p³,p²,p,1,p²u,pu,u', fn: d => [d.p**3, d.p**2, d.p, 1, d.p**2*d.u, d.p*d.u, d.u] },
    { name: 'p³,p²,p,1,p²u,pu,u,u²', fn: d => [d.p**3, d.p**2, d.p, 1, d.p**2*d.u, d.p*d.u, d.u, d.u**2] },
    { name: 'p⁴,p³,p²,p,1,u', fn: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.u] },
    { name: 'p⁴,p³,p²,p,1,pu,u', fn: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p⁴,p³,p²,p,1,u,u²', fn: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.u, d.u**2] },
    { name: 'p⁴,p³,p²,p,1,pu,u,u²', fn: d => [d.p**4, d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2] },
    { name: 'p³,p²,p,1,pu,u,u²,u³', fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2, d.u**3] },
    { name: 'p³,p²,p,1,p²u,pu,u,pu²,u²', fn: d => [d.p**3, d.p**2, d.p, 1, d.p**2*d.u, d.p*d.u, d.u, d.p*d.u**2, d.u**2] },
];

for (const cls of [{name:'p≡1(8)', data: c1data}, {name:'p≡5(8)', data: c5data}]) {
    console.log(`\n${'═'.repeat(70)}`);
    console.log(`  ${cls.name}: ${cls.data.length} pontos`);
    console.log(`${'═'.repeat(70)}`);
    
    let bestModel = '', bestErr = Infinity;
    
    for (const model of models) {
        const nv = model.fn(cls.data[0]).length;
        if (nv >= cls.data.length) continue; // need validation points
        
        // Use FIRST nv points for training, rest for validation
        const train = cls.data.slice(0, nv);
        const test = cls.data.slice(nv);
        
        const A = train.map(d => model.fn(d));
        const b = train.map(d => d.F);
        
        const sol = solveExact(A, b);
        if (!sol) continue;
        
        // Validate on ALL points
        let maxTrainErr = 0, maxTestErr = 0;
        const results = [];
        for (let i = 0; i < cls.data.length; i++) {
            const d = cls.data[i];
            const pred = predict(sol, model.fn(d));
            const err = Math.abs(pred - d.F);
            if (i < nv) maxTrainErr = Math.max(maxTrainErr, err);
            else maxTestErr = Math.max(maxTestErr, err);
            results.push({ p: d.p, pred, real: d.F, err, isTest: i >= nv });
        }
        
        if (maxTestErr < 0.5) {
            console.log(`\n  ✅ ${model.name} (${nv}v, ${cls.data.length-nv} test, maxTestErr=${maxTestErr.toFixed(4)})`);
            
            // Print coefficients
            let lcd = 1n;
            for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
            const ic = sol.map(s => s[0] * (lcd / s[1]));
            console.log(`    ${lcd}·F = ${ic.join(', ')}`);
            
            for (const r of results) {
                const marker = r.isTest ? '[TEST]' : '[TRAIN]';
                console.log(`    P_${String(r.p).padStart(3)}: pred=${r.pred.toFixed(1)}, real=${r.real} ${r.err < 0.5 ? '✅' : '❌'} ${marker}`);
            }
        } else {
            if (maxTestErr < bestErr) { bestErr = maxTestErr; bestModel = model.name; }
        }
    }
    
    if (bestErr >= 0.5) {
        console.log(`\n  ❌ Nenhum modelo validou. Melhor: ${bestModel} (err=${bestErr.toFixed(1)})`);
        
        // Also try: leave-one-out for the BEST model candidates
        console.log(`\n  Leave-one-out cross-validation para modelos promissores:`);
        for (const model of models) {
            const nv = model.fn(cls.data[0]).length;
            if (nv !== cls.data.length - 1) continue; // exact -1 DOF
            
            let totalErr = 0, maxLooErr = 0;
            for (let skip = 0; skip < cls.data.length; skip++) {
                const train = cls.data.filter((_, i) => i !== skip);
                const A = train.map(d => model.fn(d));
                const b = train.map(d => d.F);
                const sol = solveExact(A, b);
                if (!sol) { maxLooErr = Infinity; break; }
                const testD = cls.data[skip];
                const pred = predict(sol, model.fn(testD));
                const err = Math.abs(pred - testD.F);
                totalErr += err;
                maxLooErr = Math.max(maxLooErr, err);
            }
            console.log(`    ${model.name}: maxLOO=${maxLooErr.toFixed(2)}, avgLOO=${(totalErr/cls.data.length).toFixed(2)}`);
        }
    }
}
