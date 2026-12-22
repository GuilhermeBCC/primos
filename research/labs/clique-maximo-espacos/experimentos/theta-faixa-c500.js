// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.theta-faixa-c500
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-22
// atualizado_em: 2026-12-22
// Mede, em subconjuntos aleatórios de C500.9 de tamanho m, o theta certificado (tetoTheta, sem limiar) e o dsatur,
// para ajustar a estimativa de custo da árvore de ω(C500.9) <= 72 em toda a faixa de tamanhos (não só 335 a 432).
// Um subconjunto escolhido sem olhar as arestas internas induz um G(m, p); nó da árvore é vizinhança comum, escolhido
// por arestas para fora, e por dentro também é G(m, p) `[juízo]`.
// Uso: node theta-faixa-c500.js [ITER=800] [m1,m2,...]
'use strict';
const path = require('path'); const T = require('./theta-escala.js');
const ITER = +(process.argv[2] || 800);
const tams = (process.argv[3] || '50,100,150,200,250,300').split(',').map(Number);
const { n, A } = T.lerDimacs(path.join(__dirname, '..', 'dados', 'C500.9.clq'));
const r = T.rng(12345);
for (const m of tams) {
  const idx = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const S = idx.slice(0, m); const B = T.induzido(A, n, S); const t0 = Date.now();
  const ds = T.dsatur(B, m); const R = T.tetoTheta(B, m, { iter: ITER });
  console.log(`m=${m} dsatur=${ds} lam=${R.lamRitz.toFixed(4)} it=${R.it} ms=${Date.now() - t0}`);
}
