// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.camada-de-bits
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): o grafo é um número de C(n,2) bits (um por aresta; em 5 vértices,
// G = 0111111101 = 509). Qual número de C(n,3) bits guarda os 3-cliques, e como transformar G nele?
// Dois modos, generalizados para a camada k (um bit por k-conjunto):
//  MODO A (cópias + AND): L_k = AND_{i=1..k} copia_i(L_{k-1}), onde copia_i põe, na luz de cada k-conjunto,
//         a luz do (k-1)-conjunto que sobra ao tirar o i-ésimo vértice. L_2 = G.
//  MODO B (apagar): L_k = (tudo aceso) AND NOT (OR das máscaras K_e das arestas e ausentes), onde K_e acende
//         os k-conjuntos que contêm as duas pontas de e.
// Mede: (1) conferência contra força bruta; (2) quantos BLOCOS cada cópia e cada máscara têm, nas ordens
// lexicográfica e colex. Um bloco é um trecho de luzes vizinhas que se copia de uma vez (deslocamento: a fonte
// anda +1 junto com o destino; espalhamento: a fonte fica parada). Poucos blocos = poucas operações de palavra.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function conjuntos(n, k, ordem) {
  const o = []; (function rec(i, cur) { if (cur.length === k) { o.push(cur); return; } for (let j = i; j < n; j++) rec(j + 1, [...cur, j]); })(0, []);
  if (ordem === "colex") o.sort((a, b) => { for (let i = k - 1; i >= 0; i--) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
  return o;
}
function camadas(n, kmax, ordem) {
  const L = [];
  for (let k = 0; k <= kmax; k++) { const c = conjuntos(n, k, ordem), id = new Map(c.map((s, i) => [s.join(","), i])); L.push({ c, id }); }
  return L;
}
// fonte[i][t] = índice, na camada k-1, do conjunto t da camada k sem o seu i-ésimo vértice
function copias(L, k) { return Array.from({ length: k }, (_, i) => L[k].c.map(s => L[k - 1].id.get(s.filter((_, j) => j !== i).join(",")))); }
function mascara(L, k, u, v) { return L[k].c.map(s => s.includes(u) && s.includes(v) ? 1 : 0); }
// um bloco termina quando o passo da fonte muda ou sai de {0, +1}
function contarBlocos(f) { let b = 1, passo = null; for (let t = 1; t < f.length; t++) { const d = f[t] - f[t - 1]; if (d !== 0 && d !== 1) { b++; passo = null; continue; } if (passo === null) { passo = d; continue; } if (d !== passo) { b++; passo = null; } } return b; }
function runsDeUns(m) { let r = 0; for (let t = 0; t < m.length; t++) if (m[t] && (t === 0 || !m[t - 1])) r++; return r; }
function modoA(L, G, k) { let atual = G; for (let j = 3; j <= k; j++) { const F = copias(L, j); atual = L[j].c.map((_, t) => F.every(f => atual[f[t]]) ? 1 : 0); } return atual; }
function modoB(L, A, n, k) { const T = L[k].c.map(() => 1); for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) mascara(L, k, u, v).forEach((x, t) => { if (x) T[t] = 0; }); return T; }
function bruto(L, A, k) { return L[k].c.map(s => s.every((a, i) => s.every((b, j) => j <= i || A[a][b])) ? 1 : 0); }
function grafoDeG(L, G, n) { const A = Array.from({ length: n }, () => Array(n).fill(0)); L[2].c.forEach(([a, b], t) => { if (G[t]) A[a][b] = A[b][a] = 1; }); return A; }

// (1) conferência
let ok = 0, tot = 0;
{ const L = camadas(5, 5, "lex"); for (let g = 0; g < 1024; g++) { const G = L[2].c.map((_, t) => g >> t & 1), A = grafoDeG(L, G, 5); for (let k = 3; k <= 5; k++) { tot++; const b = bruto(L, A, k).join(""); if (modoA(L, G, k).join("") === b && modoB(L, A, 5, k).join("") === b) ok++; } } }
const r = rng(11);
for (const ordem of ["lex", "colex"]) for (const n of [8, 12, 16]) { const L = camadas(n, 5, ordem); for (const p of [0.3, 0.6, 0.9]) for (let rep = 0; rep < 5; rep++) { const G = L[2].c.map(() => r() < p ? 1 : 0), A = grafoDeG(L, G, n); for (let k = 3; k <= 5; k++) { tot++; const b = bruto(L, A, k).join(""); if (modoA(L, G, k).join("") === b && modoB(L, A, n, k).join("") === b) ok++; } } }
console.log(`CONFERENCIA | modoA=modoB=bruto em ${ok}/${tot} (1024 grafos de 5v com k=3..5; 90 grafos n=8,12,16 com k=3..5, ordens lex e colex)`);

// exemplo do Guilherme
{ const L = camadas(5, 3, "lex"), g = 509, G = L[2].c.map((_, t) => g >> t & 1), A = grafoDeG(L, G, 5), num = v => v.reduce((s, x, t) => s + (x << t), 0);
  console.log(`EXEMPLO 5v | G=${g} | L3 modoA=${num(modoA(L, G, 3))} modoB=${num(modoB(L, A, 5, 3))} bruto=${num(bruto(L, A, 3))}`); }

// (2) blocos
console.log("BLOCOS | ordem | n | k | luzes C(n,k) | blocos por copia (i=1..k) | blocos da mascara K_e (media) | luzes por K_e");
for (const ordem of ["lex", "colex"]) for (const n of [10, 20, 30]) { const L = camadas(n, 4, ordem); for (const k of [3, 4]) {
  const F = copias(L, k).map(contarBlocos); let sb = 0, ne = 0, luz = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) { const m = mascara(L, k, u, v); sb += runsDeUns(m); luz += m.reduce((a, b) => a + b, 0); ne++; }
  console.log(`BLOCOS | ${ordem} | ${n} | ${k} | ${L[k].c.length} | ${F.join(" ")} | ${(sb / ne).toFixed(1)} | ${luz / ne}`); } }
