/**
 * exp08_genus2_verify.js — Verify c₄(Γ) formula with genus-2 traces
 * ====================================================================
 * For c₅: 3072·c₃(Γ) = poly(p,u) + 15·T₅
 * where T₅ = Σ_x χ(x)·a_x² + (p-3)
 * and a_x = Frobenius trace of E_x: Y² = z(z-1)(z-x)
 * 
 * For c₆, we expect:
 * K·c₄(Γ) = poly(p,u) + α·T₅ + β·T₆
 * where T₆ involves genus-2 traces t_{x,y,z}
 * 
 * The genus-2 curve is C_{x,y,z}: Y² = w(w-1)(x-w)(y-w)(z-w)
 * Its trace t_{x,y,z} = -Σ_w χ(w(w-1)(x-w)(y-w)(z-w))
 * 
 * Candidates for T₆:
 *   T6a = Σ_{triples} t_{x,y,z}                        (untwisted sum)
 *   T6b = Σ_{triples} χ(x)·t_{x,y,z}                   (twisted by one vertex)
 *   T6c = Σ_{triples} χ(x·y·z)·t_{x,y,z}               (twisted by product)
 *   T6d = Σ_{triples} χ(x(x-1))·t_{x,y,z}              (twisted by vertex pair)
 *   T6e = Σ_{triples} χ((x-y)(x-z)(y-z))·t_{x,y,z}     (twisted by edge triple)
 * etc.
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
    
    // Frobenius traces for genus-1 (Legendre family)
    const ax = new Array(p).fill(0);
    for (let x = 2; x < p; x++) {
        let sum = 0;
        for (let z = 0; z < p; z++) {
            sum += chi[(z * ((z - 1 + p) % p) * ((z - x + p) % p)) % p];
        }
        ax[x] = -sum;
    }
    
    // T₅
    let M2tw = 0;
    for (let x = 2; x < p; x++) M2tw += chi[x] * ax[x] * ax[x];
    const T5 = M2tw + (p - 3);
    
    // Now compute genus-2 invariants
    // Several candidate T₆ values, all summed over ordered triples (x<y<z)
    let T6a = 0; // Σ t_{x,y,z}
    let T6b = 0; // Σ χ(x)·t_{x,y,z}  (but symmetrized)
    let T6c = 0; // Σ [χ(x)+χ(y)+χ(z)]·t
    let T6d = 0; // Σ χ(x·y·z)·t
    let T6e = 0; // Σ [χ(x(x-1)) + χ(y(y-1)) + χ(z(z-1))]·t
    let T6f = 0; // Σ χ((x-y)(x-z)(y-z))·t  (edge twist)
    let T6g = 0; // Σ t² (second moment)
    let T6h = 0; // Σ χ(x)·χ(y)·χ(z)·t
    let T6i = 0; // Σ χ(x-1)·χ(y-1)·χ(z-1)·t
    
    let tripleCount = 0;
    
    for (let x = 2; x < p; x++) {
        const cx = chi[x], cx1 = chi[(x-1+p) % p];
        for (let y = x + 1; y < p; y++) {
            const cy = chi[y], cy1 = chi[(y-1+p) % p];
            const cxy = chi[((x-y)%p+p)%p];
            for (let z = y + 1; z < p; z++) {
                const cz = chi[z], cz1 = chi[(z-1+p) % p];
                const cxz = chi[((x-z)%p+p)%p];
                const cyz = chi[((y-z)%p+p)%p];
                
                // Genus-2 trace: t = -Σ_w χ(w(w-1)(x-w)(y-w)(z-w))
                let t = 0;
                for (let w = 0; w < p; w++) {
                    t += chi[(w * ((w-1+p)%p) * ((x-w+p)%p) * ((y-w+p)%p) * ((z-w+p)%p)) % p];
                }
                t = -t;
                
                T6a += t;
                T6b += cx * t;
                T6c += (cx + cy + cz) * t;
                T6d += cx * cy * cz * t;
                T6e += (cx * cx1 + cy * cy1 + cz * cz1) * t;
                T6f += cxy * cxz * cyz * t;
                T6g += t * t;
                T6h += cx * cy * cz * t;
                T6i += cx1 * cy1 * cz1 * t;
                
                tripleCount++;
            }
        }
    }
    
    const g = gaussianDecomp(p);
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    
    console.log(`p=${p}: c4g=${16384 * g.u /* placeholder */}, T5=${T5}, u=${g.u}, ${elapsed}s`);
    console.log(`  T6a=${T6a}, T6b=${T6b}, T6c=${T6c}, T6d=${T6d}`);
    console.log(`  T6e=${T6e}, T6f=${T6f}, T6g=${T6g}, T6h=${T6h}, T6i=${T6i}`);
    
    return {
        p, u: g.u, a: g.a, b: g.b, T5, M2tw,
        T6a, T6b, T6c, T6d, T6e, T6f, T6g, T6h, T6i,
        triples: tripleCount
    };
}

// Small primes first (genus-2 computation is O(p⁴))
const primes = [97, 101, 109, 113, 137, 149, 157];
console.log(`Computing genus-2 invariants for ${primes.length} primes`);
console.log();

const results = [];
for (const p of primes) results.push(run(p));

const fs = require('fs');
fs.writeFileSync('genus2_data.json', JSON.stringify({ results }, null, 2));
console.log(`\nSaved to genus2_data.json`);
