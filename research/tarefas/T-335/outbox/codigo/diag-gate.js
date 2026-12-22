// research-meta
// id: research.tarefas.t-335.outbox.codigo.diag-gate
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-335: diagnostico dos TSVs do gate (por unidade: media, mediana, p99, max, max/media, fracao da soma na maior replica, fracao de replicas com mais de 1000 nos).
'use strict';
const fs = require('fs'), path = require('path');
function diagnosticar(arquivos) {
for (const arq of arquivos) {
  const L = fs.readFileSync(arq, 'utf8').trim().split('\n').slice(1).map(l => l.split('\t').map(Number));
  const por = new Map(); for (const r of L) { if (!por.has(r[0])) por.set(r[0], []); por.get(r[0]).push(r[2]); }
  console.log(`${path.basename(arq)}: ${L.length} replicas, ${por.size} unidades`);
  const linhas = [];
  for (const [u, xs] of por) { const s = xs.slice().sort((a, b) => a - b), N = s.length, soma = s.reduce((p, q) => p + q, 0), m = soma / N;
    linhas.push({ u, N, media: m, mediana: s[N >> 1], p99: s[Math.floor(N * 0.99)], max: s[N - 1], mx_m: s[N - 1] / m, fr_max: s[N - 1] / soma, fr_gt1000: s.filter(x => x > 1000).length / N }); }
  linhas.sort((a, b) => b.media - a.media);
  for (const l of linhas.slice(0, 8)) console.log(`  u${l.u}: N ${l.N} media ${l.media.toFixed(1)} mediana ${l.mediana} p99 ${l.p99} max ${l.max} max/media ${l.mx_m.toFixed(1)} fracao da soma na maior ${l.fr_max.toFixed(4)} fracao com >1000 nos ${l.fr_gt1000.toFixed(4)}`);
}
}
module.exports = { diagnosticar };
if (require.main === module) diagnosticar(process.argv.slice(2));
