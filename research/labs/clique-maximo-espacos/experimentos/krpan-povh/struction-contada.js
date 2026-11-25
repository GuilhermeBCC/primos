// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.struction-contada
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Pedido do Guilherme em chat (2026-11-24): "Sim, contar". Reescrita própria, em JS, da fase inicial de structions do
// tc_struc de Krpan-Povh (arXiv:2607.11726; lida em src/reductions.cpp e src/upper_bound_improvement.cpp do commit
// 79d3fe7, que não está neste repositório), contando consultas de aresta na régua da §74: toda leitura de um par
// (presente ou ausente) do grafo atual conta 1, inclusive nos grafos reduzidos, como o E.has do descascar.
// Struction com pivô p: A = N(p) fica; B = os não vizinhos de p (sem p); cada aresta {x,y} de G[B] vira um vértice
// novo c_xy. Arestas: A-A como em G; c_xy ~ c_xz se y ~ z; a ~ c_xy se a ~ x e a ~ y. O ω cai exatamente 1.
// Mesma ordem do código deles: pivôs por id crescente; conta A-A, depois os pares de B, depois C-C, depois A-C, e para
// quando passa do limite; o limite é o m inicial e depois a menor contagem achada; empate vai para menos vértices; o
// grafo do melhor pivô é construído de novo, relendo tudo; repete enquanto 0 < m <= m inicial. Diferença declarada: os
// grupos C-C vão em ordem crescente do primeiro ponto (lá é a ordem de um unordered_map); isso muda só onde a contagem
// para, não qual pivô ganha.
// Custo de achar A e B: n − 1 leituras (a linha de p). Achar as arestas de G[B]: |B|(|B| − 1)/2 leituras.
// Certifica ω sozinha quando termina com m = 0 e n > 0: então ω = estruções + 1.
// Uso: node struction-contada.js <pasta_json> [arquivo.json ...]
// Saída por grafo: "ST | n m inicial | estruções | n m final | ω certificado ou '-' | consultas | ms | nome"
const fs = require("fs"), path = require("path");
let Q = 0;
// grafo denso: n, matriz Uint8Array n×n
const novo = n => ({ n, M: new Uint8Array(n * n), m: 0 });
const tem = (g, u, v) => (Q++, g.M[u * g.n + v]);
const liga = (g, u, v) => { if (!g.M[u * g.n + v]) { g.M[u * g.n + v] = g.M[v * g.n + u] = 1; g.m++; } };

function partes(g, p) { const A = [], B = []; for (let v = 0; v < g.n; v++) if (v !== p) (tem(g, p, v) ? A : B).push(v); return { A, B }; }
function paresB(g, B) { const C = []; for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) if (tem(g, B[i], B[j])) C.push([B[i], B[j]]); return C; }
function grupos(C) { const G = new Map(); C.forEach(([x, y], k) => { if (!G.has(x)) G.set(x, []); G.get(x).push([y, k]); }); return [...G.keys()].sort((a, b) => a - b).map(x => G.get(x)); }

// conta as arestas do grafo reduzido para o pivô p; para assim que passar de lim (lim < 0: sem limite)
function contar(g, p, lim) { const { A, B } = partes(g, p); let e = 0; const passa = () => (++e, lim >= 0 && e > lim);
  for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) if (tem(g, A[i], A[j]) && passa()) return null;
  const C = paresB(g, B);
  for (const it of grupos(C)) for (let i = 0; i < it.length; i++) for (let j = i + 1; j < it.length; j++) if (tem(g, it[i][0], it[j][0]) && passa()) return null;
  for (const [x, y] of C) for (const a of A) if (tem(g, a, x) && tem(g, a, y) && passa()) return null;
  return { e, v: A.length + C.length }; }
// constrói o grafo reduzido (relê tudo, como build_struction)
function construir(g, p) { const { A, B } = partes(g, p), C = paresB(g, B), nA = A.length, h = novo(nA + C.length);
  for (let i = 0; i < nA; i++) for (let j = i + 1; j < nA; j++) if (tem(g, A[i], A[j])) liga(h, i, j);
  const G = new Map(); C.forEach(([x, y], k) => { if (!G.has(x)) G.set(x, []); G.get(x).push([y, nA + k]); });
  for (const x of [...G.keys()].sort((a, b) => a - b)) { const it = G.get(x); for (let i = 0; i < it.length; i++) for (let j = i + 1; j < it.length; j++) if (tem(g, it[i][0], it[j][0])) liga(h, it[i][1], it[j][1]); }
  C.forEach(([x, y], k) => { for (let i = 0; i < nA; i++) if (tem(g, A[i], x) && tem(g, A[i], y)) liga(h, i, nA + k); });
  return h; }
function aplicar(g, maxE) { let melhor = null;
  for (let p = 0; p < g.n; p++) { const lim = melhor ? melhor.e : maxE, c = contar(g, p, lim); if (!c) continue;
    if (!melhor || c.e < melhor.e || (c.e === melhor.e && c.v < melhor.v)) melhor = { p, e: c.e, v: c.v }; }
  if (!melhor || melhor.e > maxE) return null; return construir(g, melhor.p); }

const [PJ, ...so] = process.argv.slice(2);
if (!PJ) { console.error("uso: node struction-contada.js <pasta_json> [arquivo.json ...]"); process.exit(2); }
const arqs = so.length ? so : fs.readdirSync(PJ).filter(x => x.endsWith(".json")).sort();
for (const f of arqs) { const { nome, linhas } = JSON.parse(fs.readFileSync(path.join(PJ, f), "utf8")), n = linhas.length;
  let g = novo(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (linhas[i][j] === "1") liga(g, i, j);
  // o limite m0 pede saber m do grafo inteiro: n(n-1)/2 leituras, cobradas aqui (achado do revisor, 2026-11-24)
  const n0 = n, m0 = g.m, t0 = Date.now(); Q = n * (n - 1) / 2; let k = 0;
  while (g.m > 0 && g.m <= m0) { const h = aplicar(g, m0); if (!h) break; g = h; k++; }
  const w = g.m === 0 && g.n > 0 ? String(k + 1) : "-";
  console.log(`ST | ${n0} ${m0} | ${k} | ${g.n} ${g.m} | ${w} | ${Q} | ${Date.now() - t0} | ${nome}`); }
