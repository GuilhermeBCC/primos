// research-meta
// id: research.tarefas.t-332.outbox.codigo.c500-piloto-analise
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-332: agrupa piloto-alvo73.tsv por (a, faixa de 50 em m, status): contagem, ms medio e maximo, iteracoes medias. Uso: node c500-piloto-analise.js [tsv]
'use strict';
function principal() {
const fs = require('fs'); const path = require('path');
const arq = process.argv[2] || path.join(__dirname, '..', 'tabelas', 'piloto-alvo73.tsv');
const L = fs.readFileSync(arq, 'utf8').split('\n').filter(l => l && !l.startsWith('chave')); const g = {}; let ms = 0;
for (const l of L) { const [ch, m, a, st, ds, lam, it, t] = l.split('\t'); const k = `a=${a} faixa=${Math.floor(+m / 50) * 50} ${st}`; const o = g[k] || (g[k] = { n: 0, ms: 0, max: 0, it: 0 }); o.n++; o.ms += +t; o.max = Math.max(o.max, +t); o.it += +(it || 0); ms += +t; }
console.log(`linhas de dados ${L.length}; soma de ms de worker ${ms} (${(ms / 1000).toFixed(0)} s de worker)`);
for (const k of Object.keys(g).sort()) { const o = g[k]; console.log(`${k} | n ${o.n} | ms medio ${(o.ms / o.n).toFixed(0)} | ms max ${o.max} | it medio ${(o.it / o.n).toFixed(0)}`); }
}

module.exports = { principal };
if (require.main === module) principal();
