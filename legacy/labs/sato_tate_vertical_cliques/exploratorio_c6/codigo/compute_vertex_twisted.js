/**
 * compute_vertex_twisted.js
 * 
 * Computes:
 * T6_twisted = sum_{x<y<z} chi(x(x-1)y(y-1)z(z-1)) * chi((x-y)(x-z)(y-z)) * t(x,y,z)
 * where t(x,y,z) = -sum_w chi(w(w-1)(x-w)(y-w)(z-w))
 * 
 * And compares it with T_16383 from full_TS_data.json
 */

const fs = require('fs');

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

function computeTwisted(p) {
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    
    let T6_twisted = 0;
    
    for (let x = 2; x < p; x++) {
        const vx = chi[x] * chi[(x-1+p)%p];
        for (let y = x + 1; y < p; y++) {
            const vy = chi[y] * chi[(y-1+p)%p];
            const cxy = chi[((x-y)%p+p)%p];
            for (let z = y + 1; z < p; z++) {
                const vz = chi[z] * chi[(z-1+p)%p];
                const cxz = chi[((x-z)%p+p)%p];
                const cyz = chi[((y-z)%p+p)%p];
                
                const vertex_factor = vx * vy * vz;
                const edge_factor = cxy * cxz * cyz;
                
                // genus-2 trace
                let t = 0;
                for (let w = 0; w < p; w++) {
                    t += chi[(w * ((w-1+p)%p) * ((x-w+p)%p) * ((y-w+p)%p) * ((z-w+p)%p)) % p];
                }
                t = -t;
                
                T6_twisted += vertex_factor * edge_factor * t;
            }
        }
    }
    return T6_twisted;
}

// Load T_16383 values
const tsData = JSON.parse(fs.readFileSync('full_TS_data.json', 'utf8'));
const tsMap = {};
for (const r of tsData.results) {
    tsMap[r.p] = r.T[16383];
}

const primes = [97, 101, 109, 113, 137, 149, 157, 173, 181, 193];

console.log("p   | T_16383   | T6_twisted | Ratio    | Diff");
console.log("-".repeat(50));

for (const p of primes) {
    const t0 = Date.now();
    const t6 = computeTwisted(p);
    const t16 = tsMap[p];
    const ratio = t16 !== 0 ? t6 / t16 : 0;
    const diff = t6 - 4 * t16; // expectation is t6 = -4 * t16 or similar
    const elapsed = ((Date.now() - t0)/1000).toFixed(1);
    console.log(
        p.toString().padStart(3) + " | " +
        t16.toString().padStart(9) + " | " +
        t6.toString().padStart(10) + " | " +
        ratio.toFixed(4).padStart(8) + " | " +
        diff.toString().padStart(8) + " (" + elapsed + "s)"
    );
}
