// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i9-pares
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Explorar o limite (pedido do Guilherme, 2026-11-09): o I8 olha a partir de cada vértice e falha em n=12. Subir um
// degrau: I9 olha a partir de cada PAR de vértices, separando pares ligados e não ligados (toda aresta conta):
//   I9 = multiconjunto, por par {u,v}, de (u~v?, soma_{S ⊇ {u,v}} x^|S| y^e(S)).
// É a generalização bivariada do "número da aresta" do lab. Testa nos pares candidatos (A, B) que empataram em I8.
// Entrada: saída de i8-amostra.c (linhas "CANDIDATO A n u-v ..." / "CANDIDATO B n u-v ...").
// Uso: node i9-pares.js <arquivo>
'use strict';
const fs = require('fs');
const le = l => { const p = l.trim().split(/\s+/), n = +p[2], adj = new Array(n).fill(0);
  for (const t of p.slice(3)) { const [u, v] = t.split('-').map(Number); adj[u] |= 1 << v; adj[v] |= 1 << u; } return { n, adj }; };
function tabelas(G) { const { n, adj } = G, N = 1 << n, W = n * (n - 1) / 2 + 1, e = new Uint16Array(N), sz = new Uint8Array(N);
  const T1 = Array.from({ length: n }, () => new Int32Array((n + 1) * W));
  const idx = (u, v) => v * (v - 1) / 2 + u, T2 = Array.from({ length: n * (n - 1) / 2 }, () => new Int32Array((n + 1) * W));
  const vs = new Int8Array(32);
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); let x = adj[i] & R, c = 0; while (x) { x &= x - 1; c++; }
    e[S] = e[R] + c; sz[S] = sz[R] + 1; const off = sz[S] * W + e[S];
    let k = 0; for (let U = S; U; U &= U - 1) vs[k++] = 31 - Math.clz32(U & -U);
    for (let a = 0; a < k; a++) { T1[vs[a]][off]++; for (let b = a + 1; b < k; b++) T2[idx(vs[a], vs[b])][off]++; } }
  const I8 = T1.map(t => t.join(',')).sort().join('|');
  const I9 = []; for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) I9.push((adj[u] >> v & 1) + ':' + T2[idx(u, v)].join(','));
  return { I8, I9: I9.sort().join('|') }; }
const L = fs.readFileSync(process.argv[2], 'utf8').split('\n').filter(l => l.startsWith('CANDIDATO'));
let total = 0, i8ig = 0, i9sep = 0;
for (let i = 0; i + 1 < L.length; i += 2) { const A = le(L[i]), B = le(L[i + 1]); const ta = tabelas(A), tb = tabelas(B); total++;
  const a8 = ta.I8 === tb.I8, s9 = ta.I9 !== tb.I9; if (a8) i8ig++; if (s9) i9sep++;
  console.log(`par ${total} (n=${A.n}): I8 igual=${a8}  I9 separa=${s9}`); }
console.log(`total=${total}  I8 exato igual=${i8ig}  I9 separa=${i9sep}`);
