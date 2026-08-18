/**
 * exp18_genus2_invariants.js — Genus-2 curve traces and Rankin-3 sums
 * ====================================================================
 * Compute weight-4 invariants from genus-2 curve families and 3-parameter
 * Rankin character sums for c7 clique analysis.
 *
 * Families:
 *   A: Y² = X(X-1)(X-v)(X-v²)
 *   B: Y² = X(X-1)(X-v)(X-(v+1))
 *   C: Y² = X(X-1)(X-v)(X-2v)
 *
 * For each family F, compute moments:
 *   G2_F_1  = Σ χ(v)χ(v-1)·g2F(v)
 *   G2_F_2  = Σ χ(v)χ(v-1)·g2F(v)²
 *   G2_F_t  = Σ χ(v²-1)·g2F(v)
 *   G2_F_t2 = Σ χ(v²-1)·g2F(v)²
 *
 * Plus Rankin3: a 3-parameter character sum from orbital analysis.
 */

const fs = require('fs');

// ─── Utilities ───────────────────────────────────────────────────────────────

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
    const half = (p - 1) / 2;
    for (let x = 1; x < p; x++) {
        chi[x] = modpow(x, half, p) === p - 1 ? -1 : 1;
    }
    return chi;
}

// ─── Genus-2 trace computation ───────────────────────────────────────────────

/**
 * g2F(v) = Σ_{x=0}^{p-1} χ(x(x-1)(x-v)(x-w))
 * where w depends on the family:
 *   A: w = v² mod p
 *   B: w = v+1 mod p
 *   C: w = 2v mod p
 * 
 * We use BigInt for the 4-fold product to avoid overflow.
 */
function computeGenus2Traces(p, chi) {
    const pB = BigInt(p);
    
    // For each family, compute g2F(v) for v = 2,...,p-1
    const g2A = new Int32Array(p); // indexed by v
    const g2B = new Int32Array(p);
    const g2C = new Int32Array(p);
    
    for (let v = 2; v < p; v++) {
        const vB = BigInt(v);
        const wA = Number((vB * vB) % pB);        // v² mod p
        const wB = (v + 1) % p;                    // v+1 mod p
        const wC = Number((2n * vB) % pB);         // 2v mod p
        
        let sumA = 0, sumB = 0, sumC = 0;
        
        for (let x = 0; x < p; x++) {
            // Compute x(x-1)(x-v)(x-w) mod p using BigInt
            const xB = BigInt(x);
            const xm1 = (x - 1 + p) % p;
            const xmv = (x - v + p) % p;
            
            // Family A: w = v² mod p
            {
                const xmwA = (x - wA + p) % p;
                // Product: x * (x-1) * (x-v) * (x-wA) mod p
                const prod = Number((((xB * BigInt(xm1)) % pB) * BigInt(xmv) % pB) * BigInt(xmwA) % pB);
                sumA += chi[prod];
            }
            
            // Family B: w = v+1 mod p
            {
                const xmwB = (x - wB + p) % p;
                const prod = Number((((xB * BigInt(xm1)) % pB) * BigInt(xmv) % pB) * BigInt(xmwB) % pB);
                sumB += chi[prod];
            }
            
            // Family C: w = 2v mod p
            {
                const xmwC = (x - wC + p) % p;
                const prod = Number((((xB * BigInt(xm1)) % pB) * BigInt(xmv) % pB) * BigInt(xmwC) % pB);
                sumC += chi[prod];
            }
        }
        
        g2A[v] = sumA;
        g2B[v] = sumB;
        g2C[v] = sumC;
    }
    
    return { g2A, g2B, g2C };
}

/**
 * Compute the 4 moments for a genus-2 family.
 */
function computeMoments(p, chi, g2) {
    let G2_1 = 0, G2_2 = 0, G2_t = 0, G2_t2 = 0;
    
    for (let v = 2; v < p; v++) {
        const cv = chi[v];
        const cvm1 = chi[(v - 1 + p) % p];
        const g = g2[v];
        
        // χ(v)·χ(v-1) = product of Legendre symbols
        const cvvm1 = cv * cvm1;
        
        // χ(v²-1) = χ((v-1)(v+1))
        const vm1 = (v - 1 + p) % p;
        const vp1 = (v + 1) % p;
        const cv2m1 = chi[vm1] * chi[vp1];
        
        G2_1  += cvvm1 * g;
        G2_2  += cvvm1 * g * g;
        G2_t  += cv2m1 * g;
        G2_t2 += cv2m1 * g * g;
    }
    
    return { G2_1, G2_2, G2_t, G2_t2 };
}

// ─── Rankin-3 character sum ──────────────────────────────────────────────────

/**
 * Rankin3 = Σ_{x,y,z distinct in {2,...,p-1}}
 *   χ(x)·χ(x-1)·χ(y-1)·χ(z)·χ(x-y)·χ(x-z)·χ(y-z)
 *
 * This is O(p³). For p~600, that's ~2×10⁸ operations.
 * We optimize by precomputing chi and using the symmetry.
 * We do NOT require x<y<z; we sum over all distinct triples and
 * then note that the ordered sum = full_sum / 6 if fully symmetric,
 * but the integrand is NOT symmetric so we just sum over all distinct triples.
 */
function computeRankin3(p, chi) {
    let sum = 0;
    
    // Precompute arrays for speed
    const chiArr = chi; // Int8Array of length p
    
    for (let x = 2; x < p; x++) {
        const cx = chiArr[x];
        const cxm1 = chiArr[x - 1]; // x >= 2, so x-1 >= 1
        if (cx === 0 || cxm1 === 0) continue;
        const cxcxm1 = cx * cxm1;
        
        for (let y = 2; y < p; y++) {
            if (y === x) continue;
            const cym1 = chiArr[(y - 1)]; // y >= 2
            const cxy = chiArr[(x - y + p) % p];
            if (cym1 === 0 || cxy === 0) continue;
            const partial = cxcxm1 * cym1 * cxy;
            
            for (let z = 2; z < p; z++) {
                if (z === x || z === y) continue;
                const cz = chiArr[z];
                const cxz = chiArr[(x - z + p) % p];
                const cyz = chiArr[(y - z + p) % p];
                // product of all 7 chi factors
                sum += partial * cz * cxz * cyz;
            }
        }
    }
    
    return sum;
}

// ─── Additional genus-2 invariants ───────────────────────────────────────────

/**
 * Compute extra cross-moments between genus-2 traces and Frobenius traces
 * of the standard Legendre curve a_p(E_{0,1,v}).
 */
function computeApLegendre(p, chi) {
    // a_p(E_{0,1,v}) = -Σ_{t∈F_p} χ(t(t-1)(t-v))
    const ap = new Int32Array(p);
    const pB = BigInt(p);
    
    for (let v = 2; v < p; v++) {
        let s = 0;
        for (let t = 0; t < p; t++) {
            const tm1 = (t - 1 + p) % p;
            const tmv = (t - v + p) % p;
            const prod = Number((BigInt(t) * BigInt(tm1) % pB) * BigInt(tmv) % pB);
            s += chi[prod];
        }
        ap[v] = -s;
    }
    return ap;
}

/**
 * Cross-moments: genus-2 trace × Frobenius trace
 */
function computeCrossMoments(p, chi, g2, ap) {
    let cross_1 = 0;  // Σ χ(v)χ(v-1)·g2(v)·ap(v)
    let cross_2 = 0;  // Σ χ(v²-1)·g2(v)·ap(v)
    
    for (let v = 2; v < p; v++) {
        const cv = chi[v];
        const cvm1 = chi[(v - 1 + p) % p];
        const vp1 = (v + 1) % p;
        const cv2m1 = chi[(v - 1 + p) % p] * chi[vp1];
        
        cross_1 += cv * cvm1 * g2[v] * ap[v];
        cross_2 += cv2m1 * g2[v] * ap[v];
    }
    
    return { cross_1, cross_2 };
}

// ─── Regression & Correlation ────────────────────────────────────────────────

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
    return { beta, resid };
}

function correlation(xs, ys) {
    const n = xs.length;
    let sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
    for (let i = 0; i < n; i++) {
        sx += xs[i]; sy += ys[i];
        sxx += xs[i]*xs[i]; syy += ys[i]*ys[i];
        sxy += xs[i]*ys[i];
    }
    const num = n*sxy - sx*sy;
    const den = Math.sqrt((n*sxx - sx*sx) * (n*syy - sy*sy));
    return den < 1e-15 ? 0 : num/den;
}

// ─── 35-term model from the specification ────────────────────────────────────

function modelB(d) {
    const p = d.p, u = d.u;
    return [
        p**5, p**4, p**3, p**2, p, 1,
        u*p**3, u*p**2, u*p, u,
        u*u*p**2, u*u*p, u*u,
        u*u*u*p**2, u*u*u*p, u*u*u,
        d.c5, d.c5*p, d.c5*u, d.c5*p*p, d.c5*u*u,
        d.invA, d.invB, d.invC,
        d.invA*p, d.invB*p, d.invC*p,
        d.invA*u, d.invB*u, d.invC*u,
        d.P1_sq*u,
        d.Tq2, d.Tq2*p,
        d.invH*u,
        d.Sdisc2
    ];
}

// ─── Main ────────────────────────────────────────────────────────────────────

function main() {
    console.log('Loading c7_full_analysis.json...');
    const allData = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf8'));
    console.log(`Loaded ${allData.length} primes`);
    
    // Process first 40 primes (up to p~613)
    const N = 40;
    const subset = allData.slice(0, N);
    console.log(`Processing first ${N} primes: p = ${subset[0].p} to ${subset[N-1].p}`);
    
    const newFields = [
        'G2_A_1', 'G2_A_2', 'G2_A_t', 'G2_A_t2',
        'G2_B_1', 'G2_B_2', 'G2_B_t', 'G2_B_t2',
        'G2_C_1', 'G2_C_2', 'G2_C_t', 'G2_C_t2',
        'G2_A_cross1', 'G2_A_cross2',
        'G2_B_cross1', 'G2_B_cross2',
        'G2_C_cross1', 'G2_C_cross2',
        'Rankin3'
    ];
    
    const t0 = Date.now();
    
    for (let idx = 0; idx < N; idx++) {
        const d = subset[idx];
        const p = d.p;
        const tp = Date.now();
        
        console.log(`\n[${idx+1}/${N}] p = ${p} ...`);
        
        // Build Legendre symbol table
        const chi = buildChi(p);
        
        // Compute genus-2 traces for all three families
        console.log(`  Computing genus-2 traces...`);
        const { g2A, g2B, g2C } = computeGenus2Traces(p, chi);
        
        // Compute moments for each family
        const momA = computeMoments(p, chi, g2A);
        const momB = computeMoments(p, chi, g2B);
        const momC = computeMoments(p, chi, g2C);
        
        // Compute Frobenius traces for cross-moments
        console.log(`  Computing Legendre curve traces...`);
        const ap = computeApLegendre(p, chi);
        
        // Cross-moments
        const crossA = computeCrossMoments(p, chi, g2A, ap);
        const crossB = computeCrossMoments(p, chi, g2B, ap);
        const crossC = computeCrossMoments(p, chi, g2C, ap);
        
        // Rankin-3 sum (O(p³) — only for first 40 primes)
        console.log(`  Computing Rankin-3 sum (O(p³))...`);
        const rankin3 = computeRankin3(p, chi);
        
        // Store results
        d.G2_A_1 = momA.G2_1;
        d.G2_A_2 = momA.G2_2;
        d.G2_A_t = momA.G2_t;
        d.G2_A_t2 = momA.G2_t2;
        
        d.G2_B_1 = momB.G2_1;
        d.G2_B_2 = momB.G2_2;
        d.G2_B_t = momB.G2_t;
        d.G2_B_t2 = momB.G2_t2;
        
        d.G2_C_1 = momC.G2_1;
        d.G2_C_2 = momC.G2_2;
        d.G2_C_t = momC.G2_t;
        d.G2_C_t2 = momC.G2_t2;
        
        d.G2_A_cross1 = crossA.cross_1;
        d.G2_A_cross2 = crossA.cross_2;
        d.G2_B_cross1 = crossB.cross_1;
        d.G2_B_cross2 = crossB.cross_2;
        d.G2_C_cross1 = crossC.cross_1;
        d.G2_C_cross2 = crossC.cross_2;
        
        d.Rankin3 = rankin3;
        
        const elapsed = ((Date.now() - tp) / 1000).toFixed(1);
        console.log(`  Done. G2_A: [${momA.G2_1}, ${momA.G2_2}], G2_B: [${momB.G2_1}, ${momB.G2_2}], Rankin3=${rankin3} (${elapsed}s)`);
    }
    
    const totalTime = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`\n=== All ${N} primes computed in ${totalTime}s ===`);
    
    // ─── Save back to JSON ───────────────────────────────────────────────────
    console.log('\nSaving to c7_full_analysis.json...');
    fs.writeFileSync('c7_full_analysis.json', JSON.stringify(allData, null, 2));
    console.log('Saved.');
    
    // ─── Compute 35-term model residuals ─────────────────────────────────────
    console.log('\n=== CORRELATION ANALYSIS ===');
    
    // Check which entries have all needed fields for modelB
    const validData = subset.filter(d => 
        d.P1_sq !== undefined && d.Tq2 !== undefined && 
        d.invH !== undefined && d.Sdisc2 !== undefined
    );
    console.log(`Valid entries for 35-term model: ${validData.length}`);
    
    if (validData.length >= 36) {
        const y = validData.map(d => d.c7);
        const X = validData.map(d => modelB(d));
        const fit = regression(y, X);
        const residuals = fit.resid;
        
        const maxResid = Math.max(...residuals.map(Math.abs));
        const rms = Math.sqrt(residuals.reduce((s, r) => s + r*r, 0) / residuals.length);
        console.log(`35-term model: max|resid| = ${maxResid.toFixed(2)}, RMS = ${rms.toFixed(2)}`);
        
        // Compute growth exponent
        const pts = validData.map((d, i) => ({
            logP: Math.log(d.p),
            logR: Math.log(Math.max(1, Math.abs(residuals[i])))
        }));
        const n = pts.length;
        const xm = pts.reduce((s,p) => s + p.logP, 0) / n;
        const ym = pts.reduce((s,p) => s + p.logR, 0) / n;
        let sxy = 0, sxx = 0;
        for (const p of pts) { sxy += (p.logP - xm) * (p.logR - ym); sxx += (p.logP - xm) ** 2; }
        console.log(`Residual growth: ~ p^${(sxy/sxx).toFixed(2)}`);
        
        // ─── Correlate each new invariant with residuals ─────────────────────
        console.log('\n--- Correlation of new invariants with model residuals ---');
        console.log('Invariant'.padEnd(25) + '  |r|       r        mean         std');
        console.log('-'.repeat(80));
        
        const correlResults = [];
        
        for (const field of newFields) {
            const vals = validData.map(d => d[field]);
            if (vals.every(v => v === undefined || v === null)) {
                console.log(`${field.padEnd(25)}  [no data]`);
                continue;
            }
            
            const r = correlation(vals, residuals);
            const mean = vals.reduce((a,b) => a+b, 0) / vals.length;
            const std = Math.sqrt(vals.reduce((s,v) => s + (v-mean)**2, 0) / vals.length);
            
            correlResults.push({ field, r, absR: Math.abs(r), mean, std });
            
            const flag = Math.abs(r) > 0.15 ? ' ***' : '';
            console.log(`${field.padEnd(25)}  ${Math.abs(r).toFixed(4)}   ${r > 0 ? '+' : ''}${r.toFixed(4)}   ${mean.toExponential(3).padStart(12)}   ${std.toExponential(3).padStart(12)}${flag}`);
        }
        
        // Also try polynomial-scaled variants
        console.log('\n--- Polynomial-scaled variants ---');
        const scaledFields = [];
        for (const field of newFields) {
            const vals = validData.map(d => d[field]);
            if (vals.every(v => v === undefined || v === null)) continue;
            
            const scales = [
                { name: `${field}·u`, fn: (d) => d[field] * d.u },
                { name: `${field}·p`, fn: (d) => d[field] * d.p },
                { name: `${field}/p`, fn: (d) => d[field] / d.p },
                { name: `${field}/p²`, fn: (d) => d[field] / (d.p * d.p) },
            ];
            
            for (const sc of scales) {
                const svals = validData.map(sc.fn);
                const r = correlation(svals, residuals);
                if (Math.abs(r) > 0.15) {
                    scaledFields.push({ name: sc.name, r, absR: Math.abs(r) });
                }
            }
        }
        
        scaledFields.sort((a, b) => b.absR - a.absR);
        console.log('Invariant'.padEnd(30) + '  |r|       r');
        console.log('-'.repeat(55));
        for (const sf of scaledFields.slice(0, 30)) {
            console.log(`${sf.name.padEnd(30)}  ${sf.absR.toFixed(4)}   ${sf.r > 0 ? '+' : ''}${sf.r.toFixed(4)}`);
        }
        
        // ─── Stepwise: try adding best new invariants to the 35-term model ───
        console.log('\n=== STEPWISE ADDITION TO 35-TERM MODEL ===');
        
        const allCandidates = [];
        for (const field of newFields) {
            allCandidates.push({ name: field, fn: d => d[field] });
            allCandidates.push({ name: `${field}·u`, fn: d => d[field] * d.u });
            allCandidates.push({ name: `${field}·p`, fn: d => d[field] * d.p });
            allCandidates.push({ name: `${field}·u²`, fn: d => d[field] * d.u * d.u });
        }
        
        let curX = validData.map(d => modelB(d));
        let curResid = maxResid;
        const used = new Set();
        
        for (let step = 0; step < 10; step++) {
            let bestName = null, bestFit = null, bestNewResid = Infinity;
            
            for (const cand of allCandidates) {
                if (used.has(cand.name)) continue;
                const vals = validData.map(cand.fn);
                if (vals.some(v => v === undefined || v === null || isNaN(v))) continue;
                
                const tryX = curX.map((row, i) => [...row, vals[i]]);
                const tryFit = regression(y, tryX);
                const tryMax = Math.max(...tryFit.resid.map(Math.abs));
                if (tryMax < bestNewResid) {
                    bestNewResid = tryMax;
                    bestName = cand.name;
                    bestFit = tryFit;
                }
            }
            
            if (!bestName || bestNewResid >= curResid - 0.5) break;
            
            const improvement = ((curResid - bestNewResid) / curResid * 100).toFixed(1);
            console.log(`Step ${step+1}: +${bestName.padEnd(25)} max|resid| = ${bestNewResid.toFixed(2)} (${improvement}% improvement)`);
            
            used.add(bestName);
            const bestCand = allCandidates.find(c => c.name === bestName);
            curX = curX.map((row, i) => [...row, bestCand.fn(validData[i])]);
            curResid = bestNewResid;
        }
        
        console.log(`\nFinal max|resid| = ${curResid.toFixed(2)}`);
        
        // ─── Summary: which invariants have |r| > 0.15 ──────────────────────
        console.log('\n=== SUMMARY: Invariants with |r| > 0.15 ===');
        const significant = correlResults.filter(c => c.absR > 0.15);
        significant.sort((a, b) => b.absR - a.absR);
        for (const s of significant) {
            console.log(`  ${s.field.padEnd(25)} |r| = ${s.absR.toFixed(4)}`);
        }
        if (significant.length === 0) {
            console.log('  None of the raw invariants exceed |r| > 0.15');
            console.log('  Check polynomial-scaled variants above.');
        }
    } else {
        console.log(`Not enough valid entries (${validData.length}) for 35-term model (need >= 36)`);
        console.log('Printing raw invariant values for inspection:');
        for (const d of subset.slice(0, 5)) {
            console.log(`p=${d.p}: G2_A_1=${d.G2_A_1}, G2_B_1=${d.G2_B_1}, G2_C_1=${d.G2_C_1}, Rankin3=${d.Rankin3}`);
        }
    }
    
    // Print sample values
    console.log('\n=== SAMPLE VALUES ===');
    for (const d of subset.slice(0, 10)) {
        console.log(`p=${d.p}: G2_A=[${d.G2_A_1},${d.G2_A_2},${d.G2_A_t},${d.G2_A_t2}] G2_B=[${d.G2_B_1},${d.G2_B_2}] G2_C=[${d.G2_C_1},${d.G2_C_2}] R3=${d.Rankin3}`);
    }
    
    console.log('\nDONE.');
}

main();
