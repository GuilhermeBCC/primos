#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: SEPARAÇÃO POR p mod 8
//
// Para p ≡ 1 mod 4 (requisito do Paley graph):
//   p ≡ 1 mod 8: χ(2) = +1 (2 é QR mod p)
//   p ≡ 5 mod 8: χ(2) = -1 (2 NÃO é QR mod p)
//
// Esta distinção afeta a estrutura do Paley graph
// e pode gerar fórmulas DIFERENTES para c₅.
// ═══════════════════════════════════════════════════════════

function gaussCanonical(p) {
    for (let a = 1; a * a <= p; a += 2)
        for (let b = 2; b * b <= p; b += 2)
            if (a * a + b * b === p) return [a, b];
    return null;
}

function computeC5Full(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR.has(m) ? 1 : -1; };
    let full = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                for (let e = 1; e < p; e++) {
                    if (e === b || e === c || e === d) continue;
                    full += (1+chi(b))*(1+chi(c))*(1+chi(d))*(1+chi(e))*
                           (1+chi(b-c))*(1+chi(b-d))*(1+chi(b-e))*
                           (1+chi(c-d))*(1+chi(c-e))*(1+chi(d-e));
                }
            }
        }
    return full;
}

// Collect data  
const allData = [];
for (const p of [5, 13, 17, 29, 37]) {
    const [a, b] = gaussCanonical(p);
    allData.push({ p, a, b, u: a*a-b*b, F: 0, c5: 0, mod8: p % 8 });
}
console.log(`  Computing...`);
for (const p of [41, 53, 61, 73, 89, 97, 101]) {
    const start = Date.now();
    const full = computeC5Full(p);
    const [a, b] = gaussCanonical(p);
    const F = full / ((p-1) * 1024);
    const c5 = p * (p-1) * F / 120;
    allData.push({ p, a, b, u: a*a-b*b, F, c5, mod8: p % 8 });
    console.log(`  P_${p} (${((Date.now()-start)/1000).toFixed(1)}s): F=${F}, c₅=${c5}, p%8=${p%8}`);
}

// Separate by p mod 8
const class1 = allData.filter(d => d.mod8 === 1);
const class5 = allData.filter(d => d.mod8 === 5);

console.log(`\n${'═'.repeat(70)}`);
console.log(`  SEPARAÇÃO POR p mod 8`);
console.log(`${'═'.repeat(70)}`);

console.log(`\n  p ≡ 1 mod 8 (χ(2)=+1): ${class1.length} primos`);
for (const d of class1) {
    console.log(`    P_${d.p}: a=${d.a}, b=${d.b}, u=${d.u}, F=${d.F}`);
}

console.log(`\n  p ≡ 5 mod 8 (χ(2)=-1): ${class5.length} primos`);
for (const d of class5) {
    console.log(`    P_${d.p}: a=${d.a}, b=${d.b}, u=${d.u}, F=${d.F}`);
}

// ═══════════════════════════════════════════════════════════
// Fit F = polynomial in (p, u) SEPARATELY for each class
// ═══════════════════════════════════════════════════════════

function solve(A, b) {
    const n = A.length, m = A[0].length;
    const aug = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < Math.min(n, m); col++) {
        let maxRow = col;
        for (let row = col + 1; row < n; row++)
            if (Math.abs(aug[row][col]) > Math.abs(aug[maxRow][col])) maxRow = row;
        [aug[col], aug[maxRow]] = [aug[maxRow], aug[col]];
        if (Math.abs(aug[col][col]) < 1e-10) return null;
        for (let row = col + 1; row < n; row++) {
            const f = aug[row][col] / aug[col][col];
            for (let j = col; j <= m; j++) aug[row][j] -= f * aug[col][j];
        }
    }
    if (n > m) {
        // Check overdetermined consistency
        for (let row = m; row < n; row++) {
            if (Math.abs(aug[row][m]) > 0.5) return null; // inconsistent
        }
    }
    const x = new Array(Math.min(n, m));
    for (let i = Math.min(n, m) - 1; i >= 0; i--) {
        x[i] = aug[i][m];
        for (let j = i + 1; j < Math.min(n, m); j++) x[i] -= aug[i][j] * x[j];
        x[i] /= aug[i][i];
    }
    return x;
}

function leastSquares(A, b) {
    const m = A[0].length;
    const AtA = Array.from({length: m}, (_, i) =>
        Array.from({length: m}, (_, j) => A.reduce((s, row) => s + row[i]*row[j], 0))
    );
    const Atb = Array.from({length: m}, (_, i) => A.reduce((s, row, k) => s + row[i]*b[k], 0));
    return solve(AtA.map((row, i) => [...row]), Atb);
}

// Try various models for each class
const models = [
    { name: 'p²+p+1', basis: d => [d.p**2, d.p, 1] },
    { name: 'p²+p+1+u', basis: d => [d.p**2, d.p, 1, d.u] },
    { name: 'p³+p²+p+1', basis: d => [d.p**3, d.p**2, d.p, 1] },
    { name: 'p³+p²+p+1+u', basis: d => [d.p**3, d.p**2, d.p, 1, d.u] },
    { name: 'p³+p²+p+1+pu+u', basis: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p²+p+1+pu+u', basis: d => [d.p**2, d.p, 1, d.p*d.u, d.u] },
    { name: 'p²+p+1+u+u²', basis: d => [d.p**2, d.p, 1, d.u, d.u**2] },
    { name: 'p³+p²+p+1+u+u²', basis: d => [d.p**3, d.p**2, d.p, 1, d.u, d.u**2] },
    { name: 'p³+p²+p+1+pu+u+u²', basis: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2] },
];

for (const cls of [{ name: 'p≡1 mod 8', data: class1 }, { name: 'p≡5 mod 8', data: class5 }]) {
    console.log(`\n  ── ${cls.name} (${cls.data.length} pontos) ──`);
    
    for (const model of models) {
        const nVars = model.basis(cls.data[0]).length;
        if (nVars > cls.data.length) continue;
        
        const A = cls.data.map(d => model.basis(d));
        const b = cls.data.map(d => d.F);
        
        const sol = nVars === cls.data.length ? solve(A, b) : leastSquares(A, b);
        if (!sol) continue;
        
        let maxErr = 0;
        for (let i = 0; i < cls.data.length; i++) {
            const vals = model.basis(cls.data[i]);
            let pred = vals.reduce((s, v, j) => s + sol[j] * v, 0);
            maxErr = Math.max(maxErr, Math.abs(pred - cls.data[i].F));
        }
        
        const ok = maxErr < 0.5;
        if (ok) {
            console.log(`    ✅ ${model.name}: maxErr=${maxErr.toFixed(4)}`);
            for (let i = 0; i < nVars; i++) {
                const val = sol[i];
                let frac = `${val.toFixed(6)}`;
                for (const den of [1,2,3,4,5,6,7,8,10,12,15,16,20,24,30,32,40,48,60,64,120,128,192,240,256,384,480,768,960,1536]) {
                    const num = val * den;
                    if (Math.abs(num - Math.round(num)) < 0.001) { frac = `${Math.round(num)}/${den}`; break; }
                }
                const terms = ['p³','p²','p','1','pu','u','u²'];
                console.log(`      coeff[${i}] = ${frac}`);
            }
            
            // Verify
            for (const d of cls.data) {
                const vals = model.basis(d);
                let pred = vals.reduce((s, v, j) => s + sol[j] * v, 0);
                console.log(`      P_${d.p}: pred=${pred.toFixed(2)}, real=${d.F} ${Math.abs(pred-d.F) < 0.5 ? '✅' : '❌'}`);
            }
        } else if (maxErr < 100) {
            console.log(`    ⚠️ ${model.name}: maxErr=${maxErr.toFixed(2)}`);
        }
    }
}

// ═══════════════════════════════════════════════════════════
// Also try: UNIFIED model with (p mod 8) indicator
// F = P(p,u) + (-1)^{(p-1)/4} × Q(p,u)  
// where (-1)^{(p-1)/4} = +1 for p≡1(8), -1 for p≡5(8)
// ═══════════════════════════════════════════════════════════

console.log(`\n  ── UNIFIED: F = P(p,u) + χ(2)·Q(p,u) ──`);
// χ(2) = (-1)^{(p²-1)/8} = +1 if p≡±1(8), -1 if p≡±3(8)
// For p≡1(4): χ(2) = +1 if p≡1(8), -1 if p≡5(8)

const chi2 = p => (p % 8 === 1) ? 1 : -1;

const unifiedModels = [
    {
        name: 'base=p³p²p1pu+u, mod=p²p1pu+u',
        basis: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, 
                     chi2(d.p)*d.p**2, chi2(d.p)*d.p, chi2(d.p), chi2(d.p)*d.p*d.u, chi2(d.p)*d.u]
    },
    {
        name: 'base=p³p²p1+u, mod=p²p1+u',
        basis: d => [d.p**3, d.p**2, d.p, 1, d.u,
                     chi2(d.p)*d.p**2, chi2(d.p)*d.p, chi2(d.p), chi2(d.p)*d.u]
    },
    {
        name: 'base=p³p²p1+u, mod=p1+u',
        basis: d => [d.p**3, d.p**2, d.p, 1, d.u,
                     chi2(d.p)*d.p, chi2(d.p), chi2(d.p)*d.u]
    },
    {
        name: 'base=p²p1+u, mod=p²p1+u',
        basis: d => [d.p**2, d.p, 1, d.u,
                     chi2(d.p)*d.p**2, chi2(d.p)*d.p, chi2(d.p), chi2(d.p)*d.u]
    },
    {
        name: 'base=p³p²p1+pu+u, mod=pu+u',
        basis: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u,
                     chi2(d.p)*d.p*d.u, chi2(d.p)*d.u]
    },
    {
        name: 'base=p³p²p1+pu+u, mod=p²+p+1',
        basis: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u,
                     chi2(d.p)*d.p**2, chi2(d.p)*d.p, chi2(d.p)]
    },
    {
        name: 'base=p³p²p1+pu+u, mod=p1+pu+u',
        basis: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u,
                     chi2(d.p)*d.p, chi2(d.p), chi2(d.p)*d.p*d.u, chi2(d.p)*d.u]
    },
];

for (const model of unifiedModels) {
    const nVars = model.basis(allData[0]).length;
    if (nVars > allData.length) continue;
    
    const A = allData.map(d => model.basis(d));
    const b = allData.map(d => d.F);
    
    const sol = leastSquares(A, b);
    if (!sol) continue;
    
    let maxErr = 0;
    for (let i = 0; i < allData.length; i++) {
        const vals = model.basis(allData[i]);
        let pred = vals.reduce((s, v, j) => s + sol[j] * v, 0);
        maxErr = Math.max(maxErr, Math.abs(pred - allData[i].F));
    }
    
    const ok = maxErr < 0.5;
    if (ok) {
        console.log(`  ✅ ${model.name}: maxErr=${maxErr.toFixed(4)}`);
        for (let i = 0; i < nVars; i++) {
            const val = sol[i];
            let frac = `${val.toFixed(6)}`;
            for (const den of [1,2,3,4,5,6,7,8,10,12,15,16,20,24,30,32,40,48,60,64,120]) {
                const num = val * den;
                if (Math.abs(num - Math.round(num)) < 0.001) { frac = `${Math.round(num)}/${den}`; break; }
            }
            console.log(`    coeff[${i}] = ${frac}`);
        }
        for (const d of allData) {
            const vals = model.basis(d);
            let pred = vals.reduce((s, v, j) => s + sol[j] * v, 0);
            console.log(`    P_${String(d.p).padStart(3)}: F_pred=${pred.toFixed(1)}, F_real=${d.F} ${Math.abs(pred-d.F) < 0.5 ? '✅' : '❌'}`);
        }
    } else if (maxErr < 50) {
        console.log(`  ⚠️ ${model.name}: maxErr=${maxErr.toFixed(2)}`);
    }
}
