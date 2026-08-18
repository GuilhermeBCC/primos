#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅ FÓRMULA CORRETA: Modelo com (a²-b²)²
//
// O modelo linear em u = (a²-b²) FALHOU para P_101.
// Novo modelo: full_sum/(p-1) = P(p) + Q(p)·u + R·u²
//
// Dado que c₅=0 implica full_sum=0, temos 5 zeros + 7 não-zeros
// = 12 data points para 7 unknowns (overdetermined → validação!)
//
// Modelo: f(p) = αp³ + βp² + γp + δ + (εp + ζ)·u + η·u²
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

// Least squares solver using normal equations with exact BigInt rational arithmetic
function solveLSRational(A, b) {
    const m = A.length, n = A[0].length;
    // Build normal equations: (AᵗA)x = Aᵗb using BigInt
    const AtA = [];
    const Atb = [];
    for (let i = 0; i < n; i++) {
        AtA.push([]);
        let sum = 0n;
        for (let k = 0; k < m; k++) sum += BigInt(A[k][i]) * BigInt(b[k]);
        Atb.push(sum);
        for (let j = 0; j < n; j++) {
            let s = 0n;
            for (let k = 0; k < m; k++) s += BigInt(A[k][i]) * BigInt(A[k][j]);
            AtA[i].push(s);
        }
    }
    
    // Gaussian elimination on augmented matrix with BigInt (exact!)
    const aug = AtA.map((row, i) => [...row, Atb[i]]);
    for (let col = 0; col < n; col++) {
        let pivotRow = col;
        for (let row = col + 1; row < n; row++) {
            if (aug[row][col] > aug[pivotRow][col]) pivotRow = row;
        }
        [aug[col], aug[pivotRow]] = [aug[pivotRow], aug[col]];
        
        for (let row = col + 1; row < n; row++) {
            // Scale rows to avoid fractions: row = row * pivot - (row[col]/pivot[col]) * pivotRow
            // Actually use: newRow = aug[col][col] * aug[row] - aug[row][col] * aug[col]
            const factor = aug[row][col];
            const pivot = aug[col][col];
            for (let j = col; j <= n; j++) {
                aug[row][j] = pivot * aug[row][j] - factor * aug[col][j];
            }
        }
    }
    
    // Back substitution: x[i] = [num, den] rational
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        let num = aug[i][n];
        for (let j = i + 1; j < n; j++) {
            num = num * x[j][1] - aug[i][j] * x[j][0];
        }
        const den = aug[i][i] * (i < n - 1 ? x.slice(i+1).reduce((p, v) => p * v[1], 1n) : 1n);
        // Simplify
        const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while(b) { [a,b] = [b,a%b]; } return a; };
        const g = gcd(num < 0n ? -num : num, den < 0n ? -den : den);
        let nn = num / g, dd = den / g;
        if (dd < 0n) { nn = -nn; dd = -dd; }
        x[i] = [nn, dd];
    }
    return x;
}

// Simpler solver: direct Gaussian elimination with rational fractions
function solveGauss(A_in, b_in) {
    const n = A_in.length;
    // [num, den] representation
    const A = A_in.map((row, i) => [...row.map(v => [BigInt(v), 1n]), [BigInt(b_in[i]), 1n]]);
    
    const mul = (a, b) => [a[0]*b[0], a[1]*b[1]];
    const sub = (a, b) => [a[0]*b[1] - b[0]*a[1], a[1]*b[1]];
    const div = (a, b) => [a[0]*b[1], a[1]*b[0]];
    const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while(b) { [a,b] = [b,a%b]; } return a; };
    const simplify = (r) => { 
        if (r[0] === 0n) return [0n, 1n]; 
        const g = gcd(r[0] < 0n ? -r[0] : r[0], r[1] < 0n ? -r[1] : r[1]); 
        let [nn, dd] = [r[0]/g, r[1]/g]; 
        if (dd < 0n) { nn = -nn; dd = -dd; } 
        return [nn, dd]; 
    };
    
    for (let col = 0; col < n; col++) {
        // Find non-zero pivot
        let pivotRow = -1;
        for (let row = col; row < n; row++) {
            if (A[row][col][0] !== 0n) { pivotRow = row; break; }
        }
        if (pivotRow === -1) return null;
        [A[col], A[pivotRow]] = [A[pivotRow], A[col]];
        
        for (let row = col + 1; row < n; row++) {
            const factor = simplify(div(A[row][col], A[col][col]));
            for (let j = col; j <= n; j++) {
                A[row][j] = simplify(sub(A[row][j], mul(factor, A[col][j])));
            }
        }
    }
    
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        let sum = A[i][n];
        for (let j = i + 1; j < n; j++) {
            sum = simplify(sub(sum, mul(A[i][j], x[j])));
        }
        x[i] = simplify(div(sum, A[i][i]));
    }
    return x;
}

// ═══════════════════════════════════════════════════════════
// Collect ALL data: primes with c₅=0 AND c₅>0
// ═══════════════════════════════════════════════════════════

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║  c₅ = p(p-1)/D × [P(p) + Q(p)·u + R·u²]   u = a²-b²                ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

const allData = [];

// Primes with c₅ = 0: full_sum/(p-1) = 0
for (const p of [5, 13, 17, 29, 37]) {
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    allData.push({ p, a, b, u, fpm1: 0, c5: 0 });
    console.log(`  P_${String(p).padStart(3)}: a=${a}, b=${b}, u=${String(u).padStart(4)}, f/(p-1)=0 (c₅=0)`);
}

// Primes with c₅ > 0: compute full_sum
for (const p of [41, 53, 61, 73, 89, 97, 101]) {
    const start = Date.now();
    const full = computeC5Full(p);
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    const fpm1 = full / (p - 1);
    const c5 = p * full / 122880;
    const elapsed = ((Date.now()-start)/1000).toFixed(1);
    allData.push({ p, a, b, u, fpm1, c5 });
    console.log(`  P_${String(p).padStart(3)} (${elapsed}s): a=${a}, b=${b}, u=${String(u).padStart(4)}, f/(p-1)=${fpm1}, c₅=${c5}`);
}

console.log(`\n  Total: ${allData.length} data points\n`);

// ═══════════════════════════════════════════════════════════
// Modelo: f/(p-1) = αp³ + βp² + γp + δ + (εp + ζ)u + ηu²
// 7 unknowns, 12 data points → overdetermined
// Use least squares (or just pick 7 and verify on rest)
// ═══════════════════════════════════════════════════════════

// Build the design matrix
const designFull = allData.map(d => [
    d.p**3, d.p**2, d.p, 1,
    d.u * d.p, d.u, d.u * d.u
]);
const rhs = allData.map(d => d.fpm1);

// Use first 7 points (5 zeros + 2 non-zeros) to solve exactly
// Actually, let's use 7 specific points that span the space well:
// Use all 5 zeros + first 2 non-zeros
const indices7a = [0, 1, 2, 3, 4, 5, 6]; // p=5,13,17,29,37,41,53
const A7a = indices7a.map(i => designFull[i]);
const b7a = indices7a.map(i => rhs[i]);

console.log(`  Solver A: usando primeiros 7 (5 zeros + 2 non-zero)...`);
const sol7a = solveGauss(A7a, b7a);
if (sol7a) {
    const labels = ['α(p³)', 'β(p²)', 'γ(p)', 'δ', 'ε(up)', 'ζ(u)', 'η(u²)'];
    console.log(`  Coeficientes:`);
    for (let i = 0; i < 7; i++) {
        console.log(`    ${labels[i]} = ${sol7a[i][0]}/${sol7a[i][1]} = ${Number(sol7a[i][0])/Number(sol7a[i][1])}`);
    }
    
    console.log(`\n  Verificação em TODOS 12 pontos:`);
    let allOk = true;
    for (const d of allData) {
        const vals = [d.p**3, d.p**2, d.p, 1, d.u*d.p, d.u, d.u*d.u];
        let pred = 0;
        for (let i = 0; i < 7; i++) pred += Number(sol7a[i][0])/Number(sol7a[i][1]) * vals[i];
        const ok = Math.abs(pred - d.fpm1) < 0.5;
        if (!ok) allOk = false;
        console.log(`    P_${String(d.p).padStart(3)}: pred=${pred.toFixed(1)}, real=${d.fpm1} ${ok ? '✅' : '❌'}`);
    }
    
    if (!allOk) {
        console.log(`\n  ❌ Modelo com u² falha. Tentando com mais termos...`);
    }
}

// ═══════════════════════════════════════════════════════════
// Modelo B: f/(p-1) = αp⁴ + βp³ + γp² + δp + ε + (ζp + η)u + θu²
// 8 unknowns, 12 data points
// ═══════════════════════════════════════════════════════════

console.log(`\n  Solver B: modelo com p⁴ + u²...`);
const designB = allData.map(d => [
    d.p**4, d.p**3, d.p**2, d.p, 1,
    d.u * d.p, d.u, d.u * d.u
]);
const indicesB = [0, 1, 2, 3, 4, 5, 6, 7]; // 8 points
const AB = indicesB.map(i => designB[i]);
const bB = indicesB.map(i => rhs[i]);

const solB = solveGauss(AB, bB);
if (solB) {
    const labels = ['α(p⁴)', 'β(p³)', 'γ(p²)', 'δ(p)', 'ε', 'ζ(up)', 'η(u)', 'θ(u²)'];
    console.log(`  Coeficientes:`);
    for (let i = 0; i < 8; i++) {
        console.log(`    ${labels[i]} = ${solB[i][0]}/${solB[i][1]} = ${Number(solB[i][0])/Number(solB[i][1])}`);
    }
    
    console.log(`\n  Verificação em TODOS 12 pontos:`);
    let allOkB = true;
    for (const d of allData) {
        const vals = [d.p**4, d.p**3, d.p**2, d.p, 1, d.u*d.p, d.u, d.u*d.u];
        let pred = 0;
        for (let i = 0; i < 8; i++) pred += Number(solB[i][0])/Number(solB[i][1]) * vals[i];
        const ok = Math.abs(pred - d.fpm1) < 0.5;
        if (!ok) allOkB = false;
        console.log(`    P_${String(d.p).padStart(3)}: pred=${pred.toFixed(1)}, real=${d.fpm1} ${ok ? '✅' : '❌'}`);
    }
    
    if (allOkB) {
        console.log(`\n  ✅ MODELO B FUNCIONA!`);
        
        // c₅ formula
        console.log(`\n  c₅ = p(p-1)/122880 × [αp⁴ + βp³ + γp² + δp + ε + (ζp+η)u + θu²]`);
        
        // Find common denominator
        let lcmDen = 1n;
        const bigGcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while(b) { [a,b] = [b,a%b]; } return a; };
        const bigLcm = (a, b) => a * b / bigGcd(a, b);
        for (const s of solB) lcmDen = bigLcm(lcmDen, s[1]);
        console.log(`  Denominador comum: ${lcmDen}`);
        
        const intC = solB.map(s => Number(s[0] * (lcmDen / s[1])));
        console.log(`  ${lcmDen} × f/(p-1) = ${intC[0]}p⁴ + ${intC[1]}p³ + ${intC[2]}p² + ${intC[3]}p + ${intC[4]} + (${intC[5]}p + ${intC[6]})u + ${intC[7]}u²`);
        
        // GCD of all coefficients and 122880*lcmDen
        let g = Math.abs(intC[0]);
        for (const c of intC) g = gcd_num(g, Math.abs(c));
        g = gcd_num(g, 122880 * Number(lcmDen));
        console.log(`  GCD = ${g}`);
        const simC = intC.map(c => c / g);
        const simD = 122880 * Number(lcmDen) / g;
        
        console.log(`\n  ┌──────────────────────────────────────────────────────────────┐`);
        console.log(`  │  c₅ = p(p-1)/${simD} × [${simC[0]}p⁴ + ${simC[1]}p³ + ${simC[2]}p² + ${simC[3]}p + ${simC[4]}`);
        console.log(`  │       + (${simC[5]}p + ${simC[6]})(a²-b²) + ${simC[7]}(a²-b²)²]`);
        console.log(`  └──────────────────────────────────────────────────────────────┘`);
        
        // Convert to a² form: u = 2a²-p, u² = 4a⁴-4a²p+p²
        console.log(`\n  Em termos de a² (usando u = 2a²-p):`);
        // Expand: (ζp+η)(2a²-p) + θ(2a²-p)²
        // = 2ζpa² + 2ηa² - ζp² - ηp + θ(4a⁴ - 4a²p + p²)
        // = 4θa⁴ + (2ζp + 2η - 4θp)a² + (-ζp² - ηp + θp²)
        // = 4θa⁴ + 2(ζ-2θ)pa² + 2ηa² + (θ-ζ)p² - ηp
        // Pure p part: αp⁴ + βp³ + (γ+θ-ζ)p² + (δ-η)p + ε
        // a² part: [2(ζ-2θ)p + 2η]a²
        // a⁴ part: 4θa⁴
    }
}

function gcd_num(a, b) { a = Math.abs(a); b = Math.abs(b); while(b) { [a,b] = [b, a%b]; } return a; }

// ═══════════════════════════════════════════════════════════
// Modelo C: mais simples. Talvez u² + u·p²?
// f/(p-1) = αp³ + βp² + γp + δ + (εp² + ζp + η)u + θu²
// 8 unknowns
// ═══════════════════════════════════════════════════════════

console.log(`\n  Solver C: modelo αp³+βp²+γp+δ + (εp²+ζp+η)u + θu²...`);
const designC = allData.map(d => [
    d.p**3, d.p**2, d.p, 1,
    d.u * d.p**2, d.u * d.p, d.u, d.u * d.u
]);
const indicesC = [0, 1, 2, 3, 4, 5, 6, 7];
const AC = indicesC.map(i => designC[i]);
const bC = indicesC.map(i => rhs[i]);

const solC = solveGauss(AC, bC);
if (solC) {
    const labels = ['α(p³)', 'β(p²)', 'γ(p)', 'δ', 'ε(up²)', 'ζ(up)', 'η(u)', 'θ(u²)'];
    console.log(`  Coeficientes:`);
    for (let i = 0; i < 8; i++) {
        console.log(`    ${labels[i]} = ${solC[i][0]}/${solC[i][1]} = ${Number(solC[i][0])/Number(solC[i][1])}`);
    }
    
    console.log(`\n  Verificação em TODOS 12 pontos:`);
    let allOkC = true;
    for (const d of allData) {
        const vals = [d.p**3, d.p**2, d.p, 1, d.u*d.p**2, d.u*d.p, d.u, d.u*d.u];
        let pred = 0;
        for (let i = 0; i < 8; i++) pred += Number(solC[i][0])/Number(solC[i][1]) * vals[i];
        const ok = Math.abs(pred - d.fpm1) < 0.5;
        if (!ok) allOkC = false;
        console.log(`    P_${String(d.p).padStart(3)}: pred=${pred.toFixed(1)}, real=${d.fpm1} ${ok ? '✅' : '❌'}`);
    }
    if (allOkC) console.log(`\n  ✅ MODELO C FUNCIONA!`);
}
