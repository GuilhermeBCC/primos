#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// PROOF INFRASTRUCTURE: Empirical data for formal proof
//
// 1. Measure EXACT greedy error locations (which steps fail?)
// 2. Test if first-valid-vertex is in optimal clique
// 3. Measure R_k density (is induced subgraph quasi-random?)
// 4. Count how many "skips" the optimal path needs
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) { if (exp & 1n) r = r * base % mod; base = base * base % mod; exp >>= 1n; }
    return r === 1n ? 1 : -1;
}
function isQR(d, p) { return legendreSymbol(d, p) === 1; }

// Build adjacency list
function buildAdj(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = [];
        for (let j = 0; j < p; j++)
            if (i !== j && isQR(((j - i) % p + p) % p, p)) adj[i].push(j);
    }
    return adj;
}

// Greedy clique from vertex 0 — track which vertices are chosen
function greedyClique(p) {
    const clique = [0];
    for (let v = 1; v < p; v++) {
        let ok = true;
        for (const u of clique) if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
        if (ok) clique.push(v);
    }
    return clique;
}

// Backtracking to find optimal clique (BK-based, return clique)
function findOptimal(p) {
    const words = Math.ceil(p / 32);
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint32Array(words);
        for (let j = 0; j < p; j++)
            if (i !== j && isQR(((j - i) % p + p) % p, p)) adj[i][j >> 5] |= 1 << (j & 31);
    }
    function intersect(a, b) { const r = new Uint32Array(words); for (let w = 0; w < words; w++) r[w] = a[w] & b[w]; return r; }
    function bitCount(bs) { let c = 0; for (let w = 0; w < words; w++) { let x = bs[w]; while (x) { c++; x &= x-1; } } return c; }
    function toList(bs) { const l = []; for (let w = 0; w < words; w++) { let x = bs[w]; while (x) { const b = x & (-x); let pos = 0, t = b; while (!(t&1)) { pos++; t>>=1; } l.push((w<<5)+pos); x ^= b; } } return l; }
    function removeBit(bs, v) { const r = new Uint32Array(bs); r[v>>5] &= ~(1 << (v&31)); return r; }
    function addBit(bs, v) { const r = new Uint32Array(bs); r[v>>5] |= 1 << (v&31); return r; }
    
    let best = [], maxSize = 0;
    function bk(R, Pbs, Xbs) {
        const pCount = bitCount(Pbs), xCount = bitCount(Xbs);
        if (pCount === 0 && xCount === 0) { if (R.length > maxSize) { maxSize = R.length; best = [...R]; } return; }
        if (R.length + pCount <= maxSize) return;
        const pxBs = new Uint32Array(words); for (let w = 0; w < words; w++) pxBs[w] = Pbs[w] | Xbs[w];
        let pivot = -1, maxN = -1;
        for (const u of toList(pxBs)) { const cnt = bitCount(intersect(adj[u], Pbs)); if (cnt > maxN) { maxN = cnt; pivot = u; } }
        const nonAdj = new Uint32Array(words); for (let w = 0; w < words; w++) nonAdj[w] = Pbs[w] & ~adj[pivot][w];
        let curP = new Uint32Array(Pbs), curX = new Uint32Array(Xbs);
        for (const v of toList(nonAdj)) {
            R.push(v); bk(R, intersect(curP, adj[v]), intersect(curX, adj[v])); R.pop();
            curP = removeBit(curP, v); curX = addBit(curX, v);
        }
    }
    const allP = new Uint32Array(words);
    for (let i = 0; i < p; i++) allP[i >> 5] |= 1 << (i & 31);
    bk([], allP, new Uint32Array(words));
    return best.sort((a,b) => a-b);
}

// Given an optimal clique, trace through greedy and count SKIPS needed
function traceGreedyVsOptimal(p, optimal) {
    const optSet = new Set(optimal);
    const trace = [];
    const clique = [];
    let skips = 0;
    let optIdx = 0;
    
    // The greedy scans 0, 1, 2, ..., p-1 and adds valid vertices
    // The optimal clique has vertices in sorted order
    // At each greedy step, if the first valid vertex is NOT in optimal, it's a "skip point"
    
    for (let v = 0; v < p; v++) {
        let ok = true;
        for (const u of clique) if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
        if (!ok) continue;
        
        // v is valid. Is v in the optimal clique?
        if (optSet.has(v)) {
            trace.push({ v, inOpt: true, skip: false });
            clique.push(v);
        } else {
            // Greedy would pick v, but optimal doesn't contain v
            // This is where a "skip" is needed
            trace.push({ v, inOpt: false, skip: true });
            // In greedy mode, we ADD v (wrong choice)
            // In optimal mode, we SKIP v
            skips++;
            clique.push(v); // greedy adds it
        }
    }
    
    return { trace, skips, greedySize: clique.length };
}

// Better: simulate the branching tree to find optimal path
function findOptimalPath(p, optimal) {
    const optSet = new Set(optimal);
    
    // Rebuild the greedy decisions step by step
    // At each step, the clique has some vertices
    // We scan for the FIRST valid vertex
    // If it's in optimal → no skip
    // If it's NOT in optimal → we need to skip it (cost 1) and try next valid
    
    let clique = [];
    let totalSkips = 0;
    let stepDetails = [];
    
    // We need to build the clique that matches optimal
    // Starting from empty, add optimal[0], then optimal[1], etc.
    // At each step, count how many valid-but-wrong vertices appear BEFORE the optimal one
    
    for (let oi = 0; oi < optimal.length; oi++) {
        const target = optimal[oi];
        const startV = oi === 0 ? 0 : optimal[oi-1] + 1;
        let skipsAtStep = 0;
        
        for (let v = startV; v <= target; v++) {
            let ok = true;
            for (const u of clique) if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
            if (!ok) continue;
            
            if (v === target) {
                // Found the target
                stepDetails.push({ step: oi, target: v, skipsNeeded: skipsAtStep });
                break;
            } else {
                // v is valid but NOT the target — need to skip
                skipsAtStep++;
            }
        }
        
        totalSkips += stepDetails[stepDetails.length-1].skipsNeeded;
        clique.push(target);
    }
    
    return { totalSkips, stepDetails };
}

// ═══ MAIN ═══
console.log(`  ═══ GREEDY vs OPTIMAL: SKIP ANALYSIS ═══\n`);

const testPrimes = [];
for (let p = 5; p <= 461; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    testPrimes.push(p);
}

console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(3)} ${'grdy'.padStart(5)} ${'γ'.padStart(3)} ${'skips_opt'.padStart(10)} ${'max_skip_at_step'.padStart(17)} ${'skip_profile'}`);

const allSkips = [];
const allGaps = [];
const allMaxAtStep = [];

for (const p of testPrimes) {
    const t0 = Date.now();
    const optimal = findOptimal(p);
    const greedy = greedyClique(p);
    const dt = Date.now() - t0;
    
    if (dt > 120000) { console.log(`  [TIMEOUT at p=${p}]`); break; }
    
    const omega = optimal.length;
    const gap = omega - greedy.length;
    
    // Find the optimal path through the greedy tree
    const pathInfo = findOptimalPath(p, optimal);
    
    const maxSkipAtStep = Math.max(...pathInfo.stepDetails.map(s => s.skipsNeeded), 0);
    const skipProfile = pathInfo.stepDetails.map(s => s.skipsNeeded).join(',');
    
    allSkips.push(pathInfo.totalSkips);
    allGaps.push(gap);
    allMaxAtStep.push(maxSkipAtStep);
    
    if (gap > 0 || pathInfo.totalSkips > 2 || omega >= 9) {
        console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(3)} ${String(greedy.length).padStart(5)} ${String(gap).padStart(3)} ${String(pathInfo.totalSkips).padStart(10)} ${String(maxSkipAtStep).padStart(17)} [${skipProfile}]`);
    }
}

console.log(`\n  ═══ SKIP STATISTICS ═══\n`);
console.log(`  Primes tested: ${testPrimes.length}`);
console.log(`  max γ (greedy gap): ${Math.max(...allGaps)}`);
console.log(`  max total skips to reach optimal: ${Math.max(...allSkips)}`);
console.log(`  max skips at any single step: ${Math.max(...allMaxAtStep)}`);
console.log(`  mean total skips: ${(allSkips.reduce((a,b)=>a+b)/allSkips.length).toFixed(2)}`);

console.log(`\n  Skip distribution (total):`);
for (let s = 0; s <= Math.max(...allSkips); s++) {
    const cnt = allSkips.filter(x => x === s).length;
    if (cnt > 0) console.log(`    skips=${s}: ${cnt}/${allSkips.length}`);
}

console.log(`\n  Max-skip-at-single-step distribution:`);
for (let s = 0; s <= Math.max(...allMaxAtStep); s++) {
    const cnt = allMaxAtStep.filter(x => x === s).length;
    if (cnt > 0) console.log(`    max_step_skip=${s}: ${cnt}/${allMaxAtStep.length}`);
}

// KEY INSIGHT: Does the greedy's first choice being wrong correlate with step number?
console.log(`\n  ═══ KEY QUESTION: At which step does the greedy first err? ═══\n`);
console.log(`  If errors cluster at early steps → structural issue`);
console.log(`  If errors cluster at late steps → quasi-random noise\n`);
