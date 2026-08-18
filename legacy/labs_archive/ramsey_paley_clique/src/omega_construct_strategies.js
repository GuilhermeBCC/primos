#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// CONSTRUCTION STRATEGIES FOR ω-CLIQUES
//
// Strategy 1: Palindromic greedy (build symmetric cliques)
// Strategy 2: Backtracking greedy (backtrack when stuck)
// Strategy 3: Half-difference enumeration (for palindromic)
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) >> 1;
    while (exp > 0) { if (exp & 1) r = (r * base) % p; base = (base * base) % p; exp >>= 1; }
    return r === 1 ? 1 : -1;
}

function isQR(d, p) { return legendreSymbol(d, p) === 1; }

function isClique(S, p) {
    for (let i = 0; i < S.length; i++)
        for (let j = i + 1; j < S.length; j++)
            if (!isQR(((S[j] - S[i]) % p + p) % p, p)) return false;
    return true;
}

// STRATEGY 1: Palindromic half-difference search
// Build clique {center - d_m, ..., center, ..., center + d_m}
function palindromicSearch(p) {
    // QR list
    const qr = [];
    for (let x = 1; x <= (p-1)/2; x++) if (isQR(x, p)) qr.push(x);
    
    let bestClique = [0]; // center only
    
    // Check if d can extend the current half-diffs
    function canExtend(halfDiffs, d) {
        if (!isQR(2 * d % p, p)) return false; // 2d must be QR
        for (const h of halfDiffs) {
            if (!isQR((d + h) % p, p)) return false;
            if (!isQR(((d - h) % p + p) % p, p)) return false;
        }
        return true;
    }
    
    function searchPalindromic(halfDiffs, startIdx) {
        // Current clique size = 2 * halfDiffs.length + 1
        const size = 2 * halfDiffs.length + 1;
        if (size > bestClique.length) {
            // Build the full clique centered at 0
            const clique = [0];
            for (const d of halfDiffs) {
                clique.push(d);
                clique.push(((p - d) % p));
            }
            bestClique = clique.sort((a, b) => a - b);
        }
        
        // Try extending with larger half-diffs
        for (let i = startIdx; i < qr.length; i++) {
            const d = qr[i];
            if (canExtend(halfDiffs, d)) {
                halfDiffs.push(d);
                searchPalindromic(halfDiffs, i + 1);
                halfDiffs.pop();
            }
        }
    }
    
    searchPalindromic([], 0);
    return bestClique;
}

// STRATEGY 2: Simple greedy from 0
function greedyClique(p) {
    const clique = [0];
    for (let v = 1; v < p; v++) {
        let ok = true;
        for (const u of clique) {
            if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
        }
        if (ok) clique.push(v);
    }
    return clique;
}

// STRATEGY 3: Backtracking greedy
// Greedy with depth-1 backtracking: if greedy gets stuck,
// remove last vertex and try next candidate
function backtrackGreedy(p, maxBacktrack = 2) {
    let bestClique = [];
    
    function search(clique, startV, backtracks) {
        if (clique.length > bestClique.length) {
            bestClique = [...clique];
        }
        
        let found = false;
        for (let v = startV; v < p; v++) {
            let ok = true;
            for (const u of clique) {
                if (!isQR(((v - u) % p + p) % p, p)) { ok = false; break; }
            }
            if (ok) {
                clique.push(v);
                search(clique, v + 1, backtracks);
                clique.pop();
                found = true;
                
                // After finding first valid extension, also try skipping it
                if (backtracks < maxBacktrack) {
                    search(clique, v + 1, backtracks + 1);
                }
                break; // greedy: only extend with first valid
            }
        }
    }
    
    search([0], 1, 0);
    return bestClique;
}

// STRATEGY 4: Combined — take best of all strategies
function combinedSearch(p) {
    const s1 = palindromicSearch(p);
    const s2 = greedyClique(p);
    const s3 = backtrackGreedy(p, 3);
    
    let best = s1;
    if (s2.length > best.length) best = s2;
    if (s3.length > best.length) best = s3;
    
    return { best, s1size: s1.length, s2size: s2.length, s3size: s3.length };
}

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

// Known ω values
const knownOmega = {
    5:2, 13:3, 17:3, 29:4, 37:4, 41:5, 53:5, 61:5, 73:5, 89:5,
    97:6, 101:5, 109:6, 113:7, 137:7, 149:7, 157:7, 173:8, 181:7,
    193:7, 197:8, 229:9, 233:7, 241:7, 257:7, 269:8, 277:8, 281:7, 293:8
};

// ═══ TEST ALL STRATEGIES ═══
console.log(`  ═══ CONSTRUCTION STRATEGIES COMPARISON ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'greedy'.padStart(7)} ${'palin'.padStart(6)} ${'backtr'.padStart(7)} ${'best'.padStart(5)} ${'OK'.padStart(3)}`);

const primes = Object.keys(knownOmega).map(Number).sort((a,b) => a-b);
let hits = 0;

for (const p of primes) {
    const omega = knownOmega[p];
    const t0 = Date.now();
    const { best, s1size, s2size, s3size } = combinedSearch(p);
    const dt = Date.now() - t0;
    
    const match = best.length === omega;
    if (match) hits++;
    
    const flag = match ? '✅' : '❌';
    console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(s2size).padStart(7)} ${String(s1size).padStart(6)} ${String(s3size).padStart(7)} ${String(best.length).padStart(5)} ${flag} [${dt}ms]${!match ? ' ← FAIL' : ''}`);
    
    if (!match) {
        console.log(`        best clique: {${best.join(',')}}`);
    }
}

console.log(`\n  Combined accuracy: ${hits}/${primes.length} = ${(100*hits/primes.length).toFixed(0)}%\n`);

// ═══ FOCUS ON FAILURES ═══
console.log(`  ═══ PALINDROMIC SEARCH DETAILS FOR FAILURES ═══\n`);

const failures = primes.filter(p => {
    const { best } = combinedSearch(p);
    return best.length < knownOmega[p];
});

for (const p of failures) {
    console.log(`  P_${p} (ω=${knownOmega[p]}):`);
    
    // Show what palindromic search found at each level
    const qr = [];
    for (let x = 1; x <= (p-1)/2; x++) if (isQR(x, p)) qr.push(x);
    
    // Enumerate all palindromic cliques of each size
    function canExtend(halfDiffs, d) {
        if (!isQR(2 * d % p, p)) return false;
        for (const h of halfDiffs) {
            if (!isQR((d + h) % p, p)) return false;
            if (!isQR(((d - h) % p + p) % p, p)) return false;
        }
        return true;
    }
    
    const countBySize = {};
    function enumerate(halfDiffs, startIdx) {
        const size = 2 * halfDiffs.length + 1;
        countBySize[size] = (countBySize[size] || 0) + 1;
        for (let i = startIdx; i < qr.length; i++) {
            if (canExtend(halfDiffs, qr[i])) {
                halfDiffs.push(qr[i]);
                enumerate(halfDiffs, i + 1);
                halfDiffs.pop();
            }
        }
    }
    enumerate([], 0);
    
    console.log(`    Palindromic clique counts by size: ${JSON.stringify(countBySize)}`);
    console.log(`    Max palindromic: ${Math.max(...Object.keys(countBySize).map(Number))}`);
    console.log();
}
