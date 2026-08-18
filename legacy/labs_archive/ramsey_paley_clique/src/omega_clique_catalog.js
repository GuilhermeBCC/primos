#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// CATALOG: Find ALL maximum cliques in Paley graphs
// and check if they have algebraic structure
// (cosets, arithmetic progressions, subgroup orbits)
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

// Bron-Kerbosch to find ALL maximal cliques
function bronKerbosch(adj, p) {
    const maxCliques = [];
    let maxSize = 0;
    
    function bk(R, P, X) {
        if (P.size === 0 && X.size === 0) {
            if (R.length > maxSize) {
                maxSize = R.length;
                maxCliques.length = 0;
            }
            if (R.length === maxSize) {
                maxCliques.push([...R].sort((a,b) => a-b));
            }
            return;
        }
        if (R.length + P.size <= maxSize) return; // prune
        
        // Pick pivot
        let pivot = -1, maxN = -1;
        for (const u of P) {
            let cnt = 0;
            for (const v of P) if (adj[u].has(v)) cnt++;
            if (cnt > maxN) { maxN = cnt; pivot = u; }
        }
        for (const u of X) {
            let cnt = 0;
            for (const v of P) if (adj[u].has(v)) cnt++;
            if (cnt > maxN) { maxN = cnt; pivot = u; }
        }
        
        const candidates = [];
        for (const v of P) if (!adj[pivot].has(v)) candidates.push(v);
        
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
    
    return { omega: maxSize, cliques: maxCliques };
}

// Check algebraic properties of a clique
function analyzeClique(S, p) {
    const props = {};
    
    // 1. Is it an arithmetic progression?
    if (S.length >= 3) {
        const sorted = [...S].sort((a,b) => a-b);
        // Check all possible common differences
        for (let d = 1; d < p; d++) {
            const start = sorted[0];
            let isAP = true;
            for (let i = 0; i < sorted.length; i++) {
                if ((start + i * d) % p !== sorted[i] % p) {
                    // Try modular AP
                    const expected = (start + i * d) % p;
                    if (!S.includes(expected)) { isAP = false; break; }
                }
            }
        }
        // Simpler: check if S = {a, a+d, a+2d, ...} mod p for some a, d
        for (const d of new Set(S.map((s, i) => i > 0 ? ((s - S[0]) % p + p) % p : 0).filter(x => x > 0))) {
            const ap = [];
            for (let i = 0; i < S.length; i++) ap.push((S[0] + i * d) % p);
            ap.sort((a,b) => a-b);
            const sSorted = [...S].sort((a,b) => a-b);
            if (ap.every((v, i) => v === sSorted[i])) {
                props.isAP = true;
                props.apDiff = d;
                break;
            }
        }
    }
    
    // 2. Is it a coset of a subgroup of F_p*?
    // S - s₀ should be a subgroup (closed under multiplication)
    const s0 = S[0];
    const shifted = S.map(s => ((s - s0) % p + p) % p).filter(x => x > 0);
    if (shifted.length > 0) {
        // Check if shifted ∪ {0} is additively closed... no, multiplicatively
        // Actually check if S is a coset: S = g^k · H + c for subgroup H
    }
    
    // 3. Difference set: compute all pairwise differences
    const diffs = new Set();
    for (let i = 0; i < S.length; i++)
        for (let j = i+1; j < S.length; j++) {
            diffs.add((S[j] - S[i] + p) % p);
            diffs.add((S[i] - S[j] + p) % p);
        }
    props.numDiffs = diffs.size;
    props.allDiffsQR = [...diffs].every(d => legendreSymbol(d, p) === 1);
    
    // 4. Check if differences form a subgroup of QR
    const diffArr = [...diffs].sort((a,b) => a-b);
    props.diffs = diffArr;
    
    // 5. Orbit size under translation + dilation
    // Two cliques are equivalent if S' = αS + β for α ∈ QR
    
    return props;
}

// Classify cliques into orbits under affine transformations
function classifyOrbits(cliques, p) {
    const qr = new Set();
    for (let x = 1; x < p; x++) if (legendreSymbol(x, p) === 1) qr.add(x);
    
    const canonical = new Map(); // canonical form → list of cliques
    
    for (const S of cliques) {
        // Normalize: translate so min = 0, then dilate so second = min QR
        const s0 = S[0];
        const translated = S.map(s => ((s - s0) % p + p) % p).sort((a,b) => a-b);
        // Dilate by inverse of translated[1]
        if (translated.length >= 2 && translated[1] > 0) {
            // Find inverse of translated[1] mod p
            let inv = 1;
            for (let x = 1; x < p; x++) if ((translated[1] * x) % p === 1) { inv = x; break; }
            // Only dilate by QR to stay in same Paley equivalence
            if (qr.has(inv)) {
                const dilated = translated.map(s => (s * inv) % p).sort((a,b) => a-b);
                const key = dilated.join(',');
                if (!canonical.has(key)) canonical.set(key, []);
                canonical.get(key).push(S);
                continue;
            }
        }
        const key = translated.join(',');
        if (!canonical.has(key)) canonical.set(key, []);
        canonical.get(key).push(S);
    }
    
    return canonical;
}

// ═══ MAIN ═══
const primes = [];
for (let p = 5; p <= 200; p++) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) if (p % d === 0) { isPrime = false; break; }
    if (!isPrime) continue;
    primes.push(p);
}

console.log(`  ═══ MAXIMUM CLIQUES IN PALEY GRAPHS ═══\n`);

for (const p of primes) {
    const t0 = Date.now();
    const adj = buildAdj(p);
    const { omega, cliques } = bronKerbosch(adj, p);
    const dt = Date.now() - t0;
    
    console.log(`  ── P_${p} ── ω=${omega}, ${cliques.length} max-cliques [${dt}ms]`);
    
    // Classify into orbits
    const orbits = classifyOrbits(cliques, p);
    console.log(`    Orbits: ${orbits.size} distinct (under translate+dilate)`);
    
    // Show first few cliques and their properties
    let shown = 0;
    for (const [canonical, members] of orbits) {
        if (shown >= 3) break;
        const S = members[0];
        const props = analyzeClique(S, p);
        
        // Check if it's an AP mod p
        const sorted = [...S].sort((a,b) => a-b);
        let isAP = false, apD = 0;
        if (sorted.length >= 2) {
            for (let d = 1; d < p && !isAP; d++) {
                const candidate = [];
                for (let i = 0; i < sorted.length; i++) candidate.push((sorted[0] + i*d) % p);
                candidate.sort((a,b) => a-b);
                if (candidate.every((v,i) => v === sorted[i])) {
                    isAP = true; apD = d;
                }
            }
        }
        
        // Check if differences are consecutive QRs
        const s0 = sorted[0];
        const gaps = [];
        for (let i = 1; i < sorted.length; i++) gaps.push(sorted[i] - sorted[i-1]);
        
        console.log(`    [${shown+1}] {${sorted.join(',')}} (×${members.length})`);
        console.log(`        AP? ${isAP ? `YES d=${apD}` : 'NO'}  Gaps: [${gaps.join(',')}]`);
        console.log(`        #diffs=${props.numDiffs}/${sorted.length*(sorted.length-1)}  allQR=${props.allDiffsQR}`);
        shown++;
    }
    console.log();
}
