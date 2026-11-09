// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i8-quadrados-latinos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Teste duro para o invariante I8 (polinomio-isomorfismo.js): grafos de quadrado latino de ordem 5.
// Vértice = casa (linha, coluna) do quadrado; duas casas se ligam se dividem linha, coluna ou símbolo.
// Todos são fortemente regulares com os mesmos parâmetros (25, 12, 5, 6), então contagens locais simples empatam.
// Gera todos os quadrados latinos REDUZIDOS de ordem 5 (1ª linha e 1ª coluna 0..4), calcula I8 EXATO de cada grafo
// (por vértice v: tabela de quantos S∋v têm |S| vértices e e(S) arestas) e agrupa.
// Também conta a propriedade de grupo (o quadrado é tabela de grupo, após reduzir?) como rótulo independente de I8.
// Uso: node i8-quadrados-latinos.js
'use strict';
const k = 5, n = k * k;
const quadrados = [];
(function busca(L, pos) {
  if (pos === k * k) { quadrados.push(L.map(r => r.slice())); return; }
  const i = Math.floor(pos / k), j = pos % k;
  if (i === 0) { L[0][j] = j; return busca(L, pos + 1); }
  if (j === 0) { L[i][0] = i; return busca(L, pos + 1); }
  for (let s = 0; s < k; s++) { let ok = true;
    for (let a = 0; a < j && ok; a++) if (L[i][a] === s) ok = false;
    for (let a = 0; a < i && ok; a++) if (L[a][j] === s) ok = false;
    if (ok) { L[i][j] = s; busca(L, pos + 1); } }
  L[i][j] = -1;
})(Array.from({ length: k }, () => Array(k).fill(-1)), 0);
const associativo = L => { for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) for (let c = 0; c < k; c++) if (L[L[a][b]][c] !== L[a][L[b][c]]) return false; return true; };
function i8(L) {
  const adj = new Array(n).fill(0);
  for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v) {
    const [a, b] = [Math.floor(u / k), u % k], [c, d] = [Math.floor(v / k), v % k];
    if (a === c || b === d || L[a][b] === L[c][d]) adj[u] |= 1 << v; }
  const N = 1 << n, e = new Uint16Array(N), sz = new Uint8Array(N), W = 301;
  const H = new Int32Array(n * 26 * W);
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); let x = adj[i] & R, c = 0; while (x) { x &= x - 1; c++; }
    e[S] = e[R] + c; sz[S] = sz[R] + 1; const off = sz[S] * W + e[S];
    for (let T = S; T; T &= T - 1) H[(31 - Math.clz32(T & -T)) * 26 * W + off]++; }
  const porV = []; for (let v = 0; v < n; v++) { const p = []; for (let q = 0; q < 26 * W; q++) if (H[v * 26 * W + q]) p.push(q + ':' + H[v * 26 * W + q]); porV.push(p.join(',')); }
  return porV.sort().join('|');
}
console.log(`quadrados latinos reduzidos de ordem 5: ${quadrados.length}`);
const grupos = new Map(); const t0 = Date.now();
quadrados.forEach((L, idx) => { const key = i8(L), g = associativo(L) ? 'grupo' : 'nao-grupo';
  if (!grupos.has(key)) grupos.set(key, { qtd: 0, tipos: {} }); const G = grupos.get(key); G.qtd++; G.tipos[g] = (G.tipos[g] || 0) + 1;
  if (idx % 8 === 7) console.error(`  ${idx + 1}/${quadrados.length} (${((Date.now() - t0) / 1000).toFixed(0)} s)`); });
console.log(`valores distintos de I8: ${grupos.size}`);
[...grupos.values()].forEach((G, i) => console.log(`  valor ${i + 1}: ${G.qtd} quadrados, ${JSON.stringify(G.tipos)}`));
