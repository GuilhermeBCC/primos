// research-meta
// id: research.labs.clique-maximo-espacos.forma-das-ausentes.experimentos.posto-do-corte
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Pedido do Guilherme (2026-11-10): ler o artigo da Anthropic sobre a ETH e achar um conceito para o clique.
// Conceito (Definição 1 do artigo, p. 14): uma função dos dois lados de um corte "passa por c bits" quando a matriz
// dela tem posto ≤ 2^c. O custo de cortar é o log do POSTO, não o nº de ligações que cruzam.
// Aqui: G partido ao meio (A = primeira metade, B = segunda). Matriz M[X, Y] = 1 se X ∪ Y é clique de G, com X
// clique de G[A] e Y clique de G[B]. Mede: linhas (cliques de A), linhas distintas, posto (máximo de dois primos),
// ausentes que cruzam o corte e a largura da cadeia (§2), em log2.
// Uso: node posto-do-corte.js "n:p:Q;..."
function rng(s) { s = s >>> 0 || 1; return () => ((s ^= s << 13, s >>>= 0, s ^= s >>> 17, s ^= s << 5, s >>>= 0) / 4294967296); }
function aleat(n, p, r) { const G = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { G[i] |= 1 << j; G[j] |= 1 << i; } return G; }
function cliques(G, vs) { const r = []; (function rec(i, m, cand) { r.push(m); for (let k = i; k < vs.length; k++) { const v = vs[k]; if (cand >> v & 1) rec(k + 1, m | (1 << v), cand & G[v]); } })(0, 0, vs.reduce((m, v) => m | (1 << v), 0)); return r; }
function posto(M, P) { const A = M.map(l => l.slice()), R = A.length, C = R ? A[0].length : 0; let r = 0;
  for (let c = 0; c < C && r < R; c++) { let piv = -1; for (let i = r; i < R; i++) if (A[i][c] % P) { piv = i; break; } if (piv < 0) continue;
    [A[r], A[piv]] = [A[piv], A[r]]; let inv = 1, b = A[r][c] % P, e = P - 2; while (e) { if (e & 1) inv = inv * b % P; b = b * b % P; e >>= 1; }
    for (let j = c; j < C; j++) A[r][j] = A[r][j] * inv % P;
    for (let i = 0; i < R; i++) if (i !== r && A[i][c]) { const f = A[i][c]; for (let j = c; j < C; j++) A[i][j] = ((A[i][j] - f * A[r][j]) % P + P) % P; }
    r++; }
  return r; }
function largura(G, n) { const viz = new Map(); for (let v = 0; v < n; v++) { const s = new Set(); for (let u = 0; u < n; u++) if (u !== v && !(G[v] >> u & 1)) s.add(u); viz.set(v, s); }
  let L = 0; while (viz.size) { let v = -1, d = Infinity; for (const [w, s] of viz) if (s.size < d) { d = s.size; v = w; } L = Math.max(L, d); const N = viz.get(v); for (const a of N) { const sa = viz.get(a); sa.delete(v); for (const b of N) if (a !== b) sa.add(b); } viz.delete(v); } return L; }
const l2 = x => Math.log2(Math.max(x, 1)).toFixed(1);
console.log('n | p | grafo | log2: cliques de A | linhas distintas | POSTO | ausentes cruzando | largura (cadeia §2)');
for (const s0 of process.argv[2].split(';').filter(Boolean)) { const [n, p, Q] = s0.split(':').map(Number), r = rng(n * 131 + Math.round(p * 100));
  for (let q = 0; q < Q; q++) { const G = aleat(n, p, r), h = n >> 1, A = [...Array(h).keys()], Bv = [...Array(n - h).keys()].map(i => i + h);
    const X = cliques(G, A), Y = cliques(G, Bv);
    const ok = (x, y) => { for (let v = 0; v < n; v++) if (x >> v & 1 && (y & ~G[v])) return false; return true; };
    const linhas = new Map(); for (const x of X) { const k = Y.map(y => ok(x, y) ? 1 : 0).join(''); if (!linhas.has(k)) linhas.set(k, k.split('').map(Number)); }
    const M = [...linhas.values()], pr = Math.max(posto(M, 65521), posto(M, 65519));
    let cruz = 0; for (const a of A) for (const b of Bv) if (!(G[a] >> b & 1)) cruz++;
    console.log(`${n} | ${p} | ${q + 1} | ${l2(X.length)} | ${l2(M.length)} | ${l2(pr)} (${pr}) | ${l2(2 ** cruz)} (${cruz}) | ${largura(G, n)}`); } }
