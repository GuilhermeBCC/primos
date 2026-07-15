const fs = require('fs');

const data = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf8')).filter(d => d.p >= 97 && d.p <= 2969);

function getBaseFeatures(d) {
    const p = d.p, u = d.u;
    const c5 = d.c5;
    const invA = d.invA, invB = d.invB, invC = d.invC;
    const P1_sq = d.P1_sq, Tq2 = d.Tq2, invH = d.invH, Sdisc2 = d.Sdisc2;
    const G2_A_cr2 = d.G2_A_cross2, c4g = d.c4g;
    const M4_vert = d.M4_vert;
    const tri_e2 = d.tri_e2, q_e2 = d.q_e2;
    const quint_e2 = d.quint_e2, quint_e1 = d.quint_e1;
    
    return [
        p**5, p**4, p**3, p**2, p, 1,
        u*p**3, u*p**2, u*p, u,
        u*u*p**2, u*u*p, u*u,
        u*u*u*p**2, u*u*u*p, u*u*u,
        c5, c5*p, c5*u, c5*p*p, c5*u*u,
        invA, invB, invC,
        invA*p, invB*p, invC*p,
        invA*u, invB*u, invC*u,
        P1_sq*u, Tq2, Tq2*p,
        invH*u, Sdisc2,
        G2_A_cr2, c4g,
        G2_A_cr2*G2_A_cr2, M4_vert,
        tri_e2, q_e2, quint_e2, quint_e1
    ];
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
const X = data.map(getBaseFeatures);
const { beta, resid } = regression(y, X);
const maxResid = Math.max(...resid.map(Math.abs));
console.log('JS OLS max residual:', maxResid);
console.log('JS OLS RMSE:', Math.sqrt(resid.reduce((s, r) => s + r*r, 0) / data.length));
