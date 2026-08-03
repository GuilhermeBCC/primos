'use strict';
/**
 * s4_generica.js — B-001 item 5: celula de controle CONSTRUIDA (LT-013).
 * Curva GENERICA (sem CM) y^2 = x^3 + 3x + 5, a mesma de codigo/deep_generic.js.
 * Mesmo pipeline do item 3 (excesso, avgSplit, avgInert, ratio), mas aqui (D/q)
 * nao e definido pela curva: usa-se o rotulo (D/q) de cada discriminante CM
 * como PARTICAO FANTASMA. Predicao pre-registrada: nenhuma separacao, ratio ~ 1.
 * Predicao quantitativa adicional (imagem = GL_2(F_q), Serre): excesso(q) =
 * q(q^3-2q)/((q^2-1)(q^2-q)) -> 1 + O(1/q), NAO exatamente 1.
 *
 * Uso: node s4_generica.js [escala]
 */
const fs = require('fs');
const path = require('path');
const L = require('./lib_cm.js');

const escala = Number(process.argv[2] || 1000000);
const A = 3, B = 5, QS = L.Q_PRIMOS;
const fmlGen = q => (q ** 3 - 2 * q) / ((q * q - 1) * (q * q - q)) * q;

function singular(p) {
    const Am = ((A % p) + p) % p, Bm = ((B % p) + p) % p;
    return ((4 * ((Am * Am) % p) % p * Am) % p + (27 * ((Bm * Bm) % p)) % p) % p === 0;
}

// ── §30 ground truth do BSGS ──
console.log('=== §30 ground truth BSGS (curva generica) ===');
{
    let ok = 0, tot = 0, bad = [];
    for (const p of L.sieve(2000).filter(p => p > 3 && !singular(p))) {
        const a = L.apBSGS(A, B, p), t = L.apBrute(A, B, p);
        tot++; if (a === t) ok++; else if (bad.length < 5) bad.push([p, a, t]);
    }
    console.log(`  BSGS vs contagem direta, p<2000: ${ok}/${tot} ${ok === tot ? 'PASS' : 'FAIL ' + JSON.stringify(bad)}`);
    let S = null; try { S = require('../../../codigo/schoof.js'); } catch (e) { }
    if (S) {
        const am = [10007, 50021, 100003, 500009, 999983];
        let o = 0;
        for (const p of am) {
            const s = Number(S.schoof(BigInt(A), BigInt(B), BigInt(p)));
            const m = L.apBSGS(A, B, p);
            if (s === m) o++; else console.log(`   MISMATCH p=${p} schoof=${s} bsgs=${m}`);
        }
        console.log(`  BSGS vs Schoof(lab) em {1e4..1e6}: ${o}/${am.length} ${o === am.length ? 'PASS' : 'FAIL'}`);
    }
}

const ckAp = path.join(__dirname, `ck_ap_GEN_${escala}.json`);
let ps, aps;
if (fs.existsSync(ckAp)) {
    const d = JSON.parse(fs.readFileSync(ckAp, 'utf8')); ps = d.p; aps = d.ap;
    console.log(`  [reuso] ${path.basename(ckAp)} n=${ps.length}`);
} else {
    const primes = L.sieve(escala).filter(p => p > 3 && !singular(p));
    console.log(`  estimativa: ~${(primes.length * 0.00025).toFixed(0)}s para ${primes.length} primos (BSGS)`);
    const t0 = Date.now();
    ps = []; aps = [];
    for (const p of primes) { ps.push(p); aps.push(L.apBSGS(A, B, p)); }
    const dt = (Date.now() - t0) / 1000;
    fs.writeFileSync(ckAp, JSON.stringify({ curva: 'y^2=x^3+3x+5', escala, n: ps.length, segundos: dt, p: ps, ap: aps }));
    console.log(`  [ck] ${path.basename(ckAp)} n=${ps.length} ${dt.toFixed(1)}s`);
}

// verificacao de Hasse e de a_p=0 (a generica NAO deve ter ~50% supersingular)
const nSS = aps.filter(a => a === 0).length;
console.log(`  a_p = 0 em ${nSS}/${ps.length} (${(100 * nSS / ps.length).toFixed(3)}%)  [curva CM daria ~50%]`);

// ── excesso por q ──
const div = {}, tot = ps.length;
for (const q of QS) div[q] = 0;
for (let i = 0; i < ps.length; i++) {
    const Np = ps[i] + 1 - aps[i];
    for (const q of QS) if (Np % q === 0) div[q]++;
}
const exc = {}, se = {};
console.log('\n=== item 5: excesso por q, curva generica (sem CM) ===');
console.log('q\texc_real\tse_bin\texc_pred_GL2\tz\texc_pred_CMsplit\texc_pred_CMinert');
const linhas = [];
for (const q of QS) {
    exc[q] = (div[q] / tot) * q;
    se[q] = Math.sqrt((div[q] / tot) * (1 - div[q] / tot) / tot) * q;
    const pred = fmlGen(q);
    const z = (exc[q] - pred) / se[q];
    const ps_ = (3 * q - 4) / (2 * (q - 1) ** 2) * q, pi_ = (q + 2) / (2 * (q * q - 1)) * q;
    linhas.push({ q, exc: exc[q], se: se[q], pred_gl2: pred, z, pred_cm_split: ps_, pred_cm_inert: pi_ });
    console.log(`${q}\t${exc[q].toFixed(4)}\t\t${se[q].toFixed(4)}\t${pred.toFixed(4)}\t\t${z.toFixed(2)}\t${ps_.toFixed(4)}\t\t${pi_.toFixed(4)}`);
}

// ── ratio com particao FANTASMA (D/q) de cada discriminante CM ──
console.log('\n=== item 5: ratio com particao fantasma (D/q) — predicao pre-registrada: ~1 ===');
console.log('D\tavgSplit\tavgInert\tratio_fantasma\tratio_esperado_GL2');
const fantasma = [];
for (const c of L.CM_CURVAS) {
    let sS = 0, nS = 0, sI = 0, nI = 0, gS = 0, gI = 0;
    for (const q of QS) {
        if (Math.abs(c.disc) % q === 0) continue;
        if (L.legendreD(c.disc, q) === 1) { sS += exc[q]; nS++; gS += fmlGen(q); }
        else { sI += exc[q]; nI++; gI += fmlGen(q); }
    }
    const r = (sS / nS) / (sI / nI), rg = (gS / nS) / (gI / nI);
    fantasma.push({ disc: c.disc, avgSplit: sS / nS, avgInert: sI / nI, ratio: r, ratio_esperado: rg });
    console.log(`${c.disc}\t${(sS / nS).toFixed(4)}\t\t${(sI / nI).toFixed(4)}\t\t${r.toFixed(4)}\t\t${rg.toFixed(4)}`);
}

fs.writeFileSync(path.join(__dirname, `ck_generica_${escala}.json`),
    JSON.stringify({ curva: 'y^2=x^3+3x+5', escala, n: tot, nSS, excessos: linhas, fantasma }, null, 1));
console.log(`\n[ck] ck_generica_${escala}.json`);
