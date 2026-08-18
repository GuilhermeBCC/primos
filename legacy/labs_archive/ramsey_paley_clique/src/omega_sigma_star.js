#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// σ*(p) V2: Use orbit normalization instead of full enumeration
//
// Strategy:
//   1. Find ONE ω-clique via BK
//   2. Generate ALL orbit representatives via AGL_0 action
//   3. For each rep containing 0, compute skips
//   4. σ*(p) = min over all reps
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) { if (exp & 1n) r = r * base % mod; base = base * base % mod; exp >>= 1n; }
    return r === 1n ? 1 : -1;
}
function isQR(d, p) { return legendreSymbol(d, p) === 1; }

// Find ONE max clique via BK
function findOneMaxClique(p) {
    const words = Math.ceil(p / 32);
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint32Array(words);
        for (let j = 0; j < p; j++)
            if (i !== j && isQR(((j - i) % p + p) % p, p)) adj[i][j >> 5] |= 1 << (j & 31);
    }
    function intersect(a, b) { const r = new Uint32Array(words); for (let w = 0; w < words; w++) r[w] = a[w] & b[w]; return r; }
    function bitCount(bs) { let c = 0; for (let w = 0; w < words; w++) { let x = bs[w]; while(x) { c++; x &= x-1; } } return c; }
    function toList(bs) { const l = []; for (let w = 0; w < words; w++) for (let b = 0; b < 32 && (w*32+b) < p; b++) if (bs[w] & (1 << b)) l.push(w*32+b); return l; }
    function removeBit(bs, v) { const r = new Uint32Array(bs); r[v >> 5] &= ~(1 << (v & 31)); return r; }
    function addBit(bs, v) { const r = new Uint32Array(bs); r[v >> 5] |= 1 << (v & 31); return r; }
    
    let best = [];
    function bk(R, Pbs, Xbs) {
        const pCount = bitCount(Pbs);
        if (pCount === 0 && bitCount(Xbs) === 0) { if (R.length > best.length) best = [...R]; return; }
        if (R.length + pCount <= best.length) return;
        const pxBs = new Uint32Array(words); for (let w = 0; w < words; w++) pxBs[w] = Pbs[w] | Xbs[w];
        let pivot = -1, maxN = -1;
        for (const u of toList(pxBs)) { const cnt = bitCount(intersect(adj[u], Pbs)); if (cnt > maxN) { maxN = cnt; pivot = u; } }
        const cands = toList(Pbs).filter(v => !(adj[pivot][v >> 5] & (1 << (v & 31))));
        let curP = new Uint32Array(Pbs), curX = new Uint32Array(Xbs);
        for (const v of cands) {
            R.push(v); bk(R, intersect(curP, adj[v]), intersect(curX, adj[v])); R.pop();
            curP = removeBit(curP, v); curX = addBit(curX, v);
        }
    }
    const allP = new Uint32Array(words);
    for (let i = 0; i < p; i++) allP[i >> 5] |= 1 << (i & 31);
    bk([], allP, new Uint32Array(words));
    return best.sort((a, b) => a - b);
}

// Generate ALL ω-cliques from one via AGL_0 action
function generateOrbit(p, seed) {
    const omega = seed.length;
    const qrs = [];
    for (let a = 1; a < p; a++) if (isQR(a, p)) qrs.push(a);
    
    const seen = new Set();
    const cliques0 = []; // cliques containing 0
    
    for (const a of qrs) {
        for (let b = 0; b < p; b++) {
            // Apply x -> a*x + b
            const mapped = seed.map(s => (a * s + b) % p).sort((x, y) => x - y);
            const key = mapped.join(',');
            if (seen.has(key)) continue;
            seen.add(key);
            
            if (mapped[0] === 0) {
                cliques0.push(mapped);
            }
        }
    }
    
    return { total: seen.size, cliques0 };
}

// Compute skip profile for reaching a specific ω-clique via greedy from 0
function skipProfile(p, target) {
    const sorted = [...target].sort((a, b) => a - b);
    let clique = [];
    let profile = [];
    
    for (let oi = 0; oi < sorted.length; oi++) {
        const tgt = sorted[oi];
        const startV = clique.length === 0 ? 0 : clique[clique.length - 1] + 1;
        let skipsHere = 0;
        
        for (let v = startV; v <= tgt; v++) {
            let ok = true;
            for (const u of clique) if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
            if (!ok) continue;
            if (v < tgt) skipsHere++;
        }
        profile.push(skipsHere);
        clique.push(tgt);
    }
    
    return { profile, total: profile.reduce((a, b) => a + b, 0) };
}

// Greedy clique from 0
function greedyClique(p) {
    const clique = [0];
    for (let v = 1; v < p; v++) {
        let ok = true;
        for (const u of clique) if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
        if (ok) clique.push(v);
    }
    return clique;
}

// ═══ MAIN ═══
console.log(`  ═══ σ*(p) V2: VIA ORBIT GENERATION ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(3)} ${'c_ω'.padStart(7)} ${'c_0'.padStart(6)} ${'γ'.padStart(3)} ${'σ*'.padStart(4)} ${'σ*<γ?'.padStart(7)} ${'min_skip_profile'}`);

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
    const t0 = Date.now();
    
    // Step 1: Find one max clique
    const seed = findOneMaxClique(p);
    const omega = seed.length;
    
    // Step 2: Generate orbit to find ALL cliques containing 0
    const { total: cOmega, cliques0 } = generateOrbit(p, seed);
    
    // Step 3: Greedy gap
    const greedy = greedyClique(p);
    const gap = omega - greedy.length;
    
    // Step 4: Find minimum skips over all cliques containing 0
    let minSkips = Infinity;
    let minProfile = null;
    
    for (const c of cliques0) {
        const sp = skipProfile(p, c);
        if (sp.total < minSkips) {
            minSkips = sp.total;
            minProfile = sp.profile;
        }
        if (minSkips === 0) break; // can't do better
    }
    
    const dt = Date.now() - t0;
    if (dt > 300000) { console.log(`  [TIMEOUT at p=${p}]`); break; }
    
    const better = minSkips < gap ? '✅ YES' : (gap === 0 && minSkips === 0 ? '= 0' : 'no');
    
    results.push({ p, omega, cOmega, c0: cliques0.length, gap, sigmaStar: minSkips, profile: minProfile });
    
    console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(3)} ${String(cOmega).padStart(7)} ${String(cliques0.length).padStart(6)} ${String(gap).padStart(3)} ${String(minSkips).padStart(4)} ${better.padStart(7)} [${minProfile.join(',')}]`);
}

// Summary
console.log(`\n  ═══ SUMMARY ═══`);
console.log(`  Primes tested: ${results.length}`);
console.log(`  max γ: ${Math.max(...results.map(r => r.gap))}`);
console.log(`  max σ*: ${Math.max(...results.map(r => r.sigmaStar))}`);
console.log(`  σ* < γ (multipath helps): ${results.filter(r => r.sigmaStar < r.gap && r.gap > 0).length}/${results.filter(r => r.gap > 0).length} (among γ>0)`);
console.log(`  σ* = 0 (greedy perfect from 0): ${results.filter(r => r.sigmaStar === 0).length}/${results.length}`);
console.log(`  B = ⌈log₂p⌉ sufficient (σ* ≤ B): ${results.filter(r => r.sigmaStar <= Math.ceil(Math.log2(r.p))).length}/${results.length}`);

// Distribution
console.log(`\n  σ* distribution:`);
for (let s = 0; s <= Math.max(...results.map(r => r.sigmaStar)); s++) {
    const cnt = results.filter(r => r.sigmaStar === s).length;
    if (cnt > 0) console.log(`    σ*=${s}: ${cnt}/${results.length}`);
}
