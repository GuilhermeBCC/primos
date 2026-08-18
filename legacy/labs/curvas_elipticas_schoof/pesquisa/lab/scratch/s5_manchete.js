'use strict';
/**
 * s5_manchete.js — B-001 item 1 (§43 rastreabilidade numerica).
 * As DUAS manchetes de C-010 usam quantidades diferentes:
 *   (a) conjectura_ressonador.js : excesso = densidade(q|N_p) / (1/q);
 *       avgSplit/avgInert; ratio = avgSplit/avgInert.
 *   (b) deep_resonance.js        : ratio = actual/expected, onde
 *       actual   = SOMA das VALUACOES sum_p v_q(N_p) (laco while, conta
 *                  multiplicidade), e
 *       expected = LIMIT/(q-1)   (nao LIMIT/q!).
 * (b) roda em p ~ 10^10, faixa PROIBIDA. Aqui reproduzo apenas a QUANTIDADE (b)
 * na faixa AUTORIZADA (p <= 10^6) para a mesma curva y^2=x^3+7 (D=-3), para
 * saber qual estatistica o numero "1.80" nomeia. NAO e reproducao do 10^10.
 */
const fs = require('fs');
const path = require('path');
const L = require('./lib_cm.js');

const escala = Number(process.argv[2] || 1000000);
const QS_DR = [5, 7, 11, 13, 17, 19];   // os q de deep_resonance.js
const A = 0, B = 7;

function singular(p) { return (27 * ((B % p) * (B % p) % p)) % p === 0; }

const primes = L.sieve(escala).filter(p => p > 3 && !singular(p));
const t0 = Date.now();
const ps = [], aps = [];
for (const p of primes) { ps.push(p); aps.push(L.apCM(A, B, p, 3).ap); }
console.log(`curva y^2=x^3+7 (D=-3), p <= ${escala}: ${ps.length} primos em ${((Date.now() - t0) / 1000).toFixed(1)}s`);

const val = {}, div = {};
for (const q of QS_DR) { val[q] = 0; div[q] = 0; }
for (let i = 0; i < ps.length; i++) {
    let Np = ps[i] + 1 - aps[i];
    for (const q of QS_DR) {
        if (Np % q === 0) div[q]++;
        let t = Np; while (t % q === 0) { val[q]++; t /= q; }
    }
}
console.log('\nq  (-3/q)  [A] excesso=dens*q   [B] ratio_valuacao=sum v_q / (n/(q-1))   dens_bruta');
const linhas = [];
for (const q of QS_DR) {
    const leg = L.legendreD(-3, q);
    const excA = (div[q] / ps.length) * q;
    const ratioB = val[q] / (ps.length / (q - 1));
    linhas.push({ q, legendre: leg, excesso_A: excA, ratio_valuacao_B: ratioB, densidade: div[q] / ps.length });
    console.log(`${String(q).padStart(2)}   ${leg > 0 ? '+1' : '-1'}     ${excA.toFixed(4)}              ${ratioB.toFixed(4)}                       ${(div[q] / ps.length).toFixed(5)}`);
}
const s = linhas.filter(r => r.legendre === 1), i = linhas.filter(r => r.legendre === -1);
const m = a => a.reduce((x, y) => x + y, 0) / a.length;
console.log(`\n[A] media excesso: split=${m(s.map(r => r.excesso_A)).toFixed(4)}  inert=${m(i.map(r => r.excesso_A)).toFixed(4)}  ratio=${(m(s.map(r => r.excesso_A)) / m(i.map(r => r.excesso_A))).toFixed(4)}`);
console.log(`[B] media ratio_valuacao: split=${m(s.map(r => r.ratio_valuacao_B)).toFixed(4)}  inert=${m(i.map(r => r.ratio_valuacao_B)).toFixed(4)}`);
fs.writeFileSync(path.join(__dirname, `ck_manchete_${escala}.json`), JSON.stringify({ escala, n: ps.length, linhas }, null, 1));
