// research-meta
// id: research.tarefas.t-332.outbox.codigo.c500-contar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-332, criterio de morte (a): conta os nos da arvore primeiro-vertice de C500.9 SEM theta, supondo um teto theta
// estimado por tamanho (interpolacao linear dos 9 pontos de calib-theta.saida, lambda apos 1500 it) e dsatur ~ 0.45 m.
// Um no (S, a) sai se |S| <= a, ou 0.45|S| <= a (dsatur estimado), ou ϑ̂(|S|) < a + 1 − DELTA (theta); do contrario ramifica
// em S_w = {x em S depois de w, adjacente a w}, com a − 1. NAO e a arvore real: a real decide por theta e dsatur medidos.
// Uso: ALVO=73 DELTA=0 TETO=10000000 node c500-contar.js [INST]
'use strict';
function principal() {
const path = require('path');
const T = require('./theta-escala.js');
const arq = process.argv[2] || process.env.INST || path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'fontes', 'fontes-t332', 'C500.9.clq');
const { n, A } = T.lerDimacs(arq);
let arestas = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) arestas += A[i * n + j];
console.log(`instância: n ${n}, arestas ${arestas}, densidade ${(2 * arestas / (n * (n - 1))).toFixed(4)}`);
const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
const ALVO = +(process.env.ALVO || 73), DELTA = +(process.env.DELTA || 0), TETO = +(process.env.TETO || 2e7);
const PT = (process.env.PONTOS || '0:0,120:50.1653,160:55.9956,200:60.6008,240:63.9695,280:68.3605,320:71.8423,360:75.0728,400:76.6361,430:78.8993,520:84').split(',').map(s => s.split(':').map(Number));
const teta = m => { for (let i = 1; i < PT.length; i++) if (m <= PT[i][0]) { const [x0, y0] = PT[i - 1], [x1, y1] = PT[i]; return y0 + (y1 - y0) * (m - x0) / (x1 - x0); } return PT[PT.length - 1][1]; };
const sai = (m, a) => m <= a ? 'livre' : 0.45 * m <= a ? 'dsatur' : teta(m) < a + 1 - DELTA ? 'theta' : null;
const porNivel = {}; let total = 0;
const reg = (a, m, st) => { const k = a; const o = porNivel[k] || (porNivel[k] = { livre: 0, dsatur: 0, theta: 0, ramifica: 0, bandas: {} }); o[st]++; if (st === 'theta' || st === 'ramifica') { const b = Math.floor(m / 50) * 50; o.bandas[`${st}:${b}`] = (o.bandas[`${st}:${b}`] || 0) + 1; } total++; if (total > TETO) { console.log('TETO DE NOS EXCEDIDO', total); printa(); process.exit(0); } };
function visita(S, a) {
  const st = sai(S.length, a); if (st) { reg(a, S.length, st); return; }
  reg(a, S.length, 'ramifica');
  for (let i = 0; i < S.length; i++) { const w = S[i]; const F = []; for (let j = i + 1; j < S.length; j++) if (A[w * n + S[j]]) F.push(S[j]); visita(F, a - 1); }
}
function printa() {
  console.log(`ALVO ${ALVO} (a de vértice ${ALVO - 2}) DELTA ${DELTA} | nós contados ${total}`);
  for (const a of Object.keys(porNivel).map(Number).sort((x, y) => y - x)) { const o = porNivel[a]; console.log(`a=${a} livre ${o.livre} dsatur ${o.dsatur} theta ${o.theta} ramifica ${o.ramifica} | bandas ${JSON.stringify(o.bandas)}`); }
}
for (let i = 0; i < n; i++) { const v = ordem[i]; const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > i) S.push(u); S.sort((x, y) => pos[x] - pos[y]); visita(S, ALVO - 2); }
printa();
}

module.exports = { principal };
if (require.main === module) principal();
