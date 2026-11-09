// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i7-unicicos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "voltar ao I7": existe família infinita de pares conexo × desconexo com o mesmo
// I7 = Σ_S x^|S| y^e(S)? consolidado §6e, §6i; OP-972). Os dois pares conhecidos (n=9, n=10; i7-conexo.c) são
// unicíclico conexo × união de dois unicíclicos. Aqui: gera TODOS os unicíclicos conexos até NMAX (ciclo C_k com
// árvores enraizadas penduradas, sem repetir colar por rotação/reflexão), calcula o I7 de cada um, forma as
// uniões de dois (I7 da união = produto) e procura unicíclico conexo com I7 igual ao de uma união.
// Controles: contagem de unicíclicos por n contra OEIS A001429 (1,2,5,13,33,89,240,657,1806,5026,13999 para
// n=3..13); n=9 e n=10 têm de reencontrar 1 par cada (i7-conexo.c achou exatamente 1 par em cada, exaustivo).
// Uso: node i7-unicicos.js <NMAX>
'use strict';
const NMAX = +process.argv[2];
// árvores enraizadas: id global, size, children (ids, não crescente)
const T = [{ size: 1, ch: [] }], porTam = [[], [0]];
for (let s = 2; s <= NMAX - 2; s++) { porTam[s] = [];
  const gen = (rem, maxId, acc) => { if (rem === 0) { T.push({ size: s, ch: acc.slice() }); porTam[s].push(T.length - 1); return; }
    for (let id = maxId; id >= 0; id--) if (T[id].size <= rem) { acc.push(id); gen(rem - T[id].size, id, acc); acc.pop(); } };
  gen(s - 1, T.length - 1, []); }
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function canon(seq) { const k = seq.length; let best = null;
  for (const s of [seq, seq.slice().reverse()]) for (let r = 0; r < k; r++) { const t = s.slice(r).concat(s.slice(0, r)); if (!best || cmp(t, best) < 0) best = t; } return best; }
const cmp = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
function montar(seq) { const n = seq.reduce((s, id) => s + T[id].size, 0), adj = Array(n).fill(0); let nxt = seq.length;
  const liga = (u, v) => { adj[u] |= 1 << v; adj[v] |= 1 << u; };
  const pend = (raiz, id) => { for (const c of T[id].ch) { const v = nxt++; liga(raiz, v); pend(v, c); } };
  seq.forEach((id, i) => { liga(i, (i + 1) % seq.length); pend(i, id); }); return { n, adj }; }
function i7(n, adj) { const N = 1 << n, e = new Uint8Array(N), W = n + 1, t = new Uint32Array((n + 1) * W); t[0] = 1;
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); e[S] = e[R] + pc(adj[i] & R); t[pc(S) * W + e[S]]++; } return { n, W, t }; }
const chave = X => X.n + ':' + Array.from(X.t).join(',');
function prod(A, B) { const n = A.n + B.n, W = n + 1, t = new Uint32Array((n + 1) * W);
  for (let k1 = 0; k1 <= A.n; k1++) for (let e1 = 0; e1 < A.W; e1++) { const c1 = A.t[k1 * A.W + e1]; if (!c1) continue;
    for (let k2 = 0; k2 <= B.n; k2++) for (let e2 = 0; e2 < B.W; e2++) { const c2 = B.t[k2 * B.W + e2]; if (c2) t[(k1 + k2) * W + e1 + e2] += c1 * c2; } } return { n, W, t }; }
const desc = seq => `C${seq.length}[${seq.map(id => T[id].size - 1).join(',')}]`; // tamanho das árvores penduradas em cada vértice do ciclo
const U = []; // U[n] = [{seq, I}]
for (let n = 3; n <= NMAX; n++) { U[n] = [];
  for (let k = 3; k <= n; k++) { const seq = Array(k);
    const rec = (i, rem) => { if (i === k) { if (rem === 0 && cmp(canon(seq), seq) === 0) { const g = montar(seq); U[n].push({ seq: seq.slice(), I: i7(g.n, g.adj) }); } return; }
      const resto = k - i - 1; for (let s = 1; s <= rem - resto; s++) for (const id of porTam[s]) { seq[i] = id; rec(i + 1, rem - s); } };
    rec(0, n); }
  const unioes = new Map();
  for (let a = 3; a <= n - 3 && a <= n - a; a++) for (let i = 0; i < U[a].length; i++) for (let j = a === n - a ? i : 0; j < U[n - a].length; j++) {
    const k = chave(prod(U[a][i].I, U[n - a][j].I)); if (!unioes.has(k)) unioes.set(k, []); unioes.get(k).push(desc(U[a][i].seq) + ' ∪ ' + desc(U[n - a][j].seq)); }
  const pares = []; for (const g of U[n]) { const k = chave(g.I); if (unioes.has(k)) pares.push(desc(g.seq) + '  ~  ' + unioes.get(k).join(' | ')); }
  console.log(`n=${n}: unicíclicos conexos ${U[n].length}; I7 de uniões de dois unicíclicos ${unioes.size}; pares conexo × desconexo: ${pares.length}`);
  for (const p of pares.slice(0, 12)) console.log('   ' + p); }
