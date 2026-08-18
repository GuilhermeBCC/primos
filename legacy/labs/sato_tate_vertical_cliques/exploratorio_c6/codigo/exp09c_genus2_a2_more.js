/**
 * exp09c_genus2_a2_more.js — Extend a₂ to more primes
 * =====================================================
 * Need at least 10 primes for the 6-parameter fit to be meaningful.
 * Adding p=173, 181, 193 (estimated ~20-40 min each at O(p⁵))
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
    
    let nr = 2;
    while (chi[nr] !== -1) nr++;
    
    const sq = new Int32Array(p);
    const sqnr = new Int32Array(p);
    for (let i = 0; i < p; i++) {
        sq[i] = (i * i) % p;
        sqnr[i] = (i * i * nr) % p;
    }
    
    const ax = new Array(p).fill(0);
    for (let x = 2; x < p; x++) {
        let sum = 0;
        for (let z = 0; z < p; z++)
            sum += chi[(z * ((z - 1 + p) % p) * ((z - x + p) % p)) % p];
        ax[x] = -sum;
    }
    
    let M2tw = 0;
    for (let x = 2; x < p; x++) M2tw += chi[x] * ax[x] * ax[x];
    const T5 = M2tw + (p - 3);
    
    let S_a1 = 0, S_a2 = 0, S_chi_a1 = 0, S_chi_a2 = 0;
    let S_edge_a2 = 0, S_vert_a2 = 0, S_chi3_a2 = 0;
    let S_a1a2 = 0, S_chi_a1a2 = 0;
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
                
                let a1 = 0;
                for (let w = 0; w < p; w++)
                    a1 += chi[(w * ((w-1+p)%p) * ((x-w+p)%p) * ((y-w+p)%p) * ((z-w+p)%p)) % p];
                a1 = -a1;
                
                let sum_fp2 = 0;
                for (let w1 = 0; w1 < p; w1++) {
                    const s = sqnr[w1];
                    for (let w0 = 0; w0 < p; w0++) {
                        const N0 = (sq[w0] - s + p * p) % p;
                        const N1 = (sq[(w0 - 1 + p) % p] - s + p * p) % p;
                        const Nx = (sq[(x - w0 + p) % p] - s + p * p) % p;
                        const Ny = (sq[(y - w0 + p) % p] - s + p * p) % p;
                        const Nz = (sq[(z - w0 + p) % p] - s + p * p) % p;
                        sum_fp2 += chi[N0] * chi[N1] * chi[Nx] * chi[Ny] * chi[Nz];
                    }
                }
                
                const a2 = (a1 * a1 + sum_fp2) / 2;
                
                S_a1 += a1;
                S_a2 += a2;
                S_chi_a1 += cx * a1;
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
        p, u: g.u, a: g.a, b: g.b, T5, M2tw, S_a1,
        S_a2, S_chi_a2, S_edge_a2, S_vert_a2, S_chi3_a2,
        S_a1a2, S_chi_a1a2, triples: tripleCount
    };
}

// Load existing data and extend
const fs = require('fs');
const existing = JSON.parse(fs.readFileSync('genus2_a2_data.json'));

const newPrimes = [173, 181, 193];
console.log(`Extending a₂ data with ${newPrimes.length} more primes...`);
console.log();

for (const pp of newPrimes) {
    const r = run(pp);
    existing.results.push(r);
}

fs.writeFileSync('genus2_a2_data.json', JSON.stringify(existing, null, 2));
console.log(`\nSaved ${existing.results.length} total primes to genus2_a2_data.json`);
