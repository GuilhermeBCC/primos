#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// DEEPER ANALYSIS: Internal structure of orbit representatives
// Question: What GENERATES these maximum cliques?
// ═══════════════════════════════════════════════════════════

function legendreSymbol(n, p) {
    const m = ((n % p) + p) % p;
    if (m === 0) return 0;
    let r = 1, base = m, exp = (p - 1) >> 1;
    while (exp > 0) { if (exp & 1) r = (r * base) % p; base = (base * base) % p; exp >>= 1; }
    return r === 1 ? 1 : -1;
}

function modPow(base, exp, mod) {
    let r = 1; base = ((base % mod) + mod) % mod;
    while (exp > 0) { if (exp & 1) r = (r * base) % mod; base = (base * base) % mod; exp >>= 1; }
    return r;
}

function primitiveRoot(p) {
    for (let g = 2; g < p; g++) {
        let ok = true;
        const factors = [];
        let n = p - 1;
        for (let d = 2; d * d <= n; d++) {
            if (n % d === 0) { factors.push(d); while (n % d === 0) n /= d; }
        }
        if (n > 1) factors.push(n);
        for (const f of factors) {
            if (modPow(g, (p - 1) / f, p) === 1) { ok = false; break; }
        }
        if (ok) return g;
    }
    return -1;
}

// Orbit representatives from catalog v2
const examples = [
    { p: 41,  omega: 5, orbits: [
        { rep: [0,1,2,10,33], stab: 4, note: 'unique orbit' }
    ]},
    { p: 73,  omega: 5, orbits: [
        { rep: [0,1,2,3,4], stab: 2, note: 'AP d=1' },
        { rep: [0,1,2,3,38], stab: 2 },
        { rep: [0,1,2,25,37], stab: 1 },
    ]},
    { p: 97,  omega: 6, orbits: [
        { rep: [0,1,3,4,12,36], stab: 1 },
        { rep: [0,1,3,4,12,65], stab: 1 },
        { rep: [0,1,3,9,25,36], stab: 3 },
    ]},
    { p: 113, omega: 7, orbits: [
        { rep: [0,1,2,9,53,62,106], stab: 2, note: 'unique orbit' }
    ]},
    { p: 137, omega: 7, orbits: [
        { rep: [0,1,2,9,16,17,18], stab: 2 },
        { rep: [0,1,2,9,16,18,121], stab: 1 },
        { rep: [0,1,2,9,18,74,78], stab: 1 },
        { rep: [0,1,2,9,18,121,130], stab: 2 },
    ]},
    { p: 173, omega: 8, orbits: [
        { rep: [0,1,10,14,23,24,57,140], stab: 2 },
        { rep: [0,1,10,14,23,57,140,149], stab: 1 },
    ]},
    { p: 197, omega: 8, orbits: [
        { rep: [0,1,10,16,25,137,173,188], stab: 1 },
        { rep: [0,1,10,16,25,26,65,158], stab: 2 },
    ]},
];

console.log(`  ═══ DISCRETE LOGARITHM STRUCTURE OF MAX CLIQUES ═══\n`);

for (const ex of examples) {
    const p = ex.p;
    const g = primitiveRoot(p);
    
    console.log(`  ── P_${p} (ω=${ex.omega}, g=${g}, ${ex.orbits.length} orbits) ──`);
    
    // Compute dlog table
    const dlog = new Array(p).fill(-1);
    let pow = 1;
    for (let i = 0; i < p - 1; i++) {
        dlog[pow] = i;
        pow = (pow * g) % p;
    }
    
    for (let i = 0; i < ex.orbits.length; i++) {
        const orb = ex.orbits[i];
        const S = orb.rep;
        
        // Express as dlogs
        const dlogs = S.map(s => s === 0 ? '∞' : dlog[s]);
        
        // Compute all pairwise differences and their dlogs
        const diffDlogs = [];
        for (let a = 0; a < S.length; a++) {
            for (let b = a + 1; b < S.length; b++) {
                const d = ((S[b] - S[a]) % p + p) % p;
                diffDlogs.push(dlog[d]);
            }
        }
        diffDlogs.sort((a, b) => a - b);
        
        // Check: are all diff-dlogs EVEN? (they must be, since diffs are QR)
        const allEven = diffDlogs.every(d => d % 2 === 0);
        
        // Check: are diff-dlogs in a structured subset?
        const halfDlogs = diffDlogs.map(d => d / 2);
        
        // Normalize: shift so first element is 0
        const s0 = S[0] === 0 ? S[1] : S[0];
        const invS0 = modPow(s0, p - 2, p);
        const normalized = S.map(s => (s * invS0) % p).sort((a,b) => a-b);
        const normDlogs = normalized.map(s => s === 0 ? '∞' : dlog[s]);
        
        console.log(`    [${i+1}] {${S.join(',')}}`);
        console.log(`        dlog: [${dlogs.join(',')}]`);
        console.log(`        diff-dlogs/2: [${halfDlogs.join(',')}]`);
        console.log(`        stab=${orb.stab}${orb.note ? ' (' + orb.note + ')' : ''}`);
        
        // Check if difference half-dlogs form a structured set
        const modStructure = {};
        for (const h of halfDlogs) {
            const mod = h % ex.omega;
            if (!modStructure[mod]) modStructure[mod] = 0;
            modStructure[mod]++;
        }
        console.log(`        diff-dlogs/2 mod ${ex.omega}: ${JSON.stringify(modStructure)}`);
    }
    console.log();
}

// ═══ SUMMARY ═══
console.log(`  ═══ NUMBER OF ORBITS vs p ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'ω'.padStart(2)} ${'orbits'.padStart(7)} ${'c_ω'.padStart(8)} ${'c_ω/|Aut|'.padStart(10)}`);

const summaryData = [
    [41, 5, 1, 205], [73, 5, 3, 5256], [97, 6, 3, 10864],
    [109, 6, 3, 13734], [113, 7, 1, 3164], [137, 7, 4, 27948],
    [149, 7, 2, 22052], [157, 7, 4, 40820], [173, 8, 2, 22317],
    [197, 8, 2, 28959],
];

for (const [p, omega, orbits, cw] of summaryData) {
    const aut = p * (p - 1) / 2;
    console.log(`  ${String(p).padStart(5)} ${String(omega).padStart(2)} ${String(orbits).padStart(7)} ${String(cw).padStart(8)} ${(cw/aut).toFixed(4).padStart(10)}`);
}

console.log(`\n  ═══ THE KEY OBSERVATION ═══\n`);
console.log(`  Number of orbits: {1, 1, 2, 2, 2, 3, 3, 3, 4, 4}`);
console.log(`  This appears to be O(1) — BOUNDED by a small constant!`);
console.log(`\n  If #orbits = O(1) for ALL p, then:`);
console.log(`  → There are only O(1) "essentially different" max cliques`);
console.log(`  → Finding ω reduces to CONSTRUCTING O(1) candidates`);
console.log(`  → Testing each candidate: O(ω²) = O(log² p)`);
console.log(`  → IF construction is polynomial: POLYNOMIAL ALGORITHM!\n`);
console.log(`  THE MILLION-DOLLAR QUESTION:`);
console.log(`  Can we CONSTRUCT orbit representatives from (p, a, b)?`);
