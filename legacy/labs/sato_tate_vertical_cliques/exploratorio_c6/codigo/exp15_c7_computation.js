/**
 * exp15_c7_computation.js — Compute 7-clique counts in Paley graphs
 * ==================================================================
 * 
 * Strategy: Enumerate 7-cliques {0, 1, x, y, z, w, v} by incremental extension.
 * A vertex set forms a clique iff all pairwise differences are QR.
 * 
 * After fixing vertices 0 and 1:
 * - x must have: χ(x)=1, χ(x-1)=1
 * - y must have: χ(y)=1, χ(y-1)=1, χ(x-y)=1
 * - z must have: χ(z)=1, χ(z-1)=1, χ(x-z)=1, χ(y-z)=1
 * - w must have: above + χ(x-w)=1, χ(y-w)=1, χ(z-w)=1
 * - v must have: above + all differences with x,y,z,w = QR
 * 
 * Pruning makes this much faster than C(p-2, 5).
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

function computeC7(p) {
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    
    const isQR = (a) => {
        const v = ((a % p) + p) % p;
        return v > 0 && chi[v] === 1;
    };
    
    // Vertices eligible to be in a clique with {0, 1}
    // Need: χ(x)=1 AND χ(x-1)=1
    const eligible = [];
    for (let x = 2; x < p; x++) {
        if (chi[x] === 1 && chi[x - 1] === 1) {
            eligible.push(x);
        }
    }
    
    let c7 = 0;
    const t0 = Date.now();
    
    // Enumerate 5-cliques from eligible vertices that are mutually adjacent
    for (let ix = 0; ix < eligible.length; ix++) {
        const x = eligible[ix];
        
        // y > x, adjacent to x
        for (let iy = ix + 1; iy < eligible.length; iy++) {
            const y = eligible[iy];
            if (!isQR(x - y)) continue;
            
            // z > y, adjacent to x and y
            for (let iz = iy + 1; iz < eligible.length; iz++) {
                const z = eligible[iz];
                if (!isQR(x - z) || !isQR(y - z)) continue;
                
                // w > z, adjacent to x, y, z
                for (let iw = iz + 1; iw < eligible.length; iw++) {
                    const w = eligible[iw];
                    if (!isQR(x - w) || !isQR(y - w) || !isQR(z - w)) continue;
                    
                    // v > w, adjacent to x, y, z, w
                    for (let iv = iw + 1; iv < eligible.length; iv++) {
                        const v = eligible[iv];
                        if (!isQR(x - v) || !isQR(y - v) || !isQR(z - v) || !isQR(w - v)) continue;
                        c7++;
                    }
                }
            }
        }
    }
    
    const elapsed = Date.now() - t0;
    
    // Also get u and T5 for reference
    let u_val = 0;
    for (let a = 1; a * a <= p; a++) {
        const rem = p - a * a;
        const b = Math.round(Math.sqrt(rem));
        if (b * b === rem && a % 2 === 1 && b % 2 === 0) {
            u_val = a * a - b * b;
            break;
        }
    }
    
    console.log(`p=${p}: c7=${c7}, eligible=${eligible.length}/${p-2}, u=${u_val}, time=${elapsed}ms`);
    return { p, c7, eligible: eligible.length, u: u_val };
}

// Compute for primes ≡ 1 (mod 4) starting from small
const primes = [];
for (let p = 5; p <= 500; p++) {
    if (p % 4 !== 1) continue;
    // Check primality
    let isPrime = true;
    for (let d = 2; d * d <= p; d++) {
        if (p % d === 0) { isPrime = false; break; }
    }
    if (isPrime) primes.push(p);
}

console.log('COMPUTING c₇(P_p) FOR p ≡ 1 (mod 4)');
console.log('7-cliques in Paley graph = sets {0,1,x,y,z,w,v} all pairwise QR');
console.log('='.repeat(70));
console.log();

const results = [];
for (const p of primes) {
    if (p > 350) break; // Limit computation time
    const r = computeC7(p);
    results.push(r);
}

console.log();
console.log('RESULTS TABLE:');
console.log('p\tc7\teligible');
for (const r of results) {
    console.log(`${r.p}\t${r.c7}\t${r.eligible}`);
}
