/**
 * exp18b_genus2_full.js — Extend genus-2 invariants to ALL 134 primes
 * ====================================================================
 * The genus-2 trace computation is O(p²) per prime, which is fast.
 * Rankin3 is O(p³) — feasible up to ~p=1000, very slow beyond.
 * 
 * Strategy:
 *  - Compute genus-2 families A,B,C for all 134 primes
 *  - Compute Rankin3 for primes up to ~1000
 *  - Run correlation with the FULL 35-term model residuals
 *  - Stepwise with adequate degrees of freedom (134 data - 35 base = 99 dof)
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

function buildChi(p) {
    const chi = new Int8Array(p);
    const half = (p - 1) / 2;
    for (let x = 1; x < p; x++) {
        chi[x] = modpow(x, half, p) === p - 1 ? -1 : 1;
    }
    return chi;
}

function computeAllGenus2(p, chi) {
    const pB = BigInt(p);
    const g2A = new Int32Array(p);
    const g2B = new Int32Array(p);
    const g2C = new Int32Array(p);
    
    for (let v = 2; v < p; v++) {
        const vB = BigInt(v);
        const wA = Number((vB * vB) % pB);
        const wB = (v + 1) % p;
        const wC = Number((2n * vB) % pB);
        
        let sumA = 0, sumB = 0, sumC = 0;
        
        for (let x = 0; x < p; x++) {
            const xB = BigInt(x);
            const xm1 = (x - 1 + p) % p;
            const xmv = (x - v + p) % p;
            
            {
                const xmwA = (x - wA + p) % p;
                const prod = Number((((xB * BigInt(xm1)) % pB) * BigInt(xmv) % pB) * BigInt(xmwA) % pB);
                sumA += chi[prod];
            }
            {
                const xmwB = (x - wB + p) % p;
                const prod = Number((((xB * BigInt(xm1)) % pB) * BigInt(xmv) % pB) * BigInt(xmwB) % pB);
                sumB += chi[prod];
            }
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

function computeMoments(p, chi, g2) {
    let G2_1 = 0, G2_2 = 0, G2_t = 0, G2_t2 = 0;
    
    for (let v = 2; v < p; v++) {
        const cv = chi[v];
        const cvm1 = chi[(v - 1 + p) % p];
        const g = g2[v];
        const cvvm1 = cv * cvm1;
        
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

function computeApLegendre(p, chi) {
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

function computeCrossMoments(p, chi, g2, ap) {
    let cross_1 = 0, cross_2 = 0;
    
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

function computeRankin3(p, chi) {
    let sum = 0;
    
    for (let x = 2; x < p; x++) {
        const cx = chi[x];
        const cxm1 = chi[x - 1];
        if (cx === 0 || cxm1 === 0) continue;
        const cxcxm1 = cx * cxm1;
        
        for (let y = 2; y < p; y++) {
            if (y === x) continue;
            const cym1 = chi[y - 1];
            const cxy = chi[(x - y + p) % p];
            if (cym1 === 0 || cxy === 0) continue;
            const partial = cxcxm1 * cym1 * cxy;
            
            for (let z = 2; z < p; z++) {
                if (z === x || z === y) continue;
                sum += partial * chi[z] * chi[(x - z + p) % p] * chi[(y - z + p) % p];
            }
        }
    }
    
    return sum;
}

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

function main() {
    console.log('Loading c7_full_analysis.json...');
    const allData = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf8'));
    console.log(`Loaded ${allData.length} primes`);
    
    const RANKIN3_MAX_P = 1009; // Rankin3 up to this prime
    
    const t0 = Date.now();
    let rankin3Count = 0;
    
    for (let idx = 0; idx < allData.length; idx++) {
        const d = allData[idx];
        const p = d.p;
        
        // Skip if already computed
        if (d.G2_A_1 !== undefined && d.G2_A_1 !== null) {
            // Already has genus-2 data
            if (idx < 40) continue; // First 40 already done
        }
        
        const tp = Date.now();
        process.stdout.write(`[${idx+1}/${allData.length}] p=${p} ...`);
        
        const chi = buildChi(p);
        const { g2A, g2B, g2C } = computeAllGenus2(p, chi);
        
        const momA = computeMoments(p, chi, g2A);
        const momB = computeMoments(p, chi, g2B);
        const momC = computeMoments(p, chi, g2C);
        
        const ap = computeApLegendre(p, chi);
        
        const crossA = computeCrossMoments(p, chi, g2A, ap);
        const crossB = computeCrossMoments(p, chi, g2B, ap);
        const crossC = computeCrossMoments(p, chi, g2C, ap);
        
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
        
        // Rankin3: only for small primes
        if (p <= RANKIN3_MAX_P && d.Rankin3 === undefined) {
            d.Rankin3 = computeRankin3(p, chi);
            rankin3Count++;
        }
        
        const elapsed = ((Date.now() - tp) / 1000).toFixed(1);
        console.log(` ${elapsed}s`);
    }
    
    const totalTime = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`\nAll primes computed in ${totalTime}s (${rankin3Count} new Rankin3 values)`);
    
    // Save
    console.log('\nSaving...');
    fs.writeFileSync('c7_full_analysis.json', JSON.stringify(allData, null, 2));
    console.log('Saved c7_full_analysis.json');
    
    // ─── Full correlation analysis ───────────────────────────────────────────
    console.log('\n========================================');
    console.log('FULL CORRELATION ANALYSIS (134 primes)');
    console.log('========================================');
    
    const validData = allData.filter(d => 
        d.G2_A_1 !== undefined && d.P1_sq !== undefined && 
        d.Tq2 !== undefined && d.invH !== undefined && d.Sdisc2 !== undefined
    );
    console.log(`Valid data: ${validData.length} primes (${validData[0].p} to ${validData[validData.length-1].p})`);
    
    // Compute 35-term model residuals
    const y = validData.map(d => d.c7);
    const X = validData.map(d => modelB(d));
    const fit = regression(y, X);
    const residuals = fit.resid;
    
    const maxResid = Math.max(...residuals.map(Math.abs));
    const rms = Math.sqrt(residuals.reduce((s, r) => s + r*r, 0) / residuals.length);
    console.log(`35-term model: max|resid| = ${maxResid.toFixed(2)}, RMS = ${rms.toFixed(2)}`);
    
    // Growth exponent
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
    
    // Correlations
    const g2Fields = [
        'G2_A_1', 'G2_A_2', 'G2_A_t', 'G2_A_t2',
        'G2_B_1', 'G2_B_2', 'G2_B_t', 'G2_B_t2',
        'G2_C_1', 'G2_C_2', 'G2_C_t', 'G2_C_t2',
        'G2_A_cross1', 'G2_A_cross2',
        'G2_B_cross1', 'G2_B_cross2',
        'G2_C_cross1', 'G2_C_cross2',
    ];
    
    console.log('\n--- Raw invariant correlations with 35-term residual ---');
    console.log('Invariant'.padEnd(25) + '  |r|       r');
    console.log('-'.repeat(50));
    
    const allCorrels = [];
    
    for (const field of g2Fields) {
        const vals = validData.map(d => d[field]);
        const r = correlation(vals, residuals);
        allCorrels.push({ name: field, r, absR: Math.abs(r) });
        const flag = Math.abs(r) > 0.15 ? ' ***' : '';
        console.log(`${field.padEnd(25)}  ${Math.abs(r).toFixed(4)}   ${r > 0 ? '+' : ''}${r.toFixed(4)}${flag}`);
    }
    
    // Scaled variants
    console.log('\n--- Polynomial-scaled variants with |r| > 0.15 ---');
    for (const field of g2Fields) {
        const scales = [
            { name: `${field}·u`, fn: d => d[field] * d.u },
            { name: `${field}·p`, fn: d => d[field] * d.p },
            { name: `${field}/p`, fn: d => d[field] / d.p },
            { name: `${field}/p²`, fn: d => d[field] / (d.p * d.p) },
            { name: `${field}·u/p`, fn: d => d[field] * d.u / d.p },
            { name: `${field}·u²`, fn: d => d[field] * d.u * d.u },
        ];
        
        for (const sc of scales) {
            const svals = validData.map(sc.fn);
            const r = correlation(svals, residuals);
            if (Math.abs(r) > 0.15) {
                allCorrels.push({ name: sc.name, r, absR: Math.abs(r) });
            }
        }
    }
    
    allCorrels.sort((a, b) => b.absR - a.absR);
    console.log('\nTop 30 by |r|:');
    console.log('Invariant'.padEnd(30) + '  |r|       r');
    console.log('-'.repeat(55));
    for (const c of allCorrels.slice(0, 30)) {
        console.log(`${c.name.padEnd(30)}  ${c.absR.toFixed(4)}   ${c.r > 0 ? '+' : ''}${c.r.toFixed(4)}`);
    }
    
    // Rankin3 correlations (only for primes that have it)
    const rankinData = validData.filter(d => d.Rankin3 !== undefined);
    if (rankinData.length > 0) {
        console.log(`\n--- Rankin3 correlations (${rankinData.length} primes with data) ---`);
        const rY = rankinData.map(d => d.c7);
        const rX = rankinData.map(d => modelB(d));
        if (rankinData.length > 35) {
            const rFit = regression(rY, rX);
            const rResid = rFit.resid;
            
            const rVals = rankinData.map(d => d.Rankin3);
            const rr = correlation(rVals, rResid);
            console.log(`Rankin3 raw:      |r| = ${Math.abs(rr).toFixed(4)}`);
            
            const rValsU = rankinData.map(d => d.Rankin3 * d.u);
            const rrU = correlation(rValsU, rResid);
            console.log(`Rankin3·u:        |r| = ${Math.abs(rrU).toFixed(4)}`);
            
            const rValsP = rankinData.map(d => d.Rankin3 * d.p);
            const rrP = correlation(rValsP, rResid);
            console.log(`Rankin3·p:        |r| = ${Math.abs(rrP).toFixed(4)}`);
        }
    }
    
    // ─── Stepwise with full data ─────────────────────────────────────────────
    console.log('\n========================================');
    console.log('STEPWISE ADDITION (134 primes, 35 base → 99 dof)');
    console.log('========================================');
    
    const allCandidates = [];
    for (const field of g2Fields) {
        allCandidates.push({ name: field, fn: d => d[field] });
        allCandidates.push({ name: `${field}·u`, fn: d => d[field] * d.u });
        allCandidates.push({ name: `${field}·p`, fn: d => d[field] * d.p });
        allCandidates.push({ name: `${field}·u²`, fn: d => d[field] * d.u * d.u });
    }
    
    let curX = validData.map(d => modelB(d));
    let curResid = maxResid;
    const used = new Set();
    
    console.log(`Starting max|resid| = ${curResid.toFixed(2)}`);
    
    for (let step = 0; step < 15; step++) {
        let bestName = null, bestNewResid = Infinity;
        let bestVals = null;
        
        for (const cand of allCandidates) {
            if (used.has(cand.name)) continue;
            const vals = validData.map(cand.fn);
            if (vals.some(v => isNaN(v) || !isFinite(v))) continue;
            
            const tryX = curX.map((row, i) => [...row, vals[i]]);
            const tryFit = regression(y, tryX);
            const tryMax = Math.max(...tryFit.resid.map(Math.abs));
            if (tryMax < bestNewResid) {
                bestNewResid = tryMax;
                bestName = cand.name;
                bestVals = vals;
            }
        }
        
        if (!bestName || bestNewResid >= curResid - 1) break;
        
        const improvement = ((curResid - bestNewResid) / curResid * 100).toFixed(1);
        const nParams = 35 + step + 1;
        const dof = validData.length - nParams;
        console.log(`Step ${step+1}: +${bestName.padEnd(25)} max|resid| = ${bestNewResid.toFixed(2)} (${improvement}%, ${nParams} params, ${dof} dof)`);
        
        used.add(bestName);
        curX = curX.map((row, i) => [...row, bestVals[i]]);
        curResid = bestNewResid;
    }
    
    // Report final model
    const finalFit = regression(y, curX);
    const finalResid = finalFit.resid;
    const finalMax = Math.max(...finalResid.map(Math.abs));
    const finalRms = Math.sqrt(finalResid.reduce((s,r) => s+r*r, 0) / validData.length);
    console.log(`\nFinal: max|resid| = ${finalMax.toFixed(2)}, RMS = ${finalRms.toFixed(2)}, params = ${35 + used.size}`);
    
    // Growth exponent of final model
    const fPts = validData.map((d, i) => ({
        logP: Math.log(d.p),
        logR: Math.log(Math.max(1, Math.abs(finalResid[i])))
    }));
    const fn = fPts.length;
    const fxm = fPts.reduce((s,p) => s + p.logP, 0) / fn;
    const fym = fPts.reduce((s,p) => s + p.logR, 0) / fn;
    let fsxy = 0, fsxx = 0;
    for (const p of fPts) { fsxy += (p.logP - fxm) * (p.logR - fym); fsxx += (p.logP - fxm) ** 2; }
    console.log(`Final residual growth: ~ p^${(fsxy/fsxx).toFixed(2)}`);
    
    // Show top residuals
    const sortedResid = validData.map((d, i) => ({ p: d.p, r: finalResid[i] }))
        .sort((a, b) => Math.abs(b.r) - Math.abs(a.r));
    console.log('\nTop 10 residuals:');
    for (const { p, r } of sortedResid.slice(0, 10)) {
        console.log(`  p=${p}: ${r.toFixed(2)}`);
    }
    
    console.log('\nDONE.');
}

main();
