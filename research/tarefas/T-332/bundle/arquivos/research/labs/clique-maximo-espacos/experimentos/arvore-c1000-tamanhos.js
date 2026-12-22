// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-c1000-tamanhos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Conta os nós da árvore "primeiro vértice" de C1000.9 por tamanho, sem theta (arvore-c1000-2026-12-03.md §2).
// Uso (da pasta experimentos/): node arvore-c1000-tamanhos.js ../dados/C1000.9.clq [limVertice=843] [limAresta=829] [limDsatur=350]
// Tamanhos dos nós da árvore "primeiro vértice" de C1000.9, sem theta: só contagem.
const fs = require('fs'); const arq = process.argv[2];
const L = fs.readFileSync(arq, 'utf8').split(/\r?\n/); const n = 1000; const A = new Uint8Array(n * n);
for (const l of L) if (l.startsWith('e ')) { const t = l.split(/\s+/); const a = +t[1] - 1, b = +t[2] - 1; A[a * n + b] = A[b * n + a] = 1; }
const deg = new Int32Array(n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) deg[i] += A[i * n + j];
// ordem de degenerescência: tira sempre o de menor grau no que sobra
const vivo = new Uint8Array(n).fill(1), d = Int32Array.from(deg), ordem = [];
for (let k = 0; k < n; k++) { let v = -1; for (let u = 0; u < n; u++) if (vivo[u] && (v < 0 || d[u] < d[v])) v = u; ordem.push(v); vivo[v] = 0; for (let u = 0; u < n; u++) if (vivo[u] && A[v * n + u]) d[u]--; }
const pos = new Int32Array(n); ordem.forEach((v, i) => pos[v] = i);
const LIMV = +(process.argv[3] || 843), LIME = +(process.argv[4] || 829), LIMD = +(process.argv[5] || 350);
let vRam = 0; const bandaV = {}, bandaE = {}; let nE = 0, eRam = 0, eTheta = 0, eLivre = 0, vTheta = 0; const banda = m => m <= 112 ? '<=112' : m <= LIMD ? `113-${LIMD}` : m <= 600 ? `${LIMD + 1}-600` : m <= 750 ? '601-750' : m <= LIME ? `751-${LIME}` : `>${LIME}`;
for (let i = 0; i < n; i++) { const v = ordem[i]; const Np = []; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > i) Np.push(u);
  const b = Np.length <= 112 ? '<=112' : Np.length <= LIMV ? 'theta' : 'ramifica'; bandaV[b] = (bandaV[b] || 0) + 1;
  if (b === 'ramifica') { vRam++; for (const w of Np) { let c = 0; for (const x of Np) if (pos[x] > pos[w] && A[w * n + x]) c++; nE++; const bb = banda(c); bandaE[bb] = (bandaE[bb] || 0) + 1; } } }
console.log('ordem de degenerescência; limiares: vértice |N+| <=', LIMV, '| aresta <=', LIME, '| dsatur até', LIMD);
console.log('nós de vértice por destino:', JSON.stringify(bandaV));
console.log('vértices que ramificam:', vRam, '| nós de aresta:', nE, '| por tamanho:', JSON.stringify(bandaE));
console.log('|N+| dos 5 primeiros da ordem:', ordem.slice(0, 5).map(v => { let c = 0; for (let u = 0; u < n; u++) if (A[v * n + u] && pos[u] > pos[v]) c++; return c; }).join(' '));
