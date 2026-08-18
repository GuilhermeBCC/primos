#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════
// VERIFICAÇÃO COMPUTACIONAL: O bound intra-órbita via contagem 
// de coincidências g(Q) ∩ Q para automorfismos g ∈ AGL₀
//
// Para cada primo p e ω-clique Q contendo {0,1}:
// 1. Aplica TODOS os g ∈ Stab({0,1}) a Q
// 2. Conta |g(Q) ∩ Q| - 2 para cada g
// 3. Verifica se a soma total / |Stab| / (ω-2) ≤ C
//
// Se confirmado, isto PROVA Δ_0 = O(1) via contagem exata!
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

// AGL₀ stabilizer of {0, 1}: maps x → ax + b with a ∈ QR, such that {g(0), g(1)} = {0, 1}
// g(0) = b, g(1) = a + b
// Case 1: g(0) = 0, g(1) = 1 → b = 0, a = 1 (identity)
// Case 2: g(0) = 1, g(1) = 0 → b = 1, a + 1 = 0 → a = p-1. Need a ∈ QR, i.e. χ(p-1)=1, which holds iff p ≡ 1 (mod 4) ✓
// So Stab({0,1}) has exactly 2 elements: id and x → (p-1)x + 1

// WAIT: This is too small. The orbit of Q under AGL₀ is |AGL₀|/|Stab(Q)|.
// AGL₀ = {x → ax + b : a ∈ QR, b ∈ F_p}, |AGL₀| = p(p-1)/2
// Stab({0,1}) = {id, x → (p-1)x+1} if p ≡ 1 (mod 4), size 2.
// The orbit of the EDGE {0,1} has size p(p-1)/2 / 2 = p(p-1)/4 ≈ C(p,2)/2

// The key formula:
// Total overlap = Σ_{Q₁ ≠ Q₂, both ∋ {0,1}} |Q₁ ∩ Q₂ \ {0,1}|
// = Σ_{g ∈ Stab({0,1}), g ≠ id} Σ_{Q ∋ {0,1}} |Q ∩ g(Q) \ {0,1}|
// But Stab({0,1}) has only 2 elements (id and x → (p-1)x+1)
//
// So the intra-orbit overlap is controlled by a SINGLE involution!
// g: x → (p-1)x + 1, which satisfies g(0) = 1, g(1) = 0, g(g(x)) = x.

// Actually, the c_{0,1} cliques containing {0,1} come from different orbits.
// Two cliques Q₁, Q₂ are in the same orbit iff ∃ g ∈ AGL₀ with g(Q₁) = Q₂.
// If Q₁, Q₂ both contain {0,1}, then g must stabilize {0,1}, so g ∈ Stab({0,1}).
// Hence Q₁, Q₂ are in the same AGL₀-orbit AND both contain {0,1} iff 
// Q₁ = Q₂ or Q₁ = g(Q₂) where g: x → (p-1)x + 1.
//
// This means: among the c_{0,1} cliques, they pair up:
// Q and g(Q) are in the same pair (orbit representative pair).
// The number of distinct orbits = c_{0,1} / 2 (if g(Q) ≠ Q for all Q)
// or slightly different if some Q are fixed by g.

// SO: the INTRA-orbit overlap contribution (among cliques containing {0,1})
// comes ONLY from the involution g! The overlap |Q ∩ g(Q) \ {0,1}| is 
// the number of vertices v ∈ Q with v ≠ 0,1 such that (p-1-v+1) mod p ∈ Q,
// i.e., (p - v) mod p ∈ Q. In other words: v and p-v are both in Q.

// This is computationally easy to check!

const primes = [53, 73, 89, 97, 101, 137, 149, 157, 173, 181, 193, 197,
    233, 241, 257, 269, 277, 281, 293, 313, 353, 373, 389, 397, 401, 409, 421, 449];

console.log('═══ INVOLUTION OVERLAP: |Q ∩ g(Q) \ {0,1}| where g: x → (p-1)x + 1 ═══\n');

function buildPaleyAdj(p) {
    const adj = new Array(p);
    for (let i = 0; i < p; i++) adj[i] = new Uint8Array(p);
    for (let i = 0; i < p; i++)
        for (let j = i + 1; j < p; j++)
            if (isQR(j - i, p)) { adj[i][j] = 1; adj[j][i] = 1; }
    return adj;
}

function findMaxCliques(adj, p, prefix) {
    const results = []; let maxSz = 0;
    const maxV = Math.max(...prefix);
    let initP = new Set();
    for (let v = maxV + 1; v < p; v++) {
        let ok = true;
        for (const r of prefix) if (!adj[r][v]) { ok = false; break; }
        if (ok) initP.add(v);
    }
    function bk(R, P, X) {
        if (!P.size && !X.size) {
            if (R.length > maxSz) { maxSz = R.length; results.length = 0; results.push([...R]); }
            else if (R.length === maxSz) results.push([...R]);
            return;
        }
        if (R.length + P.size < maxSz) return;
        let bu = -1, bc = -1;
        for (const u of P) { let c = 0; for (const v of P) if (adj[u][v]) c++; if (c > bc) { bc = c; bu = u; } }
        for (const u of X) { let c = 0; for (const v of P) if (adj[u][v]) c++; if (c > bc) { bc = c; bu = u; } }
        const cs = []; for (const v of P) if (bu < 0 || !adj[bu][v]) cs.push(v);
        for (const v of cs) {
            const nP = new Set(), nX = new Set();
            for (const u of P) if (adj[v][u]) nP.add(u);
            for (const u of X) if (adj[v][u]) nX.add(u);
            R.push(v); bk(R, nP, nX); R.pop(); P.delete(v); X.add(v);
        }
    }
    bk([...prefix], initP, new Set());
    return results.filter(c => c.length === maxSz);
}

console.log(`${'p'.padStart(4)} ${'ω'.padStart(2)} ${'c₀₁'.padStart(6)} ${'invol_OL'.padStart(9)} ${'pct_fixed'.padStart(10)} ${'meanOL_all'.padStart(10)} ${'Δ_inv'.padStart(7)} ${'Δ_all'.padStart(7)}`);
console.log('-'.repeat(65));

for (const p of primes) {
    if (p % 4 !== 1) continue;
    const adj = buildPaleyAdj(p);
    const cliques = findMaxCliques(adj, p, [0, 1]);
    if (cliques.length < 2) continue;
    
    const omega = cliques[0].length;
    const c01 = cliques.length;
    
    // The involution g: x → (p-1)x + 1
    // For each clique Q, compute |Q ∩ g(Q) \ {0,1}|
    const invOLs = [];
    let numFixed = 0; // Q = g(Q)?
    
    for (const Q of cliques) {
        const Qset = new Set(Q);
        let ol = 0;
        let isFixed = true;
        for (const v of Q) {
            if (v === 0 || v === 1) continue;
            const gv = ((p - 1) * v + 1) % p;
            if (Qset.has(gv)) ol++;
            else isFixed = false;
        }
        invOLs.push(ol);
        if (isFixed) numFixed++;
    }
    
    const meanInvOL = invOLs.reduce((a, b) => a + b) / invOLs.length;
    
    // Compare with all-pairs mean overlap (from E1)
    let totalOL = 0, pairs = 0;
    const maxPairs = 100000;
    const doSample = c01 * (c01 - 1) / 2 > maxPairs;
    
    if (doSample) {
        for (let s = 0; s < maxPairs; s++) {
            const i = Math.floor(Math.random() * c01);
            let j = Math.floor(Math.random() * (c01 - 1));
            if (j >= i) j++;
            let ol = 0;
            const S = new Set(cliques[i]);
            for (const v of cliques[j]) { if (v !== 0 && v !== 1 && S.has(v)) ol++; }
            totalOL += ol; pairs++;
        }
    } else {
        for (let i = 0; i < c01; i++) {
            const S = new Set(cliques[i]);
            for (let j = i + 1; j < c01; j++) {
                let ol = 0;
                for (const v of cliques[j]) { if (v !== 0 && v !== 1 && S.has(v)) ol++; }
                totalOL += ol; pairs++;
            }
        }
    }
    
    const meanAllOL = totalOL / pairs;
    const deltaInv = meanInvOL / (omega - 2);
    const deltaAll = meanAllOL / (omega - 2);
    
    console.log(
        `${String(p).padStart(4)} ${String(omega).padStart(2)} ${String(c01).padStart(6)} ` +
        `${meanInvOL.toFixed(3).padStart(9)} ${(100*numFixed/c01).toFixed(1).padStart(9)}% ` +
        `${meanAllOL.toFixed(3).padStart(10)} ${deltaInv.toFixed(4).padStart(7)} ${deltaAll.toFixed(4).padStart(7)}`
    );
}

console.log('\n═══ INTERPRETATION ═══\n');
console.log('invol_OL = mean |Q ∩ g(Q)| - 2, where g is THE involution x → (p-1)x + 1');
console.log('pct_fixed = % of cliques fixed by g (i.e., g(Q) = Q)');
console.log('meanOL_all = mean overlap over ALL pairs');
console.log('Δ_inv = invol overlap / (ω-2)');
console.log('Δ_all = all-pairs overlap / (ω-2)');
console.log('\nIf Δ_inv ≈ Δ_all: overlap is dominated by the involution (intra-orbit)');
console.log('If Δ_inv ≪ Δ_all: overlap comes from INTER-orbit coincidences');
