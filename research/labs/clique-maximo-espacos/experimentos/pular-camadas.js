// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pular-camadas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ideia do Guilherme (2026-11-02), melhoria nos modos de camada: "quando encontrar um clique de tamanho X,
// ignorar os cálculos para aquele tamanho de clique ou menor".
// Nos modos de camada (escada), L_{k+1} é montado a partir de L_k. Pular as camadas <= X obriga a montar
// L_{X+1} sem a camada de baixo, pelo modo direto F (todas as arestas de cada grupo, parando na primeira ausente).
// Compara, em leituras de aresta:
//   escada D inteira (lista só os cliques que existem, como busca-binaria-camadas.js), separada em
//     "até L_ω" (o sim) e "L_{ω+1}" (o não);
//   pular: um clique de tamanho X é dado de graça, monta L_{X+1} por F e segue a escada D dali.
//   X = ω-2, ω-1, ω (X = ω é o melhor caso da ideia: já se sabe o recorde certo).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function grafo(n, q, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1; return A; }
// um degrau D: de lista de k-cliques para lista de (k+1)-cliques, contando leituras
function degrau(A, L) { const n = A.length, prox = []; let lidas = 0; for (const S of L) for (let v = S[S.length - 1] + 1; v < n; v++) { let ok = true; for (const u of S) { lidas++; if (!A[u][v]) { ok = false; break; } } if (ok) prox.push([...S, v]); } return [prox, lidas]; }
// direto F: todos os k-grupos, lendo arestas até a primeira ausente
function direto(A, k) { const n = A.length, L = [], S = Array.from({ length: k }, (_, i) => i); let lidas = 0;
  for (;;) { let ok = true; for (let i = 0; i < k && ok; i++) for (let j = i + 1; j < k; j++) { lidas++; if (!A[S[i]][S[j]]) { ok = false; break; } } if (ok) L.push([...S]);
    let i = k - 1; while (i >= 0 && S[i] === n - k + i) i--; if (i < 0) break; S[i]++; for (let j = i + 1; j < k; j++) S[j] = S[j - 1] + 1; } return [L, lidas]; }
function escada(A, desde) { let L, lidas; if (desde === 1) { L = A.map((_, v) => [v]); lidas = 0; } else [L, lidas] = direto(A, desde); let k = desde; const porCamada = [];
  while (L.length) { const [p, l] = degrau(A, L); porCamada.push(l); lidas += l; if (!p.length) break; L = p; k++; } return { w: k, lidas, porCamada }; }
const r = rng(137);
console.log("CASO | grafo | ω | escada inteira: total = até L_ω + L_(ω+1) | pular com X=ω-2 | X=ω-1 | X=ω | melhor pular / escada");
for (const [n, q] of [[20, 0.5], [20, 0.8], [24, 0.5], [24, 0.8], [28, 0.5], [28, 0.7], [32, 0.5], [32, 0.7], [36, 0.6]]) {
  const A = grafo(n, q, r), E = escada(A, 1), w = E.w, nao = E.porCamada[E.porCamada.length - 1];
  const P = [w - 2, w - 1, w].map(X => { const R = escada(A, X + 1 > w ? w : X + 1); if (X + 1 > w) { const [, l] = direto(A, w + 1); return l; } if (R.w !== w) throw new Error("pular errou ω"); return R.lidas; });
  console.log(`CASO | G(${n},${q}) | ${w} | ${E.lidas} = ${E.lidas - nao} + ${nao} | ${P[0]} | ${P[1]} | ${P[2]} | ${(Math.min(...P) / E.lidas).toFixed(2)}`); }
