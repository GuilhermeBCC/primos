/**
 * exp16b_w5_regression.js — Refined regression with proper c₆ basis
 * ===================================================================
 * 
 * The c₇ formula should be: c₇ = poly(p,u) + c₅·poly(p,u) + Σ_i invᵢ·poly(p,u) + W₅ candidates
 * 
 * Key insight from exp16: T_sym3_all = T7 (the old T7 from c7_full_data),
 * and invD ≈ T5/2 (need to verify exact relation).
 * 
 * We need to use ALL existing c₆ invariants plus the 5 new W₅ candidates.
 */

const fs = require('fs');

// Load data
const c7ext = JSON.parse(fs.readFileSync('c7_extended.json', 'utf8'));
const w5data = JSON.parse(fs.readFileSync('exp16_w5_candidates.json', 'utf8'));
const c6data = JSON.parse(fs.readFileSync('c6_data_corrected.json', 'utf8'));
const c7full = JSON.parse(fs.readFileSync('c7_full_data.json', 'utf8'));

// Build lookup maps
const c6map = {}; for (const r of c6data) c6map[r.p] = r;
const c7fmap = {}; for (const r of c7full) c7fmap[r.p] = r;
const w5map = {}; for (const r of w5data) w5map[r.p] = r;

// Merge all data
const data = [];
for (const {p, c7, u} of c7ext) {
    const c6 = c6map[p];
    const w5 = w5map[p];
    const c7f = c7fmap[p] || {};
    
    if (!c6 || !w5) {
        console.log(`Missing data for p=${p}`);
        continue;
    }
    
    data.push({
        p, c7, u,
        // From c6_data
        c6: c6.c6,
        T5: c6.T5,  // = M2_twisted
        M3: c6.M3_twisted,
        M2_pure: c6.M2_pure,
        M3_pure: c6.M3_pure,
        c4g: c6.c4_gamma,
        a: c6.a,
        b: c6.b,
        // From w5 computation
        c5: w5.c5,
        invA: w5.invA,
        invB: w5.invB,
        invC: w5.invC,
        invD: w5.invD,
        T_sym3: w5.T_sym3,
        T_sym3_all: w5.T_sym3_all,
        T_sym3_pure: w5.T_sym3_pure,
        T_sym3_pure_all: w5.T_sym3_pure_all,
        T_triple: w5.T_triple,
        T_sym3_2d: w5.T_sym3_2d,
        T_mixed: w5.T_mixed,
        T_g2: w5.T_g2,
        T_g2_all: w5.T_g2_all,
        // From c7_full
        T5f: c7f.T5 || 0,
        T7f: c7f.T7 || 0,
    });
}

console.log(`Merged data: ${data.length} primes`);

// Verify relations
console.log('\n=== RELATION CHECKS ===');
for (const d of data.slice(0, 5)) {
    console.log(`p=${d.p}:`);
    console.log(`  T5 (c6) = ${d.T5}, invD/2 = ${d.invD/2}, T5_full = ${d.T5f}`);
    console.log(`  T_sym3_all = ${d.T_sym3_all}, T7_full = ${d.T7f}, match=${d.T_sym3_all === d.T7f}`);
    console.log(`  invA = ${d.invA}, invD = ${d.invD}`);
    // Check if invD = u or related to T5
    console.log(`  T5/invD = ${d.T5/d.invD}, T5-invD = ${d.T5 - d.invD}`);
}

// Least squares solver
function regression(y, X, names) {
    const n = y.length;
    const k = X[0].length;
    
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
    
    const A = Array.from({length: k}, (_, i) => [...XtX[i], Xty[i]]);
    
    for (let col = 0; col < k; col++) {
        let maxVal = 0, maxRow = col;
        for (let row = col; row < k; row++) {
            if (Math.abs(A[row][col]) > maxVal) {
                maxVal = Math.abs(A[row][col]);
                maxRow = row;
            }
        }
        if (maxVal < 1e-14) {
            // Near-singular: skip this column
            A[col][col] = 0;
            A[col][k] = 0;
            continue;
        }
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

function printRegression(label, result, showCoeffs = true) {
    console.log(`\n${label}:`);
    console.log(`  R² = ${result.R2.toFixed(12)}`);
    console.log(`  max|resid| = ${result.maxResid.toFixed(4)}`);
    console.log(`  RMS resid = ${Math.sqrt(result.ssRes / result.resid.length).toFixed(4)}`);
    if (showCoeffs) {
        console.log(`  Coefficients:`);
        for (let i = 0; i < result.names.length; i++) {
            if (Math.abs(result.beta[i]) > 1e-10) {
                console.log(`    ${result.names[i].padEnd(20)} = ${result.beta[i].toExponential(8)}`);
            }
        }
    }
    // Show largest residuals
    const absResid = result.resid.map((r, i) => ({r, i, p: data[i].p}));
    absResid.sort((a, b) => Math.abs(b.r) - Math.abs(a.r));
    console.log(`  Top 5 residuals:`);
    for (const {r, p} of absResid.slice(0, 5)) {
        console.log(`    p=${p}: ${r.toFixed(2)}`);
    }
}

const y = data.map(d => d.c7);

// ========================================
// LEVEL 1: Pure polynomial in (p, u)
// ========================================
const lvl1Names = ['1', 'p', 'p²', 'p³', 'u', 'u²', 'pu', 'p²u', 'pu²'];
const Xlvl1 = data.map(d => [
    1, d.p, d.p**2, d.p**3,
    d.u, d.u**2, d.p*d.u, d.p**2*d.u, d.p*d.u**2
]);
const fit1 = regression(y, Xlvl1, lvl1Names);
printRegression('LEVEL 1: poly(p,u)', fit1);

// ========================================
// LEVEL 2: + c5 terms
// ========================================
const lvl2Names = [...lvl1Names, 'c5', 'c5·p', 'c5·u', 'c5·p²'];
const Xlvl2 = data.map((d, i) => [
    ...Xlvl1[i],
    d.c5, d.c5*d.p, d.c5*d.u, d.c5*d.p**2
]);
const fit2 = regression(y, Xlvl2, lvl2Names);
printRegression('LEVEL 2: + c5', fit2);

// ========================================
// LEVEL 3: + T5 terms (1-param elliptic)
// ========================================
const lvl3Names = [...lvl2Names, 'T5', 'T5·p', 'T5·u'];
const Xlvl3 = data.map((d, i) => [
    ...Xlvl2[i],
    d.T5, d.T5*d.p, d.T5*d.u
]);
const fit3 = regression(y, Xlvl3, lvl3Names);
printRegression('LEVEL 3: + T5', fit3);

// ========================================
// LEVEL 4: + invA, invB, invC, invD (curve invariants from W₃ level)
// ========================================
const lvl4Names = [...lvl3Names, 'invA', 'invA·p', 'invB', 'invB·p', 'invC', 'invC·p', 'invD', 'invD·p'];
const Xlvl4 = data.map((d, i) => [
    ...Xlvl3[i],
    d.invA, d.invA*d.p, d.invB, d.invB*d.p,
    d.invC, d.invC*d.p, d.invD, d.invD*d.p
]);
const fit4 = regression(y, Xlvl4, lvl4Names);
printRegression('LEVEL 4: + curve invariants', fit4);

// ========================================
// LEVEL 5: + T_sym3_all (= T7 = cubed Frobenius trace sum)
// ========================================
const lvl5Names = [...lvl4Names, 'T7', 'T7·p', 'T7·u'];
const Xlvl5 = data.map((d, i) => [
    ...Xlvl4[i],
    d.T_sym3_all, d.T_sym3_all*d.p, d.T_sym3_all*d.u
]);
const fit5 = regression(y, Xlvl5, lvl5Names);
printRegression('LEVEL 5: + T7 (=T_sym3_all)', fit5);

// ========================================
// Now try adding EACH new W₅ candidate to the LEVEL 4 baseline
// ========================================
console.log('\n\n========================================');
console.log('CANDIDATE TESTING (added to Level 4 baseline)');
console.log('========================================');

const candidates = [
    { name: 'T_sym3', key: 'T_sym3', desc: 'Sym³ 1-param (V only)' },
    { name: 'T_sym3_pure', key: 'T_sym3_pure', desc: 'Pure Sym³ trace (V only)' },
    { name: 'T_sym3_all', key: 'T_sym3_all', desc: 'Sym³ 1-param (all, = T7)' },
    { name: 'T_sym3_pure_all', key: 'T_sym3_pure_all', desc: 'Pure Sym³ trace (all)' },
    { name: 'T_triple', key: 'T_triple', desc: 'Triple Rankin-Selberg' },
    { name: 'T_sym3_2d', key: 'T_sym3_2d', desc: 'Sym³ 2-param' },
    { name: 'T_mixed', key: 'T_mixed', desc: 'Mixed product' },
    { name: 'T_g2', key: 'T_g2', desc: 'Genus-2 (V only)' },
    { name: 'T_g2_all', key: 'T_g2_all', desc: 'Genus-2 (all)' },
];

const candResults = [];
for (const cand of candidates) {
    // Try with different polynomial multipliers
    const variations = [
        { suffix: '', mults: [d => d[cand.key]] },
        { suffix: '·{1,p}', mults: [d => d[cand.key], d => d[cand.key]*d.p] },
        { suffix: '·{1,p,u}', mults: [d => d[cand.key], d => d[cand.key]*d.p, d => d[cand.key]*d.u] },
    ];
    
    for (const v of variations) {
        const vNames = [...lvl4Names, ...v.mults.map((_,i) => `${cand.name}${i > 0 ? '·' + ['p','u'][i-1] : ''}`)];
        const vX = data.map((d, i) => [
            ...Xlvl4[i],
            ...v.mults.map(fn => fn(d))
        ]);
        const vFit = regression(y, vX, vNames);
        candResults.push({
            name: cand.name + v.suffix,
            desc: cand.desc,
            maxResid: vFit.maxResid,
            R2: vFit.R2,
            rms: Math.sqrt(vFit.ssRes / data.length),
            fit: vFit
        });
    }
}

// Sort by max residual
candResults.sort((a, b) => a.maxResid - b.maxResid);
console.log('\nCandidates ranked by max|residual|:');
console.log(''.padEnd(40) + 'max|resid|   RMS         R²');
console.log('-'.repeat(85));
for (const cr of candResults) {
    console.log(`${cr.name.padEnd(40)} ${cr.maxResid.toFixed(2).padStart(10)} ${cr.rms.toFixed(2).padStart(10)} ${cr.R2.toFixed(10)}`);
}

// Print the best few
console.log('\n--- BEST CANDIDATES (detailed) ---');
for (const cr of candResults.slice(0, 5)) {
    printRegression(`${cr.name} (${cr.desc})`, cr.fit);
}

// ========================================
// Try PAIRS of candidates
// ========================================
console.log('\n\n========================================');
console.log('PAIRWISE CANDIDATE TESTING');
console.log('========================================');

const pairResults = [];
for (let i = 0; i < candidates.length; i++) {
    for (let j = i + 1; j < candidates.length; j++) {
        const c1 = candidates[i], c2 = candidates[j];
        const pNames = [...lvl4Names, c1.name, c1.name+'·p', c2.name, c2.name+'·p'];
        const pX = data.map((d, idx) => [
            ...Xlvl4[idx],
            d[c1.key], d[c1.key]*d.p,
            d[c2.key], d[c2.key]*d.p
        ]);
        const pFit = regression(y, pX, pNames);
        pairResults.push({
            name: `${c1.name} + ${c2.name}`,
            maxResid: pFit.maxResid,
            R2: pFit.R2,
            rms: Math.sqrt(pFit.ssRes / data.length),
            fit: pFit
        });
    }
}

pairResults.sort((a, b) => a.maxResid - b.maxResid);
console.log('\nTop 10 pairs by max|residual|:');
console.log(''.padEnd(55) + 'max|resid|   RMS         R²');
console.log('-'.repeat(100));
for (const pr of pairResults.slice(0, 10)) {
    console.log(`${pr.name.padEnd(55)} ${pr.maxResid.toFixed(2).padStart(10)} ${pr.rms.toFixed(2).padStart(10)} ${pr.R2.toFixed(10)}`);
}

// Print best pair
if (pairResults.length > 0) {
    printRegression(`Best pair: ${pairResults[0].name}`, pairResults[0].fit);
}

// ========================================
// Try ALL 5 main candidates together with full polynomial
// ========================================
console.log('\n\n========================================');
console.log('ALL NEW CANDIDATES TOGETHER');
console.log('========================================');

const allCandNames = [...lvl4Names];
const allCandFns = [];
for (const c of candidates) {
    allCandNames.push(c.name);
    allCandFns.push(d => d[c.key]);
    allCandNames.push(c.name + '·p');
    allCandFns.push(d => d[c.key] * d.p);
}
const XallCand = data.map((d, i) => [
    ...Xlvl4[i],
    ...allCandFns.map(fn => fn(d))
]);
const fitAll = regression(y, XallCand, allCandNames);
printRegression('ALL candidates with poly(p)', fitAll);

// ========================================
// FORWARD STEPWISE from Level 4
// ========================================
console.log('\n\n========================================');
console.log('FORWARD STEPWISE SELECTION');
console.log('========================================');

const allFeatures = [];
for (const c of candidates) {
    allFeatures.push({ name: c.name, fn: d => d[c.key] });
    allFeatures.push({ name: c.name+'·p', fn: d => d[c.key] * d.p });
    allFeatures.push({ name: c.name+'·u', fn: d => d[c.key] * d.u });
}

let stepNames = [...lvl4Names];
let stepX = Xlvl4.map(row => [...row]);
let stepResid = fit4.maxResid;
const stepUsed = new Set();

console.log(`Starting max|resid| = ${stepResid.toFixed(2)}`);

for (let step = 0; step < 15; step++) {
    let bestFeat = null, bestFit = null, bestNewResid = Infinity;
    
    for (const feat of allFeatures) {
        if (stepUsed.has(feat.name)) continue;
        const tryNames = [...stepNames, feat.name];
        const tryX = data.map((d, i) => [...stepX[i], feat.fn(d)]);
        const tryFit = regression(y, tryX, tryNames);
        if (tryFit.maxResid < bestNewResid) {
            bestNewResid = tryFit.maxResid;
            bestFeat = feat;
            bestFit = tryFit;
        }
    }
    
    if (!bestFeat || bestNewResid >= stepResid - 0.5) break;
    
    const improvement = ((stepResid - bestNewResid) / stepResid * 100).toFixed(1);
    console.log(`Step ${step+1}: +${bestFeat.name.padEnd(25)} max|resid|=${bestNewResid.toFixed(2)} (${improvement}% improvement)`);
    
    stepUsed.add(bestFeat.name);
    stepNames.push(bestFeat.name);
    stepX = data.map((d, i) => [...stepX[i], bestFeat.fn(d)]);
    stepResid = bestNewResid;
    
    if (bestNewResid < 1) {
        console.log('\n>>> EXACT FORMULA FOUND! max|resid| < 1 <<<');
        printRegression('EXACT FIT', bestFit);
        break;
    }
}

console.log(`\nFinal max|resid| = ${stepResid.toFixed(2)}`);

// Print final model
const finalFit = regression(y, stepX, stepNames);
printRegression('FINAL MODEL (stepwise)', finalFit);

console.log('\nDONE.');
