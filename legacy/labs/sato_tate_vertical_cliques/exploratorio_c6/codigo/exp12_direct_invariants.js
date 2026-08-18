/**
 * exp12_direct_invariants.js — Compute F1, F2, F3 directly (not via WHT)
 * ======================================================================
 * Verify the 3 fundamental invariants by direct computation.
 * Also compute intermediate sums to identify factorizations.
 * 
 * F3 = Σ_{x<y<z<w} χ(x)·χ(x-1)·χ(y)·χ(y-1)·χ(z)·χ(w)·χ(x-y)·χ(x-z)·χ(x-w)·χ(y-z)·χ(y-w)
 * 
 * Key observation: z and w appear SYMMETRICALLY as χ(t)·χ(x-t)·χ(y-t)
 * So F3 = Σ_{x<y} χ(x)·χ(x-1)·χ(y)·χ(y-1)·χ(x-y) × Σ_{z<w} g(z;x,y)·g(w;x,y)
 * where g(t;x,y) = χ(t)·χ(x-t)·χ(y-t)
 * 
 * And Σ_{z<w} g(z)·g(w) = (1/2)[(Σ g)² - Σ g²]
 * where Σ g² = Σ_t χ(t²)·χ((x-t)²)·χ((y-t)²) = Σ_t 1 = count (since χ(a²)=1 for a≠0)
 * Wait no: χ(a)² = 1 for a≠0, but g(t)² = χ(t)²·χ(x-t)²·χ(y-t)² = 1 when all nonzero.
 * 
 * So: Σ g² = |{t ∈ F_p\{0,1}: t≠0, x-t≠0, y-t≠0}| = p-2 - (# excluded)
 * And: Σ_{z<w} g·g = ((Σg)² - (p-excluded))/2
 * 
 * This means F3 is expressible in terms of H(x,y) = Σ_t χ(t)·χ(x-t)·χ(y-t) !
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

    // H(x,y) = Σ_{t∈F_p\{0,1}} χ(t)·χ(x-t)·χ(y-t)
    // where t ≠ 0, t ≠ 1, t ≠ x, t ≠ y (if in the restricted set {2,...,p-1})
    // Actually in our setup vertices are {2,...,p-1} = F_p \ {0,1}
    // But H should sum over all t in this set

    // Direct F3 computation
    let F3_direct = 0;
    let F3_via_H = 0;

    // For each (x,y) pair, compute H(x,y)
    const nn = p - 2;
    for (let ix = 0; ix < nn; ix++) {
        const x = ix + 2;
        if (chi[x] === 0 || chi[x - 1] === 0) continue;
        const cx = chi[x], cx1 = chi[x - 1];

        for (let iy = ix + 1; iy < nn; iy++) {
            const y = iy + 2;
            if (chi[y] === 0 || chi[y - 1] === 0) continue;
            const cy = chi[y], cy1 = chi[y - 1];
            const cxy = chi[((x - y) % p + p) % p];
            if (cxy === 0) continue;

            const prefix = cx * cx1 * cy * cy1 * cxy;

            // Compute H = Σ_{t∈{2,...,p-1}, t≠x,t≠y} χ(t)·χ(x-t)·χ(y-t)
            let H = 0;
            let count_valid = 0;
            for (let it = 0; it < nn; it++) {
                const t = it + 2;
                if (t === x || t === y) continue;
                const xt = ((x - t) % p + p) % p;
                const yt = ((y - t) % p + p) % p;
                if (xt === 0 || yt === 0) continue;
                H += chi[t] * chi[xt] * chi[yt];
                count_valid++;
            }

            // Σ_{z<w} g(z)·g(w) = (H² - count_valid) / 2
            // because g(t)² = 1 for valid t, so Σ g² = count_valid
            const sum_zw = (H * H - count_valid) / 2;
            F3_via_H += prefix * sum_zw;
        }
    }

    // Direct F3 (brute force for verification) - only for small p
    if (p <= 113) {
        for (let ix = 0; ix < nn; ix++) {
            const x = ix + 2;
            for (let iy = ix + 1; iy < nn; iy++) {
                const y = iy + 2;
                for (let iz = iy + 1; iz < nn; iz++) {
                    const z = iz + 2;
                    for (let iw = iz + 1; iw < nn; iw++) {
                        const w = iw + 2;
                        const val = chi[x] * chi[x-1] * chi[y] * chi[y-1] * chi[z] * chi[w]
                            * chi[((x-y)%p+p)%p] * chi[((x-z)%p+p)%p] * chi[((x-w)%p+p)%p]
                            * chi[((y-z)%p+p)%p] * chi[((y-w)%p+p)%p];
                        F3_direct += val;
                    }
                }
            }
        }
    }

    // Also compute the H-based version of F1
    // F1 orbit = sum over pattern P0
    // F1 per-subset: χ(x-1)·χ(y)·χ(z)·χ(z-1)·χ(w)·χ(w-1)·χ(x-y)·χ(x-w)·χ(y-z)
    // This has different structure: z and w are NOT symmetric here

    console.log(`p=${p}: F3_via_H=${F3_via_H}` + 
        (p <= 113 ? `, F3_direct=${F3_direct}, match=${F3_via_H === F3_direct}` : ''));
    
    return { p, F3_via_H };
}

// Test primes
const primes = [97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197, 229, 233, 241];
console.log('Computing F3 via H(x,y) factorization...\n');
const results = [];
for (const p of primes) {
    results.push(run(p));
}

// Compare with stored data (from P3 pattern × 4 orbits × size 4 = ×16... but pattern 3 has 4 orbits of size 4)
// Actually P3 orbit sum for the full orbit = 4 orbits × 4 subsets each = 16 subsets
// So F3_via_H should equal the per-subset value of the orbit
// P3 values: [-2396, 1440, 6104, 6804, -1668, ...]
// Per-subset of P3 = orbit_sum / 4 (since orbit has 4 members)
// Wait: P3 has 4 orbits of size 4 = 16 subsets, orbit_sum = 16 × per_subset
// Hmm, need to check. The P3 values are the orbit_sum for one of the 4 orbits

// The F3_direct computes the sum for ONE SPECIFIC subset (the representative)
// The orbit sum = sum over all 24 permutations of {x,y,z,w}
// But since x<y<z<w ordering, one subset = one specific product of chi's
console.log('\nP5 reference (1 orbit, size 1 = full clique subset S=16383):');
console.log('P5 values: [-599, 360, 1526, 1701, ...]');
console.log('F3_via_H gives the sum for the SPECIFIC product chi(x)chi(x-1)...chi(y-w)');
