/**
 * exp16_w5_candidates.js — Compute candidate W₅ invariants for c₇
 * =================================================================
 * 
 * Candidates:
 * 1. Sym³ 1-param: T_sym3 = Σ_{v∈V} χ(v)·χ(v-1)·a_p(E_{0,1,v})³
 * 2. Triple Rankin-Selberg: T_triple = Σ_{x<y<z ∈ V} prefix·a_p(x)·a_p(y)·a_p(z)
 * 3. Sym³ 2-param: T_sym3_2d = Σ_{x<y ∈ V} prefix·a_p(E_{x,y})³
 * 4. Mixed product: T_mixed = Σ_{x<y ∈ V} prefix·a_p(E_{x,y})·a_p(E_{0,1,x})·a_p(E_{0,1,y})
 * 5. Genus-2 trace (1-param): T_g2 = Σ_{v∈V} χ(v)·χ(v-1)·a₁(C_v)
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

function computeAllInvariants(p) {
    const t0 = Date.now();
    
    // Build Legendre symbol table
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    
    // Helper: safe mod
    const mod = (a) => ((a % p) + p) % p;
    
    // Eligible set V = {2,...,p-1} where chi(x)=1 AND chi(x-1)=1
    const V = [];
    for (let x = 2; x < p; x++) {
        if (chi[x] === 1 && chi[x - 1] === 1) V.push(x);
    }
    
    // u = a² - b² where p = a² + b², a odd
    let u_val = 0, a_val = 0, b_val = 0;
    for (let a = 1; a * a <= p; a += 2) {
        const rem = p - a * a;
        const b = Math.round(Math.sqrt(rem));
        if (b > 0 && b * b === rem && b % 2 === 0) {
            a_val = a; b_val = b;
            u_val = a * a - b * b;
            break;
        }
    }
    
    // Precompute a_p(E_{0,1,v}) for all v in {2,...,p-1}
    // a_p(E_{0,1,v}) = -Σ_{t∈F_p} χ(t(t-1)(t-v))
    const ap_01 = new Float64Array(p); // indexed by v
    for (let v = 2; v < p; v++) {
        let s = 0;
        for (let t = 0; t < p; t++) {
            const arg = mod(t * mod(t - 1) % p * mod(t - v) % p);
            if (arg > 0) s += chi[arg];
        }
        ap_01[v] = -s;
    }
    
    const t1 = Date.now();
    console.log(`  p=${p}: a_p precomputed in ${t1-t0}ms, |V|=${V.length}`);
    
    // === Candidate 1: Sym³ 1-param ===
    // T_sym3 = Σ_{v∈V} χ(v)·χ(v-1)·a_p(E_{0,1,v})³
    // But χ(v)=1 and χ(v-1)=1 for v ∈ V, so prefix = 1
    let T_sym3 = 0;
    for (const v of V) {
        const a = ap_01[v];
        T_sym3 += a * a * a; // prefix is 1 for V
    }
    
    // Also compute the "pure Sym³ trace" part: a_p³ - 2p·a_p
    let T_sym3_pure = 0;
    for (const v of V) {
        const a = ap_01[v];
        T_sym3_pure += (a * a * a - 2 * p * a);
    }
    
    // Also compute over ALL v ∈ {2,...,p-1} with χ(v)·χ(v-1) prefix
    let T_sym3_all = 0;
    let T_sym3_pure_all = 0;
    for (let v = 2; v < p; v++) {
        const pref = chi[v] * chi[mod(v - 1)];
        if (pref === 0) continue;
        const a = ap_01[v];
        T_sym3_all += pref * a * a * a;
        T_sym3_pure_all += pref * (a * a * a - 2 * p * a);
    }
    
    const t2 = Date.now();
    console.log(`  Sym³ 1-param: ${t2-t1}ms`);
    
    // === Candidate 5: Genus-2 trace (1-param) ===
    // C_v: S²=T(T-1)(T-v)(T-v²)
    // a₁ = -Σ_{t∈F_p} χ(t(t-1)(t-v)(t-v²))
    let T_g2 = 0;
    let T_g2_all = 0;
    for (let v = 2; v < p; v++) {
        const v2 = mod(v * v % p);
        // skip if v² = 0 or v² = 1 or v² = v (degenerate curve)
        if (v2 === 0 || v2 === 1 || v2 === v) continue;
        
        let a1 = 0;
        for (let t = 0; t < p; t++) {
            const arg = mod(((t * mod(t - 1) % p) * mod(t - v) % p) * mod(t - v2) % p);
            if (arg > 0) a1 += chi[arg];
        }
        a1 = -a1;
        
        const pref = chi[v] * chi[mod(v - 1)];
        if (pref === 0) continue;
        T_g2_all += pref * a1;
        
        if (chi[v] === 1 && chi[mod(v - 1)] === 1) {
            T_g2 += a1;
        }
    }
    
    const t3 = Date.now();
    console.log(`  Genus-2: ${t3-t2}ms`);
    
    // === Candidate 3: Sym³ 2-param ===
    // T_sym3_2d = Σ_{x<y ∈ V} prefix·a_p(E_{x,y})³
    // prefix = χ(x)χ(x-1)χ(y)χ(y-1)χ(x-y) = χ(x-y) for x,y ∈ V
    // a_p(E_{x,y}) = -Σ_{t∈F_p} χ(t(t-x)(t-y))
    let T_sym3_2d = 0;
    let T_mixed = 0;
    
    for (let i = 0; i < V.length; i++) {
        const x = V[i];
        for (let j = i + 1; j < V.length; j++) {
            const y = V[j];
            const cxy = chi[mod(x - y)];
            if (cxy === 0) continue;
            
            // Compute a_p(E_{x,y}) = -Σ_t χ(t(t-x)(t-y))
            let ap_xy = 0;
            for (let t = 0; t < p; t++) {
                const arg = mod(t * mod(t - x) % p * mod(t - y) % p);
                if (arg > 0) ap_xy += chi[arg];
            }
            ap_xy = -ap_xy;
            
            // Candidate 3: Sym³ 2-param
            T_sym3_2d += cxy * ap_xy * ap_xy * ap_xy;
            
            // Candidate 4: Mixed product
            T_mixed += cxy * ap_xy * ap_01[x] * ap_01[y];
        }
        
        if (i % 5 === 0 && i > 0) {
            const elapsed = Date.now() - t3;
            const pct = ((i / V.length) * 100).toFixed(1);
            process.stdout.write(`\r  Sym³ 2-param + Mixed: ${pct}% (${elapsed}ms)`);
        }
    }
    
    const t4 = Date.now();
    console.log(`\r  Sym³ 2-param + Mixed: ${t4-t3}ms                      `);
    
    // === Candidate 2: Triple Rankin-Selberg ===
    // T_triple = Σ_{x<y<z ∈ V} χ(x)χ(y)χ(z)χ(x-y)χ(x-z)χ(y-z) · a_p(x)·a_p(y)·a_p(z)
    // For x,y,z ∈ V: χ(x)=1, χ(y)=1, χ(z)=1, but also need χ(x-1)=χ(y-1)=χ(z-1)=1
    // The prefix simplifies: χ(x)χ(y)χ(z) = 1, so prefix = χ(x-y)χ(x-z)χ(y-z)
    // O(|V|³) — this can be large!
    let T_triple = 0;
    
    for (let i = 0; i < V.length; i++) {
        const x = V[i];
        const ax = ap_01[x];
        for (let j = i + 1; j < V.length; j++) {
            const y = V[j];
            const cxy = chi[mod(x - y)];
            if (cxy === 0) continue;
            const ay = ap_01[y];
            const prod_xy = cxy * ax * ay;
            
            for (let k = j + 1; k < V.length; k++) {
                const z = V[k];
                const cxz = chi[mod(x - z)];
                if (cxz === 0) continue;
                const cyz = chi[mod(y - z)];
                if (cyz === 0) continue;
                
                T_triple += prod_xy * cxz * cyz * ap_01[z];
            }
        }
        
        if (i % 3 === 0) {
            const elapsed = Date.now() - t4;
            const pct = ((i / V.length) * 100).toFixed(1);
            process.stdout.write(`\r  Triple Rankin-Selberg: ${pct}% (${elapsed}ms)`);
        }
    }
    
    const t5 = Date.now();
    console.log(`\r  Triple Rankin-Selberg: ${t5-t4}ms                      `);
    
    // === Also compute c5 (5-cliques with {0,1}) ===
    let c5 = 0;
    for (let i = 0; i < V.length; i++) {
        const x = V[i];
        for (let j = i + 1; j < V.length; j++) {
            const y = V[j];
            if (chi[mod(x - y)] !== 1) continue;
            for (let k = j + 1; k < V.length; k++) {
                const z = V[k];
                if (chi[mod(x - z)] !== 1 || chi[mod(y - z)] !== 1) continue;
                c5++;
            }
        }
    }
    
    // === Compute 4 "curve invariants" invA, invB, invC, invD ===
    // invA = Σ_{v∈V} a_p(E_{0,1,v})
    // invB = Σ_{v∈V} a_p(E_{0,1,v})²
    // invC = Σ_{x<y ∈ V} χ(x-y)·a_p(x)·a_p(y) (Rankin-Selberg like)
    // invD = Σ_{v∈V} a_p(E_{0,1,v}) (same as invA but let's also do the full version)
    
    let invA = 0, invB = 0, invC = 0, invD = 0;
    for (const v of V) {
        invA += ap_01[v];
        invB += ap_01[v] * ap_01[v];
    }
    for (let i = 0; i < V.length; i++) {
        const x = V[i];
        for (let j = i + 1; j < V.length; j++) {
            const y = V[j];
            const cxy = chi[mod(x - y)];
            invC += cxy * ap_01[x] * ap_01[y];
        }
    }
    // invD: sum of a_p over ALL v (not just V) with chi(v)*chi(v-1) weight
    for (let v = 2; v < p; v++) {
        const pref = chi[v] * chi[mod(v - 1)];
        invD += pref * ap_01[v];
    }
    
    const t6 = Date.now();
    console.log(`  Total: ${t6-t0}ms`);
    
    return {
        p, u: u_val, a: a_val, b: b_val,
        eligible: V.length,
        c5,
        // Curve invariants
        invA, invB, invC, invD,
        // 5 W₅ candidates
        T_sym3,         // 1. Sym³ 1-param (over V)
        T_sym3_all,     // 1b. Sym³ 1-param (over all, with prefix)
        T_sym3_pure,    // 1c. Pure Sym³ trace (a³-2pa, over V)
        T_sym3_pure_all,// 1d. Pure Sym³ trace (over all)
        T_triple,       // 2. Triple Rankin-Selberg
        T_sym3_2d,      // 3. Sym³ 2-param
        T_mixed,        // 4. Mixed product
        T_g2,           // 5. Genus-2 trace (over V)
        T_g2_all,       // 5b. Genus-2 trace (over all)
    };
}

// Load c7 data
const c7data = JSON.parse(fs.readFileSync('c7_extended.json', 'utf8'));

// Also load c6 data for c5 / existing invariants cross-check
const c6data = JSON.parse(fs.readFileSync('c6_data_corrected.json', 'utf8'));

// Load c7_full_data for existing T5, T7, etc.
const c7full = JSON.parse(fs.readFileSync('c7_full_data.json', 'utf8'));
const c7fullMap = {};
for (const r of c7full) c7fullMap[r.p] = r;

console.log('=== EXP16: W₅ CANDIDATE INVARIANTS FOR c₇ ===');
console.log(`Primes: ${c7data.length} (p=${c7data[0].p} to ${c7data[c7data.length-1].p})`);
console.log();

// TEST PHASE: compute for first 3 primes
const testPrimes = c7data.slice(0, 3);
console.log('--- TEST PHASE (first 3 primes) ---');
const testResults = [];
for (const {p} of testPrimes) {
    const r = computeAllInvariants(p);
    testResults.push(r);
    console.log(`  => T_sym3=${r.T_sym3}, T_triple=${r.T_triple}, T_sym3_2d=${r.T_sym3_2d}`);
    console.log(`     T_mixed=${r.T_mixed}, T_g2=${r.T_g2}`);
    console.log(`     c5=${r.c5}, invA=${r.invA}, invB=${r.invB}, invC=${r.invC}`);
    console.log();
}

// Verify c5 against c6_data T5 (which is M2_twisted = T5 in that file)
console.log('--- Verification: c5 vs c6 data T5 ---');
for (const r of testResults) {
    const c6r = c6data.find(d => d.p === r.p);
    if (c6r) {
        console.log(`  p=${r.p}: c5=${r.c5}, T5_c6=${c6r.T5}, match=${r.c5 === c6r.T5 || r.c5*6 === c6r.T5}`);
    }
}

// c5 counts 3-cliques in V (eligible vertices) = {x<y<z ∈ V}
// T5 from c6_data is M2_twisted = Σ χ(x)χ(x-1)χ(y)χ(y-1)χ(x-y) (which = c5 or related)

console.log();
console.log('--- FULL COMPUTATION (all 38 primes) ---');
console.log('This may take a while for large primes...');
console.log();

const allResults = [];
for (const {p, c7, u} of c7data) {
    console.log(`Computing p=${p}...`);
    const r = computeAllInvariants(p);
    r.c7 = c7;
    
    // Cross-check u
    if (r.u !== u) {
        console.log(`  WARNING: u mismatch! computed=${r.u}, data=${u}`);
    }
    
    // Get T5, T7 from c7_full if available
    const full = c7fullMap[p];
    if (full) {
        r.T5_full = full.T5;
        r.T7_full = full.T7;
    }
    
    allResults.push(r);
    console.log(`  c7=${c7}, T_sym3=${r.T_sym3}, T_triple=${r.T_triple.toExponential(4)}`);
    console.log();
}

// Save results
fs.writeFileSync('exp16_w5_candidates.json', JSON.stringify(allResults, null, 2));
console.log(`Saved ${allResults.length} results to exp16_w5_candidates.json`);

// === REGRESSION ANALYSIS ===
console.log();
console.log('=== REGRESSION ANALYSIS ===');

// Build design matrix
// Predictors: polynomial basis in p,u, c5, invA/B/C/D, and the 5 candidates
// Start simple: c7 ~ α₀ + α₁p + α₂p² + α₃u + α₄u² + α₅pu + α₆c5 + α₇c5·u + candidates

function regression(y, X, names) {
    // Least squares via normal equations: (X'X)^{-1} X'y
    const n = y.length;
    const k = X[0].length;
    
    // X'X
    const XtX = Array.from({length: k}, () => new Float64Array(k));
    const Xty = new Float64Array(k);
    
    for (let i = 0; i < k; i++) {
        for (let j = 0; j <= i; j++) {
            let s = 0;
            for (let r = 0; r < n; r++) s += X[r][i] * X[r][j];
            XtX[i][j] = s;
            XtX[j][i] = s;
        }
        let s = 0;
        for (let r = 0; r < n; r++) s += X[r][i] * y[r];
        Xty[i] = s;
    }
    
    // Solve via Gaussian elimination with pivoting
    const A = Array.from({length: k}, (_, i) => [...XtX[i], Xty[i]]);
    
    for (let col = 0; col < k; col++) {
        // Find pivot
        let maxVal = 0, maxRow = col;
        for (let row = col; row < k; row++) {
            if (Math.abs(A[row][col]) > maxVal) {
                maxVal = Math.abs(A[row][col]);
                maxRow = row;
            }
        }
        if (maxVal < 1e-12) continue;
        [A[col], A[maxRow]] = [A[maxRow], A[col]];
        
        const pivot = A[col][col];
        for (let j = col; j <= k; j++) A[col][j] /= pivot;
        
        for (let row = 0; row < k; row++) {
            if (row === col) continue;
            const factor = A[row][col];
            for (let j = col; j <= k; j++) A[row][j] -= factor * A[col][j];
        }
    }
    
    const beta = A.map(row => row[k]);
    
    // Compute residuals
    const resid = y.map((yi, r) => {
        let pred = 0;
        for (let j = 0; j < k; j++) pred += X[r][j] * beta[j];
        return yi - pred;
    });
    
    const maxResid = Math.max(...resid.map(Math.abs));
    const ssRes = resid.reduce((s, r) => s + r * r, 0);
    const ssTot = y.reduce((s, yi) => s + (yi - y.reduce((a,b) => a+b)/n) ** 2, 0);
    const R2 = 1 - ssRes / ssTot;
    
    return { beta, resid, maxResid, R2, names };
}

function printRegression(label, result) {
    console.log(`\n${label}:`);
    console.log(`  R² = ${result.R2.toFixed(10)}`);
    console.log(`  max|resid| = ${result.maxResid.toFixed(4)}`);
    console.log(`  Coefficients:`);
    for (let i = 0; i < result.names.length; i++) {
        if (Math.abs(result.beta[i]) > 1e-10) {
            console.log(`    ${result.names[i].padEnd(20)} = ${result.beta[i].toExponential(6)}`);
        }
    }
    console.log(`  Residuals (first 10): ${result.resid.slice(0,10).map(r => r.toFixed(2)).join(', ')}`);
}

const y = allResults.map(r => r.c7);
const n = allResults.length;

// Baseline: polynomial in p, u
const baseNames = ['1', 'p', 'p²', 'p³', 'u', 'u²', 'pu', 'p²u'];
const Xbase = allResults.map(r => [
    1, r.p, r.p*r.p, r.p*r.p*r.p,
    r.u, r.u*r.u, r.p*r.u, r.p*r.p*r.u
]);
const baseFit = regression(y, Xbase, baseNames);
printRegression('BASELINE: poly(p,u)', baseFit);

// Add c5 terms
const c5Names = [...baseNames, 'c5', 'c5·p', 'c5·u'];
const Xc5 = allResults.map((r, i) => [
    ...Xbase[i],
    r.c5, r.c5*r.p, r.c5*r.u
]);
const c5Fit = regression(y, Xc5, c5Names);
printRegression('+ c5 terms', c5Fit);

// Add curve invariants
const invNames = [...c5Names, 'invA', 'invB', 'invC', 'invD', 'invA·p', 'invC·p'];
const Xinv = allResults.map((r, i) => [
    ...Xc5[i],
    r.invA, r.invB, r.invC, r.invD,
    r.invA*r.p, r.invC*r.p
]);
const invFit = regression(y, Xinv, invNames);
printRegression('+ curve invariants', invFit);

// Now add each candidate one at a time
const candidates = [
    { name: 'T_sym3', key: 'T_sym3' },
    { name: 'T_sym3_all', key: 'T_sym3_all' },
    { name: 'T_sym3_pure', key: 'T_sym3_pure' },
    { name: 'T_sym3_pure_all', key: 'T_sym3_pure_all' },
    { name: 'T_triple', key: 'T_triple' },
    { name: 'T_sym3_2d', key: 'T_sym3_2d' },
    { name: 'T_mixed', key: 'T_mixed' },
    { name: 'T_g2', key: 'T_g2' },
    { name: 'T_g2_all', key: 'T_g2_all' },
];

for (const cand of candidates) {
    const candNames = [...invNames, cand.name];
    const Xcand = allResults.map((r, i) => [
        ...Xinv[i],
        r[cand.key]
    ]);
    const candFit = regression(y, Xcand, candNames);
    printRegression(`+ ${cand.name}`, candFit);
}

// Try all candidates together
console.log('\n\n=== ALL CANDIDATES TOGETHER ===');
const allCandNames = [...invNames, ...candidates.map(c => c.name)];
const Xall = allResults.map((r, i) => [
    ...Xinv[i],
    ...candidates.map(c => r[c.key])
]);
const allFit = regression(y, Xall, allCandNames);
printRegression('ALL candidates', allFit);

// Try best subset: add candidates that reduce residual the most
console.log('\n\n=== FORWARD SELECTION ===');
let currentNames = [...invNames];
let currentX = Xinv.map(row => [...row]);
let bestResid = invFit.maxResid;
const used = new Set();

for (let step = 0; step < candidates.length; step++) {
    let bestCand = null, bestFit2 = null, bestNewResid = Infinity;
    
    for (const cand of candidates) {
        if (used.has(cand.key)) continue;
        const tryNames = [...currentNames, cand.name];
        const tryX = allResults.map((r, i) => [
            ...currentX[i],
            r[cand.key]
        ]);
        const tryFit = regression(y, tryX, tryNames);
        if (tryFit.maxResid < bestNewResid) {
            bestNewResid = tryFit.maxResid;
            bestCand = cand;
            bestFit2 = tryFit;
        }
    }
    
    if (!bestCand || bestNewResid >= bestResid - 0.01) break;
    
    console.log(`Step ${step+1}: Add ${bestCand.name}, max|resid| = ${bestNewResid.toFixed(4)} (was ${bestResid.toFixed(4)})`);
    used.add(bestCand.key);
    currentNames.push(bestCand.name);
    currentX = allResults.map((r, i) => [
        ...currentX[i],
        r[bestCand.key]
    ]);
    bestResid = bestNewResid;
    
    if (bestResid < 1) {
        console.log('>>> RESIDUAL BELOW 1! Exact formula found! <<<');
        printRegression('EXACT FIT', bestFit2);
        break;
    }
}

// Also try with scaled candidates (divide by p^k to normalize)
console.log('\n\n=== SCALED CANDIDATES (normalized by p) ===');
const scaledCands = [
    { name: 'T_sym3/p', fn: r => r.T_sym3 / r.p },
    { name: 'T_sym3/p²', fn: r => r.T_sym3 / (r.p * r.p) },
    { name: 'T_triple/p', fn: r => r.T_triple / r.p },
    { name: 'T_triple/p²', fn: r => r.T_triple / (r.p * r.p) },
    { name: 'T_triple/p³', fn: r => r.T_triple / (r.p * r.p * r.p) },
    { name: 'T_sym3_2d/p', fn: r => r.T_sym3_2d / r.p },
    { name: 'T_sym3_2d/p²', fn: r => r.T_sym3_2d / (r.p * r.p) },
    { name: 'T_mixed/p', fn: r => r.T_mixed / r.p },
    { name: 'T_mixed/p²', fn: r => r.T_mixed / (r.p * r.p) },
    { name: 'T_g2/p', fn: r => r.T_g2 / r.p },
    { name: 'T_g2_all/p', fn: r => r.T_g2_all / r.p },
];

for (const sc of scaledCands) {
    const scNames = [...invNames, sc.name];
    const scX = allResults.map((r, i) => [
        ...Xinv[i],
        sc.fn(r)
    ]);
    const scFit = regression(y, scX, scNames);
    if (scFit.maxResid < invFit.maxResid * 0.8) {
        printRegression(`+ ${sc.name}`, scFit);
    }
}

console.log('\n\nDONE.');
