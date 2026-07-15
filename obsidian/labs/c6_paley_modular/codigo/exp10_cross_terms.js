/**
 * exp10_cross_terms.js — Cross-terms: genus-1 × genus-2 per triple
 * ==================================================================
 * KEY INSIGHT: The best predictor was T6b·T₅/p², which is a PRODUCT
 * of two global sums. The REAL cross-terms are PER-TRIPLE:
 *   
 *   Σ_{x<y<z} a₁(x,y,z) · f(aₓ, aᵧ, aᵤ)
 *
 * where a₁(x,y,z) = genus-2 trace, aₓ = genus-1 Frobenius trace.
 * This is O(p⁴) — fast enough for many primes!
 *
 * Candidates:
 *   CT1 = Σ a₁·(aₓ² + aᵧ² + aᵤ²)        sum of squares
 *   CT2 = Σ a₁·(aₓ·aᵧ + aₓ·aᵤ + aᵧ·aᵤ)  sum of products
 *   CT3 = Σ a₁·χ(x)·aₓ²                  twisted by vertex
 *   CT4 = Σ a₁·(χ(x)·aₓ + χ(y)·aᵧ + χ(z)·aᵤ)  twisted trace sum
 *   CT5 = Σ a₁·aₓ·aᵧ·aᵤ                  triple product
 *   CT6 = Σ χ(x)·a₁·(aᵧ² + aᵤ²)          asymmetric twist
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
    
    // Genus-1 Frobenius traces
    const ax = new Float64Array(p);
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
    
    // Precompute ax² for speed
    const ax2 = new Float64Array(p);
    for (let x = 2; x < p; x++) ax2[x] = ax[x] * ax[x];
    
    // Cross-term sums
    let CT1 = 0; // Σ a₁·(aₓ² + aᵧ² + aᵤ²)
    let CT2 = 0; // Σ a₁·(aₓ·aᵧ + aₓ·aᵤ + aᵧ·aᵤ)
    let CT3 = 0; // Σ a₁·(χ(x)·aₓ² + χ(y)·aᵧ² + χ(z)·aᵤ²)
    let CT4 = 0; // Σ a₁·(χ(x)·aₓ + χ(y)·aᵧ + χ(z)·aᵤ)
    let CT5 = 0; // Σ a₁·aₓ·aᵧ·aᵤ
    let CT6 = 0; // Σ χ(x)·a₁·aₓ²  (single vertex twist)
    let CT7 = 0; // Σ a₁²  (second moment of genus-2 traces)
    let CT8 = 0; // Σ χ(x)·a₁²
    let CT9 = 0; // Σ a₁·(aₓ+aᵧ+aᵤ)  (trace sum)
    let CT10 = 0; // Σ χ(x)·a₁·(aₓ+aᵧ+aᵤ)
    
    // Also compute T6b for verification
    let T6b = 0;
    
    let tripleCount = 0;
    
    for (let x = 2; x < p; x++) {
        const cx = chi[x], axx = ax[x], ax2x = ax2[x];
        for (let y = x + 1; y < p; y++) {
            const cy = chi[y], axy = ax[y], ax2y = ax2[y];
            for (let z = y + 1; z < p; z++) {
                const cz = chi[z], axz = ax[z], ax2z = ax2[z];
                
                // Genus-2 trace
                let a1 = 0;
                for (let w = 0; w < p; w++)
                    a1 += chi[(w * ((w-1+p)%p) * ((x-w+p)%p) * ((y-w+p)%p) * ((z-w+p)%p)) % p];
                a1 = -a1;
                
                const sumAx2 = ax2x + ax2y + ax2z;
                const sumProd = axx*axy + axx*axz + axy*axz;
                const sumAx = axx + axy + axz;
                const twistedAx2 = cx*ax2x + cy*ax2y + cz*ax2z;
                const twistedAx = cx*axx + cy*axy + cz*axz;
                
                CT1 += a1 * sumAx2;
                CT2 += a1 * sumProd;
                CT3 += a1 * twistedAx2;
                CT4 += a1 * twistedAx;
                CT5 += a1 * axx * axy * axz;
                CT6 += cx * a1 * ax2x;
                CT7 += a1 * a1;
                CT8 += cx * a1 * a1;
                CT9 += a1 * sumAx;
                CT10 += cx * a1 * sumAx;
                T6b += cx * a1;
                
                tripleCount++;
            }
        }
        if (x % 10 === 0) {
            process.stdout.write(`\r  p=${p}: [${x}/${p-1}] ${((Date.now()-t0)/1000).toFixed(0)}s`);
        }
    }
    
    const g = gaussianDecomp(p);
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    process.stdout.write(`\r  p=${p}: done in ${elapsed}s                            \n`);
    
    return {
        p, u: g.u, a: g.a, b: g.b, T5, M2tw, T6b,
        CT1, CT2, CT3, CT4, CT5, CT6, CT7, CT8, CT9, CT10,
        triples: tripleCount
    };
}

const primes = [];
for (let n = 97; n <= 293; n++) {
    if (n % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) { if (n % d === 0) { isPrime = false; break; } }
    if (isPrime) primes.push(n);
}

console.log(`Computing cross-terms for ${primes.length} primes (O(p⁴))...`);
console.log();

const results = [];
for (const pp of primes) results.push(run(pp));

const fs = require('fs');
fs.writeFileSync('cross_terms_data.json', JSON.stringify({ results }, null, 2));
console.log(`\nSaved ${results.length} primes to cross_terms_data.json`);
