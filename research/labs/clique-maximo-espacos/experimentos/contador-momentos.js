// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.contador-momentos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): o modo contador (contador-de-arestas.js) é outra forma de ver o problema;
// o que ele revela e como usar? Testa três coisas que a visão de contador mostra e a de luzes não:
// (1) LINEAR: a casa e(S) (arestas dentro de S) obedece (k-2)*e(S) = soma de e(S - v) sobre v em S, porque cada
//     aresta de S fica em k-2 filhos. Então as camadas de contador são contas lineares umas das outras e das
//     arestas; a única conta não linear é o teste final "casa = C(k,2)".
// (2) MOMENTOS dão "sim" barato: se nenhuma casa chega a m = C(k,2), toda casa d fica em [0, m-1], e então
//     soma d^2 <= (m-1) * soma d. Logo soma d^2 > (m-1) * soma d PROVA que existe K_k, sem olhar nenhum grupo.
//     soma d e soma d^2 saem só de |E| e das "cerejas" P2 = soma C(grau, 2):
//       soma d   = |E| C(n-2,k-2)
//       soma d^2 = |E| C(n-2,k-2) + 2 P2 C(n-3,k-3) + 2 (C(|E|,2) - P2) C(n-4,k-4)
//     Compara o maior k provado assim com ω e com Turán (|E| > (1 - 1/(k-1)) n^2/2 força K_k).
// (3) O "não" não sai de momento nenhum: um único grupo completo muda soma d^j pouco. Mostrado pelo par de
//     grafos com os mesmos |E| e P2 (mesmos momentos 1 e 2), um com K_k e outro sem (procurado por sorteio).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
function grafo(n, q, pl, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, pl); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }
function omega(A) { const n = A.length; let best = 0;
  function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, [...Array(n).keys()]); return best; }
function grupos(n, k, f) { const S = []; (function rec(i) { if (S.length === k) { f(S); return; } for (let v = i; v < n; v++) { S.push(v); rec(v + 1); S.pop(); } })(0); }
const arestasEm = (A, S) => { let e = 0; for (let a = 0; a < S.length; a++) for (let b = a + 1; b < S.length; b++) e += A[S[a]][S[b]]; return e; };
// (1) linearidade
const r = rng(83); let okL = 0, totL = 0;
for (let t = 0; t < 30; t++) { const n = 8 + t % 4, A = grafo(n, 0.6, 0, r); for (let k = 3; k <= n; k++) grupos(n, k, S => { totL++; let s = 0; for (let i = 0; i < k; i++) s += arestasEm(A, S.filter((_, j) => j !== i)); if (s === (k - 2) * arestasEm(A, S)) okL++; }); }
console.log(`LINEAR | (k-2)*e(S) = soma e(S-v) | 30 grafos de 8 a 11 vertices, todo grupo de 3+ | ${okL}/${totL}`);
// (2) momentos
function momentoProva(A, k) { const n = A.length, g = A.map(l => l.reduce((s, x) => s + x, 0)), E = g.reduce((s, x) => s + x, 0) / 2, P2 = g.reduce((s, d) => s + d * (d - 1) / 2, 0), m = k * (k - 1) / 2;
  const s1 = E * binom(n - 2, k - 2), s2 = E * binom(n - 2, k - 2) + 2 * P2 * binom(n - 3, k - 3) + 2 * (E * (E - 1) / 2 - P2) * binom(n - 4, k - 4);
  return s2 > (m - 1) * s1 * (1 + 1e-12); }
function conferirMomentos(A, k) { const n = A.length; let s1 = 0, s2 = 0; grupos(n, k, S => { const d = arestasEm(A, S); s1 += d; s2 += d * d; }); return [s1, s2]; }
{ const A = grafo(10, 0.7, 0, r); let ok = 0; for (let k = 2; k <= 10; k++) { const [s1, s2] = conferirMomentos(A, k), n = 10, g = A.map(l => l.reduce((s, x) => s + x, 0)), E = g.reduce((s, x) => s + x, 0) / 2, P2 = g.reduce((s, d) => s + d * (d - 1) / 2, 0);
    const f1 = E * binom(n - 2, k - 2), f2 = E * binom(n - 2, k - 2) + 2 * P2 * binom(n - 3, k - 3) + 2 * (E * (E - 1) / 2 - P2) * binom(n - 4, k - 4); if (Math.abs(f1 - s1) < 1e-6 && Math.abs(f2 - s2) < 1e-6) ok++; }
  console.log(`FORMULA | soma d e soma d^2 pela formula = contados grupo a grupo | G(10,0.7), k=2..10 | ${ok}/9`); }
console.log("MOMENTO | grafo | ω | maior k provado por momentos | maior k provado por Turán");
for (const [n, q, pl] of [[30, 0.5, 0], [30, 0.9, 0], [60, 0.5, 0], [60, 0.9, 0], [100, 0.5, 0], [100, 0.9, 0], [100, 0.5, 25]]) {
  const A = grafo(n, q, pl, r), w = omega(A), E = A.flat().reduce((s, x) => s + x, 0) / 2; let km = 1, kt = 1;
  for (let k = 2; k <= n; k++) { if (momentoProva(A, k)) km = k; if (E > (1 - 1 / (k - 1)) * n * n / 2) kt = k; }
  if (km > w) throw new Error("momento provou clique que não existe");
  console.log(`MOMENTO | G(${n},${q})${pl ? "+K" + pl : ""} | ${w} | ${km} | ${kt}`); }
// (3) mesmos momentos 1 e 2, ω diferente: grafos de 6 vértices com mesmo |E| e mesmo P2
{ const n = 6, pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]); const vistos = new Map(); let achado = null;
  for (let g = 0; g < 1 << 15 && !achado; g++) { const A = Array.from({ length: n }, () => Array(n).fill(0)); pares.forEach(([a, b], i) => { if (g >> i & 1) A[a][b] = A[b][a] = 1; });
    const gr = A.map(l => l.reduce((s, x) => s + x, 0)), E = gr.reduce((s, x) => s + x, 0) / 2, P2 = gr.reduce((s, d) => s + d * (d - 1) / 2, 0), w = omega(A), ch = E + "," + P2;
    if (vistos.has(ch) && vistos.get(ch)[1] !== w) achado = [ch, vistos.get(ch), [g, w]]; else if (!vistos.has(ch)) vistos.set(ch, [g, w]); }
  console.log(`NAO | mesmos |E| e P2 (=mesmos momentos 1 e 2 em toda camada), ω diferente | |E|,P2=${achado[0]} | grafo ${achado[1][0]} tem ω=${achado[1][1]}, grafo ${achado[2][0]} tem ω=${achado[2][1]}`); }
