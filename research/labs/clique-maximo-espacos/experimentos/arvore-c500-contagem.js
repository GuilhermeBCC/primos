// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-c500-contagem
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-22
// atualizado_em: 2026-12-22
// Conta os nós da árvore "primeiro vértice" de C500.9 para ALVO = 73 (ω <= 72), sem theta: um nó (S, a) sai se
// |S| <= a ou se a estimativa EST(|S|) < a + 1 − MARGEM; senão ramifica em S_w com a − 1.
// EST é o ajuste linear dos três nós medidos por arvore-c500-sonda.js em 2026-12-22 (|S| 432, 398, 335 → λ 79.1043,
// 77.3381, 72.4720): λ ≈ 72.4720 + 0.06836·(|S| − 335). Só estima; nunca entra em certificado.
// MODO=prefixo: ramificação de Tomita com o theta como teto. P = o maior prefixo de S (na ordem) com
// EST(|P|) < a + 1 − MARGEM; todo (a+1)-clique de S tem vértice fora de P, então só os w fora de P viram filhos,
// com S_w = N(w) ∩ (P ∪ {fora de P depois de w}).
// Uso: node arvore-c500-contagem.js [MARGEM=0.5] [LIMITE_NOS=5e7] [MODO=todos|prefixo]
'use strict';
const path = require('path'); const T = require('./theta-escala.js');
const MARGEM = +(process.argv[2] || 0.5), LIM = +(process.argv[3] || 5e7), MODO = process.argv[4] || "todos";
// 2026-12-22, revisão: EST e DS interpolam theta-faixa-c500.saida.txt (m de 50 a 300, subconjuntos aleatórios) e os
// três nós da sonda (335, 398, 432). O ajuste linear antigo valia só perto de 335 a 432.
const PT = [[0, 0], [50, 20.4959], [100, 32.9664], [150, 42.2631], [200, 50.9365], [250, 57.8678], [300, 64.5342], [335, 72.4720], [398, 77.3381], [432, 79.1043], [500, 83.0]];
const PD = [[0, 0], [50, 24], [100, 41], [150, 59], [200, 75], [250, 91], [300, 106], [335, 122], [398, 136], [432, 142], [500, 160]];
const interp = (P, m) => { for (let i = 1; i < P.length; i++) if (m <= P[i][0]) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; return y0 + (y1 - y0) * (m - x0) / (x1 - x0); } return P[P.length - 1][1]; };
const EST = m => interp(PT, m), DS = m => interp(PD, m);
const { n, A } = T.lerDimacs(path.join(__dirname, '..', 'dados', 'C500.9.clq'));
const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
const cont = { livre: 0, theta: 0, ramifica: 0 }; const porNivel = {}; const thetaTam = {};
let total = 0, cortado = false;
function visita(S, a, nivel) {
  if (cortado) return; total++; if (total > LIM) { cortado = true; return; }
  porNivel[nivel] = (porNivel[nivel] || 0) + 1;
  const m = S.length;
  if (m <= a) { cont.livre++; return; }
  if (DS(m) <= a) { cont.dsatur = (cont.dsatur || 0) + 1; return; }
  if (EST(m) < a + 1 - MARGEM) { cont.theta++; const f = Math.floor(m / 50) * 50; thetaTam[f] = (thetaTam[f] || 0) + 1; return; }
  cont.ramifica++;
  let p = 0; if (MODO === "prefixo") { while (p < m && EST(p + 1) < a + 1 - MARGEM) p++; }
  for (let i = p; i < m; i++) { const w = S[i]; const F = []; for (let j = 0; j < m; j++) if ((j < p || j > i) && A[w * n + S[j]]) F.push(S[j]); visita(F, a - 1, nivel + 1); if (cortado) return; }
}
const t0 = Date.now();
for (const v of ordem) { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); S.sort((x, y) => pos[x] - pos[y]); visita(S, 71, 1); if (cortado) break; }
console.log(`MARGEM=${MARGEM} total=${total}${cortado ? ' CORTADO' : ''} livre=${cont.livre} theta=${cont.theta} ramifica=${cont.ramifica} por_nivel=${JSON.stringify(porNivel)} theta_por_tamanho=${JSON.stringify(thetaTam)} s=${((Date.now() - t0) / 1000).toFixed(1)}`);
