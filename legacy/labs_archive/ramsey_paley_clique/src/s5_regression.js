#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// S₅ FÓRMULA: Regressão polinomial em (a, b)
//
// Dados até agora sugerem que S₅/(p-1) é uma função
// de a e b separadamente, não apenas de a²-b².
//
// Para c₄: S₄/(p-1) = 2(a²-b²) — grau 2 em a,b
// Para c₅: S₅/(p-1) = ??? — provavelmente grau 3 em a,b
//
// Base de monomiais para grau ≤ 5 em a,b (a ímpar, b par):
//   a, b, a³, a²b, ab², b³, a⁵, a⁴b, ..., b⁵
// (TODAS devem ter paridade correta: S₅/(p-1) pode ser par ou ímpar)
//
// Mas como a é sempre ímpar e b sempre par, e S₅ é inteiro,
// os monomiais relevantes devem combinar potências de a e b
// de forma a dar inteiro.
//
// Tentativa: S₅/(p-1) = αa⁴ + βa²b² + γb⁴ + δa²(a²+b²) + ...
// Mas a² + b² = p, então termos com p estão incluídos.
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeS5(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    
    let S5 = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                for (let e = 1; e < p; e++) {
                    if (e === b || e === c || e === d) continue;
                    S5 += chi(b)*chi(c)*chi(d)*chi(e)*chi(b-c)*chi(b-d)*chi(b-e)*chi(c-d)*chi(c-e)*chi(d-e);
                }
            }
        }
    return S5;
}

function computeFullSum5(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    
    let full = 0, S5 = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                for (let e = 1; e < p; e++) {
                    if (e === b || e === c || e === d) continue;
                    const cb = chi(b), cc = chi(c), cd = chi(d), ce = chi(e);
                    const cbc = chi(b-c), cbd = chi(b-d), cbe = chi(b-e);
                    const ccd = chi(c-d), cce = chi(c-e), cde = chi(d-e);
                    full += (1+cb)*(1+cc)*(1+cd)*(1+ce)*(1+cbc)*(1+cbd)*(1+cbe)*(1+ccd)*(1+cce)*(1+cde);
                    S5 += cb*cc*cd*ce*cbc*cbd*cbe*ccd*cce*cde;
                }
            }
        }
    return { full, S5 };
}

// Gather data for more primes
const primes = [41, 53, 61, 73, 89, 97];
const data = [];

console.log(`  Computando S₅ e full_sum para ${primes.length} primos...\n`);

for (const p of primes) {
    const start = Date.now();
    const { full, S5 } = computeFullSum5(p);
    const [a, b] = gaussCanonical(p);
    const T0 = (p-1)*(p-2)*(p-3)*(p-4);
    const c5 = p * full / (120 * 1024);
    const elapsed = ((Date.now() - start) / 1000).toFixed(1);
    data.push({ p, a, b, S5, full, T0, c5 });
    console.log(`  P_${p} (${elapsed}s): a=${a}, b=${b}, S₅=${S5}, c₅=${c5}`);
}

console.log(`\n${'═'.repeat(70)}`);
console.log(`  REGRESSÃO: S₅/(p-1) = f(a, b, p)`);
console.log(`${'═'.repeat(70)}\n`);

// The poly_part (= (full - S5)/(p-1)) should be a polynomial in p.
// Let me first find this polynomial.

console.log(`  poly_part = (full_sum - S₅)/(p-1):`);
for (const d of data) {
    d.polyPart = (d.full - d.S5) / (d.p - 1);
    console.log(`    P_${d.p}: poly = ${d.polyPart}`);
}

// Fit poly_part as polynomial in p: poly = Ap⁴ + Bp³ + Cp² + Dp + E
// 5 unknowns, 6 data points — overdetermined (good for verification)
function solveLS(A, b) {
    // A is m×n matrix (m ≥ n), solve via normal equations: (AᵗA)x = Aᵗb
    const m = A.length, n = A[0].length;
    const AtA = Array.from({length: n}, (_, i) => 
        Array.from({length: n}, (_, j) => 
            A.reduce((s, row) => s + row[i] * row[j], 0)
        )
    );
    const Atb = Array.from({length: n}, (_, i) => 
        A.reduce((s, row, k) => s + row[i] * b[k], 0)
    );
    
    // Gaussian elimination on augmented matrix [AtA | Atb]
    const aug = AtA.map((row, i) => [...row, Atb[i]]);
    for (let col = 0; col < n; col++) {
        let maxRow = col;
        for (let row = col + 1; row < n; row++)
            if (Math.abs(aug[row][col]) > Math.abs(aug[maxRow][col])) maxRow = row;
        [aug[col], aug[maxRow]] = [aug[maxRow], aug[col]];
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

// Fit poly_part = Ap³ + Bp² + Cp + D (degree 3 in p)
const polyA = data.map(d => [d.p**3, d.p**2, d.p, 1]);
const polyB = data.map(d => d.polyPart);
const polySol = solveLS(polyA, polyB);
console.log(`\n  poly_part ≈ ${polySol[0].toFixed(6)}p³ + ${polySol[1].toFixed(6)}p² + ${polySol[2].toFixed(6)}p + ${polySol[3].toFixed(6)}`);

for (const d of data) {
    const pred = polySol[0]*d.p**3 + polySol[1]*d.p**2 + polySol[2]*d.p + polySol[3];
    console.log(`    P_${d.p}: pred = ${pred.toFixed(2)}, real = ${d.polyPart}, ${Math.abs(pred - d.polyPart) < 0.5 ? '✅' : `❌ (diff=${(pred-d.polyPart).toFixed(2)})`}`);
}

// Now for S₅/(p-1): try polynomial in (a, b) including mixed terms
// Basis: {a⁴, a³b, a²b², ab³, b⁴, a², b², ab, 1}
// But a is odd, b is even; S₅/(p-1) has specific parity.
// Let me just try all monomials up to degree 4 and see what works.

console.log(`\n  S₅/(p-1) = f(a, b): Regressão com monomiais`);

// Try: S₅/(p-1) = c₁·a³b + c₂·ab³ + c₃·ab (degree 4 with odd × odd... 
// Wait. a is odd, b is even. a^m·b^n where m+n total...
// S₅/(p-1) must be rational, and looking at values: 666, 4410, -1254, -7590, -6630, ...
// Let me check S₅/(p-1)/6:
console.log(`\n  S₅/(p-1)/6:`);
for (const d of data) {
    console.log(`    P_${d.p} (a=${d.a},b=${d.b}): ${d.S5/(d.p-1)/6}`);
}
// 666/6 = 111, 4410/6 = 735, -1254/6 = -209, -7590/6 = -1265, -6630/6 = -1105
// 111, 735, -209, -1265, -1105

// Try S₅/(p-1)/2:
console.log(`\n  S₅/(p-1)/2:`);
for (const d of data) {
    const val = d.S5/(d.p-1)/2;
    console.log(`    P_${d.p} (a=${d.a},b=${d.b}): ${val}`);
}
// 333, 2205, -627, -3795, -3315

// Let me try a basis that includes p explicitly:
// S₅/(p-1) = α·(a²-b²)·p + β·(a²-b²) + γ·(a²-b²)³/p
// Or simply: S₅/(p-1) = α(a²-b²)·p + β(a²-b²)

console.log(`\n  Tentando S₅/(p-1) = α·(a²-b²)·p + β·(a²-b²):`);
const uv = data.map(d => d.a*d.a - d.b*d.b);
const yv = data.map(d => d.S5 / (d.p - 1));
// y = u·(αp + β), so y/u = αp + β
console.log(`  S₅/[(p-1)(a²-b²)]:`);
for (let i = 0; i < data.length; i++) {
    if (uv[i] !== 0) {
        const ratio = yv[i] / uv[i];
        console.log(`    P_${data[i].p}: u=${uv[i]}, ratio = ${ratio}, p²/4 = ${data[i].p**2/4}`);
    }
}

// Let me look at this differently.
// For c₄: S₄ = 2(p-1)(a²-b²)
// For c₅: S₅ = (p-1) × ???
// The "???" should involve a and b. Let me compute S₅/(p-1) / (a²-b²):
console.log(`\n  S₅/[(p-1)(a²-b²)]:`);
for (const d of data) {
    const u = d.a*d.a - d.b*d.b;
    const ratio = d.S5 / ((d.p-1) * u);
    // Also check ratio against linear/quadratic in p:
    console.log(`    P_${d.p}: a²-b²=${u}, S₅/[(p-1)u] = ${ratio.toFixed(4)}, p-? ≈ ${ratio}`);
}

// Maybe S₅ = (p-1)(a²-b²) × g(p)?
// Let me check if g(p) is linear in p:
console.log(`\n  g(p) = S₅/[(p-1)(a²-b²)]: linear in p?`);
const gData = data.map(d => {
    const u = d.a*d.a - d.b*d.b;
    return { p: d.p, g: d.S5 / ((d.p-1) * u) };
});
// If g = αp + β: 2 unknowns, 6 data points
const gA = gData.map(d => [d.p, 1]);
const gB = gData.map(d => d.g);
const gSol = solveLS(gA, gB);
console.log(`  g(p) ≈ ${gSol[0].toFixed(6)}p + ${gSol[1].toFixed(6)}`);
for (const d of gData) {
    const pred = gSol[0]*d.p + gSol[1];
    console.log(`    P_${d.p}: pred = ${pred.toFixed(2)}, real = ${d.g.toFixed(4)} ${Math.abs(pred - d.g) < 0.5 ? '✅' : '❌'}`);
}

// Maybe g(p) is quadratic:
const gA2 = gData.map(d => [d.p**2, d.p, 1]);
const gSol2 = solveLS(gA2, gB);
console.log(`\n  g(p) ≈ ${gSol2[0].toFixed(6)}p² + ${gSol2[1].toFixed(6)}p + ${gSol2[2].toFixed(6)}`);
for (const d of gData) {
    const pred = gSol2[0]*d.p**2 + gSol2[1]*d.p + gSol2[2];
    console.log(`    P_${d.p}: pred = ${pred.toFixed(4)}, real = ${d.g.toFixed(4)} ${Math.abs(pred - d.g) < 0.5 ? '✅' : '❌'}`);
}

// Maybe it depends on BOTH u = a²-b² AND p = a²+b²
// S₅/(p-1) = u × (αp + β) + u³ × γ  
// Or S₅/(p-1) = α·u·p² + β·u·p + γ·u + δ·u³
console.log(`\n  Tentando S₅/(p-1) = α·u·p + β·u + γ·u³:`);
const sA3 = data.map(d => {
    const u = d.a**2 - d.b**2;
    return [u * d.p, u, u**3];
});
const sB3 = data.map(d => d.S5 / (d.p - 1));
const sSol3 = solveLS(sA3, sB3);
console.log(`  α=${sSol3[0].toFixed(6)}, β=${sSol3[1].toFixed(6)}, γ=${sSol3[2].toFixed(6)}`);
for (let i = 0; i < data.length; i++) {
    const u = data[i].a**2 - data[i].b**2;
    const pred = sSol3[0]*u*data[i].p + sSol3[1]*u + sSol3[2]*u**3;
    const real = data[i].S5 / (data[i].p - 1);
    console.log(`    P_${data[i].p}: pred = ${pred.toFixed(2)}, real = ${real} ${Math.abs(pred - real) < 0.5 ? '✅' : '❌'}`);
}

// Maybe simply S₅/(p-1) = 2(a²-b²)(a²-b²+something)
// Let me try: S₅/(p-1) = 2u·(αu + β)
// = 2αu² + 2βu
console.log(`\n  Tentando S₅/(p-1) = 2(a²-b²)·f onde f é polinomial:`);
for (const d of data) {
    const u = d.a**2 - d.b**2;
    const f = d.S5 / ((d.p-1) * 2 * u);
    console.log(`    P_${d.p}: u=${u}, f = S₅/[2(p-1)u] = ${f}`);
}

// Also: what about S₅/(p-1) in terms of a²-b² and ab?
console.log(`\n  Extra: 2ab values:`);
for (const d of data) {
    console.log(`    P_${d.p}: a=${d.a}, b=${d.b}, a²-b²=${d.a**2-d.b**2}, 2ab=${2*d.a*d.b}, ab=${d.a*d.b}`);
}

// Nota: para Gauss integers, a²-b² = Re(π²) e 2ab = Im(π²) onde π = a + bi
// Talvez S₅ envolva potências maiores de π:
// π = a+bi, π³ = a³+3a²bi-3ab²-b³i = (a³-3ab²) + (3a²b-b³)i
// Re(π³) = a³-3ab², Im(π³) = 3a²b-b³ = b(3a²-b²)
console.log(`\n  Potências de Gauss π=a+bi:`);
for (const d of data) {
    const {a, b} = d;
    console.log(`    P_${d.p}: Re(π²)=${a*a-b*b}, Im(π²)=${2*a*b}, Re(π³)=${a**3-3*a*b**2}, Im(π³)=${3*a**2*b-b**3}`);
    console.log(`      Re(π⁴)=${a**4-6*a**2*b**2+b**4}, Im(π⁴)=${4*a**3*b-4*a*b**3}`);
    console.log(`      S₅/(p-1) = ${d.S5/(d.p-1)}`);
    
    // Check: S₅/(p-1) = 2·Re(π²)·(p-a) or similar
    const re2 = a*a - b*b;
    const re3 = a**3 - 3*a*b**2;
    const im3 = 3*a**2*b - b**3;
    const re4 = a**4 - 6*a**2*b**2 + b**4;
    
    // Try: S₅/(p-1) = 2·Re(π⁴) + something
    console.log(`      2·Re(π⁴) = ${2*re4}, diff = ${d.S5/(d.p-1) - 2*re4}`);
    // Try: S₅/(p-1) = 2·Re(π²)·p
    console.log(`      2·Re(π²)·p = ${2*re2*d.p}, diff = ${d.S5/(d.p-1) - 2*re2*d.p}`);
}

// The key insight for c₄ was S₄/(p-1) = 2·Re(π²) = 2(a²-b²)
// For c₅, maybe S₅/(p-1) involves both Re(π²) and Re(π⁴)?
// Or maybe S₅/(p-1) = f(Re(π²), p)?

console.log(`\n  Tentando: S₅/(p-1) = α·Re(π²)·p + β·Re(π²):`);
for (const d of data) {
    const re2 = d.a**2 - d.b**2;
    // S₅/(p-1) / Re(π²) should be linear in p
    if (re2 !== 0) {
        const ratio = d.S5 / ((d.p - 1) * re2);
        console.log(`    P_${d.p}: S₅/[(p-1)·Re(π²)] = ${ratio}`);
    }
}
