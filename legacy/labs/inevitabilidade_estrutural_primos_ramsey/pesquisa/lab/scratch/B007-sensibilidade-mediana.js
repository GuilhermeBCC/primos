/**
 * B007-sensibilidade-mediana.js — SCRATCH. Sensibilidade LT-011 / LOG item 13.
 * NAO faz medicao nova: le B007-parcial.json e troca o BASELINE da razao delta_k
 * de MEDIA do null para MEDIANA do null, celula por celula. O baseline pre-registrado
 * (media) NAO muda; isto e sensibilidade declarada ao lado.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const J = JSON.parse(fs.readFileSync(path.join(__dirname, 'B007-parcial.json'), 'utf8'));

function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
function f(x, d = 6) { return x === null || x === undefined ? 'n/d' : Number(x).toFixed(d); }

const out = [];
let concorda = 0, discorda = 0;
console.log('ens\tn\talvo\tk\t<dT>media\t<dT>mediana\tdTCG_media\tdTCG_mediana\tz_media\tz_mediana\tdentro_media\tdentro_mediana\tassimetriaNull');
for (const r of J.triagens) {
  const ref = J.referenciaTCG.find(x => x.escala === r.escala);
  for (const k of [3, 4, 5]) {
    const dd = r.realizacoes.map(x => x[`delta${k}Mediana`]);
    const m = mean(dd), sd = std(dd), mn = Math.min(...dd), mx = Math.max(...dd);
    const refMed = ref[`delta${k}Mediana`];
    const zMed = sd > 0 ? (refMed - m) / sd : null;
    const dentroMed = refMed >= mn && refMed <= mx;
    const dentroBase = r[`tcgDentroDaFaixa_${k}`];
    if (dentroMed === dentroBase) concorda++; else discorda++;
    const rec = {
      ensembleTriagem: r.ensembleTriagem, escala: r.escala, alvo: r.alvo, k,
      deltaTriagemMedio_media: r[`deltaTriagemMedio_${k}`], deltaTriagemMedio_mediana: m,
      deltaTriagemStd_mediana: sd, deltaTriagemMin_mediana: mn, deltaTriagemMax_mediana: mx,
      deltaTcgReferencia_media: r[`deltaTcgReferencia_${k}`], deltaTcgReferencia_mediana: refMed,
      zTriagem_media: r[`zTriagem_${k}`], zTriagem_mediana: zMed,
      tcgDentroDaFaixa_media: dentroBase, tcgDentroDaFaixa_mediana: dentroMed,
      assimetriaNull: r[`assimetriaNull${k}`],
      null_kMedianMedio: r[`null${k}MedianMedio`],
    };
    out.push(rec);
    console.log(`${r.ensembleTriagem}\tn=${r.escala}\t${r.alvo}\tk=${k}\t${f(rec.deltaTriagemMedio_media)}\t${f(m)}\t${f(rec.deltaTcgReferencia_media)}\t${f(refMed)}\t${f(rec.zTriagem_media, 3)}\t${f(zMed, 3)}\t${dentroBase}\t${dentroMed}\t${f(rec.assimetriaNull, 3)}`);
  }
}
console.log(`\ntcgDentroDaFaixa_k sob MEDIANA concorda com o baseline (MEDIA) em ${concorda}/${concorda + discorda} celulas; discorda em ${discorda}/${concorda + discorda}.`);
const ass = out.map(o => o.assimetriaNull).filter(x => x !== null && x !== undefined);
console.log(`assimetriaNull_k (media por celula) em [${f(Math.min(...ass), 4)}, ${f(Math.max(...ass), 4)}] nas ${ass.length} celulas.`);
fs.writeFileSync(path.join(__dirname, 'B007-sensibilidade-mediana.json'), JSON.stringify({ celulas: out, concorda, discorda }, null, 2));
