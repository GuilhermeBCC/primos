#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: MODELO COM ab (Imaginary part do inteiro de Gauss)
//
// Para c₄: fórmula depende de p e Re(π²) = a²-b² = u
// Para c₅: fórmula depende de p, u, E ab = Im(π²)/2
//
// Isto porque subsets intermediários de K₅ geram somas
// de Jacobi que envolvem AMBAS as partes (real e imaginária).
//
// Modelo: f/(p-1) = αp³ + βp² + γp + δ + (εp+ζ)u + θ·ab
// 7 unknowns, 12 data points → 5 para validação
//
// Nota: (ab)² = (p²-u²)/4, mas ab tem sinal definido (>0)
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

// Gaussian elimination with fractions [num, den] for exact arithmetic
function solveRational(A_in, b_in) {
    const n = A_in.length, m = A_in[0].length;
    if (n < m) { console.log("Underdetermined!"); return null; }
    
    // Use normal equations if overdetermined: (AᵗA)x = Aᵗb
    let AA, bb;
    if (n > m) {
        AA = Array.from({length: m}, (_, i) =>
            Array.from({length: m}, (_, j) =>
                A_in.reduce((s, row) => s + row[i] * row[j], 0)
            )
        );
        bb = Array.from({length: m}, (_, i) =>
            A_in.reduce((s, row, k) => s + row[i] * b_in[k], 0)
        );
    } else {
        AA = A_in.map(row => [...row]);
        bb = [...b_in];
    }
    
    const sz = AA.length;
    const aug = AA.map((row, i) => [...row, bb[i]]);
    
    for (let col = 0; col < sz; col++) {
        let maxRow = col;
        for (let row = col + 1; row < sz; row++)
            if (Math.abs(aug[row][col]) > Math.abs(aug[maxRow][col])) maxRow = row;
        [aug[col], aug[maxRow]] = [aug[maxRow], aug[col]];
        
        if (Math.abs(aug[col][col]) < 1e-15) { console.log(`Singular at ${col}`); return null; }
        
        for (let row = col + 1; row < sz; row++) {
            const f = aug[row][col] / aug[col][col];
            for (let j = col; j <= sz; j++) aug[row][j] -= f * aug[col][j];
        }
    }
    
    const x = new Array(sz);
    for (let i = sz - 1; i >= 0; i--) {
        x[i] = aug[i][sz];
        for (let j = i + 1; j < sz; j++) x[i] -= aug[i][j] * x[j];
        x[i] /= aug[i][i];
    }
    return x;
}

// ═══════════════════════════════════════════════════════════
// Collect data
// ═══════════════════════════════════════════════════════════

const allData = [];
for (const p of [5, 13, 17, 29, 37]) {
    const [a, b] = gaussCanonical(p);
    allData.push({ p, a, b, u: a*a-b*b, ab: a*b, fpm1: 0, c5: 0 });
}
console.log(`  Computing...`);
for (const p of [41, 53, 61, 73, 89, 97, 101]) {
    const start = Date.now();
    const full = computeC5Full(p);
    const [a, b] = gaussCanonical(p);
    allData.push({ p, a, b, u: a*a-b*b, ab: a*b, fpm1: full/(p-1), c5: p*full/122880 });
    console.log(`  P_${p} (${((Date.now()-start)/1000).toFixed(1)}s): a=${a}, b=${b}, ab=${a*b}, c₅=${p*full/122880}`);
}

console.log(`\n${'═'.repeat(70)}`);

// ═══════════════════════════════════════════════════════════
// Test multiple models systematically
// ═══════════════════════════════════════════════════════════

const models = [
    {
        name: 'A: p³+p²+p+1 + (p+1)u + ab',
        basis: ['p³','p²','p','1','pu','u','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.ab]
    },
    {
        name: 'B: p³+p²+p+1 + (p+1)u + p·ab + ab',
        basis: ['p³','p²','p','1','pu','u','p·ab','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.p*d.ab, d.ab]
    },
    {
        name: 'C: p³+p²+p+1 + (p+1)u + u² + ab',
        basis: ['p³','p²','p','1','pu','u','u²','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2, d.ab]
    },
    {
        name: 'D: p³+p²+p+1 + (p+1)u + u² + p·ab + ab',
        basis: ['p³','p²','p','1','pu','u','u²','p·ab','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2, d.p*d.ab, d.ab]
    },
    {
        name: 'E: p³+p²+p+1 + (p+1)u + u² + (p+1)ab',
        basis: ['p³','p²','p','1','pu','u','u²','p·ab','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u**2, d.p*d.ab, d.ab]
    },
    {
        name: 'F: p³+p²+p+1 + (p²+p+1)u + u² + (p+1)ab',
        basis: ['p³','p²','p','1','p²u','pu','u','u²','p·ab','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p**2*d.u, d.p*d.u, d.u, d.u**2, d.p*d.ab, d.ab]
    },
    {
        name: 'G: p³+p²+p+1 + (p+1)u + u·ab + ab',
        basis: ['p³','p²','p','1','pu','u','u·ab','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.u*d.ab, d.ab]
    },
    {
        name: 'H: p³+p²+p+1 + (p+1)u + (p+1)u² + (p+1)ab',
        basis: ['p³','p²','p','1','pu','u','pu²','u²','p·ab','ab'],
        fn: d => [d.p**3, d.p**2, d.p, 1, d.p*d.u, d.u, d.p*d.u**2, d.u**2, d.p*d.ab, d.ab]
    },
];

for (const model of models) {
    const nVars = model.basis.length;
    if (nVars > allData.length) continue;
    
    const A = allData.map(d => model.fn(d));
    const b = allData.map(d => d.fpm1);
    
    const sol = solveRational(A, b);
    if (!sol) continue;
    
    // Verify on all data
    let maxErr = 0;
    let allOk = true;
    for (let i = 0; i < allData.length; i++) {
        const vals = model.fn(allData[i]);
        let pred = 0;
        for (let j = 0; j < nVars; j++) pred += sol[j] * vals[j];
        const err = Math.abs(pred - allData[i].fpm1);
        maxErr = Math.max(maxErr, err);
        if (err > 0.5) allOk = false;
    }
    
    const status = allOk ? '✅' : `❌ (maxErr=${maxErr.toFixed(1)})`;
    console.log(`  ${model.name}: ${status}`);
    
    if (allOk) {
        console.log(`    Coeficientes:`);
        for (let i = 0; i < nVars; i++) {
            // Find nearest simple fraction
            const val = sol[i];
            let found = false;
            for (const den of [1,2,3,4,5,6,7,8,10,12,15,16,20,24,30,48,60,120,240,384]) {
                const num = val * den;
                if (Math.abs(num - Math.round(num)) < 0.001) {
                    console.log(`      ${model.basis[i]}: ${Math.round(num)}/${den}`);
                    found = true;
                    break;
                }
            }
            if (!found) console.log(`      ${model.basis[i]}: ${val.toFixed(6)} (non-simple)`);
        }
        
        console.log(`\n    Verificação detalhada:`);
        for (const d of allData) {
            const vals = model.fn(d);
            let pred = 0;
            for (let j = 0; j < nVars; j++) pred += sol[j] * vals[j];
            const c5_pred = d.p * (d.p-1) * pred / 122880;
            console.log(`      P_${String(d.p).padStart(3)}: f/(p-1)=${pred.toFixed(1)}, c₅_pred=${c5_pred.toFixed(1)}, c₅_real=${d.c5} ${Math.abs(c5_pred - d.c5) < 0.5 ? '✅' : '❌'}`);
        }
        break; // Stop at first working model
    }
}
