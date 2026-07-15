#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E1: OVERLAP MEASUREMENT BETWEEN ω-CLIQUES
// 
// For each prime p ≡ 1 (mod 4):
// 1. Find ALL ω-cliques containing {0,1} via BK
// 2. For each pair: compute |Q₁ ∩ Q₂| - 2 (overlap beyond {0,1})
// 3. Report: mean, max, distribution of overlaps
// 4. KEY QUESTION: Is mean overlap O(1) and decreasing with p?
//
// This directly tests whether the AGL₀ approach (A3) to the 
// CGW barrier is viable.
// ═══════════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1n, base = BigInt(m), exp = BigInt((p - 1) >> 1), mod = BigInt(p);
    while (exp > 0n) {
        if (exp & 1n) r = r * base % mod;
        base = base * base % mod;
        exp >>= 1n;
    }
    return Number(r) === 1 ? 1 : -1;
}

function isQR(a, p) {
    const m = ((a % p) + p) % p;
    if (m === 0) return false;
    return legendreSymbol(m, p) === 1;
}

// Build adjacency for Paley graph P_p
function buildPaleyAdj(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) adj[i] = new Set();
    for (let i = 0; i < p; i++) {
        for (let j = i + 1; j < p; j++) {
            if (isQR(j - i, p)) {
                adj[i].add(j);
                adj[j].add(i);
            }
        }
    }
    return adj;
}

// Find ALL maximum cliques containing the set 'required' using BK
function findAllMaxCliques(adj, p, required) {
    const allCliques = [];
    let maxSize = 0;

    // Start with P = common neighbors of all required vertices (and > max(required))
    let candidates = new Set();
    const minV = Math.max(...required);
    for (let v = minV + 1; v < p; v++) {
        let ok = true;
        for (const r of required) {
            if (!adj[r].has(v)) { ok = false; break; }
        }
        if (ok) candidates.add(v);
    }

    function bk(R, P, X) {
        if (P.size === 0 && X.size === 0) {
            if (R.length > maxSize) {
                maxSize = R.length;
                allCliques.length = 0; // clear smaller
                allCliques.push([...R]);
            } else if (R.length === maxSize) {
                allCliques.push([...R]);
            }
            return;
        }
        if (R.length + P.size <= maxSize) return; // pruning (won't beat max)

        // Pivot: choose u from P ∪ X maximizing |P ∩ N(u)|
        let bestU = -1, bestCount = -1;
        for (const u of P) {
            let c = 0;
            for (const v of P) if (adj[u].has(v)) c++;
            if (c > bestCount) { bestCount = c; bestU = u; }
        }
        for (const u of X) {
            let c = 0;
            for (const v of P) if (adj[u].has(v)) c++;
            if (c > bestCount) { bestCount = c; bestU = u; }
        }

        // Iterate over P \ N(pivot)
        const candidates = [];
        for (const v of P) {
            if (bestU >= 0 && adj[bestU].has(v)) continue;
            candidates.push(v);
        }

        for (const v of candidates) {
            const newP = new Set();
            const newX = new Set();
            for (const u of P) if (adj[v].has(u)) newP.add(u);
            for (const u of X) if (adj[v].has(u)) newX.add(u);
            
            R.push(v);
            bk(R, newP, newX);
            R.pop();
            
            P.delete(v);
            X.add(v);
        }
    }

    bk([...required], candidates, new Set());

    // Only keep the maximum ones
    return allCliques.filter(c => c.length === maxSize);
}

// Compute overlap statistics for a list of cliques
function overlapStats(cliques, prefixSize) {
    const n = cliques.length;
    if (n <= 1) return { mean: 0, max: 0, min: 0, histogram: {}, pairs: 0 };

    let totalOverlap = 0;
    let maxOverlap = 0;
    let minOverlap = Infinity;
    const histogram = {};
    let pairs = 0;

    // For efficiency, convert cliques to Sets
    const sets = cliques.map(c => new Set(c));

    // Sample if too many pairs
    const maxPairs = 500000;
    const totalPairs = n * (n - 1) / 2;
    const doSample = totalPairs > maxPairs;

    if (doSample) {
        // Random sampling
        for (let s = 0; s < maxPairs; s++) {
            const i = Math.floor(Math.random() * n);
            let j = Math.floor(Math.random() * (n - 1));
            if (j >= i) j++;
            
            let overlap = 0;
            for (const v of sets[i]) {
                if (sets[j].has(v)) overlap++;
            }
            overlap -= prefixSize; // subtract the forced prefix
            
            totalOverlap += overlap;
            if (overlap > maxOverlap) maxOverlap = overlap;
            if (overlap < minOverlap) minOverlap = overlap;
            histogram[overlap] = (histogram[overlap] || 0) + 1;
            pairs++;
        }
    } else {
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                let overlap = 0;
                for (const v of sets[i]) {
                    if (sets[j].has(v)) overlap++;
                }
                overlap -= prefixSize;
                
                totalOverlap += overlap;
                if (overlap > maxOverlap) maxOverlap = overlap;
                if (overlap < minOverlap) minOverlap = overlap;
                histogram[overlap] = (histogram[overlap] || 0) + 1;
                pairs++;
            }
        }
    }

    return {
        mean: totalOverlap / pairs,
        max: maxOverlap,
        min: minOverlap,
        histogram,
        pairs,
        sampled: doSample,
    };
}

// Also compute Y_w for each candidate (E3 data)
function computeYw(cliques, adj, p, prefix) {
    // Candidates at level 2 (after {0,1})
    const cands = [];
    const maxP = Math.max(...prefix);
    for (let w = maxP + 1; w < p; w++) {
        let ok = true;
        for (const r of prefix) {
            if (!adj[r].has(w)) { ok = false; break; }
        }
        if (ok) cands.push(w);
    }

    // For each candidate, count how many ω-cliques contain it
    const yw = new Map();
    for (const w of cands) yw.set(w, 0);
    
    for (const C of cliques) {
        for (const v of C) {
            if (prefix.includes(v)) continue;
            if (yw.has(v)) yw.set(v, yw.get(v) + 1);
        }
    }

    const alive = [];
    const dead = [];
    for (const [w, y] of yw) {
        if (y > 0) alive.push(y);
        else dead.push(0);
    }

    alive.sort((a, b) => b - a);

    return {
        totalCands: cands.length,
        aliveCount: alive.length,
        deadCount: dead.length,
        aliveFraction: alive.length / cands.length,
        aliveYw: alive, // sorted descending
        meanYw: alive.length > 0 ? alive.reduce((a, b) => a + b, 0) / alive.length : 0,
        maxYw: alive.length > 0 ? alive[0] : 0,
        minYw: alive.length > 0 ? alive[alive.length - 1] : 0,
        cvYw: alive.length > 1 ? 
            Math.sqrt(alive.reduce((s, y) => s + (y - alive.reduce((a, b) => a + b, 0) / alive.length) ** 2, 0) / alive.length) / 
            (alive.reduce((a, b) => a + b, 0) / alive.length) : 0,
    };
}

// ═══════════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════════

// Primes p ≡ 1 (mod 4) with known ω
const primes = [
    // Small ones for quick test
    13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 
    101, 109, 113, 137, 149, 157, 173, 181, 193, 197,
    229, 233, 241, 257, 269, 277, 281, 293,
    // Larger ones — may be slow
    313, 337, 349, 353, 373, 389, 397, 401, 409, 421, 433, 449, 457, 461
];

console.log('═══════════════════════════════════════════════════════════');
console.log('  E1: OVERLAP BETWEEN ω-CLIQUES + E3: Y_w DISTRIBUTION');
console.log('═══════════════════════════════════════════════════════════\n');

const results = [];

for (const p of primes) {
    if (p % 4 !== 1) continue;

    const t0 = Date.now();
    const adj = buildPaleyAdj(p);
    
    // Find all maximum cliques containing {0, 1}
    const cliques = findAllMaxCliques(adj, p, [0, 1]);
    const omega = cliques.length > 0 ? cliques[0].length : 0;
    const numCliques = cliques.length;
    
    const tBK = Date.now() - t0;

    if (numCliques < 2) {
        console.log(`p=${p}: ω=${omega}, c₀₁=${numCliques} — need ≥2 cliques for overlap`);
        results.push({ p, omega, c01: numCliques, meanOverlap: NaN, maxOverlap: 0 });
        continue;
    }

    // E1: Overlap statistics
    const stats = overlapStats(cliques, 2);
    
    // E3: Y_w distribution  
    const ywStats = computeYw(cliques, adj, p, [0, 1]);

    const tTotal = Date.now() - t0;

    console.log(`p=${p}: ω=${omega}, c₀₁=${numCliques}, time=${tTotal}ms`);
    console.log(`  OVERLAP: mean=${stats.mean.toFixed(3)}, max=${stats.max}, min=${stats.min}, pairs=${stats.pairs}${stats.sampled ? ' (sampled)' : ''}`);
    
    // Histogram
    const keys = Object.keys(stats.histogram).map(Number).sort((a, b) => a - b);
    const histStr = keys.map(k => `${k}:${stats.histogram[k]}`).join(', ');
    console.log(`  HIST: {${histStr}}`);
    
    // Y_w stats
    console.log(`  Y_w: cands=${ywStats.totalCands}, alive=${ywStats.aliveCount} (${(100*ywStats.aliveFraction).toFixed(1)}%), ` +
                `mean=${ywStats.meanYw.toFixed(1)}, max=${ywStats.maxYw}, min=${ywStats.minYw}, CV=${ywStats.cvYw.toFixed(3)}`);
    console.log();

    results.push({
        p, omega, c01: numCliques,
        meanOverlap: stats.mean,
        maxOverlap: stats.max,
        minOverlap: stats.min,
        aliveFraction: ywStats.aliveFraction,
        meanYw: ywStats.meanYw,
        cvYw: ywStats.cvYw,
        time: tTotal,
    });

    // Safety: skip if getting too slow
    if (tTotal > 60000) {
        console.log(`  ⚠ Taking too long, stopping at p=${p}\n`);
        break;
    }
}

// ═══ SUMMARY TABLE ═══
console.log('\n═══════════════════════════════════════════════════════════');
console.log('  SUMMARY: OVERLAP vs p');
console.log('═══════════════════════════════════════════════════════════\n');

console.log(`${'p'.padStart(5)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(7)} ${'mean_OL'.padStart(8)} ${'max_OL'.padStart(7)} ${'f_alive'.padStart(8)} ${'mean_Yw'.padStart(8)} ${'CV_Yw'.padStart(7)} ${'time'.padStart(7)}`);
console.log('-'.repeat(72));

for (const r of results) {
    if (isNaN(r.meanOverlap)) {
        console.log(`${String(r.p).padStart(5)} ${String(r.omega).padStart(2)} ${String(r.c01).padStart(7)}     N/A`);
        continue;
    }
    console.log(
        `${String(r.p).padStart(5)} ${String(r.omega).padStart(2)} ${String(r.c01).padStart(7)} ` +
        `${r.meanOverlap.toFixed(3).padStart(8)} ${String(r.maxOverlap).padStart(7)} ` +
        `${(100*r.aliveFraction).toFixed(1).padStart(7)}% ` +
        `${r.meanYw.toFixed(1).padStart(8)} ${r.cvYw.toFixed(3).padStart(7)} ` +
        `${String(r.time).padStart(6)}ms`
    );
}

// ═══ KEY ANALYSIS ═══
console.log('\n═══════════════════════════════════════════════════════════');
console.log('  KEY ANALYSIS: Does mean overlap decrease with p?');
console.log('═══════════════════════════════════════════════════════════\n');

const validResults = results.filter(r => !isNaN(r.meanOverlap) && r.c01 >= 2);
if (validResults.length >= 3) {
    // Compute correlation between log(p) and mean overlap
    const xs = validResults.map(r => Math.log2(r.p));
    const ys = validResults.map(r => r.meanOverlap);
    const n = xs.length;
    const mx = xs.reduce((a, b) => a + b) / n;
    const my = ys.reduce((a, b) => a + b) / n;
    let sxx = 0, syy = 0, sxy = 0;
    for (let i = 0; i < n; i++) {
        sxx += (xs[i] - mx) ** 2;
        syy += (ys[i] - my) ** 2;
        sxy += (xs[i] - mx) * (ys[i] - my);
    }
    const corr = sxy / Math.sqrt(sxx * syy);
    const slope = sxy / sxx;

    console.log(`  Correlation(log₂p, mean_overlap) = ${corr.toFixed(4)}`);
    console.log(`  Slope = ${slope.toFixed(4)}`);
    console.log(`  Mean overlap range: [${Math.min(...ys).toFixed(3)}, ${Math.max(...ys).toFixed(3)}]`);
    
    if (corr < -0.3) {
        console.log('\n  ✅ PROMISING: Mean overlap DECREASES with p');
        console.log('     → AGL₀ approach (A3) is VIABLE');
    } else if (Math.abs(corr) < 0.3) {
        console.log('\n  📊 NEUTRAL: Mean overlap is roughly CONSTANT');
        console.log('     → Overlap is O(1) — A3 may work');
    } else {
        console.log('\n  ⚠ CONCERNING: Mean overlap INCREASES with p');
        console.log('     → A3 approach needs rethinking');
    }

    // Also check: is CV of Y_w small? (confirms quasi-uniformity)
    const cvs = validResults.filter(r => r.cvYw > 0).map(r => r.cvYw);
    if (cvs.length > 0) {
        const meanCV = cvs.reduce((a, b) => a + b) / cvs.length;
        console.log(`\n  Mean CV(Y_w) among alive candidates = ${meanCV.toFixed(3)}`);
        if (meanCV < 0.5) {
            console.log('  ✅ Y_w is approximately CONSTANT among alive candidates');
            console.log('     → Confirms §4 of SEGUNDO_MOMENTO.md');
        }
    }
}
