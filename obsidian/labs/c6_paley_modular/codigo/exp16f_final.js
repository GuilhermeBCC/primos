/**
 * exp16f_final.js — Final summary: compute, save, and report
 * ============================================================
 * Combines all findings from exp16a-e.
 */

const fs = require('fs');

const c7ext = JSON.parse(fs.readFileSync('c7_extended.json', 'utf8'));
const w5raw = JSON.parse(fs.readFileSync('exp16_w5_candidates.json', 'utf8'));

// Reconstruct w5 data from whatever format exp16_w5_candidates.json is in
let w5data;
if (Array.isArray(w5raw)) {
    w5data = w5raw;
} else if (w5raw.candidateInvariants) {
    w5data = w5raw.candidateInvariants;
} else {
    w5data = w5raw.data;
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

const y = data.map(d => d.c7);

// =========================================================
// HIERARCHICAL MODELS — show progressive improvement
// =========================================================

const models = [];

// Model 0: Pure polynomial (p, u)
{
    const X = data.map(d => [1, d.p, d.p**2, d.p**3, d.u, d.u**2, d.p*d.u, d.p**2*d.u, d.p*d.u**2]);
    const fit = regression(y, X);
    const maxR = Math.max(...fit.resid.map(Math.abs));
    models.push({name: 'poly(p,u)', nFeats: 9, maxResid: maxR, resid: fit.resid});
}

// Model 1: + c₅ (3-clique count in eligible set)
{
    const X = data.map(d => [1, d.p, d.p**2, d.p**3, d.u, d.u**2, d.p*d.u, d.p**2*d.u, d.p*d.u**2,
                              d.c5, d.c5*d.p, d.c5*d.u]);
    const fit = regression(y, X);
    const maxR = Math.max(...fit.resid.map(Math.abs));
    models.push({name: '+ c₅', nFeats: 12, maxResid: maxR, resid: fit.resid});
}

// Model 2: + invA, invB, invC (1-param elliptic curve invariants)
{
    const X = data.map(d => [1, d.p, d.p**2, d.p**3, d.u, d.u**2, d.p*d.u, d.p**2*d.u, d.p*d.u**2,
                              d.c5, d.c5*d.p, d.c5*d.u,
                              d.invA, d.invA*d.p, d.invB, d.invB*d.p, d.invC, d.invC*d.p]);
    const fit = regression(y, X);
    const maxR = Math.max(...fit.resid.map(Math.abs));
    models.push({name: '+ invA,B,C', nFeats: 18, maxResid: maxR, resid: fit.resid});
}

// Model 3: + best W₅ candidate T_sym3_pure_all·pu
{
    const X = data.map(d => [1, d.p, d.p**2, d.p**3, d.u, d.u**2, d.p*d.u, d.p**2*d.u, d.p*d.u**2,
                              d.c5, d.c5*d.p, d.c5*d.u,
                              d.invA, d.invA*d.p, d.invB, d.invB*d.p, d.invC, d.invC*d.p,
                              d.T_sym3_pure_all*d.p*d.u]);
    const fit = regression(y, X);
    const maxR = Math.max(...fit.resid.map(Math.abs));
    models.push({name: '+ T_sym3_pure_all·pu', nFeats: 19, maxResid: maxR, resid: fit.resid});
}

// Model 4: + T_g2·u, T_mixed·u
{
    const X = data.map(d => [1, d.p, d.p**2, d.p**3, d.u, d.u**2, d.p*d.u, d.p**2*d.u, d.p*d.u**2,
                              d.c5, d.c5*d.p, d.c5*d.u,
                              d.invA, d.invA*d.p, d.invB, d.invB*d.p, d.invC, d.invC*d.p,
                              d.T_sym3_pure_all*d.p*d.u,
                              d.T_g2*d.u, d.T_mixed*d.u]);
    const fit = regression(y, X);
    const maxR = Math.max(...fit.resid.map(Math.abs));
    models.push({name: '+ T_g2·u, T_mixed·u', nFeats: 21, maxResid: maxR, resid: fit.resid});
}

// Model 5: Full model with all significant W5 candidates
{
    const X = data.map(d => [1, d.p, d.p**2, d.p**3, d.u, d.u**2, d.p*d.u, d.p**2*d.u, d.p*d.u**2,
                              d.c5, d.c5*d.p, d.c5*d.u,
                              d.invA, d.invA*d.p, d.invB, d.invB*d.p, d.invC, d.invC*d.p,
                              d.T_sym3_pure_all*d.p*d.u,
                              d.T_g2*d.u, d.T_mixed*d.u,
                              d.T_sym3_pure_all*d.u, d.T_g2_all*d.u, d.T_triple*d.u]);
    const fit = regression(y, X);
    const maxR = Math.max(...fit.resid.map(Math.abs));
    models.push({name: '+ T_sym3pa·u, T_g2a·u, T_tri·u', nFeats: 24, maxResid: maxR, resid: fit.resid});
}

// Print model comparison
console.log('=== MODEL HIERARCHY ===');
console.log('Model'.padEnd(40) + 'Features  max|resid|');
console.log('-'.repeat(65));
for (const m of models) {
    console.log(m.name.padEnd(40) + (m.nFeats + '').padStart(5) + '     ' + m.maxResid.toFixed(2));
}

// =========================================================
// Compute growth exponents for each model's residuals
// =========================================================
console.log('\n=== RESIDUAL GROWTH ANALYSIS ===');
for (const m of models) {
    // Fit log|r| = α·log(p) + β
    const pts = data.map((d, i) => ({logP: Math.log(d.p), logR: Math.log(Math.max(1, Math.abs(m.resid[i])))}));
    const n = pts.length;
    const xm = pts.reduce((s,p) => s+p.logP, 0)/n;
    const ym = pts.reduce((s,p) => s+p.logR, 0)/n;
    let sxy=0, sxx=0;
    for (const p of pts) { sxy += (p.logP-xm)*(p.logR-ym); sxx += (p.logP-xm)**2; }
    const alpha = sxy/sxx;
    console.log(m.name.padEnd(40) + 'growth ~ p^' + alpha.toFixed(2));
}

// =========================================================
// SAVE FINAL OUTPUT
// =========================================================
const output = {
    description: 'W5 candidate invariants for c7 in Paley graphs, p ≡ 1 (mod 4)',
    nPrimes: data.length,
    primeRange: [data[0].p, data[data.length-1].p],
    
    key_findings: {
        c7_divisibility: 'All c7 values are divisible by 7',
        T_sym3_all_equals_T7: 'T_sym3_all = T7 (cubed Frobenius trace sum = old T7)',
        invD_equals_minus_2u: 'invD = -2u (redundant with u)',
        best_single_feature: 'T_sym3_pure_all·pu (residual 391 → from 2.4M baseline)',
        significant_candidates: ['T_sym3_pure_all', 'T_g2', 'T_g2_all', 'T_mixed', 'T_triple'],
        residual_growth: 'Residuals ~p^0.5-0.8 after best model (not reduced to O(1))',
    },
    
    candidate_definitions: {
        T_sym3: 'Σ_{v∈V} a_p(E_{0,1,v})³  [Sym³ 1-param, V={v: χ(v)=χ(v-1)=1}]',
        T_sym3_all: 'Σ_{v∈{2..p-1}} χ(v)χ(v-1)·a_p(E_{0,1,v})³  [= T7]',
        T_sym3_pure: 'Σ_{v∈V} (a_p³ - 2p·a_p)  [pure Sym³ trace, V only]',
        T_sym3_pure_all: 'Σ_{v∈{2..p-1}} χ(v)χ(v-1)·(a_p³ - 2p·a_p)  [pure Sym³ trace, all]',
        T_triple: 'Σ_{x<y<z∈V} χ(x-y)χ(x-z)χ(y-z)·a_p(x)a_p(y)a_p(z)  [triple RS]',
        T_sym3_2d: 'Σ_{x<y∈V} χ(x-y)·a_p(E_{x,y})³  [Sym³ 2-param]',
        T_mixed: 'Σ_{x<y∈V} χ(x-y)·a_p(E_{x,y})·a_p(E_{0,1,x})·a_p(E_{0,1,y})  [mixed]',
        T_g2: 'Σ_{v∈V} a₁(C_v)  [genus-2, V only, C_v: S²=T(T-1)(T-v)(T-v²)]',
        T_g2_all: 'Σ_{v} χ(v)χ(v-1)·a₁(C_v)  [genus-2, all]',
    },
    
    auxiliary_invariants: {
        invA: 'Σ_{v∈V} a_p(E_{0,1,v})  [sum of Frobenius traces]',
        invB: 'Σ_{v∈V} a_p(E_{0,1,v})²  [sum of squared traces = Rankin-Selberg]',
        invC: 'Σ_{x<y∈V} χ(x-y)·a_p(x)·a_p(y)  [pairwise product]',
        invD: '-2u  (redundant)',
        c5: '# 3-cliques {x,y,z} in eligible set V',
    },
    
    models: models.map(m => ({
        name: m.name,
        nFeatures: m.nFeats,
        maxResidual: m.maxResid,
    })),
    
    data: data.map((d, i) => ({
        p: d.p, c7: d.c7, u: d.u,
        c5: d.c5,
        invA: d.invA, invB: d.invB, invC: d.invC,
        T_sym3: d.T_sym3,
        T_sym3_all: d.T_sym3_all,
        T_sym3_pure: d.T_sym3_pure,
        T_sym3_pure_all: d.T_sym3_pure_all,
        T_triple: d.T_triple,
        T_sym3_2d: d.T_sym3_2d,
        T_mixed: d.T_mixed,
        T_g2: d.T_g2,
        T_g2_all: d.T_g2_all,
        residual_model0: models[0].resid[i],
        residual_model5: models[models.length-1].resid[i],
    })),
};

fs.writeFileSync('exp16_w5_candidates.json', JSON.stringify(output, null, 2));
console.log('\nSaved to exp16_w5_candidates.json (' + data.length + ' primes)');
console.log('DONE.');
