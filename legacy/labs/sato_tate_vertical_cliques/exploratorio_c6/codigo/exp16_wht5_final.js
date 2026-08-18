/**
 * exp16_wht5_final.js — Final analysis of 5-variable WHT with 16 primes
 */
const fs = require('fs');
const data = JSON.parse(fs.readFileSync('exp16_wht5_results.json', 'utf8'));
const primes = data.primes;
const uValues = data.uValues;
const numP = primes.length;
const orbitKeys = Object.keys(data.orbitSums);

console.log(`=== FINAL WHT5 ANALYSIS ===`);
console.log(`${numP} primes: ${primes.join(', ')}`);
console.log(`${data.numOrbits} S₅ orbits, ${orbitKeys.length} non-zero\n`);

function qr(columns, m, relTol = 1e-10) {
    const Q = [];
    const maxN = Math.max(...columns.map(c => { let s=0; for(let k=0;k<m;k++) s+=c[k]*c[k]; return Math.sqrt(s); }));
    const tol = relTol * maxN;
    for (const col of columns) {
        let v = new Float64Array(col);
        for (const q of Q) { let d=0; for(let k=0;k<m;k++) d+=q[k]*v[k]; for(let k=0;k<m;k++) v[k]-=d*q[k]; }
        let n=0; for(let k=0;k<m;k++) n+=v[k]*v[k]; n=Math.sqrt(n);
        if (n > tol) { for(let k=0;k<m;k++) v[k]/=n; Q.push(v); }
    }
    return Q;
}

function projResid(Q, y) {
    const m = y.length, proj = new Float64Array(m);
    for (const q of Q) { let d=0; for(let k=0;k<m;k++) d+=q[k]*y[k]; for(let k=0;k<m;k++) proj[k]+=d*q[k]; }
    const r = new Float64Array(m);
    let rn=0; for(let k=0;k<m;k++) { r[k]=y[k]-proj[k]; rn+=r[k]*r[k]; }
    return { resid: r, residNorm: Math.sqrt(rn) };
}

function buildBasis(maxDeg, maxU) {
    const cols=[], names=[];
    for (let b=0;b<=maxU;b++) for (let a=0;a+b<=maxDeg;a++) {
        names.push(b===0?(a===0?'1':`p^${a}`):(a===0?`u^${b}`:`u^${b}·p^${a}`));
        cols.push(primes.map((p,i)=>Math.pow(uValues[i],b)*Math.pow(p,a)));
    }
    return {cols,names};
}

// ─── Basis analysis ──────────────────────────────────────────────────────────
console.log('=== Polynomial Basis Rank Analysis ===\n');
const configs = [
    {d:3,u:0}, {d:3,u:1}, {d:3,u:2},
    {d:4,u:0}, {d:4,u:1}, {d:4,u:2},
    {d:5,u:0}, {d:5,u:1}, {d:5,u:2},
];
for (const c of configs) {
    const {cols,names} = buildBasis(c.d, c.u);
    const Q = qr(cols, numP);
    console.log(`  deg≤${c.d}, u≤${c.u}: ${names.length} funcs, rank=${Q.length}, DOF=${numP-Q.length}`);
}

// ─── Main analysis with full basis deg≤5, u≤2 ───────────────────────────────
console.log('\n=== Main Analysis: deg≤5, u≤2 (15 funcs) ===\n');
const {cols: bCols, names: bNames} = buildBasis(5, 2);
const bQ = qr(bCols, numP);
console.log(`Basis rank: ${bQ.length}, DOF: ${numP - bQ.length}`);

let nFit=0, nResid=0;
const residVecs=[], residKeys=[], residNorms=[];
for (const key of orbitKeys) {
    const y = new Float64Array(data.orbitSums[key]);
    const {resid, residNorm} = projResid(bQ, y);
    let yN=0; for(let k=0;k<numP;k++) yN+=y[k]*y[k]; yN=Math.sqrt(yN);
    if (residNorm > 1e-6*yN && residNorm > 0.5) {
        nResid++; residVecs.push(Array.from(resid)); residKeys.push(key); residNorms.push(residNorm);
    } else { nFit++; }
}

console.log(`Orbits fitting polynomial: ${nFit}`);
console.log(`Orbits with residuals: ${nResid}`);

// PCA of residuals
const rQ = qr(residVecs, numP, 1e-8);
console.log(`\nResidual space dimensionality: ${rQ.length}`);
console.log(`\n*** Number of independent W₅ invariants: ${rQ.length} ***\n`);

// Show residual directions
for (let d = 0; d < rQ.length; d++) {
    console.log(`W₅ direction #${d+1}:`);
    const dir = rQ[d];
    for (let k = 0; k < numP; k++) {
        console.log(`  p=${primes[k].toString().padStart(3)}: ${dir[k].toFixed(8)}`);
    }
    console.log();
}

// ─── Verify: are the residuals proportional to known sequences? ──────────────
console.log('=== Residual pattern analysis ===\n');

// Extract the raw residual values for the top orbits
const sorted = residNorms.map((n,i)=>({n,i})).sort((a,b)=>b.n-a.n);
console.log('Top 5 residual orbits with their residual vectors:');
for (let i = 0; i < Math.min(5, sorted.length); i++) {
    const idx = sorted[i].i;
    const key = residKeys[idx];
    const r = residVecs[idx];
    console.log(`  ${key}: |r|=${sorted[i].n.toFixed(2)}`);
    console.log(`    resid: [${r.map(v=>v.toFixed(2)).join(', ')}]`);
}

// ─── Check if residual directions correlate with known arithmetic functions ──
console.log('\n=== Testing correlation with arithmetic sequences ===\n');

// Compute some test sequences
function sumOfSquaresDecomp(p) {
    for (let a=1;a*a<=p;a+=2) { const r=p-a*a; const b=Math.round(Math.sqrt(r)); if(b>0&&b*b===r&&b%2===0) return{a,b}; }
}

const testSeqs = {
    'a': primes.map(p => sumOfSquaresDecomp(p).a),
    'b': primes.map(p => sumOfSquaresDecomp(p).b),
    'a*b': primes.map(p => { const d=sumOfSquaresDecomp(p); return d.a*d.b; }),
    'u³': uValues.map(u => u*u*u),
    'u³·p': primes.map((p,i) => uValues[i]**3*p),
    'u⁴': uValues.map(u => u**4),
};

// For each test sequence, project out the polynomial basis and check correlation with residual directions
for (const [name, seq] of Object.entries(testSeqs)) {
    const y = new Float64Array(seq);
    const {resid: seqResid, residNorm: seqRN} = projResid(bQ, y);
    let seqN=0; for(let k=0;k<numP;k++) seqN+=y[k]*y[k]; seqN=Math.sqrt(seqN);
    
    if (seqRN > 1e-6*seqN) {
        // Has a residual component - check correlation with W₅ directions
        const normedResid = new Float64Array(numP);
        for(let k=0;k<numP;k++) normedResid[k] = seqResid[k]/seqRN;
        
        for (let d = 0; d < rQ.length; d++) {
            let corr = 0;
            for(let k=0;k<numP;k++) corr += normedResid[k]*rQ[d][k];
            if (Math.abs(corr) > 0.1) {
                console.log(`  ${name} correlates with W₅ #${d+1}: r=${corr.toFixed(6)}`);
            }
        }
    } else {
        console.log(`  ${name}: purely polynomial (no residual component)`);
    }
}

// ─── Save final output ──────────────────────────────────────────────────────

const finalOutput = {
    numOrbits: data.numOrbits,
    orbitSizeDistribution: data.orbitSizeDistribution,
    primes,
    uValues,
    numW5Invariants: rQ.length,
    basisRank: bQ.length,
    basisDOF: numP - bQ.length,
    orbitsFittingPoly: nFit,
    orbitsWithResidual: nResid,
    residualDirections: rQ.map(d => Array.from(d)),
    topResidualOrbits: sorted.slice(0, 50).map(s => ({
        key: residKeys[s.i],
        residNorm: s.n,
        residual: residVecs[s.i],
    })),
    orbitSums: data.orbitSums,
};

fs.writeFileSync('exp16_wht5_results.json', JSON.stringify(finalOutput, null, 2));
console.log('\nFinal results saved to exp16_wht5_results.json');
