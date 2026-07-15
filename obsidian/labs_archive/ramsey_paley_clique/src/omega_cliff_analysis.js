#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// ANALYSIS v3: The "cliff" phenomenon and what it means
//
// Key finding from v2: smooth extrapolation FAILS (0% accuracy)
// because σ_k has a CLIFF — sudden drop from "many" to "zero"
//
// New approach: look at the TRANSITION itself
// ═══════════════════════════════════════════════════════════

const data = [
    { p:5,   ck:[1, 5, 5] },
    { p:13,  ck:[1, 13, 39, 26] },
    { p:17,  ck:[1, 17, 68, 68] },
    { p:29,  ck:[1, 29, 203, 406, 203] },
    { p:37,  ck:[1, 37, 333, 888, 555] },
    { p:41,  ck:[1, 41, 410, 1230, 1025, 205] },
    { p:53,  ck:[1, 53, 689, 2756, 3445, 1378] },
    { p:61,  ck:[1, 61, 915, 4270, 6100, 1830] },
    { p:73,  ck:[1, 73, 1314, 7446, 13140, 5256] },
    { p:89,  ck:[1, 89, 1958, 13706, 31328, 19580] },
    { p:97,  ck:[1, 97, 2328, 17848, 46560, 41904, 10864] },
    { p:101, ck:[1, 101, 2525, 20200, 53025, 36360] },
    { p:109, ck:[1, 109, 2943, 25506, 73575, 64746, 13734] },
    { p:113, ck:[1, 113, 3164, 28476, 87010, 87010, 22148, 3164] },
    { p:137, ck:[1, 137, 4658, 51238, 197965, 272493, 130424, 27948] },
    { p:149, ck:[1, 149, 5513, 66156, 275650, 385910, 154364, 22052] },
    { p:157, ck:[1, 157, 6123, 77558, 346970, 551070, 285740, 40820] },
    { p:173, ck:[1, 173, 7439, 104146, 520730, 981948, 729022, 208292, 22317] },
    { p:181, ck:[1, 181, 8145, 119460, 619020, 1143558, 711330, 130320] },
    { p:193, ck:[1, 193, 9264, 145136, 802880, 1537824, 907872, 148224] },
    { p:197, ck:[1, 197, 9653, 154448, 868770, 1660316, 945994, 231672, 28959] },
    { p:229, ck:[1, 229, 13053, 243656, 1644678, 4229172, 4263980, 1670784, 234954, 26106] },
    { p:233, ck:[1, 233, 13514, 256766, 1756820, 4486648, 4162312, 1189232] },
    { p:241, ck:[1, 241, 14460, 284380, 2024400, 5436960, 5398400, 1619520] },
    { p:257, ck:[1, 257, 16448, 345408, 2590560, 6899936, 5871936, 1430976] },
];

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// ═══ 1. THE CLIFF: ratio c_{ω}/c_{ω-1} vs c_{ω-1}/c_{ω-2} ═══
console.log(`  ═══ THE CLIFF PHENOMENON ═══\n`);
console.log(`  At k=ω, c_k drops to 0 SUDDENLY. How sharp is the transition?\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'r_{ω-2}'.padStart(10)} ${'r_{ω-1}'.padStart(10)} ${'r_ω'.padStart(10)} ${'cliff'.padStart(10)}`);

for (const d of data) {
    const w = d.ck.length - 1;
    if (w < 3) continue;
    const r = [];
    for (let k = 1; k < d.ck.length; k++) r.push(d.ck[k] / d.ck[k-1]);
    
    const rw2 = w >= 3 ? r[w-2] : NaN;
    const rw1 = r[w-1];
    const rw = r[w-1]; // last ratio (c_ω/c_{ω-1})
    const cliff = rw / rw2; // how much the last ratio drops
    
    console.log(`  ${String(d.p).padStart(5)} ${String(w).padStart(2)} ${rw2.toFixed(4).padStart(10)} ${rw1.toFixed(4).padStart(10)} ${rw.toFixed(4).padStart(10)} ${cliff.toFixed(4).padStart(10)}`);
}

// ═══ 2. ω vs (a, b) — is ω determined by Gaussian integer? ═══
console.log(`\n  ═══ ω vs GAUSSIAN INTEGER (a, b) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'u'.padStart(5)} ${'ω'.padStart(2)} ${'a/b'.padStart(6)} ${'√p'.padStart(6)}`);

for (const d of data) {
    const [a, b] = gaussCanonical(d.p);
    const w = d.ck.length - 1;
    const u = a*a - b*b;
    console.log(`  ${String(d.p).padStart(5)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(u).padStart(5)} ${String(w).padStart(2)} ${(a/b).toFixed(2).padStart(6)} ${Math.sqrt(d.p).toFixed(2).padStart(6)}`);
}

// ═══ 3. PAIRS WITH SIMILAR p BUT DIFFERENT ω ═══
console.log(`\n  ═══ ANOMALOUS PAIRS (similar p, different ω) ═══\n`);
const sorted = [...data].sort((a, b) => a.p - b.p);
for (let i = 1; i < sorted.length; i++) {
    const a = sorted[i-1], b = sorted[i];
    const wa = a.ck.length - 1, wb = b.ck.length - 1;
    if (Math.abs(wa - wb) >= 2) {
        console.log(`  P_${a.p} (ω=${wa}) vs P_${b.p} (ω=${wb}): jump of ${wb-wa}!`);
        const [ga, gb_] = gaussCanonical(a.p);
        const [ga2, gb2] = gaussCanonical(b.p);
        console.log(`    P_${a.p}: (a,b) = (${ga},${gb_}), u = ${ga*ga - gb_*gb_}`);
        console.log(`    P_${b.p}: (a,b) = (${ga2},${gb2}), u = ${ga2*ga2 - gb2*gb2}`);
    }
}

// ═══ 4. WHAT MAKES ω JUMP? ═══
// Look at c_{ω-1} and c_ω — the LAST two levels
// If c_ω is small relative to c_{ω-1}, the clique is "fragile"

console.log(`\n  ═══ FRAGILITY INDEX = c_ω / c_{ω-1} ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c_{ω-1}'.padStart(10)} ${'c_ω'.padStart(10)} ${'fragility'.padStart(10)} ${'c_ω/p'.padStart(8)}`);

for (const d of data) {
    const w = d.ck.length - 1;
    if (w < 2) continue;
    const cprev = d.ck[w-1];
    const clast = d.ck[w];
    const frag = clast / cprev;
    console.log(`  ${String(d.p).padStart(5)} ${String(w).padStart(2)} ${String(cprev).padStart(10)} ${String(clast).padStart(10)} ${frag.toFixed(4).padStart(10)} ${(clast/d.p).toFixed(2).padStart(8)}`);
}

// ═══ 5. KEY INSIGHT ═══
console.log(`\n  ═══ KEY INSIGHT ═══\n`);
console.log(`  The smooth decay model FAILS because:`);
console.log(`  1. σ_k decays NON-UNIFORMLY (accelerates then cliff)`);
console.log(`  2. The cliff location depends on SPECIFIC arithmetic of p`);
console.log(`  3. Same-size primes can have ω differing by 2+\n`);
console.log(`  This means ω(Paley(p)) is ARITHMETICALLY SENSITIVE:`);
console.log(`  it depends on deep number-theoretic structure (a,b,Frobenius,...)`);
console.log(`  NOT just on the size of p.\n`);
console.log(`  IMPLICATION FOR POLYNOMIAL ALGORITHM:`);
console.log(`  Counting c_k for all k requires O(p^{k-3}) at level k.`);
console.log(`  Since ω = O(log p), total cost ≈ O(p^{log p}) = QUASI-POLYNOMIAL.`);
console.log(`  This is NOT polynomial in p.\n`);
console.log(`  ALTERNATIVE APPROACH NEEDED:`);
console.log(`  Instead of counting → detecting zero, we should:`);
console.log(`  1. SEARCH for the maximum clique directly`);
console.log(`  2. Use the ALGEBRAIC STRUCTURE of Paley to guide search`);
console.log(`  3. Exploit that ω-cliques form AFFINE SUBSPACES of F_p`);
