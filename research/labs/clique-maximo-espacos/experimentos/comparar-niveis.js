// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.comparar-niveis
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Compara o que cada nível de olhar o grafo diz sobre o clique máximo (omega):
//   nível V (vértices):   cada vértice sabe o seu grau                      -> filtro k-core
//   nível E (arestas):    cada aresta sabe quantos vizinhos comuns tem      -> filtro k-truss
//   nível T (triângulos): cada triângulo sabe em quantos K4 está            -> filtro de triângulos
//
// PARTE 1 (exaustiva, todos os grafos rotulados de n vértices):
//   a) limite: o maior k que sobrevive ao filtro do nível é igual a omega?
//   b) informação: agrupa os grafos pela "assinatura" do nível (lista ordenada dos números locais)
//      e conta quantos grupos têm omega ambíguo (dois grafos com a mesma assinatura e omega diferente).
// PARTE 2 (grafos aleatórios maiores): tamanho do espaço, limite, quantos grafos o filtro(lb+1)
//   prova sozinho (sobra vazio), o que sobra, tempo do filtro e passos da busca exata depois dele.
const NS = (process.argv[2] || "4,5,6").split(",").map(Number), SEED = +(process.argv[3] || 1), REP = +(process.argv[4] || 4);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
const copy = A => A.map(row => row.slice());
const nEdges = A => { let m = 0; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) m += A[i][j]; return m; };
function triangles(A) { const n = A.length, o = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (A[a][b]) for (let c = b + 1; c < n; c++) if (A[a][c] && A[b][c]) o.push([a, b, c]); return o; }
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
function tri(A, k) {
  const n = A.length, id = (a, b, c) => { const s = [a, b, c].sort((x, y) => x - y); return (s[0] * n + s[1]) * n + s[2]; };
  const alive = new Uint8Array(n * n * n), list = triangles(A);
  for (const [a, b, c] of list) alive[id(a, b, c)] = 1;
  let changed = true;
  while (changed) {
    changed = false;
    for (const [a, b, c] of list) {
      if (!alive[id(a, b, c)]) continue;
      let cnt = 0;
      for (let w = 0; w < n; w++) if (w !== a && w !== b && w !== c && A[a][w] && A[b][w] && A[c][w] && alive[id(a, b, w)] && alive[id(a, c, w)] && alive[id(b, c, w)]) cnt++;
      if (cnt < k - 3) { alive[id(a, b, c)] = 0; changed = true; }
    }
  }
  const B = Array.from({ length: n }, () => new Uint8Array(n));
  for (const [a, b, c] of list) if (alive[id(a, b, c)]) { B[a][b] = B[b][a] = B[a][c] = B[c][a] = B[b][c] = B[c][b] = 1; }
  return B;
}
// limite de cada nível: maior k cujo filtro deixa alguma aresta (abaixo de 3, o nível T não enxerga nada)
const lim = {
  V: A => { if (!nEdges(A)) return 1; let k = 2; while (nEdges(core(A, k + 1)) > 0) k++; return k; },
  E: A => { if (!nEdges(A)) return 1; let k = 2; while (nEdges(truss(A, k + 1)) > 0) k++; return k; },
  T: A => { if (!nEdges(A)) return 1; if (!triangles(A).length) return 2; let k = 3; while (nEdges(tri(A, k + 1)) > 0) k++; return k; },
};
const filtro = { V: core, E: truss, T: tri };
// assinatura de cada nível: só os números locais daquele nível, em lista ordenada
const assin = {
  V: A => A.map(row => row.reduce((a, b) => a + b, 0)).sort((a, b) => a - b).join(","),
  E: A => { const o = [], n = A.length; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) { let c = 0; for (let w = 0; w < n; w++) if (A[u][w] && A[v][w]) c++; o.push(c); } return o.sort((a, b) => a - b).join(","); },
  T: A => triangles(A).map(([a, b, c]) => { let k = 0; for (let w = 0; w < A.length; w++) if (A[a][w] && A[b][w] && A[c][w]) k++; return k; }).sort((a, b) => a - b).join(","),
};

console.log("PARTE 1 (exaustiva) | n | grafos | nivel | limite=omega | assinaturas_distintas | assinaturas_com_omega_ambiguo | grafos_nessas_assinaturas");
for (const n of NS) {
  const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
  const total = 1 << pares.length, ok = { V: 0, E: 0, T: 0 }, grupos = { V: new Map(), E: new Map(), T: new Map() };
  for (let m = 0; m < total; m++) {
    const A = Array.from({ length: n }, () => new Uint8Array(n));
    pares.forEach(([i, j], k) => { if (m >> k & 1) A[i][j] = A[j][i] = 1; });
    const w = search(A).best;
    for (const L of ["V", "E", "T"]) {
      if (lim[L](A) === w) ok[L]++;
      const s = assin[L](A), g = grupos[L].get(s) || { omegas: new Set(), cnt: 0 };
      g.omegas.add(w); g.cnt++; grupos[L].set(s, g);
    }
  }
  for (const L of ["V", "E", "T"]) {
    const amb = [...grupos[L].values()].filter(g => g.omegas.size > 1);
    console.log(`PARTE 1 | ${n} | ${total} | ${L} | ${ok[L]}/${total} | ${grupos[L].size} | ${amb.length} | ${amb.reduce((a, g) => a + g.cnt, 0)}`);
  }
}

function gnp(n, p, plant = 0) {
  const A = Array.from({ length: n }, () => new Uint8Array(n));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) A[i][j] = A[j][i] = 1;
  const perm = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, plant);
  for (const i of perm) for (const j of perm) if (i !== j) A[i][j] = 1;
  return A;
}
function greedyClique(A) {
  const n = A.length; let best = 0;
  for (let s = 0; s < n; s++) { let cand = [...Array(n).keys()].filter(w => A[s][w]), size = 1; while (cand.length) { const v = cand.reduce((a, b) => cand.filter(w => A[b][w]).length > cand.filter(w => A[a][w]).length ? b : a); cand = cand.filter(w => w !== v && A[v][w]); size++; } best = Math.max(best, size); }
  return best;
}
console.log("PARTE 2 | familia | nivel | elementos_do_espaco(soma) | limite-omega(soma) | provados_pelo_filtro(lb+1) | arestas_que_sobram(soma) | ms_do_filtro(soma) | passos_busca_depois(soma) | busca_acertou");
const familias = [["G(30,0.5)", 30, 0.5, 0], ["G(45,0.5)", 45, 0.5, 0], ["G(30,0.9)", 30, 0.9, 0], ["G(60,0.5)+K12", 60, 0.5, 12]];
const geral = { V: [0, 0], E: [0, 0], T: [0, 0] };
for (const [nome, n, p, plant] of familias) {
  const acc = { V: [0, 0, 0, 0, 0, 0, true], E: [0, 0, 0, 0, 0, 0, true], T: [0, 0, 0, 0, 0, 0, true] };
  for (let t = 0; t < REP; t++) {
    const A = gnp(n, p, plant), w = search(A).best, lb = greedyClique(A);
    const tam = { V: n, E: nEdges(A), T: triangles(A).length };
    for (const L of ["V", "E", "T"]) {
      const t0 = process.hrtime.bigint(), F = filtro[L](A, lb + 1), ms = Number(process.hrtime.bigint() - t0) / 1e6;
      const s = search(F, lb), a = acc[L];
      a[0] += tam[L]; a[1] += lim[L](A) - w; a[2] += nEdges(F) === 0; a[3] += nEdges(F); a[4] += ms; a[5] += s.nodes; a[6] = a[6] && s.best === w;
      geral[L][0] += nEdges(F) === 0; geral[L][1]++;
    }
  }
  for (const L of ["V", "E", "T"]) { const a = acc[L]; console.log(`PARTE 2 | ${nome} | ${L} | ${a[0]} | ${a[1]} | ${a[2]}/${REP} | ${a[3]} | ${a[4].toFixed(1)} | ${a[5]} | ${a[6]}`); }
}
console.log(`PARTE 2 total provados pelo filtro: V=${geral.V[0]}/${geral.V[1]} E=${geral.E[0]}/${geral.E[1]} T=${geral.T[0]}/${geral.T[1]}`);
