/**
 * exp16e_parsimonious.js — Find the most parsimonious model
 * ===========================================================
 * 
 * From exp16d we learned:
 *  - With 34 features for 38 primes we get max|resid|≈20, but this is overfit
 *  - The most impactful single features were cross-products
 *  
 * Strategy: 
 *  1. Fix a compact base model (poly in p,u)
 *  2. Add features one-by-one
 *  3. Track how max|resid| scales with p
 *  4. Focus on features where the coefficient is physically meaningful
 *  5. Use leave-one-out cross-validation to avoid overfitting
 */

const fs = require('fs');

const c7ext = JSON.parse(fs.readFileSync('c7_extended.json', 'utf8'));
const w5raw = JSON.parse(fs.readFileSync('exp16_w5_candidates.json', 'utf8'));

// w5 data may now be the output object from exp16d. Handle both formats.
let w5data;
if (Array.isArray(w5raw)) {
    w5data = w5raw;
} else {
    w5data = w5raw.candidateInvariants || w5raw.data;
}
const w5map = {}; for (const r of w5data) w5map[r.p] = r;

const data = [];
for (const {p, c7, u} of c7ext) {
    const w = w5map[p];
    if (!w) continue;
    data.push({
        p, c7, u,
        c5: w.c5,
        invA: w.invA, invB: w.invB, invC: w.invC,
        T_sym3: w.T_sym3, T_sym3_all: w.T_sym3_all,
        T_sym3_pure: w.T_sym3_pure, T_sym3_pure_all: w.T_sym3_pure_all,
        T_triple: w.T_triple, T_sym3_2d: w.T_sym3_2d,
        T_mixed: w.T_mixed, T_g2: w.T_g2, T_g2_all: w.T_g2_all,
    });
}
console.log('Data: ' + data.length + ' primes');

function regression(y, X, names) {
    const n = y.length, k = X[0].length;
    if (k >= n - 1) return null;
    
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
        let pred = 0; for (let j = 0; j < k; j++) pred += X[r][j] * beta[j];
        return yi - pred;
    });
    const maxResid = Math.max(...resid.map(Math.abs));
    const ssRes = resid.reduce((s, r) => s + r * r, 0);
    const yMean = y.reduce((a,b) => a+b)/n;
    const ssTot = y.reduce((s, yi) => s + (yi - yMean) ** 2, 0);
    return { beta, resid, maxResid, R2: 1 - ssRes/ssTot, names, ssRes };
}

function loocv(y, X) {
    // Leave-one-out cross-validation
    const n = y.length;
    let maxPredErr = 0;
    for (let hold = 0; hold < n; hold++) {
        const yTrain = y.filter((_, i) => i !== hold);
        const XTrain = X.filter((_, i) => i !== hold);
        const fit = regression(yTrain, XTrain, []);
        if (!fit) return Infinity;
        // Predict held-out
        let pred = 0;
        for (let j = 0; j < X[0].length; j++) pred += X[hold][j] * fit.beta[j];
        const err = Math.abs(y[hold] - pred);
        maxPredErr = Math.max(maxPredErr, err);
    }
    return maxPredErr;
}

const y = data.map(d => d.c7);

// Define all features
const featureList = [
    // Polynomial base
    {name: '1', fn: d => 1},
    {name: 'p', fn: d => d.p},
    {name: 'p²', fn: d => d.p**2},
    {name: 'p³', fn: d => d.p**3},
    {name: 'u', fn: d => d.u},
    {name: 'u²', fn: d => d.u**2},
    {name: 'pu', fn: d => d.p*d.u},
    {name: 'p²u', fn: d => d.p**2*d.u},
    {name: 'pu²', fn: d => d.p*d.u**2},
    // c5 terms
    {name: 'c5', fn: d => d.c5},
    {name: 'c5·p', fn: d => d.c5*d.p},
    {name: 'c5·u', fn: d => d.c5*d.u},
    // Curve invariants
    {name: 'invA', fn: d => d.invA},
    {name: 'invA·p', fn: d => d.invA*d.p},
    {name: 'invB', fn: d => d.invB},
    {name: 'invB·p', fn: d => d.invB*d.p},
    {name: 'invC', fn: d => d.invC},
    {name: 'invC·p', fn: d => d.invC*d.p},
    // W5 candidates - linear
    {name: 'T_sym3', fn: d => d.T_sym3},
    {name: 'T_sym3·p', fn: d => d.T_sym3*d.p},
    {name: 'T_sym3·u', fn: d => d.T_sym3*d.u},
    {name: 'T_sym3_all', fn: d => d.T_sym3_all},
    {name: 'T_sym3_all·p', fn: d => d.T_sym3_all*d.p},
    {name: 'T_sym3_all·u', fn: d => d.T_sym3_all*d.u},
    {name: 'T_sym3_pure', fn: d => d.T_sym3_pure},
    {name: 'T_sym3_pure·p', fn: d => d.T_sym3_pure*d.p},
    {name: 'T_sym3_pure·u', fn: d => d.T_sym3_pure*d.u},
    {name: 'T_sym3_pure_all', fn: d => d.T_sym3_pure_all},
    {name: 'T_sym3_pure_all·p', fn: d => d.T_sym3_pure_all*d.p},
    {name: 'T_sym3_pure_all·u', fn: d => d.T_sym3_pure_all*d.u},
    {name: 'T_sym3_pure_all·pu', fn: d => d.T_sym3_pure_all*d.p*d.u},
    {name: 'T_triple', fn: d => d.T_triple},
    {name: 'T_triple·p', fn: d => d.T_triple*d.p},
    {name: 'T_triple·u', fn: d => d.T_triple*d.u},
    {name: 'T_sym3_2d', fn: d => d.T_sym3_2d},
    {name: 'T_sym3_2d·p', fn: d => d.T_sym3_2d*d.p},
    {name: 'T_sym3_2d·u', fn: d => d.T_sym3_2d*d.u},
    {name: 'T_mixed', fn: d => d.T_mixed},
    {name: 'T_mixed·p', fn: d => d.T_mixed*d.p},
    {name: 'T_mixed·u', fn: d => d.T_mixed*d.u},
    {name: 'T_g2', fn: d => d.T_g2},
    {name: 'T_g2·p', fn: d => d.T_g2*d.p},
    {name: 'T_g2·u', fn: d => d.T_g2*d.u},
    {name: 'T_g2_all', fn: d => d.T_g2_all},
    {name: 'T_g2_all·p', fn: d => d.T_g2_all*d.p},
    {name: 'T_g2_all·u', fn: d => d.T_g2_all*d.u},
];

// Forward stepwise with LOOCV
console.log('\n=== FORWARD STEPWISE WITH LOOCV ===');
const startNames = ['1', 'p', 'p²', 'p³', 'u', 'u²', 'pu', 'p²u', 'pu²'];
let stepNames = [...startNames];
let stepFns = startNames.map(n => featureList.find(f => f.name === n));
let stepX = data.map(d => stepFns.map(f => f.fn(d)));
let stepFit = regression(y, stepX, stepNames);
let trainResid = stepFit.maxResid;
let cvResid = loocv(y, stepX);
const usedSet = new Set(startNames);

console.log('Base: train_max=' + trainResid.toFixed(2) + ', LOOCV_max=' + cvResid.toFixed(2));

for (let step = 0; step < 20; step++) {
    if (stepNames.length >= data.length - 5) break; // keep DoF
    
    let bestFeat = null, bestTrainResid = Infinity, bestCVResid = Infinity;
    
    for (const feat of featureList) {
        if (usedSet.has(feat.name)) continue;
        const tryX = data.map((d, i) => [...stepX[i], feat.fn(d)]);
        const tryFit = regression(y, tryX, [...stepNames, feat.name]);
        if (!tryFit || tryFit.R2 < 0) continue;
        
        // Use training residual for selection (faster than LOOCV for every candidate)
        if (tryFit.maxResid < bestTrainResid) {
            bestTrainResid = tryFit.maxResid;
            bestFeat = feat;
        }
    }
    
    if (!bestFeat || bestTrainResid >= trainResid - 0.5) break;
    
    // Compute LOOCV for the best candidate
    const newX = data.map((d, i) => [...stepX[i], bestFeat.fn(d)]);
    const newCV = loocv(y, newX);
    
    const pct = ((trainResid - bestTrainResid) / trainResid * 100).toFixed(1);
    console.log('Step ' + (step+1) + ': +' + bestFeat.name.padEnd(30) + 
                ' train=' + bestTrainResid.toFixed(2).padStart(10) +
                ' LOOCV=' + newCV.toFixed(2).padStart(10) +
                ' (' + pct + '%)');
    
    // Only accept if LOOCV doesn't blow up
    if (newCV > cvResid * 3 && newCV > 50000) {
        console.log('  -> REJECTED (LOOCV degraded)');
        usedSet.add(bestFeat.name); // skip in future
        continue;
    }
    
    usedSet.add(bestFeat.name);
    stepNames.push(bestFeat.name);
    stepFns.push(bestFeat);
    stepX = newX;
    trainResid = bestTrainResid;
    cvResid = newCV;
}

console.log('\n=== FINAL MODEL (' + stepNames.length + ' features, ' + data.length + ' primes) ===');
const finalFit = regression(y, stepX, stepNames);
console.log('R² = ' + finalFit.R2.toFixed(12));
console.log('max|resid| = ' + finalFit.maxResid.toFixed(4));
console.log('LOOCV max = ' + cvResid.toFixed(4));
console.log('RMS = ' + Math.sqrt(finalFit.ssRes/data.length).toFixed(4));

console.log('\nSelected features: ' + stepNames.join(', '));
console.log('\nCoefficients:');
for (let i = 0; i < stepNames.length; i++) {
    if (Math.abs(finalFit.beta[i]) > 1e-14) {
        const v = finalFit.beta[i];
        // Check simple rational numbers
        let best = '';
        for (const d of [1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,48,56,64,96,112,120,128]) {
            if (Math.abs(v*d - Math.round(v*d)) < 0.005 * Math.max(1, Math.abs(v*d))) {
                best = Math.round(v*d) + '/' + d;
                break;
            }
        }
        console.log('  ' + stepNames[i].padEnd(30) + ' = ' + v.toExponential(8) + (best ? '  ≈ ' + best : ''));
    }
}

// Print residuals
console.log('\nResiduals:');
for (let i = 0; i < data.length; i++) {
    console.log('  p=' + data[i].p + ': ' + finalFit.resid[i].toFixed(4));
}

// Check if residuals are 0 mod some number
console.log('\nResidual modular analysis:');
for (const mod of [7, 14, 21, 42]) {
    const allInt = data.every((d, i) => Math.abs(finalFit.resid[i] % mod) < 0.5 || Math.abs(finalFit.resid[i] % mod - mod) < 0.5);
    if (allInt) console.log('  All residuals ≡ 0 (mod ' + mod + ')!');
}

// Check: what if c7 values are all divisible by some number?
console.log('\nDivisibility of c7 values:');
for (const d of [3, 6, 7, 14, 21, 42]) {
    const count = data.filter(r => r.c7 % d === 0).length;
    console.log('  c7 ≡ 0 (mod ' + d + '): ' + count + '/' + data.length);
}

// Analyze residual correlation with individual candidate values
console.log('\nResidual correlations with W5 candidates:');
const rVals = finalFit.resid;
const rMean = rVals.reduce((a,b)=>a+b)/rVals.length;
for (const feat of featureList) {
    if (usedSet.has(feat.name)) continue;
    const vals = data.map(d => feat.fn(d));
    const vMean = vals.reduce((a,b)=>a+b)/vals.length;
    let cov=0, vv=0, rr=0;
    for (let i = 0; i < data.length; i++) {
        cov += (vals[i]-vMean)*(rVals[i]-rMean);
        vv += (vals[i]-vMean)**2;
        rr += (rVals[i]-rMean)**2;
    }
    const cor = cov / Math.sqrt(vv*rr);
    if (Math.abs(cor) > 0.25) {
        console.log('  ' + feat.name.padEnd(30) + ' r=' + cor.toFixed(4));
    }
}

console.log('\nDONE.');
