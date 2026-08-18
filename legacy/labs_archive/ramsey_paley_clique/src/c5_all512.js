#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Complete decomposition — ALL 512 T_S grouped by value
//
// DISCOVERY: H(p) = 2(p-4)(a²-b²) for 6 specific subsets
// Need to find multiplicities of ALL distinct T_S patterns
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeCharSums(p) {
    const chi = new Int8Array(p);
    for (let i = 1; i < p; i++) chi[(i * i) % p] = 1;
    const chiVal = new Int8Array(p);
    for (let x = 1; x < p; x++) chiVal[x] = chi[x] ? 1 : -1;
    
    const count = new Float64Array(512);
    const elems = [];
    for (let x = 2; x < p; x++) elems.push(x);
    
    for (let xi = 0; xi < elems.length; xi++) {
        const x = elems[xi];
        const f1 = chiVal[x] === -1 ? 1 : 0;
        const f2 = chiVal[(x - 1 + p) % p] === -1 ? 1 : 0;
        
        for (let yi = 0; yi < elems.length; yi++) {
            if (yi === xi) continue;
            const y = elems[yi];
            const f3 = chiVal[y] === -1 ? 1 : 0;
            const f4 = chiVal[(y - 1 + p) % p] === -1 ? 1 : 0;
            const f7 = chiVal[(x - y + p) % p] === -1 ? 1 : 0;
            const partial = f1 | (f2 << 1) | (f3 << 2) | (f4 << 3) | (f7 << 6);
            
            for (let zi = 0; zi < elems.length; zi++) {
                if (zi === xi || zi === yi) continue;
                const z = elems[zi];
                const f5 = chiVal[z] === -1 ? 1 : 0;
                const f6 = chiVal[(z - 1 + p) % p] === -1 ? 1 : 0;
                const f8 = chiVal[(x - z + p) % p] === -1 ? 1 : 0;
                const f9 = chiVal[(y - z + p) % p] === -1 ? 1 : 0;
                const sig = partial | (f5 << 4) | (f6 << 5) | (f8 << 7) | (f9 << 8);
                count[sig]++;
            }
        }
    }
    
    function popcount(x) { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; }
    
    const T = new Float64Array(512);
    for (let S = 0; S < 512; S++) {
        let sum = 0;
        for (let sig = 0; sig < 512; sig++) {
            if (count[sig] === 0) continue;
            sum += (popcount(S & sig) & 1) ? -count[sig] : count[sig];
        }
        T[S] = sum;
    }
    return T;
}

// Compute for several primes
const primes = [29, 41, 53, 61, 73, 89, 97, 101, 109, 113];
const results = {};

for (const p of primes) {
    const [a, b] = gaussCanonical(p);
    const T = computeCharSums(p);
    results[p] = { a, b, u: a*a - b*b, T: Array.from(T) };
}

// Group all 512 subsets by their VALUE PATTERN across primes
// Two subsets have the same pattern if T_S is identical for all tested primes
const patterns = {};
for (let S = 0; S < 512; S++) {
    const key = primes.map(p => results[p].T[S]).join(',');
    if (!patterns[key]) patterns[key] = { subsets: [], vals: primes.map(p => results[p].T[S]) };
    patterns[key].subsets.push(S);
}

const patternList = Object.values(patterns).sort((a, b) => b.subsets.length - a.subsets.length);

console.log(`  ═══ ${Object.keys(patterns).length} distinct value patterns among 512 subsets ═══\n`);

function describeMask(S) {
    const names = ['χ(x)','χ(x-1)','χ(y)','χ(y-1)','χ(z)','χ(z-1)','χ(x-y)','χ(x-z)','χ(y-z)'];
    const active = [];
    for (let i = 0; i < 9; i++) if (S & (1 << i)) active.push(names[i]);
    return active.join('·') || '1';
}

for (let i = 0; i < patternList.length; i++) {
    const pat = patternList[i];
    const mult = pat.subsets.length;
    const example = describeMask(pat.subsets[0]);
    
    // Try to identify the polynomial
    const v = pat.vals;
    
    // Check if it's f(p) only
    let formula = '???';
    
    // Test: T = c × (p-2)(p-3)(p-4)?
    const r0 = v.map((val, j) => val / ((primes[j]-2)*(primes[j]-3)*(primes[j]-4)));
    if (r0.every(r => Math.abs(r - r0[0]) < 1e-6)) {
        formula = `${r0[0].toFixed(0)} × (p-2)(p-3)(p-4)`;
    }
    
    // Test: T = c × (p-3)(p-4)?
    const r1 = v.map((val, j) => val / ((primes[j]-3)*(primes[j]-4)));
    if (r1.every(r => Math.abs(r - r1[0]) < 1e-6)) {
        formula = `${r1[0]} × (p-3)(p-4)`;
    }
    
    // Test: T = c × (p-4)?
    const r2 = v.map((val, j) => val / (primes[j]-4));
    if (r2.every(r => Math.abs(r - r2[0]) < 1e-6)) {
        formula = `${r2[0]} × (p-4)`;
    }
    
    // Test: T = c?
    if (v.every(val => Math.abs(val - v[0]) < 1e-6)) {
        formula = `${v[0]}`;
    }
    
    // Test: T = 0?
    if (v.every(val => val === 0)) {
        formula = '0';
    }
    
    // Test: T = 2(p-4)u?
    const rH = v.map((val, j) => val / (2 * (primes[j]-4) * results[primes[j]].u));
    if (rH.every(r => Math.abs(r - 1) < 1e-6)) {
        formula = '2(p-4)(a²-b²)';
    }
    
    // Test: T = c(p-4)u?
    if (formula === '???') {
        const rHc = v.map((val, j) => val / ((primes[j]-4) * results[primes[j]].u));
        if (rHc.every(r => Math.abs(r - rHc[0]) < 1e-6)) {
            formula = `${rHc[0].toFixed(1)}(p-4)(a²-b²)`;
        }
    }
    
    // Test: T polynomial in p (degree 2)
    if (formula === '???' && v.length >= 3) {
        // Fit T = ap² + bp + c using first 3 points
        const p0 = primes[0], p1 = primes[1], p2 = primes[2];
        const d01 = (v[1]-v[0])/(p1-p0);
        const d12 = (v[2]-v[1])/(p2-p1);
        const aa = (d12-d01)/(p2-p0);
        const bb = d01 - aa*(p0+p1);
        const cc = v[0] - aa*p0*p0 - bb*p0;
        
        const test = primes.map(p => aa*p*p + bb*p + cc);
        if (test.every((t, j) => Math.abs(t - v[j]) < 0.5)) {
            formula = `${aa}p² + ${bb}p + ${cc} [poly in p]`;
        }
    }
    
    // Test: T = polynomial in p and u (degree 2)
    if (formula === '???') {
        // Check if T/(p-4) is polynomial in u
        const Tred = v.map((val, j) => val / (primes[j]-4));
        const us = primes.map(p => results[p].u);
        // T/(p-4) vs u: linear?
        if (Tred.length >= 2) {
            const slope = (Tred[1] - Tred[0]) / (us[1] - us[0]);
            const intercept = Tred[0] - slope * us[0];
            const test = primes.map((p, j) => slope * us[j] + intercept);
            if (test.every((t, j) => Math.abs(t * (primes[j]-4) - v[j]) < 0.5)) {
                formula = `(p-4)(${slope.toFixed(2)}u + ${intercept.toFixed(2)})`;
            }
        }
    }
    
    console.log(`  Pattern #${i}: mult=${mult}, formula=${formula}`);
    console.log(`    Example: S=${pat.subsets[0]} = ${example}`);
    console.log(`    Vals: [${v.map(x => String(Math.round(x)).padStart(8)).join(', ')}]`);
    if (mult <= 10) {
        console.log(`    All S: [${pat.subsets.join(', ')}]`);
    }
    console.log();
}

// VERIFICATION: compute c₃ from decomposition
console.log(`  ═══ Verification ═══\n`);
for (const p of primes) {
    const [a, b] = gaussCanonical(p);
    const u = a*a - b*b;
    const totalT = results[p].T.reduce((s, v) => s + v, 0);
    const c3 = totalT / 3072;
    console.log(`  P_${p}: Σ_T = ${totalT}, c₃ = ${c3}, expected c₃ = ${totalT/3072}`);
}
