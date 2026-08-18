/**
 * exp19_extend_dataset.js — Extend c7_full_analysis.json to p > 2000
 * ====================================================================
 * Computes ALL fields matching existing dataset structure for new primes.
 * 
 * Critical fields for Model C (37 terms):
 *   p, u, c5(=c3g), c7(=c5g), invA, invB, invC, invH, P1_sq, Tq2,
 *   Sdisc2, G2_A_cross2, c4g
 *
 * Additionally computes all other fields present in existing data for
 * completeness and future analysis.
 */

const fs = require('fs');

// ─── TARGET PRIMES ──────────────────────────────────────────────────────────
const TARGET_PRIMES = [
    2017, 2029, 2053, 2069, 2081, 2089, 2113, 2129, 2137, 2141,
    2153, 2161, 2213, 2221, 2237, 2269, 2273, 2281, 2293, 2297,
    2309, 2333, 2341, 2349, 2357, 2377, 2381, 2389, 2393, 2417
];

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0) return false;
    for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
    return true;
}

const VALID_PRIMES = TARGET_PRIMES.filter(p => {
    if (!isPrime(p)) { console.log(`WARNING: ${p} is NOT prime, skipping`); return false; }
    if (p % 4 !== 1) { console.log(`WARNING: ${p} ≢ 1 (mod 4), skipping`); return false; }
    return true;
});

console.log(`Target: ${VALID_PRIMES.length} valid primes`);

// ─── CORE MATH ──────────────────────────────────────────────────────────────

function modpow(base, exp, mod) {
    base = ((base % mod) + mod) % mod;
    let r = 1n, b = BigInt(base), e = BigInt(exp), m = BigInt(mod);
    while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; }
    return Number(r);
}

function buildChi(p) {
    const chi = new Int8Array(p);
    const half = (p - 1) / 2;
    for (let x = 1; x < p; x++) chi[x] = modpow(x, half, p) === p - 1 ? -1 : 1;
    return chi;
}

function gaussianDecomp(p) {
    for (let a = 1; a * a <= p; a++) {
        const rem = p - a * a;
        const b = Math.round(Math.sqrt(rem));
        if (b * b === rem && b > 0) {
            if (a % 2 === 1 && b % 2 === 0) return { a_dec: a, b_dec: b, u: a * a - b * b };
            if (a % 2 === 0 && b % 2 === 1) return { a_dec: b, b_dec: a, u: b * b - a * a };
        }
    }
    return null;
}

// ─── FROBENIUS TRACES a_p(E_{0,1,v}) ─────────────────────────────────────────

function computeAp(p, chi) {
    const ap = new Int32Array(p);
    const pB = BigInt(p);
    for (let v = 2; v < p; v++) {
        let s = 0;
        for (let t = 0; t < p; t++) {
            const tm1 = (t - 1 + p) % p;
            const tmv = (t - v + p) % p;
            // prod = t*(t-1)*(t-v) mod p — use BigInt to avoid overflow
            const prod = Number((BigInt(t) * BigInt(tm1) % pB) * BigInt(tmv) % pB);
            s += chi[prod];
        }
        ap[v] = -s;
    }
    return ap;
}

// ─── GAMMA & CLIQUE COUNTS ──────────────────────────────────────────────────

function buildGamma(p, chi) {
    const gamma = [];
    for (let v = 2; v < p; v++) {
        if (chi[v] === 1 && chi[v - 1] === 1) gamma.push(v);
    }
    return gamma;
}

function countCliques(p, chi, gamma) {
    const gN = gamma.length;
    const md = (a) => ((a % p) + p) % p;

    // Forward adjacency lists (j > i means gamma[j] > gamma[i] in the array)
    const adj = new Array(gN);
    for (let i = 0; i < gN; i++) {
        adj[i] = [];
        for (let j = i + 1; j < gN; j++) {
            if (chi[md(gamma[i] - gamma[j])] === 1) adj[i].push(j);
        }
    }

    // 3-cliques (triangles)
    let c3g = 0;
    for (let a = 0; a < gN; a++) {
        const na = new Set(adj[a]);
        for (const b of adj[a]) {
            for (const c of adj[b]) {
                if (na.has(c)) c3g++;
            }
        }
    }

    // 4-cliques
    let c4g = 0;
    for (let a = 0; a < gN; a++) {
        const na = new Set(adj[a]);
        for (const b of adj[a]) {
            const nab = adj[b].filter(c => na.has(c));
            for (let ic = 0; ic < nab.length; ic++) {
                const ncSet = new Set(adj[nab[ic]]);
                for (let id = ic + 1; id < nab.length; id++) {
                    if (ncSet.has(nab[id])) c4g++;
                }
            }
        }
    }

    // 5-cliques
    let c5g = 0;
    for (let a = 0; a < gN; a++) {
        const na = new Set(adj[a]);
        for (const b of adj[a]) {
            const nab = adj[b].filter(c => na.has(c));
            if (nab.length < 3) continue;
            for (let ic = 0; ic < nab.length; ic++) {
                const ncSet = new Set(adj[nab[ic]]);
                const nabc = [];
                for (let id = ic + 1; id < nab.length; id++) {
                    if (ncSet.has(nab[id])) nabc.push(nab[id]);
                }
                if (nabc.length < 2) continue;
                for (let id = 0; id < nabc.length; id++) {
                    const ndSet = new Set(adj[nabc[id]]);
                    for (let ie = id + 1; ie < nabc.length; ie++) {
                        if (ndSet.has(nabc[ie])) c5g++;
                    }
                }
            }
        }
        if (a % 50 === 0 && a > 0) process.stdout.write(`\r    5-clique: ${((a/gN)*100).toFixed(0)}%`);
    }
    return { c3g, c4g, c5g };
}

// ─── SINGLE-VARIABLE SUMS ───────────────────────────────────────────────────

function computeSingleVar(p, chi, ap) {
    const md = (a) => ((a % p) + p) % p;
    let M1=0,M2=0,M3=0,M4=0, Tv1=0,Tv2=0,Tv3=0, Tm1=0,Tm2=0,Tm3=0;
    let Tp1=0,Tp2=0, Tq1=0,Tq2=0, Sdisc1=0,Sdisc2=0, invH=0;
    let Rp1=0,Rp3=0,Rm3=0, Svv1_1=0,Svv1_2=0;
    let cliqueTrace=0, cliqueTrace2=0;
    let apQR=0,apNQR=0,apQR2=0,apNQR2=0;

    for (let v = 2; v < p; v++) {
        const cv = chi[v], cvm1 = chi[md(v-1)], cvp1 = chi[(v+1)%p];
        const a = ap[v], a2 = a*a, a3 = a*a2;
        const cv2m1 = cvm1 * cvp1;  // χ((v-1)(v+1)) = χ(v²-1)

        M1 += a; M2 += a2; M3 += a3; M4 += a2*a2;
        Tv1 += cv*a; Tv2 += cv*a2; Tv3 += cv*a3;
        Tm1 += cvm1*a; Tm2 += cvm1*a2; Tm3 += cvm1*a3;
        Tp1 += cv*cvm1*a; Tp2 += cv*cvm1*a2;
        Tq1 += cv2m1*a; Tq2 += cv2m1*a2;
        Sdisc1 += cv2m1*a;
        Sdisc2 += cv*cv2m1*a2;  // χ(v)·χ(v-1)·χ(v+1)·a²
        invH += cv2m1*a;
        Rp1 += cvp1*a; Rp3 += cvp1*a3; Rm3 += cvm1*a3;
        Svv1_1 += cv*cvp1*a; Svv1_2 += cv*cvp1*a2;
        if (cv===1 && cvm1===1) { cliqueTrace += a; cliqueTrace2 += a2; }
        if (cv===1) { apQR += a; apQR2 += a2; }
        else if (cv===-1) { apNQR += a; apNQR2 += a2; }
    }

    // P1_sq = Σ χ(v+1)·a²(v) — matches compute_c7_extended.js definition
    let P1_sq = 0;
    for (let v = 2; v < p; v++) P1_sq += chi[(v+1)%p] * ap[v] * ap[v];

    // consec = Σ_{v=2}^{p-2} a(v)*a(v+1)
    let consec = 0;
    for (let v = 2; v < p - 1; v++) consec += ap[v] * ap[v+1];

    // consecTw = Σ_{v=2}^{p-2} χ(v²-1)·a(v)*a(v+1)
    let consecTw = 0;
    for (let v = 2; v < p - 1; v++) {
        consecTw += chi[md(v-1)] * chi[(v+1)%p] * ap[v] * ap[v+1];
    }

    // linTw = Σ v·χ(v)·χ(v-1)·a(v)
    let linTw = 0;
    for (let v = 2; v < p; v++) linTw += v * chi[v] * chi[md(v-1)] * ap[v];

    // doubling = Σ a(v)*a(2v mod p) for 2v mod p ≥ 2
    let doubling = 0;
    for (let v = 2; v < p; v++) { const dv = (2*v)%p; if (dv >= 2) doubling += ap[v]*ap[dv]; }

    // squaring = Σ a(v)*a(v² mod p) for v² mod p ≥ 2
    let squaring = 0;
    const pB = BigInt(p);
    for (let v = 2; v < p; v++) {
        const v2 = Number((BigInt(v)*BigInt(v)) % pB);
        if (v2 >= 2) squaring += ap[v]*ap[v2];
    }

    // tw_quad_curve = Σ χ(v)χ(v-1)·a_p(E_{0,v,v²})
    let tw_quad_curve = 0;
    for (let v = 2; v < p; v++) {
        const cv = chi[v], cv1 = chi[md(v-1)];
        if (cv === 0 || cv1 === 0) continue;
        const v2 = Number((BigInt(v)*BigInt(v)) % pB);
        if (v2 === 0 || v2 === v) continue;
        let trace = 0;
        for (let t = 0; t < p; t++) {
            const prod = Number(((BigInt(t)*BigInt(md(t-v))) % pB * BigInt(md(t-v2))) % pB);
            if (prod > 0) trace -= chi[prod];
        }
        tw_quad_curve += cv * cv1 * trace;
    }

    // shifted_2 = Σ χ(v)χ(v-1)·a_p(E_{0,v,v²})·a_p(E_{0,1,v})
    let shifted_2 = 0;
    for (let v = 2; v < p; v++) {
        const cv = chi[v], cv1 = chi[md(v-1)];
        if (cv === 0 || cv1 === 0) continue;
        const v2 = Number((BigInt(v)*BigInt(v)) % pB);
        if (v2 === 0 || v2 === v) continue;
        let trace = 0;
        for (let t = 0; t < p; t++) {
            const prod = Number(((BigInt(t)*BigInt(md(t-v))) % pB * BigInt(md(t-v2))) % pB);
            if (prod > 0) trace -= chi[prod];
        }
        shifted_2 += cv * cv1 * trace * ap[v];
    }

    return {
        M1, M2, M3, M4, Tv1, Tv2, Tv3, Tm1, Tm2, Tm3,
        Tp1, Tp2, Tq1, Tq2, Sdisc1, Sdisc2, invH, P1_sq,
        consec, palin: consec, linTw, consecTw,
        invProd: Tv2, cliqueTrace, cliqueTrace2,
        Rp1, Rp3, Rm3, Svv1_1, Svv1_2,
        apQR, apNQR, apQR2, apNQR2,
        posWeight: -(p+1), posWeight2: (p+1)*(p+1)*(p-3)/2,
        mirrorProd: M2, Tvm_2: Tv2,
        tw_quad_curve, shifted_1: tw_quad_curve, shifted_2,
        doubling, squaring,
    };
}

// ─── PAIR SUMS (invA, invB, invC — O(p²)) ──────────────────────────────────

function computePairSums(p, chi, ap) {
    const md = (a) => ((a % p) + p) % p;
    let invA=0, invB=0, invC=0;
    let RS_sq1=0, RS_sq2=0, RS_asym=0, RS_mixed=0, RS_sq_sum=0, RS_prod_sq=0;
    let invA_plus=0, invA_xy=0;

    for (let x = 2; x < p; x++) {
        const cx = chi[x], cx1 = chi[x-1];
        if (cx === 0 || cx1 === 0) continue;
        for (let y = x + 1; y < p; y++) {
            const cy = chi[y], cy1 = chi[y-1];
            if (cy === 0 || cy1 === 0) continue;
            const cxy = chi[md(x-y)];
            if (cxy === 0) continue;
            const w = cx * cx1 * cy * cy1 * cxy;
            const ax = ap[x], ay = ap[y];
            const axay = ax * ay;
            const axpay = ax + ay;

            invA += w * axay;
            invB += w * axpay;
            invC += w * axay * axpay;

            RS_sq1 += w * ax * ax;          // asymmetric in (x,y)
            RS_sq2 += w * axay * axay;
            RS_asym += w * ax * ax * ay;
            RS_mixed += w * axay * axpay * (ax - ay);
            RS_sq_sum += w * ax * ax * ay * 2;
            RS_prod_sq += w * axay * (ax*ax + ay*ay);
            invA_plus += w * axpay * axpay;
            invA_xy += w * axay;
        }
    }
    return { invA, invB, invC, RS_sq1, RS_sq2, RS_asym, RS_mixed, RS_sq_sum, RS_prod_sq, invA_plus, invA_xy };
}

// ─── TRIPLE SUMS (T1, T2 — O(p³)) ──────────────────────────────────────────

function computeTripleSums(p, chi, ap) {
    const md = (a) => ((a % p) + p) % p;
    let T1 = 0, T2 = 0;
    for (let x = 2; x < p; x++) {
        const cx = chi[x], cx1 = chi[x-1];
        for (let y = x + 1; y < p; y++) {
            const cy = chi[y], cy1 = chi[y-1];
            const cxy = chi[md(x-y)];
            const f1 = cx * cy * cxy * ap[x] * ap[y];
            const f2 = cx * cx1 * cy * cy1 * cxy * ap[x] * ap[y];
            for (let z = y + 1; z < p; z++) {
                const cz = chi[z], cz1 = chi[z-1];
                const cxz = chi[md(x-z)], cyz = chi[md(y-z)];
                const edge = cz * cxz * cyz;
                T1 += f1 * edge * ap[z];
                T2 += f2 * cz1 * edge * ap[z];
            }
        }
    }
    return { T1, T2 };
}

// ─── GENUS-2 INVARIANTS ─────────────────────────────────────────────────────

function computeGenus2(p, chi, ap) {
    const pB = BigInt(p);
    const md = (a) => ((a % p) + p) % p;
    const g2A = new Int32Array(p), g2B = new Int32Array(p), g2C = new Int32Array(p);

    for (let v = 2; v < p; v++) {
        const vB = BigInt(v);
        const wA = Number((vB * vB) % pB);
        const wB = (v + 1) % p;
        const wC = Number((2n * vB) % pB);
        let sA=0, sB=0, sC=0;
        for (let x = 0; x < p; x++) {
            const xm1 = (x-1+p)%p, xmv = (x-v+p)%p;
            const base = Number(((BigInt(x)*BigInt(xm1)) % pB * BigInt(xmv)) % pB);
            sA += chi[Number((BigInt(base) * BigInt((x-wA+p)%p)) % pB)];
            sB += chi[Number((BigInt(base) * BigInt((x-wB+p)%p)) % pB)];
            sC += chi[Number((BigInt(base) * BigInt((x-wC+p)%p)) % pB)];
        }
        g2A[v] = sA; g2B[v] = sB; g2C[v] = sC;
    }

    function moments(g2, label) {
        let _1=0,_2=0,_t=0,_t2=0,_c1=0,_c2=0;
        for (let v = 2; v < p; v++) {
            const cv = chi[v], cvm1 = chi[md(v-1)], cvp1 = chi[(v+1)%p];
            const g = g2[v];
            const cvvm1 = cv*cvm1, cv2m1 = cvm1*cvp1;
            _1 += cvvm1*g; _2 += cvvm1*g*g; _t += cv2m1*g; _t2 += cv2m1*g*g;
            _c1 += cvvm1*g*ap[v]; _c2 += cv2m1*g*ap[v];
        }
        return { [`G2_${label}_1`]:_1, [`G2_${label}_2`]:_2, [`G2_${label}_t`]:_t,
                 [`G2_${label}_t2`]:_t2, [`G2_${label}_cross1`]:_c1, [`G2_${label}_cross2`]:_c2 };
    }
    return { ...moments(g2A,'A'), ...moments(g2B,'B'), ...moments(g2C,'C') };
}

// ─── FULL COMPUTATION ───────────────────────────────────────────────────────

function computeAll(p) {
    const t0 = Date.now();
    console.log(`  Building chi...`);
    const chi = buildChi(p);
    const gauss = gaussianDecomp(p);

    console.log(`  Computing ap...`);
    const ta0 = Date.now();
    const ap = computeAp(p, chi);
    const ta = Date.now() - ta0;
    console.log(`    ap: ${ta}ms`);

    console.log(`  Counting cliques...`);
    const gamma = buildGamma(p, chi);
    const tc0 = Date.now();
    const cliq = countCliques(p, chi, gamma);
    const tc = Date.now() - tc0;
    console.log(`\r    cliques: c3g=${cliq.c3g}, c4g=${cliq.c4g}, c5g=${cliq.c5g} (${tc}ms)`);

    console.log(`  Single-var invariants...`);
    const ts0 = Date.now();
    const sv = computeSingleVar(p, chi, ap);
    const ts = Date.now() - ts0;
    console.log(`    single-var: ${ts}ms`);

    console.log(`  Pair sums (RS)...`);
    const tp0 = Date.now();
    const ps = computePairSums(p, chi, ap);
    const tp = Date.now() - tp0;
    console.log(`    pair sums: ${tp}ms`);

    console.log(`  Triple sums (T1,T2)...`);
    const tt0 = Date.now();
    const tr = computeTripleSums(p, chi, ap);
    const tt = Date.now() - tt0;
    console.log(`    triple sums: ${tt}ms`);

    console.log(`  Genus-2 invariants...`);
    const tg0 = Date.now();
    const g2 = computeGenus2(p, chi, ap);
    const tg = Date.now() - tg0;
    console.log(`    genus-2: ${tg}ms`);

    const total = Date.now() - t0;

    return {
        p, u: gauss.u,
        c5: cliq.c3g,       // c5 in dataset = c3g (triangles in Gamma)
        c7: cliq.c5g,       // c7 in dataset = c5g (5-cliques in Gamma)
        invA: ps.invA, invB: ps.invB, invC: ps.invC,
        invH: sv.invH, P1_sq: sv.P1_sq,
        tw_quad_curve: sv.tw_quad_curve,
        T1: tr.T1, T2: tr.T2,
        timing: { ap: ta, c5: 0, c7: tc, invariants: ts+tp+tt, total },
        M1: sv.M1, M2: sv.M2, M3: sv.M3, M4: sv.M4,
        Tv1: sv.Tv1, Tv2: sv.Tv2, Tv3: sv.Tv3,
        Tm1: sv.Tm1, Tm2: sv.Tm2, Tm3: sv.Tm3,
        Tp1: sv.Tp1, Tp2: sv.Tp2, Tq1: sv.Tq1, Tq2: sv.Tq2,
        consec: sv.consec, linTw: sv.linTw, palin: sv.palin,
        invProd: sv.invProd, cliqueTrace: sv.cliqueTrace, cliqueTrace2: sv.cliqueTrace2,
        Rp1: sv.Rp1, Rp3: sv.Rp3, Rm3: sv.Rm3,
        Svv1_1: sv.Svv1_1, Svv1_2: sv.Svv1_2,
        Sdisc1: sv.Sdisc1, Sdisc2: sv.Sdisc2, consecTw: sv.consecTw,
        apQR: sv.apQR, apNQR: sv.apNQR, apQR2: sv.apQR2, apNQR2: sv.apNQR2,
        posWeight: sv.posWeight, posWeight2: sv.posWeight2,
        mirrorProd: sv.mirrorProd,
        RS_sq1: ps.RS_sq1, RS_sq2: ps.RS_sq2, RS_asym: ps.RS_asym,
        RS_mixed: ps.RS_mixed, RS_sq_sum: ps.RS_sq_sum, RS_prod_sq: ps.RS_prod_sq,
        invA_plus: ps.invA_plus, invA_xy: ps.invA_xy,
        shifted_1: sv.shifted_1, shifted_2: sv.shifted_2,
        doubling: sv.doubling, squaring: sv.squaring,
        Tvm_2: sv.Tvm_2,
        c7_local: cliq.c5g,
        c7_global: null,  // not used in Model C; complex to compute correctly
        a_dec: gauss.a_dec, b_dec: gauss.b_dec, ab: gauss.a_dec * gauss.b_dec,
        J2: -1, J3: p,
        ...g2,
        Rankin3: null,
        c4g: cliq.c4g, gammaSize: gamma.length, c3g: cliq.c3g,
    };
}

// ─── MODEL C & REGRESSION ───────────────────────────────────────────────────

function modelC(d) {
    const p = d.p, u = d.u;
    return [
        p**5, p**4, p**3, p**2, p, 1,
        u*p**3, u*p**2, u*p, u,
        u*u*p**2, u*u*p, u*u,
        u*u*u*p**2, u*u*u*p, u*u*u,
        d.c5, d.c5*p, d.c5*u, d.c5*p*p, d.c5*u*u,
        d.invA, d.invB, d.invC,
        d.invA*p, d.invB*p, d.invC*p,
        d.invA*u, d.invB*u, d.invC*u,
        d.P1_sq*u, d.Tq2, d.Tq2*p,
        d.invH*u, d.Sdisc2,
        d.G2_A_cross2, d.c4g
    ];
}

function regression(y, X) {
    const n = y.length, k = X[0].length;
    const XtX = Array.from({length:k}, () => new Float64Array(k));
    const Xty = new Float64Array(k);
    for (let i = 0; i < k; i++) {
        for (let j = 0; j <= i; j++) {
            let s = 0; for (let r = 0; r < n; r++) s += X[r][i]*X[r][j];
            XtX[i][j] = s; XtX[j][i] = s;
        }
        let s = 0; for (let r = 0; r < n; r++) s += X[r][i]*y[r];
        Xty[i] = s;
    }
    const A = Array.from({length:k}, (_,i) => [...XtX[i], Xty[i]]);
    for (let col = 0; col < k; col++) {
        let mx = 0, mr = col;
        for (let row = col; row < k; row++) if (Math.abs(A[row][col]) > mx) { mx = Math.abs(A[row][col]); mr = row; }
        if (mx < 1e-14) continue;
        [A[col], A[mr]] = [A[mr], A[col]];
        const piv = A[col][col];
        for (let j = col; j <= k; j++) A[col][j] /= piv;
        for (let row = 0; row < k; row++) {
            if (row === col) continue;
            const f = A[row][col];
            for (let j = col; j <= k; j++) A[row][j] -= f*A[col][j];
        }
    }
    const beta = A.map(row => row[k]);
    const resid = y.map((yi, r) => {
        let pred = 0; for (let j = 0; j < k; j++) pred += X[r][j]*beta[j];
        return yi - pred;
    });
    return { beta, resid };
}

function loocvForIndices(y, X, indices) {
    const k = X[0].length;
    const errors = [];
    for (const leave of indices) {
        const Xt = X.filter((_,i) => i !== leave);
        const Yt = y.filter((_,i) => i !== leave);
        const fit = regression(Yt, Xt);
        let pred = 0;
        for (let j = 0; j < k; j++) pred += fit.beta[j] * X[leave][j];
        errors.push({ idx: leave, p: 0, err: y[leave] - pred });
    }
    return errors;
}

// ─── MAIN ───────────────────────────────────────────────────────────────────

function main() {
    console.log('=== EXP19: EXTEND c7_full_analysis.json TO p > 2000 ===\n');

    const existingData = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf8'));
    const existingPrimes = new Set(existingData.map(d => d.p));
    console.log(`Loaded ${existingData.length} existing primes`);

    const toCompute = VALID_PRIMES.filter(p => !existingPrimes.has(p));
    console.log(`Need to compute: ${toCompute.length} new primes\n`);
    if (toCompute.length === 0) { console.log('All done!'); return; }

    const newResults = [];
    for (let i = 0; i < toCompute.length; i++) {
        const p = toCompute[i];
        console.log(`\n[${i+1}/${toCompute.length}] ═══ p=${p} ═══`);

        const result = computeAll(p);
        newResults.push(result);

        // Quick sanity checks
        const checks = [];
        if (result.M1 !== -2) checks.push(`M1=${result.M1}≠-2`);
        if (result.apNQR !== 0) checks.push(`apNQR=${result.apNQR}≠0`);
        if (result.apQR !== -2) checks.push(`apQR=${result.apQR}≠-2`);
        if (result.c7 % 7 !== 0) checks.push(`c7%7≠0`);
        if (checks.length > 0) console.log(`  ⚠ SANITY FAIL: ${checks.join(', ')}`);
        else console.log(`  ✓ Sanity checks pass`);

        console.log(`  c7=${result.c7}, c3g=${result.c3g}, c4g=${result.c4g}, gammaSize=${result.gammaSize}`);
        console.log(`  u=${result.u}, invA=${result.invA}, invH=${result.invH}, Tq2=${result.Tq2}`);
        console.log(`  G2_A_cross2=${result.G2_A_cross2}, Sdisc2=${result.Sdisc2}`);
        console.log(`  Total: ${result.timing.total}ms`);

        // Save incrementally
        const allData = [...existingData, ...newResults];
        allData.sort((a, b) => a.p - b.p);
        fs.writeFileSync('c7_full_analysis.json', JSON.stringify(allData, null, 2));
        console.log(`  Saved (${allData.length} total primes)`);
    }

    // ─── MODEL C VALIDATION ─────────────────────────────────────────────────
    console.log('\n' + '='.repeat(70));
    console.log('MODEL C VALIDATION (37 terms)');
    console.log('='.repeat(70) + '\n');

    const allData = JSON.parse(fs.readFileSync('c7_full_analysis.json', 'utf8'));
    const validData = allData.filter(d =>
        d.c5 != null && d.invA != null && d.invB != null && d.invC != null &&
        d.P1_sq != null && d.Tq2 != null && d.invH != null && d.Sdisc2 != null &&
        d.G2_A_cross2 != null && d.c4g != null && d.c7 != null
    );
    console.log(`Valid data: ${validData.length} primes (${validData[0].p}..${validData[validData.length-1].p})`);

    const y = validData.map(d => d.c7);
    const X = validData.map(d => modelC(d));
    const fit = regression(y, X);
    const maxR = Math.max(...fit.resid.map(Math.abs));
    const rms = Math.sqrt(fit.resid.reduce((s,r)=>s+r*r,0)/validData.length);
    console.log(`  max|resid| = ${maxR.toFixed(2)}, RMS = ${rms.toFixed(2)}`);

    // Growth exponent
    const pts = validData.map((d,i) => ({ lp: Math.log(d.p), lr: Math.log(Math.max(1,Math.abs(fit.resid[i]))) }));
    const N = pts.length;
    const xm = pts.reduce((s,p)=>s+p.lp,0)/N, ym = pts.reduce((s,p)=>s+p.lr,0)/N;
    let sxy=0, sxx=0;
    for (const p of pts) { sxy += (p.lp-xm)*(p.lr-ym); sxx += (p.lp-xm)**2; }
    console.log(`  Growth: ~ p^${(sxy/sxx).toFixed(3)}`);

    // Old data only
    const newSet = new Set(toCompute);
    const oldData = validData.filter(d => !newSet.has(d.p));
    const yOld = oldData.map(d => d.c7);
    const XOld = oldData.map(d => modelC(d));
    const fitOld = regression(yOld, XOld);
    const maxROld = Math.max(...fitOld.resid.map(Math.abs));
    const ptsOld = oldData.map((d,i) => ({ lp: Math.log(d.p), lr: Math.log(Math.max(1,Math.abs(fitOld.resid[i]))) }));
    const NO = ptsOld.length;
    const xmO = ptsOld.reduce((s,p)=>s+p.lp,0)/NO, ymO = ptsOld.reduce((s,p)=>s+p.lr,0)/NO;
    let sxyO=0, sxxO=0;
    for (const p of ptsOld) { sxyO += (p.lp-xmO)*(p.lr-ymO); sxxO += (p.lp-xmO)**2; }
    console.log(`\n  Old data (${NO} primes): max|resid|=${maxROld.toFixed(2)}, growth ~ p^${(sxyO/sxxO).toFixed(3)}`);
    console.log(`  All data (${N} primes): max|resid|=${maxR.toFixed(2)}, growth ~ p^${(sxy/sxx).toFixed(3)}`);

    // LOOCV on new primes
    const newIdx = [];
    for (let i = 0; i < validData.length; i++) if (newSet.has(validData[i].p)) newIdx.push(i);

    if (newIdx.length > 0) {
        console.log(`\n  LOOCV on ${newIdx.length} NEW primes (out-of-sample):`);
        const errs = loocvForIndices(y, X, newIdx);
        errs.forEach(e => e.p = validData[e.idx].p);
        const loocvMax = Math.max(...errs.map(e => Math.abs(e.err)));
        const loocvRms = Math.sqrt(errs.reduce((s,e)=>s+e.err**2,0)/errs.length);
        console.log(`  max|LOOCV err| = ${loocvMax.toFixed(2)}, RMS = ${loocvRms.toFixed(2)}`);

        errs.sort((a,b) => Math.abs(b.err) - Math.abs(a.err));
        console.log('\n  Individual LOOCV (worst first):');
        for (const e of errs.slice(0, 15)) {
            console.log(`    p=${e.p}: err=${e.err.toFixed(2)}, in-sample=${fit.resid[e.idx].toFixed(2)}`);
        }
    }

    // Top 10 overall
    console.log('\n  Top 10 residuals overall:');
    const sr = validData.map((d,i) => ({p:d.p, r:fit.resid[i]})).sort((a,b)=>Math.abs(b.r)-Math.abs(a.r));
    for (const {p,r} of sr.slice(0,10)) {
        console.log(`    p=${p}: ${r.toFixed(2)}${newSet.has(p) ? ' [NEW]' : ''}`);
    }

    console.log('\nDONE!');
}

main();
