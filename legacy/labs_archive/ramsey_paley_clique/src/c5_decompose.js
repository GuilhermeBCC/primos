#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: DECOMPOSE 384×c₃(Γ) into 512 character sum terms
//
// 384 × c₃(Γ) = Σ_{S ⊆ [9]} T_S
//
// where the 9 character factors are:
// 1: χ(x)      2: χ(x-1)    3: χ(y)
// 4: χ(y-1)    5: χ(z)      6: χ(z-1)
// 7: χ(x-y)    8: χ(x-z)    9: χ(y-z)
//
// For each prime p, compute ALL 512 T_S values.
// Then identify which T_S depend on (a,b) vs pure f(p).
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeCharSums(p) {
    // Build Legendre symbol table
    const chi = new Int8Array(p);
    for (let i = 1; i < p; i++) chi[(i * i) % p] = 1;
    // chi[0] = 0, chi[QR] = 1, chi[NQR] = 0 (need to set NQR to -1)
    const chiVal = new Int8Array(p); // -1, 0, or 1
    for (let x = 1; x < p; x++) chiVal[x] = chi[x] ? 1 : -1;
    chiVal[0] = 0;
    
    // For each x, precompute the 9 character values:
    // We enumerate distinct triples (x,y,z) from F_p \ {0,1}
    // and compute: f1=χ(x), f2=χ(x-1), f3=χ(y), f4=χ(y-1),
    //              f5=χ(z), f6=χ(z-1), f7=χ(x-y), f8=χ(x-z), f9=χ(y-z)
    
    // For EACH subset S ⊆ [9], T_S = Σ over valid triples of Π_{i∈S} fᵢ
    // Since each fᵢ ∈ {-1, 1}, Π is ±1.
    // But we need to handle the product carefully.
    
    // Instead of 512 separate passes, do ONE pass and accumulate.
    // Use bitmask for S. For each triple, compute 9 factor values,
    // then for each S, multiply the relevant factors.
    
    // Optimization: precompute the product for each bitmask
    // product(S) = Π_{i∈S} fᵢ = (-1)^#{i∈S : fᵢ=-1}
    //            = 1 if even number of -1s among active factors
    //            = -1 if odd number
    
    // But with 512 bitmasks and ~p³ triples, this is 512p³ operations.
    // For p=97: 512 × 884736 ≈ 453M — doable but slow.
    
    // Faster: for each triple, compute a "signature" = 9-bit number
    // where bit i = 1 if fᵢ = -1 (i.e., the corresponding element is NQR)
    // Then product(S) = (-1)^popcount(S & signature)
    // And T_S = Σ (-1)^popcount(S & sig) = Σ (sig) for all valid triples
    
    // Even faster: accumulate count[sig] = number of valid triples with each signature.
    // Then T_S = Σ_{sig} count[sig] × (-1)^popcount(S & sig)
    //          = Walsh-Hadamard transform of count[]!
    
    const count = new Float64Array(512); // 2^9 = 512 possible signatures
    
    const N = p - 2; // elements in F_p \ {0,1}: 2, 3, ..., p-1
    const elems = [];
    for (let x = 2; x < p; x++) elems.push(x);
    
    for (let xi = 0; xi < elems.length; xi++) {
        const x = elems[xi];
        const f1 = chiVal[x] === -1 ? 1 : 0; // bit = 1 if NQR
        const f2 = chiVal[(x - 1 + p) % p] === -1 ? 1 : 0;
        
        for (let yi = 0; yi < elems.length; yi++) {
            if (yi === xi) continue;
            const y = elems[yi];
            const f3 = chiVal[y] === -1 ? 1 : 0;
            const f4 = chiVal[(y - 1 + p) % p] === -1 ? 1 : 0;
            const f7 = chiVal[(x - y + p) % p] === -1 ? 1 : 0;
            
            const partial = (f1) | (f2 << 1) | (f3 << 2) | (f4 << 3) | (f7 << 6);
            
            for (let zi = 0; zi < elems.length; zi++) {
                if (zi === xi || zi === yi) continue;
                const z = elems[zi];
                const f5 = chiVal[z] === -1 ? 1 : 0;
                const f6 = chiVal[(z - 1 + p) % p] === -1 ? 1 : 0;
                const f8 = chiVal[(x - z + p) % p] === -1 ? 1 : 0;
                const f9 = chiVal[(y - z + p) % p] === -1 ? 1 : 0;
                
                const sig = partial | (f5 << 4) | (f6 << 5) | (f8 << 7) | (f9 << 8);
                count[sig]++;
            }
        }
    }
    
    // Compute T_S via Walsh-Hadamard transform
    // T_S = Σ_{sig} count[sig] × (-1)^popcount(S & sig)
    const T = new Float64Array(512);
    
    function popcount(x) {
        let c = 0;
        while (x) { c += x & 1; x >>= 1; }
        return c;
    }
    
    for (let S = 0; S < 512; S++) {
        let sum = 0;
        for (let sig = 0; sig < 512; sig++) {
            if (count[sig] === 0) continue;
            const parity = popcount(S & sig);
            sum += (parity & 1) ? -count[sig] : count[sig];
        }
        T[S] = sum;
    }
    
    return T;
}

function computeC3(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const isQR = x => { const m = ((x % p) + p) % p; return m !== 0 && QR.has(m); };
    const gamma = [];
    for (let x = 2; x < p; x++) if (isQR(x) && isQR(x - 1)) gamma.push(x);
    let c3 = 0;
    for (let i = 0; i < gamma.length; i++)
        for (let j = i + 1; j < gamma.length; j++) {
            if (!isQR(gamma[i] - gamma[j])) continue;
            for (let k = j + 1; k < gamma.length; k++)
                if (isQR(gamma[i] - gamma[k]) && isQR(gamma[j] - gamma[k])) c3++;
        }
    return c3;
}

// Test with small primes first
const testPrimes = [29, 41, 53, 61, 73, 89, 97, 101, 109, 113];

console.log(`  ═══ Character sum decomposition ═══\n`);

// For each prime, compute T_S and verify
const allT = {};

for (const p of testPrimes) {
    const [a, b] = gaussCanonical(p);
    const c3 = computeC3(p);
    const T = computeCharSums(p);
    
    // Verify: Σ T_S = 384 × c₃ (ordered triples, divide by 6 at end)
    // Actually: 384 × c₃(Γ) = Σ T_S / 6? No...
    // The expansion is: 6 × 4³ × c₃(Γ) = Σ T_S (ordered)
    // 6 for ordering, 4³ = 64 for indicator functions
    // So 384 × c₃ = Σ T_S (unordered) × 6... hmm.
    
    // Actually: Σ T_S = Σ_{ordered distinct triples} Π_{all 9 factors} [terms]
    //         = Σ_{ordered} Σ_S Π_{i∈S} f_i (but the product is the full expansion, not per-S)
    // The Σ_S Π_{i∈S} f_i = Π_{i=1}^9 (1 + f_i). 
    // Wait no - the expansion of (1+f1)(1+f2)...(1+f9) = Σ_S Π_{i∈S} f_i.
    // But our actual formula is (1+f1)(1+f2)(1+f3)(1+f4)(1+f5)(1+f6)(1+f7)(1+f8)(1+f9)
    // and the ORIGINAL is: [(1+χ(x))(1+χ(x-1))] × [(1+χ(y))(1+χ(y-1))] × [(1+χ(z))(1+χ(z-1))] × [(1+χ(x-y))(1+χ(x-z))(1+χ(y-z))]
    // which is indeed the product of all 9 factors (1+fᵢ).
    // So Σ_{ordered triples} Π(1+fᵢ) = Σ_S T_S.
    // And Π(1+fᵢ) = 4³ × [x∈Γ?] × 8×[triangle?] = 512 × [x,y,z ∈ Γ and form triangle]
    // Wait: (1+χ(v))(1+χ(v-1)) = 4 if v ∈ Γ (both QR), 0 otherwise.
    // And (1+χ(x-y))(1+χ(x-z))(1+χ(y-z)) = 8 if all edges exist, etc.
    // Actually (1+χ) is 2 if QR, 0 if NQR. So each vertex contributes (2)(2) = 4 if in Γ.
    // Each edge contributes 2 if adjacent. So the full product is 4³ × 2³ = 512 for valid triples.
    // No wait: the product for a VALID triple (all in Γ, all edges present) is:
    // (1+1)(1+1) × (1+1)(1+1) × (1+1)(1+1) × (1+1)(1+1)(1+1) = 4×4×4×8 = 512
    // Hmm that's not right either. The factors are (1+χ(v))(1+χ(v-1)) for each vertex,
    // times (1+χ(diff)) for each edge. So it's 2^6 × 2^3 = 512 for a valid triple?
    // No: each (1+χ) evaluates to 2 (if QR) or 0 (if NQR). So:
    // For x ∈ Γ: (1+χ(x)) = 2, (1+χ(x-1)) = 2. Product = 4.
    // For edge (x,y): (1+χ(x-y)) = 2 if edge exists, 0 otherwise.
    // Total for valid triple: 4^3 × 2^3 = 512.
    // Hmm, that means Σ_{ordered} Π = 512 × #{ordered triangles in Γ} = 512 × 6 × c₃.
    
    const totalT = T.reduce((s, v) => s + v, 0);
    const expected = 512 * 6 * c3;
    
    console.log(`  P_${p} (a=${a}, b=${b}): c₃=${c3}, Σ_S T_S = ${totalT}, expected = ${expected} ${Math.abs(totalT-expected)<1?'✅':'❌'}`);
    
    allT[p] = { a, b, T: Array.from(T), c3 };
}

// Now analyze: which T_S values are pure functions of p?
// Group by S and check if T_S / p^something is constant across primes
console.log(`\n  ═══ Identify non-trivial T_S ═══\n`);

// S=0 (no factors): T = (p-2)(p-3)(p-4) ordered triples
console.log(`  S=0 (empty): T_0 values:`);
for (const p of testPrimes) {
    const expected = (p-2)*(p-3)*(p-4);
    console.log(`    P_${p}: T=${allT[p].T[0]}, (p-2)(p-3)(p-4)=${expected} ${Math.abs(allT[p].T[0]-expected)<1?'✓':'✗'}`);
}

// Find S values where T_S is NOT a pure function of p
// Test: for primes with same p%24 but different (a,b), T_S should differ
// Strategy: compute T_S / (p-2)(p-3)(p-4) and see if it's constant
console.log(`\n  Non-trivial T_S (top 20 by variance):`);
const variances = [];
for (let S = 0; S < 512; S++) {
    const vals = testPrimes.map(p => allT[p].T[S]);
    if (vals.every(v => v === 0)) continue;
    
    // Normalize by (p-2)(p-3)(p-4)
    const norms = testPrimes.map((p, i) => vals[i] / ((p-2)*(p-3)*(p-4)));
    const mean = norms.reduce((s,v) => s+v, 0) / norms.length;
    const variance = norms.reduce((s,v) => s + (v-mean)**2, 0) / norms.length;
    
    variances.push({ S, variance, vals, mean });
}
variances.sort((a,b) => b.variance - a.variance);

function describeMask(S) {
    const names = ['χ(x)','χ(x-1)','χ(y)','χ(y-1)','χ(z)','χ(z-1)','χ(x-y)','χ(x-z)','χ(y-z)'];
    const active = [];
    for (let i = 0; i < 9; i++) if (S & (1 << i)) active.push(names[i]);
    return active.join('·') || '1';
}

for (const v of variances.slice(0, 30)) {
    const S = v.S;
    const desc = describeMask(S);
    const valStr = v.vals.map(val => String(val).padStart(12)).join(' ');
    console.log(`  S=${String(S).padStart(3)} (${desc.padEnd(40)}): var=${v.variance.toFixed(6)} vals=[${valStr}]`);
}
