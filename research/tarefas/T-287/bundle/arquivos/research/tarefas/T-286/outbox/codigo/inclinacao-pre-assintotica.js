// research-meta
// id: research.tarefas.T-286.outbox.codigo.inclinacao-pre-assintotica
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Quantidade: inclinacao (OLS em log-log, sinal trocado) da densidade A(3,2,N)/C(N+3,3) contra N,
// em duas janelas de N, usando o contador `rapido` do lab (copia congelada no bundle). Serve para
// dizer se o "1,44" de C-073 e inclinacao pre-assintotica.
// Uso: node inclinacao-pre-assintotica.js <caminho do contagem-k-free.js>
'use strict';
function ols(xs, ys) {
  const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let sxy = 0, sxx = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; }
  return sxy / sxx;
}
function inclinacao(caminho, marcas) {
  const { rapido, vol } = require(require('path').resolve(caminho));
  const { out } = rapido(3, 2, marcas[marcas.length - 1], marcas);
  return -ols(marcas.map(Math.log), marcas.map(m => Math.log(out[m] / vol(3, m))));
}
module.exports = { ols, inclinacao };
if (require.main === module) {
  const janelas = [
    ['N=10..120 passo 10 (janela legada)', Array.from({ length: 12 }, (_, i) => 10 * (i + 1))],
    ['N=500..4000 (janela do lab)', [500, 1000, 2000, 4000]],
  ];
  for (const [nome, marcas] of janelas) {
    console.log(`${nome}: pontos=${marcas.length} inclinacao_log_log=${inclinacao(process.argv[2], marcas).toFixed(4)} (D-1=2)`);
  }
}
