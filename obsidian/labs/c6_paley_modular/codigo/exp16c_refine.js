/**
 * exp16c_refine.js — Refine the model with more terms & try integer fit
 * ======================================================================
 * 
 * Key findings from exp16b:
 *  - T_sym3_2d·u is very significant (97% improvement)
 *  - T_g2 is very significant (98.5% improvement after T_sym3_2d·u)
 *  - T_g2_all·u brings it to ~376
 *  
 * Now: add more polynomial multipliers, try additional features,
 * and search for the missing pieces to get residual < 1.
 */

const fs = require('fs');

const c7ext = JSON.parse(fs.readFileSync('c7_extended.json', 'utf8'));
const w5data = JSON.parse(fs.readFileSync('exp16_w5_candidates.json', 'utf8'));
const c6data = JSON.parse(fs.readFileSync('c6_data_corrected.json', 'utf8'));
const c7full = JSON.parse(fs.readFileSync('c7_full_data.json', 'utf8'));

const c6map = {}; for (const r of c6data) c6map[r.p] = r;
const c7fmap = {}; for (const r of c7full) c7fmap[r.p] = r;
const w5map = {}; for (const r of w5data) w5map[r.p] = r;

const data = [];
for (const {p, c7, u} of c7ext) {
    const c6 = c6map[p]; const w5 = w5map[p];
    if (!c6 || !w5) continue;
    
    data.push({
        p, c7, u,
        T5: c6.T5,
        a: c6.a, b: c6.b,
        c5: w5.c5,
        invA: w5.invA, invB: w5.invB, invC: w5.invC, invD: w5.invD,
        T_sym3: w5.T_sym3,
        T_sym3_all: w5.T_sym3_all,
        T_sym3_pure: w5.T_sym3_pure,
        T_sym3_pure_all: w5.T_sym3_pure_all,
        T_triple: w5.T_triple,
        T_sym3_2d: w5.T_sym3_2d,
        T_mixed: w5.T_mixed,
        T_g2: w5.T_g2,
        T_g2_all: w5.T_g2_all,
    });
}

console.log(`Data: ${data.length} primes`);

function regression(y, X, names) {
    const n = y.length, k = X[0].length;
    const XtX = Array.from({length: k}, () => new Float64Array(k));
    const Xty = new Float64Array(k);
    
    for (let i = 0; i < k; i++) {
        for (let j = 0; j <= i; j++) {
            let s = 0;
            for (let r = 0; r < n; r++) s += X[r][i] * X[r][j];
            XtX[i][j] = s; XtX[j][i] = s;
        }
        let s = 0;
        for (let r = 0; r < n; r++) s += X[r][i] * y[r];
        Xty[i] = s;
    }
    
    const A = Array.from({length: k}, (_, i) => [...XtX[i], Xty[i]]);
    
    for (let col = 0; col < k; col++) {
        let maxVal = 0, maxRow = col;
        for (let row = col; row < k; row++) {
            if (Math.abs(A[row][col]) > maxVal) { maxVal = Math.abs(A[row][col]); maxRow = row; }
        }
        if (maxVal < 1e-14) { A[col][col] = 0; A[col][k] = 0; continue; }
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
        let pred = 0;
        for (let j = 0; j < k; j++) pred += X[r][j] * beta[j];
        return yi - pred;
    });
    const maxResid = Math.max(...resid.map(Math.abs));
    const ssRes = resid.reduce((s, r) => s + r * r, 0);
    const yMean = y.reduce((a,b) => a+b)/n;
    const ssTot = y.reduce((s, yi) => s + (yi - yMean) ** 2, 0);
    const R2 = 1 - ssRes / ssTot;
    
    return { beta, resid, maxResid, R2, names, ssRes };
}

const y = data.map(d => d.c7);

// Build a rich base with polynomial and known features
function buildFeatures(d) {
    const {p, u, c5, T5, invA, invB, invC, invD} = d;
    const feats = {
        '1': 1, 'p': p, 'p²': p*p, 'p³': p*p*p,
        'u': u, 'u²': u*u, 'pu': p*u, 'p²u': p*p*u, 'pu²': p*u*u,
        'c5': c5, 'c5·p': c5*p, 'c5·u': c5*u,
        'T5': T5, 'T5·p': T5*p, 'T5·u': T5*u,
        'invA': invA, 'invA·p': invA*p,
        'invB': invB, 'invB·p': invB*p,
        'invC': invC, 'invC·p': invC*p,
        'invD': invD, 'invD·p': invD*p,
    };
    return feats;
}

const baseFeats = data.map(buildFeatures);
const baseNames = Object.keys(baseFeats[0]);
const Xbase = data.map((d, i) => baseNames.map(n => baseFeats[i][n]));
const baseFit = regression(y, Xbase, baseNames);
console.log(`Base model: max|resid|=${baseFit.maxResid.toFixed(2)}, R²=${baseFit.R2.toFixed(10)}`);

// All candidate features with various polynomial multipliers
const candFeatures = [];
const allInvariants = ['T_sym3', 'T_sym3_all', 'T_sym3_pure', 'T_sym3_pure_all',
                       'T_triple', 'T_sym3_2d', 'T_mixed', 'T_g2', 'T_g2_all'];
const polyMults = [
    {name: '', fn: (d,v) => v},
    {name: '·p', fn: (d,v) => v*d.p},
    {name: '·u', fn: (d,v) => v*d.u},
    {name: '·p²', fn: (d,v) => v*d.p*d.p},
    {name: '·pu', fn: (d,v) => v*d.p*d.u},
    {name: '·u²', fn: (d,v) => v*d.u*d.u},
];

for (const inv of allInvariants) {
    for (const pm of polyMults) {
        candFeatures.push({
            name: inv + pm.name,
            fn: d => pm.fn(d, d[inv])
        });
    }
}

// Also add cross-products between invariants
const crossPairs = [
    ['T_g2', 'T5'], ['T_g2', 'invA'], ['T_g2', 'c5'],
    ['T_g2_all', 'T5'], ['T_g2_all', 'invA'],
    ['T_sym3', 'T5'], ['T_sym3', 'invA'],
    ['T_sym3_2d', 'c5'], ['T_sym3_2d', 'invA'],
    ['T_triple', 'T5'],
    ['invA', 'T5'], ['invB', 'T5'], ['invC', 'T5'],
    ['invA', 'invB'], ['invA', 'invC'],
    ['invA²', ''], ['invB²', ''], ['invC²', ''],
    ['c5²', ''], ['T5²', ''],
];

for (const [k1, k2] of crossPairs) {
    if (k1.endsWith('²')) {
        const base = k1.slice(0, -1);
        candFeatures.push({
            name: k1,
            fn: d => d[base] * d[base]
        });
    } else if (k2) {
        candFeatures.push({
            name: `${k1}·${k2}`,
            fn: d => d[k1] * d[k2]
        });
    }
}

// Forward stepwise
console.log('\n=== GREEDY FORWARD STEPWISE ===');
let stepNames = [...baseNames];
let stepX = Xbase.map(row => [...row]);
let bestResid = baseFit.maxResid;
const usedSet = new Set();

for (let step = 0; step < 20; step++) {
    let bestFeat = null, bestNewResid = Infinity, bestFit2 = null;
    
    for (const feat of candFeatures) {
        if (usedSet.has(feat.name)) continue;
        try {
            const tryX = data.map((d, i) => [...stepX[i], feat.fn(d)]);
            const tryFit = regression(y, tryX, [...stepNames, feat.name]);
            if (tryFit.maxResid < bestNewResid && tryFit.R2 > 0) {
                bestNewResid = tryFit.maxResid;
                bestFeat = feat;
                bestFit2 = tryFit;
            }
        } catch(e) {}
    }
    
    if (!bestFeat || bestNewResid >= bestResid - 0.01) {
        console.log(`No improvement at step ${step+1}`);
        break;
    }
    
    const pct = ((bestResid - bestNewResid) / bestResid * 100).toFixed(1);
    console.log(`Step ${step+1}: +${bestFeat.name.padEnd(25)} max|resid|=${bestNewResid.toFixed(2).padStart(12)} (${pct}% ↓)`);
    
    usedSet.add(bestFeat.name);
    stepNames.push(bestFeat.name);
    stepX = data.map((d, i) => [...stepX[i], bestFeat.fn(d)]);
    bestResid = bestNewResid;
    
    if (bestResid < 1) {
        console.log('\n!!! EXACT FORMULA FOUND !!!');
        break;
    }
}

const finalFit = regression(y, stepX, stepNames);
console.log(`\nFinal: max|resid|=${finalFit.maxResid.toFixed(4)}, R²=${finalFit.R2.toFixed(12)}`);
console.log(`Added features: ${[...usedSet].join(', ')}`);

// Show coefficients
console.log('\nCoefficients:');
for (let i = 0; i < stepNames.length; i++) {
    if (Math.abs(finalFit.beta[i]) > 1e-12) {
        console.log(`  ${stepNames[i].padEnd(25)} = ${finalFit.beta[i].toExponential(10)}`);
    }
}

// Show all residuals
console.log('\nAll residuals:');
for (let i = 0; i < data.length; i++) {
    console.log(`  p=${data[i].p}: resid=${finalFit.resid[i].toFixed(4)}`);
}

// Check if residuals are close to integers or simple fractions
console.log('\nResidual analysis:');
const residuals = finalFit.resid;
console.log(`  max = ${Math.max(...residuals).toFixed(4)}`);
console.log(`  min = ${Math.min(...residuals).toFixed(4)}`);
console.log(`  mean = ${(residuals.reduce((a,b) => a+b)/residuals.length).toFixed(4)}`);
console.log(`  stdev = ${Math.sqrt(residuals.reduce((s,r) => s + r*r, 0)/residuals.length).toFixed(4)}`);

// Check if residuals correlate with any remaining features
console.log('\nCorrelation of residuals with remaining features:');
for (const feat of candFeatures) {
    if (usedSet.has(feat.name)) continue;
    const vals = data.map(d => feat.fn(d));
    const vMean = vals.reduce((a,b) => a+b) / vals.length;
    const rMean = residuals.reduce((a,b) => a+b) / residuals.length;
    let cov = 0, varV = 0, varR = 0;
    for (let i = 0; i < data.length; i++) {
        cov += (vals[i] - vMean) * (residuals[i] - rMean);
        varV += (vals[i] - vMean) ** 2;
        varR += (residuals[i] - rMean) ** 2;
    }
    const corr = cov / Math.sqrt(varV * varR);
    if (Math.abs(corr) > 0.3) {
        console.log(`  ${feat.name.padEnd(30)} r=${corr.toFixed(4)}`);
    }
}

// Check residuals vs p scaling
console.log('\n|resid|/p^k:');
for (const d of data) {
    const r = Math.abs(finalFit.resid[data.indexOf(d)]);
    console.log(`  p=${d.p}: |r|=${r.toFixed(2)}, |r|/p=${(r/d.p).toFixed(4)}, |r|/p^0.5=${(r/Math.sqrt(d.p)).toFixed(4)}, |r|/p^1.5=${(r/Math.pow(d.p,1.5)).toFixed(6)}`);
}

console.log('\nDONE.');
