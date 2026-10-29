// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.convergencia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Hipótese do Guilherme: vértices, arestas e cliques são a mesma informação vista de lados diferentes,
// então tudo deveria convergir para o mesmo número.
//
// Número canônico N: um bit por PAR de vértices (bit ligado = aresta).
// Parte 1: calcula N por 5 caminhos diferentes e confere se dão o mesmo N.
//   a) direto da matriz de adjacência
//   b) dos rótulos de vértice L_x (produto dos primos de N[x]) -> y~x se p_y divide L_x
//   c) da lista de números de aresta p_u*p_v -> fatora cada um
//   d) da lista de TODOS os cliques (id = produto de primos) -> os de 2 primos são as arestas
//   e) só dos cliques MAXIMAIS -> todo par dentro de um clique maximal é aresta
// Parte 2: em TODOS os grafos rotulados de n vértices, conta quantos valores distintos cada visão dá.
//   Se uma visão dá menos valores que N, ela é uma "sombra" de N: perdeu informação.
const P = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
function pairsOf(n) { const o = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) o.push([i, j]); return o; }
const N_from_pairs = (n, isEdge) => pairsOf(n).reduce((acc, [i, j], k) => isEdge(i, j) ? acc | (1n << BigInt(k)) : acc, 0n);
const factor = (x, n) => [...Array(n).keys()].filter(i => x % P[i] === 0n);

function caminhos(n, A) {
  const L = [...Array(n).keys()].map(x => [...Array(n).keys()].filter(y => y === x || A[x][y]).reduce((a, y) => a * P[y], 1n));
  const arestas = pairsOf(n).filter(([i, j]) => A[i][j]).map(([i, j]) => P[i] * P[j]);
  const cliques = []; (function rec(cands, cur) { cands.forEach((v, k) => { const c = [...cur, v]; cliques.push(c); rec(cands.slice(k + 1).filter(w => A[v][w]), c); }); })([...Array(n).keys()], []);
  const ids = cliques.map(c => c.reduce((a, x) => a * P[x], 1n));
  const maximais = cliques.filter(c => ![...Array(n).keys()].some(w => !c.includes(w) && c.every(x => A[x][w])));
  const setE = new Set(arestas.map(String)), setId = new Set(ids.map(String));
  return {
    a: N_from_pairs(n, (i, j) => A[i][j]),
    b: N_from_pairs(n, (i, j) => L[i] % P[j] === 0n),
    c: N_from_pairs(n, (i, j) => setE.has(String(P[i] * P[j]))),
    d: N_from_pairs(n, (i, j) => setId.has(String(P[i] * P[j]))),
    e: N_from_pairs(n, (i, j) => maximais.some(c => c.includes(i) && c.includes(j))),
    L, arestas,
  };
}

function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(1); let testes = 0, divergencias = 0;
for (let g = 0; g < 300; g++) {
  const n = 3 + Math.floor(r() * 8), A = Array.from({ length: n }, () => Array(n).fill(false));
  for (const [i, j] of pairsOf(n)) if (r() < 0.2 + 0.7 * r()) A[i][j] = A[j][i] = true;
  const c = caminhos(n, A); testes++;
  if (!(c.a === c.b && c.b === c.c && c.c === c.d && c.d === c.e)) divergencias++;
}
console.log(`PARTE 1: grafos=${testes} caminhos_que_divergiram=${divergencias}`);

for (const n of [4, 5, 6]) {
  const ps = pairsOf(n), vis = { N: new Set(), mmc_arestas: new Set(), produto_arestas: new Set(), produto_L: new Set(), lista_L: new Set(), lista_arestas: new Set() };
  for (let m = 0; m < 1 << ps.length; m++) {
    const A = Array.from({ length: n }, () => Array(n).fill(false));
    ps.forEach(([i, j], k) => { if (m >> k & 1) A[i][j] = A[j][i] = true; });
    const c = caminhos(n, A);
    vis.N.add(String(c.a));
    vis.mmc_arestas.add(String(c.arestas.reduce(lcm, 1n)));
    vis.produto_arestas.add(String(c.arestas.reduce((a, b) => a * b, 1n)));
    vis.produto_L.add(String(c.L.reduce((a, b) => a * b, 1n)));
    vis.lista_L.add(c.L.join(","));
    vis.lista_arestas.add(c.arestas.map(String).sort().join(","));
  }
  console.log(`PARTE 2 n=${n}: grafos=${1 << ps.length} | valores distintos -> ` + Object.entries(vis).map(([k, s]) => `${k}=${s.size}`).join(" "));
}
