// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.camada-outros-modos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): existem mais modos de montar a camada L_k além de A (cópias + AND) e
// B (apagar)? Modos testados aqui, todos para a camada k >= 3, com S = {s_1 < ... < s_k}:
//  A  (k cópias):      L_k[S] = AND_i L_{k-1}[S - s_i]
//  C  (2 cópias + 1):  L_k[S] = L_{k-1}[S - s_k] AND L_{k-1}[S - s_{k-1}] AND G[s_{k-1} s_k]
//     prova: os dois filhos cobrem todos os pares de S menos {s_{k-1}, s_k}, que vem de G.
//  D  (1 cópia + k-1): L_k[S] = L_{k-1}[S - s_k] AND G[s_1 s_k] AND ... AND G[s_{k-1} s_k]   (a "dobra" da §15)
//  E  (metades):       L_k[S] = L_a[primeiros a] AND L_b[últimos b] AND (todas as a*b arestas cruzadas), a = floor(k/2)
//  B  (apagar):        L_k = tudo AND NOT (OR das máscaras das arestas ausentes)
// Mede: conferência contra força bruta em todas as camadas, e "leituras" por luz da camada k
// (quantas luzes de camadas anteriores ou de G cada luz nova lê).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function conjuntos(n, k) { const o = []; (function rec(i, cur) { if (cur.length === k) { o.push(cur); return; } for (let j = i; j < n; j++) rec(j + 1, [...cur, j]); })(0, []); return o; }
const ehClique = (A, S) => S.every((a, i) => S.every((b, j) => j <= i || A[a][b]));
function grafo(n, q, plantado, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, plantado); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }
function rodar(A, n, modo) {
  const L = [], key = S => S.join(","); L[1] = new Map(conjuntos(n, 1).map(S => [key(S), 1])); L[2] = new Map(conjuntos(n, 2).map(([a, b]) => [a + "," + b, A[a][b]]));
  const G = (a, b) => L[2].get(a < b ? a + "," + b : b + "," + a);
  const aus = conjuntos(n, 2).filter(([a, b]) => !A[a][b]);
  const cont = [], leituras = [];
  for (let k = 3; k <= n; k++) {
    const m = new Map(); let lidas = 0;
    for (const S of conjuntos(n, k)) {
      let v;
      if (modo === "A") { v = 1; for (let i = 0; i < k; i++) { lidas++; v &= L[k - 1].get(key(S.filter((_, j) => j !== i))); } }
      else if (modo === "C") { lidas += 3; v = L[k - 1].get(key(S.slice(0, k - 1))) & L[k - 1].get(key([...S.slice(0, k - 2), S[k - 1]])) & G(S[k - 2], S[k - 1]); }
      else if (modo === "D") { v = L[k - 1].get(key(S.slice(0, k - 1))); lidas++; for (let i = 0; i < k - 1; i++) { lidas++; v &= G(S[i], S[k - 1]); } }
      else if (modo === "E") { const a = Math.floor(k / 2); const X = S.slice(0, a), Y = S.slice(a); lidas += 2; v = (a === 1 ? 1 : L[a].get(key(X))) & L[k - a].get(key(Y)); for (const x of X) for (const y of Y) { lidas++; v &= G(x, y); } }
      else if (modo === "B") { v = 1; for (const [a, b] of aus) { lidas++; if (S.includes(a) && S.includes(b)) { v = 0; break; } } }
      m.set(key(S), v);
    }
    L[k] = m; cont[k] = [...m.values()].reduce((x, y) => x + y, 0); leituras[k] = lidas / m.size;
  }
  return { cont, leituras };
}
const r = rng(31); const MODOS = ["A", "B", "C", "D", "E"]; let ok = 0, tot = 0; const somaLeit = {}; MODOS.forEach(x => somaLeit[x] = {});
for (const [n, q, pl] of [[10, 0.9, 0], [10, 0.5, 9], [12, 0.85, 0], [12, 0.6, 11], [13, 0.95, 0], [14, 0.7, 12], [14, 0.9, 0], [16, 0.8, 13], [16, 0.5, 16]]) {
  const A = grafo(n, q, pl, r); const bruto = []; for (let k = 3; k <= n; k++) bruto[k] = conjuntos(n, k).filter(S => ehClique(A, S)).length;
  const res = Object.fromEntries(MODOS.map(x => [x, rodar(A, n, x)]));
  for (let k = 3; k <= n; k++) { tot++; if (MODOS.every(x => res[x].cont[k] === bruto[k])) ok++; }
  if (n === 16 && pl === 13) for (const x of MODOS) for (let k = 3; k <= n; k++) somaLeit[x][k] = res[x].leituras[k];
}
console.log(`CONFERENCIA | modos A,B,C,D,E = bruto em ${ok}/${tot} camadas (9 grafos, n=10..16, k=3..n)`);
console.log("LEITURAS POR LUZ NOVA | grafo n=16, densidade 0.8, clique plantado 13 | k = " + [3, 4, 6, 8, 12].join(" , "));
for (const x of MODOS) console.log(`LEITURAS | ${x} | ` + [3, 4, 6, 8, 12].map(k => somaLeit[x][k].toFixed(1)).join(" | "));
