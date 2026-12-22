// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-c500-sonda
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-22
// atualizado_em: 2026-12-22
// Decisão do Guilherme em chat, 2026-12-22 ("Sim, voltar ao teto"): alvo secundário da fronteira §3, ω(C500.9) <= 72.
// Sonda de custo da árvore "primeiro vértice" (arvore-c1000-2026-12-03.md §2) em C500.9, ALVO = 73:
//   nós de vértice S = N⁺(v) na ordem de degenerescência, com a = 71 (precisam de λ < 72 para sair pelo theta).
// Imprime a distribuição de |N⁺(v)|, quantos saem de graça ou por dsatur, e mede tetoTheta em alguns nós.
// Uso: node arvore-c500-sonda.js [ITER=1500] [quantos=3]
'use strict';
const path = require('path'); const T = require('./theta-escala.js');
const ITER = +(process.argv[2] || 1500), Q = +(process.argv[3] || 3), A_ = 71;
const { n, A } = T.lerDimacs(path.join(__dirname, '..', 'dados', 'C500.9.clq'));
const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
const nos = ordem.map(v => { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); return { v, S }; });
const tam = nos.map(x => x.S.length).sort((a, b) => a - b);
const livres = tam.filter(m => m <= A_).length;
console.log(`n=${n} ALVO=73 a=${A_} nos_vertice=${n} livres=${livres} max=${tam[n - 1]} p90=${tam[Math.floor(0.9 * n)]} mediana=${tam[n >> 1]} min_nao_livre=${tam[livres]}`);
const faixas = {}; for (const m of tam) { const f = m <= 71 ? '<=71' : m <= 200 ? '72-200' : m <= 300 ? '201-300' : m <= 400 ? '301-400' : '>400'; faixas[f] = (faixas[f] || 0) + 1; }
console.log('faixas', JSON.stringify(faixas));
const alvo = [tam[n - 1], tam[Math.floor(0.9 * n)], tam[Math.floor(0.75 * n)]].slice(0, Q);
for (const m of alvo) {
  const no = nos.find(x => x.S.length === m); const B = T.induzido(A, n, no.S);
  const t0 = Date.now(); const ds = T.dsatur(B, m);
  const R = T.tetoTheta(B, m, { iter: ITER, limiar: A_ + 1, checaCada: 10 });
  console.log(`no v=${no.v + 1} |S|=${m} dsatur=${ds} lam=${R.lamRitz.toFixed(4)} certificado_lt72=${!!R.certificadoLimiar} it=${R.it} ms=${Date.now() - t0}`);
}
