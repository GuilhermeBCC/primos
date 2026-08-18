/**
 * B006-sensibilidade-mediana.js — SCRATCH (descartavel). Briefing B-006, apoio da nota N-005.
 *
 * NAO produz medicao nova: LE B006-parcial.json (ja gravado por B006-triagem-incidencia.js)
 * e recalcula a estatistica de triagem trocando o BASELINE delta_k = N_k/null_kMean pela
 * SENSIBILIDADE delta_kMediana = N_k/null_kMedian, em cada celula (item, ensemble, escala, k).
 *
 * LT-011 / LOG item 13: razao contra a MEDIA de um nulo assimetrico e enviesada; a mediana
 * entra como SENSIBILIDADE DECLARADA ao lado. O baseline pre-registrado NAO muda.
 * A pergunta respondida aqui e uma so: a leitura binaria (tcgDentroDaFaixa_k) sobrevive
 * a troca de baseline?
 *
 * Emite, com os mesmos nomes do briefing mais o sufixo "Mediana":
 *   deltaTriagemMedioMediana_k, deltaTriagemStdMediana_k, deltaTriagemMinMediana_k,
 *   deltaTriagemMaxMediana_k, zTriagemMediana_k, tcgDentroDaFaixaMediana_k
 * e a comparacao celula a celula com a leitura do baseline.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const CHECKPOINT = path.join(__dirname, 'B006-parcial.json');
const j = JSON.parse(fs.readFileSync(CHECKPOINT, 'utf8'));

function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
const f = (x, d = 6) => (x === null || x === undefined ? 'n/d' : Number(x).toFixed(d));

console.log('=== B-006 sensibilidade LT-011: baseline MEDIA vs sensibilidade MEDIANA, celula a celula ===');
console.log('fonte: B006-parcial.json (gerado por B006-triagem-incidencia.js). Nenhuma medicao nova.\n');

const refByEscala = new Map(j.referenciaTCG.map(r => [r.escala, r]));
let concordam = 0, discordam = 0, total = 0;
const saida = [];

for (const [itemNum, ens, key] of [[1, 'R', 'item1_ensembleR'], [3, 'F', 'item3_ensembleF'], [4, 'W', 'item4_ensembleW']]) {
  console.log(`---- item ${itemNum}, ensemble ${ens} ----`);
  for (const r of j[key]) {
    const ref = refByEscala.get(r.escala);
    for (const k of [3, 4, 5]) {
      const dd = r.realizacoes.map(x => x[`delta${k}Mediana`]);
      const mu = mean(dd), sd = std(dd), mn = Math.min(...dd), mx = Math.max(...dd);
      const refMed = ref[`delta${k}Mediana`];
      const z = sd > 0 ? (refMed - mu) / sd : null;
      const dentro = refMed >= mn && refMed <= mx;
      const dentroBase = r[`tcgDentroDaFaixa_${k}`];
      const zBase = r[`zTriagem_${k}`];
      total++;
      if (dentro === dentroBase) concordam++; else discordam++;
      console.log(`n=${r.escala} k=${k} | MEDIANA: <dT>=${f(mu)}+/-${f(sd)} [${f(mn)},${f(mx)}] dTCGmed=${f(refMed)} z=${f(z, 3)} dentro=${dentro}` +
        `  ||  MEDIA (baseline): z=${f(zBase, 3)} dentro=${dentroBase}  -> ${dentro === dentroBase ? 'CONCORDA' : 'DISCORDA'}`);
      saida.push({
        item: itemNum, ensembleTriagem: ens, escala: r.escala, k,
        deltaTriagemMedioMediana: mu, deltaTriagemStdMediana: sd,
        deltaTriagemMinMediana: mn, deltaTriagemMaxMediana: mx,
        deltaTcgReferenciaMediana: refMed, zTriagemMediana: z, tcgDentroDaFaixaMediana: dentro,
        zTriagemBaseline: zBase, tcgDentroDaFaixaBaseline: dentroBase,
        concorda: dentro === dentroBase,
      });
    }
  }
}
console.log(`\nleitura binaria (tcgDentroDaFaixa_k) sob MEDIANA vs MEDIA: CONCORDAM em ${concordam}/${total} celulas; DISCORDAM em ${discordam}/${total}.`);
console.log('O baseline pre-registrado continua sendo delta_k pela MEDIA. Isto e sensibilidade, nao substituicao.');
fs.writeFileSync(path.join(__dirname, 'B006-sensibilidade-mediana.json'), JSON.stringify({
  fonte: 'B006-parcial.json', gerador: 'pesquisa/lab/scratch/B006-sensibilidade-mediana.js',
  concordam, discordam, total, celulas: saida,
}, null, 2));
console.log('gravado: B006-sensibilidade-mediana.json');
