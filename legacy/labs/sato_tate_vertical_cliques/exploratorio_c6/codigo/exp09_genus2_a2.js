/**
 * exp09_genus2_a2.js — Compute SECOND Frobenius coefficient a₂
 * ==============================================================
 * For genus-2 curve C_{x,y,z}: Y² = w(w-1)(x-w)(y-w)(z-w)
 * 
 * L-polynomial: L(C,T) = 1 - a₁T + a₂T² - p·a₁·T³ + p²T⁴
 * 
 * a₁ = -Σ_w χ(f(w))  [already computed]
 * a₂ = (a₁² + #C(F_{p²}) - p² - 1) / 2
 * 
 * To compute #C(F_{p²}), we work in F_{p²} = F_p[t]/(t²-nr)
 * where nr is a non-residue mod p.
 * 
 * This is O(p²) per triple → O(p⁵) total. Expensive but doable for small p.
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

/**
 * F_{p²} arithmetic: elements are (a, b) representing a + b·t
 * where t² = nr (a fixed non-residue)
 */
class Fp2 {
    constructor(p, nr) {
        this.p = p;
        this.nr = nr; // t² = nr
    }
    
    mul(a, b) {
        // (a0 + a1·t)(b0 + b1·t) = (a0·b0 + a1·b1·nr) + (a0·b1 + a1·b0)·t
        const p = this.p;
        return [
            ((a[0] * b[0] + a[1] * b[1] * this.nr) % p + p) % p,
            ((a[0] * b[1] + a[1] * b[0]) % p + p) % p
        ];
    }
    
    pow(base, exp) {
        let result = [1, 0]; // 1 in F_{p²}
        let b = [base[0], base[1]];
        while (exp > 0) {
            if (exp & 1) result = this.mul(result, b);
            b = this.mul(b, b);
            exp >>= 1;
        }
        return result;
    }
    
    // Quadratic character in F_{p²}: χ(a) = a^{(p²-1)/2}
    chi(a) {
        if (a[0] === 0 && a[1] === 0) return 0;
        const r = this.pow(a, (this.p * this.p - 1) / 2);
        // Result should be 1 or p-1 (= -1) in the first component, 0 in second
        if (r[1] !== 0) {
            // Shouldn't happen for quadratic character
            return 0;
        }
        return r[0] === 1 ? 1 : -1;
    }
}

function run(p) {
    const t0 = Date.now();
    
    // Legendre symbol
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    
    // Find non-residue for F_{p²}
    let nr = 2;
    while (chi[nr] !== -1) nr++;
    const fp2 = new Fp2(p, nr);
    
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
    
    // ---- Genus-2: compute a₁ AND a₂ for all triples ----
    // 
    // For curve C: Y² = w(w-1)(x-w)(y-w)(z-w):
    // a₁(x,y,z) = -Σ_{w∈F_p} χ(w(w-1)(x-w)(y-w)(z-w))
    // #C(F_{p²}) = 1 + Σ_{w∈F_{p²}} (1 + χ_{p²}(f(w)))
    //            = 1 + p² + Σ_{w∈F_{p²}} χ_{p²}(f(w))
    // a₂ = (a₁² + #C(F_{p²}) - p² - 1) / 2
    //    = (a₁² + Σ_{w∈F_{p²}} χ_{p²}(f(w))) / 2
    
    // Candidate sums
    let S_a1 = 0;       // Σ a₁
    let S_a2 = 0;       // Σ a₂
    let S_chi_a1 = 0;   // Σ χ(x)·a₁
    let S_chi_a2 = 0;   // Σ χ(x)·a₂
    let S_chix_a2 = 0;  // Σ χ(x(x-1))·a₂
    let S_edge_a2 = 0;  // Σ χ((x-y)(x-z)(y-z))·a₂
    let S_vert_a2 = 0;  // Σ (χ(x)+χ(y)+χ(z))·a₂
    let S_chi3_a2 = 0;  // Σ χ(xyz)·a₂
    
    let tripleCount = 0;
    
    for (let x = 2; x < p; x++) {
        const cx = chi[x];
        for (let y = x + 1; y < p; y++) {
            const cy = chi[y];
            const cxy = chi[((x-y)%p+p)%p];
            for (let z = y + 1; z < p; z++) {
                const cz = chi[z];
                const cxz = chi[((x-z)%p+p)%p];
                const cyz = chi[((y-z)%p+p)%p];
                
                // a₁ = -Σ_w χ(w(w-1)(x-w)(y-w)(z-w))
                let a1 = 0;
                for (let w = 0; w < p; w++) {
                    a1 += chi[(w * ((w-1+p)%p) * ((x-w+p)%p) * ((y-w+p)%p) * ((z-w+p)%p)) % p];
                }
                a1 = -a1;
                
                // Σ_{w∈F_{p²}} χ_{p²}(f(w))
                // w = (w0, w1) ∈ F_{p²}
                let sum_fp2 = 0;
                for (let w0 = 0; w0 < p; w0++) {
                    for (let w1 = 0; w1 < p; w1++) {
                        // f(w) = w·(w-1)·(x-w)·(y-w)·(z-w)
                        // All in F_{p²}
                        const w = [w0, w1];
                        const wm1 = [(w0 - 1 + p) % p, w1]; // w - 1
                        const xmw = [(x - w0 + p) % p, (p - w1) % p]; // x - w (x is in F_p)
                        const ymw = [(y - w0 + p) % p, (p - w1) % p];
                        const zmw = [(z - w0 + p) % p, (p - w1) % p];
                        
                        let prod = fp2.mul(w, wm1);
                        prod = fp2.mul(prod, xmw);
                        prod = fp2.mul(prod, ymw);
                        prod = fp2.mul(prod, zmw);
                        
                        sum_fp2 += fp2.chi(prod);
                    }
                }
                
                // a₂ = (a₁² + sum_fp2) / 2
                const a2 = (a1 * a1 + sum_fp2) / 2;
                
                S_a1 += a1;
                S_a2 += a2;
                S_chi_a1 += cx * a1;
                S_chi_a2 += cx * a2;
                S_chix_a2 += cx * chi[(x-1+p)%p] * a2;
                S_edge_a2 += cxy * cxz * cyz * a2;
                S_vert_a2 += (cx + cy + cz) * a2;
                S_chi3_a2 += cx * cy * cz * a2;
                
                tripleCount++;
            }
        }
        if (x % 5 === 0) {
            process.stdout.write(`\r  p=${p}: [${x}/${p-1}] ${((Date.now()-t0)/1000).toFixed(0)}s`);
        }
    }
    
    const g = gaussianDecomp(p);
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    process.stdout.write(`\r  p=${p}: done in ${elapsed}s                            \n`);
    console.log(`    a1_sum=${S_a1}, a2_sum=${S_a2}`);
    console.log(`    chi_a1=${S_chi_a1}, chi_a2=${S_chi_a2}`);
    console.log(`    chix_a2=${S_chix_a2}, edge_a2=${S_edge_a2}`);
    console.log(`    vert_a2=${S_vert_a2}, chi3_a2=${S_chi3_a2}`);
    
    return {
        p, u: g.u, a: g.a, b: g.b, T5, M2tw,
        S_a1, S_a2, S_chi_a1, S_chi_a2,
        S_chix_a2, S_edge_a2, S_vert_a2, S_chi3_a2,
        triples: tripleCount
    };
}

// Small primes only — this is O(p⁵)!
// p=97: ~97⁵/6 ≈ 1.4 billion ops... might be slow
// Start with smallest
const primes = [97, 101, 109, 113];
console.log(`Computing genus-2 a₂ for ${primes.length} primes (O(p⁵))...`);
console.log();

const results = [];
for (const pp of primes) results.push(run(pp));

const fs = require('fs');
fs.writeFileSync('genus2_a2_data.json', JSON.stringify({ results }, null, 2));
console.log(`\nSaved to genus2_a2_data.json`);
