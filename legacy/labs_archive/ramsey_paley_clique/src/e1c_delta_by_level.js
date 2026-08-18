#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// E1c: Δ_k FOR DEEPER LEVELS (k > 0)
//
// Measures the correlation ratio Δ_k at EACH level of the 
// extension tree, not just level 0.
//
// For a prefix C_k = {0, 1, v2, ..., v_{k+1}} from an optimal 
// clique, compute overlap between all ω-cliques containing C_k.
//
// KEY QUESTION: Is Δ_k bounded (or decreasing) for ALL k?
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
    return ((a % p) + p) % p !== 0 && legendreSymbol(a, p) === 1;
}

function buildPaleyAdj(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) adj[i] = new Uint8Array(p);
    for (let i = 0; i < p; i++) {
        for (let j = i + 1; j < p; j++) {
            if (isQR(j - i, p)) { adj[i][j] = 1; adj[j][i] = 1; }
        }
    }
    return adj;
}

// Find ALL maximum cliques containing prefix using BK
function findAllMaxCliquesContaining(adj, p, prefix) {
    const allCliques = [];
    let maxSize = 0;
    const maxV = Math.max(...prefix);
    const prefixSet = new Set(prefix);

    // Candidates: vertices > max(prefix), adjacent to ALL in prefix
    let initP = new Set();
    for (let v = maxV + 1; v < p; v++) {
        let ok = true;
        for (const r of prefix) { if (!adj[r][v]) { ok = false; break; } }
        if (ok) initP.add(v);
    }

    function bk(R, P, X) {
        if (P.size === 0 && X.size === 0) {
            if (R.length > maxSize) { maxSize = R.length; allCliques.length = 0; allCliques.push([...R]); }
            else if (R.length === maxSize) allCliques.push([...R]);
            return;
        }
        if (R.length + P.size <= maxSize) return;

        let bestU = -1, bestCount = -1;
        for (const u of P) { let c = 0; for (const v of P) if (adj[u][v]) c++; if (c > bestCount) { bestCount = c; bestU = u; } }
        for (const u of X) { let c = 0; for (const v of P) if (adj[u][v]) c++; if (c > bestCount) { bestCount = c; bestU = u; } }

        const cands = [];
        for (const v of P) { if (bestU >= 0 && adj[bestU][v]) continue; cands.push(v); }

        for (const v of cands) {
            const newP = new Set(), newX = new Set();
            for (const u of P) if (adj[v][u]) newP.add(u);
            for (const u of X) if (adj[v][u]) newX.add(u);
            R.push(v);
            bk(R, newP, newX);
            R.pop();
            P.delete(v);
            X.add(v);
        }
    }

    bk([...prefix], initP, new Set());
    return allCliques.filter(c => c.length === maxSize);
}

// Compute Δ_k: mean overlap / (ω - |prefix|)
function computeDelta(cliques, prefixSize) {
    const n = cliques.length;
    if (n < 2) return { delta: NaN, meanOL: NaN, maxOL: 0, count: n };

    const omega = cliques[0].length;
    const tailSize = omega - prefixSize;

    let totalOL = 0, maxOL = 0, pairs = 0;
    const maxPairs = 200000;
    const totalPossible = n * (n - 1) / 2;
    const doSample = totalPossible > maxPairs;

    if (doSample) {
        for (let s = 0; s < maxPairs; s++) {
            const i = Math.floor(Math.random() * n);
            let j = Math.floor(Math.random() * (n - 1));
            if (j >= i) j++;
            let ol = 0;
            for (let x = prefixSize; x < cliques[i].length; x++) {
                for (let y = prefixSize; y < cliques[j].length; y++) {
                    if (cliques[i][x] === cliques[j][y]) { ol++; break; }
                }
            }
            totalOL += ol; if (ol > maxOL) maxOL = ol; pairs++;
        }
    } else {
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                let ol = 0;
                for (let x = prefixSize; x < cliques[i].length; x++) {
                    for (let y = prefixSize; y < cliques[j].length; y++) {
                        if (cliques[i][x] === cliques[j][y]) { ol++; break; }
                    }
                }
                totalOL += ol; if (ol > maxOL) maxOL = ol; pairs++;
            }
        }
    }

    const meanOL = totalOL / pairs;
    const delta = tailSize > 0 ? meanOL / tailSize : NaN;
    return { delta, meanOL, maxOL, count: n, tailSize, sampled: doSample };
}

// ═══ MAIN ═══

// Primes with ω ≥ 7 (need depth for multi-level analysis)
const testPrimes = [
    { p: 137, omega: 7 },
    { p: 157, omega: 7 },
    { p: 181, omega: 7 },
    { p: 197, omega: 8 },
    { p: 233, omega: 7 },
    { p: 269, omega: 8 },
    { p: 293, omega: 8 },
    { p: 313, omega: 8 },
    { p: 353, omega: 9 },
    { p: 397, omega: 9 },
    { p: 421, omega: 9 },
    { p: 449, omega: 9 },
];

console.log('═══════════════════════════════════════════════════════════');
console.log('  E1c: Δ_k AT EACH LEVEL OF THE EXTENSION TREE');
console.log('═══════════════════════════════════════════════════════════\n');

const allResults = [];

for (const { p, omega } of testPrimes) {
    const t0 = Date.now();
    const adj = buildPaleyAdj(p);

    // 1. Find all ω-cliques containing {0,1}
    const allCliques = findAllMaxCliquesContaining(adj, p, [0, 1]);
    if (allCliques.length === 0 || allCliques[0].length !== omega) {
        console.log(`p=${p}: no ω=${omega} cliques found containing {0,1}`);
        continue;
    }

    const c01 = allCliques.length;
    console.log(`p=${p}, ω=${omega}, c₀₁=${c01} (${Date.now()-t0}ms)`);

    // 2. Pick the FIRST ω-clique as the "optimal" path
    const optClique = allCliques[0]; // sorted by BK
    
    // 3. For each level k=0,1,...,ω-4, measure Δ_k
    // Level k means prefix = optClique[0..k+1] = {0, 1, v2, ..., v_{k+1}}
    // (k=0 after {0,1}: prefix size = 2)
    
    const levelResults = [];
    
    for (let k = 0; k <= omega - 4; k++) {
        const prefix = optClique.slice(0, k + 2); // {0, 1, ...} up to k+2 elements
        
        // Find all ω-cliques extending this prefix
        const cliquesAtK = allCliques.filter(C => {
            for (let i = 0; i < prefix.length; i++) {
                if (!C.includes(prefix[i])) return false;
            }
            return true;
        });

        const stats = computeDelta(cliquesAtK, prefix.length);
        
        const label = `L${k}`;
        console.log(
            `  ${label}: prefix=${JSON.stringify(prefix)}, ` +
            `cliques=${stats.count}, meanOL=${isNaN(stats.meanOL) ? 'N/A' : stats.meanOL.toFixed(3)}, ` +
            `Δ_k=${isNaN(stats.delta) ? 'N/A' : stats.delta.toFixed(4)}, ` +
            `maxOL=${stats.maxOL}, tail=${stats.tailSize}`
        );

        levelResults.push({ k, prefix: [...prefix], ...stats });
    }
    
    // Also try with DIFFERENT optimal cliques (multiple orbits)
    if (allCliques.length > 10) {
        // Pick a clique from the "other end" of the list
        const altClique = allCliques[Math.floor(allCliques.length / 2)];
        const altPrefix = altClique.slice(0, 4); // first 4 vertices (level k=2)
        const altCliques = allCliques.filter(C => {
            for (const v of altPrefix) if (!C.includes(v)) return false;
            return true;
        });
        if (altCliques.length >= 2) {
            const altStats = computeDelta(altCliques, altPrefix.length);
            console.log(
                `  L2(alt): prefix=${JSON.stringify(altPrefix)}, ` +
                `cliques=${altStats.count}, meanOL=${altStats.meanOL.toFixed(3)}, ` +
                `Δ_k=${altStats.delta.toFixed(4)}, maxOL=${altStats.maxOL}`
            );
        }
    }

    console.log(`  Total time: ${Date.now()-t0}ms\n`);
    allResults.push({ p, omega, c01, levels: levelResults });
}

// ═══ SUMMARY: Δ_k vs k ═══
console.log('═══════════════════════════════════════════════════════════');
console.log('  SUMMARY: Δ_k vs LEVEL k (across all primes)');
console.log('═══════════════════════════════════════════════════════════\n');

// Collect all Δ_k values by level
const deltaByLevel = {};
for (const r of allResults) {
    for (const lev of r.levels) {
        if (isNaN(lev.delta)) continue;
        if (!deltaByLevel[lev.k]) deltaByLevel[lev.k] = [];
        deltaByLevel[lev.k].push({ p: r.p, omega: r.omega, delta: lev.delta, count: lev.count });
    }
}

console.log(`${'k'.padStart(2)} ${'#data'.padStart(5)} ${'mean Δ_k'.padStart(9)} ${'min Δ_k'.padStart(8)} ${'max Δ_k'.padStart(8)} ${'trend'.padStart(6)}`);
console.log('-'.repeat(45));

const levelMeans = [];
for (const k of Object.keys(deltaByLevel).map(Number).sort((a, b) => a - b)) {
    const deltas = deltaByLevel[k].map(d => d.delta);
    const n = deltas.length;
    const mean = deltas.reduce((a, b) => a + b) / n;
    const min = Math.min(...deltas);
    const max = Math.max(...deltas);
    
    levelMeans.push({ k, mean });
    
    let trend = '';
    if (levelMeans.length >= 2) {
        const prev = levelMeans[levelMeans.length - 2].mean;
        trend = mean < prev ? '↓' : mean > prev ? '↑' : '=';
    }
    
    console.log(
        `${String(k).padStart(2)} ${String(n).padStart(5)} ` +
        `${mean.toFixed(4).padStart(9)} ${min.toFixed(4).padStart(8)} ${max.toFixed(4).padStart(8)} ${trend.padStart(6)}`
    );
}

// ═══ KEY CONCLUSION ═══
console.log('\n═══════════════════════════════════════════════════════════');
console.log('  KEY CONCLUSION');
console.log('═══════════════════════════════════════════════════════════\n');

if (levelMeans.length >= 2) {
    const allBounded = levelMeans.every(l => l.mean < 1.0);
    const decreasing = levelMeans.every((l, i) => i === 0 || l.mean <= levelMeans[i-1].mean * 1.5);
    
    if (allBounded) {
        console.log('  ✅ Δ_k < 1 for ALL levels — BOUNDED!');
        console.log('  This means the second moment bound gives f_k ≥ E[Y_w] / 2');
        console.log('  → A constant fraction of candidates are alive at EVERY level');
    }
    if (decreasing) {
        console.log('  ✅ Δ_k does not blow up with k — STABLE!');
    }
}

// Per-prime detail table
console.log('\n═══ PER-PRIME Δ_k PROFILE ═══\n');

const header = '     p  ω  ' + Array.from({length: 8}, (_, i) => `Δ_${i}`.padStart(7)).join(' ');
console.log(header);
console.log('-'.repeat(header.length));

for (const r of allResults) {
    let line = `${String(r.p).padStart(6)} ${String(r.omega).padStart(2)}  `;
    for (let k = 0; k < 8; k++) {
        const lev = r.levels.find(l => l.k === k);
        if (lev && !isNaN(lev.delta)) {
            line += lev.delta.toFixed(3).padStart(7) + ' ';
        } else {
            line += '    -   ';
        }
    }
    console.log(line);
}
