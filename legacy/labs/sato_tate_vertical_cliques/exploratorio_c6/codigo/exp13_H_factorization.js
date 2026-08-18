/**
 * exp13_H_factorization.js — R3 via H(x,y) = Frobenius trace
 * ============================================================
 * 
 * THEOREM: H_full(x,y) = Σ_{t∈F_p} χ(t(t-x)(t-y)) = -a_p(E_{x,y})
 * where E_{x,y}: Y² = X(X-x)(X-y) is an elliptic curve.
 * 
 * PROOF: |E(F_p)| = 1 + Σ_{X∈F_p} (1 + χ(X(X-x)(X-y)))
 *                 = 1 + p + H_full
 * So a_p = p + 1 - |E(F_p)| = -H_full, i.e., H_full = -a_p.
 * 
 * For R3 (P3 pattern), we need H restricted to {2,...,p-1}\{x,y}:
 *   H(x,y) = H_full(x,y) - [t=0 term] - [t=1 term]
 *   t=0: χ(0) = 0 (no contribution)
 *   t=1: χ(1·(1-x)·(1-y)) = χ((1-x)(1-y))
 *   But 1 ∉ {2,...,p-1}, so we DON'T subtract t=1.
 *   Wait: our vertices are {2,...,p-1} = F_p\{0,1}.
 *   H sums over t ∈ {2,...,p-1}\{x,y}, so we exclude t=0 AND t=1.
 *   H = H_full - [t=0] - [t=1] = H_full - 0 - χ(1-x)·χ(1-y)
 *                                = -a_p(E_{x,y}) - χ(1-x)·χ(1-y)
 * 
 * For p≡1(4): χ(1-x) = χ(-(x-1)) = χ(-1)·χ(x-1) = χ(x-1)
 * So: H(x,y) = -a_p(E_{x,y}) - χ(x-1)·χ(y-1)
 * 
 * R3 (per subset for the P5=full-clique subset, then P3=4×P5):
 * Actually, let me compute R3's representative subset directly.
 * 
 * P3 rep orbit has pop=11: 
 * χ(x)·χ(x-1)·χ(y)·χ(y-1)·χ(z)·χ(w)·χ(x-y)·χ(x-z)·χ(x-w)·χ(y-z)·χ(y-w)
 * 
 * Missing factors: χ(z-1), χ(w-1), χ(z-w)
 * 
 * z factors: χ(z)·χ(x-z)·χ(y-z) = g(z; x, y)
 * w factors: χ(w)·χ(x-w)·χ(y-w) = g(w; x, y)
 * prefix: χ(x)·χ(x-1)·χ(y)·χ(y-1)·χ(x-y)
 * 
 * So for ONE subset of P3:
 *   T_S = Σ_{x<y<z<w} prefix(x,y) · g(z) · g(w)
 *       = Σ_{x<y} prefix(x,y) · Σ_{z<w, z,w∈V\{x,y}} g(z)·g(w)
 * 
 * And Σ_{z<w} g(z)·g(w) = (H² - |T|) / 2
 * where |T| = p - 4 (size of V\{x,y})
 */

function modpow(base, exp, mod) {
    base = ((base % mod) + mod) % mod;
    let result = 1n, b = BigInt(base), e = BigInt(exp), m = BigInt(mod);
    while (e > 0n) {
        if (e & 1n) result = (result * b) % m;
        b = (b * b) % m;
        e >>= 1n;
    }
    return Number(result);
}

function run(p) {
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;

    // 1. Compute a_p(E_{x,y}) for each (x,y) pair
    // E_{x,y}: Y² = X(X-x)(X-y)
    // a_p = -Σ_{X∈F_p} χ(X(X-x)(X-y))
    
    const nn = p - 2; // vertices {2,...,p-1}
    
    // METHOD 1: Direct R3 computation (brute force for verification)
    let R3_direct = 0;
    if (p <= 149) {
        for (let ix = 0; ix < nn; ix++) {
            const x = ix + 2;
            for (let iy = ix + 1; iy < nn; iy++) {
                const y = iy + 2;
                for (let iz = iy + 1; iz < nn; iz++) {
                    const z = iz + 2;
                    for (let iw = iz + 1; iw < nn; iw++) {
                        const w = iw + 2;
                        // P3 rep has pop=11, but let's use P5 (all 14) for simplicity
                        // P5 = Σ ∏(all 14 chi factors) for the full clique test
                        const val = chi[x] * chi[(x-1)] * chi[y] * chi[(y-1)]
                            * chi[z] * chi[(z-1+p)%p || z-1] * chi[w] * chi[(w-1)]
                            * chi[((x-y)%p+p)%p] * chi[((x-z)%p+p)%p] * chi[((x-w)%p+p)%p]
                            * chi[((y-z)%p+p)%p] * chi[((y-w)%p+p)%p] * chi[((z-w)%p+p)%p];
                        R3_direct += val;
                    }
                }
            }
        }
    }
    
    // METHOD 2: Via H(x,y) factorization
    // For P5 (all 14 factors), z and w have g(z) = χ(z)·χ(z-1)·χ(x-z)·χ(y-z)·χ(z-w is missing!)
    // Wait: P5 includes χ(z-w), so z and w are NOT fully separable!
    // χ(z-w) couples z and w.
    //
    // But P3 (which has P5 = 0.25*P3) does NOT include some factors.
    // Let me re-examine which factors P3 includes.
    //
    // The P3 representative has pop=11. The 3 missing bits must be identified.
    // From earlier: P3 orbits have reps with pop=11, 12, 13, 13
    // The one with pop=11 has:
    // χ(x)·χ(x-1)·χ(y)·χ(y-1)·χ(z)·χ(w)·χ(x-y)·χ(x-z)·χ(x-w)·χ(y-z)·χ(y-w)
    // Missing: χ(z-1), χ(w-1), χ(z-w)
    //
    // z factors: χ(z)·χ(x-z)·χ(y-z) → g₁(z) = χ(z(x-z)(y-z))
    // w factors: χ(w)·χ(x-w)·χ(y-w) → g₁(w) = χ(w(x-w)(y-w))
    // These ARE symmetric in z↔w!
    // And g₁(t) = χ(t(x-t)(y-t)) = χ(t(t-x)(t-y)) since χ(-1)²=1
    //
    // So the P3 sum (for the pop=11 orbit) =
    //   Σ_{x<y} χ(x)χ(x-1)χ(y)χ(y-1)χ(x-y) × Σ_{z<w in V\{x,y}} g₁(z)g₁(w)
    //
    // And g₁(t) = χ(t(t-x)(t-y)) relates to the Frobenius trace!
    
    // Compute via H factorization
    let R3_H = 0;
    let sum_apref_H2 = 0;
    let sum_apref_count = 0;
    let sum_apref_ap = 0;
    let sum_apref_ap2 = 0;
    let sum_apref_correction = 0;
    
    for (let ix = 0; ix < nn; ix++) {
        const x = ix + 2;
        const cx = chi[x], cx1 = chi[x - 1];
        if (cx === 0 || cx1 === 0) continue;
        
        for (let iy = ix + 1; iy < nn; iy++) {
            const y = iy + 2;
            const cy = chi[y], cy1 = chi[y - 1];
            const cxy = chi[((x - y) % p + p) % p];
            if (cy === 0 || cy1 === 0 || cxy === 0) continue;
            
            const prefix = cx * cx1 * cy * cy1 * cxy;
            
            // H_full = Σ_{t∈F_p} χ(t(t-x)(t-y))
            let H_full = 0;
            for (let t = 0; t < p; t++) {
                const arg = (t * ((t - x + p) % p) % p * ((t - y + p) % p)) % p;
                if (arg === 0) continue; // χ(0) = 0
                H_full += chi[arg];
            }
            
            // Verify: a_p(E_{x,y}) should be -H_full
            // |E(F_p)| = 1 + p + H_full, so a_p = -H_full
            const a_p = -H_full;
            
            // H = H_full - [t=1 term]
            // t=1: χ(1·(1-x)(1-y)) = χ((1-x)(1-y))
            const t1_term_arg = (((1 - x + p) % p) * ((1 - y + p) % p)) % p;
            const t1_term = (t1_term_arg === 0) ? 0 : chi[t1_term_arg];
            
            const H = H_full - t1_term;
            
            // Count valid t values: t ∈ {2,...,p-1}\{x,y}
            let count_valid = 0;
            for (let it = 0; it < nn; it++) {
                const t = it + 2;
                if (t === x || t === y) continue;
                count_valid++;
            }
            // Should be p - 4
            
            // Σ_{z<w} g(z)g(w) = (H² - count_valid) / 2
            const sum_zw = (H * H - count_valid) / 2;
            
            R3_H += prefix * sum_zw;
            
            // Decompose: H² = (H_full - t1)² = H_full² - 2·H_full·t1 + t1²
            // = a_p² - 2·(-a_p)·t1 + t1²
            // = a_p² + 2·a_p·t1 + t1²  (wait, H_full = -a_p)
            // H² = (-a_p - t1)² = a_p² + 2·a_p·t1 + t1²
            
            sum_apref_H2 += prefix * H * H;
            sum_apref_count += prefix * count_valid;
            sum_apref_ap += prefix * a_p;
            sum_apref_ap2 += prefix * a_p * a_p;
            sum_apref_correction += prefix * t1_term;
        }
    }
    
    // The orbit sum for P3 = 4 orbits × orbit_size 4 = 16 subsets
    // But R3_H computes ONE specific subset. 
    // The P3 orbit sum = Σ over all S₄ permutations of variables...
    // Actually the orbit has size 4 (not 24), meaning only 4 of 24 permutations give distinct subsets
    
    console.log(`\np=${p}:`);
    console.log(`  R3_H (one subset) = ${R3_H}`);
    if (p <= 149) console.log(`  R3_direct (P5)    = ${R3_direct}`);
    
    // Check against stored P5 value (from WHT, 1 subset)
    // P5 values: {97:-599, 101:360, 109:1526, 113:1701, 137:-417, ...}
    
    // The H-based decomposition:
    // R3_H = (1/2) Σ_{x<y} prefix · (H² - (p-4))
    // = (1/2) Σ prefix·H² - (p-4)/2 · Σ prefix
    
    // Σ prefix = Σ_{x<y} χ(x)χ(x-1)χ(y)χ(y-1)χ(x-y) — this is a known sum!
    
    console.log(`  Σ prefix·a_p     = ${sum_apref_ap}`);
    console.log(`  Σ prefix·a_p²    = ${sum_apref_ap2}`);
    console.log(`  Σ prefix·correct = ${sum_apref_correction}`);
    console.log(`  (p-4)/2          = ${(p-4)/2}`);
    
    return { p, R3_H, R3_direct, sum_apref_ap, sum_apref_ap2 };
}

// Test
const primes = [97, 101, 109, 113, 137, 149, 157, 173, 181, 193];
console.log('R3 VIA H(x,y) FACTORIZATION');
console.log('H_full(x,y) = -a_p(E_{x,y}), E: Y²=X(X-x)(X-y)');
console.log('R3 = (1/2)Σ prefix·(H² - (p-4))');
console.log('='.repeat(60));

const results = [];
for (const p of primes) {
    results.push(run(p));
}
