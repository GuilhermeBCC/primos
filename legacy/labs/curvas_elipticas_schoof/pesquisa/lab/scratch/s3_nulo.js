'use strict';
/**
 * s3_nulo.js — B-001 itens 3, 4 e 6.
 *
 * NULO (item 3). Para cada primo p:
 *   PRESERVA  a classe de p em K=Q(sqrt D) (inerte/split); a_p = 0 em todo p
 *             inerte; e, em todo p split, o vinculo de norma 4p = a_p^2+|D|b^2
 *             (o conjunto de |t| admissiveis vem de Cornacchia/enumeracao, nao
 *             e sorteado livre).
 *   RANDOMIZA qual das solucoes admissiveis e qual sinal — isto e, a escolha
 *             aritmetica do pi primario / do caractere sextico chi_6 que C-106
 *             fixa. (#solucoes = 3 para D=-3, 2 para D=-4, 1 para |D|>=7;
 *             logo 6, 4 e 2 candidatos assinados, respectivamente.)
 *
 * METRICAS (identicas as de codigo/conjectura_ressonador.js):
 *   excesso(q)   = (100*div/total) / (100/q)   [densidade observada / (1/q)]
 *   avgSplit     = media de excesso(q) sobre q com (D/q)=+1
 *   avgInert     = media de excesso(q) sobre q com (D/q)=-1
 *   ratio        = avgSplit / avgInert                        <- a manchete
 * q com q | |D| sao pulados (mesma regra do fonte).
 *
 * Uso: node s3_nulo.js [escala] [nSeeds]
 */
const fs = require('fs');
const path = require('path');
const L = require('./lib_cm.js');

const escala = Number(process.argv[2] || 1000000);
const NSEEDS = Number(process.argv[3] || 30);
const QS = L.Q_PRIMOS;

function carregar(disc) {
    const fn = path.join(__dirname, `ck_ap_D${Math.abs(disc)}_${escala}.json`);
    return JSON.parse(fs.readFileSync(fn, 'utf8'));
}

function qsValidos(disc) { return QS.filter(q => Math.abs(disc) % q !== 0); }

/** estatisticas a partir de um vetor de a_p alinhado com ps */
function stats(ps, aps, disc) {
    const qs = qsValidos(disc);
    const div = {}, tot = ps.length;
    for (const q of qs) div[q] = 0;
    for (let i = 0; i < ps.length; i++) {
        const Np = ps[i] + 1 - aps[i];
        for (const q of qs) if (Np % q === 0) div[q]++;
    }
    const exc = {}, leg = {};
    let sS = 0, nS = 0, sI = 0, nI = 0;
    for (const q of qs) {
        exc[q] = (div[q] / tot) * q;
        leg[q] = L.legendreD(disc, q);
        if (leg[q] === 1) { sS += exc[q]; nS++; } else { sI += exc[q]; nI++; }
    }
    const avgSplit = sS / nS, avgInert = sI / nI;
    return { exc, leg, div, tot, avgSplit, avgInert, ratio: avgSplit / avgInert };
}

/** candidatos assinados de a_p sob o nulo, por primo */
function candidatos(ps, disc) {
    const Dabs = Math.abs(disc);
    const out = new Array(ps.length);
    for (let i = 0; i < ps.length; i++) {
        const reps = L.repsCM(Dabs, ps[i]);
        if (reps.length === 0) { out[i] = [0]; continue; }
        const c = [];
        for (const t of reps) { c.push(t); c.push(-t); }
        out[i] = c;
    }
    return out;
}

function amostraNulo(ps, cands, disc, seed) {
    const rng = L.mulberry32(seed);
    const aps = new Array(ps.length);
    for (let i = 0; i < ps.length; i++) {
        const c = cands[i];
        aps[i] = c.length === 1 ? c[0] : c[Math.floor(rng() * c.length) % c.length];
    }
    return stats(ps, aps, disc);
}

function agg(vals) {
    const n = vals.length, m = vals.reduce((a, b) => a + b, 0) / n;
    const sd = Math.sqrt(vals.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1));
    return { media: m, sigma: sd, min: Math.min(...vals), max: Math.max(...vals), n, sem: sd / Math.sqrt(n) };
}

const fmlSplit = q => (3 * q - 4) / (2 * (q - 1) ** 2) * q;
const fmlInert = q => (q + 2) / (2 * (q * q - 1)) * q;

const RESULTADO = { escala, nSeeds: NSEEDS, porDisc: {} };

for (const c of L.CM_CURVAS) {
    const t0 = Date.now();
    const dat = carregar(c.disc);
    const ps = dat.p, aps = dat.ap;
    const nInert = aps.filter(a => a === 0).length;
    console.log(`\n── D=${c.disc}  n=${ps.length} primos (escala ${escala}), inertes ${nInert} (${(100 * nInert / ps.length).toFixed(2)}%) ──`);

    const real = stats(ps, aps, c.disc);
    const cands = candidatos(ps, c.disc);

    // consistencia: o a_p real tem de estar entre os candidatos do nulo
    let coer = 0;
    for (let i = 0; i < ps.length; i++) if (cands[i].includes(aps[i])) coer++;
    console.log(`  coerencia nulo/real (a_p real e candidato admissivel): ${coer}/${ps.length} ${coer === ps.length ? 'PASS' : 'FAIL'}`);

    // ── item 3: ensemble nulo, seeds 1..NSEEDS ──
    const seedsA = Array.from({ length: NSEEDS }, (_, i) => i + 1);
    const amostras = seedsA.map(s => amostraNulo(ps, cands, c.disc, s));
    const ratioAgg = agg(amostras.map(a => a.ratio));
    const splitAgg = agg(amostras.map(a => a.avgSplit));
    const inertAgg = agg(amostras.map(a => a.avgInert));
    const excAgg = {};
    for (const q of qsValidos(c.disc)) excAgg[q] = agg(amostras.map(a => a.exc[q]));

    const z = (real.ratio - ratioAgg.media) / ratioAgg.sigma;
    console.log(`  ratio_real   = ${real.ratio.toFixed(4)}   (avgSplit=${real.avgSplit.toFixed(4)}  avgInert=${real.avgInert.toFixed(4)})`);
    console.log(`  ratio_null   = ${ratioAgg.media.toFixed(4)} +- ${ratioAgg.sigma.toFixed(4)}  [min ${ratioAgg.min.toFixed(4)}, max ${ratioAgg.max.toFixed(4)}]  (${NSEEDS} seeds)`);
    console.log(`  z = (real - <null>)/sigma_null = ${z.toFixed(3)}   -> ${Math.abs(z) <= 2 ? 'DENTRO de 2 sigma' : 'FORA de 2 sigma'}`);

    // ── item 4: calibracao do zero, seeds DISJUNTOS ──
    const seedPseudo = 90001 + Math.abs(c.disc);
    const pseudo = amostraNulo(ps, cands, c.disc, seedPseudo);
    const seedsB = Array.from({ length: NSEEDS }, (_, i) => 50001 + i);   // disjunto de 1..NSEEDS e de seedPseudo
    const fresco = seedsB.map(s => amostraNulo(ps, cands, c.disc, s));
    const frescoAgg = agg(fresco.map(a => a.ratio));
    const zPseudo = (pseudo.ratio - frescoAgg.media) / frescoAgg.sem;   // em erros-padrao DA MEDIA (pedido do briefing)
    const zPseudoSig = (pseudo.ratio - frescoAgg.media) / frescoAgg.sigma; // escala propria de UMA realizacao
    // teste de zero deslocado no nivel de ensemble: <A> (seeds 1..N) vs <B> (seeds 50001..)
    const zEns = (ratioAgg.media - frescoAgg.media) / Math.sqrt(ratioAgg.sem ** 2 + frescoAgg.sem ** 2);
    console.log(`  [item4] pseudo-real (seed ${seedPseudo}) ratio=${pseudo.ratio.toFixed(4)}; nulo fresco (seeds ${seedsB[0]}..${seedsB[seedsB.length - 1]}) = ${frescoAgg.media.toFixed(4)} +- ${frescoAgg.sigma.toFixed(4)} (sem ${frescoAgg.sem.toFixed(4)})`);
    console.log(`  [item4] pseudo/<null> = ${(pseudo.ratio / frescoAgg.media).toFixed(4)}  (neutro = 1);  desvio = ${zPseudo.toFixed(2)} erros-padrao da MEDIA  |  ${zPseudoSig.toFixed(2)} sigmas de UMA realizacao (esperado ~1)`);
    console.log(`  [item4] ensembles disjuntos <A> vs <B>: ${ratioAgg.media.toFixed(4)} vs ${frescoAgg.media.toFixed(4)}  -> ${zEns.toFixed(2)} sigmas`);

    // ── item 6: tabela ──
    const tabela = [];
    for (const q of qsValidos(c.disc)) {
        const leg = real.leg[q];
        const pred = leg === 1 ? fmlSplit(q) : fmlInert(q);
        const seBin = Math.sqrt(real.exc[q] / q * (1 - real.exc[q] / q) / real.tot) * q; // erro binomial do excesso
        tabela.push({
            q, legendre: leg, excesso_real: real.exc[q], se_binomial: seBin,
            excesso_predito: pred, z_pred: (real.exc[q] - pred) / seBin,
            null_media: excAgg[q].media, null_sigma: excAgg[q].sigma,
            null_min: excAgg[q].min, null_max: excAgg[q].max,
            z_null: (real.exc[q] - excAgg[q].media) / excAgg[q].sigma
        });
    }
    console.log('  q  (D/q)  exc_real   se_bin   exc_pred   z_pred   <exc_null>+-sig        z_null');
    for (const r of tabela) {
        console.log(`  ${String(r.q).padStart(2)}   ${r.legendre > 0 ? '+1' : '-1'}   ${r.excesso_real.toFixed(4)}   ${r.se_binomial.toFixed(4)}   ${r.excesso_predito.toFixed(4)}   ${r.z_pred.toFixed(2).padStart(6)}   ${r.null_media.toFixed(4)}+-${r.null_sigma.toFixed(4)}   ${r.z_null.toFixed(2).padStart(6)}`);
    }

    RESULTADO.porDisc[c.disc] = {
        disc: c.disc, A: c.A, B: c.B, n: ps.length, nInert, coerencia: coer,
        real: { exc: real.exc, leg: real.leg, avgSplit: real.avgSplit, avgInert: real.avgInert, ratio: real.ratio },
        null_item3: {
            seeds: seedsA, ratio: ratioAgg, avgSplit: splitAgg, avgInert: inertAgg,
            exc: excAgg, z_ratio: z
        },
        item4: {
            seedPseudo, ratio_pseudo: pseudo.ratio, seedsFrescos: [seedsB[0], seedsB[seedsB.length - 1]],
            fresco: frescoAgg, razao_pseudo_sobre_null: pseudo.ratio / frescoAgg.media,
            desvio_sem: zPseudo, desvio_sigma: zPseudoSig, z_ensembles: zEns
        },
        tabela_item6: tabela,
        segundos: (Date.now() - t0) / 1000
    };
    // CHECKPOINT por (D, escala) ANTES do proximo — LT-009
    fs.writeFileSync(path.join(__dirname, `ck_nulo_D${Math.abs(c.disc)}_${escala}.json`),
        JSON.stringify(RESULTADO.porDisc[c.disc], null, 1));
    console.log(`  [ck] ck_nulo_D${Math.abs(c.disc)}_${escala}.json  (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}

fs.writeFileSync(path.join(__dirname, `ck_nulo_TODOS_${escala}.json`), JSON.stringify(RESULTADO, null, 1));

console.log('\n=== RESUMO (escala ' + escala + ', ' + NSEEDS + ' seeds) ===');
console.log('D\tratio_real\t<ratio_null>+-sig\t[min,max]\t\tz\tdentro2sig');
let dentro = 0;
for (const d of Object.keys(RESULTADO.porDisc)) {
    const r = RESULTADO.porDisc[d];
    const a = r.null_item3.ratio;
    const ok = Math.abs(r.null_item3.z_ratio) <= 2;
    if (ok) dentro++;
    console.log(`${d}\t${r.real.ratio.toFixed(4)}\t\t${a.media.toFixed(4)}+-${a.sigma.toFixed(4)}\t[${a.min.toFixed(4)},${a.max.toFixed(4)}]\t${r.null_item3.z_ratio.toFixed(2)}\t${ok ? 'SIM' : 'NAO'}`);
}
console.log(`\ndiscriminantes com ratio_real dentro de <ratio_null> +- 2 sigma: ${dentro}/7`);

// ═══ item 6: TABELA AGREGADA (pool sobre os 7 discriminantes, >= 3 q por classe) ═══
console.log('\n=== ITEM 6 — tabela agregada (pool dos 7 D; media nao ponderada sobre os D de cada classe) ===');
console.log('q\tclasse\t#D\texc_real\texc_predito\t<exc_null>+-sig\t\t[min,max]');
const agregada = [];
for (const q of QS) {
    for (const cls of [1, -1]) {
        const reais = [], nulos = [], mins = [], maxs = [], sigs = [];
        for (const d of Object.keys(RESULTADO.porDisc)) {
            const r = RESULTADO.porDisc[d];
            if (Math.abs(Number(d)) % q === 0) continue;
            if (r.real.leg[q] !== cls) continue;
            reais.push(r.real.exc[q]);
            nulos.push(r.null_item3.exc[q].media);
            mins.push(r.null_item3.exc[q].min); maxs.push(r.null_item3.exc[q].max);
            sigs.push(r.null_item3.exc[q].sigma);
        }
        if (reais.length === 0) continue;
        const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
        const pred = cls === 1 ? fmlSplit(q) : fmlInert(q);
        const row = {
            q, classe: cls, nD: reais.length, exc_real: mean(reais), exc_predito: pred,
            null_media: mean(nulos), null_sigma: mean(sigs), null_min: Math.min(...mins), null_max: Math.max(...maxs)
        };
        agregada.push(row);
        console.log(`${q}\t${cls > 0 ? '+1' : '-1'}\t${row.nD}\t${row.exc_real.toFixed(4)}\t\t${pred.toFixed(4)}\t\t${row.null_media.toFixed(4)}+-${row.null_sigma.toFixed(4)}\t[${row.null_min.toFixed(4)},${row.null_max.toFixed(4)}]`);
    }
}
RESULTADO.tabela_agregada_item6 = agregada;
fs.writeFileSync(path.join(__dirname, `ck_nulo_TODOS_${escala}.json`), JSON.stringify(RESULTADO, null, 1));
