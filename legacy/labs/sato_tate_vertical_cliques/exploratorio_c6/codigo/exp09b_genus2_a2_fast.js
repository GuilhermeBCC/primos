/**
 * exp09b_genus2_a2_fast.js — FAST a₂ via norm trick
 * ====================================================
 * Key insight: χ_{p²}(α) = χ_p(Norm(α)) where Norm(α) = α·ᾱ = α^{p+1}
 * 
 * For α = (a₀, a₁) ∈ F_{p²} = F_p[t]/(t²-nr):
 *   ᾱ = (a₀, -a₁)  [conjugate]
 *   Norm(α) = a₀² - a₁²·nr  (an element of F_p)
 *   χ_{p²}(α) = χ_p(a₀² - a₁²·nr)
 * 
 * This avoids F_{p²} exponentiation entirely!
 * Complexity: O(p²) per triple, O(p⁵) total but with tiny constant.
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
    
    // Find non-residue
    let nr = 2;
    while (chi[nr] !== -1) nr++;
    
    // Precompute tables for fast norm computation
    // norm(w0, w1) = (w0² - w1²·nr) mod p
    // We need χ(norm) which is χ(w0² - w1²·nr)
    
    // Precompute w0² mod p and w1²·nr mod p
    const sq = new Int32Array(p);
    const sqnr = new Int32Array(p);
    for (let i = 0; i < p; i++) {
        sq[i] = (i * i) % p;
        sqnr[i] = (i * i * nr) % p;
    }
    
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
    
    // For F_{p²}: w = w0 + w1·t, t² = nr
    // f(w) = w(w-1)(x-w)(y-w)(z-w)
    //
    // We need Norm(f(w)) = f(w) · f(w̄) = |f(w)|²
    // Since f has real (F_p) coefficients:
    //   f(w̄) = f̄(w̄) = conjugate of f(w) when f has F_p coefficients
    //   Wait, no: f(w) = w·(w-1)·(x-w)·(y-w)·(z-w)
    //   f(w̄) = w̄·(w̄-1)·(x-w̄)·(y-w̄)·(z-w̄) ← because x,y,z ∈ F_p
    //   So Norm(f(w)) = f(w)·f(w̄)
    //
    // But computing Norm this way requires multiplying 10 factors in F_p,
    // which is much cheaper than computing in F_{p²}.
    //
    // Even better: Norm(f(w)) = Norm(w)·Norm(w-1)·Norm(x-w)·Norm(y-w)·Norm(z-w)
    // because Norm is multiplicative!
    //
    // Norm(w) = w0² - w1²·nr (for w = w0 + w1·t)
    // Norm(w-1) = (w0-1)² - w1²·nr
    // Norm(x-w) = (x-w0)² - w1²·nr (since x ∈ F_p, so w1 component is -w1)
    
    // Precompute Norm tables
    // For each w1, precompute w1²·nr
    // Then for w = (w0, w1): Norm(w) = w0² - sqnr[w1]
    // Norm(w-c) for c ∈ F_p: = (w0-c)² - sqnr[w1]
    
    // So: Norm(f(w)) = product of 5 terms, each = (w0-cᵢ)² - sqnr[w1]
    // where c₀=0, c₁=1, c₂=x, c₃=y, c₄=z
    // χ_{p²}(f(w)) = χ_p(Norm(f(w))) = χ_p(product)
    // = product of χ_p of each factor (since χ is multiplicative)
    // = χ(N0)·χ(N1)·χ(Nx)·χ(Ny)·χ(Nz)
    // where Nᵢ = (w0-cᵢ)² - sqnr[w1]
    
    // THIS IS HUGE! We can compute χ_{p²}(f(w)) as product of 5 Legendre symbols!
    
    // Candidate sums
    let S_a2 = 0;
    let S_chi_a2 = 0;
    let S_edge_a2 = 0;
    let S_vert_a2 = 0;
    let S_chi3_a2 = 0;
    let S_a1a2 = 0;       // Σ a₁·a₂
    let S_chi_a1a2 = 0;   // Σ χ(x)·a₁·a₂
    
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
                
                // a₁ over F_p
                let a1 = 0;
                for (let w = 0; w < p; w++) {
                    a1 += chi[(w * ((w-1+p)%p) * ((x-w+p)%p) * ((y-w+p)%p) * ((z-w+p)%p)) % p];
                }
                a1 = -a1;
                
                // Σ χ_{p²}(f(w)) over F_{p²}
                // = Σ_{w0,w1} χ_p(N0·N1·Nx·Ny·Nz)
                // = Σ_{w0,w1} χ(N0)·χ(N1)·χ(Nx)·χ(Ny)·χ(Nz)
                
                let sum_fp2 = 0;
                for (let w1 = 0; w1 < p; w1++) {
                    const s = sqnr[w1]; // w1²·nr
                    for (let w0 = 0; w0 < p; w0++) {
                        // Norms
                        const N0 = (sq[w0] - s + p * p) % p;
                        const N1 = (sq[(w0 - 1 + p) % p] - s + p * p) % p;
                        const Nx = (sq[(x - w0 + p) % p] - s + p * p) % p;
                        const Ny = (sq[(y - w0 + p) % p] - s + p * p) % p;
                        const Nz = (sq[(z - w0 + p) % p] - s + p * p) % p;
                        
                        sum_fp2 += chi[N0] * chi[N1] * chi[Nx] * chi[Ny] * chi[Nz];
                    }
                }
                
                const a2 = (a1 * a1 + sum_fp2) / 2;
                
                S_a2 += a2;
                S_chi_a2 += cx * a2;
                S_edge_a2 += cxy * cxz * cyz * a2;
                S_vert_a2 += (cx + cy + cz) * a2;
                S_chi3_a2 += cx * cy * cz * a2;
                S_a1a2 += a1 * a2;
                S_chi_a1a2 += cx * a1 * a2;
                
                tripleCount++;
            }
        }
        if (x % 5 === 0) {
            const elapsed = ((Date.now() - t0) / 1000).toFixed(0);
            process.stdout.write(`\r  p=${p}: [${x}/${p-1}] ${elapsed}s`);
        }
    }
    
    const g = gaussianDecomp(p);
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    process.stdout.write(`\r  p=${p}: done in ${elapsed}s                            \n`);
    console.log(`    S_a2=${S_a2}, S_chi_a2=${S_chi_a2}`);
    console.log(`    S_edge_a2=${S_edge_a2}, S_vert_a2=${S_vert_a2}`);
    console.log(`    S_chi3_a2=${S_chi3_a2}`);
    console.log(`    S_a1a2=${S_a1a2}, S_chi_a1a2=${S_chi_a1a2}`);
    
    return {
        p, u: g.u, a: g.a, b: g.b, T5, M2tw,
        S_a2, S_chi_a2, S_edge_a2, S_vert_a2, S_chi3_a2,
        S_a1a2, S_chi_a1a2,
        triples: tripleCount
    };
}

const primes = [97, 101, 109, 113, 137, 149, 157];
console.log(`Computing genus-2 a₂ for ${primes.length} primes (norm trick)...`);
console.log();

const results = [];
for (const pp of primes) results.push(run(pp));

const fs = require('fs');
fs.writeFileSync('genus2_a2_data.json', JSON.stringify({ results }, null, 2));
console.log(`\nSaved to genus2_a2_data.json`);
