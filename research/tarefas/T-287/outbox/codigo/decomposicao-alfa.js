// research-meta
// id: research.tarefas.T-287.outbox.codigo.decomposicao-alfa
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Uso: node decomposicao-alfa.js <caminho de alfa-dois-pontos.js> [NMAX=360]
// Decompoe alpha(n,3n) = [ln C(3n+3,3)/C(n+3,3) - ln A(3n)/A(n)] / ln 3, onde A(N) = d(N)*C(N+3,3) e a contagem
// de trinomiais squarefree em x+y+z<=N. Mostra quanto do alpha vem do crescimento de A (que para o Teorema e ~N).
'use strict';
function principal(argv) {
  const out = [];
  const path = require('node:path');
  const { densidades } = require(path.resolve(argv[0]));
  const NMAX = +argv[1] || 360;
  const d = densidades(NMAX);
  const C3 = (N) => (N + 3) * (N + 2) * (N + 1) / 6;
  const A = (N) => Math.round(d[N] * C3(N));
  out.push(`ground truth: C(43,3)=${C3(40)} (esperado 12341); A(120)=${A(120)} (T-286 V3: 4643)`);
  out.push('n | A(n) | A(3n) | A(n)/n | A(3n)/(3n) | expoente de A: ln(A(3n)/A(n))/ln3 | expoente de C(N+3,3) | alpha');
  for (const n of [10, 20, 40, 60, 80, 100, 120]) {
    if (3 * n > NMAX) continue;
    const ea = Math.log(A(3 * n) / A(n)) / Math.log(3), ec = Math.log(C3(3 * n) / C3(n)) / Math.log(3);
    const alpha = ec - ea;
    out.push(`${n} | ${A(n)} | ${A(3 * n)} | ${(A(n) / n).toFixed(3)} | ${(A(3 * n) / (3 * n)).toFixed(3)} | ${ea.toFixed(4)} | ${ec.toFixed(4)} | ${alpha.toFixed(4)}`);
  }

  return out.join(String.fromCharCode(10));
}
module.exports = { principal };
if (require.main === module) console.log(principal(process.argv.slice(2)));
