/**
 * exp06c_bigrun.js — WHT 14-factor para mais primos
 * Primos até ~350 para ter pontos suficientes para regressão robusta.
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

function frobeniusTrace(x, p, chi) {
    let sum = 0;
    for (let z = 0; z < p; z++) {
        sum += chi[(z * ((z - 1 + p) % p) * ((z - x + p) % p)) % p];
    }
    return -sum;
}

function run(p) {
    const t0 = Date.now();
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    
    const sigCount = new Float64Array(1 << 14);
    const nn = p - 2;
    
    for (let ix = 0; ix < nn; ix++) {
        const x = ix + 2, f0 = chi[x], f1 = chi[x - 1];
        for (let iy = ix + 1; iy < nn; iy++) {
            const y = iy + 2, f2 = chi[y], f3 = chi[y - 1];
            const f8 = chi[((x - y) % p + p) % p];
            for (let iz = iy + 1; iz < nn; iz++) {
                const z = iz + 2, f4 = chi[z], f5 = chi[z - 1];
                const f9 = chi[((x - z) % p + p) % p];
                const f11 = chi[((y - z) % p + p) % p];
                for (let iw = iz + 1; iw < nn; iw++) {
                    const w = iw + 2;
                    let sig = 0;
                    if (f0 === -1) sig |= 1;
                    if (f1 === -1) sig |= 2;
                    if (f2 === -1) sig |= 4;
                    if (f3 === -1) sig |= 8;
                    if (f4 === -1) sig |= 16;
                    if (f5 === -1) sig |= 32;
                    if (chi[w] === -1) sig |= 64;
                    if (chi[w - 1] === -1) sig |= 128;
                    if (f8 === -1) sig |= 256;
                    if (f9 === -1) sig |= 512;
                    if (chi[((x - w) % p + p) % p] === -1) sig |= 1024;
                    if (f11 === -1) sig |= 2048;
                    if (chi[((y - w) % p + p) % p] === -1) sig |= 4096;
                    if (chi[((z - w) % p + p) % p] === -1) sig |= 8192;
                    sigCount[sig]++;
                }
            }
        }
    }
    
    // Fast WHT
    const T = new Float64Array(sigCount);
    for (let h = 1; h < (1 << 14); h <<= 1) {
        for (let i = 0; i < (1 << 14); i += h << 1) {
            for (let j = i; j < i + h; j++) {
                const a = T[j], b = T[j + h];
                T[j] = a + b; T[j + h] = a - b;
            }
        }
    }
    
    const c4g = T.reduce((a, b) => a + b, 0) / 16384;
    const g = gaussianDecomp(p);
    
    // Compute T5 and Frobenius-related quantities
    let M2tw = 0, M2pure = 0;
    const ax = new Array(p).fill(0);
    for (let x = 2; x < p; x++) {
        ax[x] = frobeniusTrace(x, p, chi);
        M2tw += chi[x] * ax[x] * ax[x];
        M2pure += ax[x] * ax[x];
    }
    const T5 = M2tw + (p - 3);
    
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    process.stdout.write(`  p=${p}: c₄(Γ)=${c4g}, T5=${T5}, u=${g.u}, ${elapsed}s\n`);
    
    // We DON'T save the full T array (too large) — only the sum
    return { p, c4g, u: g.u, a: g.a, b: g.b, T5, M2tw, M2pure };
}

// Primes ≡ 1 (mod 4) up to 353
const primes = [];
for (let n = 5; n <= 353; n++) {
    if (n % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) { if (n % d === 0) { isPrime = false; break; } }
    if (isPrime) primes.push(n);
}

console.log(`Running WHT for ${primes.length} primes: ${primes[0]}..${primes[primes.length-1]}`);
console.log();

const results = [];
for (const p of primes) results.push(run(p));

const fs = require('fs');
fs.writeFileSync('wht_bigrun.json', JSON.stringify({ primes, results }, null, 2));
console.log(`\nSaved ${results.length} primes to wht_bigrun.json`);
