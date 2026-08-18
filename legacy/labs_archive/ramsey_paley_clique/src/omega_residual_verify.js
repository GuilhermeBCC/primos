#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// VERIFY: Residual Neighborhood R_k for actual max cliques
//
// For each max clique S of size ω, compute:
//   R_ω(S) = |{v ∉ S : χ(v-s)=1 for all s ∈ S}|
//   Main term = (p - ω) / 2^ω
//   Error = R_ω - main term
//   Weil bound = (ω/2)√p
//
// If R_ω = 0, the clique is truly maximal.
// If |error| << Weil bound, the bound is TIGHT.
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) { if (exp & 1n) r = r * base % mod; base = base * base % mod; exp >>= 1n; }
    return r === 1n ? 1 : -1;
}

function isQR(d, p) { return legendreSymbol(d, p) === 1; }

// Backtracking to find an actual max clique
function findMaxClique(p, B) {
    let bestClique = [];
    function search(clique, startV, bt) {
        if (clique.length > bestClique.length) bestClique = [...clique];
        for (let v = startV; v < p; v++) {
            let ok = true;
            for (const u of clique)
                if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
            if (ok) {
                clique.push(v);
                search(clique, v + 1, bt);
                clique.pop();
                if (bt < B) search(clique, v + 1, bt + 1);
                break;
            }
        }
    }
    search([0], 1, 0);
    return bestClique;
}

// Compute R_k for a clique S
function residualSize(S, p) {
    let count = 0;
    for (let v = 0; v < p; v++) {
        if (S.includes(v)) continue;
        let ok = true;
        for (const s of S) {
            if (!isQR(((v - s) % p + p) % p, p)) { ok = false; break; }
        }
        if (ok) count++;
    }
    return count;
}

// Compute R_k for each PREFIX of the clique (R_1, R_2, ..., R_ω)
function residualProfile(S, p) {
    const profile = [];
    for (let k = 1; k <= S.length; k++) {
        const prefix = S.slice(0, k);
        const rk = residualSize(prefix, p);
        const mainTerm = (p - k) / Math.pow(2, k);
        const error = rk - mainTerm;
        const weilBound = (k / 2) * Math.sqrt(p);
        profile.push({
            k,
            Rk: rk,
            mainTerm: mainTerm.toFixed(1),
            error: error.toFixed(1),
            weilBound: weilBound.toFixed(1),
            errorRatio: (Math.abs(error) / weilBound).toFixed(3)
        });
    }
    return profile;
}

// ═══ TEST ═══
console.log(`  ═══ RESIDUAL NEIGHBORHOOD ANALYSIS ═══\n`);

const testPrimes = [41, 73, 97, 113, 137, 173, 229, 293, 349, 433, 557];

for (const p of testPrimes) {
    const B = Math.min(15, Math.ceil(Math.log2(p)));
    const clique = findMaxClique(p, B);
    const w = clique.length;
    
    console.log(`  P_${p}: ω=${w}, clique={${clique.join(',')}}`);
    console.log(`  ${'k'.padStart(3)} ${'R_k'.padStart(6)} ${'main'.padStart(8)} ${'error'.padStart(8)} ${'Weil'.padStart(8)} ${'|e|/W'.padStart(7)} ${'saturated?'}`);
    
    const profile = residualProfile(clique, p);
    for (const row of profile) {
        const sat = parseFloat(row.errorRatio) > 0.9 ? '⚠️' : '';
        console.log(`  ${String(row.k).padStart(3)} ${String(row.Rk).padStart(6)} ${row.mainTerm.padStart(8)} ${row.error.padStart(8)} ${row.weilBound.padStart(8)} ${row.errorRatio.padStart(7)} ${sat}`);
    }
    
    // Key observation: R_ω should be 0 (maximal clique)
    const rOmega = profile[profile.length - 1].Rk;
    console.log(`  → R_ω = ${rOmega} ${rOmega === 0 ? '✅ (truly maximal)' : '⚠️ NOT maximal!'}`);
    
    // R_{ω-1}: how many extensions were available at the last step?
    if (profile.length >= 2) {
        const rPrev = profile[profile.length - 2].Rk;
        console.log(`  → R_{ω-1} = ${rPrev} (extensions before last vertex added)\n`);
    }
}

// ═══ CRITICAL: Does R_k track the main term well? ═══
console.log(`  ═══ ERROR RATIO SUMMARY ═══\n`);
console.log(`  If |error|/Weil << 1, the Weil bound is LOOSE.`);
console.log(`  If |error|/Weil ≈ 1, the Weil bound is TIGHT.\n`);

for (const p of [113, 229, 433]) {
    const B = Math.min(15, Math.ceil(Math.log2(p)));
    const clique = findMaxClique(p, B);
    const profile = residualProfile(clique, p);
    
    console.log(`  P_${p}: ω=${clique.length}`);
    const ratios = profile.map(r => parseFloat(r.errorRatio));
    console.log(`    max |error|/Weil = ${Math.max(...ratios).toFixed(3)} at k=${profile[ratios.indexOf(Math.max(...ratios))].k}`);
    console.log(`    mean |error|/Weil = ${(ratios.reduce((a,b)=>a+b)/ratios.length).toFixed(3)}`);
    console.log(`    At k=ω: R=${profile[profile.length-1].Rk}, main=${profile[profile.length-1].mainTerm}, error=${profile[profile.length-1].error}`);
    console.log();
}
