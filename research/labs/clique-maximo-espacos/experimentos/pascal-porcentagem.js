// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28

// Linha de Pascal nas arestas de um grafo.
// Uso: node pascal-porcentagem.js [n=7] [p=0.5] [seed=1] [testes=2000]
//
// Ideia:
//  - No grafo completo K_n, cada aresta e=(u,w) esta em C(n-2, j) cliques
//    com j vertices extras. Isso e a linha n-2 de Pascal (n=7 -> 1 5 10 10 5 1).
//  - Essa linha e a "informacao" da aresta (soma = 2^(n-2) = 32 para n=7).
//  - As nao-arestas tiram uma porcentagem dessa linha.
//  - Somando as linhas de todas as arestas, sai o numero de cliques do grafo.
//
// Regras (cada uma corrige um erro da anterior):
//  R1 original: cada nao-aresta vizinha (u,v) tira j/(n-2) no nivel j, sempre
//     com a mesma porcentagem.
//  R2 corrige 2 erros da R1:
//     a) se (u,v) e (w,v) faltam, v e o MESMO vertice -> tira so uma vez;
//     b) a porcentagem vem da linha ATUAL: linha m vira linha m-1 de Pascal
//        (C(m,j) * (1 - j/m) = C(m-1,j)). Tirar j/(n-2) sempre era pouco.
//  R3 = R2 + nao-arestas "distantes" (x,y), com x e y vizinhos de u e w:
//     tiram j(j-1)/(m(m-1)) no nivel j (cliques que usavam x E y).
//     Erro que sobra: duas nao-arestas distantes podem tirar o mesmo clique.
//  R4 = R2 + nao-arestas distantes com inclusao-exclusao (desconta o que foi
//     tirado duas vezes, devolve o que foi descontado demais...). So usa
//     numeros de Pascal C(m - k, j - k). Da o valor exato.

const n = +(process.argv[2] ?? 7);
const p = +(process.argv[3] ?? 0.5);
const seed = +(process.argv[4] ?? 1);
const trials = +(process.argv[5] ?? 2000);
const RULES = ['R1', 'R2', 'R3', 'R4'];

function rng(a) { // mulberry32
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const C = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return r; };
const pascal = m => Array.from({ length: m + 1 }, (_, j) => C(m, j));
const sum = r => r.reduce((s, x) => s + x, 0);

function randomGraph(rand) {
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
  return A;
}
const isClique = (A, vs) => vs.every((a, i) => vs.slice(i + 1).every(b => A[a][b]));

// Contagem exata de cliques por tamanho (testa todos os 2^n subconjuntos)
function exactBySize(A) {
  const c = Array(n + 1).fill(0);
  for (let m = 0; m < 1 << n; m++) {
    const vs = []; for (let i = 0; i < n; i++) if (m >> i & 1) vs.push(i);
    if (isClique(A, vs)) c[vs.length]++;
  }
  return c;
}

function edgeRows(A, u, w, nonEdges) {
  const M = n - 2;

  // R1: regra original
  const R1 = pascal(M);
  for (const [a, b] of nonEdges) {
    if ((a === u || b === u) === (a === w || b === w)) continue; // nao e vizinha
    for (let j = 0; j <= M; j++) R1[j] *= 1 - j / M;
  }

  // R2: cada vertice que falta sai uma vez, com a % da linha atual
  const R2 = pascal(M);
  let m = M;
  for (let v = 0; v < n; v++) {
    if (v === u || v === w || (A[u][v] && A[w][v])) continue; // v e vizinho comum
    for (let j = 0; j <= M; j++) R2[j] *= m ? 1 - j / m : 0;
    m--;
  }
  // m agora = numero de vizinhos comuns. R2 = linha m de Pascal.
  const common = []; for (let v = 0; v < n; v++) if (v !== u && v !== w && A[u][v] && A[w][v]) common.push(v);
  const inner = []; // nao-arestas distantes que importam (dentro dos vizinhos comuns)
  for (let i = 0; i < common.length; i++) for (let k = i + 1; k < common.length; k++)
    if (!A[common[i]][common[k]]) inner.push([common[i], common[k]]);

  // R3: cada nao-aresta distante tira j(j-1)/(m(m-1))
  const R3 = R2.slice();
  for (const _ of inner) for (let j = 0; j <= M; j++) R3[j] *= 1 - (j * (j - 1)) / (m * (m - 1));

  // R4: inclusao-exclusao sobre as nao-arestas distantes
  const R4 = Array(M + 1).fill(0);
  for (let s = 0; s < 1 << inner.length; s++) {
    const verts = new Set(); let bits = 0;
    inner.forEach(([x, y], i) => { if (s >> i & 1) { verts.add(x); verts.add(y); bits++; } });
    const k = verts.size, sign = bits % 2 ? -1 : 1;
    for (let j = 0; j <= M; j++) R4[j] += sign * C(m - k, j - k);
  }

  // Exato (para conferir): cliques dentro dos vizinhos comuns
  const E = Array(M + 1).fill(0);
  for (let s = 0; s < 1 << common.length; s++) {
    const vs = common.filter((_, i) => s >> i & 1);
    if (isClique(A, vs)) E[vs.length]++;
  }
  return { R1, R2, R3, R4, E };
}

function analyze(A) {
  const edges = [], nonEdges = [];
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) (A[i][k] ? edges : nonEdges).push([i, k]);
  const per = edges.map(([u, w]) => ({ u, w, ...edgeRows(A, u, w, nonEdges) }));
  // Junta as arestas -> cliques por tamanho. Um clique de tamanho k tem C(k,2) arestas.
  const total = {};
  for (const key of [...RULES, 'E']) {
    const c = Array(n + 1).fill(0); c[0] = 1; c[1] = n;
    for (let k = 2; k <= n; k++) c[k] = per.reduce((s, e) => s + e[key][k - 2], 0) / C(k, 2);
    total[key] = c;
  }
  return { edges, nonEdges, per, total };
}

// Clique maximo, lido das linhas de Pascal da R4:
//  1) tamanho w = maior k em que a linha total do grafo nao e zero;
//  2) arestas "quentes" = arestas cuja linha ainda tem valor no nivel j = w-2;
//  3) os cliques maximos sao os grupos de w vertices ligados SO por arestas quentes.
function maxCliques(r) {
  const c = r.total.R4.map(Math.round);
  let w = n; while (w > 0 && c[w] === 0) w--;
  if (w < 2) return { w, count: c[w], hot: [], cliques: [...Array(n).keys()].map(v => [v]) };
  const hot = r.per.filter(e => Math.round(e.R4[w - 2]) > 0);
  const H = Array.from({ length: n }, () => Array(n).fill(false));
  for (const e of hot) H[e.u][e.w] = H[e.w][e.u] = true;
  const verts = [...new Set(hot.flatMap(e => [e.u, e.w]))].sort((a, b) => a - b);
  const cliques = [];
  const pick = (start, cur) => {
    if (cur.length === w) { if (isClique(H, cur)) cliques.push(cur.slice()); return; }
    for (let i = start; i < verts.length; i++) { cur.push(verts[i]); pick(i + 1, cur); cur.pop(); }
  };
  pick(0, []);
  return { w, count: c[w], hot, cliques };
}
const topSize = c => { let k = n; while (k > 0 && c[k] === 0) k--; return k; };

const full = 2 ** (n - 2);
const pct = x => (100 * x).toFixed(1).padStart(6) + '%';
const row = (label, arr, d = 0) => console.log(label.padEnd(10) + arr.map(x => x.toFixed(d).padStart(7)).join(''));

// ---- Um grafo de exemplo ----
const A = randomGraph(rng(seed));
const r = analyze(A);
const exact = exactBySize(A);

console.log(`Grafo aleatorio: n=${n}, p=${p}, seed=${seed}`);
console.log(`Arestas (${r.edges.length}): ` + r.edges.map(([a, b]) => `${a}-${b}`).join(' '));
console.log(`Nao-arestas (${r.nonEdges.length}): ` + r.nonEdges.map(([a, b]) => `${a}-${b}`).join(' '));
console.log(`Linha de Pascal de cada aresta no K${n}: [${pascal(n - 2).join(' ')}] = ${full} cliques\n`);

console.log('Informacao que sobra em cada aresta:');
console.log('Aresta' + RULES.map(k => k.padStart(8)).join('') + '   exato');
for (const e of r.per)
  console.log(`${(e.u + '-' + e.w).padEnd(6)}` + RULES.map(k => pct(sum(e[k]) / full).padStart(8)).join('') + pct(sum(e.E) / full).padStart(8));

console.log('\nCliques por tamanho k:');
row('k', [...Array(n + 1).keys()]);
row(`K${n}`, pascal(n));
for (const k of RULES) row(k, r.total[k], 1);
row('exato', exact);
console.log('\nTotal de cliques:  ' + [`K${n}=${2 ** n}`, ...RULES.map(k => `${k}=${sum(r.total[k]).toFixed(1)}`), `exato=${sum(exact)}`].join('   '));

const mc = maxCliques(r);
console.log('\nClique maximo (lido da R4):');
console.log(`  tamanho = ${mc.w}  (maior k com valor > 0, a R4 diz que existem ${mc.count})`);
if (mc.w >= 2) console.log(`  arestas com valor no nivel j=${mc.w - 2}: ` + mc.hot.map(e => `${e.u}-${e.w}(${Math.round(e.R4[mc.w - 2])})`).join(' '));
console.log(`  cliques encontrados: ` + mc.cliques.map(q => `{${q.join(',')}}`).join(' '));
console.log(`  exato: tamanho ${topSize(exact)}, ${exact[topSize(exact)]} clique(s); todos sao cliques de verdade? ${mc.cliques.every(q => isClique(A, q)) ? 'sim' : 'NAO'}`);

// ---- Muitos grafos: quanto cada regra erra? ----
const rand = rng(seed + 999);
const stats = Object.fromEntries(RULES.map(k => [k, { rel: 0, bias: 0, max: 0 }]));
let mcWrong = 0;
for (let t = 0; t < trials; t++) {
  const G = randomGraph(rand), a = analyze(G), ex = exactBySize(G), e = sum(ex);
  const m = maxCliques(a), top = topSize(ex);
  if (m.w !== top || m.cliques.length !== ex[top] || !m.cliques.every(q => isClique(G, q))) mcWrong++;
  for (const k of RULES) {
    const d = sum(a.total[k]) - e, rel = Math.abs(d) / e;
    stats[k].rel += rel; stats[k].bias += d; stats[k].max = Math.max(stats[k].max, rel);
  }
}
console.log(`\nEm ${trials} grafos aleatorios (n=${n}, p=${p}):`);
console.log('regra   erro medio   erro maximo   desvio medio (cliques)');
for (const k of RULES) {
  const s = stats[k];
  console.log(`${k.padEnd(6)} ${pct(s.rel / trials).padStart(11)} ${pct(s.max).padStart(13)} ${(s.bias / trials).toFixed(2).padStart(14)}`);
}
console.log(`clique maximo errado (tamanho, quantidade ou vertices): ${mcWrong} de ${trials} grafos`);
