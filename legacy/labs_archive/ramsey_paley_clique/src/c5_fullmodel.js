#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: MODELO COMPLETO — Todos os monomiais até grau 3
//
// Os modelos parciais FALHARAM. O "inner" polynomial de c₅
// pode ter até 10 monomiais independentes em (p, u):
//
// Grau 0: 1
// Grau 1: p, u
// Grau 2: p², pu, u²
// Grau 3: p³, p²u, pu², u³
//
// 10 unknowns, 12 data points → overdetermined por 2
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
console.log(`  Computing full_sum for non-zero primes...`);
for (const p of [41, 53, 61, 73, 89, 97, 101]) {
    const start = Date.now();
    const full = computeC5Full(p);
    const [a, b] = gaussCanonical(p);
    const fpm1 = full / (p-1);
    const c5 = p * full / 122880;
    allData.push({ p, a, b, u: a*a-b*b, fpm1, c5 });
    console.log(`  P_${p} (${((Date.now()-start)/1000).toFixed(1)}s): f/(p-1)=${fpm1}, c₅=${c5}`);
}

// ═══════════════════════════════════════════════════════════
// Least squares with rational-like precision
// Model: f/(p-1) = Σ c_i × m_i(p, u)
// where m_i are all monomials p^j × u^k with j+k ≤ 3
// ═══════════════════════════════════════════════════════════

const monomials = [
    { name: 'p³', fn: (p, u) => p**3 },
    { name: 'p²u', fn: (p, u) => p**2 * u },
    { name: 'pu²', fn: (p, u) => p * u**2 },
    { name: 'u³', fn: (p, u) => u**3 },
    { name: 'p²', fn: (p, u) => p**2 },
    { name: 'pu', fn: (p, u) => p * u },
    { name: 'u²', fn: (p, u) => u**2 },
    { name: 'p', fn: (p, u) => p },
    { name: 'u', fn: (p, u) => u },
    { name: '1', fn: (p, u) => 1 },
];

// Use ONLY the 5 zero points + first 5 non-zero = 10 points for exact solve
// Then verify on remaining 2 (P_97, P_101)

console.log(`\n${'═'.repeat(70)}`);
console.log(`  MODELO COMPLETO: Todos os monomiais p^j·u^k com j+k ≤ 3`);
console.log(`  10 unknowns, 10 training points, 2 test points`);
console.log(`${'═'.repeat(70)}\n`);

const trainIdx = [0,1,2,3,4,5,6,7,8,9]; // p=5,13,17,29,37,41,53,61,73,89
const testIdx = [10, 11]; // p=97, 101

const A = trainIdx.map(i => monomials.map(m => m.fn(allData[i].p, allData[i].u)));
const b = trainIdx.map(i => allData[i].fpm1);

// Solve with Gaussian elimination using BigInt for exactness
function solveExactBigInt(A_in, b_in) {
    const n = A_in.length;
    // Work entirely in BigInt, no fractions needed until the end
    const M = A_in.map((row, i) => [...row.map(v => BigInt(Math.round(v))), BigInt(Math.round(b_in[i]))]);
    
    for (let col = 0; col < n; col++) {
        // Find pivot with largest absolute value
        let pivotRow = col;
        for (let row = col + 1; row < n; row++) {
            const abs_r = M[row][col] < 0n ? -M[row][col] : M[row][col];
            const abs_p = M[pivotRow][col] < 0n ? -M[pivotRow][col] : M[pivotRow][col];
            if (abs_r > abs_p) pivotRow = row;
        }
        [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
        
        if (M[col][col] === 0n) { console.log(`  Singular at col ${col}`); return null; }
        
        for (let row = col + 1; row < n; row++) {
            const factor = M[row][col];
            const pivot = M[col][col];
            for (let j = 0; j <= n; j++) {
                M[row][j] = pivot * M[row][j] - factor * M[col][j];
            }
            // Simplify row to prevent overflow
            let g = M[row][0] < 0n ? -M[row][0] : M[row][0];
            for (let j = 1; j <= n; j++) {
                const v = M[row][j] < 0n ? -M[row][j] : M[row][j];
                if (v > 0n) g = gcd(g, v);
            }
            if (g > 1n) for (let j = 0; j <= n; j++) M[row][j] /= g;
        }
    }
    
    // Back substitution: return [num, den] pairs
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        let num = M[i][n];
        let den = M[i][i];
        for (let j = i + 1; j < n; j++) {
            // num/den -= M[i][j] * x[j][0] / x[j][1]
            // = (num * x[j][1] - den * M[i][j] * x[j][0]) / (den * x[j][1])
            num = num * x[j][1] - den * M[i][j] * x[j][0];
            den = den * x[j][1];
            const g2 = gcd(num < 0n ? -num : num, den < 0n ? -den : den);
            if (g2 > 0n) { num /= g2; den /= g2; }
        }
        if (den < 0n) { num = -num; den = -den; }
        const g2 = gcd(num < 0n ? -num : num, den);
        x[i] = [num / g2, den / g2];
    }
    return x;
}

function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b > 0n) { [a, b] = [b, a % b]; } return a; }

const sol = solveExactBigInt(A, b);

if (sol) {
    console.log(`  Coeficientes (racionais exatos):\n`);
    for (let i = 0; i < monomials.length; i++) {
        const [n, d] = sol[i];
        const dec = Number(n) / Number(d);
        console.log(`    ${monomials[i].name.padEnd(5)} : ${n}/${d} = ${dec}`);
    }
    
    // Verify on ALL 12 data points
    console.log(`\n  Verificação:`);
    let allOk = true;
    for (let idx = 0; idx < allData.length; idx++) {
        const d = allData[idx];
        const vals = monomials.map(m => m.fn(d.p, d.u));
        let pred = 0;
        for (let i = 0; i < monomials.length; i++) {
            pred += Number(sol[i][0]) / Number(sol[i][1]) * vals[i];
        }
        const isTest = testIdx.includes(idx);
        const ok = Math.abs(pred - d.fpm1) < 0.5;
        if (!ok) allOk = false;
        const marker = isTest ? ' [TEST]' : ' [TRAIN]';
        console.log(`    P_${String(d.p).padStart(3)}: pred=${pred.toFixed(1).padStart(10)}, real=${String(d.fpm1).padStart(8)} ${ok ? '✅' : '❌'}${marker}`);
    }
    
    if (allOk) {
        console.log(`\n  ✅ MODELO COMPLETO FUNCIONA EM TODOS 12 PONTOS!`);
        
        // Find common denominator
        let lcmDen = 1n;
        for (const s of sol) lcmDen = lcm(lcmDen, s[1]);
        
        const intCoeffs = sol.map(s => Number(s[0] * (lcmDen / s[1])));
        
        console.log(`\n  Denominador comum: ${lcmDen}`);
        console.log(`  ${lcmDen} × f/(p-1) = `);
        for (let i = 0; i < monomials.length; i++) {
            if (intCoeffs[i] !== 0) {
                const sign = intCoeffs[i] > 0 ? '+' : '';
                console.log(`    ${sign}${intCoeffs[i]} × ${monomials[i].name}`);
            }
        }
        
        // Simplify
        let g2 = Math.abs(intCoeffs[0]);
        for (const c of intCoeffs) g2 = gcd_num(g2, Math.abs(c));
        g2 = gcd_num(g2, 122880 * Number(lcmDen));
        
        const simC = intCoeffs.map(c => c / g2);
        const D = 122880 * Number(lcmDen) / g2;
        
        console.log(`\n  GCD = ${g2}`);
        console.log(`\n  ┌──────────────────────────────────────────────────────────────┐`);
        console.log(`  │  c₅(P_p) = p(p-1)/${D} × f(p, a²-b²)                       │`);
        console.log(`  │                                                               │`);
        const terms = simC.map((c, i) => c !== 0 ? `${c > 0 && i > 0 ? '+' : ''}${c}·${monomials[i].name}` : '').filter(Boolean);
        console.log(`  │  f = ${terms.join(' ')}`);
        console.log(`  │                                                               │`);
        console.log(`  │  onde p = a² + b², a ímpar, b par                             │`);
        console.log(`  │  u = a² - b²                                                  │`);
        console.log(`  │  Custo: O(√p)                                                 │`);
        console.log(`  └──────────────────────────────────────────────────────────────┘`);
    } else {
        console.log(`\n  ❌ Modelo grau 3 insuficiente. Tentando grau 4...`);
        
        // Try degree 4 monomials
        const monomials4 = [
            ...monomials,
            { name: 'p⁴', fn: (p, u) => p**4 },
            { name: 'p³u', fn: (p, u) => p**3 * u },
            { name: 'p²u²', fn: (p, u) => p**2 * u**2 },
            { name: 'pu³', fn: (p, u) => p * u**3 },
            { name: 'u⁴', fn: (p, u) => u**4 },
        ];
        
        // 15 unknowns → need all 12 points + underdetermined
        // Actually: use 12 points to fit 12 unknowns
        // Pick a subset of 12 monomials
        
        // Best strategy: fit progressively
        // Start with all 12 data points and 12 monomials (remove lowest significance ones)
        
        // Actually let's just do: degree 4 without cross terms > 2 in u
        // {p⁴, p³, p²u, pu², u³, p³u, p²u², p², pu, u², p, u, 1}
        // That's 13 monomials. Too many for 12 points.
        
        // Use exactly 12: all of degree ≤ 3 (10) + p⁴ + p³u = 12
        const monomials12 = [
            { name: 'p⁴', fn: (p, u) => p**4 },
            { name: 'p³u', fn: (p, u) => p**3 * u },
            ...monomials
        ];
        
        console.log(`\n  Tentando 12 monomiais (grau ≤ 3 + p⁴ + p³u)...`);
        
        const A12 = allData.map(d => monomials12.map(m => m.fn(d.p, d.u)));
        const b12 = allData.map(d => d.fpm1);
        
        const sol12 = solveExactBigInt(A12, b12);
        
        if (sol12) {
            console.log(`  Coeficientes:`);
            for (let i = 0; i < monomials12.length; i++) {
                const [n, d] = sol12[i];
                if (n !== 0n) console.log(`    ${monomials12[i].name.padEnd(5)}: ${n}/${d} = ${Number(n)/Number(d)}`);
            }
            
            console.log(`\n  Verificação:`);
            let ok12 = true;
            for (const d of allData) {
                const vals = monomials12.map(m => m.fn(d.p, d.u));
                let pred = 0;
                for (let i = 0; i < monomials12.length; i++) {
                    pred += Number(sol12[i][0]) / Number(sol12[i][1]) * vals[i];
                }
                const ok = Math.abs(pred - d.fpm1) < 0.5;
                if (!ok) ok12 = false;
                console.log(`    P_${String(d.p).padStart(3)}: pred=${pred.toFixed(1)}, real=${d.fpm1} ${ok ? '✅' : '❌'}`);
            }
        }
    }
}

function lcm(a, b) { return a * b / gcd(a, b); }
function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }
