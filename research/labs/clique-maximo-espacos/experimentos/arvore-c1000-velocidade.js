// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-c1000-velocidade
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Mede o tempo de 60 iterações do theta (theta-escala.js) num nó de vértice de C1000.9 com |N+| perto de TAM.
// Serve para comparar caminhos: DENSO=1 (produto denso, o de antes), padrão (operador esparso J + N), REORT=1.
// Uso, da pasta experimentos/:  [DENSO=1] [REORT=1] node arvore-c1000-velocidade.js [TAM=700]
// Só vale com a máquina livre: com a árvore rodando em 11 workers, a mesma configuração variou quase 2×.
const T = require('./theta-escala.js');
const { n, A } = T.lerDimacs(require('path').join(__dirname, '..', 'dados', 'C1000.9.clq'));
const TAM = +(process.argv[2] || 700);
const vivo = new Uint8Array(n).fill(1), d = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i] += A[i * n + j];
const ordem = []; for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
let best = null; for (const v of ordem) { const S = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) S.push(u); if (!best || Math.abs(S.length - TAM) < Math.abs(best.length - TAM)) best = S; }
const B = T.induzido(A, n, best), m = best.length; const t = Date.now();
const R = T.tetoTheta(B, m, { iter: 60, r: 40, K: 140, limiar: 50, checaCada: 1000 });
console.log(process.env.DENSO ? 'DENSO' : 'ESPARSO', '| m', m, '| λ após 60 it', R.lamRitz.toFixed(6), '|', Date.now() - t, 'ms');
