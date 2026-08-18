#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// VERIFY: Does #orbits = O(1) hold for P_229 (ω=9)?
// P_229 is the largest prime where ω reaches 9
// Also: analyze PALINDROMIC structure more deeply
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) >> 1;
    while (exp > 0) { if (exp & 1) r = (r * base) % p; base = (base * base) % p; exp >>= 1; }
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
            if (R.length > maxSize) { maxSize = R.length; result.length = 0; }
            if (R.length === maxSize) result.push([...R].sort((a,b) => a-b));
            return;
        }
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
    return { omega: maxSize, cliques: result };
}

function classifyOrbits(cliques, p) {
    const qr = [];
    for (let x = 1; x < p; x++) if (legendreSymbol(x, p) === 1) qr.push(x);
    const seen = new Set();
    const orbits = [];

    for (const S of cliques) {
        const key = S.join(',');
        if (seen.has(key)) continue;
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

// Check palindromic symmetry
function checkPalindromic(S, p) {
    const n = S.length;
    const sum = S.reduce((a, b) => a + b, 0);
    // For palindromic: -S + β = S, so sum(-S + β) = n*β - sum = sum → β = 2*sum/n mod p
    const nInv = modInverse(n, p);
    const beta = (2 * sum * nInv) % p;
    
    const reflected = S.map(s => ((-s + beta) % p + p) % p).sort((a, b) => a - b);
    const sSorted = [...S].sort((a, b) => a - b);
    
    if (reflected.every((v, i) => v === sSorted[i])) {
        // Find center (fixed point)
        const center = (beta * modInverse(2, p)) % p;
        // Compute half-differences
        const halfDiffs = S.map(s => {
            const d = ((s - center) % p + p) % p;
            return d > p / 2 ? p - d : d;
        }).filter(d => d > 0).sort((a, b) => a - b);
        // Remove duplicates
        const unique = [...new Set(halfDiffs)];
        return { isPalindromic: true, beta, center, halfDiffs: unique };
    }
    return { isPalindromic: false };
}

function modInverse(a, p) {
    let r = 1, base = ((a % p) + p) % p, exp = p - 2;
    while (exp > 0) { if (exp & 1) r = (r * base) % p; base = (base * base) % p; exp >>= 1; }
    return r;
}

// Check ternary rotation
function checkTernary(S, p) {
    if (p % 3 !== 1) return { isTernary: false };
    // Find cube root of 1
    const g = 2; // assume primitive root
    let omega = 1;
    for (let i = 0; i < (p - 1) / 3; i++) omega = (omega * g) % p;
    // Try both cube roots
    for (const w of [omega, (omega * omega) % p]) {
        for (let beta = 0; beta < p; beta++) {
            const img = S.map(s => (w * s + beta) % p).sort((a, b) => a - b);
            const sSorted = [...S].sort((a, b) => a - b);
            if (img.every((v, i) => v === sSorted[i])) {
                return { isTernary: true, omega: w, beta };
            }
        }
    }
    return { isTernary: false };
}

// ═══ MAIN ═══
console.log(`  ═══ P_229 (ω=9) — ORBIT ANALYSIS ═══\n`);

const p = 229;
const t0 = Date.now();
const adj = buildAdj(p);
const { omega, cliques } = findMaxCliques(adj, p);
const dt = Date.now() - t0;

console.log(`  Found ${cliques.length} max cliques of size ${omega} in ${dt}ms\n`);

const orbits = classifyOrbits(cliques, p);
const autSize = p * (p - 1) / 2;

console.log(`  #Orbits: ${orbits.length}`);
console.log(`  |Aut|: ${autSize}`);
console.log(`  c_ω/|Aut|: ${(cliques.length / autSize).toFixed(4)}\n`);

for (let i = 0; i < orbits.length; i++) {
    const orb = orbits[i];
    const S = orb.representative;
    
    // Check palindromic
    const pal = checkPalindromic(S, p);
    
    // Check ternary
    const ter = checkTernary(S, p);
    
    console.log(`  [${i+1}] {${S.join(',')}} orbit=${orb.orbitSize} stab=${Math.round(autSize/orb.orbitSize)}`);
    console.log(`      Palindromic: ${pal.isPalindromic ? `YES center=${pal.center} halfDiffs={${pal.halfDiffs.join(',')}}` : 'NO'}`);
    console.log(`      Ternary: ${ter.isTernary ? `YES ω=${ter.omega} β=${ter.beta}` : 'NO'}`);
}

// ═══ PALINDROMIC ANALYSIS: Extract half-differences pattern ═══
console.log(`\n  ═══ PALINDROMIC HALF-DIFFERENCES FOR ALL PRIMES ═══\n`);

const palData = [
    { p: 113, S: [0,1,2,9,53,62,106], omega: 7 },
    { p: 137, S: [0,1,2,9,16,17,18], omega: 7 },
    { p: 173, S: [0,1,10,14,23,24,57,140], omega: 8 },
    { p: 197, S: [0,1,10,16,25,26,65,158], omega: 8 },
];

for (const d of palData) {
    const pal = checkPalindromic(d.S, d.p);
    if (pal.isPalindromic) {
        console.log(`  P_${d.p} (ω=${d.omega}): center=${pal.center}`);
        console.log(`    half-diffs: {${pal.halfDiffs.join(',')}}`);
        // Check which QR index each half-diff has
        const qrList = [];
        for (let x = 1; x < d.p; x++) if (legendreSymbol(x, d.p) === 1) qrList.push(x);
        const indices = pal.halfDiffs.map(h => qrList.indexOf(h));
        console.log(`    QR indices: [${indices.join(',')}]`);
        console.log(`    QR total: ${qrList.length}`);
    }
}
