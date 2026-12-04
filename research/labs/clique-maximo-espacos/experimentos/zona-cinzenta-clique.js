// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zona-cinzenta-clique
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Pedido do Guilherme (2026-12-03): (1) a zona cinzenta pode ser achada em tempo polinomial? (2) da para achar o
// clique maximo pela zona cinzenta? INSTRUMENTO (AGENTS.md 2.13): nao move nenhum numero de fronteira.md 1.
// Parte 1 (custo): conta os grupos da zona cinzenta por n em K_n - emparelhamento e G(n,1/2) -> tamanho da lista.
// Parte 2 (algoritmo): a regra da secao 9 de zona-intermediaria (o que sai de G ao tirar uv sao os cliques de
//   C = N(u) ∩ N(v), mais uv) da a recursao  w(G) = max( w(G - uv), 2 + w(G[C]) )  [identidade de aresta, Hoede-Li 1994].
//   Escolha da aresta: a de menor |C| (ideia de 2026-11-08: deixar C pequeno). Sem poda, e com a poda |R| + |P| <= melhor.
//   Comparada com Bron-Kerbosch com pivo (Tomita), sem poda, mesma contagem de nos.
// Uso: node zona-cinzenta-clique.js todos 7 | familia 20 | amostra 18 200 | reducao 5
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), N = +nArg, Q = +(qArg || 100);
const pc = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
// recursao pela zona cinzenta. adj: mascaras; V: vertices vivos. st.nos conta chamadas.
function zona(adj, V, st, base, melhor) {
  st.nos++;
  if (!V) return 0;
  // V e clique? entao a zona G do grafo inteiro tem o grupo V
  let ehClique = true; for (const v of bits(V)) if ((adj[v] & V) !== (V & ~(1 << v))) { ehClique = false; break; }
  if (ehClique) { melhor.b = Math.max(melhor.b, base + pc(V)); return pc(V); }
  if (st.poda && base + pc(V) <= melhor.b) return 0;
  let bu = -1, bv = -1, bc = Infinity;
  for (const u of bits(V)) for (const v of bits(adj[u] & V)) if (v > u) { const c = pc(adj[u] & adj[v] & V); if (c < bc) { bc = c; bu = u; bv = v; } }
  if (bu < 0) { melhor.b = Math.max(melhor.b, base + 1); return 1; } // sem aresta: so vertices soltos
  const C = adj[bu] & adj[bv] & V;
  const r2 = 2 + zona(adj, C, st, base + 2, melhor); if (base + r2 > melhor.b) melhor.b = base + r2;
  const adj2 = adj.slice(); adj2[bu] &= ~(1 << bv); adj2[bv] &= ~(1 << bu);
  const r1 = zona(adj2, V, st, base, melhor);
  return Math.max(r1, r2);
}
function bk(adj, R, P, X, st) { st.nos++; if (!P && !X) { st.b = Math.max(st.b, pc(R)); return; } if (!P) return;
  let piv = -1, m = -1; for (const u of bits(P | X)) { const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
  for (const v of bits(P & ~adj[piv])) { bk(adj, R | 1 << v, P & adj[v], X & adj[v], st); P &= ~(1 << v); X |= 1 << v; } }
function medir(adj, n) {
  const T = (1 << n) - 1;
  const s1 = { nos: 0, poda: false }, w1 = zona(adj, T, s1, 0, { b: 0 });
  const s2 = { nos: 0, poda: true }, m2 = { b: 0 }; zona(adj, T, s2, 0, m2); const w2 = m2.b;
  const s3 = { nos: 0, b: 0 }; bk(adj, 0, T, 0, s3);
  if (w1 !== s3.b || w2 !== s3.b) throw new Error(`discordam: zona=${w1} zona+poda=${w2} bk=${s3.b}`);
  return { w: s3.b, zona: s1.nos, zonaPoda: s2.nos, bk: s3.nos };
}
// grupos da zona cinzenta (k >= 3, 0 < a < C(k,2)), por contagem direta: so para mostrar o tamanho da lista
function cinzentos(adj, n) { const NG = 1 << n, a = new Uint16Array(NG); let g = 0;
  for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); a[S] = a[R] + pc(R & ~adj[v]); const k = pc(S); if (k >= 3 && a[S] > 0 && a[S] < k * (k - 1) / 2) g++; }
  return g; }
const kmenosemp = n => { const a = new Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && (i >> 1) !== (j >> 1)) a[i] |= 1 << j; return a; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const aleat = (n, p, r) => { const a = new Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { a[i] |= 1 << j; a[j] |= 1 << i; } return a; };
// Parte 3 (reducao): G' = G ligado a K_t (todo vertice novo ve todos), t = n - k + 1. Prova: grupos de G' sem aresta tem
// no maximo max(alfa(G), 1) <= n < k + t vertices, entao na camada k + t nao ha grupo todo ausente; logo
// cinzentos_{k+t}(G') = C(n+t, k+t) - cliques_{k+t}(G'), e cliques_{k+t}(G') > 0 sse G tem clique de tamanho k.
// Confere: [cinzentos_{k+t}(G') == C(n+t,k+t)]  <=>  [G nao tem k-clique], em todo G de n vertices e todo k.
function camada(adj, n, K) { const NG = 1 << n, a = new Uint16Array(NG); let g = 0;
  for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); a[S] = a[R] + pc(R & ~adj[v]); if (pc(S) === K && a[S] > 0 && a[S] < K * (K - 1) / 2) g++; }
  return g; }
const binom = (a, b) => { let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return Math.round(r); };
if (modo === 'reducao') {
  const n = N, P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
  let testes = 0, falhas = 0;
  for (let g = 0; g < 2 ** P.length; g++) { const adj = new Array(n).fill(0); P.forEach(([u, v], i) => { if (g >> i & 1) { adj[u] |= 1 << v; adj[v] |= 1 << u; } });
    const w = medir(adj, n).w;
    for (let k = 2; k <= n; k++) { const t = n - k + 1, m = n + t, adj2 = new Array(m).fill(0);
      for (let v = 0; v < n; v++) adj2[v] = adj[v] | (((1 << m) - 1) & ~((1 << n) - 1));
      for (let v = n; v < m; v++) adj2[v] = ((1 << m) - 1) & ~(1 << v);
      const cheio = camada(adj2, m, k + t) === binom(m, k + t); testes++; if (cheio !== (w < k)) falhas++; } }
  console.log(`REDUCAO n=${n} grafos=${2 ** P.length} testes(G,k)=${testes} falhas=${falhas}`);
} else if (modo === 'todos') {
  const n = N, P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
  const mx = { zona: 0, zonaPoda: 0, bk: 0 }, soma = { zona: 0, zonaPoda: 0, bk: 0 };
  for (let g = 0; g < 2 ** P.length; g++) { const adj = new Array(n).fill(0); P.forEach(([u, v], i) => { if (g >> i & 1) { adj[u] |= 1 << v; adj[v] |= 1 << u; } });
    const r = medir(adj, n); for (const k in mx) { mx[k] = Math.max(mx[k], r[k]); soma[k] += r[k]; } }
  const G = 2 ** P.length; console.log(`TODOS n=${n} grafos=${G} nos MAXIMO (medio): ` + Object.keys(mx).map(k => `${k}=${mx[k]} (${(soma[k] / G).toFixed(1)})`).join(' | '));
} else if (modo === 'familia') {
  console.log('FAMILIA K_n - emparelhamento perfeito:  n  omega  cinzentos(k>=3)  nos: zona | zona+poda | bk');
  for (let n = 4; n <= N; n += 2) { const adj = kmenosemp(n), r = medir(adj, n), g = n <= 22 ? cinzentos(adj, n) : '-';
    console.log(`  ${String(n).padStart(3)} ${String(r.w).padStart(5)} ${String(g).padStart(16)}  ${r.zona} | ${r.zonaPoda} | ${r.bk}`); }
} else {
  const n = N, r = rng(4242 + n), mx = { zona: 0, zonaPoda: 0, bk: 0 }, soma = { zona: 0, zonaPoda: 0, bk: 0 };
  let gmax = 0; for (let i = 0; i < Q; i++) { const adj = aleat(n, 0.5, r), x = medir(adj, n); for (const k in mx) { mx[k] = Math.max(mx[k], x[k]); soma[k] += x[k]; }
    if (n <= 20) gmax = Math.max(gmax, cinzentos(adj, n)); }
  console.log(`AMOSTRA G(${n},1/2) grafos=${Q} cinzentos max=${gmax} de ${2 ** n} grupos | nos MAXIMO (medio): ` + Object.keys(mx).map(k => `${k}=${mx[k]} (${(soma[k] / Q).toFixed(1)})`).join(' | '));
}
