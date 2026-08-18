// exp17_test_g2_full.js
// Test if the CORRECT genus-2 invariant (full prefix) reduces c₇ residuals
const fs = require('fs');

const g2data = JSON.parse(fs.readFileSync('c7_genus2_full.json'));
const raw = JSON.parse(fs.readFileSync('exp16_w5_candidates.json'));
const w5data = raw.data;

// Merge datasets
const merged = [];
for (const g of g2data) {
    const w = w5data.find(d => d.p === g.p);
    if (w && g.c7 > 0) {
        merged.push({ ...w, ...g });
    }
}

console.log('Merged N=%d primes', merged.length);
const N = merged.length;
if (N < 5) { console.log('Too few primes. Need genus-2 data for more primes.'); process.exit(); }

const c7 = merged.map(d => d.c7);

function solve(X, Y) {
    const M = X[0].length, NN = X.length;
    const XtX = Array.from({length:M}, () => new Float64Array(M));
    const XtY = new Float64Array(M);
    for (let i = 0; i < NN; i++) for (let j = 0; j < M; j++) {
        XtY[j] += X[i][j]*Y[i];
        for (let k = 0; k < M; k++) XtX[j][k] += X[i][j]*X[i][k];
    }
    const aug = XtX.map((r,i)=>[...r,XtY[i]]);
    for (let c = 0; c < M; c++) {
        let mr=c, mv=Math.abs(aug[c][c]);
        for (let r=c+1;r<M;r++) if(Math.abs(aug[r][c])>mv){mr=r;mv=Math.abs(aug[r][c]);}
        [aug[c],aug[mr]]=[aug[mr],aug[c]];
        if(Math.abs(aug[c][c])<1e-15) continue;
        for (let r=0;r<M;r++){if(r===c)continue; const f=aug[r][c]/aug[c][c]; for(let k=c;k<=M;k++)aug[r][k]-=f*aug[c][k];}
    }
    return aug.map((r,i)=>Math.abs(r[i])>1e-15?r[M]/r[i]:0);
}

function testModel(name, X) {
    const M = X[0].length;
    const beta = solve(X, c7);
    const res = c7.map((y,i)=>{let p=0;for(let j=0;j<M;j++)p+=beta[j]*X[i][j];return y-p;});
    const maxR = Math.max(...res.map(Math.abs));
    const rms = Math.sqrt(res.reduce((s,r)=>s+r*r,0)/N);
    
    let maxLOO = 0;
    if (N > M + 2) {
        for (let leave=0;leave<N;leave++) {
            const Xt=X.filter((_,i)=>i!==leave);
            const Yt=c7.filter((_,i)=>i!==leave);
            const bt=solve(Xt,Yt);
            let pred=0;for(let j=0;j<M;j++)pred+=bt[j]*X[leave][j];
            maxLOO=Math.max(maxLOO,Math.abs(c7[leave]-pred));
        }
    }
    
    console.log('%s (M=%d, DOF=%d):', name, M, N-M);
    console.log('  Train: max|res|=%.1f, RMS=%.1f', maxR, rms);
    if (maxLOO > 0) console.log('  LOOCV: max|err|=%.1f (ratio=%.1f)', maxLOO, maxLOO/maxR);
    return { maxR, rms, maxLOO };
}

// Model 1: c6 base only (poly + c5 + invA/B/C)
const X_c6 = merged.map(d => {
    const p=d.p, u=d.u;
    return [p**5,p**4,p**3,p**2,p,1, u*p**3,u*p**2,u*p,u, u*u, d.c5,d.c5*p, d.invA,d.invB,d.invC];
});

// Model 2: c6 base + G2_full
const X_g2f = merged.map((d,i) => [...X_c6[i], d.G2_full, d.G2_full*d.p]);

// Model 3: c6 base + G2_sq
const X_g2s = merged.map((d,i) => [...X_c6[i], d.G2_sq, d.G2_sq*d.p]);

// Model 4: c6 base + G2_full + G2_sq
const X_g2fs = merged.map((d,i) => [...X_c6[i], d.G2_full, d.G2_sq, d.G2_full*d.p, d.G2_sq*d.p]);

// Model 5: c6 base + G2_edge (for comparison)
const X_g2e = merged.map((d,i) => [...X_c6[i], d.G2_edge, d.G2_edge*d.p]);

console.log('='.repeat(70));
console.log('GENUS-2 INVARIANT TEST (FULL PREFIX vs EDGE-ONLY)');
console.log('='.repeat(70));
console.log();

testModel('c6 base only', X_c6);
console.log();
testModel('+G2_full (full prefix)', X_g2f);
console.log();
testModel('+G2_sq (full prefix²)', X_g2s);
console.log();
testModel('+G2_full+G2_sq', X_g2fs);
console.log();
testModel('+G2_edge (edge-only)', X_g2e);
