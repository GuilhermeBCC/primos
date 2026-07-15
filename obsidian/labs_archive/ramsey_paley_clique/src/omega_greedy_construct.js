#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// GREEDY CONSTRUCTION HYPOTHESIS
// 
// Question: Does the greedy algorithm (always add the smallest
// valid vertex) produce a MAXIMUM clique in Paley graphs?
//
// If YES → ω(P_p) computable in O(p·ω²) = O(p·log²p) = POLYNOMIAL!
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) >> 1;
    while (exp > 0) { if (exp & 1) r = (r * base) % p; base = (base * base) % p; exp >>= 1; }
    return r === 1 ? 1 : -1;
}

function isClique(S, p) {
    for (let i = 0; i < S.length; i++)
        for (let j = i + 1; j < S.length; j++)
            if (legendreSymbol(S[j] - S[i], p) !== 1) return false;
    return true;
}

// Greedy: start at 0, always add the smallest vertex
function greedyClique(p) {
    const clique = [0];
    for (let v = 1; v < p; v++) {
        let ok = true;
        for (const u of clique) {
            if (legendreSymbol(v - u, p) !== 1) { ok = false; break; }
        }
        if (ok) clique.push(v);
    }
    return clique;
}

// Greedy from a specific starting vertex
function greedyFrom(p, start) {
    const clique = [start];
    for (let v = start + 1; v < p; v++) {
        let ok = true;
        for (const u of clique) {
            if (legendreSymbol(((v - u) % p + p) % p, p) !== 1) { ok = false; break; }
        }
        if (ok) clique.push(v);
    }
    // Also wrap around
    for (let v = 0; v < start; v++) {
        let ok = true;
        for (const u of clique) {
            if (legendreSymbol(((v - u) % p + p) % p, p) !== 1) { ok = false; break; }
        }
        if (ok) clique.push(v);
    }
    return clique;
}

// Compute actual omega using BK (optimized for max only)
function findOmega(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = new Set();
        for (let j = 0; j < p; j++)
            if (i !== j && legendreSymbol(j - i, p) === 1)
                adj[i].add(j);
    }
    
    let maxSize = 0;
    function bk(R, P, X) {
        if (P.size === 0 && X.size === 0) {
            if (R.length > maxSize) maxSize = R.length;
            return;
        }
        if (R.length + P.size <= maxSize) return;
        
        let pivot = -1, maxN = -1;
        for (const u of [...P, ...X]) {
            let cnt = 0;
            for (const v of P) if (adj[u].has(v)) cnt++;
            if (cnt > maxN) { maxN = cnt; pivot = u; }
        }
        const candidates = [];
        for (const v of P) if (v === pivot || !adj[pivot].has(v)) candidates.push(v);
        for (const v of candidates) {
            const newP = new Set(), newX = new Set();
            for (const u of P) if (adj[v].has(u)) newP.add(u);
            for (const u of X) if (adj[v].has(u)) newX.add(u);
            R.push(v);
            bk(R, newP, newX);
            R.pop();
            P.delete(v);
            X.add(v);
        }
    }
    
    const allV = new Set();
    for (let i = 0; i < p; i++) allV.add(i);
    bk([], allV, new Set());
    return maxSize;
}

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// ═══ TEST GREEDY ═══
console.log(`  ═══ GREEDY CLIQUE CONSTRUCTION ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'ω'.padStart(2)} ${'greedy'.padStart(7)} ${'match'.padStart(6)} ${'clique'}`);

const primes = [];
for (let p = 5; p <= 300; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    primes.push(p);
}

let hits = 0, total = 0;

for (const p of primes) {
    const [a, b] = gaussCanonical(p);
    const omega = findOmega(p);
    const greedy = greedyClique(p);
    const gSize = greedy.length;
    const match = gSize === omega;
    if (match) hits++;
    total++;
    
    const flag = match ? '✅' : '❌';
    console.log(`  ${String(p).padStart(5)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(omega).padStart(2)} ${String(gSize).padStart(7)} ${flag.padStart(6)} {${greedy.join(',')}}`);
}

console.log(`\n  Greedy = ω: ${hits}/${total} = ${(100*hits/total).toFixed(0)}%\n`);

// ═══ MULTI-START GREEDY ═══
// Try greedy from EVERY starting vertex, take the best
console.log(`  ═══ MULTI-START GREEDY (best over all starts) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'best'.padStart(5)} ${'match'.padStart(6)} ${'#starts'.padStart(8)} ${'example'}`);

let hits2 = 0;
for (const p of primes) {
    if (p > 200) continue; // speed
    const omega = findOmega(p);
    let bestSize = 0, bestClique = [], bestStart = 0, goodStarts = 0;
    
    for (let s = 0; s < p; s++) {
        const g = greedyFrom(p, s);
        if (g.length > bestSize) {
            bestSize = g.length;
            bestClique = g;
            bestStart = s;
        }
        if (g.length === omega) goodStarts++;
    }
    
    const match = bestSize === omega;
    if (match) hits2++;
    const flag = match ? '✅' : '❌';
    console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(bestSize).padStart(5)} ${flag.padStart(6)} ${String(goodStarts).padStart(8)} {${bestClique.slice(0,8).join(',')}}${bestClique.length>8?'...':''}`);
}

console.log(`\n  Multi-start greedy = ω: ${hits2}/${primes.filter(p=>p<=200).length} = ${(100*hits2/primes.filter(p=>p<=200).length).toFixed(0)}%\n`);

// ═══ DETERMINISTIC CONSTRUCTION TEST ═══
// For each p, test: does the consecutive-QR run determine ω?
console.log(`  ═══ CONSECUTIVE QR RUN FROM 1 ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'run'.padStart(4)} ${'firstNQR'.padStart(9)}`);

for (const p of primes.slice(0, 25)) {
    const omega = findOmega(p);
    let run = 0;
    for (let d = 1; d < p; d++) {
        if (legendreSymbol(d, p) === 1) run++;
        else break;
    }
    const firstNQR = run + 1;
    console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(run).padStart(4)} ${String(firstNQR).padStart(9)}`);
}
