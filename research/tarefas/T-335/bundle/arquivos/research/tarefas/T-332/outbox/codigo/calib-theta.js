// research-meta
// id: research.tarefas.t-332.outbox.codigo.calib-theta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-332, calibracao do teto theta por tamanho em C500.9: para nos de vertice (S = N+(v) na ordem de degenerescencia) de
// tamanhos proximos de SIZES, roda T.tetoTheta SEM parada antecipada (limiar 0) e imprime lamRitz depois de IT iteracoes.
// So decide o que TENTAR (EST0/EST1); nunca entra em certificado. Uso: SIZES=150,200 IT=1500 node calib-theta.js
'use strict';
function principal() {
const path = require('path');
const T = require('./theta-escala.js');
const arq = process.env.INST || path.join(__dirname, '..', '..', 'bundle', 'arquivos', 'fontes', 'fontes-t332', 'C500.9.clq');
const { n, A } = T.lerDimacs(arq);
const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
const raiz = v => { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); return S.sort((x, y) => pos[x] - pos[y]); };
const IT = +(process.env.IT || 1500); const tam = (process.env.SIZES || '150,200,250,300,350,400,430').split(',').map(Number);
const usados = new Set();
for (const t of tam) {
  let best = null; for (const v of ordem) { if (usados.has(v)) continue; const S = raiz(v); if (!best || Math.abs(S.length - t) < Math.abs(best[1].length - t)) best = [v, S]; }
  usados.add(best[0]); const S = best[1], m = S.length, B = T.induzido(A, n, S), t0 = Date.now();
  const R = T.tetoTheta(B, m, { iter: IT, r: 40, K: 140, limiar: 0, checaCada: 10 });
  console.log(`CALIB vértice ${best[0] + 1} (posição ${pos[best[0]]}) |S| ${m} dsatur ${T.dsatur(B, m)} | λ após ${R.it} it ${R.lamRitz.toFixed(4)} | ${Date.now() - t0} ms`);
}
}

module.exports = { principal };
if (require.main === module) principal();
