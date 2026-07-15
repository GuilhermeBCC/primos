#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// TASK 4 SUPPLEMENT: Verify orbit counting formula
// Compute N_{0,1} = number of ω-cliques containing {0,1}
// Verify: c_ω = N_{0,1} * p(p-1) / (2 * C(ω,2))
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) { if (exp & 1n) r = r * base % mod; base = base * base % mod; exp >>= 1n; }
    return r === 1n ? 1 : -1;
}
function isQR(d, p) { return legendreSymbol(d, p) === 1; }

// BK exact for small p
function bkAllMax(p) {
    const words = Math.ceil(p / 32);
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint32Array(words);
        for (let j = 0; j < p; j++) {
            if (i !== j && isQR(((j - i) % p + p) % p, p)) adj[i][j >> 5] |= 1 << (j & 31);
        }
    }
    
    function intersect(a, b) { const r = new Uint32Array(words); for (let w = 0; w < words; w++) r[w] = a[w] & b[w]; return r; }
    function bitCount(bs) { let c = 0; for (let w = 0; w < words; w++) { let x = bs[w]; while (x) { c++; x &= x-1; } } return c; }
    function toList(bs) { const l = []; for (let w = 0; w < words; w++) { let x = bs[w]; while (x) { const b = x & (-x); let pos = 0, t = b; while (!(t&1)) { pos++; t>>=1; } l.push((w<<5)+pos); x ^= b; } } return l; }
    function removeBit(bs, v) { const r = new Uint32Array(bs); r[v>>5] &= ~(1 << (v&31)); return r; }
    function addBit(bs, v) { const r = new Uint32Array(bs); r[v>>5] |= 1 << (v&31); return r; }
    
    let maxSize = 0;
    const allMax = [];
    
    function bk(R, Pbs, Xbs) {
        const pCount = bitCount(Pbs), xCount = bitCount(Xbs);
        if (pCount === 0 && xCount === 0) {
            if (R.length > maxSize) { maxSize = R.length; allMax.length = 0; }
            if (R.length === maxSize) allMax.push([...R]);
            return;
        }
        if (R.length + pCount <= maxSize) return;
        
        const pxBs = new Uint32Array(words);
        for (let w = 0; w < words; w++) pxBs[w] = Pbs[w] | Xbs[w];
        let pivot = -1, maxN = -1;
        for (const u of toList(pxBs)) { const cnt = bitCount(intersect(adj[u], Pbs)); if (cnt > maxN) { maxN = cnt; pivot = u; } }
        
        const nonAdj = new Uint32Array(words);
        for (let w = 0; w < words; w++) nonAdj[w] = Pbs[w] & ~adj[pivot][w];
        
        let curP = new Uint32Array(Pbs), curX = new Uint32Array(Xbs);
        for (const v of toList(nonAdj)) {
            R.push(v);
            bk(R, intersect(curP, adj[v]), intersect(curX, adj[v]));
            R.pop();
            curP = removeBit(curP, v);
            curX = addBit(curX, v);
        }
    }
    
    const allP = new Uint32Array(words);
    for (let i = 0; i < p; i++) allP[i >> 5] |= 1 << (i & 31);
    bk([], allP, new Uint32Array(words));
    return { omega: maxSize, cliques: allMax, count: allMax.length };
}

function binom(n, k) {
    if (k > n || k < 0) return 0;
    if (k === 0) return 1;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

console.log(`  ═══ ORBIT COUNTING VERIFICATION ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(3)} ${'c_ω'.padStart(7)} ${'|Aut|'.padStart(7)} ${'N_{0,1}'.padStart(7)} ${'c/|A|'.padStart(7)} ${'#orb'.padStart(5)} ${'verified'}`);

const testPrimes = [41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 197];

for (const p of testPrimes) {
    const t0 = Date.now();
    const result = bkAllMax(p);
    const dt = Date.now() - t0;
    if (dt > 60000) { console.log(`  [TIMEOUT at p=${p}]`); break; }
    
    const omega = result.omega;
    const cOmega = result.count;
    const autSize = p * (p - 1) / 2;
    
    // Count cliques containing {0, 1}
    const N01 = result.cliques.filter(c => c.includes(0) && c.includes(1)).length;
    
    // Verify double counting: c_ω * C(ω,2) = #edges * N_{0,1} / 1 (transitive on edges)
    // c_ω * C(ω,2) = (p(p-1)/2) * N_{0,1}
    const lhs = cOmega * binom(omega, 2);
    const rhs = autSize * N01;
    const verified = lhs === rhs ? '✅' : `❌ ${lhs} vs ${rhs}`;
    
    // #orbits ≈ c_ω / (autSize / |Stab|)
    // If Stab = 1: #orbits = c_ω / autSize
    const approxOrbits = cOmega / autSize;
    
    // Count actual orbits by normalizing all cliques
    const normalized = new Set();
    for (const clique of result.cliques) {
        // Normalize: translate to put min at 0, then scale
        const sorted = [...clique].sort((a,b) => a-b);
        const shifted = sorted.map(x => (x - sorted[0] + p) % p);
        // Find the canonical form: apply all automorphisms and take lexicographic min
        let canon = shifted.join(',');
        // Try all QR multipliers
        for (let a = 1; a < p; a++) {
            if (!isQR(a, p)) continue;
            const mapped = shifted.map(x => (a * x) % p).sort((a,b) => a-b);
            const key = mapped.join(',');
            if (key < canon) canon = key;
        }
        normalized.add(canon);
    }
    const numOrbits = normalized.size;
    
    console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(3)} ${String(cOmega).padStart(7)} ${String(autSize).padStart(7)} ${String(N01).padStart(7)} ${approxOrbits.toFixed(2).padStart(7)} ${String(numOrbits).padStart(5)} ${verified}`);
}
