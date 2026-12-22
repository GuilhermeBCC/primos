// research-meta
// id: research.tarefas.t-332.outbox.codigo.c500-razao-piloto
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-332: razao (ms medio dos nos theta do piloto) / (ms medio da amostra de c500-amostra-custo.js) nas celulas (a, faixa) que existem nos dois,
// e a projecao de c500-projetar.js multiplicada pela razao minima, mediana e maxima. Uso: node c500-razao-piloto.js
'use strict';
function principal() {
const fs = require('fs'); const path = require('path'); const tab = path.join(__dirname, '..', 'tabelas');
const am = {}; for (const l of fs.readFileSync(path.join(tab, 'amostra-custo.saida.txt'), 'utf8').split('\n')) { const c = l.split(' | '); if (/^\d+\|\d+$/.test(c[0])) am[c[0]] = +c[4]; }
const pil = {}; for (const l of fs.readFileSync(path.join(tab, 'piloto-alvo73.tsv'), 'utf8').split('\n')) { const c = l.split('\t'); if (c.length < 8 || c[0] === 'chave' || c[3] !== 'theta') continue; const k = `${c[2]}|${Math.floor(+c[1] / 50) * 50}`; const o = pil[k] || (pil[k] = { n: 0, ms: 0 }); o.n++; o.ms += +c[7]; }
const r = []; for (const k of Object.keys(pil).sort()) if (am[k] !== undefined && pil[k].n >= 20) { const z = pil[k].ms / pil[k].n / am[k]; r.push(z); console.log(`${k} | piloto n ${pil[k].n} ms ${(pil[k].ms / pil[k].n).toFixed(0)} | amostra ms ${am[k]} | razão ${z.toFixed(2)}`); }
r.sort((a, b) => a - b); const med = r[Math.floor(r.length / 2)]; console.log(`razões (células com n>=20 no piloto): min ${r[0].toFixed(2)} mediana ${med.toFixed(2)} max ${r[r.length - 1].toFixed(2)}`);
const proj = { 0: 115.2, 0.5: 170.9, 1: 278.2 }; // horas de c500-projetar.js (projecao.saida.txt); o termo de falha e o de dsatur NAO sao multiplicados aqui? sao: fator aplicado ao total, como cota superior
for (const [d, h] of Object.entries(proj)) console.log(`DELTA ${d}: ${h} h x ${r[0].toFixed(2)} = ${(h * r[0]).toFixed(0)} | x ${med.toFixed(2)} = ${(h * med).toFixed(0)} | x ${r[r.length - 1].toFixed(2)} = ${(h * r[r.length - 1]).toFixed(0)} | x 2.6 (razao projecao/real de C1000.9) = ${(h * 2.6).toFixed(0)}`);
}

module.exports = { principal };
if (require.main === module) principal();
