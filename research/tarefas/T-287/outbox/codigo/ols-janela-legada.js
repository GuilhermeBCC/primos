// research-meta
// id: research.tarefas.T-287.outbox.codigo.ols-janela-legada
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Uso: node ols-janela-legada.js <caminho de alfa-dois-pontos.js>
// Confere o 1,3591 de RES-T-286 (A3): ajuste OLS de ln d(N) contra ln N em N=10,20,...,120 (12 pontos), mais o
// alpha de dois pontos (40,120) do script legado e o alpha de dois pontos nos extremos da mesma janela (10,120).
'use strict';
function principal(argv) {
  const out = [];
  const path = require('node:path');
  const { densidades } = require(path.resolve(argv[0]));
  const d = densidades(120);
  const Ns = []; for (let n = 10; n <= 120; n += 10) Ns.push(n);
  const xs = Ns.map(Math.log), ys = Ns.map((n) => Math.log(d[n]));
  const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
  let sxy = 0, sxx = 0; for (let i = 0; i < xs.length; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; }
  out.push(`densidade % em N=10,40,80,120: ${[10, 40, 80, 120].map((n) => (100 * d[n]).toFixed(4)).join(' / ')} (T-286 G1: 41,6084 / 7,4305 / 3,1007 / 1,5343)`);
  out.push(`OLS log-log, N=10..120 passo 10, ${Ns.length} pontos: inclinacao ${(-sxy / sxx).toFixed(4)} (T-286 A3: 1,3591)`);
  out.push(`dois pontos (40,120): ${(-(Math.log(d[120]) - Math.log(d[40])) / Math.log(3)).toFixed(4)}  (10,120): ${(-(Math.log(d[120]) - Math.log(d[10])) / Math.log(12)).toFixed(4)}`);

  return out.join(String.fromCharCode(10));
}
module.exports = { principal };
if (require.main === module) console.log(principal(process.argv.slice(2)));
