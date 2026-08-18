#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// THE ALGORITHM: Backtracking Greedy for ω(Paley(p))
//
// Complexity: O(p · 2^B · ω) where B = backtrack budget
// For B = O(1): this is O(p · log p) = POLYNOMIAL!
//
// Question 1: Does B=3 suffice for ALL p?
// Question 2: Does the algorithm scale to p > 1000?
// Question 3: Can we VERIFY correctness for moderate p?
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

// THE ALGORITHM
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
                
                // Skip this vertex and try alternatives
                if (backtracks < maxBacktrack) {
                    search(clique, v + 1, backtracks + 1);
                }
                break; // only first valid
            }
        }
    }
    
    search([0], 1, 0);
    return { clique: bestClique, nodes: nodesExplored };
}

// BK for verification (only finds max size, not all cliques)
function bkOmega(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = [];
        for (let j = 0; j < p; j++)
            if (i !== j && isQR(j - i, p))
                adj[i].push(j);
    }
    
    let maxSize = 0;
    const adjSet = adj.map(a => new Set(a));
    
    function bk(R, P, X) {
        if (P.length === 0 && X.length === 0) {
            if (R > maxSize) maxSize = R;
            return;
        }
        if (R + P.length <= maxSize) return;
        
        // Pivot
        let pivot = P.length > 0 ? P[0] : X[0];
        let maxN = 0;
        for (const u of [...P, ...X]) {
            let cnt = 0;
            for (const v of P) if (adjSet[u].has(v)) cnt++;
            if (cnt > maxN) { maxN = cnt; pivot = u; }
        }
        
        const candidates = P.filter(v => !adjSet[pivot].has(v));
        const pSet = new Set(P);
        const xSet = new Set(X);
        
        for (const v of candidates) {
            const newP = P.filter(u => adjSet[v].has(u));
            const newX = X.filter(u => adjSet[v].has(u));
            bk(R + 1, newP, newX);
            pSet.delete(v);
            xSet.add(v);
            P = [...pSet];
            X = [...xSet];
        }
    }
    
    bk(0, Array.from({length: p}, (_, i) => i), []);
    return maxSize;
}

// ═══ GENERATE PRIMES ═══
function genPrimes(limit) {
    const primes = [];
    for (let p = 5; p <= limit; p++) {
        if (p % 4 !== 1) continue;
        let isPrime = true;
        for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
        if (!isPrime) continue;
        primes.push(p);
    }
    return primes;
}

// ═══ TEST 1: Scale to large primes ═══
console.log(`  ═══ BACKTRACKING GREEDY: SCALING TEST ═══\n`);
console.log(`  ${'p'.padStart(6)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'B=1'.padStart(4)} ${'B=2'.padStart(4)} ${'B=3'.padStart(4)} ${'B=4'.padStart(4)} ${'B=5'.padStart(4)} ${'ms'.padStart(6)} ${'nodes'.padStart(7)}`);

const largePrimes = genPrimes(3000);

for (const p of largePrimes) {
    const [a, b] = gaussCanonical(p);
    const t0 = Date.now();
    const results = [];
    let finalResult;
    for (let B = 1; B <= 5; B++) {
        const r = backtrackGreedy(p, B);
        results.push(r.clique.length);
        if (B === 5) finalResult = r;
    }
    const dt = Date.now() - t0;
    
    // Check if B=3 equals B=5 (converged)
    const converged = results[2] === results[4];
    const flag = converged ? '' : ' ← NEEDS MORE';
    
    console.log(`  ${String(p).padStart(6)} ${String(a).padStart(3)} ${String(b).padStart(3)} ${String(results[0]).padStart(4)} ${String(results[1]).padStart(4)} ${String(results[2]).padStart(4)} ${String(results[3]).padStart(4)} ${String(results[4]).padStart(4)} ${String(dt).padStart(6)} ${String(finalResult.nodes).padStart(7)}${flag}`);
}

// ═══ TEST 2: Verify correctness with BK for p ≤ 300 ═══
console.log(`\n  ═══ VERIFICATION: Backtrack vs BK (exact) for p ≤ 350 ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'BK ω'.padStart(5)} ${'BT ω'.padStart(5)} ${'match'.padStart(6)} ${'ms(BT)'.padStart(7)} ${'ms(BK)'.padStart(7)}`);

let verified = 0, totalV = 0;
for (const p of genPrimes(350)) {
    const t1 = Date.now();
    const bt = backtrackGreedy(p, 5);
    const dtBT = Date.now() - t1;
    
    const t2 = Date.now();
    const omega = bkOmega(p);
    const dtBK = Date.now() - t2;
    
    const match = bt.clique.length === omega;
    if (match) verified++;
    totalV++;
    
    const flag = match ? '✅' : '❌';
    console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(5)} ${String(bt.clique.length).padStart(5)} ${flag.padStart(6)} ${String(dtBT).padStart(7)} ${String(dtBK).padStart(7)}`);
}

console.log(`\n  Verified: ${verified}/${totalV} = ${(100*verified/totalV).toFixed(0)}%\n`);
