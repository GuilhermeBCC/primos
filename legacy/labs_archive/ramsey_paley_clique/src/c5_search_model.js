#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: BUSCA EXAUSTIVA DE MODELO
//
// Testar TODAS as combinações razoáveis de variáveis:
// p, u=a²-b², a², a, b, ab, u², a³, a²b, ab², b³
//
// Base: αp³ + βp² + γp + δ (polinomial puro)
// + combinações de termos aritméticos
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5Full(p) {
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
    return full;
}

// Collect data
const allData = [];
for (const p of [5, 13, 17, 29, 37]) {
    const [a, b] = gaussCanonical(p);
    allData.push({ p, a, b, u: a*a-b*b, fpm1: 0 });
}
console.log(`  Computing non-zero primes...`);
for (const p of [41, 53, 61, 73, 89, 97, 101]) {
    const start = Date.now();
    const full = computeC5Full(p);
    const [a, b] = gaussCanonical(p);
    allData.push({ p, a, b, u: a*a-b*b, fpm1: full/(p-1) });
    console.log(`  P_${p} (${((Date.now()-start)/1000).toFixed(1)}s): f/${p-1}=${full/(p-1)}`);
}

// Define ALL candidate variables
const vars = {
    'p³': d => d.p**3,
    'p²': d => d.p**2,
    'p': d => d.p,
    '1': d => 1,
    'u': d => d.u,
    'pu': d => d.p * d.u,
    'u²': d => d.u**2,
    'p²u': d => d.p**2 * d.u,
    'pu²': d => d.p * d.u**2,
    'u³': d => d.u**3,
    'a': d => d.a,
    'pa': d => d.p * d.a,
    'p²a': d => d.p**2 * d.a,
    'ua': d => d.u * d.a,
    'pua': d => d.p * d.u * d.a,
    'u²a': d => d.u**2 * d.a,
    'b': d => d.b,
    'pb': d => d.p * d.b,
    'p²b': d => d.p**2 * d.b,
    'ub': d => d.u * d.b,
    'pub': d => d.p * d.u * d.b,
    'ab': d => d.a * d.b,
    'pab': d => d.p * d.a * d.b,
    'a²': d => d.a**2,
    'pa²': d => d.p * d.a**2,
    'b²': d => d.b**2,
    'pb²': d => d.p * d.b**2,
    'a³': d => d.a**3,
    'b³': d => d.b**3,
    'a²b': d => d.a**2 * d.b,
    'ab²': d => d.a * d.b**2,
    'a⁴': d => d.a**4,
    'b⁴': d => d.b**4,
    'a³b': d => d.a**3 * d.b,
    'a²b²': d => d.a**2 * d.b**2,
    'ab³': d => d.a * d.b**3,
};

// Least squares solver
function solve(A, b) {
    const m = A.length, n = A[0].length;
    // Normal equations: (AᵗA)x = Aᵗb
    const AtA = Array.from({length: n}, (_, i) =>
        Array.from({length: n}, (_, j) =>
            A.reduce((s, row) => s + row[i] * row[j], 0)
        )
    );
    const Atb = Array.from({length: n}, (_, i) =>
        A.reduce((s, row, k) => s + row[i] * b[k], 0)
    );
    
    // Gaussian elimination
    const aug = AtA.map((row, i) => [...row, Atb[i]]);
    for (let col = 0; col < n; col++) {
        let maxRow = col;
        for (let row = col + 1; row < n; row++)
            if (Math.abs(aug[row][col]) > Math.abs(aug[maxRow][col])) maxRow = row;
        [aug[col], aug[maxRow]] = [aug[maxRow], aug[col]];
        if (Math.abs(aug[col][col]) < 1e-10) return null;
        for (let row = col + 1; row < n; row++) {
            const f = aug[row][col] / aug[col][col];
            for (let j = col; j <= n; j++) aug[row][j] -= f * aug[col][j];
        }
    }
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        x[i] = aug[i][n];
        for (let j = i + 1; j < n; j++) x[i] -= aug[i][j] * x[j];
        x[i] /= aug[i][i];
    }
    return x;
}

// ═══════════════════════════════════════════════════════════
// Strategy: always include {p³, p², p, 1} as base.
// Then add 1-4 arithmetic terms from the candidate list.
// Check if max error < 0.5 on ALL 12 points.
// ═══════════════════════════════════════════════════════════

const base = ['p³', 'p²', 'p', '1'];
const arithmeticVars = Object.keys(vars).filter(v => !base.includes(v));

const rhs = allData.map(d => d.fpm1);
let found = false;

// Try adding 1 arithmetic term
console.log(`\n  Testing base + 1 arithmetic term (${arithmeticVars.length} combos)...`);
for (const v1 of arithmeticVars) {
    const names = [...base, v1];
    const A = allData.map(d => names.map(n => vars[n](d)));
    const sol = solve(A, rhs);
    if (!sol) continue;
    let maxErr = 0;
    for (let i = 0; i < allData.length; i++) {
        const vals = names.map(n => vars[n](allData[i]));
        let pred = vals.reduce((s, v, j) => s + sol[j] * v, 0);
        maxErr = Math.max(maxErr, Math.abs(pred - rhs[i]));
    }
    if (maxErr < 0.5) { console.log(`  ✅ FOUND: ${names.join(', ')} (maxErr=${maxErr.toFixed(4)})`); found = true; }
}

// Try adding 2 arithmetic terms
if (!found) {
    console.log(`\n  Testing base + 2 arithmetic terms...`);
    let count = 0;
    for (let i = 0; i < arithmeticVars.length; i++) {
        for (let j = i + 1; j < arithmeticVars.length; j++) {
            const names = [...base, arithmeticVars[i], arithmeticVars[j]];
            const A = allData.map(d => names.map(n => vars[n](d)));
            const sol = solve(A, rhs);
            if (!sol) continue;
            let maxErr = 0;
            for (let k = 0; k < allData.length; k++) {
                const vals = names.map(n => vars[n](allData[k]));
                let pred = vals.reduce((s, v, l) => s + sol[l] * v, 0);
                maxErr = Math.max(maxErr, Math.abs(pred - rhs[k]));
            }
            if (maxErr < 0.5) { console.log(`  ✅ FOUND: ${names.join(', ')} (maxErr=${maxErr.toFixed(4)})`); found = true; }
            count++;
        }
    }
    console.log(`  Tested ${count} combinations`);
}

// Try adding 3 arithmetic terms
if (!found) {
    console.log(`\n  Testing base + 3 arithmetic terms...`);
    let count = 0, best = Infinity, bestModel = '';
    for (let i = 0; i < arithmeticVars.length; i++) {
        for (let j = i + 1; j < arithmeticVars.length; j++) {
            for (let k = j + 1; k < arithmeticVars.length; k++) {
                const names = [...base, arithmeticVars[i], arithmeticVars[j], arithmeticVars[k]];
                const A = allData.map(d => names.map(n => vars[n](d)));
                const sol = solve(A, rhs);
                if (!sol) continue;
                let maxErr = 0;
                for (let l = 0; l < allData.length; l++) {
                    const vals = names.map(n => vars[n](allData[l]));
                    let pred = vals.reduce((s, v, m) => s + sol[m] * v, 0);
                    maxErr = Math.max(maxErr, Math.abs(pred - rhs[l]));
                }
                if (maxErr < 0.5) { 
                    console.log(`  ✅ FOUND: ${names.join(', ')} (maxErr=${maxErr.toFixed(4)})`);
                    // Print coefficients
                    for (let l = 0; l < names.length; l++) {
                        // Find fraction
                        const val = sol[l];
                        let frac = `${val.toFixed(6)}`;
                        for (const den of [1,2,3,4,5,6,7,8,10,12,15,16,20,24,30,32,48,60,64,120,128,192,240,256,384,480,768,960,1536,3840,7680,15360,30720,61440,122880]) {
                            const num = val * den;
                            if (Math.abs(num - Math.round(num)) < 0.0001) { frac = `${Math.round(num)}/${den}`; break; }
                        }
                        console.log(`    ${names[l]}: ${frac}`);
                    }
                    found = true;
                }
                if (maxErr < best) { best = maxErr; bestModel = names.join(', '); }
                count++;
            }
        }
    }
    if (!found) console.log(`  Best: ${bestModel} (maxErr=${best.toFixed(1)})`);
    console.log(`  Tested ${count} combinations`);
}

// Try adding 4 arithmetic terms  
if (!found) {
    console.log(`\n  Testing base + 4 arithmetic terms (top candidates only)...`);
    // Reduce search space: only use most promising variables
    const topVars = ['u','pu','u²','a','pa','ua','b','pb','ub','ab','pab','a²','pa²','b²','pb²','a³','b³','a²b','ab²'];
    let count = 0, best = Infinity, bestModel = '';
    for (let i = 0; i < topVars.length; i++) {
        for (let j = i+1; j < topVars.length; j++) {
            for (let k = j+1; k < topVars.length; k++) {
                for (let l = k+1; l < topVars.length; l++) {
                    const names = [...base, topVars[i], topVars[j], topVars[k], topVars[l]];
                    const A = allData.map(d => names.map(n => vars[n](d)));
                    const sol = solve(A, rhs);
                    if (!sol) continue;
                    let maxErr = 0;
                    for (let m = 0; m < allData.length; m++) {
                        const vals = names.map(n => vars[n](allData[m]));
                        let pred = vals.reduce((s, v, q) => s + sol[q] * v, 0);
                        maxErr = Math.max(maxErr, Math.abs(pred - rhs[m]));
                    }
                    if (maxErr < 0.5) {
                        console.log(`  ✅ FOUND: ${names.join(', ')} (maxErr=${maxErr.toFixed(4)})`);
                        for (let m = 0; m < names.length; m++) {
                            const val = sol[m];
                            let frac = `${val.toFixed(6)}`;
                            for (const den of [1,2,3,4,5,6,7,8,10,12,15,16,20,24,30,32,48,60,64,120,128,192,240,256,384,480,768,960,1536,3840,7680,15360,30720,61440,122880]) {
                                const num = val * den;
                                if (Math.abs(num - Math.round(num)) < 0.0001) { frac = `${Math.round(num)}/${den}`; break; }
                            }
                            console.log(`    ${names[m]}: ${frac}`);
                        }
                        found = true;
                    }
                    if (maxErr < best) { best = maxErr; bestModel = names.join(', '); }
                    count++;
                }
            }
        }
    }
    if (!found) console.log(`  Best: ${bestModel} (maxErr=${best.toFixed(1)})`);
    console.log(`  Tested ${count} combinations`);
}

if (!found) {
    console.log(`\n  Nenhum modelo simples encontrado.`);
    console.log(`  Pode ser necessário termos de grau > 3 em p, ou variáveis adicionais.`);
    
    // Print raw data for manual inspection
    console.log(`\n  Dados brutos para inspeção:`);
    console.log(`  ${'p'.padStart(3)} ${'a'.padStart(2)} ${'b'.padStart(2)} ${'u'.padStart(4)} ${'a²'.padStart(4)} ${'b²'.padStart(4)} ${'ab'.padStart(3)} ${'a³'.padStart(5)} ${'b³'.padStart(5)} ${'f/(p-1)'.padStart(8)}`);
    for (const d of allData) {
        console.log(`  ${String(d.p).padStart(3)} ${String(d.a).padStart(2)} ${String(d.b).padStart(2)} ${String(d.u).padStart(4)} ${String(d.a**2).padStart(4)} ${String(d.b**2).padStart(4)} ${String(d.a*d.b).padStart(3)} ${String(d.a**3).padStart(5)} ${String(d.b**3).padStart(5)} ${String(d.fpm1).padStart(8)}`);
    }
}
