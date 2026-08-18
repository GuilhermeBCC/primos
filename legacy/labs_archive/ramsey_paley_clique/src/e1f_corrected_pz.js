#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E1f: CORRECTED Δ_k COMPUTATION
//
// ERRATA: The formula Δ_k = Σj·P_k(j) / [(ω-k-2)·M_k]
// where P_k(j) counts ORDERED pairs.
// Σj·P_k(j) = M_k·(M_k-1)·meanOL  (not just M_k·meanOL)
//
// So TRUE Δ_k = (M_k-1)·meanOL / (ω-k-2)
// NOT meanOL/(ω-k-2) as I was computing!
//
// And the Paley-Zygmund bound gives:
// f_k ≥ E[Y_w] / (1+Δ_k)
//
// Let's verify: does PZ still give useful bounds?
// ═══════════════════════════════════════════════════════════════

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
];

console.log('═══ CORRECTED Paley-Zygmund Lower Bound on f₀ ═══\n');
console.log(`${'p'.padStart(4)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(6)} ${'b₀'.padStart(4)} ${'E[Yw]'.padStart(7)} ${'TRUE_Δ₀'.padStart(9)} ${'f₀_PZ'.padStart(7)} ${'f_emp'.padStart(6)} ${'status'.padStart(8)}`);
console.log('-'.repeat(65));

const results = [];

for (const d of data) {
    const tailSize = d.w - 2;
    const EYw = tailSize * d.c01 / d.bk;
    const trueDelta = (d.c01 - 1) * d.meanOL / tailSize;
    const f_PZ = EYw / (1 + trueDelta);
    
    // f_PZ should be ≤ 1 (it's a probability)
    const f_PZ_bounded = Math.min(f_PZ, 1.0);
    
    // For a useful bound: f_PZ ≥ some constant > 0
    const status = f_PZ >= 0.5 ? '✅ good' : f_PZ >= 0.1 ? '📊 ok' : '❌ weak';
    
    console.log(
        `${String(d.p).padStart(4)} ${String(d.w).padStart(2)} ${String(d.c01).padStart(6)} ` +
        `${String(d.bk).padStart(4)} ${EYw.toFixed(1).padStart(7)} ` +
        `${trueDelta.toFixed(1).padStart(9)} ${f_PZ_bounded.toFixed(3).padStart(7)} ` +
        `${'~1.0'.padStart(6)} ${status.padStart(8)}`
    );
    
    results.push({ p: d.p, w: d.w, EYw, trueDelta, f_PZ: f_PZ_bounded });
}

// Analysis: is f_PZ bounded away from 0?
console.log('\n═══ ASYMPTOTIC ANALYSIS ═══\n');

console.log('Formula: f₀ ≥ E[Y_w]/(1+Δ₀) = (ω-2)c₀₁/b₀ / (1+(c₀₁-1)·meanOL/(ω-2))');
console.log('');
console.log('For large c₀₁: f₀ ≈ (ω-2)²/(b₀·meanOL)');
console.log('With b₀ ≈ p/4, meanOL ≈ α (constant):');
console.log('  f₀ ≈ 4(ω-2)²/(α·p)');
console.log('For ω ≈ 2log₂p: f₀ ≈ 16·log₂²p/(α·p) → 0');
console.log('');
console.log('The second moment bound DEGRADES as p → ∞ unless meanOL → 0 fast enough.');
console.log('');

// Compute the ratio E[Yw]/(1+Δ) more carefully
console.log('═══ KEY RATIO: E[Y_w]/(1+Δ₀) = (ω-2)²/(b₀·meanOL_per_clique) ═══\n');

for (const d of data) {
    const tailSize = d.w - 2;
    const ratio = tailSize * tailSize / (d.bk * d.meanOL);
    console.log(`  p=${String(d.p).padStart(4)}: (ω-2)²/(b₀·OL) = ${ratio.toFixed(3)}`);
}

// The key insight: despite the asymptotic weakness, for FINITE p the bound IS useful
console.log('\n═══ FINITE-p CONCLUSION ═══\n');

const allGood = results.every(r => r.f_PZ >= 0.5);
console.log(`All f₀_PZ ≥ 0.5? ${allGood ? '✅ YES' : '❌ NO'}`);
console.log(`Min f₀_PZ: ${Math.min(...results.map(r => r.f_PZ)).toFixed(3)} (p=${results[results.reduce((a,b,i) => results[a].f_PZ <= results[b].f_PZ ? a : i, 0)].p})`);
console.log(`Max f₀_PZ: ${Math.max(...results.map(r => r.f_PZ)).toFixed(3)}`);

console.log('\n═══ THE REAL INSIGHT ═══\n');
console.log('Paley-Zygmund with second moment is NOT the right tool for the barrier.');
console.log('The issue is clear: Δ₀ ~ c₀₁ which grows, but E[Y_w] also ~ c₀₁.');
console.log('The ratio E[Y_w]/(1+Δ₀) → (ω-2)²/(b₀·OL) → 0 as p → ∞.');
console.log('');
console.log('HOWEVER: the EMPIRICAL f₀ ≈ 1 suggests that Y_w is MUCH more concentrated');
console.log('than the second moment captures. Higher moments or conditional arguments');
console.log('could be more effective.');
console.log('');
console.log('ALTERNATIVE APPROACH: Instead of bounding Δ₀ to prove f₀ > 0,');
console.log('use the STRUCTURE of the problem:');
console.log('1. The firstAlive candidate has a COMBINATORIAL characterization');
console.log('2. The AGL₀ symmetry means any "alive" configuration at {0,1} ');
console.log('   maps to alive configurations at other edges');
console.log('3. The quasi-randomness of Cand_k means candidates are "interchangeable"');
console.log('   for the purpose of extending to ω-cliques');
