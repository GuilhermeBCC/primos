// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-c1000-reexecutar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-05
// atualizado_em: 2026-12-05
// Reexecuta nós theta da rodada de arvore-c1000.js e confere se o certificado se regenera. O certificado é a Cholesky
// de (a+1)(1 − 1e-6)·I − M, com M a melhor matriz do otimizador. Para cada chave, o script:
//   - reconstrói S pela árvore, com a mesma ordem de degenerescência;
//   - roda T.tetoTheta com os parâmetros da rodada (R 40, K 140, limiar a+1, checaCada 10, ITMAX do ambiente);
//   - refaz a Cholesky da M devolvida, de forma independente;
//   - compara λ e iterações com o TSV.
// O caminho numérico segue o ambiente:
//   - nós de antes de 2026-12-03 20:34: DENSO=1 REORT=2 JACOBI=1 ITMAX=1500;
//   - os demais: REORT=1 ITMAX=3000.
// Uso, da pasta experimentos/:  [ambiente] node arvore-c1000-reexecutar.js chave1 chave2 ...
'use strict';
const fs = require('fs');
const path = require('path');
const T = require('./theta-escala.js');
const ITMAX = +(process.env.ITMAX || 3000);
const { n, A } = T.lerDimacs(path.join(__dirname, '..', 'dados', 'C1000.9.clq'));
const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n);
for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
const ordem = [];
for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
const tsv = new Map(); for (const l of fs.readFileSync(path.join(__dirname, 'arvore-c1000', 'rodada-alvo115.tsv'), 'utf8').split('\n')) { const c = l.split('\t'); if (c.length >= 8 && c[0] !== 'chave') tsv.set(c[0], c); }
for (const chave of process.argv.slice(2)) {
  const p = chave.split('/').map(x => +x - 1); let S = []; for (let u = 0; u < n; u++) if (A[p[0] * n + u] && pos[u] > pos[p[0]]) S.push(u); S.sort((x, y) => pos[x] - pos[y]);
  for (const w of p.slice(1)) S = S.filter(x => pos[x] > pos[w] && A[w * n + x]);
  const a = 113 - (p.length - 1), m = S.length, B = T.induzido(A, n, S), t0 = Date.now();
  const R = T.tetoTheta(B, m, { iter: ITMAX, r: 40, K: 140, limiar: a + 1, checaCada: 10 });
  const ok2 = R.M ? T.choleskyOk(R.M, m, (a + 1) - 1e-6 * (a + 1)) : false;
  const L = tsv.get(chave) || [];
  console.log(`REEXEC ${chave} | |S| ${m} a ${a} | certificado ${R.certificadoLimiar} | Cholesky refeita ${ok2} | λ ${R.lamRitz.toFixed(4)} (TSV ${L[5]}) | it ${R.it} (TSV ${L[6]}) | ${Date.now() - t0} ms`);
}
