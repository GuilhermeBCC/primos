'use strict';
/**
 * lib_cm.js — biblioteca descartavel de scratch para B-001 (T-001).
 * Aritmetica em Number (seguro: p <= 10^6 => produtos < 10^12 < 2^53).
 * NAO edita nada em codigo/. Copias conceituais de conjectura_ressonador.js.
 */

function sieve(n) {
    const s = new Uint8Array(n + 1);
    const out = [];
    for (let i = 2; i <= n; i++) {
        if (!s[i]) { out.push(i); for (let j = i * i; j <= n; j += i) s[j] = 1; }
    }
    return out;
}

function powmod(b, e, m) {
    b %= m; if (b < 0) b += m;
    let r = 1;
    while (e > 0) {
        if (e & 1) r = (r * b) % m;
        b = (b * b) % m;
        e = (e - (e & 1)) / 2;
    }
    return r;
}

function legendre(a, p) {
    a %= p; if (a < 0) a += p;
    if (a === 0) return 0;
    return powmod(a, (p - 1) / 2, p) === 1 ? 1 : -1;
}

function inv(a, p) {
    a %= p; if (a < 0) a += p;
    let g = p, x = 0, a1 = a, x1 = 1;
    while (a1 !== 0) {
        const qd = Math.floor(g / a1);
        const tg = g - qd * a1; g = a1; a1 = tg;
        const tx = x - qd * x1; x = x1; x1 = tx;
    }
    x %= p; if (x < 0) x += p;
    return x;
}

// Tonelli-Shanks
function sqrtmod(a, p) {
    a %= p; if (a < 0) a += p;
    if (a === 0) return 0;
    if (p === 2) return a;
    if (legendre(a, p) !== 1) return null;
    if (p % 4 === 3) return powmod(a, (p + 1) / 4, p);
    let q = p - 1, s = 0;
    while (q % 2 === 0) { q /= 2; s++; }
    let z = 2;
    while (legendre(z, p) !== -1) z++;
    let m = s, c = powmod(z, q, p), t = powmod(a, q, p), r = powmod(a, (q + 1) / 2, p);
    while (t !== 1) {
        let i = 0, t2 = t;
        while (t2 !== 1) { t2 = (t2 * t2) % p; i++; if (i > m) return null; }
        let b = c;
        for (let k = 0; k < m - i - 1; k++) b = (b * b) % p;
        m = i; c = (b * b) % p; t = (t * c) % p; r = (r * b) % p;
    }
    return r;
}

// ── curva y^2 = x^3 + A x + B sobre F_p, coordenadas afins, null = infinito ──
function ecAdd(P, Q, A, p) {
    if (P === null) return Q;
    if (Q === null) return P;
    const x1 = P[0], y1 = P[1], x2 = Q[0], y2 = Q[1];
    let lam;
    if (x1 === x2) {
        if ((y1 + y2) % p === 0) return null;
        lam = ((3 * ((x1 * x1) % p) + A) % p) * inv((2 * y1) % p, p) % p;
    } else {
        let dy = (y2 - y1) % p; if (dy < 0) dy += p;
        let dx = (x2 - x1) % p; if (dx < 0) dx += p;
        lam = (dy * inv(dx, p)) % p;
    }
    let x3 = (lam * lam - x1 - x2) % p; if (x3 < 0) x3 += p;
    let y3 = (lam * (x1 - x3) - y1) % p; if (y3 < 0) y3 += p;
    return [x3, y3];
}

function ecNeg(P, p) { return P === null ? null : [P[0], (p - P[1]) % p]; }

function ecMul(k, P, A, p) {
    if (k < 0) return ecMul(-k, ecNeg(P, p), A, p);
    let R = null, Q = P;
    while (k > 0) {
        if (k & 1) R = ecAdd(R, Q, A, p);
        Q = ecAdd(Q, Q, A, p);
        k = (k - (k & 1)) / 2;
    }
    return R;
}

function randomPoint(A, B, p, rng) {
    for (let att = 0; att < 200; att++) {
        const x = Math.floor((rng ? rng() : Math.random()) * p) % p;
        let y2 = (((x * x) % p) * x + A * x + B) % p;
        y2 %= p; if (y2 < 0) y2 += p;
        if (y2 === 0) continue;
        if (legendre(y2, p) !== 1) continue;
        const y = sqrtmod(y2, p);
        if (y === null) continue;
        return [x, y];
    }
    return null;
}

/** Todas as solucoes t > 0 de 4p = t^2 + |D| b^2, b >= 1. */
function repsCM(Dabs, p) {
    const out = [];
    const four = 4 * p;
    const bmax = Math.floor(Math.sqrt(four / Dabs));
    for (let b = 1; b <= bmax; b++) {
        const r = four - Dabs * b * b;
        if (r <= 0) break;
        const t = Math.round(Math.sqrt(r));
        if (t > 0 && t * t === r) out.push(t);
    }
    // remove duplicatas (nao deve haver, mas seguranca)
    return [...new Set(out)].sort((a, b) => a - b);
}

/** a_p por contagem direta O(p) — so para ground truth em p pequeno. */
function apBrute(A, B, p) {
    let N = 1; // ponto no infinito
    const Am = ((A % p) + p) % p, Bm = ((B % p) + p) % p;
    // tabela de residuos quadraticos
    const qr = new Uint8Array(p);
    for (let x = 0; x < p; x++) qr[(x * x) % p] = 1;
    for (let x = 0; x < p; x++) {
        let y2 = (((x * x) % p) * x + Am * x + Bm) % p;
        if (y2 === 0) N += 1;
        else if (qr[y2]) N += 2;
    }
    return p + 1 - N;
}

/**
 * a_p para curva CM: candidatos = +-t sobre reps; resolve pela ordem de pontos.
 * Retorna {ap, reps, method}.
 */
function apCM(A, B, p, Dabs) {
    const Am = ((A % p) + p) % p, Bm = ((B % p) + p) % p;
    const reps = repsCM(Dabs, p);
    if (reps.length === 0) return { ap: 0, reps: [], method: 'inerte' };
    let surv = [];
    for (const t of reps) { surv.push(t); surv.push(-t); }
    for (let trial = 0; trial < 40 && surv.length > 1; trial++) {
        const P = randomPoint(Am, Bm, p);
        if (P === null) break;
        const next = surv.filter(a => ecMul(p + 1 - a, P, Am, p) === null);
        if (next.length === 0) break; // inconsistencia -> fallback
        surv = next;
    }
    if (surv.length === 1) return { ap: surv[0], reps, method: 'ordem' };
    return { ap: apBrute(A, B, p), reps, method: 'bruto' };
}

/**
 * a_p generico via BSGS na janela de Hasse. Retorna a_p ou null se ambiguo.
 */
function apBSGS(A, B, p) {
    const Am = ((A % p) + p) % p, Bm = ((B % p) + p) % p;
    const L = Math.floor(2 * Math.sqrt(p));
    const W = Math.max(1, Math.ceil(Math.sqrt(2 * L)));
    let cands = null;
    for (let trial = 0; trial < 25; trial++) {
        const P = randomPoint(Am, Bm, p);
        if (P === null) return apBrute(A, B, p);
        // baby steps: jP para j = 0..W  (guarda x -> lista de (j, y))
        const baby = new Map();
        let J = null; // 0*P = infinito
        const babyPts = [];
        for (let j = 0; j <= W; j++) {
            babyPts.push(J);
            if (J !== null) {
                if (!baby.has(J[0])) baby.set(J[0], []);
                baby.get(J[0]).push(j);
            }
            J = ecAdd(J, P, Am, p);
        }
        const S = ecMul(W, P, Am, p);
        const Q = ecMul(p + 1, P, Am, p);
        const found = new Set();
        if (Q === null) found.add(0);
        const kmax = Math.ceil(L / W) + 2;
        for (let k = -kmax; k <= kmax; k++) {
            if (k === 0) continue;
            const T = ecAdd(Q, ecMul(-k, S, Am, p), Am, p); // Q - kWP
            if (T === null) { const a = k * W; if (Math.abs(a) <= L) found.add(a); continue; }
            const js = baby.get(T[0]);
            if (!js) continue;
            for (const j of js) {
                const bp = babyPts[j];
                // T = +- jP
                let a = (bp[1] === T[1]) ? k * W + j : k * W - j;
                if (Math.abs(a) <= L) found.add(a);
            }
        }
        // filtra: (p+1-a)P == O
        const ok = [...found].filter(a => ecMul(p + 1 - a, P, Am, p) === null);
        cands = cands === null ? ok : cands.filter(a => ok.includes(a));
        if (cands.length === 1) return cands[0];
        if (cands.length === 0) return apBrute(A, B, p);
    }
    return apBrute(A, B, p);
}

// ── RNG reprodutivel (mulberry32) ──
function mulberry32(a) {
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * Curvas CM canonicas para os 7 discriminantes AUTORIZADOS pelo B-001.
 * Origem: codigo/correcao_e_funcao_L.js (cabecalho: "as curvas para disc -11,
 * -19, -43 estavam ERRADAS" em conjectura_ressonador.js), convertidas de
 * Weierstrass geral para forma curta Y^2 = X^3 - 27c4 X - 54c6 (Q-isomorfa,
 * mesmo a_p para p>3). j-invariantes conferidos em s0_diag_curvas.js:
 * 0, 1728, -3375, 8000, -32768, -884736, -884736000.
 */
const CM_CURVAS = [
    { A: 0, B: 1, disc: -3 },
    { A: 1, B: 0, disc: -4 },
    { A: -2835, B: -71442, disc: -7 },
    { A: -4320, B: 96768, disc: -8 },
    { A: -9504, B: 365904, disc: -11 },
    { A: -49248, B: 4210704, disc: -19 },
    { A: -1114560, B: 452901456, disc: -43 },
];

const Q_PRIMOS = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

/** Legendre (D/q) com D negativo, q primo impar. */
function legendreD(D, q) {
    let a = D % q; if (a < 0) a += q;
    return legendre(a, q);
}

/** discriminante da curva y^2=x^3+Ax+B (o mesmo usado em conjectura_ressonador.js) */
function deltaCurva(A, B) { return -16 * (4 * A * A * A + 27 * B * B); }

module.exports = {
    sieve, powmod, legendre, inv, sqrtmod, ecAdd, ecNeg, ecMul, randomPoint,
    repsCM, apBrute, apCM, apBSGS, mulberry32, CM_CURVAS, Q_PRIMOS, legendreD, deltaCurva
};
