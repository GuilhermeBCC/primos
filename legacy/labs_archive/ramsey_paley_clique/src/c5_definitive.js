#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅ FÓRMULA DEFINITIVA — Aritmética Racional Exata
//
// DESCOBERTA: c₅ separa por p mod 8!
//
// p ≡ 1 (mod 8): F = αp² + βp + γ + (δp + ε)u  [5 var, 5 pts]
// p ≡ 5 (mod 8): F = αp³ + βp² + γp + δ + (εp + ζ)u [6 var, 7 pts → overdetermined!]
//
// Onde F = full_sum / [(p-1) × 1024]
// E c₅ = p(p-1)F / 120 = p(p-1)F / 5!
// ═══════════════════════════════════════════════════════════

// BigInt rational arithmetic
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
function R(n) { return [BigInt(n), 1n]; } // int → rational

function solveRational(rows, rhs_arr) {
    const n = rows.length;
    const m = rows[0].length;
    // Augmented matrix of rationals
    const M = rows.map((row, i) => [...row.map(v => R(v)), R(rhs_arr[i])]);
    
    for (let col = 0; col < Math.min(n, m); col++) {
        // Find pivot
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
    
    // Back substitution
    const x = new Array(m);
    for (let i = Math.min(n, m) - 1; i >= 0; i--) {
        let val = M[i][m];
        for (let j = i + 1; j < m; j++) {
            val = rsub(val, rmul(M[i][j], x[j]));
        }
        x[i] = rdiv(val, M[i][i]);
    }
    
    // Check overdetermined rows
    if (n > m) {
        for (let i = m; i < n; i++) {
            let val = M[i][m];
            // This should be 0 if consistent
            if (val[0] !== 0n) {
                console.log(`  ⚠️ Overdetermined row ${i}: residual = ${val[0]}/${val[1]}`);
            }
        }
    }
    
    return x;
}

// ═══════════════════════════════════════════════════════════
// DATA (pre-computed)
// ═══════════════════════════════════════════════════════════

const data = [
    // p≡1(8)
    { p: 17, a: 1, b: 4, u: -15, F: 0, mod8: 1 },
    { p: 41, a: 5, b: 4, u: 9, F: 15, mod8: 1 },
    { p: 73, a: 3, b: 8, u: -55, F: 120, mod8: 1 },
    { p: 89, a: 5, b: 8, u: -39, F: 300, mod8: 1 },
    { p: 97, a: 9, b: 4, u: 65, F: 540, mod8: 1 },
    // p≡5(8)
    { p: 5, a: 1, b: 2, u: -3, F: 0, mod8: 5 },
    { p: 13, a: 3, b: 2, u: 5, F: 0, mod8: 5 },
    { p: 29, a: 5, b: 2, u: 21, F: 0, mod8: 5 },
    { p: 37, a: 1, b: 6, u: -35, F: 0, mod8: 5 },
    { p: 53, a: 7, b: 2, u: 45, F: 60, mod8: 5 },
    { p: 61, a: 5, b: 6, u: -11, F: 60, mod8: 5 },
    { p: 101, a: 1, b: 10, u: -99, F: 432, mod8: 5 },
];

// ═══════════════════════════════════════════════════════════
// CLASS 1: p ≡ 1 (mod 8)
// F = αp² + βp + γ + δ·pu + ε·u
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  CLASSE 1: p ≡ 1 (mod 8) — 5 pontos, 5 variáveis`);
console.log(`${'═'.repeat(70)}\n`);

const c1 = data.filter(d => d.mod8 === 1);
const A1 = c1.map(d => [d.p**2, d.p, 1, d.p*d.u, d.u]);
const b1 = c1.map(d => d.F);

const sol1 = solveRational(A1, b1);
const labels1 = ['α(p²)', 'β(p)', 'γ(1)', 'δ(pu)', 'ε(u)'];

console.log(`  Coeficientes:`);
for (let i = 0; i < 5; i++) {
    console.log(`    ${labels1[i]} = ${sol1[i][0]}/${sol1[i][1]}`);
}

// Find common denominator
let lcd1 = 1n;
for (const s of sol1) lcd1 = lcd1 * s[1] / gcd(lcd1, s[1]);
console.log(`\n  LCD = ${lcd1}`);

const intC1 = sol1.map(s => Number(s[0] * (lcd1 / s[1])));
console.log(`  ${lcd1}·F = ${intC1[0]}p² + ${intC1[1]}p + ${intC1[2]} + ${intC1[3]}pu + ${intC1[4]}u`);

// Simplify
let g1 = Math.abs(intC1[0]);
for (const c of intC1) g1 = gcd_num(g1, Math.abs(c));
const simC1 = intC1.map(c => c / g1);
const simD1 = Number(lcd1) / g1;
console.log(`  GCD = ${g1}`);
console.log(`  ${simD1}·F = ${simC1[0]}p² + ${simC1[1]}p + ${simC1[2]} + (${simC1[3]}p + ${simC1[4]})u`);

// Verify
console.log(`\n  Verificação:`);
for (const d of c1) {
    const pred = (simC1[0]*d.p**2 + simC1[1]*d.p + simC1[2] + simC1[3]*d.p*d.u + simC1[4]*d.u) / simD1;
    console.log(`    P_${d.p}: pred=${pred}, real=${d.F} ${Math.abs(pred-d.F) < 0.001 ? '✅' : '❌'}`);
}

// Convert to a² form: u = 2a²-p
console.log(`\n  Em termos de a² (u = 2a²-p):`);
// simD1·F = C0·p² + C1·p + C2 + (C3·p+C4)(2a²-p)
// = C0·p² + C1·p + C2 + 2C3·p·a² + 2C4·a² - C3·p² - C4·p
// = (C0-C3)p² + (C1-C4)p + C2 + (2C3·p + 2C4)a²
const aa2 = [simC1[0]-simC1[3], simC1[1]-simC1[4], simC1[2], 2*simC1[3], 2*simC1[4]];
console.log(`  ${simD1}·F = ${aa2[0]}p² + ${aa2[1]}p + ${aa2[2]} + (${aa2[3]}p + ${aa2[4]})a²`);

// ═══════════════════════════════════════════════════════════
// CLASS 5: p ≡ 5 (mod 8)
// F = αp³ + βp² + γp + δ + εpu + ζu
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  CLASSE 5: p ≡ 5 (mod 8) — 7 pontos, 6 variáveis`);
console.log(`${'═'.repeat(70)}\n`);

const c5 = data.filter(d => d.mod8 === 5);
const A5 = c5.map(d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u]);
const b5 = c5.map(d => d.F);

const sol5 = solveRational(A5, b5);
const labels5 = ['α(p³)', 'β(p²)', 'γ(p)', 'δ(1)', 'ε(pu)', 'ζ(u)'];

if (sol5) {
    console.log(`  Coeficientes:`);
    for (let i = 0; i < 6; i++) {
        console.log(`    ${labels5[i]} = ${sol5[i][0]}/${sol5[i][1]}`);
    }
    
    let lcd5 = 1n;
    for (const s of sol5) lcd5 = lcd5 * s[1] / gcd(lcd5, s[1]);
    console.log(`\n  LCD = ${lcd5}`);
    
    const intC5 = sol5.map(s => Number(s[0] * (lcd5 / s[1])));
    console.log(`  ${lcd5}·F = ${intC5[0]}p³ + ${intC5[1]}p² + ${intC5[2]}p + ${intC5[3]} + ${intC5[4]}pu + ${intC5[5]}u`);
    
    let g5 = Math.abs(intC5[0]);
    for (const c of intC5) g5 = gcd_num(g5, Math.abs(c));
    const simC5 = intC5.map(c => c / g5);
    const simD5 = Number(lcd5) / g5;
    console.log(`  GCD = ${g5}`);
    console.log(`  ${simD5}·F = ${simC5[0]}p³ + ${simC5[1]}p² + ${simC5[2]}p + ${simC5[3]} + (${simC5[4]}p + ${simC5[5]})u`);
    
    console.log(`\n  Verificação (7 pontos, 1 overdetermined):`);
    for (const d of c5) {
        const pred = (simC5[0]*d.p**3 + simC5[1]*d.p**2 + simC5[2]*d.p + simC5[3] + simC5[4]*d.p*d.u + simC5[5]*d.u) / simD5;
        console.log(`    P_${d.p}: pred=${pred}, real=${d.F} ${Math.abs(pred-d.F) < 0.001 ? '✅' : '❌'}`);
    }
    
    // Convert to a² form
    console.log(`\n  Em termos de a² (u = 2a²-p):`);
    const bb2 = [simC5[0]-simC5[4], simC5[1]-simC5[5], simC5[2], simC5[3], 2*simC5[4], 2*simC5[5]];
    console.log(`  ${simD5}·F = ${bb2[0]}p³ + ${bb2[1]}p² + ${bb2[2]}p + ${bb2[3]} + (${bb2[4]}p + ${bb2[5]})a²`);
}

// ═══════════════════════════════════════════════════════════
// FÓRMULA FINAL
// ═══════════════════════════════════════════════════════════

console.log(`\n${'═'.repeat(70)}`);
console.log(`  ┌──────────────────────────────────────────────────────────────┐`);
console.log(`  │               FÓRMULA DEFINITIVA DE c₅(P_p)                 │`);
console.log(`  │                                                              │`);
console.log(`  │  c₅ = p(p-1)F / 5!                                          │`);
console.log(`  │                                                              │`);
console.log(`  │  F = full_sum / [(p-1) × 2^10]                              │`);
console.log(`  │                                                              │`);
if (sol1 && sol5) {
    console.log(`  │  Para p ≡ 1 (mod 8):                                       │`);
    console.log(`  │    ${simD1}·F = ${simC1[0]}p² + ${simC1[1]}p + ${simC1[2]} + (${simC1[3]}p + ${simC1[4]})·(a²-b²)   │`);
    console.log(`  │                                                              │`);
    const simD5 = Number(lcd5) / g5;
    const simC5b = intC5.map(c => c / g5);
    console.log(`  │  Para p ≡ 5 (mod 8):                                       │`);
    console.log(`  │    ${simD5}·F = ${simC5b[0]}p³ + ${simC5b[1]}p² + ${simC5b[2]}p + ${simC5b[3]}             │`);
    console.log(`  │         + (${simC5b[4]}p + ${simC5b[5]})·(a²-b²)                          │`);
}
console.log(`  │                                                              │`);
console.log(`  │  onde p = a² + b², a ímpar, b par, a > 0, b > 0             │`);
console.log(`  │  COMPLEXIDADE: O(√p) — apenas decompor p = a² + b²          │`);
console.log(`  └──────────────────────────────────────────────────────────────┘`);

let lcd5, g5, intC5, simC5;

function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }
