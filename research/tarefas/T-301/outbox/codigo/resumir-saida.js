// research-meta
// id: research.tarefas.T-301.outbox.codigo.resumir-saida
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
//
// Le a tabela A de tabelas/reproduzir-forma.saida.txt e escreve, por (caso, escala), a media sobre os 3 N de:
// C medido, lim, pred, C-lim, c3*N^(-1/6), (C - lim - c3N), C/pred-1 (media e max |.|). Nao recalcula C: so agrega.
// Uso: node resumir-saida.js <entrada> > <saida.tsv>
'use strict';
const fs = require('fs');
function resumir(arquivo) {
  const linhas = fs.readFileSync(arquivo, 'utf8').split(/\r?\n/);
  const ini = linhas.findIndex(l => l.startsWith('caso | k | N |'));
  const dados = [];
  for (let i = ini + 1; i < linhas.length && linhas[i].includes(' | '); i++) {
    const c = linhas[i].split(' | ').map(s => s.trim());
    if (c.length < 12) break;
    dados.push({ caso: c[0], k: +c[1], N: +c[2], C: +c[3], lim: +c[4], pred: +c[5], cl: +c[6], c3: +c[7], res: +c[8], rel: parseFloat(c[9]) });
  }
  const grupos = new Map();
  for (const d of dados) {
    const esc = Math.round(Math.log10(d.N));
    const key = d.caso + '\t' + esc;
    if (!grupos.has(key)) grupos.set(key, []);
    grupos.get(key).push(d);
  }
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  console.log(['caso', 'k', 'log10N', 'n_pontos', 'C_medido', 'lim_previsto', 'pred_com_cauda', 'C_menos_lim', 'termo_c3_N^(-1/6)', 'C_menos_lim_menos_c3N', 'media_rel_%', 'max_abs_rel_%'].join('\t'));
  for (const [key, g] of grupos) {
    const [caso, esc] = key.split('\t');
    console.log([caso, g[0].k, esc, g.length, mean(g.map(x => x.C)).toFixed(6), g[0].lim.toFixed(6), mean(g.map(x => x.pred)).toFixed(6), mean(g.map(x => x.cl)).toFixed(6), mean(g.map(x => x.c3)).toFixed(6), mean(g.map(x => x.res)).toFixed(6), mean(g.map(x => x.rel)).toFixed(3), Math.max(...g.map(x => Math.abs(x.rel))).toFixed(3)].join('\t'));
  }
  console.log(`# linhas lidas: ${dados.length}`);

}
module.exports = { resumir };
if (require.main === module) resumir(process.argv[2]);
