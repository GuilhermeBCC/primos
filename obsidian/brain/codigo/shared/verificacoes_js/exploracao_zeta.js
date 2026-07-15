// Exploração: P(s), Erro de Mertens, Smooth Numbers
// node exploracao_zeta.js
const GAMMA = 0.5772156649015329;

// Sieve to get actual primes (not just count)
function sievePrimes(limit) {
    const is_c = new Uint8Array(limit + 1);
    is_c[0] = is_c[1] = 1;
    for (let i = 2; i * i <= limit; i++)
        if (!is_c[i]) for (let j = i * i; j <= limit; j += i) is_c[j] = 1;
    const primes = [];
    for (let i = 2; i <= limit; i++) if (!is_c[i]) primes.push(i);
    return primes;
}

const LIMIT = 100_000_000; // 100M
console.log(`Gerando primos até ${(LIMIT/1e6).toFixed(0)}M...`);
const t0 = Date.now();
const primes = sievePrimes(LIMIT);
console.log(`  ${primes.length.toLocaleString()} primos em ${Date.now()-t0}ms\n`);

// ═══════════════════════════════════════════════════════════
// 1. P(s) — Prime Zeta Function
// ═══════════════════════════════════════════════════════════
console.log("═══════════════════════════════════════════════════════════");
console.log("  1. PRIME ZETA FUNCTION P(s) = Σ 1/p^s");
console.log("═══════════════════════════════════════════════════════════\n");

// Known values for comparison
const known = {
    2: 0.4522474200410654, // P(2) = Σ 1/p²
    3: 0.1747626392994589, // P(3)
    4: 0.0769882289340793, // P(4)
};

function computeP(s, primes) {
    let sum = 0;
    for (const p of primes) sum += Math.pow(p, -s);
    return sum;
}

console.log("  s      P(s) calculado    P(s) referência    Erro abs     Primos usados");
console.log("  ──     ──────────────    ───────────────    ────────     ─────────────");

for (const s of [1.1, 1.5, 2, 3, 4, 6]) {
    const ps = computeP(s, primes);
    const ref = known[s] || null;
    const err = ref ? Math.abs(ps - ref).toExponential(2) : "—";
    const refStr = ref ? ref.toFixed(10) : "—";
    console.log(`  ${s.toFixed(1).padStart(4)}   ${ps.toFixed(10).padStart(16)}    ${refStr.padStart(15)}    ${String(err).padStart(8)}     ${primes.length.toLocaleString()}`);
}

// P(1) diverges — show partial sums at milestones
console.log("\n  P(1) parcial (diverge — soma harmônica sobre primos):");
const milestones = [100, 1000, 10000, 100000, 1000000, primes.length];
let partial = 0;
let mi = 0;
for (let i = 0; i < primes.length; i++) {
    partial += 1.0 / primes[i];
    if (i + 1 === milestones[mi]) {
        console.log(`    Σ₁^${String(milestones[mi]).padStart(8)} primos = ${partial.toFixed(6)}  (último p = ${primes[i]})`);
        mi++;
        if (mi >= milestones.length) break;
    }
}

// ═══════════════════════════════════════════════════════════
// 2. Erro de Mertens — testa indiretamente RH
// ═══════════════════════════════════════════════════════════
console.log("\n═══════════════════════════════════════════════════════════");
console.log("  2. ERRO DE MERTENS: Π(1-1/p) vs e^{-γ}/ln(P_k)");
console.log("     Se RH verdade: erro = O(e^{-c√(ln P_k)})");
console.log("═══════════════════════════════════════════════════════════\n");

// Compute product at each prime and compare with Mertens
let mertens_prod = 1.0;
const checkpoints = [10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000, primes.length];
let ci = 0;

console.log("  #primos    P_k        Π(1-1/p)       e^{-γ}/ln(P)    Erro rel      |erro|×ln(P)");
console.log("  ───────    ────       ────────       ────────────    ────────      ────────────");

for (let i = 0; i < primes.length; i++) {
    mertens_prod *= (1 - 1.0 / primes[i]);
    if (i + 1 === checkpoints[ci]) {
        const p = primes[i];
        const mertens_approx = Math.exp(-GAMMA) / Math.log(p);
        const rel_err = (mertens_prod - mertens_approx) / mertens_approx;
        const scaled_err = Math.abs(rel_err) * Math.log(p);
        console.log(`  ${String(i+1).padStart(7)}    ${String(p).padStart(8)}   ${mertens_prod.toFixed(10)}   ${mertens_approx.toFixed(10)}    ${(rel_err*100).toFixed(4).padStart(8)}%    ${scaled_err.toFixed(4)}`);
        ci++;
        if (ci >= checkpoints.length) break;
    }
}

console.log("\n  Interpretação:");
console.log("  - Se |erro|×ln(P) → constante: consistente com RH");
console.log("  - Se |erro|×ln(P) → ∞: RH pode ser falsa (mas improvável)");

// Mertens M(x) function — Σμ(n) for n≤x
console.log("\n  ── Bônus: Função de Mertens M(x) = Σ μ(n) ──");
// Compute μ(n) via sieve
const mu = new Int8Array(LIMIT + 1);
mu.fill(1);
const smallest_factor = new Int32Array(LIMIT + 1);
for (let i = 2; i <= LIMIT; i++) {
    if (smallest_factor[i] === 0) { // i is prime
        for (let j = i; j <= LIMIT; j += i) {
            if (smallest_factor[j] === 0) smallest_factor[j] = i;
            mu[j] *= -1;
        }
        // Mark p²-divisible as μ=0
        const p2 = i * i;
        if (p2 <= LIMIT) for (let j = p2; j <= LIMIT; j += p2) mu[j] = 0;
    }
}

let M = 0;
const M_checks = [1000, 10000, 100000, 1000000, 10000000, 100000000];
let mci = 0;
console.log("  x            M(x)        M(x)/√x     RH bound: |M(x)| < √x?");
console.log("  ──           ────        ───────     ────────────────────────");
for (let n = 1; n <= LIMIT; n++) {
    M += mu[n];
    if (n === M_checks[mci]) {
        const ratio = M / Math.sqrt(n);
        const within = Math.abs(M) < Math.sqrt(n);
        console.log(`  ${String(n).padStart(11)}   ${String(M).padStart(8)}    ${ratio.toFixed(4).padStart(8)}     ${within ? "✅ SIM" : "❌ NÃO"}`);
        mci++;
        if (mci >= M_checks.length) break;
    }
}

// ═══════════════════════════════════════════════════════════
// 3. Smooth Number Counting
// ═══════════════════════════════════════════════════════════
console.log("\n═══════════════════════════════════════════════════════════");
console.log("  3. SMOOTH NUMBERS: ψ(x, B) = #{n ≤ x : gpf(n) ≤ B}");
console.log("     Aplicação: Quadratic Sieve, NFS, fatoração");
console.log("═══════════════════════════════════════════════════════════\n");

// Count B-smooth numbers up to x using sieve
function countSmooth(x, B) {
    // Mark non-smooth numbers (those with a prime factor > B)
    const is_smooth = new Uint8Array(x + 1);
    is_smooth.fill(1);
    is_smooth[0] = 0;
    for (let p = B + 1; p <= x; p++) {
        if (smallest_factor[p] > B || smallest_factor[p] === 0) {
            // p has a factor > B, but we need GPF
        }
    }
    // More efficient: find GPF via sieve
    const gpf = new Int32Array(x + 1);
    for (let p = 2; p <= x; p++) {
        if (gpf[p] === 0) { // prime
            for (let j = p; j <= x; j += p) gpf[j] = p; // largest so far
        }
    }
    let count = 0;
    for (let n = 1; n <= x; n++) if (gpf[n] <= B && gpf[n] > 0) count++;
    return count;
}

const smoothX = 1_000_000;
const smoothBases = [7, 11, 13, 17, 23, 29, 37, 47, 97, 251];
console.log(`  ψ(${smoothX.toLocaleString()}, B) — smooth numbers até ${smoothX.toLocaleString()}\n`);
console.log("  B       ψ(x,B)       % do total    Π(1-1/p) para p≤B    P#/φ(P#)    ln(x)/ln(B)");
console.log("  ──      ──────       ──────────    ──────────────────    ────────    ───────────");

for (const B of smoothBases) {
    const count = countSmooth(smoothX, B);
    const pct = (100 * count / smoothX).toFixed(2);
    let prod = 1; let invProd = 1;
    for (const p of primes) {
        if (p > B) break;
        prod *= (1 - 1/p);
        invProd *= p / (p - 1);
    }
    const u = Math.log(smoothX) / Math.log(B);
    console.log(`  ${String(B).padStart(3)}   ${String(count).padStart(9)}       ${pct.padStart(6)}%    ${prod.toFixed(8).padStart(18)}    ${invProd.toFixed(3).padStart(8)}    ${u.toFixed(2).padStart(8)}`);
}

console.log("\n  Interpretação:");
console.log("  - ψ(x,B)/x cai com B menor (menos números sobrevivem)");
console.log("  - Para fatoração RSA: B é o \"smoothness bound\"");
console.log("  - u = ln(x)/ln(B) controla ψ ≈ x·ρ(u) (função de Dickman)");

// Dickman rho comparison
console.log("\n  ── Bônus: Comparação com Função de Dickman ρ(u) ──");
// ρ(u) ≈ 1 for u≤1, ρ(u) = 1-ln(u) for 1<u≤2, etc.
function dickmanRho(u) {
    if (u <= 1) return 1;
    if (u <= 2) return 1 - Math.log(u);
    // For u>2, use crude approximation ρ(u) ≈ u^{-u}
    return Math.pow(u, -u);
}

console.log("  B       u=ln(x)/ln(B)    ψ/x (real)    ρ(u) (Dickman)    Ratio");
console.log("  ──      ──────────────    ──────────    ──────────────    ─────");
for (const B of [7, 13, 23, 47, 97, 251]) {
    const count = countSmooth(smoothX, B);
    const real = count / smoothX;
    const u = Math.log(smoothX) / Math.log(B);
    const rho = dickmanRho(u);
    console.log(`  ${String(B).padStart(3)}        ${u.toFixed(2).padStart(6)}        ${real.toFixed(6)}        ${rho.toFixed(6).padStart(10)}    ${(real/rho).toFixed(2)}`);
}

console.log("\n═══════════════════════════════════════════════════════════");
console.log("  FIM — Todas as verificações completas");
console.log("═══════════════════════════════════════════════════════════");
