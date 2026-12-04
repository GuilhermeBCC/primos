// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.geradores
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Memo por candidatos e poda pelo irmao (pedido do Guilherme, 2026-11-30). Ver indice-por-arestas-2026-11-28.md §11.
// Geradores com e sem gemeos (falsos) locais. Autor intelectual: Guilherme Farias Lima. Scratchpad coord34.
// gemeosLocais(n,p,s): G(n,p); depois floor(n/3) pares disjuntos (x,y), y recebe a linha de x restrita a um nucleo K
//   (metade dos vertices, sorteada) e x,y ficam nao adjacentes. Fora de K, y continua aleatorio. Rotulos embaralhados.
//   Assim x,y sao gemeos falsos dentro de qualquer conjunto de candidatos contido em K, mas nao no grafo inteiro.
// gemeosGlobais(n,p,s): idem com K = todos (gemeos falsos verdadeiros, N(x)=N(y)).
// gnp(n,p,s): sem gemeos plantados.
'use strict';
const L = require('./lib.js');
function base(n, p, r) { const a = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) a[i][j] = a[j][i] = 1; return a; }
function embaralhaGrafo(a, r) { const n = a.length, pi = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pi[i], pi[j]] = [pi[j], pi[i]]; }
  const ar = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (a[i][j]) ar.push([pi[i], pi[j]]); return L.grafo(n, ar); }
function plantaGemeos(n, p, s, global) {
  const r = L.rng(s), a = base(n, p, r), ord = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
  const K = new Uint8Array(n); for (let i = 0; i < n; i++) K[i] = global ? 1 : (r() < 0.5 ? 1 : 0);
  const t = Math.floor(n / 3);
  for (let q = 0; q < t; q++) { const x = ord[2 * q], y = ord[2 * q + 1];
    for (let w = 0; w < n; w++) if (w !== x && w !== y && K[w]) a[y][w] = a[w][y] = a[x][w];
    a[x][y] = a[y][x] = 0; }
  return embaralhaGrafo(a, r);
}
const gemeosLocais = (n, p, s) => plantaGemeos(n, p, s, false);
const gemeosGlobais = (n, p, s) => plantaGemeos(n, p, s, true);
function gnp(n, p, s) { const r = L.rng(s); return embaralhaGrafo(base(n, p, r), r); }
module.exports = { gemeosLocais, gemeosGlobais, gnp };
