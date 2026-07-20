/**
 * exp17_orbital_sums.js — Top 5 orbital character sums from WHT5 audit
 * =====================================================================
 *
 * Computes the specific character sums corresponding to the top residual
 * orbits from the WHT5 orbital audit (c7_orbit_residual_audit_report.md).
 *
 * Orbit 1 (Rankin-3, 3 edges):
 *   O1 = Σ_{v0,v1,v2 ∈ V} χ(v0)χ(v0-1)·χ(v1-1)·χ(v2)·χ(v0-v1)·χ(v0-v2)·χ(v1-v2)
 *
 * Orbit 5 (GL2, 1 edge):
 *   O5 = Σ_{v0,v1 ∈ V, v0≠v1} χ(v0)χ(v0-1)·χ(v1)χ(v1-1)·χ(v0-v1)
 *
 * Orbit 6 (Rankin-3, pure):
 *   O6 = Σ_{v0,v1,v2 ∈ V} χ(v0)·χ(v1)·χ(v2)·χ(v0-v1)·χ(v0-v2)·χ(v1-v2)
 *
 * Orbit 12 (K4 edge-complete, 6 edges):
 *   O12 = Σ_{v0,v1,v2,v3 ∈ V, distinct} χ(v0-v1)·χ(v0-v2)·χ(v0-v3)·χ(v1-v2)·χ(v1-v3)·χ(v2-v3)
 *   = 24 × (number of 4-cliques in induced Paley subgraph on V)
 *
 * Orbit 15 (GSp4, 4 edges):
 *   O15 = Σ_{v0,v1,v2,v3 ∈ V, distinct} χ(v0)·χ(v1)·χ(v2)·χ(v3)·χ(v0-v2)·χ(v0-v3)·χ(v1-v2)·χ(v1-v3)
 *
 * V = {2, ..., p-1}
 */

const fs = require('fs');

// ===================== UTILITIES =====================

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

function buildChi(p) {
    const chi = new Int8Array(p);
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    return chi;
}

// ===================== ORBIT COMPUTATIONS =====================

/**
 * O1: Rankin-3 with 3 edges, mixed vertex weights
 * Σ_{v0,v1,v2 ∈ V, distinct} χ(v0)χ(v0-1)·χ(v1-1)·χ(v2)·χ(v0-v1)·χ(v0-v2)·χ(v1-v2)
 * Complexity: O(|V|³) ≈ O(p³)
 */
function computeO1(p, chi, V) {
    const md = (a) => ((a % p) + p) % p;
    let sum = 0;
    const n = V.length;
    
    // Precompute vertex weights for each v ∈ V
    // w_A(v) = χ(v)·χ(v-1) -- for v0
    // w_B(v) = χ(v-1)       -- for v1
    // w_C(v) = χ(v)          -- for v2
    const wA = new Int8Array(p);
    const wB = new Int8Array(p);
    const wC = new Int8Array(p);
    for (const v of V) {
        wA[v] = chi[v] * chi[md(v - 1)];
        wB[v] = chi[md(v - 1)];
        wC[v] = chi[v];
    }
    
    for (let i = 0; i < n; i++) {
        const v0 = V[i];
        const prefA = wA[v0];
        if (prefA === 0) continue;
        
        for (let j = 0; j < n; j++) {
            if (j === i) continue;
            const v1 = V[j];
            const prefB = wB[v1];
            if (prefB === 0) continue;
            const c01 = chi[md(v0 - v1)];
            if (c01 === 0) continue;
            
            const prod01 = prefA * prefB * c01;
            
            for (let k = 0; k < n; k++) {
                if (k === i || k === j) continue;
                const v2 = V[k];
                const prefC = wC[v2];
                if (prefC === 0) continue;
                const c02 = chi[md(v0 - v2)];
                if (c02 === 0) continue;
                const c12 = chi[md(v1 - v2)];
                if (c12 === 0) continue;
                
                sum += prod01 * prefC * c02 * c12;
            }
        }
        
        if (i % 20 === 0 && i > 0) {
            process.stdout.write(`\r  O1: ${((i/n)*100).toFixed(0)}%`);
        }
    }
    return sum;
}

/**
 * O5: GL2, 1 edge
 * Σ_{v0,v1 ∈ V, v0≠v1} χ(v0)χ(v0-1)·χ(v1)χ(v1-1)·χ(v0-v1)
 * Complexity: O(|V|²) ≈ O(p²)
 */
function computeO5(p, chi, V) {
    const md = (a) => ((a % p) + p) % p;
    let sum = 0;
    const n = V.length;
    
    for (let i = 0; i < n; i++) {
        const v0 = V[i];
        const w0 = chi[v0] * chi[md(v0 - 1)];
        if (w0 === 0) continue;
        
        for (let j = 0; j < n; j++) {
            if (j === i) continue;
            const v1 = V[j];
            const w1 = chi[v1] * chi[md(v1 - 1)];
            if (w1 === 0) continue;
            const c01 = chi[md(v0 - v1)];
            if (c01 === 0) continue;
            
            sum += w0 * w1 * c01;
        }
    }
    return sum;
}

/**
 * O6: Rankin-3, pure vertex weights
 * Σ_{v0,v1,v2 ∈ V, distinct} χ(v0)·χ(v1)·χ(v2)·χ(v0-v1)·χ(v0-v2)·χ(v1-v2)
 * Complexity: O(|V|³) ≈ O(p³)
 */
function computeO6(p, chi, V) {
    const md = (a) => ((a % p) + p) % p;
    let sum = 0;
    const n = V.length;
    
    for (let i = 0; i < n; i++) {
        const v0 = V[i];
        const w0 = chi[v0];
        if (w0 === 0) continue;
        
        for (let j = 0; j < n; j++) {
            if (j === i) continue;
            const v1 = V[j];
            const w1 = chi[v1];
            if (w1 === 0) continue;
            const c01 = chi[md(v0 - v1)];
            if (c01 === 0) continue;
            
            const prod01 = w0 * w1 * c01;
            
            for (let k = 0; k < n; k++) {
                if (k === i || k === j) continue;
                const v2 = V[k];
                const w2 = chi[v2];
                if (w2 === 0) continue;
                const c02 = chi[md(v0 - v2)];
                if (c02 === 0) continue;
                const c12 = chi[md(v1 - v2)];
                if (c12 === 0) continue;
                
                sum += prod01 * w2 * c02 * c12;
            }
        }
        
        if (i % 20 === 0 && i > 0) {
            process.stdout.write(`\r  O6: ${((i/n)*100).toFixed(0)}%`);
        }
    }
    return sum;
}

/**
 * O12: K4 edge-complete (pure 4-clique count in Paley on V)
 * Σ_{v0,v1,v2,v3 ∈ V, distinct} Π_{i<j} χ(vi-vj)
 * = 24 × #{4-cliques in induced subgraph on V}
 * Complexity: O(|V|⁴) ≈ O(p⁴)
 * 
 * Optimization: iterate over ordered 4-tuples (i<j<k<l), accumulate product,
 * then multiply by 24 at the end for the full symmetrized sum.
 */
function computeO12(p, chi, V) {
    const md = (a) => ((a % p) + p) % p;
    let cliques = 0;
    const n = V.length;
    
    for (let i = 0; i < n; i++) {
        const v0 = V[i];
        for (let j = i + 1; j < n; j++) {
            const v1 = V[j];
            const c01 = chi[md(v0 - v1)];
            if (c01 === 0) continue;
            
            for (let k = j + 1; k < n; k++) {
                const v2 = V[k];
                const c02 = chi[md(v0 - v2)];
                if (c02 === 0) continue;
                const c12 = chi[md(v1 - v2)];
                if (c12 === 0) continue;
                
                const prod3 = c01 * c02 * c12;
                
                for (let l = k + 1; l < n; l++) {
                    const v3 = V[l];
                    const c03 = chi[md(v0 - v3)];
                    if (c03 === 0) continue;
                    const c13 = chi[md(v1 - v3)];
                    if (c13 === 0) continue;
                    const c23 = chi[md(v2 - v3)];
                    if (c23 === 0) continue;
                    
                    cliques += prod3 * c03 * c13 * c23;
                }
            }
        }
        
        if (i % 5 === 0 && i > 0) {
            process.stdout.write(`\r  O12: ${((i/n)*100).toFixed(0)}%`);
        }
    }
    
    // Each ordered 4-tuple is counted once; the full sum over DISTINCT
    // ordered tuples = 4! × sum over unordered tuples.
    // But since each χ product ∈ {+1, -1}, the product is symmetric under
    // permutation. So the unordered sum * 24 = ordered sum.
    return cliques * 24;
}

/**
 * O15: GSp4, 4 edges
 * Σ_{v0,v1,v2,v3 ∈ V, distinct} χ(v0)·χ(v1)·χ(v2)·χ(v3)·χ(v0-v2)·χ(v0-v3)·χ(v1-v2)·χ(v1-v3)
 * Complexity: O(|V|⁴) ≈ O(p⁴)
 *
 * Note the edge structure: edges are (v0,v2),(v0,v3),(v1,v2),(v1,v3) — a complete bipartite K_{2,2}.
 * This means we can factor: pairs {v0,v1} and {v2,v3} form the two sides.
 * 
 * Optimization: precompute for each pair (a,b) the weight χ(a)·χ(b),
 * then for each (v2,v3) pair, compute contribution from all (v0,v1) pairs.
 * Actually, we can define for each pair (a,b):
 *   W(a,b) = χ(a)·χ(b)  (vertex weights)
 *   E(a,b,c,d) = χ(a-c)·χ(a-d)·χ(b-c)·χ(b-d)  (edge weights for K_{2,2})
 * 
 * Better: iterate v2,v3 (the "right" side), for each right pair accumulate 
 * the contribution from all valid left pairs (v0,v1).
 */
function computeO15(p, chi, V) {
    const md = (a) => ((a % p) + p) % p;
    let sum = 0;
    const n = V.length;
    
    // Straightforward O(n⁴) with early termination
    for (let i = 0; i < n; i++) {
        const v0 = V[i];
        const w0 = chi[v0];
        if (w0 === 0) continue;
        
        for (let j = 0; j < n; j++) {
            if (j === i) continue;
            const v1 = V[j];
            const w1 = chi[v1];
            if (w1 === 0) continue;
            
            const w01 = w0 * w1;
            
            for (let k = 0; k < n; k++) {
                if (k === i || k === j) continue;
                const v2 = V[k];
                const w2 = chi[v2];
                if (w2 === 0) continue;
                const c02 = chi[md(v0 - v2)];
                if (c02 === 0) continue;
                const c12 = chi[md(v1 - v2)];
                if (c12 === 0) continue;
                
                const prod012 = w01 * w2 * c02 * c12;
                
                for (let l = 0; l < n; l++) {
                    if (l === i || l === j || l === k) continue;
                    const v3 = V[l];
                    const w3 = chi[v3];
                    if (w3 === 0) continue;
                    const c03 = chi[md(v0 - v3)];
                    if (c03 === 0) continue;
                    const c13 = chi[md(v1 - v3)];
                    if (c13 === 0) continue;
                    
                    sum += prod012 * w3 * c03 * c13;
                }
            }
        }
        
        if (i % 3 === 0 && i > 0) {
            process.stdout.write(`\r  O15: ${((i/n)*100).toFixed(0)}%`);
        }
    }
    return sum;
}

// ===================== MAIN COMPUTATION =====================

function computeForPrime(p, doO4 = true) {
    const t0 = Date.now();
    const chi = buildChi(p);
    const md = (a) => ((a % p) + p) % p;
    
    // V = {2, ..., p-1}
    const V = [];
    for (let x = 2; x < p; x++) V.push(x);
    
    // Compute u
    let u_val = 0;
    for (let a = 1; a * a <= p; a += 2) {
        const rem = p - a * a;
        const b = Math.round(Math.sqrt(rem));
        if (b > 0 && b * b === rem && b % 2 === 0) {
            u_val = a * a - b * b;
            break;
        }
    }
    
    const t1 = Date.now();
    console.log(`  p=${p}, |V|=${V.length}, setup ${t1-t0}ms`);
    
    // O5 is O(p²), compute first (fastest)
    const O5 = computeO5(p, chi, V);
    const t2 = Date.now();
    console.log(`  O5 = ${O5} (${t2-t1}ms)`);
    
    // O1: O(p³)
    const O1 = computeO1(p, chi, V);
    const t3 = Date.now();
    console.log(`\r  O1 = ${O1} (${t3-t2}ms)       `);
    
    // O6: O(p³)
    const O6 = computeO6(p, chi, V);
    const t4 = Date.now();
    console.log(`\r  O6 = ${O6} (${t4-t3}ms)       `);
    
    let O12 = null, O15 = null;
    if (doO4) {
        // O12: O(p⁴) — 4-clique count
        O12 = computeO12(p, chi, V);
        const t5 = Date.now();
        console.log(`\r  O12 = ${O12} (${t5-t4}ms)       `);
        
        // O15: O(p⁴) — GSp4
        O15 = computeO15(p, chi, V);
        const t6 = Date.now();
        console.log(`\r  O15 = ${O15} (${t6-t5}ms)       `);
    }
    
    return { p, u: u_val, O1, O5, O6, O12, O15 };
}

// ===================== REGRESSION & ANALYSIS =====================

function regression(y, X) {
    const n = y.length, k = X[0].length;
    const XtX = Array.from({length: k}, () => new Float64Array(k));
    const Xty = new Float64Array(k);
    for (let i = 0; i < k; i++) {
        for (let j = 0; j <= i; j++) {
            let s = 0; for (let r = 0; r < n; r++) s += X[r][i] * X[r][j];
            XtX[i][j] = s; XtX[j][i] = s;
        }
        let s = 0; for (let r = 0; r < n; r++) s += X[r][i] * y[r];
        Xty[i] = s;
    }
    const A = Array.from({length: k}, (_, i) => [...XtX[i], Xty[i]]);
    for (let col = 0; col < k; col++) {
        let maxVal = 0, maxRow = col;
        for (let row = col; row < k; row++) {
            if (Math.abs(A[row][col]) > maxVal) { maxVal = Math.abs(A[row][col]); maxRow = row; }
        }
        if (maxVal < 1e-14) continue;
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
    const resid = y.map((yi, r) => {
        let pred = 0; for (let j = 0; j < k; j++) pred += X[r][j] * beta[j];
        return yi - pred;
    });
    const maxR = Math.max(...resid.map(Math.abs));
    const ssRes = resid.reduce((s, r) => s + r * r, 0);
    const ssTot = (() => { const m = y.reduce((a,b)=>a+b)/n; return y.reduce((s,yi)=>s+(yi-m)**2,0); })();
    const R2 = 1 - ssRes / ssTot;
    return { beta, resid, maxR, R2 };
}

function pearson(x, y) {
    const n = x.length;
    const mx = x.reduce((a,b)=>a+b)/n;
    const my = y.reduce((a,b)=>a+b)/n;
    let sxy=0, sxx=0, syy=0;
    for (let i=0;i<n;i++) {
        sxy += (x[i]-mx)*(y[i]-my);
        sxx += (x[i]-mx)**2;
        syy += (y[i]-my)**2;
    }
    return sxy / Math.sqrt(sxx * syy);
}

function loocv(y, X) {
    const n = y.length, k = X[0].length;
    if (n <= k + 1) return Infinity;
    let maxErr = 0;
    for (let leave = 0; leave < n; leave++) {
        const Xt = X.filter((_,i) => i !== leave);
        const Yt = y.filter((_,i) => i !== leave);
        const fit = regression(Yt, Xt);
        let pred = 0;
        for (let j = 0; j < k; j++) pred += fit.beta[j] * X[leave][j];
        maxErr = Math.max(maxErr, Math.abs(y[leave] - pred));
    }
    return maxErr;
}

// ===================== MAIN =====================

async function main() {
    console.log('=== EXP17: ORBITAL CHARACTER SUMS FROM WHT5 AUDIT ===\n');
    
    // Load existing data
    const c7data = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf8'));
    
    // Phase 1: O(p³) sums for first 24 primes (p ≤ 400)
    const P3_LIMIT = 400;
    // Phase 2: O(p⁴) sums only for p ≤ 300
    const P4_LIMIT = 300;
    
    const primes3 = c7data.filter(d => d.p <= P3_LIMIT);
    const primes4 = c7data.filter(d => d.p <= P4_LIMIT);
    
    console.log(`Phase 1: O(p³) sums for ${primes3.length} primes (p ≤ ${P3_LIMIT})`);
    console.log(`Phase 2: O(p⁴) sums for ${primes4.length} primes (p ≤ ${P4_LIMIT})`);
    console.log();
    
    const results = [];
    
    for (const entry of primes3) {
        const p = entry.p;
        const doO4 = (p <= P4_LIMIT);
        console.log(`--- p = ${p} (${doO4 ? 'full' : 'O(p³) only'}) ---`);
        
        const r = computeForPrime(p, doO4);
        r.c7 = entry.c7;
        r.c5 = entry.c5;
        r.invA = entry.invA;
        r.invB = entry.invB;
        r.invC = entry.invC;
        r.invH = entry.invH;
        r.Tq2 = entry.Tq2;
        r.Sdisc2 = entry.Sdisc2;
        r.P1_sq = entry.P1_sq;
        
        results.push(r);
        console.log();
    }
    
    // ===================== ANALYSIS =====================
    console.log('\n' + '='.repeat(70));
    console.log('CORRELATION ANALYSIS');
    console.log('='.repeat(70) + '\n');
    
    // Build baseline residual using existing 35-term model features
    // Baseline: poly(p,u) + c5 + Frobenius invariants
    const baseFeatures = (d) => {
        const p = d.p, u = d.u;
        return [
            1, p, p*p, p*p*p, p**4, p**5,
            u, u*u, p*u, p*p*u, p*u*u,
            d.c5, d.c5*p, d.c5*u,
            d.invA, d.invA*p,
            d.invB, d.invB*p,
            d.invC, d.invC*p,
            d.invH, d.invH*p,
            d.Tq2, d.Tq2*p,
            d.Sdisc2, d.Sdisc2*p,
            d.P1_sq, d.P1_sq*p,
        ];
    };
    
    const y = results.map(d => d.c7);
    const Xbase = results.map(baseFeatures);
    const baseFit = regression(y, Xbase);
    
    console.log(`Baseline model (${Xbase[0].length} features):`);
    console.log(`  max|resid| = ${baseFit.maxR.toFixed(2)}`);
    console.log(`  R² = ${baseFit.R2.toFixed(10)}`);
    console.log();
    
    // Correlate each orbital sum with the baseline residual
    const orbitNames = ['O1', 'O5', 'O6', 'O12', 'O15'];
    const residuals = baseFit.resid;
    
    console.log('Correlation of orbital sums with baseline residual:');
    console.log('-'.repeat(50));
    
    for (const name of orbitNames) {
        const vals = results.map(d => d[name]);
        if (vals.some(v => v === null || v === undefined)) {
            // Only use entries where the value is available
            const validIdx = results.map((d,i) => d[name] !== null && d[name] !== undefined ? i : -1).filter(i => i >= 0);
            if (validIdx.length < 5) {
                console.log(`  ${name}: too few values (${validIdx.length})`);
                continue;
            }
            const vx = validIdx.map(i => residuals[i]);
            const vy = validIdx.map(i => vals[i]);
            const r = pearson(vx, vy);
            console.log(`  ${name}: r = ${r.toFixed(6)} (n=${validIdx.length})`);
        } else {
            const r = pearson(residuals, vals);
            console.log(`  ${name}: r = ${r.toFixed(6)} (n=${results.length})`);
        }
    }
    
    // Also correlate with c7 directly
    console.log('\nDirect correlation with c7:');
    console.log('-'.repeat(50));
    for (const name of orbitNames) {
        const vals = results.map(d => d[name]);
        const validIdx = results.map((d,i) => d[name] !== null && d[name] !== undefined ? i : -1).filter(i => i >= 0);
        if (validIdx.length < 5) continue;
        const vy = validIdx.map(i => y[i]);
        const vx = validIdx.map(i => vals[i]);
        const r = pearson(vx, vy);
        console.log(`  ${name}: r = ${r.toFixed(6)} (n=${validIdx.length})`);
    }
    
    // Normalized correlations (divide by p^k)
    console.log('\nNormalized correlations with residual:');
    console.log('-'.repeat(50));
    const normalizations = [
        { suffix: '/p', fn: (d,v) => v/d.p },
        { suffix: '/p²', fn: (d,v) => v/(d.p*d.p) },
        { suffix: '/p³', fn: (d,v) => v/(d.p**3) },
    ];
    for (const name of orbitNames) {
        for (const norm of normalizations) {
            const vals = results.map(d => d[name] !== null && d[name] !== undefined ? norm.fn(d, d[name]) : null);
            const validIdx = vals.map((v,i) => v !== null ? i : -1).filter(i => i >= 0);
            if (validIdx.length < 5) continue;
            const vr = validIdx.map(i => residuals[i]);
            const vx = validIdx.map(i => vals[i]);
            const r = pearson(vr, vx);
            if (Math.abs(r) > 0.15) {
                console.log(`  ${name}${norm.suffix}: r = ${r.toFixed(6)} (n=${validIdx.length}) ***`);
            }
        }
    }
    
    // ===================== REGRESSION WITH EACH ORBIT =====================
    console.log('\n' + '='.repeat(70));
    console.log('REGRESSION: BASELINE + EACH ORBITAL SUM');
    console.log('='.repeat(70) + '\n');
    
    for (const name of orbitNames) {
        const validIdx = results.map((d,i) => d[name] !== null && d[name] !== undefined ? i : -1).filter(i => i >= 0);
        if (validIdx.length < Xbase[0].length + 3) {
            console.log(`${name}: insufficient data (n=${validIdx.length}, need >${Xbase[0].length + 2})`);
            continue;
        }
        
        const yv = validIdx.map(i => y[i]);
        const Xv_base = validIdx.map(i => Xbase[i]);
        const baseFitV = regression(yv, Xv_base);
        
        // Add the orbital sum (raw and scaled)
        const Xv_aug = validIdx.map(i => [...Xbase[i], results[i][name]]);
        const augFit = regression(yv, Xv_aug);
        
        // Also try O·u and O·p variants
        const Xv_aug2 = validIdx.map(i => [...Xbase[i], results[i][name], results[i][name] * results[i].u]);
        const augFit2 = regression(yv, Xv_aug2);
        
        console.log(`${name} (n=${validIdx.length}):`);
        console.log(`  Base:       max|r| = ${baseFitV.maxR.toFixed(2)}`);
        console.log(`  + ${name}:      max|r| = ${augFit.maxR.toFixed(2)} (Δ = ${(baseFitV.maxR - augFit.maxR).toFixed(2)})`);
        console.log(`  + ${name},${name}·u: max|r| = ${augFit2.maxR.toFixed(2)} (Δ = ${(baseFitV.maxR - augFit2.maxR).toFixed(2)})`);
        
        // LOOCV test if significant reduction
        if (augFit.maxR < baseFitV.maxR * 0.8) {
            const loo = loocv(yv, Xv_aug);
            console.log(`  LOOCV max|err| = ${loo.toFixed(2)} (ratio = ${(loo/augFit.maxR).toFixed(2)})`);
        }
        console.log();
    }
    
    // ===================== COMBINED MODEL =====================
    // Try adding all O(p³) sums together
    console.log('='.repeat(70));
    console.log('COMBINED MODEL: BASELINE + O1 + O5 + O6');
    console.log('='.repeat(70) + '\n');
    
    {
        const Xcomb = results.map((d, i) => [
            ...Xbase[i],
            d.O1, d.O5, d.O6,
            d.O1 * d.u, d.O5 * d.u, d.O6 * d.u,
        ]);
        const combFit = regression(y, Xcomb);
        console.log(`  Base: max|r| = ${baseFit.maxR.toFixed(2)}`);
        console.log(`  Combined (${Xcomb[0].length} feats): max|r| = ${combFit.maxR.toFixed(2)}`);
        console.log(`  R² = ${combFit.R2.toFixed(10)}`);
        
        if (results.length > Xcomb[0].length + 3) {
            const loo = loocv(y, Xcomb);
            console.log(`  LOOCV max|err| = ${loo.toFixed(2)}`);
        }
    }
    
    // If we have O12/O15 data, also test combined with those
    const has4 = results.filter(d => d.O12 !== null);
    if (has4.length > 10) {
        console.log('\nCOMBINED MODEL: ALL 5 ORBITS (p ≤ 300)');
        const yh = has4.map(d => d.c7);
        const Xbh = has4.map(baseFeatures);
        const Xfull = has4.map((d, i) => [
            ...Xbh[i],
            d.O1, d.O5, d.O6, d.O12, d.O15,
            d.O1*d.u, d.O5*d.u, d.O6*d.u, d.O12*d.u, d.O15*d.u,
        ]);
        
        if (has4.length > Xfull[0].length + 2) {
            const bhFit = regression(yh, Xbh);
            const fullFit = regression(yh, Xfull);
            console.log(`  Base (n=${has4.length}): max|r| = ${bhFit.maxR.toFixed(2)}`);
            console.log(`  Full (${Xfull[0].length} feats): max|r| = ${fullFit.maxR.toFixed(2)}`);
            console.log(`  R² = ${fullFit.R2.toFixed(10)}`);
        } else {
            console.log(`  Insufficient DOF (n=${has4.length}, feats=${Xfull[0].length})`);
        }
    }
    
    // ===================== DIVISIBILITY & PATTERN CHECK =====================
    console.log('\n' + '='.repeat(70));
    console.log('DIVISIBILITY AND VALUE PATTERNS');
    console.log('='.repeat(70) + '\n');
    
    for (const name of orbitNames) {
        const vals = results.map(d => d[name]).filter(v => v !== null && v !== undefined);
        if (vals.length === 0) continue;
        
        // Check divisibility by small numbers
        const divs = [2, 3, 4, 6, 7, 8, 12, 24, 48, 120];
        const divResults = divs.filter(d => vals.every(v => v % d === 0));
        console.log(`${name}: always divisible by ${divResults.join(', ') || 'none'}`);
        
        // Show first few values
        const first5 = results.slice(0, 5).map(d => `p=${d.p}: ${d[name]}`);
        console.log(`  First values: ${first5.join(', ')}`);
    }
    
    // ===================== RELATION TO EXISTING INVARIANTS =====================
    console.log('\n' + '='.repeat(70));
    console.log('RELATION TO EXISTING INVARIANTS');
    console.log('='.repeat(70) + '\n');
    
    // Check if O5 = 2·invC (or related to existing invA/invC)
    // invC = Σ_{x<y ∈ V_eligible} χ(x-y)·a_p(x)·a_p(y) where V_eligible = {v: χ(v)=χ(v-1)=1}
    // O5 = Σ_{v0≠v1 ∈ V} χ(v0)χ(v0-1)·χ(v1)χ(v1-1)·χ(v0-v1)
    // For v0 in V={2..p-1}: χ(v0)χ(v0-1) can be ±1 or 0
    // This is NOT the same V as eligible V
    console.log('O5 vs existing invariants:');
    for (const d of results.slice(0, 8)) {
        console.log(`  p=${d.p}: O5=${d.O5}, 2*invC=${2*d.invC}, invA²-invB=${d.invA**2 - d.invB*d.p}`);
    }
    
    // Check if O12/24 = c5-related
    console.log('\nO12 vs c5 (3-clique count):');
    for (const d of results.filter(r => r.O12 !== null).slice(0, 8)) {
        console.log(`  p=${d.p}: O12=${d.O12}, O12/24=${d.O12/24}, c5=${d.c5}`);
    }
    
    // ===================== SAVE RESULTS =====================
    const output = {
        description: 'Orbital character sums from WHT5 audit for c7(Pp)',
        timestamp: new Date().toISOString(),
        P3_limit: P3_LIMIT,
        P4_limit: P4_LIMIT,
        
        orbit_definitions: {
            O1: 'Σ_{v0,v1,v2∈V,dist} χ(v0)χ(v0-1)·χ(v1-1)·χ(v2)·χ(v0-v1)·χ(v0-v2)·χ(v1-v2)  [Rankin-3, 3 edges]',
            O5: 'Σ_{v0,v1∈V,v0≠v1} χ(v0)χ(v0-1)·χ(v1)χ(v1-1)·χ(v0-v1)  [GL2, 1 edge]',
            O6: 'Σ_{v0,v1,v2∈V,dist} χ(v0)·χ(v1)·χ(v2)·χ(v0-v1)·χ(v0-v2)·χ(v1-v2)  [Rankin-3, pure]',
            O12: 'Σ_{v0..v3∈V,dist} Π_{i<j} χ(vi-vj)  [K4 complete, =24×(4-cliques on V)]',
            O15: 'Σ_{v0..v3∈V,dist} χ(v0)χ(v1)χ(v2)χ(v3)·χ(v0-v2)χ(v0-v3)χ(v1-v2)χ(v1-v3)  [GSp4, K_{2,2}]',
        },
        
        baseline_model: {
            nFeatures: Xbase[0].length,
            maxResidual: baseFit.maxR,
            R2: baseFit.R2,
        },
        
        data: results.map(d => ({
            p: d.p,
            u: d.u,
            c7: d.c7,
            c5: d.c5,
            O1: d.O1,
            O5: d.O5,
            O6: d.O6,
            O12: d.O12,
            O15: d.O15,
        })),
    };
    
    fs.writeFileSync('exp17_orbital_sums.json', JSON.stringify(output, null, 2));
    console.log(`\nSaved ${results.length} results to exp17_orbital_sums.json`);
    console.log('DONE.');
}

main().catch(err => { console.error(err); process.exit(1); });
