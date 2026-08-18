// compute_c7_extended.js — Compute c₇ and all invariants for new primes
// Usage: node compute_c7_extended.js

function modpow(b, e, m) {
    b = ((b%m)+m)%m; let r=1n, bb=BigInt(b), ee=BigInt(e), mm=BigInt(m);
    while(ee>0n){if(ee&1n)r=(r*bb)%mm;bb=(bb*bb)%mm;ee>>=1n;}return Number(r);
}

const fs = require('fs');

// Load existing data
const existingData = JSON.parse(fs.readFileSync('c7_full_analysis.json'));
const existingPrimes = new Set(existingData.map(d => d.p));

// Target primes
const targetPrimes = [];
for (let p = 823; p < 2000; p += 2) {
    if (p % 4 !== 1) continue;
    let isPrime = true;
    for (let d = 3; d*d <= p; d += 2) { if (p % d === 0) { isPrime = false; break; } }
    if (isPrime && !existingPrimes.has(p)) targetPrimes.push(p);
}

console.log(`Computing c₇ + invariants for ${targetPrimes.length} new primes: ${targetPrimes.join(', ')}`);
console.log();

function computeAll(p) {
    const t0 = Date.now();
    
    // 1. Chi table
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++) chi[x] = modpow(x, (p-1)/2, p) === p-1 ? -1 : 1;
    
    // 2. Gaussian decomposition: p = a² + b², u = a² - b²
    let a_gauss = 0, b_gauss = 0;
    for (let a = 1; a*a < p; a++) {
        const rem = p - a*a;
        const b = Math.round(Math.sqrt(rem));
        if (b*b === rem) {
            if (a % 2 === 1) { a_gauss = a; b_gauss = b; }
            else { a_gauss = b; b_gauss = a; }
            break;
        }
    }
    const u = a_gauss*a_gauss - b_gauss*b_gauss;
    
    // 3. a_p(E_{0,1,v}) for all v
    const ap = new Float64Array(p);
    for (let v = 2; v < p; v++) {
        let H = 0;
        for (let t = 0; t < p; t++) {
            const prod = (t * ((t-1+p)%p) % p * ((t-v+p)%p)) % p;
            if (prod > 0) H += chi[prod];
        }
        ap[v] = -H;
    }
    const t_ap = Date.now();
    
    // 4. c₅ = number of 3-tuples (x,y,z) from V={2,...,p-1} forming 5-clique with {0,1}
    let c5 = 0;
    for (let x = 2; x < p; x++) {
        if (chi[x]!==1||chi[x-1]!==1) continue;
        for (let y = x+1; y < p; y++) {
            if (chi[y]!==1||chi[y-1]!==1||chi[((x-y)%p+p)%p]!==1) continue;
            for (let z = y+1; z < p; z++) {
                if (chi[z]!==1||chi[z-1]!==1||chi[((x-z)%p+p)%p]!==1||chi[((y-z)%p+p)%p]!==1) continue;
                c5++;
            }
        }
    }
    const t_c5 = Date.now();
    
    // 5. c₇ = number of 5-tuples from V forming 7-clique with {0,1}
    let c7 = 0;
    for (let x = 2; x < p; x++) {
        if (chi[x]!==1||chi[x-1]!==1) continue;
        for (let y = x+1; y < p; y++) {
            if (chi[y]!==1||chi[y-1]!==1||chi[((x-y)%p+p)%p]!==1) continue;
            for (let z = y+1; z < p; z++) {
                if (chi[z]!==1||chi[z-1]!==1||chi[((x-z)%p+p)%p]!==1||chi[((y-z)%p+p)%p]!==1) continue;
                for (let w = z+1; w < p; w++) {
                    if (chi[w]!==1||chi[w-1]!==1||chi[((x-w)%p+p)%p]!==1||chi[((y-w)%p+p)%p]!==1||chi[((z-w)%p+p)%p]!==1) continue;
                    for (let v = w+1; v < p; v++) {
                        if (chi[v]!==1||chi[v-1]!==1||chi[((x-v)%p+p)%p]!==1||chi[((y-v)%p+p)%p]!==1||chi[((z-v)%p+p)%p]!==1||chi[((w-v)%p+p)%p]!==1) continue;
                        c7++;
                    }
                }
            }
        }
    }
    const t_c7 = Date.now();
    
    // 6. invA, invB, invC (2-parameter Rankin-Selberg sums)
    let invA = 0, invB = 0, invC = 0;
    for (let x = 2; x < p; x++) {
        const cx = chi[x], cx1 = chi[x-1];
        if (cx === 0 || cx1 === 0) continue;
        for (let y = x+1; y < p; y++) {
            const cy = chi[y], cy1 = chi[y-1];
            if (cy === 0 || cy1 === 0) continue;
            const cxy = chi[((x-y)%p+p)%p];
            if (cxy === 0) continue;
            const prefix = cx * cx1 * cy * cy1 * cxy;
            invA += prefix * ap[x] * ap[y];
            invB += prefix * (ap[x] + ap[y]);
            invC += prefix * ap[x] * ap[y] * (ap[x] + ap[y]);
        }
    }
    
    // 7. invH = Σ_v χ(v²-1) × a_p(E_{0,1,v})
    let invH = 0;
    for (let v = 2; v < p; v++) {
        const cv1 = chi[(v-1+p)%p], cvp1 = chi[(v+1)%p];
        if (cv1 !== 0 && cvp1 !== 0) invH += cv1 * cvp1 * ap[v];
    }
    
    // 8. P1_sq = Σ_v χ(v+1) × a_p²
    let P1_sq = 0;
    for (let v = 2; v < p; v++) {
        const cvp1 = chi[(v+1)%p];
        if (cvp1 !== 0) P1_sq += cvp1 * ap[v] * ap[v];
    }
    
    // 9. tw_quad_curve = Σ_v χ(v)χ(v-1) × a_p(E_{0,v,v²})
    let tw_quad_curve = 0;
    for (let v = 2; v < p; v++) {
        const cv = chi[v], cv1 = chi[(v-1+p)%p];
        if (cv === 0 || cv1 === 0) continue;
        const v2 = (v*v) % p;
        if (v2 === 0 || v2 === v) continue;
        let trace = 0;
        for (let t = 0; t < p; t++) {
            const prod = (t * ((t-v+p)%p) % p * ((t-v2+p)%p)) % p;
            if (prod > 0) trace -= chi[prod];
        }
        tw_quad_curve += cv * cv1 * trace;
    }
    
    // 10. T1, T2 (triple Rankin-Selberg products)
    let T1 = 0, T2 = 0;
    for (let x = 2; x < p; x++) {
        const cx = chi[x], cx1 = chi[x-1];
        for (let y = x+1; y < p; y++) {
            const cy = chi[y], cy1 = chi[y-1];
            const cxy = chi[((x-y)%p+p)%p];
            const fxy1 = cx * cy * cxy * ap[x] * ap[y];
            const fxy2 = cx * cx1 * cy * cy1 * cxy * ap[x] * ap[y];
            for (let z = y+1; z < p; z++) {
                const cz = chi[z], cz1 = chi[z-1];
                const cxz = chi[((x-z)%p+p)%p];
                const cyz = chi[((y-z)%p+p)%p];
                T1 += fxy1 * cz * cxz * cyz * ap[z];
                T2 += fxy2 * cz * cz1 * cxz * cyz * ap[z];
            }
        }
    }
    const t_end = Date.now();
    
    return {
        p, u, c5, c7, invA, invB, invC, invH, P1_sq, tw_quad_curve, T1, T2,
        timing: {
            ap: t_ap - t0,
            c5: t_c5 - t_ap,
            c7: t_c7 - t_c5,
            invariants: t_end - t_c7,
            total: t_end - t0
        }
    };
}

// Process primes one by one
const results = [];
for (let i = 0; i < targetPrimes.length; i++) {
    const p = targetPrimes[i];
    console.log(`[${i+1}/${targetPrimes.length}] Computing p=${p}...`);
    const result = computeAll(p);
    results.push(result);
    
    const t = result.timing;
    console.log(`  c7=${result.c7} (mod7=${result.c7%7}), u=${result.u}`);
    console.log(`  Timing: ap=${t.ap}ms, c5=${t.c5}ms, c7=${t.c7}ms, inv=${t.invariants}ms, total=${t.total}ms`);
    
    // Save incrementally
    const allData = [...existingData, ...results];
    allData.sort((a,b) => a.p - b.p);
    fs.writeFileSync('c7_full_analysis.json', JSON.stringify(allData, null, 2));
    console.log(`  Saved (${allData.length} total primes)`);
    console.log();
}

console.log('DONE! Total new primes computed:', results.length);
console.log('Grand total:', existingData.length + results.length, 'primes');
