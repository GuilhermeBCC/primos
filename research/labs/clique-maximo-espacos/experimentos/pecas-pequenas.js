// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pecas-pequenas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): uma regra que desconte o excesso de cada buraco ímpar antes de somar
// (claims-certas-2026-11-03.md §7: as obstruções são defeitos pequenos que somam).
// Regra das peças: partir os vértices em peças P_1..P_r; um clique pega um clique de cada peça, então
//   ω(G) <= soma de ω(P_i)      (sólido para qualquer partição).
// Cores são peças com ω = 1. O excesso de um C5 some se o C5 inteiro for UMA peça (ω = 2 em vez de 3 cores).
// Como montar as peças, sem saber onde estão os defeitos: começa nas classes de cor (DSATUR) e junta 2 ou 3 peças
// sempre que ω da união (exato, por ramificação) for menor que a soma — junta só se poupa. Peça limitada a 16 vértices.
// Versão local (nível 1): vértice morre se a regra das peças na sua vizinhança viva der < m - 1.
// Testes: junção de C5 e de Grötzsch (pura e perturbada), grafos sorteados, e a fábrica de piores casos.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function omega(A, V0) { let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0); return best; }
function dsatur(A, V) { const cor = new Map(); let k = 0; for (let p = 0; p < V.length; p++) { let v = -1, bs = -1, bg = -1; for (const u of V) if (!cor.has(u)) { const s = new Set(); let g = 0; for (const w of V) if (A[u][w]) { g++; if (cor.has(w)) s.add(cor.get(w)); } if (s.size > bs || (s.size === bs && g > bg)) { bs = s.size; bg = g; v = u; } }
  const s = new Set(); for (const w of V) if (A[v][w] && cor.has(w)) s.add(cor.get(w)); let c = 0; while (s.has(c)) c++; cor.set(v, c); k = Math.max(k, c + 1); }
  const cl = Array.from({ length: k }, () => []); for (const [v, c] of cor) cl[c].push(v); return cl; }
const MAXP = 16;
function pecas(A, V) { if (!V.length) return { teto: 0, pecas: [] }; let P = dsatur(A, V).map(c => ({ v: c, w: 1 }));
  let mudou = true; while (mudou) { mudou = false;
    for (let a = 0; a < P.length && !mudou; a++) for (let b = a + 1; b < P.length && !mudou; b++) {
      const ab = [...P[a].v, ...P[b].v]; if (ab.length <= MAXP) { const w = omega(A, ab); if (w < P[a].w + P[b].w) { P[a] = { v: ab, w }; P.splice(b, 1); mudou = true; break; } }
      for (let c = b + 1; c < P.length; c++) { const abc = [...ab, ...P[c].v]; if (abc.length > MAXP) continue; const w = omega(A, abc); if (w < P[a].w + P[b].w + P[c].w) { P[a] = { v: abc, w }; P.splice(c, 1); P.splice(b, 1); mudou = true; break; } } } }
  return { teto: P.reduce((s, p) => s + p.w, 0), pecas: P }; }
// nível 1 com um teto qualquer na vizinhança
function sobra1(A, m, teto) { const n = A.length; const vivo = new Set([...Array(n).keys()]); let mudou = true;
  while (mudou) { mudou = false; for (const v of [...vivo]) { const W = [...vivo].filter(u => A[v][u]); if (W.length < m - 1 || teto(A, W) < m - 1) { vivo.delete(v); mudou = true; } } } return vivo.size; }
const tCores = (A, W) => dsatur(A, W).length, tPecas = (A, W) => pecas(A, W).teto;
function juncao(base, t) { const b = base.length, n = b * t; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : Math.floor(i / b) !== Math.floor(j / b) ? 1 : base[i % b][j % b])); }
const C5 = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => +(Math.abs(i - j) === 1 || Math.abs(i - j) === 4)));
function grotzsch() { const A = Array.from({ length: 11 }, () => Array(11).fill(0)), e = (a, b) => { A[a][b] = A[b][a] = 1; }; for (let i = 0; i < 5; i++) { e(i, (i + 1) % 5); e(5 + i, (i + 1) % 5); e(5 + i, (i + 4) % 5); e(5 + i, 10); } return A; }
function perturba(A, tirar, base, r) { const B = A.map(l => [...l]), cruz = []; for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) if (B[i][j] && Math.floor(i / base) !== Math.floor(j / base)) cruz.push([i, j]);
  for (let k = 0; k < tirar; k++) { const [i, j] = cruz.splice(Math.floor(r() * cruz.length), 1)[0]; B[i][j] = B[j][i] = 0; } return B; }
function sorteado(n, q, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1; return A; }
const r = rng(173);
console.log("CASO | grafo | n | ω | cores | teto das pecas (global) | sobra nivel 1 com cores | sobra nivel 1 com pecas | ms pecas");
const casos = [];
for (const t of [2, 3, 5, 6, 8]) casos.push([`juncao de ${t} C5`, juncao(C5, t)]);
for (const [t, tir] of [[5, 10], [5, 30], [8, 20], [8, 60]]) casos.push([`juncao de ${t} C5 sem ${tir} arestas entre copias`, perturba(juncao(C5, t), tir, 5, r)]);
for (const t of [2, 3]) casos.push([`juncao de ${t} Grotzsch`, juncao(grotzsch(), t)]);
casos.push(["juncao de 3 Grotzsch sem 40 arestas entre copias", perturba(juncao(grotzsch(), 3), 40, 11, r)]);
for (const [n, q] of [[30, 0.5], [30, 0.8], [45, 0.6], [60, 0.5], [60, 0.8]]) casos.push([`G(${n},${q})`, sorteado(n, q, r)]);
for (const [nome, A] of casos) { const n = A.length, V = [...Array(n).keys()], w = omega(A, V), t0 = performance.now(), P = pecas(A, V), ms = performance.now() - t0;
  if (P.teto < w) throw new Error("teto das pecas abaixo de ω");
  const s1c = dsatur(A, V).length === w ? 0 : sobra1(A, w + 1, tCores), s1p = P.teto === w ? 0 : sobra1(A, w + 1, tPecas);
  if (sobra1(A, w, tPecas) === 0) throw new Error("nivel 1 com pecas matou um K_ω que existe");
  console.log(`CASO | ${nome} | ${n} | ${w} | ${dsatur(A, V).length} | ${P.teto}${P.teto === w ? " (prova)" : ""} | ${s1c} | ${s1p} | ${ms.toFixed(0)}`); }
// fábrica de piores casos contra o teto das pecas (global): maximiza teto - ω, depois a sobra do nível 1
for (const n of [10, 12, 14, 16]) { let melhor = null;
  for (let rep = 0; rep < 6; rep++) { const A = sorteado(n, 0.4 + 0.08 * rep, r); const V = [...Array(n).keys()];
    const nota = () => { const w = omega(A, V), T = pecas(A, V).teto; return [T - w, T === w ? 0 : sobra1(A, w + 1, tPecas), w]; };
    let sc = nota(); const melhorQue = (x, y) => x[0] !== y[0] ? x[0] > y[0] : x[1] >= y[1];
    for (let it = 0; it < 400; it++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; A[i][j] = A[j][i] = 1 - A[i][j]; const s2 = nota(); if (melhorQue(s2, sc)) sc = s2; else A[i][j] = A[j][i] = 1 - A[i][j]; }
    if (!melhor || sc[0] > melhor[0] || (sc[0] === melhor[0] && sc[1] > melhor[1])) melhor = sc; }
  console.log(`FABRICA | n=${n} | pior contra as pecas: teto - ω = ${melhor[0]} | sobra do nivel 1 com pecas = ${melhor[1]} | ω=${melhor[2]}`); }
