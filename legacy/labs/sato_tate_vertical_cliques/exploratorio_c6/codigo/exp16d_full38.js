/**
 * exp16d_full38.js — Full regression on all 38 primes
 * =====================================================
 * 
 * Key relations discovered:
 *   invD = -2u (redundant)
 *   T_sym3_all = T7 (cubed Frobenius over all v with chi-prefix)
 *   
 * All 38 primes have: p, u, c7, c5, invA, invB, invC, and all W5 candidates.
 * We can also compute T5 = invA + (p-3) - adjustment, but let me use what we have.
 * 
 * Actually: T5 from c6_data = M2_twisted + (p-3). But M2_twisted = Σ_{x<y} χ(x)χ(x-1)χ(y)χ(y-1)χ(x-y)
 * For x,y ∈ V: all χ factors are 1 except χ(x-y). So T5_over_V = Σ_{x<y in V} χ(x-y).
 * And c5 = # pairs in V that are adjacent = # {x<y in V: χ(x-y)=1}
 * So: T5_over_V = c5 - (|V|*(|V|-1)/2 - c5) = 2*c5 - |V|*(|V|-1)/2
 * (c5 counts pairs with χ(x-y)=1; non-c5 pairs contribute -1; total = c5 - (total-c5) = 2c5-total)
 * 
 * Wait, T5 in the data is M2_twisted (TWO free variables), not THREE.
 * And c5 counts 3-cliques in V (THREE vertices x<y<z all mutually adjacent).
 * So c5 and T5 are different things.
 * 
 * Let me just use the features I already computed in exp16.
 */

const fs = require('fs');

const c7ext = JSON.parse(fs.readFileSync('c7_extended.json', 'utf8'));
const w5data = JSON.parse(fs.readFileSync('exp16_w5_candidates.json', 'utf8'));
const w5map = {}; for (const r of w5data) w5map[r.p] = r;

// Merge: only use features available for ALL 38 primes
const data = [];
for (const {p, c7, u} of c7ext) {
    const w = w5map[p];
    if (!w) { console.log('Missing w5 for p=' + p); continue; }
    
    // Compute T5_V = Σ_{x<y in V} χ(x-y) from c5 and eligible count
    // Actually I need the M2_twisted style. Let me compute it.
    // We have: invA = Σ_{v∈V} a_p(E_{0,1,v}), invD = -2u
    // We need T5 = Σ_{x<y ∈ {2,...,p-1}} χ(x)χ(x-1)χ(y)χ(y-1)χ(x-y) = M2_twisted
    // This sums over ALL pairs, not just V pairs.
    // For x,y ∈ V: prefix = 1 since χ(x)=χ(x-1)=χ(y)=χ(y-1)=1 for eligible
    // But T5 includes non-eligible pairs too!
    // So I can't derive T5 from c5 alone.
    
    // However, invD = Σ_v χ(v)χ(v-1)·a_p(E_{0,1,v}) over ALL v ∈ {2,...,p-1}
    // And invD = -2u, so this is known.
    
    // For T5: I need to compute it separately OR use a proxy.
    // Actually in the exp16c regression, invD·p had near-zero coefficient and
    // T5 terms had relatively small coefficients. Let me try WITHOUT T5.
    
    data.push({
        p, c7, u,
        a: w.a, b: w.b,
        c5: w.c5,
        eligible: w.eligible,
        invA: w.invA, invB: w.invB, invC: w.invC,
        // W5 candidates
        T_sym3: w.T_sym3,
        T_sym3_all: w.T_sym3_all,
        T_sym3_pure: w.T_sym3_pure,
        T_sym3_pure_all: w.T_sym3_pure_all,
        T_triple: w.T_triple,
        T_sym3_2d: w.T_sym3_2d,
        T_mixed: w.T_mixed,
        T_g2: w.T_g2,
        T_g2_all: w.T_g2_all,
    });
}

console.log('Data: ' + data.length + ' primes (p=' + data[0].p + ' to ' + data[data.length-1].p + ')');

function regression(y, X, names) {
    const n = y.length, k = X[0].length;
    if (k >= n) return { beta: [], resid: y, maxResid: 1e18, R2: -1, names, ssRes: 1e36 };
    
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
    const R2 = 1 - ssRes / ssTot;
    return { beta, resid, maxResid, R2, names, ssRes };
}

const y = data.map(d => d.c7);

// Build comprehensive feature set
const allFeatures = [];

// Base polynomial features
const baseMakers = [
    {name: '1', fn: d => 1}, {name: 'p', fn: d => d.p}, {name: 'p²', fn: d => d.p**2},
    {name: 'p³', fn: d => d.p**3}, {name: 'p⁴', fn: d => d.p**4},
    {name: 'u', fn: d => d.u}, {name: 'u²', fn: d => d.u**2},
    {name: 'pu', fn: d => d.p*d.u}, {name: 'p²u', fn: d => d.p**2*d.u},
    {name: 'pu²', fn: d => d.p*d.u**2}, {name: 'p³u', fn: d => d.p**3*d.u},
    {name: 'u³', fn: d => d.u**3}, {name: 'p²u²', fn: d => d.p**2*d.u**2},
    {name: 'pu³', fn: d => d.p*d.u**3},
];

// c5 with poly multipliers
const c5Makers = [
    {name: 'c5', fn: d => d.c5}, {name: 'c5·p', fn: d => d.c5*d.p},
    {name: 'c5·u', fn: d => d.c5*d.u}, {name: 'c5·p²', fn: d => d.c5*d.p**2},
    {name: 'c5·pu', fn: d => d.c5*d.p*d.u}, {name: 'c5·u²', fn: d => d.c5*d.u**2},
];

// Curve invariants with poly multipliers
const invMakers = [];
for (const inv of ['invA', 'invB', 'invC']) {
    invMakers.push({name: inv, fn: d => d[inv]});
    invMakers.push({name: inv+'·p', fn: d => d[inv]*d.p});
    invMakers.push({name: inv+'·u', fn: d => d[inv]*d.u});
    invMakers.push({name: inv+'·p²', fn: d => d[inv]*d.p**2});
    invMakers.push({name: inv+'·pu', fn: d => d[inv]*d.p*d.u});
}

// W5 candidate features with poly multipliers  
const w5Makers = [];
const w5Keys = ['T_sym3', 'T_sym3_all', 'T_sym3_pure', 'T_sym3_pure_all',
                'T_triple', 'T_sym3_2d', 'T_mixed', 'T_g2', 'T_g2_all'];
for (const key of w5Keys) {
    w5Makers.push({name: key, fn: d => d[key]});
    w5Makers.push({name: key+'·p', fn: d => d[key]*d.p});
    w5Makers.push({name: key+'·u', fn: d => d[key]*d.u});
    w5Makers.push({name: key+'·p²', fn: d => d[key]*d.p**2});
    w5Makers.push({name: key+'·pu', fn: d => d[key]*d.p*d.u});
    w5Makers.push({name: key+'·u²', fn: d => d[key]*d.u**2});
}

// Cross-products
const crossMakers = [];
for (const k1 of ['invA', 'invB', 'invC']) {
    for (const k2 of w5Keys) {
        crossMakers.push({name: k1+'·'+k2, fn: d => d[k1]*d[k2]});
    }
}
for (let i = 0; i < w5Keys.length; i++) {
    for (let j = i+1; j < w5Keys.length; j++) {
        crossMakers.push({name: w5Keys[i]+'·'+w5Keys[j], fn: d => d[w5Keys[i]]*d[w5Keys[j]]});
    }
}
// Squared terms
for (const key of ['invA', 'invB', 'invC', 'c5', ...w5Keys]) {
    crossMakers.push({name: key+'²', fn: d => d[key]**2});
}

allFeatures.push(...baseMakers, ...c5Makers, ...invMakers, ...w5Makers, ...crossMakers);
console.log('Total candidate features: ' + allFeatures.length);

// Forward stepwise
console.log('\n=== GREEDY FORWARD STEPWISE (all 38 primes) ===');

// Start with a minimal base
const startNames = ['1', 'p', 'p²', 'p³', 'u', 'u²', 'pu', 'p²u', 'pu²'];
let stepNames = [...startNames];
let stepX = data.map(d => startNames.map(n => baseMakers.find(f=>f.name===n).fn(d)));
let stepFit = regression(y, stepX, stepNames);
let bestResid = stepFit.maxResid;
const usedSet = new Set(startNames);

console.log('Start: max|resid|=' + bestResid.toFixed(2));

for (let step = 0; step < 25; step++) {
    let bestFeat = null, bestNewResid = Infinity, bestFit2 = null;
    
    for (const feat of allFeatures) {
        if (usedSet.has(feat.name)) continue;
        if (stepNames.length + 1 >= data.length - 2) break; // leave degrees of freedom
        
        const tryNames = [...stepNames, feat.name];
        const tryX = data.map((d, i) => [...stepX[i], feat.fn(d)]);
        try {
            const tryFit = regression(y, tryX, tryNames);
            if (tryFit.R2 > 0 && tryFit.maxResid < bestNewResid) {
                bestNewResid = tryFit.maxResid;
                bestFeat = feat;
                bestFit2 = tryFit;
            }
        } catch(e) {}
    }
    
    if (!bestFeat || bestNewResid >= bestResid - 0.01) {
        console.log('No improvement at step ' + (step+1));
        break;
    }
    
    const pct = ((bestResid - bestNewResid) / bestResid * 100).toFixed(1);
    console.log('Step ' + (step+1) + ': +' + bestFeat.name.padEnd(30) + ' max|resid|=' + 
                bestNewResid.toFixed(2).padStart(12) + ' (' + pct + '% down)');
    
    usedSet.add(bestFeat.name);
    stepNames.push(bestFeat.name);
    stepX = data.map((d, i) => [...stepX[i], bestFeat.fn(d)]);
    bestResid = bestNewResid;
    
    if (bestResid < 1) {
        console.log('\n>>> EXACT FORMULA FOUND! <<<');
        break;
    }
}

const finalFit = regression(y, stepX, stepNames);
console.log('\n=== FINAL MODEL ===');
console.log('Features: ' + stepNames.length + '/' + data.length + ' primes');
console.log('R² = ' + finalFit.R2.toFixed(12));
console.log('max|resid| = ' + finalFit.maxResid.toFixed(6));
console.log('RMS resid = ' + Math.sqrt(finalFit.ssRes / data.length).toFixed(6));

console.log('\nCoefficients:');
for (let i = 0; i < stepNames.length; i++) {
    if (Math.abs(finalFit.beta[i]) > 1e-14) {
        const val = finalFit.beta[i];
        const nice = Math.abs(val - Math.round(val)) < 0.01 ? ' ≈ ' + Math.round(val) : '';
        // Check common fractions
        let frac = '';
        for (const d of [1,2,3,4,5,6,7,8,10,12,16,24,32,48,64,96,120,128]) {
            if (Math.abs(val * d - Math.round(val * d)) < 0.02) {
                frac = ' ≈ ' + Math.round(val * d) + '/' + d;
                break;
            }
        }
        console.log('  ' + stepNames[i].padEnd(30) + ' = ' + val.toExponential(10) + nice + frac);
    }
}

// All residuals
console.log('\nAll residuals:');
for (let i = 0; i < data.length; i++) {
    const r = finalFit.resid[i];
    console.log('  p=' + data[i].p + ': ' + r.toFixed(6) + 
                (Math.abs(r) > 100 ? ' *** LARGE ***' : ''));
}

// Growth analysis
console.log('\nResidual growth analysis:');
for (const exp of [0, 0.5, 0.79, 1, 1.5]) {
    const scaled = data.map((d, i) => Math.abs(finalFit.resid[i]) / Math.pow(d.p, exp));
    const maxS = Math.max(...scaled);
    const meanS = scaled.reduce((a,b) => a+b) / scaled.length;
    console.log('  |r|/p^' + exp + ': max=' + maxS.toFixed(6) + ', mean=' + meanS.toFixed(6));
}

// Save final results
const output = {
    model: {
        features: stepNames,
        coefficients: Object.fromEntries(stepNames.map((n, i) => [n, finalFit.beta[i]])),
        R2: finalFit.R2,
        maxResid: finalFit.maxResid,
        rmsResid: Math.sqrt(finalFit.ssRes / data.length),
        nPrimes: data.length,
    },
    data: data.map((d, i) => ({
        p: d.p, c7: d.c7, u: d.u,
        predicted: d.c7 - finalFit.resid[i],
        residual: finalFit.resid[i],
    })),
    candidateInvariants: data.map(d => ({
        p: d.p,
        c5: d.c5, invA: d.invA, invB: d.invB, invC: d.invC,
        T_sym3: d.T_sym3, T_sym3_all: d.T_sym3_all,
        T_sym3_pure: d.T_sym3_pure, T_sym3_pure_all: d.T_sym3_pure_all,
        T_triple: d.T_triple, T_sym3_2d: d.T_sym3_2d,
        T_mixed: d.T_mixed, T_g2: d.T_g2, T_g2_all: d.T_g2_all,
    })),
};

fs.writeFileSync('exp16_w5_candidates.json', JSON.stringify(output, null, 2));
console.log('\nSaved to exp16_w5_candidates.json');
console.log('DONE.');
