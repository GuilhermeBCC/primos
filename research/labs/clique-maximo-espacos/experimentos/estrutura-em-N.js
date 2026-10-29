// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.estrutura-em-N
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Procura estrutura em N (espaço das arestas) que mostre onde um clique de k vértices pode caber,
// sem testar todas as máscaras.
// Regras de corte (cada uma é condição NECESSÁRIA para estar num k-clique):
//   vértice: grau >= k-1                                   (k-core)
//   aresta:  vizinhos comuns >= k-2, i.e. Omega(E_uv)-2 >= k-2  (k-truss; regra R1 das arestas)
// Repete o corte até parar. Se sobrar nada, não existe k-clique.
// Mede: limites superiores para omega (core, truss, coloração gulosa) e passos da busca exata
// sem filtro vs. buscando só dentro do (lb+1)-truss, com lb = clique guloso.
const SEED = +(process.argv[2] || 1), REP = +(process.argv[3] || 5);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
function gnp(n, p, plant = 0) {
  const A = Array.from({ length: n }, () => new Uint8Array(n));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) A[i][j] = A[j][i] = 1;
  const perm = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, plant);
  for (const i of perm) for (const j of perm) if (i !== j) A[i][j] = 1;
  return A;
}
const copy = A => A.map(row => row.slice());
const nEdges = A => { let m = 0; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) m += A[i][j]; return m; };
function search(A, best0 = 0) {
  const n = A.length; let best = best0, nodes = 0;
  const deg = A.map(row => row.reduce((a, b) => a + b, 0));
  const order = [...Array(n).keys()].filter(v => deg[v] > 0 || best0 === 0).sort((a, b) => deg[b] - deg[a]);
  (function rec(cand, s) {
    nodes++; if (s > best) best = s; if (s + cand.length <= best) return;
    for (let i = 0; i < cand.length; i++) { if (s + cand.length - i <= best) return; const v = cand[i]; rec(cand.slice(i + 1).filter(w => A[v][w]), s + 1); }
  })(order, 0);
  return { best, nodes };
}
function core(A0, k) {
  const A = copy(A0), n = A.length; let changed = true;
  while (changed) { changed = false; for (let v = 0; v < n; v++) { const d = A[v].reduce((a, b) => a + b, 0); if (d > 0 && d < k - 1) { for (let w = 0; w < n; w++) A[v][w] = A[w][v] = 0; changed = true; } } }
  return A;
}
function truss(A0, k) {
  const A = copy(A0), n = A.length; let changed = true;
  while (changed) {
    changed = false;
    for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
      if (!A[u][v]) continue;
      let c = 0; for (let w = 0; w < n; w++) if (A[u][w] && A[v][w]) c++;
      if (c < k - 2) { A[u][v] = A[v][u] = 0; changed = true; }
    }
  }
  return A;
}
const maxK = (A, f) => { let k = 2; while (nEdges(f(A, k + 1)) > 0) k++; return k; };
function colorBound(A) {
  const n = A.length, deg = A.map(r => r.reduce((a, b) => a + b, 0)), col = Array(n).fill(-1);
  for (const v of [...Array(n).keys()].sort((a, b) => deg[b] - deg[a])) { const used = new Set(); for (let w = 0; w < n; w++) if (A[v][w] && col[w] >= 0) used.add(col[w]); let c = 0; while (used.has(c)) c++; col[v] = c; }
  return Math.max(...col) + 1;
}
function greedyClique(A) {
  const n = A.length; let best = 0;
  for (let s = 0; s < n; s++) { let cand = [...Array(n).keys()].filter(w => A[s][w]), size = 1; while (cand.length) { const v = cand.reduce((a, b) => cand.filter(w => A[b][w]).length > cand.filter(w => A[a][w]).length ? b : a); cand = cand.filter(w => w !== v && A[v][w]); size++; } best = Math.max(best, size); }
  return best;
}
console.log("caso | omega | limite_core | limite_truss | limite_cor | clique_guloso | arestas | arestas_no_truss(lb+1) | passos_sem_filtro | passos_com_truss | acertou");
for (const [nome, n, p, plant] of [["G(30,0.5)", 30, 0.5, 0], ["G(45,0.5)", 45, 0.5, 0], ["G(60,0.5)", 60, 0.5, 0], ["G(30,0.9)", 30, 0.9, 0], ["G(60,0.5)+K12", 60, 0.5, 12], ["G(60,0.5)+K16", 60, 0.5, 16]]) {
  for (let t = 0; t < REP; t++) {
    const A = gnp(n, p, plant);
    const plain = search(A);
    const lb = greedyClique(A), T = truss(A, lb + 1), filt = search(T, lb);
    console.log(`${nome} | ${plain.best} | ${maxK(A, core)} | ${maxK(A, truss)} | ${colorBound(A)} | ${lb} | ${nEdges(A)} | ${nEdges(T)} | ${plain.nodes} | ${filt.nodes} | ${filt.best === plain.best}`);
  }
}
