#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// CATALOG v2: Fixed BK pruning bug, focused analysis
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) >> 1;
    while (exp > 0) {
        if (exp & 1) r = (r * base) % p;
        base = (base * base) % p;
        exp >>= 1;
    }
    return r === 1 ? 1 : -1;
}

function buildAdj(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) {
        adj[i] = new Set();
        for (let j = 0; j < p; j++)
            if (i !== j && legendreSymbol(j - i, p) === 1)
                adj[i].add(j);
    }
    return adj;
}

function findMaxCliques(adj, p) {
    const result = [];
    let maxSize = 0;
    
    function bk(R, P, X) {
        if (P.size === 0 && X.size === 0) {
            if (R.length > maxSize) {
                maxSize = R.length;
                result.length = 0;
            }
            if (R.length === maxSize) {
                result.push([...R].sort((a,b) => a-b));
            }
            return;
        }
        // FIX: use < instead of <=
        if (R.length + P.size < maxSize) return;
        
        let pivot = -1, maxN = -1;
        for (const u of [...P, ...X]) {
            let cnt = 0;
            for (const v of P) if (adj[u].has(v)) cnt++;
            if (cnt > maxN) { maxN = cnt; pivot = u; }
        }
        
        const candidates = [];
        for (const v of P) if (v === pivot || !adj[pivot].has(v)) candidates.push(v);
        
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
    
    const allV = new Set();
    for (let i = 0; i < p; i++) allV.add(i);
    bk([], allV, new Set());
    
    return { omega: maxSize, cliques: result };
}

// Classify cliques into orbits under Paley automorphisms
// Aut(Paley) = {x → αx + β : α ∈ QR_p, β ∈ F_p}
function classifyOrbits(cliques, p) {
    const qr = [];
    for (let x = 1; x < p; x++) if (legendreSymbol(x, p) === 1) qr.push(x);
    
    const seen = new Set();
    const orbits = [];
    
    for (const S of cliques) {
        const key = S.join(',');
        if (seen.has(key)) continue;
        
        // Generate full orbit
        const orbit = [];
        for (const alpha of qr) {
            for (let beta = 0; beta < p; beta++) {
                const img = S.map(s => (alpha * s + beta) % p).sort((a,b) => a-b);
                const imgKey = img.join(',');
                if (!seen.has(imgKey)) {
                    seen.add(imgKey);
                    orbit.push(img);
                }
            }
        }
        orbits.push({ representative: S, orbitSize: orbit.length });
    }
    
    return orbits;
}

// Check if S is an arithmetic progression mod p
function isAP(S, p) {
    if (S.length < 2) return { is: true, d: 0 };
    for (let d = 1; d < p; d++) {
        let match = true;
        const expected = new Set();
        for (let i = 0; i < S.length; i++) expected.add((S[0] + i * d) % p);
        for (const s of S) if (!expected.has(s)) { match = false; break; }
        if (match) return { is: true, d };
    }
    return { is: false };
}

// Check if S is a coset of a multiplicative subgroup
function isCoset(S, p) {
    // S = gH + c where H is subgroup of F_p*
    // Try: for each pair (s_i, s_j), check if s_i/s_j generates H
    if (S.length < 2) return false;
    for (const c of S) {
        const shifted = S.map(s => ((s - c) % p + p) % p).filter(x => x > 0);
        if (shifted.length === 0) continue;
        // Check if shifted is closed under multiplication mod p
        let closed = true;
        for (const a of shifted) {
            for (const b of shifted) {
                const prod = (a * b) % p;
                if (!shifted.includes(prod) && prod !== 0) { closed = false; break; }
            }
            if (!closed) break;
        }
        if (closed) return { is: true, translate: c };
    }
    return { is: false };
}

// ═══ MAIN ═══
const primes = [41, 73, 97, 109, 113, 137, 149, 157, 173, 197];

console.log(`  ═══ MAXIMUM CLIQUE STRUCTURE IN PALEY GRAPHS ═══\n`);

for (const p of primes) {
    const t0 = Date.now();
    const adj = buildAdj(p);
    const { omega, cliques } = findMaxCliques(adj, p);
    const dt = Date.now() - t0;
    
    const orbits = classifyOrbits(cliques, p);
    const autSize = p * (p - 1) / 2;
    
    console.log(`  ── P_${p} ── ω=${omega}, c_ω=${cliques.length}, orbits=${orbits.length}, |Aut|=${autSize} [${dt}ms]`);
    
    for (let i = 0; i < Math.min(orbits.length, 5); i++) {
        const S = orbits[i].representative;
        const ap = isAP(S, p);
        const cs = isCoset(S, p);
        
        // Compute difference multiset structure
        const diffs = [];
        for (let a = 0; a < S.length; a++)
            for (let b = a+1; b < S.length; b++)
                diffs.push((S[b] - S[a] + p) % p);
        const uniqueDiffs = new Set(diffs.concat(diffs.map(d => (p - d) % p)));
        
        console.log(`    [${i+1}] {${S.join(',')}} orbit=${orbits[i].orbitSize}`);
        console.log(`        AP: ${ap.is ? `YES d=${ap.d}` : 'NO'}  Coset: ${cs.is ? `YES c=${cs.translate}` : 'NO'}  #diffs=${uniqueDiffs.size}`);
        console.log(`        orbit/|Aut| = ${(orbits[i].orbitSize/autSize).toFixed(4)} → stabilizer ≈ ${Math.round(autSize/orbits[i].orbitSize)}`);
    }
    console.log();
}
