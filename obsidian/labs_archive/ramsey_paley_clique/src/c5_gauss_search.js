#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: BUSCA COM VARIÁVEIS a, b SEPARADAMENTE por mod 8
//
// INSIGHT: c₅ pode envolver potências ÍMPARES de a:
//   Re(π³) = a(a²-3b²) = a(4a²-3p)
// que NÃO é polinomial em p e u = a²-b².
//
// Mas a é SEMPRE positivo (forma canônica), então
// termos com 'a' são bem definidos.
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

// ═══════════════════════════════════════════════════════════

const c1data = [
    { p: 17, a: 1, b: 4, u: -15, F: 0 },
    { p: 41, a: 5, b: 4, u: 9, F: 15 },
    { p: 73, a: 3, b: 8, u: -55, F: 120 },
    { p: 89, a: 5, b: 8, u: -39, F: 300 },
    { p: 97, a: 9, b: 4, u: 65, F: 540 },
    { p: 113, a: 7, b: 8, u: -15, F: 825 },
    { p: 137, a: 11, b: 4, u: 105, F: 1755 },
];

const c5data = [
    { p: 5, a: 1, b: 2, u: -3, F: 0 },
    { p: 13, a: 3, b: 2, u: 5, F: 0 },
    { p: 29, a: 5, b: 2, u: 21, F: 0 },
    { p: 37, a: 1, b: 6, u: -35, F: 0 },
    { p: 53, a: 7, b: 2, u: 45, F: 60 },
    { p: 61, a: 5, b: 6, u: -11, F: 60 },
    { p: 101, a: 1, b: 10, u: -99, F: 432 },
    { p: 109, a: 3, b: 10, u: -91, F: 660 },
    { p: 149, a: 7, b: 10, u: -51, F: 2100 },
];

// All candidate variables
const allVars = {
    'p²': d => d.p**2, 'p': d => d.p, '1': d => 1,
    'u': d => d.u, 'pu': d => d.p*d.u, 'u²': d => d.u**2,
    'a': d => d.a, 'pa': d => d.p*d.a, 'ua': d => d.u*d.a,
    'a²': d => d.a**2, 'pa²': d => d.p*d.a**2,
    'b': d => d.b, 'pb': d => d.p*d.b, 'ub': d => d.u*d.b,
    'b²': d => d.b**2, 'pb²': d => d.p*d.b**2,
    'ab': d => d.a*d.b, 'pab': d => d.p*d.a*d.b,
    'a³': d => d.a**3, 'b³': d => d.b**3,
    'a²b': d => d.a**2*d.b, 'ab²': d => d.a*d.b**2,
    'p³': d => d.p**3,
    'p²u': d => d.p**2*d.u,
    'pu²': d => d.p*d.u**2,
    'u³': d => d.u**3,
    // Re(π³) = a(a²-3b²) = a(4a²-3p)
    'Re3': d => d.a * (d.a**2 - 3*d.b**2),
    'pRe3': d => d.p * d.a * (d.a**2 - 3*d.b**2),
    // Im(π³)/b = 3a²-b²
    'Im3b': d => 3*d.a**2 - d.b**2,
    'pIm3b': d => d.p*(3*d.a**2 - d.b**2),
};

const varNames = Object.keys(allVars);

function testModels(className, data, maxVars) {
    console.log(`\n${'═'.repeat(70)}`);
    console.log(`  ${className}: ${data.length} pontos, testando modelos com até ${maxVars} vars`);
    console.log(`${'═'.repeat(70)}`);
    
    let found = false;
    
    // Base always includes {p², p, 1}
    const base = ['p²', 'p', '1'];
    const extras = varNames.filter(v => !base.includes(v));
    
    const nExtra = maxVars - base.length;
    
    // Generate combinations of extras of size nExtra
    function* combos(arr, k, start = 0) {
        if (k === 0) { yield []; return; }
        for (let i = start; i <= arr.length - k; i++) {
            for (const rest of combos(arr, k - 1, i + 1)) {
                yield [arr[i], ...rest];
            }
        }
    }
    
    for (let ne = 1; ne <= nExtra && !found; ne++) {
        const targetVars = base.length + ne;
        const minDOF = data.length - targetVars;
        if (minDOF < 1) continue;
        
        let count = 0, bestErr = Infinity, bestModel = '';
        
        for (const extra of combos(extras, ne)) {
            const names = [...base, ...extra];
            const fns = names.map(n => allVars[n]);
            
            // Train on first targetVars points
            const train = data.slice(0, targetVars);
            const A = train.map(d => fns.map(f => f(d)));
            const b = train.map(d => d.F);
            
            const sol = solveExact(A, b);
            if (!sol) continue;
            
            // Validate on ALL
            let maxErr = 0;
            for (const d of data) {
                const vals = fns.map(f => f(d));
                const pred = predict(sol, vals);
                maxErr = Math.max(maxErr, Math.abs(pred - d.F));
            }
            
            if (maxErr < 0.5) {
                found = true;
                console.log(`\n  ✅ FOUND: {${names.join(', ')}} (${targetVars}v, ${minDOF}DOF, maxErr=${maxErr.toFixed(4)})`);
                
                // Print rational coefficients
                let lcd = 1n;
                for (const s of sol) lcd = lcd * s[1] / gcd(lcd, s[1]);
                
                console.log(`    Coeficientes (LCD=${lcd}):`);
                for (let i = 0; i < names.length; i++) {
                    const n = sol[i][0] * (lcd / sol[i][1]);
                    console.log(`      ${names[i].padEnd(6)}: ${sol[i][0]}/${sol[i][1]} (×LCD = ${n})`);
                }
                
                console.log(`    Verificação:`);
                for (const d of data) {
                    const vals = fns.map(f => f(d));
                    const pred = predict(sol, vals);
                    const c5 = d.p * (d.p-1) * pred / 120;
                    const isTest = data.indexOf(d) >= targetVars;
                    console.log(`      P_${String(d.p).padStart(3)}: F_pred=${pred.toFixed(2)}, F_real=${d.F} ${Math.abs(pred-d.F)<0.5?'✅':'❌'} ${isTest?'[TEST]':'[TRAIN]'}`);
                }
                break;
            }
            
            if (maxErr < bestErr) { bestErr = maxErr; bestModel = names.join(','); }
            count++;
        }
        
        if (!found) {
            console.log(`  Testados ${count} modelos com ${ne} extras (melhor: ${bestModel}, err=${bestErr.toFixed(1)})`);
        }
    }
    
    return found;
}

testModels('p≡1(8)', c1data, 6); // 6 vars, 1 DOF
testModels('p≡5(8)', c5data, 8); // 8 vars, 1 DOF
