// research-meta
// id: research.labs.p007-lei-parabolica-r3.experimentos.forma-fechada-ruido
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// Mede C(N) = soma_{p<=sqrt N} v_p(N!/prod x_j!) ln p / sqrt N, com x_j = theta_j N, e compara com a
// forma candidata C_inf = (k-1)/2 - zeta(1/2) (soma_j sqrt(theta_j) - 1), k = numero de partes.
// Binomial binom(N,K): partes (K, N-K). Multinomial k-central: k partes iguais.
// Uso: node forma-fechada-ruido.js   (crivo ate 1e7, N ate 1e14; menos de um minuto)
'use strict';
const ZETA_MEIO = -1.4603545088095868;
const previsto = th => (th.length - 1) / 2 - ZETA_MEIO * (th.reduce((s, t) => s + Math.sqrt(t), 0) - 1);
const LIM = 1e7, crivo = new Uint8Array(LIM + 1), P = [];
for (let i = 2; i <= LIM; i++) if (!crivo[i]) { P.push(i); for (let j = i * i; j <= LIM; j += i) crivo[j] = 1; }
function medido(partes) { // partes inteiras; N = soma
  const N = partes.reduce((a, b) => a + b, 0), r = Math.sqrt(N); let s = 0;
  for (const p of P) { if (p > r) break; let v = 0;
    for (let q = p; q <= N; q *= p) { v += Math.floor(N / q); for (const x of partes) v -= Math.floor(x / q); }
    s += v * Math.log(p); }
  return s / r;
}
module.exports = { previsto, medido };
if (require.main === module) {
  const casos = [['binom 1/2', [1, 1]], ['binom 2/5', [2, 3]], ['binom 3/7', [3, 4]], ['binom 1/3', [1, 2]], ['binom 1/10', [1, 9]],
    ['central k=3', [1, 1, 1]], ['central k=4', [1, 1, 1, 1]], ['central k=5', [1, 1, 1, 1, 1]], ['central k=6', [1, 1, 1, 1, 1, 1]], ['multi 1:2:4', [1, 2, 4]]];
  for (const [nome, w] of casos) {
    const m = w.reduce((a, b) => a + b, 0), th = w.map(x => x / m), prev = previsto(th);
    const lin = [];
    for (const e of [8, 10, 12, 13, 14]) { const n = Math.floor(10 ** e / m), c = medido(w.map(x => x * n));
      lin.push(`N=1e${e}:${c.toFixed(4)}(${(100 * (c / prev - 1)).toFixed(2)}%)`); }
    console.log(`${nome} previsto=${prev.toFixed(4)} | ${lin.join(' ')}`);
  }
}
