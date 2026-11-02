// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cores-herdadas-grande
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ordem do Guilherme (2026-11-02: "Sim, mede"): medir as cores herdadas (relatório §32) acima de 31 vértices, para ver
// se a explosão de nós come o ganho por nó. Mesmos métodos de cores-herdadas.js (MCQ e herda), agora com conjuntos em
// vetor de palavras de 32 bits. O passo elementar é o mesmo da §31: operação sobre o conjunto X custa |X| (os
// elementos, não as palavras), tirar o menor elemento custa 1, pôr ou tirar um vértice custa 1.
// Partes: (0) conferência contra força bruta em 7 vértices; (1) G(n, p) para n = 40..100; (2) Moon–Moser (complemento
// de triângulos disjuntos, 3^(n/3) cliques máximos); (3) busca adversarial curta em n = 24, 32, 40.
// Uso: node cores-herdadas-grande.js [teto_de_nos]   (padrão 3000000; acima disso a célula sai como "estourou")
const TETO = Number(process.argv[2] || 3e6);
const pop32 = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
let W = 1, custo = 0, nos = 0;
const novo = () => new Uint32Array(W);
const vazio = X => { for (let i = 0; i < W; i++) if (X[i]) return false; return true; };
const tamanho = X => { let s = 0; for (let i = 0; i < W; i++) s += pop32(X[i]); return s; };
const E = (X, Y) => { const Z = novo(); for (let i = 0; i < W; i++) { custo += pop32(X[i]); Z[i] = X[i] & Y[i]; } return Z; };
const M = (X, Y) => { const Z = novo(); for (let i = 0; i < W; i++) { custo += pop32(X[i]); Z[i] = X[i] & ~Y[i]; } return Z; };
const menor = X => { custo++; for (let i = 0; i < W; i++) if (X[i]) return i * 32 + 31 - Math.clz32(X[i] & -X[i]); return -1; };
const poe = (X, v) => { X[v >>> 5] |= 1 << (v & 31); };
const tira = (X, v) => { X[v >>> 5] &= ~(1 << (v & 31)); };
function grafo(n, aresta) { // aresta(i, j) -> bool
  W = (n + 31) >>> 5;
  const adj = [], adjF = [];
  for (let i = 0; i < n; i++) { adj.push(novo()); adjF.push(novo()); }
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (aresta(i, j)) { poe(adj[i], j); poe(adj[j], i); }
  for (let i = 0; i < n; i++) { adjF[i].set(adj[i]); poe(adjF[i], i); }
  return { n, adj, adjF };
}
function classes(P, G) {
  const K = []; const U = P.slice();
  while (!vazio(U)) { let Q = U.slice(); const k = novo(); while (!vazio(Q)) { const v = menor(Q); poe(k, v); Q = M(Q, G.adjF[v]); tira(U, v); custo++; } K.push(k); }
  return K;
}
function busca(G, modo) {
  let best = 0; custo = 0; nos = 0;
  const uniao = K => { const P = novo(); for (const k of K) for (let i = 0; i < W; i++) P[i] |= k[i]; return P; };
  const expande = (tam, K) => {
    if (++nos > TETO) throw "estourou";
    if (!K.length) { if (tam > best) best = tam; return; }
    if (modo === "MCQ") K = classes(uniao(K), G);
    else if (tam + K.length <= best) return;
    for (let c = K.length - 1; c >= 0; c--) {
      if (tam + c + 1 <= best) return;
      const R = K[c].slice();
      while (!vazio(R)) {
        const v = menor(R); tira(R, v); custo++;
        const filho = []; for (let j = 0; j < c; j++) { const k = E(K[j], G.adj[v]); if (!vazio(k)) filho.push(k); }
        expande(tam + 1, filho);
      }
    }
  };
  const todos = novo(); for (let v = 0; v < G.n; v++) poe(todos, v);
  try { expande(0, modo === "MCQ" ? [todos] : classes(todos, G)); } catch (e) { if (e !== "estourou") throw e; return { w: best, nos: null, passos: null }; }
  return { w: best, nos, passos: custo };
}
const NOMES = ["MCQ", "herda"];
let s = 777; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
const fmt = r => r.passos === null ? `estourou (>${TETO} nós)` : `${r.passos} passos / ${r.nos} nós`;
let falhou = false;

// (0) conferência
for (let t = 0; t < 2000; t++) {
  const n = 7, p = rnd(), m = []; for (let i = 0; i < n; i++) { m.push([]); for (let j = 0; j < n; j++) m[i].push(false); }
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) m[i][j] = m[j][i] = rnd() < p;
  let w0 = 0; for (let x = 1; x < 1 << n; x++) { let ok = true, k = 0; for (let a = 0; a < n; a++) if (x >> a & 1) { k++; for (let b = a + 1; b < n; b++) if (x >> b & 1 && !m[a][b]) ok = false; } if (ok && k > w0) w0 = k; }
  const G = grafo(n, (i, j) => m[i][j]); for (const nm of NOMES) if (busca(G, nm).w !== w0) falhou = true;
}
console.log(`(0) conferência: 2000 grafos aleatórios de 7 vértices contra força bruta: ${falhou ? "FALHOU" : "ok"}`);

// (1) G(n, p)
console.log("\n(1) G(n, p), 5 grafos por célula: média e máximo de passos; nós em média");
for (const n of [40, 60, 80, 100]) for (const p of [0.5, 0.7, 0.9]) {
  const res = NOMES.map(() => []);
  for (let t = 0; t < 5; t++) {
    const G = grafo(n, () => rnd() < p); let w0 = null;
    NOMES.forEach((nm, i) => { const r = busca(G, nm); res[i].push(r); if (r.passos !== null) { if (w0 === null) w0 = r.w; else if (r.w !== w0) falhou = true; } });
  }
  const linha = NOMES.map((nm, i) => {
    const ok = res[i].filter(r => r.passos !== null);
    if (ok.length < res[i].length) return `${nm} estourou em ${res[i].length - ok.length} de 5`;
    const med = Math.round(ok.reduce((a, r) => a + r.passos, 0) / 5), max = Math.max(...ok.map(r => r.passos)), nm_ = Math.round(ok.reduce((a, r) => a + r.nos, 0) / 5);
    return `${nm} média ${med} máx ${max} (${nm_} nós)`;
  });
  const a = res[0], b = res[1];
  const razao = a.every(r => r.passos !== null) && b.every(r => r.passos !== null) ? (b.reduce((x, r) => x + r.passos, 0) / a.reduce((x, r) => x + r.passos, 0)).toFixed(2) : "—";
  console.log(`G(${n}, ${p}): ${linha.join(" | ")} | herda/MCQ ${razao}`);
}

// (2) Moon–Moser
console.log("\n(2) Moon–Moser (complemento de n/3 triângulos)");
for (const n of [30, 45, 60, 75]) {
  const G = grafo(n, (i, j) => Math.floor(i / 3) !== Math.floor(j / 3));
  const r = NOMES.map(nm => busca(G, nm));
  if (r[0].passos !== null && r[1].passos !== null && r[0].w !== r[1].w) falhou = true;
  console.log(`MM(${n}), ω=${n / 3}: ` + NOMES.map((nm, i) => `${nm} ${fmt(r[i])}`).join(" | "));
}

// (3) adversarial curto
console.log("\n(3) busca adversarial curta (limite de BAIXO): 2 partidas (p = 0.5 e 0.9) × 300 trocas por método");
for (const n of [24, 32, 40]) {
  const cel = [];
  for (const nm of NOMES) {
    let melhor = null;
    for (const p0 of [0.5, 0.9]) {
      const m = []; for (let i = 0; i < n; i++) m.push(new Array(n).fill(false));
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) m[i][j] = m[j][i] = rnd() < p0;
      let atual = busca(grafo(n, (i, j) => m[i][j]), nm).passos;
      for (let t = 0; t < 300; t++) {
        const i = Math.floor(rnd() * n); let j = Math.floor(rnd() * (n - 1)); if (j >= i) j++;
        m[i][j] = m[j][i] = !m[i][j];
        const r = busca(grafo(n, (a, b) => m[a][b]), nm);
        if (r.passos !== null && r.passos >= atual) atual = r.passos; else m[i][j] = m[j][i] = !m[i][j];
      }
      const r = busca(grafo(n, (a, b) => m[a][b]), nm); if (!melhor || r.passos > melhor.passos) melhor = r;
    }
    cel.push(`${nm} ${fmt(melhor)} (ω=${melhor.w})`);
  }
  console.log(`n=${n}: ${cel.join(" | ")}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU (conferência contra força bruta; MCQ e herda deram o mesmo ω em todo grafo onde as duas terminaram)");
process.exit(falhou ? 1 : 0);
