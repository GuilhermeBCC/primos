// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-delta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Confere: delta previsto (vizinhança comum) == recontagem completa após trocar a aresta.
let n, col;
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function adjOf(c) { const a = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && col[i][j] === c) a[i] |= 1 << j; return a; }
function countBySize(a, mask) { const cnt = [1]; (function rec(cand, s) { while (cand) { const v = 31 - Math.clz32(cand & -cand); cand &= cand - 1; cnt[s + 1] = (cnt[s + 1] || 0) + 1; rec(cand & a[v], s + 1); } })(mask, 0); return cnt; }
const at = (arr, k) => (k >= 0 && arr[k]) || 0;
let erros = 0, casos = 0;
for (let seed = 1; seed <= 200; seed++) {
  const r = rng(seed); n = 4 + (seed % 11);
  col = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) col[i][j] = col[j][i] = r() < 0.5 ? 0 : 1;
  const u = Math.floor(r() * n); let v = Math.floor(r() * n); if (v === u) v = (u + 1) % n;
  const adj = [adjOf(0), adjOf(1)], c = col[u][v], o = 1 - c, full = (1 << n) - 1;
  const before = [countBySize(adj[0], full), countBySize(adj[1], full)];
  const lost = countBySize(adj[c], adj[c][u] & adj[c][v]), gain = countBySize(adj[o], adj[o][u] & adj[o][v]);
  col[u][v] = col[v][u] = o;
  const after = [countBySize(adjOf(0), full), countBySize(adjOf(1), full)];
  for (let k = 0; k <= n; k++) {
    casos++;
    if (at(after[c], k) !== at(before[c], k) - at(lost, k - 2)) erros++;
    if (at(after[o], k) !== at(before[o], k) + at(gain, k - 2)) erros++;
  }
}
console.log(`casos=${casos} erros=${erros}`);
