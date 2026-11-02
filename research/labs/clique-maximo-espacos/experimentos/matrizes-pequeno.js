// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.matrizes-pequeno
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): "precisamos usar matrizes, existe alguma forma de cruzar as matrizes para validar
// cliques? comece por um grafo pequeno como 4 ou 5v".
// Grafo de 5 vértices sem as arestas {0,1} e {2,3}. Cada cruzamento é conferido contra a força bruta.
//   (a) validar um conjunto S: com x = indicador de S, S é clique ⇔ xᵀ(A+I)x = |S|²
//   (b) estender S: ((A+I)x)_u = |S| ⇔ u é vizinho de todo S (ou está em S)
//   (c) A²: vizinhos comuns; A² ∘ A: triângulos por aresta; traço(A³)/6: triângulos
//   (d) linha_i ∘ linha_j (produto elemento a elemento): vizinhança comum da aresta ij; a forma quadrática dela conta os
//       K4 que contêm ij
//   (e) matriz indexada por arestas, B[e][f] = 1 se e ∪ f é K4: cada K4 aparece 3 vezes (3 jeitos de partir em 2
//       arestas), em 2 ordens
// Precedência [NÃO LIDO — nomes de memória]: (a) é a definição de clique escrita em matriz; Motzkin–Straus (1965) liga
// max xᵀAx no simplex a 1 − 1/ω; (e) é a ideia de Nešetřil–Poljak (1985), que acha K_k multiplicando matrizes de
// cliques menores.
// Uso: node matrizes-pequeno.js [arestas que faltam, ex. 01,23]   (padrão 01,23; com 01 o grafo tem K4)
const n = 5, faltam = (process.argv[2] || "01,23").split(",").map(p => [Number(p[0]), Number(p[1])]);
const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i !== j && !faltam.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) ? 1 : 0));
const AI = A.map((l, i) => l.map((v, j) => v + (i === j ? 1 : 0)));
const mul = (X, Y) => X.map(l => Y[0].map((_, j) => l.reduce((s, v, k) => s + v * Y[k][j], 0)));
const had = (X, Y) => X.map((l, i) => l.map((v, j) => v * Y[i][j]));
const mostra = (nome, X) => { console.log(nome); for (const l of X) console.log("  " + l.map(v => String(v).padStart(2)).join(" ")); };
const eClique = S => S.every(a => S.every(b => a === b || A[a][b]));
let falhou = false;
const confere = (rotulo, ok) => { console.log(`  ${ok ? "ok" : "FALHOU"}: ${rotulo}`); if (!ok) falhou = true; };

mostra(`A (1 = aresta; faltam ${faltam.map(p => `{${p}}`).join(" e ")})`, A);
mostra("A + I", AI);

console.log("\n(a) validar S com xᵀ(A+I)x = |S|²");
const camadas = Array(n + 1).fill(0), camadasBruta = Array(n + 1).fill(0);
for (let m = 0; m < 1 << n; m++) {
  const x = Array.from({ length: n }, (_, i) => m >> i & 1), S = x.flatMap((v, i) => v ? [i] : []);
  const q = x.reduce((s, xi, i) => s + xi * x.reduce((t, xj, j) => t + AI[i][j] * xj, 0), 0);
  if (q === S.length ** 2) camadas[S.length]++;
  if (eClique(S)) camadasBruta[S.length]++;
  if (["0,2,4", "0,1,4", "1,3,4", "0,2,3,4"].includes(S.join())) console.log(`  S = {${S}}: xᵀ(A+I)x = ${q}, |S|² = ${S.length ** 2} → ${q === S.length ** 2 ? "clique" : "não é clique"}`);
}
console.log(`  cliques por tamanho K0..K5 pela matriz: ${camadas.join(" ")}`);
confere(`igual à força bruta (${camadasBruta.join(" ")})`, camadas.join() === camadasBruta.join());

console.log("\n(b) estender S: ((A+I)x)_u = |S| marca quem é vizinho de todo S");
for (const S of [[0], [0, 2], [0, 2, 4]]) {
  const x = Array.from({ length: n }, (_, i) => S.includes(i) ? 1 : 0), y = AI.map(l => l.reduce((s, v, j) => s + v * x[j], 0));
  const ext = y.flatMap((v, u) => v === S.length && !S.includes(u) ? [u] : []);
  console.log(`  S = {${S}}: (A+I)x = [${y.join(" ")}] → pode crescer com {${ext}}${ext.length ? "" : " → clique MAXIMAL"}`);
  confere(`extensões de {${S}}`, ext.join() === [...Array(n).keys()].filter(u => !S.includes(u) && eClique([...S, u])).join());
}

console.log("\n(c) cruzar A com A");
const A2 = mul(A, A), A3 = mul(A2, A);
mostra("  A² (posição ij = vizinhos comuns de i e j)", A2);
mostra("  A² ∘ A (posição ij = triângulos que contêm a aresta ij)", had(A2, A));
const tri = A3.reduce((s, l, i) => s + l[i], 0) / 6;
console.log(`  traço(A³)/6 = ${tri} triângulos`);
confere("triângulos iguais à força bruta", tri === camadasBruta[3]);

console.log("\n(d) linha_i ∘ linha_j = vizinhança comum de ij; c ᵀ A c / 2 = K4 que contêm ij");
let somaK4 = 0;
for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) {
  const c = A[i].map((v, k) => v * A[j][k]), k4 = c.reduce((s, ci, a) => s + ci * c.reduce((t, cj, b) => t + A[a][b] * cj, 0), 0) / 2;
  somaK4 += k4; console.log(`  aresta ${i}${j}: comum = [${c.join(" ")}], K4 com ela = ${k4}`);
}
confere(`soma/6 = ${somaK4 / 6} K4 (cada K4 tem 6 arestas), igual à força bruta`, somaK4 / 6 === camadasBruta[4]);

console.log("\n(e) matriz das arestas: B[e][f] = 1 se e ∪ f é K4");
const E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) E.push([i, j]);
const B = E.map(e => E.map(f => new Set([...e, ...f]).size === 4 && eClique([...e, ...f]) ? 1 : 0));
const somaB = B.flat().reduce((a, b) => a + b, 0);
console.log(`  ${E.length} arestas → matriz ${E.length}×${E.length}; soma das entradas = ${somaB}; K4 = soma/6 = ${somaB / 6}`);
confere("K4 iguais à força bruta", somaB / 6 === camadasBruta[4]);
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
