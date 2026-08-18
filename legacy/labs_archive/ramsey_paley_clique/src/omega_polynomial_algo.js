#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// THE POLYNOMIAL ALGORITHM: B = O(log p)
//
// Key insight: ω(Paley(p)) = O(log p), so even with
// B = ω backtrack steps, cost is O(p · 2^ω · ω) = O(p³ log p)
// which is POLYNOMIAL in p!
//
// This script tests convergence with B = 2⌈log₂ p⌉
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) >> 1;
    while (exp > 0) { if (exp & 1) r = (r * base) % p; base = (base * base) % p; exp >>= 1; }
    return r === 1 ? 1 : -1;
}

function isQR(d, p) { return legendreSymbol(d, p) === 1; }

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// IMPROVED: also try palindromic construction
function palindromicMax(p) {
    const qr = [];
    for (let x = 1; x <= (p-1)/2; x++) if (isQR(x, p)) qr.push(x);
    
    let bestSize = 1;
    
    function canExtend(halfDiffs, d) {
        if (!isQR(2 * d % p, p)) return false;
        for (const h of halfDiffs) {
            if (!isQR((d + h) % p, p)) return false;
            if (!isQR(((d - h) % p + p) % p, p)) return false;
        }
        return true;
    }
    
    function search(halfDiffs, startIdx) {
        const size = 2 * halfDiffs.length + 1;
        if (size > bestSize) bestSize = size;
        for (let i = startIdx; i < qr.length; i++) {
            if (canExtend(halfDiffs, qr[i])) {
                halfDiffs.push(qr[i]);
                search(halfDiffs, i + 1);
                halfDiffs.pop();
            }
        }
    }
    
    search([], 0);
    return bestSize;
}

// The backtracking greedy
function backtrackGreedy(p, maxBacktrack) {
    let bestClique = [];
    let nodesExplored = 0;
    
    function search(clique, startV, backtracks) {
        nodesExplored++;
        if (clique.length > bestClique.length) {
            bestClique = [...clique];
        }
        
        for (let v = startV; v < p; v++) {
            let ok = true;
            for (const u of clique) {
                if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
            }
            if (ok) {
                clique.push(v);
                search(clique, v + 1, backtracks);
                clique.pop();
                
                if (backtracks < maxBacktrack) {
                    search(clique, v + 1, backtracks + 1);
                }
                break;
            }
        }
    }
    
    search([0], 1, 0);
    return { size: bestClique.length, clique: bestClique, nodes: nodesExplored };
}

// FULL backtracking (no greedy constraint — enumerate all maximal)
// This explores ALL branches, not just first-valid
function fullBacktrack(p, maxSize) {
    let bestSize = 0;
    let bestClique = [];
    
    function search(clique, candidates) {
        if (candidates.length === 0) {
            if (clique.length > bestSize) {
                bestSize = clique.length;
                bestClique = [...clique];
            }
            return;
        }
        if (clique.length + candidates.length <= bestSize) return;
        
        for (let i = 0; i < candidates.length; i++) {
            const v = candidates[i];
            const newCandidates = [];
            for (let j = i + 1; j < candidates.length; j++) {
                if (isQR(((candidates[j] - v) % p + p) % p, p)) {
                    newCandidates.push(candidates[j]);
                }
            }
            clique.push(v);
            search(clique, newCandidates);
            clique.pop();
        }
    }
    
    // Start: candidates = all vertices adjacent to 0 (since we fix 0 in clique)
    const adj0 = [];
    for (let v = 1; v < p; v++) if (isQR(v, p)) adj0.push(v);
    search([0], adj0);
    return { size: bestSize, clique: bestClique };
}

// ═══ TEST WITH ADAPTIVE B ═══
console.log(`  ═══ ADAPTIVE B = 2⌈log₂ p⌉ ═══\n`);

const primes = [];
for (let p = 5; p <= 2000; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    primes.push(p);
}

// First: find where B=5 fails and test adaptive B
const failingPrimes = [];

console.log(`  ${'p'.padStart(5)} ${'B'.padStart(3)} ${'ω_BT'.padStart(5)} ${'ω_pal'.padStart(6)} ${'best'.padStart(5)} ${'ms'.padStart(6)} ${'nodes'.padStart(7)} ${'converged'.padStart(10)}`);

for (const p of primes) {
    const B_adaptive = 2 * Math.ceil(Math.log2(p));
    const t0 = Date.now();
    
    // Run with B_adaptive
    const bt = backtrackGreedy(p, B_adaptive);
    
    // Also run palindromic (fast)
    const pal = palindromicMax(p);
    
    const best = Math.max(bt.size, pal);
    const dt = Date.now() - t0;
    
    // Check convergence: does B_adaptive-1 give the same result?
    const bt_prev = backtrackGreedy(p, B_adaptive - 1);
    const converged = bt.size === bt_prev.size;
    
    if (!converged || p <= 350 || p % 200 < 10 || best >= 10) {
        const flag = converged ? '✅' : '⚠️';
        console.log(`  ${String(p).padStart(5)} ${String(B_adaptive).padStart(3)} ${String(bt.size).padStart(5)} ${String(pal).padStart(6)} ${String(best).padStart(5)} ${String(dt).padStart(6)} ${String(bt.nodes).padStart(7)} ${flag.padStart(10)}`);
    }
    
    if (!converged) failingPrimes.push(p);
}

console.log(`\n  Failing primes (B_adaptive not converged): ${failingPrimes.length}`);
if (failingPrimes.length > 0) {
    console.log(`  ${failingPrimes.slice(0, 20).join(', ')}`);
}

// ═══ FULL VERIFICATION for moderate primes ═══
console.log(`\n  ═══ FULL BACKTRACK VERIFICATION (p ≤ 500) ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'BT'.padStart(4)} ${'full'.padStart(5)} ${'match'.padStart(6)} ${'ms(BT)'.padStart(7)} ${'ms(full)'.padStart(8)}`);

let verified = 0, totalV = 0;
for (const p of primes.filter(p => p <= 500)) {
    const B = 2 * Math.ceil(Math.log2(p));
    
    const t1 = Date.now();
    const bt = backtrackGreedy(p, B);
    const dtBT = Date.now() - t1;
    
    const t2 = Date.now();
    const full = fullBacktrack(p, 0);
    const dtFull = Date.now() - t2;
    
    const palSize = palindromicMax(p);
    const btBest = Math.max(bt.size, palSize);
    
    const match = btBest >= full.size;
    if (match) verified++;
    totalV++;
    
    const flag = match ? '✅' : '❌';
    console.log(`  ${String(p).padStart(5)} ${String(btBest).padStart(4)} ${String(full.size).padStart(5)} ${flag.padStart(6)} ${String(dtBT).padStart(7)} ${String(dtFull).padStart(8)}`);
    
    if (!match) {
        console.log(`    BT clique: {${bt.clique.join(',')}}`);
        console.log(`    Full clique: {${full.clique.join(',')}}`);
    }
}

console.log(`\n  Full verification: ${verified}/${totalV} = ${(100*verified/totalV).toFixed(0)}%`);
