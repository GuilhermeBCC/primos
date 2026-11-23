// research-meta
// id: research.labs.p007-lei-parabolica-r3.experimentos.forma-fechada-ruido-correcao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// Previsao de N finito: C(N) ~ (k-1)/2 - soma_{i>=2} zeta(1/i) N^(1/i-1/2) (soma_j theta_j^(1/i) - 1).
// A parcela i vem de soma_{p<=N^(1/i)} ln p g(N/p^i) ~ integral, com Mellin de {theta u} em s=1/i
// (mesmo calculo do termo i=2; heuristica, erro do TNP ignorado). zeta(s), 0<s<1, por eta(s)/(1-2^(1-s))
// com a aceleracao de Cohen-Rodriguez Villegas-Zagier. Mede C(N) com o contador de forma-fechada-ruido.js.
// Uso: node forma-fechada-ruido-correcao.js
'use strict';
const { medido } = require('./forma-fechada-ruido.js');
function eta(s) { const n = 60; let d = (3 + Math.sqrt(8)) ** n; d = (d + 1 / d) / 2; let b = -1, c = -d, t = 0;
  for (let k = 0; k < n; k++) { c = b - c; t += c / (k + 1) ** s; b = (k + n) * (k - n) * b / ((k + 0.5) * (k + 1)); }
  return t / d; }
const zeta = s => eta(s) / (1 - 2 ** (1 - s));
const lim = th => (th.length - 1) / 2 - zeta(0.5) * (th.reduce((a, t) => a + Math.sqrt(t), 0) - 1);
function prevN(th, N) { let c = lim(th);
  for (let i = 3; N ** (1 / i) >= 2; i++) c -= zeta(1 / i) * N ** (1 / i - 0.5) * (th.reduce((a, t) => a + t ** (1 / i), 0) - 1);
  return c; }
module.exports = { zeta, lim, prevN };
if (require.main === module) {
  console.log(`controle zeta(1/2)=${zeta(0.5).toFixed(10)} eta(1/2)=${eta(0.5).toFixed(10)}`);
  for (const [nome, w] of [['binom 1/2', [1, 1]], ['binom 2/5', [2, 3]], ['binom 3/7', [3, 4]], ['central k=3', [1, 1, 1]], ['multi 1:2:4', [1, 2, 4]]]) {
    const m = w.reduce((a, b) => a + b, 0), th = w.map(x => x / m), L = lim(th), lin = [];
    for (const e of [10, 12, 13, 14]) { const n = Math.floor(10 ** e / m), N = m * n, c = medido(w.map(x => x * n)), pn = prevN(th, N);
      lin.push(`N=1e${e}: med=${c.toFixed(4)} lim ${(100 * (c / L - 1)).toFixed(2)}% corrigido ${(100 * (c / pn - 1)).toFixed(2)}%`); }
    console.log(`${nome} lim=${L.toFixed(4)} | ${lin.join(' | ')}`);
  }
}
