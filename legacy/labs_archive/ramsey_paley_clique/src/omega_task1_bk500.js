#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// TASK 1: Optimized BK verification up to p=500
// Uses bitset adjacency for fast intersection
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) { if (exp & 1n) r = r * base % mod; base = base * base % mod; exp >>= 1n; }
    return r === 1n ? 1 : -1;
}
function isQR(d, p) { return legendreSymbol(d, p) === 1; }

// Bitset-based BK for exact ω
function bkExact(p) {
    // Build adjacency as Uint32Arrays (bitset)
    const words = Math.ceil(p / 32);
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint32Array(words);
        for (let j = 0; j < p; j++) {
            if (i !== j && isQR(((j - i) % p + p) % p, p)) {
                adj[i][j >> 5] |= 1 << (j & 31);
            }
        }
    }
    
    function intersect(a, b) {
        const r = new Uint32Array(words);
        for (let w = 0; w < words; w++) r[w] = a[w] & b[w];
        return r;
    }
    function bitCount(bs) {
        let c = 0;
        for (let w = 0; w < words; w++) {
            let x = bs[w];
            while (x) { c++; x &= x - 1; }
        }
        return c;
    }
    function toList(bs) {
        const list = [];
        for (let w = 0; w < words; w++) {
            let x = bs[w];
            while (x) {
                const bit = x & (-x);
                list.push((w << 5) + Math.log2(bit & -bit) | 0);
                // faster: count trailing zeros
                let pos = 0, b = bit;
                while (!(b & 1)) { pos++; b >>= 1; }
                list[list.length - 1] = (w << 5) + pos;
                x ^= bit;
            }
        }
        return list;
    }
    function removeBit(bs, v) {
        const r = new Uint32Array(bs);
        r[v >> 5] &= ~(1 << (v & 31));
        return r;
    }
    function addBit(bs, v) {
        const r = new Uint32Array(bs);
        r[v >> 5] |= 1 << (v & 31);
        return r;
    }
    function hasBit(bs, v) {
        return (bs[v >> 5] >> (v & 31)) & 1;
    }
    
    let maxSize = 0;
    let maxClique = [];
    
    function bk(R, Pbs, Xbs, depth) {
        const pCount = bitCount(Pbs);
        const xCount = bitCount(Xbs);
        
        if (pCount === 0 && xCount === 0) {
            if (R.length > maxSize) {
                maxSize = R.length;
                maxClique = [...R];
            }
            return;
        }
        if (R.length + pCount <= maxSize) return;
        
        // Pick pivot from P ∪ X with max |N(u) ∩ P|
        const pxBs = new Uint32Array(words);
        for (let w = 0; w < words; w++) pxBs[w] = Pbs[w] | Xbs[w];
        
        let pivot = -1, maxN = -1;
        const pxList = toList(pxBs);
        for (const u of pxList) {
            const cnt = bitCount(intersect(adj[u], Pbs));
            if (cnt > maxN) { maxN = cnt; pivot = u; }
        }
        
        // Candidates: P \ N(pivot)
        const nonAdj = new Uint32Array(words);
        for (let w = 0; w < words; w++) nonAdj[w] = Pbs[w] & ~adj[pivot][w];
        const candidates = toList(nonAdj);
        
        let curP = new Uint32Array(Pbs);
        let curX = new Uint32Array(Xbs);
        
        for (const v of candidates) {
            const newP = intersect(curP, adj[v]);
            const newX = intersect(curX, adj[v]);
            R.push(v);
            bk(R, newP, newX, depth + 1);
            R.pop();
            curP = removeBit(curP, v);
            curX = addBit(curX, v);
        }
    }
    
    const allP = new Uint32Array(words);
    for (let i = 0; i < p; i++) allP[i >> 5] |= 1 << (i & 31);
    const allX = new Uint32Array(words);
    
    bk([], allP, allX, 0);
    return { omega: maxSize, clique: maxClique };
}

// Backtracking greedy
function backtrackGreedy(p, maxB) {
    let best = 0, bestClique = [];
    function search(clique, startV, bt) {
        if (clique.length > best) { best = clique.length; bestClique = [...clique]; }
        for (let v = startV; v < p; v++) {
            let ok = true;
            for (const u of clique)
                if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
            if (ok) {
                clique.push(v);
                search(clique, v + 1, bt);
                clique.pop();
                if (bt < maxB) search(clique, v + 1, bt + 1);
                break;
            }
        }
    }
    search([0], 1, 0);
    return { omega: best, clique: bestClique };
}

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// ═══ TASK 1: BK verification to p=500 ═══
console.log(`  ═══ TASK 1: BK EXACT vs BACKTRACK (p ≤ 500) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'BK_ω'.padStart(5)} ${'BT_ω'.padStart(5)} ${'match'.padStart(6)} ${'ms_BK'.padStart(7)} ${'ms_BT'.padStart(7)}`);

const primes = [];
for (let p = 5; p <= 500; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    primes.push(p);
}

let verified = 0;
for (const p of primes) {
    const B = Math.min(10, Math.ceil(Math.log2(p)));
    
    const t1 = Date.now();
    const bk = bkExact(p);
    const dtBK = Date.now() - t1;
    
    const t2 = Date.now();
    const bt = backtrackGreedy(p, B);
    const dtBT = Date.now() - t2;
    
    const match = bt.omega === bk.omega;
    if (match) verified++;
    
    const flag = match ? '✅' : '❌';
    console.log(`  ${String(p).padStart(5)} ${String(bk.omega).padStart(5)} ${String(bt.omega).padStart(5)} ${flag.padStart(6)} ${String(dtBK).padStart(7)} ${String(dtBT).padStart(7)}${!match ? ` ← MISMATCH! BK={${bk.clique.join(',')}}` : ''}`);
}

console.log(`\n  Verified: ${verified}/${primes.length} = ${(100*verified/primes.length).toFixed(0)}%\n`);

// ═══ TASK 3: Half B test ═══
console.log(`  ═══ TASK 3: B = ⌈log₂ p⌉ vs B = 2⌈log₂ p⌉ ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'B_half'.padStart(7)} ${'ω_half'.padStart(7)} ${'B_full'.padStart(7)} ${'ω_full'.padStart(7)} ${'BK_ω'.padStart(5)} ${'half_ok'.padStart(8)}`);

let halfOk = 0, totalHalf = 0;
for (const p of primes) {
    const Bhalf = Math.ceil(Math.log2(p));
    const Bfull = 2 * Bhalf;
    const Bcap = Math.min(Bfull, 20);
    
    const btHalf = backtrackGreedy(p, Bhalf);
    const btFull = backtrackGreedy(p, Bcap);
    
    // Use BK for ground truth if we already computed it
    const bk = bkExact(p);
    
    const halfMatch = btHalf.omega === bk.omega;
    if (halfMatch) halfOk++;
    totalHalf++;
    
    const flag = halfMatch ? '✅' : '❌';
    console.log(`  ${String(p).padStart(5)} ${String(Bhalf).padStart(7)} ${String(btHalf.omega).padStart(7)} ${String(Bcap).padStart(7)} ${String(btFull.omega).padStart(7)} ${String(bk.omega).padStart(5)} ${flag.padStart(8)}`);
}

console.log(`\n  Half-B suffices: ${halfOk}/${totalHalf} = ${(100*halfOk/totalHalf).toFixed(0)}%\n`);
