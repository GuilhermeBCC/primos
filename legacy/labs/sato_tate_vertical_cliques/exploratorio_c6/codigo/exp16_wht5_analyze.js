/**
 * exp16_wht5_analyze.js — Analysis of 5-variable WHT orbit sums
 * Loads saved orbit sums, does polynomial fitting with proper numerics,
 * and determines residual dimensionality (W₅ invariants).
 */

const fs = require('fs');

const data = JSON.parse(fs.readFileSync('exp16_wht5_results.json', 'utf8'));
const primes = data.primes;
const uValues = data.uValues;
const numPrimes = primes.length;
const numOrbits = data.numOrbits;

console.log(`Loaded: ${numOrbits} orbits, ${numPrimes} primes`);
console.log(`Primes: ${primes.join(', ')}`);
console.log(`u values: ${uValues.join(', ')}`);
console.log(`Orbit size distribution: ${JSON.stringify(data.orbitSizeDistribution)}`);
console.log();

// Collect all orbit sum vectors
const orbitKeys = Object.keys(data.orbitSums);
console.log(`Non-zero orbits: ${orbitKeys.length}`);

// ─── Proper QR with column pivoting and relative tolerance ──────────────────

function qrWithRelativeTol(columns, m, relTol = 1e-10) {
    // Modified Gram-Schmidt with relative tolerance
    const Q = [];
    const colNorms = columns.map(c => {
        let s = 0; for (let k = 0; k < m; k++) s += c[k] * c[k];
        return Math.sqrt(s);
    });
    const maxColNorm = Math.max(...colNorms);
    const absTol = relTol * maxColNorm;

    for (let j = 0; j < columns.length; j++) {
        let v = new Float64Array(columns[j]);
        for (let i = 0; i < Q.length; i++) {
            let dot = 0;
            for (let k = 0; k < m; k++) dot += Q[i][k] * v[k];
            for (let k = 0; k < m; k++) v[k] -= dot * Q[i][k];
        }
        let norm = 0;
        for (let k = 0; k < m; k++) norm += v[k] * v[k];
        norm = Math.sqrt(norm);
        if (norm > absTol) {
            for (let k = 0; k < m; k++) v[k] /= norm;
            Q.push(v);
        }
    }
    return Q;
}

function projectAndResidual(Q, y) {
    const m = y.length;
    const proj = new Float64Array(m);
    for (const q of Q) {
        let dot = 0;
        for (let k = 0; k < m; k++) dot += q[k] * y[k];
        for (let k = 0; k < m; k++) proj[k] += dot * q[k];
    }
    const resid = new Float64Array(m);
    let residNorm = 0;
    for (let k = 0; k < m; k++) {
        resid[k] = y[k] - proj[k];
        residNorm += resid[k] * resid[k];
    }
    return { proj, resid, residNorm: Math.sqrt(residNorm) };
}

// ─── Build and test multiple basis sizes ─────────────────────────────────────

function buildBasis(maxDeg, maxUPow) {
    const cols = [];
    const names = [];
    for (let b = 0; b <= maxUPow; b++) {
        for (let a = 0; a + b <= maxDeg; a++) {
            const name = b === 0 ? (a === 0 ? '1' : `p^${a}`) : (a === 0 ? `u^${b}` : `u^${b}·p^${a}`);
            names.push(name);
            cols.push(primes.map((p, i) => Math.pow(uValues[i], b) * Math.pow(p, a)));
        }
    }
    return { cols, names };
}

console.log('=== Testing different polynomial bases ===\n');

const basisConfigs = [
    { maxDeg: 3, maxU: 1, label: 'deg≤3, u≤1' },
    { maxDeg: 4, maxU: 1, label: 'deg≤4, u≤1' },
    { maxDeg: 4, maxU: 2, label: 'deg≤4, u≤2' },
    { maxDeg: 5, maxU: 1, label: 'deg≤5, u≤1' },
    { maxDeg: 5, maxU: 2, label: 'deg≤5, u≤2 (full)' },
];

for (const cfg of basisConfigs) {
    const { cols, names } = buildBasis(cfg.maxDeg, cfg.maxU);
    const Q = qrWithRelativeTol(cols, numPrimes);
    const rank = Q.length;
    const dof = numPrimes - rank; // degrees of freedom for residuals

    let orbitsWithResid = 0, orbitsFit = 0;
    for (const key of orbitKeys) {
        const y = new Float64Array(data.orbitSums[key]);
        const { residNorm } = projectAndResidual(Q, y);
        let yNorm = 0;
        for (let k = 0; k < numPrimes; k++) yNorm += y[k] * y[k];
        yNorm = Math.sqrt(yNorm);
        if (residNorm > 1e-6 * yNorm && residNorm > 0.5) {
            orbitsWithResid++;
        } else {
            orbitsFit++;
        }
    }

    console.log(`Basis: ${cfg.label} → ${names.length} functions, rank=${rank}, DOF=${dof}`);
    console.log(`  Functions: ${names.join(', ')}`);
    console.log(`  Orbits fitting: ${orbitsFit}, with residuals: ${orbitsWithResid}`);
    console.log();
}

// ─── Use the best basis (maximum rank < numPrimes) for residual analysis ─────

console.log('=== Detailed Residual Analysis ===\n');

// Use deg≤5, u≤2 but it will have rank=11=numPrimes, spanning all of R^11.
// So use the largest basis that still leaves DOF: deg≤5, u≤1 has 11 terms.
// If rank=11, no DOF. Try deg≤4, u≤2: 12 terms → rank≤11.

// Strategy: find the basis that gives max rank < numPrimes
let bestBasis = null, bestQ = null, bestRank = 0, bestDof = 0, bestLabel = '';

for (const cfg of basisConfigs) {
    const { cols, names } = buildBasis(cfg.maxDeg, cfg.maxU);
    const Q = qrWithRelativeTol(cols, numPrimes);
    const rank = Q.length;
    const dof = numPrimes - rank;
    if (dof > 0 && rank > bestRank) {
        bestBasis = { cols, names };
        bestQ = Q;
        bestRank = rank;
        bestDof = dof;
        bestLabel = cfg.label;
    }
}

if (!bestBasis) {
    // All bases span R^11. Use smallest basis to maximize DOF.
    console.log('All tested bases span R^11. Using smallest basis for max DOF.\n');
    const { cols, names } = buildBasis(3, 1);
    bestBasis = { cols, names };
    bestQ = qrWithRelativeTol(cols, numPrimes);
    bestRank = bestQ.length;
    bestDof = numPrimes - bestRank;
    bestLabel = 'deg≤3, u≤1';
}

console.log(`Selected basis: ${bestLabel} (rank=${bestRank}, DOF=${bestDof})`);
console.log(`  Functions: ${bestBasis.names.join(', ')}`);
console.log();

// Compute residuals for all orbits
const residualVectors = [];
const residualOrbitKeys = [];
const residualNorms = [];

for (const key of orbitKeys) {
    const y = new Float64Array(data.orbitSums[key]);
    const { resid, residNorm } = projectAndResidual(bestQ, y);
    let yNorm = 0;
    for (let k = 0; k < numPrimes; k++) yNorm += y[k] * y[k];
    yNorm = Math.sqrt(yNorm);

    if (residNorm > 1e-6 * yNorm && residNorm > 0.5) {
        residualVectors.push(Array.from(resid));
        residualOrbitKeys.push(key);
        residualNorms.push(residNorm);
    }
}

console.log(`Orbits with residuals: ${residualVectors.length}`);
console.log(`Orbits fitting polynomial: ${orbitKeys.length - residualVectors.length}`);
console.log();

// ─── PCA/SVD of residual space ──────────────────────────────────────────────

if (residualVectors.length > 0) {
    // Find rank of residual matrix
    const residQ = qrWithRelativeTol(residualVectors, numPrimes, 1e-8);
    const residDim = residQ.length;

    console.log(`Residual space dimensionality: ${residDim}`);
    console.log(`Number of independent W₅ invariants: ${residDim}`);
    console.log();

    // Show the independent directions
    console.log('Independent residual directions (first few components):');
    for (let i = 0; i < residDim; i++) {
        const dir = residQ[i];
        const components = primes.map((p, j) => `${p}:${dir[j].toFixed(6)}`).join(', ');
        console.log(`  Direction ${i+1}: [${components}]`);
    }
    console.log();

    // Top residual orbits
    const sorted = residualNorms.map((n, i) => ({ norm: n, idx: i }))
        .sort((a, b) => b.norm - a.norm);
    console.log('Top 20 residual orbits by |residual|:');
    for (let i = 0; i < Math.min(20, sorted.length); i++) {
        const { norm, idx } = sorted[i];
        const key = residualOrbitKeys[idx];
        const vals = data.orbitSums[key];
        console.log(`  ${key}: |resid|=${norm.toFixed(2)}, sums=[${vals.slice(0,4).map(v=>v.toFixed(0)).join(',')}...]`);
    }

    // ─── Try to identify the invariant(s) ────────────────────────────────────
    console.log('\n=== Invariant Identification ===\n');
    
    // For each residual direction, show the projection of all orbits onto it
    // This gives the "coefficient" of each W₅ invariant for each orbit
    for (let d = 0; d < Math.min(residDim, 5); d++) {
        const dir = residQ[d];
        console.log(`\nW₅ invariant #${d+1} (projection onto direction ${d+1}):`);
        
        // Project each orbit's sum vector onto this direction
        const projections = [];
        for (const key of orbitKeys) {
            const y = data.orbitSums[key];
            let dot = 0;
            for (let k = 0; k < numPrimes; k++) dot += dir[k] * y[k];
            if (Math.abs(dot) > 0.5) {
                projections.push({ key, dot });
            }
        }
        
        // Sort by absolute projection
        projections.sort((a, b) => Math.abs(b.dot) - Math.abs(a.dot));
        
        console.log(`  ${projections.length} orbits have nonzero projection`);
        console.log(`  Top 10:`);
        for (let i = 0; i < Math.min(10, projections.length); i++) {
            console.log(`    ${projections[i].key}: proj=${projections[i].dot.toFixed(4)}`);
        }
        
        // Extract the invariant values (what does this direction evaluate to for each prime?)
        console.log(`  Invariant values per prime:`);
        const invVals = primes.map((p, k) => `p=${p}: ${dir[k].toFixed(8)}`);
        console.log(`    ${invVals.join('\n    ')}`);
    }
}

// ─── Also try: build ALL orbit sums as matrix and do SVD directly ────────────

console.log('\n=== Direct SVD of orbit-sum matrix ===\n');

// Build matrix: rows = orbits, cols = primes
// Center each row (subtract mean? No, keep raw)
// Find rank of the full matrix
const allVecs = orbitKeys.map(key => data.orbitSums[key]);
const fullQ = qrWithRelativeTol(allVecs, numPrimes, 1e-10);
console.log(`Rank of full orbit-sum matrix: ${fullQ.length} (out of ${numPrimes} possible)`);

// The orbit sums span a subspace of R^11. If rank < 11, the data lives in a lower-dim subspace.
// If rank = 11, the orbit sums span all of R^11.

// Now check: what is the rank of the polynomial-predicted part?
const { cols: fullBasisCols } = buildBasis(5, 2);
const fullBasisQ = qrWithRelativeTol(fullBasisCols, numPrimes, 1e-10);
console.log(`Rank of full polynomial basis (deg≤5, u≤2): ${fullBasisQ.length}`);

// The key question: is the orbit-sum space strictly larger than the polynomial space?
// If both have rank 11, they span the same space, and we can't distinguish polynomial from non-polynomial.
console.log();

// ─── Final approach: incremental basis building ──────────────────────────────
// Start with the polynomial basis and check if adding orbit sums increases the span

console.log('=== Incremental span analysis ===\n');

const polyBasis = buildBasis(5, 2);
const polyQ = qrWithRelativeTol(polyBasis.cols, numPrimes, 1e-10);
console.log(`Polynomial basis rank: ${polyQ.length}`);

if (polyQ.length === numPrimes) {
    console.log(`\nNote: The polynomial basis (${polyBasis.names.length} functions) spans all of R^${numPrimes}.`);
    console.log(`With ${numPrimes} primes and ${polyBasis.names.length} basis functions (rank ${polyQ.length}),`);
    console.log(`every orbit sum can be expressed as a polynomial — no residuals detectable.`);
    console.log(`\nTo detect W₅ invariants, either:`);
    console.log(`  1. Use more primes (need ≥ ${polyBasis.names.length + 1} for 1 DOF)`);
    console.log(`  2. Use a smaller polynomial basis`);
    console.log();
    
    // Try with just {1, p, ..., p^5} (6 terms, 5 DOF for u-dependent + invariants)
    console.log('--- Analysis with p-only basis (6 terms, 5 DOF) ---');
    const pOnlyBasis = buildBasis(5, 0);
    const pOnlyQ = qrWithRelativeTol(pOnlyBasis.cols, numPrimes, 1e-10);
    console.log(`p-only basis rank: ${pOnlyQ.length}`);
    
    let pOnlyResidVecs = [];
    let pOnlyResidKeys = [];
    for (const key of orbitKeys) {
        const y = new Float64Array(data.orbitSums[key]);
        const { resid, residNorm } = projectAndResidual(pOnlyQ, y);
        let yNorm = 0;
        for (let k = 0; k < numPrimes; k++) yNorm += y[k] * y[k];
        yNorm = Math.sqrt(yNorm);
        if (residNorm > 1e-6 * yNorm && residNorm > 0.5) {
            pOnlyResidVecs.push(Array.from(resid));
            pOnlyResidKeys.push(key);
        }
    }
    
    const pOnlyResidQ = qrWithRelativeTol(pOnlyResidVecs, numPrimes, 1e-8);
    console.log(`Orbits with residuals (beyond p-polynomial): ${pOnlyResidVecs.length}`);
    console.log(`Residual space rank: ${pOnlyResidQ.length} (expected ≤ ${numPrimes - pOnlyQ.length})`);
    console.log(`This means: ${pOnlyResidQ.length} independent u-dependent or invariant directions`);
    console.log();
    
    // Now add u, u*p, u*p² one by one and track how residual dimension decreases
    console.log('--- Incremental u-basis expansion ---');
    let currentBasisCols = [...pOnlyBasis.cols];
    let currentNames = [...pOnlyBasis.names];
    
    const uTerms = [
        { name: 'u', fn: (p, i) => uValues[i] },
        { name: 'u·p', fn: (p, i) => uValues[i] * p },
        { name: 'u·p²', fn: (p, i) => uValues[i] * p * p },
        { name: 'u·p³', fn: (p, i) => uValues[i] * p * p * p },
        { name: 'u·p⁴', fn: (p, i) => uValues[i] * p * p * p * p },
        { name: 'u²', fn: (p, i) => uValues[i] * uValues[i] },
        { name: 'u²·p', fn: (p, i) => uValues[i] * uValues[i] * p },
        { name: 'u²·p²', fn: (p, i) => uValues[i] * uValues[i] * p * p },
        { name: 'u²·p³', fn: (p, i) => uValues[i] * uValues[i] * p * p * p },
    ];
    
    for (const term of uTerms) {
        const col = primes.map((p, i) => term.fn(p, i));
        currentBasisCols.push(col);
        currentNames.push(term.name);
        
        const Q = qrWithRelativeTol(currentBasisCols, numPrimes, 1e-10);
        const rank = Q.length;
        const dof = numPrimes - rank;
        
        if (dof <= 0) {
            console.log(`  + ${term.name}: rank=${rank} → basis spans R^${numPrimes}, no DOF left. Stop.`);
            break;
        }
        
        // Count residuals
        let nResid = 0;
        const residVecs = [];
        for (const key of orbitKeys) {
            const y = new Float64Array(data.orbitSums[key]);
            const { residNorm } = projectAndResidual(Q, y);
            let yNorm = 0;
            for (let k = 0; k < numPrimes; k++) yNorm += y[k] * y[k];
            yNorm = Math.sqrt(yNorm);
            if (residNorm > 1e-6 * yNorm && residNorm > 0.5) {
                nResid++;
                residVecs.push(Array.from(y.map((v, k) => v - projectAndResidual(Q, y).proj[k])));
            }
        }
        
        const rQ = residVecs.length > 0 ? qrWithRelativeTol(residVecs, numPrimes, 1e-8) : [];
        console.log(`  + ${term.name}: rank=${rank}, DOF=${dof}, orbits w/ resid=${nResid}, resid dim=${rQ.length}`);
    }
}

// ─── Save enhanced results ───────────────────────────────────────────────────

const enhanced = {
    ...data,
    analysis: {
        numNonzeroOrbits: orbitKeys.length,
        basisConfigs: basisConfigs.map(cfg => {
            const { cols, names } = buildBasis(cfg.maxDeg, cfg.maxU);
            const Q = qrWithRelativeTol(cols, numPrimes);
            return {
                label: cfg.label,
                numFunctions: names.length,
                rank: Q.length,
                dof: numPrimes - Q.length,
            };
        }),
    }
};

fs.writeFileSync('exp16_wht5_results.json', JSON.stringify(enhanced, null, 2));
console.log('\nEnhanced results saved to exp16_wht5_results.json');
console.log('DONE.');
