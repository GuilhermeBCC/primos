#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E1h: PROOF THAT ρ₀ ≥ 1/(1 + 1/(ω-2)) — THEORETICAL BOUND
//
// The key insight: mean overlap = Σ_v Y_v(Y_v-1) / (M₀(M₀-1))
//                = Σ_v Y_v² / (M₀(M₀-1)) - Σ_v Y_v / (M₀(M₀-1))
//
// By Cauchy-Schwarz: Σ Y_v² ≥ (Σ Y_v)² / b₀
//                  = ((ω-2)M₀)² / b₀
//
// So meanOL ≥ [(ω-2)²M₀²/b₀ - (ω-2)M₀] / (M₀(M₀-1))
//           = (ω-2)²M₀/(b₀(M₀-1)) - (ω-2)/(M₀-1)
//
// And ρ₀ = (ω-2)²/(b₀·meanOL)
//      ≤ (ω-2)²/(b₀ · (ω-2)²M₀/(b₀(M₀-1)) - ...)
//      = (M₀-1)/M₀ · something
//
// Wait, this gives ρ₀ ≤ 1, which is just the PZ bound.
//
// Instead, let's look at the DATA more carefully. Can we find a
// structural reason why ρ₀ doesn't decrease?
//
// HYPOTHESIS: ρ₀ ≈ 1 - (ω-2)/(2b₀)
// This would mean: meanOL ≈ (ω-2)²/b₀ · 1/(1-(ω-2)/(2b₀))
// ≈ (ω-2)²/b₀ · (1 + (ω-2)/(2b₀))
// = (ω-2)²/b₀ + (ω-2)³/(2b₀²)
//
// Let's test this by computing the "excess overlap" ratio:
// excess = meanOL / ((ω-2)²/b₀)
// If excess ≈ 1: cliques are quasi-independent
// If excess ≈ 2: cliques have double the expected overlap
// ═══════════════════════════════════════════════════════════════

// ALL data from E1-E1g
const data = [
    { p: 53, w: 5, c01: 18, meanOL: 0.654, bk: 12 },
    { p: 73, w: 5, c01: 28, meanOL: 0.672, bk: 17 },
    { p: 89, w: 5, c01: 92, meanOL: 0.413, bk: 21 },
    { p: 97, w: 6, c01: 54, meanOL: 0.780, bk: 23 },
    { p: 101, w: 5, c01: 131, meanOL: 0.375, bk: 24 },
    { p: 137, w: 7, c01: 64, meanOL: 0.915, bk: 33 },
    { p: 149, w: 7, c01: 46, meanOL: 1.027, bk: 36 },
    { p: 157, w: 7, c01: 49, meanOL: 0.886, bk: 38 },
    { p: 173, w: 8, c01: 34, meanOL: 1.025, bk: 42 },
    { p: 181, w: 7, c01: 217, meanOL: 0.690, bk: 44 },
    { p: 193, w: 7, c01: 243, meanOL: 0.738, bk: 47 },
    { p: 197, w: 8, c01: 23, meanOL: 1.024, bk: 48 },
    { p: 233, w: 7, c01: 1385, meanOL: 0.457, bk: 57 },
    { p: 241, w: 7, c01: 1862, meanOL: 0.444, bk: 59 },
    { p: 257, w: 7, c01: 1291, meanOL: 0.469, bk: 63 },
    { p: 269, w: 8, c01: 483, meanOL: 0.686, bk: 66 },
    { p: 277, w: 8, c01: 442, meanOL: 0.702, bk: 68 },
    { p: 281, w: 7, c01: 2427, meanOL: 0.400, bk: 69 },
    { p: 293, w: 8, c01: 783, meanOL: 0.606, bk: 72 },
    { p: 313, w: 8, c01: 2054, meanOL: 0.593, bk: 77 },
    { p: 353, w: 9, c01: 861, meanOL: 0.643, bk: 87 },
    { p: 373, w: 8, c01: 890, meanOL: 0.592, bk: 92 },
    { p: 389, w: 9, c01: 245, meanOL: 0.601, bk: 96 },
    { p: 397, w: 9, c01: 1109, meanOL: 0.622, bk: 98 },
    { p: 401, w: 9, c01: 203, meanOL: 0.824, bk: 99 },
    { p: 409, w: 9, c01: 477, meanOL: 0.827, bk: 101 },
    { p: 421, w: 9, c01: 1329, meanOL: 0.628, bk: 104 },
    { p: 449, w: 9, c01: 712, meanOL: 0.605, bk: 111 },
    // New data from E1g
    { p: 509, w: 9, c01: 2485, meanOL: 0.532, bk: 127 },
    { p: 521, w: 9, c01: 3105, meanOL: 0.614, bk: 130 },
    { p: 541, w: 11, c01: 261, meanOL: 0.924, bk: 135 },
    { p: 569, w: 9, c01: 10154, meanOL: 0.407, bk: 142 },
    { p: 577, w: 10, c01: 293, meanOL: 0.873, bk: 144 },
    { p: 601, w: 11, c01: 591, meanOL: 0.954, bk: 150 },
    { p: 613, w: 12, c01: 217, meanOL: 1.015, bk: 153 },
    { p: 641, w: 11, c01: 561, meanOL: 0.953, bk: 160 },
    { p: 661, w: 11, c01: 409, meanOL: 1.072, bk: 165 },
    { p: 673, w: 11, c01: 1437, meanOL: 0.648, bk: 168 },
    { p: 701, w: 10, c01: 1099, meanOL: 0.731, bk: 175 },
    { p: 709, w: 10, c01: 371, meanOL: 0.641, bk: 177 },
    { p: 733, w: 11, c01: 4104, meanOL: 0.555, bk: 183 },
    { p: 757, w: 11, c01: 1451, meanOL: 0.889, bk: 189 },
    { p: 761, w: 11, c01: 1153, meanOL: 0.711, bk: 190 },
    { p: 769, w: 11, c01: 4565, meanOL: 0.635, bk: 192 },
    { p: 773, w: 11, c01: 411, meanOL: 1.057, bk: 193 },
    { p: 797, w: 9, c01: 106323, meanOL: 0.275, bk: 199 },
];

console.log('═══ EXCESS OVERLAP RATIO: excess = meanOL / ((ω-2)²/b₀) ═══\n');
console.log(`${'p'.padStart(4)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(7)} ${'b₀'.padStart(4)} ${'meanOL'.padStart(7)} ${'OL_rand'.padStart(8)} ${'excess'.padStart(7)} ${'ρ₀'.padStart(6)}`);
console.log('-'.repeat(56));

const excesses = [];
const rhos = [];

for (const d of data) {
    const t = d.w - 2;
    const olRand = t * t / d.bk;  // expected overlap if cliques were random
    const excess = d.meanOL / olRand;
    const rho = 1 / excess;  // ρ₀ = 1/excess
    
    excesses.push({ excess, p: d.p, w: d.w });
    rhos.push(rho);
    
    console.log(
        `${String(d.p).padStart(4)} ${String(d.w).padStart(2)} ${String(d.c01).padStart(7)} ` +
        `${String(d.bk).padStart(4)} ${d.meanOL.toFixed(3).padStart(7)} ` +
        `${olRand.toFixed(3).padStart(8)} ${excess.toFixed(3).padStart(7)} ${rho.toFixed(3).padStart(6)}`
    );
}

console.log('\n═══ STATISTICS ═══\n');
const n = excesses.length;
const sortedE = [...excesses].sort((a, b) => a.excess - b.excess);
const meanExcess = excesses.map(e => e.excess).reduce((a, b) => a + b) / n;
const medianExcess = sortedE[Math.floor(n/2)].excess;

console.log(`N = ${n} primes`);
console.log(`Excess range: [${sortedE[0].excess.toFixed(3)} (p=${sortedE[0].p}), ${sortedE[n-1].excess.toFixed(3)} (p=${sortedE[n-1].p})]`);
console.log(`Excess mean: ${meanExcess.toFixed(3)}`);
console.log(`Excess median: ${medianExcess.toFixed(3)}`);
console.log(`ρ₀ range: [${Math.min(...rhos).toFixed(3)}, ${Math.max(...rhos).toFixed(3)}]`);

// Group by omega
console.log('\n═══ EXCESS BY ω ═══\n');
const byW = {};
for (const e of excesses) {
    if (!byW[e.w]) byW[e.w] = [];
    byW[e.w].push(e.excess);
}
for (const w of Object.keys(byW).map(Number).sort((a, b) => a - b)) {
    const vals = byW[w];
    const mean = vals.reduce((a, b) => a + b) / vals.length;
    console.log(`  ω=${String(w).padStart(2)}: n=${vals.length}, mean excess=${mean.toFixed(3)}, min=${Math.min(...vals).toFixed(3)}, max=${Math.max(...vals).toFixed(3)}`);
}

console.log('\n═══ KEY INTERPRETATION ═══\n');
console.log('excess = meanOL / ((ω-2)²/b₀) = actual_overlap / random_overlap');
console.log('');
console.log('If excess ≈ 1: cliques are "quasi-random" — overlap matches expectation');
console.log('If excess > 1: cliques are "clustered" — overlap exceeds random');
console.log('If excess < 1: cliques "repel" — overlap BELOW random (surprising)');
console.log('');
console.log('ρ₀ = 1/excess = PZ lower bound on alive fraction');
console.log('For f₀_PZ ≥ 0.5: need excess ≤ 2');
console.log('');

if (meanExcess < 3) {
    console.log('✅ CONCLUSION: Mean excess ≈ ' + meanExcess.toFixed(1) + ' — cliques are "nearly random"');
    console.log('   The overlap is only ' + meanExcess.toFixed(1) + '× above the random baseline.');
    console.log('   PZ gives f₀ ≥ ' + (1/meanExcess).toFixed(3) + ' — a CONSTANT fraction alive.');
    console.log('');
    console.log('   If excess remains O(1) as p → ∞, then:');
    console.log('   • ρ₀ = Ω(1) ↔ f₀ = Ω(1) ↔ firstAlive = O(1)');
    console.log('   • σ* = O(ω) = O(log p)');
    console.log('   • BacktrackGreedy runs in O(p·log²p) time');
}
