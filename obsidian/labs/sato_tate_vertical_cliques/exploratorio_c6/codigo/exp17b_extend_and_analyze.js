/**
 * exp17b_extend_and_analyze.js — Extend O(p³) sums + lean regression
 * ====================================================================
 * Phase 1 showed the 28-feature baseline was overdetermined (n=24).
 * Here we:
 *  1. Extend O1, O5, O6 to p≤809 (~50 primes) — O(p³) is fast enough
 *  2. Use a lean baseline (~10 features) for proper DOF
 *  3. LOOCV test each orbital sum
 *  4. Detect algebraic relations (O5 vs invH, O6/6 patterns, etc.)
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
    for (let x = 1; x < p; x++)
        chi[x] = modpow(x, (p - 1) / 2, p) === p - 1 ? -1 : 1;
    return chi;
}

// O1, O5, O6 — same as exp17 but combined for speed
function computeO3sums(p) {
    const chi = buildChi(p);
    const md = (a) => ((a % p) + p) % p;
    const V = [];
    for (let x = 2; x < p; x++) V.push(x);
    const n = V.length;
    
    // O5: O(n²)
    let O5 = 0;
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
            O5 += w0 * w1 * c01;
        }
    }
    
    // O1 and O6: O(n³)
    let O1 = 0, O6 = 0;
    for (let i = 0; i < n; i++) {
        const v0 = V[i];
        const wA0 = chi[v0] * chi[md(v0 - 1)]; // for O1: v0 weight = χ(v0)χ(v0-1)
        const w0 = chi[v0];                      // for O6: v0 weight = χ(v0)
        
        for (let j = 0; j < n; j++) {
            if (j === i) continue;
            const v1 = V[j];
            const c01 = chi[md(v0 - v1)];
            if (c01 === 0) continue;
            
            const wB1 = chi[md(v1 - 1)];  // O1: v1 weight = χ(v1-1)
            const w1 = chi[v1];            // O6: v1 weight = χ(v1)
            
            const prod01_O1 = (wA0 !== 0 && wB1 !== 0) ? wA0 * wB1 * c01 : 0;
            const prod01_O6 = (w0 !== 0 && w1 !== 0) ? w0 * w1 * c01 : 0;
            
            if (prod01_O1 === 0 && prod01_O6 === 0) continue;
            
            for (let k = 0; k < n; k++) {
                if (k === i || k === j) continue;
                const v2 = V[k];
                const c02 = chi[md(v0 - v2)];
                if (c02 === 0) continue;
                const c12 = chi[md(v1 - v2)];
                if (c12 === 0) continue;
                
                const edgeProd = c02 * c12;
                
                if (prod01_O1 !== 0) {
                    const wC2 = chi[v2]; // O1: v2 weight = χ(v2)
                    if (wC2 !== 0) O1 += prod01_O1 * wC2 * edgeProd;
                }
                if (prod01_O6 !== 0) {
                    const w2 = chi[v2]; // O6: v2 weight = χ(v2)
                    if (w2 !== 0) O6 += prod01_O6 * w2 * edgeProd;
                }
            }
        }
        
        if (i % 40 === 0 && i > 0) {
            process.stdout.write(`\r    ${((i/n)*100).toFixed(0)}%`);
        }
    }
    
    return { O1, O5, O6 };
}

// ===================== REGRESSION =====================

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
    return { beta, resid, maxR, R2: 1 - ssRes/ssTot };
}

function pearson(x, y) {
    const n = x.length;
    const mx = x.reduce((a,b)=>a+b)/n, my = y.reduce((a,b)=>a+b)/n;
    let sxy=0, sxx=0, syy=0;
    for (let i=0;i<n;i++) { sxy+=(x[i]-mx)*(y[i]-my); sxx+=(x[i]-mx)**2; syy+=(y[i]-my)**2; }
    return sxy / Math.sqrt(sxx * syy);
}

function loocv(y, X) {
    const n = y.length, k = X[0].length;
    if (n <= k + 1) return { maxErr: Infinity, rmsErr: Infinity };
    let maxErr = 0, ssErr = 0;
    for (let leave = 0; leave < n; leave++) {
        const Xt = X.filter((_,i) => i !== leave);
        const Yt = y.filter((_,i) => i !== leave);
        const fit = regression(Yt, Xt);
        let pred = 0;
        for (let j = 0; j < k; j++) pred += fit.beta[j] * X[leave][j];
        const err = Math.abs(y[leave] - pred);
        maxErr = Math.max(maxErr, err);
        ssErr += err * err;
    }
    return { maxErr, rmsErr: Math.sqrt(ssErr / n) };
}

// ===================== MAIN =====================

const P3_LIMIT = 809;  // ~50 primes for p ≡ 1 (mod 4)

console.log('=== EXP17b: EXTENDED ORBITAL SUMS + LEAN REGRESSION ===\n');

const c7data = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf8'));

// Load existing exp17 results
const existing = JSON.parse(fs.readFileSync('exp17_orbital_sums.json', 'utf8'));
const existingMap = {};
for (const d of existing.data) existingMap[d.p] = d;

const primes = c7data.filter(d => d.p <= P3_LIMIT);
console.log(`Computing O(p³) sums for ${primes.length} primes (p ≤ ${P3_LIMIT})\n`);

const results = [];
for (const entry of primes) {
    const p = entry.p;
    
    // Check if already computed
    if (existingMap[p] && existingMap[p].O1 !== null) {
        console.log(`  p=${p}: using cached values`);
        results.push({
            p, u: entry.u, c7: entry.c7, c5: entry.c5,
            invA: entry.invA, invB: entry.invB || 0, invC: entry.invC,
            invH: entry.invH, Tq2: entry.Tq2,
            O1: existingMap[p].O1,
            O5: existingMap[p].O5,
            O6: existingMap[p].O6,
            O12: existingMap[p].O12,
            O15: existingMap[p].O15,
        });
        continue;
    }
    
    const t0 = Date.now();
    const sums = computeO3sums(p);
    const dt = Date.now() - t0;
    console.log(`\r  p=${p}: O1=${sums.O1}, O5=${sums.O5}, O6=${sums.O6} (${dt}ms)       `);
    
    results.push({
        p, u: entry.u, c7: entry.c7, c5: entry.c5,
        invA: entry.invA, invB: entry.invB || 0, invC: entry.invC,
        invH: entry.invH, Tq2: entry.Tq2,
        O1: sums.O1, O5: sums.O5, O6: sums.O6,
        O12: null, O15: null,
    });
}

const N = results.length;
console.log(`\nTotal: ${N} primes computed.\n`);

// ===================== ALGEBRAIC RELATION CHECK =====================
console.log('='.repeat(70));
console.log('ALGEBRAIC RELATION CHECK');
console.log('='.repeat(70) + '\n');

// Check O5 = 2·invH or similar
console.log('O5 vs invH (twisted discriminant):');
for (const d of results.slice(0, 10)) {
    console.log(`  p=${d.p}: O5=${d.O5}, invH=${d.invH}, O5/2=${d.O5/2}, O5-invH=${d.O5-d.invH}`);
}

// Check O6/6 patterns
console.log('\nO6 divisibility:');
for (const d of results.slice(0, 10)) {
    console.log(`  p=${d.p}: O6=${d.O6}, O6/6=${d.O6/6}, O6/(6*p)=${(d.O6/(6*d.p)).toFixed(2)}`);
}

// Check O5 vs p·invH, O5 vs Tq2
console.log('\nO5 vs Tq2:');
for (const d of results.slice(0, 10)) {
    console.log(`  p=${d.p}: O5=${d.O5}, Tq2=${d.Tq2}, O5-Tq2=${d.O5-d.Tq2}`);
}

// ===================== LEAN REGRESSION =====================
console.log('\n' + '='.repeat(70));
console.log('LEAN REGRESSION ANALYSIS');
console.log('='.repeat(70) + '\n');

const y = results.map(d => d.c7);

// Lean baseline: ~10 features
const leanBase = (d) => {
    const p = d.p, u = d.u;
    return [1, p, p*p, p*p*p, u, u*u, p*u, d.c5, d.c5*p, d.invA];
};
const leanNames = ['1','p','p²','p³','u','u²','pu','c5','c5p','invA'];

const Xbase = results.map(leanBase);
const baseFit = regression(y, Xbase);
const baseLOO = loocv(y, Xbase);

console.log(`Lean baseline (${leanNames.length} feats, DOF=${N - leanNames.length}):`);
console.log(`  Train: max|r| = ${baseFit.maxR.toFixed(2)}, R² = ${baseFit.R2.toFixed(8)}`);
console.log(`  LOOCV: max|err| = ${baseLOO.maxErr.toFixed(2)}, RMS = ${baseLOO.rmsErr.toFixed(2)}\n`);

// Correlate each orbit sum with baseline residual
console.log('Correlation with baseline residual:');
const orbits = ['O1', 'O5', 'O6'];
for (const name of orbits) {
    const vals = results.map(d => d[name]);
    const r = pearson(baseFit.resid, vals);
    console.log(`  ${name}: r = ${r.toFixed(6)}`);
}

// Also try normalized versions
console.log('\nNormalized correlations:');
const norms = [
    { label: 'O1/p',  fn: d => d.O1/d.p },
    { label: 'O5/p',  fn: d => d.O5/d.p },
    { label: 'O6/p',  fn: d => d.O6/d.p },
    { label: 'O6/p²', fn: d => d.O6/(d.p*d.p) },
    { label: 'O1·u',  fn: d => d.O1*d.u },
    { label: 'O5·u',  fn: d => d.O5*d.u },
    { label: 'O6·u',  fn: d => d.O6*d.u },
    { label: 'O6·u/p', fn: d => d.O6*d.u/d.p },
];
for (const n of norms) {
    const vals = results.map(n.fn);
    const r = pearson(baseFit.resid, vals);
    if (Math.abs(r) > 0.15) console.log(`  ${n.label}: r = ${r.toFixed(6)} ***`);
    else console.log(`  ${n.label}: r = ${r.toFixed(6)}`);
}

// ===================== ADD EACH ORBIT =====================
console.log('\n' + '='.repeat(70));
console.log('REGRESSION: LEAN BASE + EACH ORBIT');
console.log('='.repeat(70) + '\n');

const testModels = [
    { name: 'O1',       fn: d => [d.O1] },
    { name: 'O5',       fn: d => [d.O5] },
    { name: 'O6',       fn: d => [d.O6] },
    { name: 'O1,O1·u',  fn: d => [d.O1, d.O1*d.u] },
    { name: 'O5,O5·u',  fn: d => [d.O5, d.O5*d.u] },
    { name: 'O6,O6·u',  fn: d => [d.O6, d.O6*d.u] },
    { name: 'O1+O5+O6', fn: d => [d.O1, d.O5, d.O6] },
    { name: 'O1+O5+O6+u-scaled', fn: d => [d.O1, d.O5, d.O6, d.O1*d.u, d.O5*d.u, d.O6*d.u] },
];

for (const model of testModels) {
    const X = results.map((d,i) => [...Xbase[i], ...model.fn(d)]);
    const nFeats = X[0].length;
    const dof = N - nFeats;
    if (dof < 3) {
        console.log(`${model.name}: DOF too low (${dof}), skip`);
        continue;
    }
    const fit = regression(y, X);
    const loo = loocv(y, X);
    
    const deltaMax = baseFit.maxR - fit.maxR;
    const deltaLOO = baseLOO.maxErr - loo.maxErr;
    
    console.log(`+ ${model.name} (${nFeats} feats, DOF=${dof}):`);
    console.log(`  Train: max|r|=${fit.maxR.toFixed(1)} (Δ=${deltaMax.toFixed(1)}), R²=${fit.R2.toFixed(8)}`);
    console.log(`  LOOCV: max|err|=${loo.maxErr.toFixed(1)} (Δ=${deltaLOO.toFixed(1)}), RMS=${loo.rmsErr.toFixed(1)}`);
    console.log(`  Overfit ratio: ${(loo.maxErr/fit.maxR).toFixed(2)}`);
    console.log();
}

// ===================== RICHER BASELINE + ORBITS =====================
console.log('='.repeat(70));
console.log('RICHER BASELINE + ORBITS');
console.log('='.repeat(70) + '\n');

const richBase = (d) => {
    const p = d.p, u = d.u;
    return [1, p, p*p, p*p*p, u, u*u, p*u, p*p*u, 
            d.c5, d.c5*p, d.c5*u, 
            d.invA, d.invA*p, d.invC];
};
const richNames14 = ['1','p','p²','p³','u','u²','pu','p²u','c5','c5p','c5u','invA','invAp','invC'];

const XrichBase = results.map(richBase);
const richFit = regression(y, XrichBase);
const richLOO = loocv(y, XrichBase);
console.log(`Rich baseline (${richNames14.length} feats, DOF=${N-richNames14.length}):`);
console.log(`  Train: max|r|=${richFit.maxR.toFixed(1)}, R²=${richFit.R2.toFixed(8)}`);
console.log(`  LOOCV: max|err|=${richLOO.maxErr.toFixed(1)}, RMS=${richLOO.rmsErr.toFixed(1)}\n`);

// Add orbital sums to rich base
const richModels = [
    { name: 'O6',            fn: d => [d.O6] },
    { name: 'O6,O6·u',       fn: d => [d.O6, d.O6*d.u] },
    { name: 'O1+O6',         fn: d => [d.O1, d.O6] },
    { name: 'O1+O5+O6',      fn: d => [d.O1, d.O5, d.O6] },
    { name: 'all+u-scaled',  fn: d => [d.O1, d.O5, d.O6, d.O1*d.u, d.O5*d.u, d.O6*d.u] },
];

for (const model of richModels) {
    const X = results.map((d,i) => [...XrichBase[i], ...model.fn(d)]);
    const nFeats = X[0].length;
    const dof = N - nFeats;
    if (dof < 5) {
        console.log(`+ ${model.name}: DOF too low (${dof}), skip`);
        continue;
    }
    const fit = regression(y, X);
    const loo = loocv(y, X);
    
    console.log(`+ ${model.name} (${nFeats} feats, DOF=${dof}):`);
    console.log(`  Train: max|r|=${fit.maxR.toFixed(1)} (was ${richFit.maxR.toFixed(1)})`);
    console.log(`  LOOCV: max|err|=${loo.maxErr.toFixed(1)} (was ${richLOO.maxErr.toFixed(1)})`);
    console.log(`  Overfit ratio: ${(loo.maxErr/fit.maxR).toFixed(2)}`);
    console.log();
}

// ===================== SAVE EXTENDED RESULTS =====================
const output = {
    description: 'Extended orbital character sums (O1,O5,O6) for c7(Pp), p ≤ ' + P3_LIMIT,
    timestamp: new Date().toISOString(),
    nPrimes: N,
    
    orbit_definitions: existing.orbit_definitions,
    
    analysis: {
        leanBaseline: { nFeats: leanNames.length, maxResid: baseFit.maxR, loocvMax: baseLOO.maxErr },
    },
    
    data: results.map(d => ({
        p: d.p, u: d.u, c7: d.c7, c5: d.c5,
        O1: d.O1, O5: d.O5, O6: d.O6,
        O12: d.O12, O15: d.O15,
    })),
};

fs.writeFileSync('exp17_orbital_sums.json', JSON.stringify(output, null, 2));
console.log(`\nSaved ${N} results to exp17_orbital_sums.json`);
console.log('DONE.');
