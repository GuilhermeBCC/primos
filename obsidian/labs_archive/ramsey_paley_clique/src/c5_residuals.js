#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// c₅: Analyze RESIDUALS from degree-8 polynomial fit
//
// If residuals correlate with some number-theoretic quantity
// (like p mod 3, or c,d from p = c²+3d²), we find the
// missing structure.
// ═══════════════════════════════════════════════════════════

const allData = require('./c5_data_1000.json');

// Compute c,d where p = c² + 3d² (for p ≡ 1 mod 3)
function eisenstein(p) {
    for (let d = 1; 3*d*d < p; d++)
        for (let c = 1; c*c + 3*d*d <= p; c++)
            if (c*c + 3*d*d === p) return [c, d];
    return null;
}

// Compute x,y where p = x² + x*y + y² (norm form of Z[ω])
function normForm(p) {
    for (let x = 0; x*x <= p; x++)
        for (let y = 0; y <= x; y++)
            if (x*x + x*y + y*y === p) return [x, y];
    return null;
}

// Compute the Jacobi sum J₃ contribution
// For the pentagon sum, we might need p = x² + 5y² (for p ≡ 1 mod 5)
function quinticForm(p) {
    for (let y = 1; 5*y*y < p; y++)
        for (let x = 1; x*x + 5*y*y <= p; x++)
            if (x*x + 5*y*y === p) return [x, y];
    return null;
}

// STEP 1: Compute polynomial fit using normal equations
function Rat(n) { return [BigInt(Math.round(n)), 1n]; }
function radd([an,ad], [bn,bd]) { return simplify([an*bd + bn*ad, ad*bd]); }
function rsub([an,ad], [bn,bd]) { return simplify([an*bd - bn*ad, ad*bd]); }
function rmul([an,ad], [bn,bd]) { return simplify([an*bn, ad*bd]); }
function rdiv([an,ad], [bn,bd]) { return simplify([an*bd, ad*bn]); }
function simplify([n, d]) {
    if (n === 0n) return [0n, 1n];
    const g = gcd(n < 0n ? -n : n, d < 0n ? -d : d);
    let nn = n/g, dd = d/g;
    if (dd < 0n) { nn = -nn; dd = -dd; }
    return [nn, dd];
}
function gcd(a, b) { while (b > 0n) { [a, b] = [b, a % b]; } return a; }

function solveExact(rows, rhs) {
    const n = rows.length;
    const M = rows.map((row, i) => [...row.map(v => Rat(v)), Rat(rhs[i])]);
    for (let col = 0; col < n; col++) {
        let piv = -1;
        for (let row = col; row < n; row++) if (M[row][col][0] !== 0n) { piv = row; break; }
        if (piv === -1) return null;
        [M[col], M[piv]] = [M[piv], M[col]];
        for (let row = col + 1; row < n; row++) {
            if (M[row][col][0] === 0n) continue;
            const f = rdiv(M[row][col], M[col][col]);
            for (let j = col; j <= n; j++) M[row][j] = rsub(M[row][j], rmul(f, M[col][j]));
        }
    }
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        let v = M[i][n];
        for (let j = i + 1; j < n; j++) v = rsub(v, rmul(M[i][j], x[j]));
        x[i] = rdiv(v, M[i][i]);
    }
    return x;
}

// Even-degree monomials ≤ 8
function genEvenMonoms() {
    const terms = [];
    for (let d = 0; d <= 8; d += 2)
        for (let i = 0; i <= d; i++)
            terms.push({ ai: i, bj: d - i });
    return terms;
}

const terms = genEvenMonoms();
const M = terms.length;
const N = allData.length;
const c3vals = allData.map(d => d.c3);
const rows = allData.map(d => terms.map(t => d.a ** t.ai * d.b ** t.bj));

const ATA = Array.from({length: M}, () => new Array(M).fill(0));
const ATb = new Array(M).fill(0);
for (let i = 0; i < N; i++) {
    for (let j = 0; j < M; j++) {
        ATb[j] += rows[i][j] * c3vals[i];
        for (let k = 0; k < M; k++) ATA[j][k] += rows[i][j] * rows[i][k];
    }
}

const sol = solveExact(ATA, ATb);

// Compute residuals
const residuals = [];
for (let i = 0; i < N; i++) {
    let pred = 0;
    for (let j = 0; j < M; j++) pred += Number(sol[j][0]) / Number(sol[j][1]) * rows[i][j];
    const d = allData[i];
    const resid = d.c3 - pred;
    const ei = eisenstein(d.p);
    const qf = quinticForm(d.p);
    
    residuals.push({
        ...d, pred: Math.round(pred), resid: Math.round(resid * 10) / 10,
        mod3: d.p % 3, mod5: d.p % 5, mod8: d.p % 8, mod12: d.p % 12,
        mod24: d.p % 24,
        c: ei ? ei[0] : null, d_eis: ei ? ei[1] : null,
        qx: qf ? qf[0] : null, qy: qf ? qf[1] : null,
        chi2: d.p % 8 === 1 || d.p % 8 === 7 ? 1 : -1,
        chi3: d.p % 12 === 1 || d.p % 12 === 11 ? 1 : -1,
    });
}

// Print sorted by |residual|
residuals.sort((a, b) => Math.abs(b.resid) - Math.abs(a.resid));

console.log(`  ═══ Residuals from degree-8 even polynomial ═══\n`);
console.log(`  ${'p'.padStart(5)} ${'a'.padStart(3)} ${'b'.padStart(3)} ${'c3'.padStart(7)} ${'pred'.padStart(7)} ${'resid'.padStart(8)} ${'%3'.padStart(3)} ${'%5'.padStart(3)} ${'%8'.padStart(3)} ${'%12'.padStart(4)} ${'%24'.padStart(4)} ${'c'.padStart(3)} ${'d'.padStart(3)} ${'qx'.padStart(3)} ${'qy'.padStart(3)}`);

for (const r of residuals.slice(0, 40)) {
    console.log(`  ${String(r.p).padStart(5)} ${String(r.a).padStart(3)} ${String(r.b).padStart(3)} ${String(r.c3).padStart(7)} ${String(r.pred).padStart(7)} ${String(r.resid).padStart(8)} ${String(r.mod3).padStart(3)} ${String(r.mod5).padStart(3)} ${String(r.mod8).padStart(3)} ${String(r.mod12).padStart(4)} ${String(r.mod24).padStart(4)} ${String(r.c||'-').padStart(3)} ${String(r.d_eis||'-').padStart(3)} ${String(r.qx||'-').padStart(3)} ${String(r.qy||'-').padStart(3)}`);
}

// Look for patterns: does residual correlate with any mod class?
console.log(`\n  ═══ Residual statistics by mod class ═══\n`);

for (const modVal of [3, 5, 8, 12, 24]) {
    const classes = {};
    for (const r of residuals) {
        const cls = r.p % modVal;
        if (!classes[cls]) classes[cls] = [];
        classes[cls].push(r.resid);
    }
    console.log(`  mod ${modVal}:`);
    for (const [cls, vals] of Object.entries(classes).sort((a,b) => +a[0] - +b[0])) {
        const mean = vals.reduce((s,v) => s+v, 0) / vals.length;
        const rms = Math.sqrt(vals.reduce((s,v) => s+v*v, 0) / vals.length);
        console.log(`    ${cls}: n=${vals.length}, mean=${mean.toFixed(1)}, rms=${rms.toFixed(1)}`);
    }
}

// Check if residual correlates with Eisenstein (c,d) or quintic (qx,qy)
console.log(`\n  ═══ Residual vs Eisenstein/Quintic ═══\n`);
for (const r of residuals.slice(0, 20)) {
    const cd_prod = r.c && r.d_eis ? r.c * r.d_eis : null;
    console.log(`  P_${String(r.p).padStart(3)}: resid=${String(r.resid).padStart(8)}, c=${r.c||'-'}, d=${r.d_eis||'-'}, c*d=${cd_prod||'-'}, χ(3)=${r.chi3}`);
}
