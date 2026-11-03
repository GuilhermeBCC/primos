// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.nao-cores-descascar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ideias 1 + 2 da lista de 2026-11-02, testadas a pedido do Guilherme: "fábrica de piores casos" (busca adversarial
// de nao-pior-caso-geral.js) contra uma regra única que junta cores e descascar, aplicada em todo grafo:
//   no nível J, uma peça S de tamanho i <= J fica viva só se o conjunto W das suas extensões vivas
//   (w ligado a todo S, com S ∪ {w} vivo; no topo, com todos os J-subconjuntos de S ∪ {w} vivos)
//   precisa de >= m - i cores na coloração DSATUR de W. Cores de W são teto para o clique dentro de W, então
//   a regra nunca mata peça de um K_m (o script confere: em m = ω sempre sobra alguém).
//   Nível 0 = cores do grafo inteiro <= ω. A regra antiga (só contar) é o caso "|W| >= m - i".
// Mede o menor nível que prova "não existe K_(ω+1)": exaustivo em 5 e 6 vértices, nos piores grafos achados
// por nao-pior-caso-geral.js, e numa busca adversarial nova contra a regra combinada (n = 8..16).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cliquesAte(A, J) { const n = A.length, niveis = [null, [...Array(n).keys()].map(v => [v])];
  for (let i = 2; i <= J; i++) { const prox = []; for (const S of niveis[i - 1]) for (let w = S[S.length - 1] + 1; w < n; w++) { let ok = true; for (const u of S) if (!A[u][w]) { ok = false; break; } if (ok) prox.push([...S, w]); } niveis.push(prox); } return niveis; }
function dsatur(A, V) { const cor = new Map(); let k = 0;
  for (let p = 0; p < V.length; p++) { let v = -1, bs = -1, bg = -1; for (const u of V) if (!cor.has(u)) { const s = new Set(); let g = 0; for (const w of V) if (A[u][w]) { g++; if (cor.has(w)) s.add(cor.get(w)); } if (s.size > bs || (s.size === bs && g > bg)) { bs = s.size; bg = g; v = u; } }
    const s = new Set(); for (const w of V) if (A[v][w] && cor.has(w)) s.add(cor.get(w)); let c = 0; while (s.has(c)) c++; cor.set(v, c); k = Math.max(k, c + 1); } return k; }
// usaCores = false: regra antiga (contar |W|); true: regra combinada (cores de W)
function descascar(A, m, J, niveis, usaCores) { const n = A.length, vivo = [null]; for (let i = 1; i <= J; i++) vivo.push(new Set(niveis[i].map(S => S.join(","))));
  const chave = arr => arr.slice().sort((a, b) => a - b).join(",");
  let mudou = true; while (mudou) { mudou = false;
    for (let i = J; i >= 1; i--) for (const k of [...vivo[i]]) { const S = k.split(",").map(Number), W = [];
      for (let w = 0; w < n; w++) { if (S.includes(w)) continue; let adj = true; for (const u of S) if (!A[u][w]) { adj = false; break; } if (!adj) continue;
        if (i < J) { if (vivo[i + 1].has(chave([...S, w]))) W.push(w); } else { let todos = true; for (let x = 0; x < S.length && todos; x++) if (!vivo[J].has(chave([...S.filter((_, y) => y !== x), w]))) todos = false; if (todos) W.push(w); } }
      const s = W.length < m - i ? W.length : usaCores ? dsatur(A, W) : W.length;
      if (s < m - i) { vivo[i].delete(k); mudou = true; } } }
  return vivo[1].size; }
function omega(A) { const n = A.length; let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, [...Array(n).keys()]); return best; }
function nivel(A, usaCores) { const n = A.length, w = omega(A); if (w <= 1) return { w, J: 0 };
  if (usaCores && dsatur(A, [...Array(n).keys()]) <= w) return { w, J: 0 };
  const niv = cliquesAte(A, w);
  for (let J = 1; J <= w; J++) if (descascar(A, w + 1, J, niv, usaCores) === 0) { if (usaCores && descascar(A, w, J, niv, true) === 0) throw new Error("regra combinada matou um K_ω que existe"); return { w, J }; }
  throw new Error("nível ω não provou"); }
const deArestas = (n, s) => { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (const p of s.split(" ")) { const [a, b] = p.split("-").map(Number); A[a][b] = A[b][a] = 1; } return A; };
const SO_CONSTRUCAO = process.argv[2] === "construcao";
// (1) exaustivo
if (!SO_CONSTRUCAO) {
for (const n of [5, 6]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]); const pior = { velha: 0, nova: 0 }, Jw = { velha: 0, nova: 0 };
  for (let g = 0; g < 1 << pares.length; g++) { const A = Array.from({ length: n }, () => Array(n).fill(0)); pares.forEach(([a, b], i) => { if (g >> i & 1) A[a][b] = A[b][a] = 1; });
    for (const [nome, uc] of [["velha", false], ["nova", true]]) { const R = nivel(A, uc); pior[nome] = Math.max(pior[nome], R.J); if (R.w >= 2 && R.J === R.w) Jw[nome]++; } }
  console.log(`EXAUSTIVO | n=${n} | pior nivel: so contar ${pior.velha}, cores+descascar ${pior.nova} | grafos que exigem nivel = ω: so contar ${Jw.velha}, cores+descascar ${Jw.nova}`); }
}
// (2) piores grafos de nao-pior-caso-geral.js (arestas copiadas da saída daquele script)
const piores = [[8, "0-1 0-2 0-3 0-4 0-6 0-7 1-2 1-3 1-5 1-6 1-7 2-3 2-4 2-5 2-6 3-4 3-5 3-7 4-5 4-6 4-7 5-6 5-7 6-7"],
  [10, "0-1 0-2 0-3 0-5 0-6 0-7 0-8 0-9 1-2 1-3 1-4 1-5 1-6 1-7 1-9 2-3 2-4 2-5 2-7 2-8 2-9 3-4 3-5 3-6 3-7 3-8 4-5 4-6 4-7 4-8 4-9 5-6 5-8 5-9 6-7 6-8 6-9 7-8 7-9 8-9"],
  [12, "0-2 0-3 0-4 0-5 0-6 0-7 0-8 0-9 0-10 0-11 1-2 1-3 1-4 1-5 1-6 1-7 1-8 1-9 1-10 1-11 2-3 2-4 2-6 2-7 2-8 2-9 2-10 2-11 3-4 3-6 3-7 3-8 3-10 3-11 4-7 4-8 4-9 4-10 4-11 5-6 5-8 5-9 5-10 6-7 6-8 6-9 6-10 6-11 7-9 7-10 7-11 8-9 8-10 8-11 9-10 9-11"],
  [14, "0-2 0-3 0-4 0-5 0-6 0-7 0-8 0-9 0-10 0-11 0-12 0-13 1-2 1-3 1-4 1-5 1-6 1-8 1-9 1-10 1-11 1-12 1-13 2-3 2-4 2-5 2-6 2-7 2-8 2-9 2-11 2-12 2-13 3-4 3-5 3-7 3-9 3-10 3-11 3-12 3-13 4-5 4-6 4-8 4-9 4-10 4-11 4-13 5-7 5-8 5-10 5-11 5-12 5-13 6-10 6-12 7-9 8-9 8-10 8-11 8-12 8-13 9-10 9-11 9-12 9-13 10-11 10-12 10-13 11-12 12-13"]];
if (!SO_CONSTRUCAO) for (const [n, s] of piores) { const A = deArestas(n, s), v = nivel(A, false), c = nivel(A, true); console.log(`PIORES ANTIGOS | n=${n} | ω=${v.w} | so contar: nivel ${v.J} | cores+descascar: nivel ${c.J}`); }
// (3) fábrica de piores casos contra a regra nova
const r = rng(149);
if (!SO_CONSTRUCAO) for (const n of [8, 10, 12, 14, 16]) { let melhor = null, Am = null;
  for (let rep = 0; rep < 6; rep++) { const q = 0.4 + 0.1 * rep; const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
    let R = nivel(A, true); const nota = R => R.J * 100 + R.w;
    for (let it = 0; it < (n <= 10 ? 1500 : n <= 14 ? 600 : 300); it++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; A[i][j] = A[j][i] = 1 - A[i][j]; const R2 = nivel(A, true); if (nota(R2) >= nota(R)) R = R2; else A[i][j] = A[j][i] = 1 - A[i][j]; }
    if (!melhor || nota(R) > nota(melhor)) { melhor = R; Am = A.map(l => [...l]); } }
  const g = Am.map(l => l.reduce((s, x) => s + x, 0)), velha = nivel(Am, false);
  console.log(`FABRICA | n=${n} | pior contra cores+descascar: ω=${melhor.w}, nivel ${melhor.J} | o mesmo grafo so contando: nivel ${velha.J} | arestas ${g.reduce((s, x) => s + x, 0) / 2} | grau ${Math.min(...g)}..${Math.max(...g)} | ${Am.flatMap((l, i) => l.map((x, j) => x && i < j ? i + "-" + j : null)).filter(Boolean).join(" ")}`); }
// (4) construção contra a regra: junção de t cópias do grafo de Grötzsch (11 vértices, sem triângulo, precisa de
//     4 cores). Na junção, toda cópia liga em todas as outras: ω = 2t e χ = 4t. Cada vizinhança ainda carrega cópias
//     inteiras, então as cores locais ficam acima do clique local. Rodar só esta parte: node ... construcao
function grotzsch() { const A = Array.from({ length: 11 }, () => Array(11).fill(0)), e = (a, b) => { A[a][b] = A[b][a] = 1; };
  for (let i = 0; i < 5; i++) { e(i, (i + 1) % 5); e(5 + i, (i + 1) % 5); e(5 + i, (i + 4) % 5); e(5 + i, 10); } return A; }
function juncao(t) { const H = grotzsch(), n = 11 * t; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => Math.floor(i / 11) !== Math.floor(j / 11) ? 1 : H[i % 11][j % 11])); }
for (const t of [1, 2, 3]) { const A = juncao(t), t0 = performance.now(), v = nivel(A, false), c = nivel(A, true);
  console.log(`CONSTRUCAO | juncao de ${t} Grotzsch | n=${A.length} | ω=${c.w} | cores do grafo ${dsatur(A, [...Array(A.length).keys()])} | so contar: nivel ${v.J} | cores+descascar: nivel ${c.J} | ms ${(performance.now() - t0).toFixed(0)}`); }
