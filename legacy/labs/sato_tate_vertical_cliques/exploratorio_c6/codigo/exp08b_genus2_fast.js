/**
 * exp08b_genus2_fast.js — Optimized genus-2 computation
 * ======================================================
 * The bottleneck is the 4-deep loop: Σ_{x<y<z} Σ_w = O(p^4)
 * Optimize by precomputing partial products.
 * 
 * Key insight: we don't need ALL T6 variants.
 * We only need T6b = Σ_{x<y<z} χ(x) · t(x,y,z)
 * where t(x,y,z) = -Σ_w χ(w(w-1)(x-w)(y-w)(z-w))
 * 
 * Rewrite: T6b = -Σ_{x<y<z} Σ_w χ(x) · χ(w(w-1)(x-w)(y-w)(z-w))
 *             = -Σ_w Σ_{x<y<z} χ(x · w(w-1)(x-w)(y-w)(z-w))
 * 
 * For fixed w, this is Σ_{x<y<z} χ(f(x,y,z,w)) where f is degree 1+5=6.
 * Still O(p^4), but we can precompute χ for speed.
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

function gaussianDecomp(p) {
    for (let a = 1; a * a < p; a++) {
        let rem = p - a * a;
        let b = Math.round(Math.sqrt(rem));
        if (b * b === rem) {
            if (a % 2 === 0 && b % 2 === 1) [a, b] = [b, a];
            if (a % 2 === 0) continue;
            return { a, b, u: a * a - b * b };
        }
    }
    return null;
}

function run(p) {
    const t0 = Date.now();
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    
    // Frobenius traces (genus-1)
    const ax = new Array(p).fill(0);
    for (let x = 2; x < p; x++) {
        let sum = 0;
        for (let z = 0; z < p; z++)
            sum += chi[(z * ((z - 1 + p) % p) * ((z - x + p) % p)) % p];
        ax[x] = -sum;
    }
    
    // T₅
    let M2tw = 0;
    for (let x = 2; x < p; x++) M2tw += chi[x] * ax[x] * ax[x];
    const T5 = M2tw + (p - 3);
    
    // Genus-2 invariants — optimized
    // t(x,y,z) = -Σ_w χ(w(w-1)(x-w)(y-w)(z-w))
    // 
    // For the formula, we need c₄(Γ) which involves 4-tuples in Γ = N(0)∩N(1).
    // Γ = {v : χ(v)=1 and χ(v-1)=1}
    // c₄(Γ) = #{(a<b<c<d) ∈ Γ⁴ : all pairs adjacent}
    // 
    // The 4-clique condition requires 6 edges.
    // Using edge-transitivity: c₆ = |E|/15 · c₄(Γ)
    // 
    // The genus-2 trace appears when we collapse the sum over the 4th vertex d:
    // The relevant sum is:
    // Σ_{a<b<c ∈ Γ} #{d ∈ Γ : d adjacent to a,b,c}
    // = Σ_{a<b<c ∈ Γ} |Γ ∩ N(a) ∩ N(b) ∩ N(c)|
    //
    // This doesn't directly give genus-2 traces because the Γ membership
    // constraint involves χ(d)=1 AND χ(d-1)=1, not the product χ(d(d-1)...).
    //
    // HOWEVER, when we expand using WHT:
    // 16384·c₄(Γ) = Σ_S T_S
    // and the "Pattern #5" analog gives genus-2 traces.
    //
    // For now, just compute all T6 variants for more primes.
    
    let T6a = 0, T6b = 0, T6e = 0, T6f = 0;
    
    for (let x = 2; x < p; x++) {
        const cx = chi[x], cx1 = chi[(x-1+p) % p];
        for (let y = x + 1; y < p; y++) {
            const cy = chi[y], cy1 = chi[(y-1+p) % p];
            const cxy = chi[((x-y)%p+p)%p];
            for (let z = y + 1; z < p; z++) {
                const cz = chi[z], cz1 = chi[(z-1+p) % p];
                const cxz = chi[((x-z)%p+p)%p];
                const cyz = chi[((y-z)%p+p)%p];
                
                // Genus-2 trace
                let t = 0;
                for (let w = 0; w < p; w++) {
                    t += chi[(w * ((w-1+p)%p) * ((x-w+p)%p) * ((y-w+p)%p) * ((z-w+p)%p)) % p];
                }
                t = -t;
                
                T6a += t;
                T6b += cx * t;
                T6e += (cx*cx1 + cy*cy1 + cz*cz1) * t;
                T6f += cxy * cxz * cyz * t;
            }
        }
        if (x % 10 === 0) {
            process.stdout.write(`\r  p=${p}: [${x}/${p-1}] ${((Date.now()-t0)/1000).toFixed(0)}s`);
        }
    }
    
    const g = gaussianDecomp(p);
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    process.stdout.write(`\r  p=${p}: T6b=${T6b}, T6e=${T6e}, u=${g.u}, ${elapsed}s        \n`);
    
    return { p, u: g.u, a: g.a, b: g.b, T5, T6a, T6b, T6e, T6f };
}

// More primes for better statistics
const primes = [97, 101, 109, 113, 137, 149, 157, 173, 181, 193];
console.log(`Computing genus-2 for ${primes.length} primes (this is O(p⁴))...`);
console.log();

const results = [];
for (const p of primes) results.push(run(p));

const fs = require('fs');
fs.writeFileSync('genus2_extended.json', JSON.stringify({ results }, null, 2));
console.log(`\nSaved to genus2_extended.json`);
