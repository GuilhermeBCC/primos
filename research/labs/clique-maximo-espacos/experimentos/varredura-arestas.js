// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.varredura-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Algoritmo do Guilherme: adiciona arestas uma a uma e guarda m(e) = maior clique que contém e.
// Compara a atualização exata (maior clique dentro dos vizinhos comuns) com uma regra só local
// (2 + maior m(e) já guardado entre os vizinhos comuns), e conta quantas arestas antigas mudam.
const N = ["u", "v", "x", "w", "p", "q"], id = Object.fromEntries(N.map((s, i) => [s, i]));
const n = N.length, adj = Array(n).fill(0), m = new Map();
const key = (a, b) => a < b ? a * n + b : b * n + a;
function maxCliqueIn(mask) { let best = 0; (function rec(cand, s) { if (s > best) best = s; while (cand) { const v = 31 - Math.clz32(cand & -cand); cand &= cand - 1; rec(cand & adj[v], s + 1); } })(mask, 0); return best; }
function recomputeAll() { for (const [k] of m) { const a = Math.floor(k / n), b = k % n; m.set(k, 2 + maxCliqueIn(adj[a] & adj[b])); } }
function add(a, b) {
  const [i, j] = [id[a], id[b]], C = adj[i] & adj[j];
  let local = 2;
  for (const [k, val] of m) { const x = Math.floor(k / n), y = k % n; if (C >> x & 1 && C >> y & 1) local = Math.max(local, val + 2); }
  if (C && local === 2) local = 3;
  const exato = 2 + maxCliqueIn(C);
  adj[i] |= 1 << j; adj[j] |= 1 << i; m.set(key(i, j), exato);
  const antes = new Map(m); recomputeAll();
  const mudaram = [...m].filter(([k, v]) => antes.get(k) !== v).map(([k, v]) => `${N[Math.floor(k / n)]}${N[k % n]}:${antes.get(k)}->${v}`);
  console.log(`+${a}${b} exato=${exato} regra_local=${local}${exato !== local ? " ERRADA" : ""} | outras arestas que mudaram: ${mudaram.join(" ") || "nenhuma"}`);
}
for (const [a, b] of [["x","w"],["x","p"],["x","q"],["w","p"],["w","q"],["p","q"],["u","x"],["u","w"],["v","x"],["v","w"],["u","v"]]) add(a, b);
console.log(`omega=${Math.max(...m.values())} forca_bruta=${maxCliqueIn((1 << n) - 1)}`);
