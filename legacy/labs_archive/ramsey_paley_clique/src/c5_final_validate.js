#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// VALIDAÇÃO FINAL: Compute P_157 e validar fórmula degree-6
//
// Usar 16 pontos conhecidos para fit, validar em P_157
//
// P_157: 157 ≡ 5 (mod 8), a=11, b=6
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

// BigInt exact arithmetic (same as before)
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
    return v;
}

// Training data (16 points)
const trainData = [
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
    { p: 137, a: 11, b: 4, F: 1755 },
    { p: 149, a: 7, b: 10, F: 2100 },
];

function basis(d) {
    const a = d.a, b = d.b;
    return [
        1, a**2, a*b, b**2,
        a**4, a**3*b, a**2*b**2, a*b**3, b**4,
        a**6, a**5*b, a**4*b**2, a**3*b**3, a**2*b**4, a*b**5, b**6
    ];
}

// STEP 1: Fit on 16 training points
console.log(`  Fitting degree-6 polynomial on 16 training points...`);
const A = trainData.map(d => basis(d));
const b = trainData.map(d => d.F);
const sol = solveExact(A, b);

// STEP 2: Predict P_157
const [a157, b157] = gaussCanonical(157);
console.log(`\n  P_157: a=${a157}, b=${b157}, 157 ≡ ${157%8} (mod 8)`);

const pred157 = predict(sol, basis({ a: a157, b: b157 }));
const F_pred = Number(pred157[0]) / Number(pred157[1]);
const c5_pred = 157 * 156 * F_pred / 120;
console.log(`  PREVISÃO: F = ${F_pred}, c₅ = ${c5_pred}`);

// STEP 3: Compute brute force
console.log(`  Computing P_157 brute force...`);
const start = Date.now();
const { F: F_real, c5: c5_real } = computeC5(157);
console.log(`  COMPUTADO (${((Date.now()-start)/1000).toFixed(1)}s): F = ${F_real}, c₅ = ${c5_real}`);

const match = Math.abs(F_pred - F_real) < 0.5;
console.log(`\n  ═══════════════════════════════════════════════`);
if (match) {
    console.log(`  ✅ VALIDAÇÃO PASSOU! Fórmula degree-6 CONFIRMADA!`);
    console.log(`  F_pred = ${F_pred} = F_real = ${F_real}`);
    console.log(`  c₅_pred = ${c5_pred} = c₅_real = ${c5_real}`);
} else {
    console.log(`  ❌ FALHOU!`);
    console.log(`  F_pred = ${F_pred}, F_real = ${F_real}`);
    console.log(`  Diferença = ${F_pred - F_real}`);
}
console.log(`  ═══════════════════════════════════════════════\n`);

// Also try P_173 if time permits
const [a173, b173] = gaussCanonical(173);
if (a173) {
    console.log(`  P_173: a=${a173}, b=${b173}, 173 ≡ ${173%8} (mod 8)`);
    const pred173 = predict(sol, basis({ a: a173, b: b173 }));
    const F_pred173 = Number(pred173[0]) / Number(pred173[1]);
    console.log(`  PREVISÃO: F = ${F_pred173}`);
    
    console.log(`  Computing P_173...`);
    const start2 = Date.now();
    const { F: F173, c5: c5_173 } = computeC5(173);
    console.log(`  COMPUTADO (${((Date.now()-start2)/1000).toFixed(1)}s): F = ${F173}, c₅ = ${c5_173}`);
    
    const match2 = Math.abs(F_pred173 - F173) < 0.5;
    if (match2) {
        console.log(`  ✅ P_173 TAMBÉM CONFIRMADO!`);
    } else {
        console.log(`  ❌ P_173 falhou! Pred=${F_pred173}, Real=${F173}, Δ=${F_pred173-F173}`);
    }
}
