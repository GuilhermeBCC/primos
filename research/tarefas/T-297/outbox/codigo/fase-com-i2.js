#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-297.codigo.fase-com-i2
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
// executor: sub-orq1210-i
// comando: node fase-com-i2.js
//
// POS-HOC (escrito DEPOIS de ver a saida de decomposicao-sq-sf.js, onde central k=3 deu S_sf/sqrt N ~ 0,4935
// e nao P_sf = 1/3). Nao e teste pre-registrado: e consistencia de uma explicacao encontrada olhando o dado.
// Explicacao (heuristica): para p = sqrt(N)/w, w >= 1, v_p = g(N/p) + g(N/p^2) + ..., com N/p^2 = w^2 e
// N/p^3 = w^3/sqrt N -> 0 (g(0)=0). A fase N/p mod m e tomada uniforme (H1, hipotese) e independente de w.
// Entao S_sf/sqrt N -> F = integral_1^inf Pr_U[ g(U) + g(w^2) impar ] w^-2 dw = P1 + A1 (1 - 2 P1),
// P1 = Pr[g(U) impar], A1 = integral_1^inf [g(w^2) impar] w^-2 dw, U uniforme em [0,m).
// Para P1 = 1/2 (k = 2, k=4, 6 centrais, 1:2:4) F = 1/2; para k=3 central F = 1/3 + A1/3.
"use strict";
function g(u, r, m) { let v = Math.floor(u); for (const rj of r) v -= Math.floor(rj * u / m); return v; }
function F(r) {
  const m = r.reduce((a, b) => a + b, 0);
  const pts = new Set([0, m]); for (const rj of r) for (let i = 0; i <= rj; i += 1) pts.add(m * i / rj); for (let i = 0; i <= m; i += 1) pts.add(i);
  const xs = [...pts].sort((a, b) => a - b);
  let P1 = 0; const pieces = [];
  for (let a = 0; a + 1 < xs.length; a += 1) { const w = xs[a + 1] - xs[a]; if (w <= 1e-12) continue; const u = (xs[a] + xs[a + 1]) / 2; const odd = g(u, r, m) % 2; P1 += w * odd / m; pieces.push([xs[a], xs[a + 1], odd]); }
  let A1 = 0; const Q = 2_000_000;
  for (let q = 0; q < Q; q += 1) for (const [a, b, odd] of pieces) { if (!odd) continue; const lo = q * m + a, hi = q * m + b; if (hi <= 1) continue; const l = Math.max(lo, 1); A1 += 1 / Math.sqrt(l) - 1 / Math.sqrt(hi); }
  A1 += P1 / Math.sqrt(Q * m); // cauda: densidade media P1 de impares depois de U = Q m
  return { m, P1, A1, F: P1 + A1 * (1 - 2 * P1) };
}
const casos = [["binom 1:1", [1, 1]], ["binom 2:3", [2, 3]], ["binom 3:4", [3, 4]], ["binom 1:2", [1, 2]], ["binom 1:9", [1, 9]], ["central k=3", [1, 1, 1]], ["central k=4", [1, 1, 1, 1]], ["central k=6", [1, 1, 1, 1, 1, 1]], ["multinomial 1:2:4", [1, 2, 4]]];
function principal() {
  console.log("caso;P1;A1;F = S_sf/sqrtN previsto com i=2");
  for (const [n, r] of casos) { const x = F(r); console.log([n, x.P1.toFixed(5), x.A1.toFixed(5), x.F.toFixed(5)].join(";")); }
}
if (require.main === module) principal();
module.exports = { F, g, casos, principal };
