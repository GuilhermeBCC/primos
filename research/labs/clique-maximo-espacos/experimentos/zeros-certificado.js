// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zeros-certificado
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02): "precisamos usar a informação dos 0 da cadeia de bits também, estamos olhando
// apenas os 1". Os 1 de L_k são cliques; os 0 são grupos que NÃO são clique.
// (0) Conferência: todo 0 de L_k contém um 0 de G (uma aresta ausente). Então os 0 de todas as camadas são o
//     "fecho para cima" dos 0 de G: NOT L_k = OU das máscaras K_e das ausentes (modo B pelo avesso).
// (1) Para que servem os 0: provar "não existe K_m" sem ler as C(n,m) luzes. Um certificado curto feito só de 0:
//     - emparelhamento: ausentes disjuntas e1..er; um clique perde ao menos 1 vértice de cada => ω <= n - r;
//     - cores: grupos de vértices sem aresta dentro (todo par é 0 em G); um clique pega 1 de cada => ω <= cores;
//     - cores + blocos de 3: três cores cuja união não tem triângulo (o pedaço de L_3 dentro delas é todo 0);
//       um clique pega no máximo 2 delas => cada bloco poupa 1. Blocos disjuntos, procurados gulosamente.
//     O certificado fecha quando o limite = ω (então "não existe K_{ω+1}" está provado sem ramificar).
// Mede: quantos grafos cada certificado fecha, a distância média até ω, e o tempo do certificado contra o da
// ramificação com cores (a mesma da §28 do relatório).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function grafo(n, q, plantado, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, plantado); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }
// ω exato: ramificação com teto de cores
function omega(A) { const n = A.length; let best = 0;
  function cores(P) { const classes = []; for (const v of P) { let c = 0; while (classes[c] && classes[c].some(u => A[v][u])) c++; (classes[c] = classes[c] || []).push(v); } const ord = []; classes.forEach((cl, c) => cl.forEach(v => ord.push([v, c + 1]))); return ord; }
  (function rec(tam, P) { if (!P.length) { if (tam > best) best = tam; return; } const ord = cores(P);
    for (let i = ord.length - 1; i >= 0; i--) { const [v, c] = ord[i]; if (tam + c <= best) return; rec(tam + 1, ord.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, [...Array(n).keys()]);
  return best; }
// (1a) emparelhamento guloso de ausentes
function limEmp(A) { const n = A.length, usado = Array(n).fill(false); let r = 0; for (let i = 0; i < n; i++) if (!usado[i]) for (let j = i + 1; j < n; j++) if (!usado[j] && !A[i][j]) { usado[i] = usado[j] = true; r++; break; } return n - r; }
// (1b) cores DSATUR
function dsatur(A) { const n = A.length, cor = Array(n).fill(-1), grau = A.map(l => l.reduce((s, x) => s + x, 0)); let k = 0;
  for (let p = 0; p < n; p++) { let v = -1, bs = -1; for (let u = 0; u < n; u++) if (cor[u] < 0) { const s = new Set(); for (let w = 0; w < n; w++) if (A[u][w] && cor[w] >= 0) s.add(cor[w]); if (s.size > bs || (s.size === bs && grau[u] > grau[v])) { bs = s.size; v = u; } }
    const s = new Set(); for (let w = 0; w < n; w++) if (A[v][w] && cor[w] >= 0) s.add(cor[w]); let c = 0; while (s.has(c)) c++; cor[v] = c; if (c + 1 > k) k = c + 1; }
  const classes = Array.from({ length: k }, () => []); cor.forEach((c, v) => classes[c].push(v)); return classes; }
// (1c) blocos de 3 cores sem triângulo na união (o pedaço de L_3 ali é todo 0)
function semTriangulo(A, V) { for (let a = 0; a < V.length; a++) for (let b = a + 1; b < V.length; b++) if (A[V[a]][V[b]]) for (let c = b + 1; c < V.length; c++) if (A[V[a]][V[c]] && A[V[b]][V[c]]) return false; return true; }
function blocos3(A, classes) { const k = classes.length, livre = Array(k).fill(true); let poupa = 0;
  for (let a = 0; a < k; a++) if (livre[a]) for (let b = a + 1; b < k && livre[a]; b++) if (livre[b]) for (let c = b + 1; c < k; c++) if (livre[c] && semTriangulo(A, [...classes[a], ...classes[b], ...classes[c]])) { livre[a] = livre[b] = livre[c] = false; poupa++; break; }
  return k - poupa; }
// (0) conferência em 6 vértices: NOT L_k = OU das máscaras das ausentes, para todo grafo e todo k
function conferencia() { const n = 6, pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]); let casos = 0, ok = 0;
  for (let g = 0; g < 1 << pares.length; g++) { const tem = (i, j) => (g >> pares.findIndex(([a, b]) => a === Math.min(i, j) && b === Math.max(i, j))) & 1;
    for (let S = 0; S < 1 << n; S++) { const vs = [...Array(n).keys()].filter(v => S >> v & 1); if (vs.length < 2) continue; casos++;
      let clique = true; for (let a = 0; a < vs.length; a++) for (let b = a + 1; b < vs.length; b++) if (!tem(vs[a], vs[b])) clique = false;
      const temAusente = pares.some(([a, b]) => (S >> a & 1) && (S >> b & 1) && !tem(a, b)); if (clique !== temAusente) ok++; } }
  return [ok, casos]; }
const [okC, totC] = conferencia();
console.log(`CONFERENCIA | 6 vertices, todos os grafos, todo grupo de 2+ vertices | 0 em L_k <=> contem uma ausente de G | ${okC}/${totC}`);
const r = rng(71);
console.log("CASO | grafo | ω | emparelhamento n-r | cores DSATUR | cores - blocos de 3 | ms certificado (3 limites) | ms ramificação");
const fecha = { emp: 0, cor: 0, b3: 0 }, dist = { emp: 0, cor: 0, b3: 0 }; let tot = 0;
for (const [n, q, pl] of [[30, 0.5, 0], [30, 0.7, 0], [30, 0.9, 0], [30, 0.95, 0], [30, 0.5, 12], [60, 0.5, 0], [60, 0.7, 0], [60, 0.9, 0], [60, 0.3, 20], [100, 0.5, 0], [100, 0.7, 0], [100, 0.9, 0], [100, 0.5, 25]]) {
  const A = grafo(n, q, pl, r); let t0 = performance.now(); const w = omega(A); const msW = performance.now() - t0;
  t0 = performance.now(); const e = limEmp(A), cl = dsatur(A), c = cl.length, b = blocos3(A, cl); const msC = performance.now() - t0;
  if (e < w || c < w || b < w) throw new Error("limite abaixo de ω: certificado errado");
  tot++; for (const [k, v] of [["emp", e], ["cor", c], ["b3", b]]) { if (v === w) fecha[k]++; dist[k] += v - w; }
  console.log(`CASO | G(${n},${q})${pl ? "+K" + pl : ""} | ${w} | ${e} | ${c} | ${b} | ${msC.toFixed(1)} | ${msW.toFixed(1)}`); }
console.log(`FECHA (limite = ω) em ${tot} grafos | emparelhamento ${fecha.emp} | cores ${fecha.cor} | cores - blocos de 3 ${fecha.b3}`);
console.log(`DISTANCIA MEDIA ate ω | emparelhamento ${(dist.emp / tot).toFixed(2)} | cores ${(dist.cor / tot).toFixed(2)} | cores - blocos de 3 ${(dist.b3 / tot).toFixed(2)}`);
