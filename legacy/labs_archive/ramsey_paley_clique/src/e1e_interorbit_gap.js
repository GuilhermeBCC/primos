#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E1e: THE INTER-ORBIT GAP — Why is Δ_inter bounded?
//
// The key formula: Δ_inter ≈ c₀₁ · (ω-2) / (2 · |Γ|)
// where |Γ| ≈ p/4
// So Δ_inter ≈ 2 · c₀₁ · (ω-2) / p
//
// For Δ_inter to be O(1), we need c₀₁ = O(p / (ω-2)) = O(p / log p)
//
// Is this true? Let's check.
//
// Also: the formula Δ_inter ≈ c₀₁·(ω-2)/(2|Γ|) assumes UNIFORM
// distribution of clique vertices. The actual overlap may be 
// SMALLER due to correlations. Let's measure the true inter-orbit
// contribution and compare with the formula.
// ═══════════════════════════════════════════════════════════════

// Data from E1 and E1d
const data = [
    // p, omega, c01, deltaAll, deltaInv
    { p: 53, w: 5, c01: 18, dAll: 0.218, dInv: 0.148 },
    { p: 73, w: 5, c01: 28, dAll: 0.224, dInv: 0.310 },
    { p: 89, w: 5, c01: 92, dAll: 0.138, dInv: 0.145 },
    { p: 97, w: 6, c01: 54, dAll: 0.195, dInv: 0.056 },
    { p: 101, w: 5, c01: 131, dAll: 0.125, dInv: 0.076 },
    { p: 137, w: 7, c01: 64, dAll: 0.183, dInv: 0.088 },
    { p: 149, w: 7, c01: 46, dAll: 0.205, dInv: 0.157 },
    { p: 157, w: 7, c01: 49, dAll: 0.177, dInv: 0.180 },
    { p: 173, w: 8, c01: 34, dAll: 0.171, dInv: 0.128 },
    { p: 181, w: 7, c01: 217, dAll: 0.138, dInv: 0.096 },
    { p: 193, w: 7, c01: 243, dAll: 0.148, dInv: 0.106 },
    { p: 197, w: 8, c01: 23, dAll: 0.171, dInv: 0.188 },
    { p: 233, w: 7, c01: 1385, dAll: 0.091, dInv: 0.096 },
    { p: 241, w: 7, c01: 1862, dAll: 0.088, dInv: 0.115 },
    { p: 257, w: 7, c01: 1291, dAll: 0.093, dInv: 0.114 },
    { p: 269, w: 8, c01: 483, dAll: 0.114, dInv: 0.061 },
    { p: 277, w: 8, c01: 442, dAll: 0.117, dInv: 0.060 },
    { p: 281, w: 7, c01: 2427, dAll: 0.080, dInv: 0.064 },
    { p: 293, w: 8, c01: 783, dAll: 0.101, dInv: 0.066 },
    { p: 313, w: 8, c01: 2054, dAll: 0.099, dInv: 0.042 },
    { p: 353, w: 9, c01: 861, dAll: 0.091, dInv: 0.088 },
    { p: 373, w: 8, c01: 890, dAll: 0.099, dInv: 0.055 },
    { p: 389, w: 9, c01: 245, dAll: 0.086, dInv: 0.039 },
    { p: 397, w: 9, c01: 1109, dAll: 0.089, dInv: 0.041 },
    { p: 401, w: 9, c01: 203, dAll: 0.118, dInv: 0.149 },
    { p: 409, w: 9, c01: 477, dAll: 0.117, dInv: 0.076 },
    { p: 421, w: 9, c01: 1329, dAll: 0.090, dInv: 0.052 },
    { p: 449, w: 9, c01: 712, dAll: 0.088, dInv: 0.108 },
];

console.log('═══ INTER-ORBIT GAP ANALYSIS ═══\n');

// Key quantities
console.log(`${'p'.padStart(4)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(6)} ${'c₀₁/p'.padStart(7)} ${'c₀₁/(p/logp)'.padStart(13)} ${'Δ_inter'.padStart(8)} ${'predicted'.padStart(10)} ${'ratio'.padStart(6)}`);
console.log('-'.repeat(70));

for (const d of data) {
    const dInter = d.dAll - d.dInv; // approximate
    if (dInter < 0) continue; // skip anomalies
    
    const gamma = d.p / 4;
    const predicted = d.c01 * (d.w - 2) / (2 * gamma);
    const ratio = dInter > 0.001 ? predicted / dInter : NaN;
    const logp = Math.log2(d.p);
    
    console.log(
        `${String(d.p).padStart(4)} ${String(d.w).padStart(2)} ${String(d.c01).padStart(6)} ` +
        `${(d.c01/d.p).toFixed(2).padStart(7)} ${(d.c01/(d.p/logp)).toFixed(2).padStart(13)} ` +
        `${dInter.toFixed(4).padStart(8)} ${predicted.toFixed(4).padStart(10)} ` +
        `${isNaN(ratio) ? 'N/A' : ratio.toFixed(2).padStart(6)}`
    );
}

// Group by omega for cleaner analysis
console.log('\n═══ SCALING OF c₀₁ WITH p (grouped by ω) ═══\n');

for (const w of [5, 7, 8, 9]) {
    const group = data.filter(d => d.w === w);
    if (group.length < 2) continue;
    
    // Fit c₀₁ = A · p^α
    const logP = group.map(d => Math.log(d.p));
    const logC = group.map(d => Math.log(d.c01));
    const n = logP.length;
    const mx = logP.reduce((a, b) => a + b) / n;
    const my = logC.reduce((a, b) => a + b) / n;
    let sxx = 0, sxy = 0;
    for (let i = 0; i < n; i++) {
        sxx += (logP[i] - mx) ** 2;
        sxy += (logP[i] - mx) * (logC[i] - my);
    }
    const alpha = sxy / sxx;
    const A = Math.exp(my - alpha * mx);
    
    console.log(`  ω=${w}: c₀₁ ≈ ${A.toFixed(4)} · p^${alpha.toFixed(3)} (${n} primes)`);
    
    // Predicted Δ_inter = c₀₁ · (ω-2) / (p/2) = A · p^{α-1} · 2(ω-2)
    // For Δ_inter bounded: need α ≤ 1
    console.log(`    → Δ_inter ~ p^${(alpha-1).toFixed(3)}: ${alpha <= 1.05 ? '✅ BOUNDED' : '⚠ DIVERGES'}`);
    console.log(`    → c₀₁/p ~ p^${(alpha-1).toFixed(3)}`);
}

console.log('\n═══ THE CRITICAL QUESTION ═══\n');
console.log('For Δ_inter to be O(1), we need c₀₁ = O(p).');
console.log('The power law fit shows the exponent α for c₀₁ ~ p^α.\n');

// Also verify: does Δ_all actually match the formula?
console.log('═══ FORMULA VERIFICATION: Δ_all = Δ_inv + Δ_inter ═══\n');

let sumSqErr = 0, n = 0;
for (const d of data) {
    const dInter = d.dAll - d.dInv;
    const gamma = d.p / 4;
    const predicted = d.c01 * (d.w - 2) / (2 * gamma);
    if (dInter > 0.001) {
        sumSqErr += (predicted - dInter) ** 2;
        n++;
    }
}
console.log(`RMSE(predicted - actual) = ${Math.sqrt(sumSqErr/n).toFixed(4)}`);
console.log(`This measures how well the uniform-distribution model predicts inter-orbit overlap.`);

// KEY NEW INSIGHT: look at Δ_all * (ω-2) = mean overlap
console.log('\n═══ ALTERNATIVE: Express Δ_all directly ═══\n');

console.log('Δ_all = mean_overlap / (ω-2)');
console.log('mean_overlap = mean |Q₁ ∩ Q₂ \\ {0,1}|');
console.log('');
console.log('Theory: mean_overlap = Σ_{v∈Γ} (Y_v/c₀₁)² · c₀₁');
console.log('      = c₀₁ · Σ (Y_v/c₀₁)² = c₀₁ · E[(Y_v/c₀₁)²]');
console.log('      = E[Y_v²] / c₀₁');
console.log('');
console.log('So Δ_all = E[Y_v²] / (c₀₁ · (ω-2))');
console.log('');
console.log('If Y_v is concentrated (CV small): E[Y_v²] ≈ E[Y_v]²');
console.log('And E[Y_v] = (ω-2)·M_k / b_k = (ω-2)·c₀₁ / b₀');
console.log('');
console.log('So Δ_all ≈ E[Y_v]² / (c₀₁ · (ω-2)) = (ω-2) · c₀₁ / b₀²');
console.log('where b₀ = |Cand_0| ≈ p/4');
console.log('');
console.log('Δ_all ≈ (ω-2) · c₀₁ · 16 / p²');
console.log('');
console.log('For Δ_all = O(1): c₀₁ = O(p²/(ω-2)) = O(p²/log p)');

console.log('\n═══ VERIFICATION ═══\n');

for (const d of data) {
    const b0 = d.p / 4; // approximate
    const predicted_delta = (d.w - 2) * d.c01 * 16 / (d.p * d.p);
    console.log(`  p=${String(d.p).padStart(4)}, ω=${d.w}: Δ_pred = ${predicted_delta.toFixed(4)}, Δ_actual = ${d.dAll.toFixed(4)}, ratio = ${(predicted_delta/d.dAll).toFixed(3)}`);
}
