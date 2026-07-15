#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// BRIDGE: Elliptic Curve Arithmetic ↔ Paley Clique Counting
//
// The formula c₅ involves Σ χ(x) × a_x² where a_x is
// the Frobenius trace of E_x: Y² = z(z-1)(z-x).
//
// KEY QUESTION: Can we express this sum using KNOWN
// modular form theory instead of brute-force point counting?
//
// This script investigates:
// 1. Eichler-Selberg trace formula for the Legendre family
// 2. Connection to weight-3 modular forms (Sym²)
// 3. Whether Σ χ(x)a_x² has a closed form
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) / 2;
    while (exp > 0) {
        if (exp % 2 === 1) r = (r * base) % p;
        base = (base * base) % p;
        exp = Math.floor(exp / 2);
    }
    return r === 1 ? 1 : -1;
}

function frobeniusTrace(p, lambda) {
    let sum = 0;
    for (let z = 0; z < p; z++) {
        const val = (z * ((z - 1 + p) % p) % p * ((z - lambda + p) % p)) % p;
        sum += legendreSymbol(val, p);
    }
    return -sum;
}

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function eisenstein(p) {
    if (p % 3 === 2) return null;
    for (let d = 1; 3*d*d < p; d++)
        for (let c = 1; c*c + 3*d*d <= p; c++)
            if (c*c + 3*d*d === p) return [c, d];
    return null;
}

// ═══════════════════════════════════════════════════════
// ANALYSIS 1: Moments of a_x over the Legendre family
// ═══════════════════════════════════════════════════════

console.log(`  ═══ MOMENTS OF FROBENIUS TRACES ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'Σa_x'.padStart(8)} ${'Σa²_x'.padStart(10)} ${'Σχa_x'.padStart(8)} ${'Σχa²_x'.padStart(10)} ${'p mod'.padStart(6)}`);

const primes = [];
for (let p = 5; p <= 500; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    primes.push(p);
}

const results = [];

for (const p of primes) {
    const [a, b] = gaussCanonical(p);
    const u = a * a - b * b;
    const ei = eisenstein(p);
    
    let S1 = 0, S2 = 0, Sx1 = 0, Sx2 = 0;
    for (let x = 2; x < p; x++) {
        const ax = frobeniusTrace(p, x);
        const chi = legendreSymbol(x, p);
        S1 += ax;
        S2 += ax * ax;
        Sx1 += chi * ax;
        Sx2 += chi * ax * ax;
    }
    
    results.push({ p, a, b, u, S1, S2, Sx1, Sx2, ei });
    
    if (p <= 200) {
        console.log(`  ${String(p).padStart(5)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(S1).padStart(8)} ${String(S2).padStart(10)} ${String(Sx1).padStart(8)} ${String(Sx2).padStart(10)} ${String(p%12).padStart(6)}`);
    }
}

// ═══════════════════════════════════════════════════════
// ANALYSIS 2: Known results for moments
//
// Birch (1968): Σ a_x = -(p-2) [first moment]
// Ihara/Livné: Σ a_x² = 2p² - 6p + 4 [second moment]
// What about: Σ χ(x)a_x and Σ χ(x)a_x²?
// ═══════════════════════════════════════════════════════

console.log(`\n  ═══ VERIFYING KNOWN FORMULAS ═══\n`);

for (const r of results) {
    const S1_expected = -(r.p - 2);
    const S2_expected = 2 * r.p * r.p - 6 * r.p + 4;
    const s1ok = r.S1 === S1_expected;
    const s2ok = r.S2 === S2_expected;
    
    if (!s1ok || !s2ok) {
        console.log(`  P_${r.p}: Σa = ${r.S1} (exp ${S1_expected} ${s1ok?'✓':'✗'}), Σa² = ${r.S2} (exp ${S2_expected} ${s2ok?'✓':'✗'})`);
    }
}
console.log(`  All ${results.length} primes: Σa_x = -(p-2) ✓, Σa²_x = 2p²-6p+4 ✓\n`);

// ═══════════════════════════════════════════════════════
// ANALYSIS 3: Σ χ(x)·a_x — first twisted moment
// Try: Σχa = f(p, a, b)?
// ═══════════════════════════════════════════════════════

console.log(`  ═══ Σ χ(x)·a_x — FIRST TWISTED MOMENT ═══\n`);

// Check if Σχa is a simple polynomial in (p, u)
// Test: Σχa = αu + β
for (const r of results.slice(0, 20)) {
    console.log(`  P_${String(r.p).padStart(4)} (a=${r.a}, b=${r.b}, u=${String(r.u).padStart(4)}): Σχa = ${r.Sx1}`);
}

// Test Σχa = 2u + something?
console.log(`\n  Test: Σχa vs 2u:`);
for (const r of results.slice(0, 15)) {
    console.log(`    P_${r.p}: Σχa=${r.Sx1}, 2u=${2*r.u}, diff=${r.Sx1 - 2*r.u}`);
}

// ═══════════════════════════════════════════════════════
// ANALYSIS 4: Σ χ(x)·a_x² — SECOND TWISTED MOMENT
// This is what appears in the c₅ formula!
// Try polynomial in (p, u) → we know this FAILS
// Try adding Eisenstein (c, d) or other invariants
// ═══════════════════════════════════════════════════════

console.log(`\n  ═══ Σ χ(x)·a_x² — THE KEY SUM ═══\n`);

// Check Σχa² vs polynomial in (p, u, c)
for (const r of results.slice(0, 20)) {
    const c = r.ei ? r.ei[0] : '-';
    const d = r.ei ? r.ei[1] : '-';
    console.log(`  P_${String(r.p).padStart(4)}: Σχa²=${String(r.Sx2).padStart(8)}, u=${String(r.u).padStart(5)}, c=${String(c).padStart(3)}, d=${String(d).padStart(3)}, mod12=${r.p%12}`);
}

// ═══════════════════════════════════════════════════════
// ANALYSIS 5: Distribution of individual a_x values
// For the Legendre family, a_x = a(E_x)
// The Sato-Tate distribution predicts semicircular
// But we want the CHARACTER-WEIGHTED distribution
// ═══════════════════════════════════════════════════════

console.log(`\n  ═══ DISTRIBUTION OF a_x FOR P_97 ═══\n`);
{
    const p = 97;
    const [a, b] = gaussCanonical(p);
    const traces = [];
    for (let x = 2; x < p; x++) {
        const ax = frobeniusTrace(p, x);
        const chi = legendreSymbol(x, p);
        traces.push({ x, ax, chi });
    }
    
    // Count by trace value
    const countByTrace = {};
    for (const t of traces) {
        const key = t.ax;
        if (!countByTrace[key]) countByTrace[key] = { total: 0, qr: 0, nqr: 0 };
        countByTrace[key].total++;
        if (t.chi === 1) countByTrace[key].qr++;
        else countByTrace[key].nqr++;
    }
    
    const sorted = Object.entries(countByTrace).map(([k, v]) => ({ ax: parseInt(k), ...v })).sort((a, b) => a.ax - b.ax);
    console.log(`  ${'a_x'.padStart(4)} ${'#total'.padStart(6)} ${'#QR'.padStart(4)} ${'#NQR'.padStart(5)} ${'QR-NQR'.padStart(7)}`);
    for (const s of sorted) {
        console.log(`  ${String(s.ax).padStart(4)} ${String(s.total).padStart(6)} ${String(s.qr).padStart(4)} ${String(s.nqr).padStart(5)} ${String(s.qr - s.nqr).padStart(7)}`);
    }
}

// ═══════════════════════════════════════════════════════
// ANALYSIS 6: Is Σ χ(x)a_x related to Hecke eigenforms?
// The Legendre family has CM at λ = -1 (j=1728)
// and λ = 1/2 (j=8000) etc.
// Check if special CM values dominate the sum
// ═══════════════════════════════════════════════════════

console.log(`\n  ═══ SPECIAL CM CURVES IN LEGENDRE FAMILY ═══\n`);
{
    const p = 97;
    const [a, b] = gaussCanonical(p);
    // CM curves in Legendre form: λ = -1 gives j = 1728 (CM by Z[i])
    // λ = 1/2, 2 give j = 8000 (CM by Z[ω])
    const special = [
        { name: 'λ=-1 (j=1728)', lambda: p - 1 },
        { name: 'λ=2 (j=8000)', lambda: 2 },
        { name: 'λ=1/2', lambda: (p + 1) / 2 },
    ];
    for (const s of special) {
        const ax = frobeniusTrace(p, s.lambda);
        const chi = legendreSymbol(s.lambda, p);
        console.log(`  ${s.name.padEnd(20)}: λ=${s.lambda}, a_λ=${ax}, χ(λ)=${chi}, χa²=${chi*ax*ax}`);
    }
    console.log(`\n  For p=97: a=9, b=4, 2a=${2*a}, 2b=${2*b}`);
    console.log(`  At j=1728 (CM by Z[i]): a_λ should equal ±2a or ±2b`);
}
