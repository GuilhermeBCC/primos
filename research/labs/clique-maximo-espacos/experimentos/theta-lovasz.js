// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.theta-lovasz
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02): testar o theta de Lovász como a próxima regra da fábrica de piores casos,
// contra a junção de grafos de Grötzsch que derrotou a regra cores + descascar (nao-cores-descascar.js).
// Teto usado [relato: forma de memória, NÃO LIDO]: ω(G) <= ϑ(Ḡ) = min λ_max(M) sobre matrizes simétricas M com
// M_ii = 1, M_ij = 1 nas arestas de G e M_ij livre nas não-arestas. QUALQUER escolha das entradas livres dá um teto
// válido (é o mínimo que é ϑ), então otimizar mal só enfraquece o teto, nunca o torna errado.
// λ_max é calculado por Jacobi (autovalores exatos até ~1e-12); as entradas livres descem pelo subgradiente, passo 0.2·n/√it,
// 2 v_i v_j (v = autovetor do maior autovalor). Conferências: ϑ(C5) = √5 ≈ 2.236 [relato]; teto >= ω em grafos
// sorteados; a regra local nunca mata um K_ω que existe.
// Regra local (igual à de nao-cores-descascar.js com ϑ no lugar das cores): no nível J, a peça S de tamanho i
// fica viva só se floor(teto ϑ do conjunto W das suas extensões vivas) >= m - i.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function jacobi(M) { const n = M.length, a = M.map(l => [...l]), V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  for (let sw = 0; sw < 60; sw++) { let off = 0; for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += a[p][q] * a[p][q]; if (off < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (Math.abs(a[p][q]) < 1e-15) continue; const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; } } }
  let im = 0; for (let i = 1; i < n; i++) if (a[i][i] > a[im][im]) im = i; return [a[im][im], V.map(l => l[im])]; }
// teto de ω(G[V]) pelo theta; devolve o melhor λ_max achado (sempre >= ϑ >= ω)
function teto(A, V, iters = 600) { const n = V.length; if (n <= 1) return n; const livres = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!A[V[i]][V[j]]) livres.push([i, j]);
  const M = Array.from({ length: n }, () => Array(n).fill(1)); for (const [i, j] of livres) M[i][j] = M[j][i] = 0;
  let melhor = Infinity; if (!livres.length) return n;
  for (let it = 1; it <= iters; it++) { const [lam, v] = jacobi(M); if (lam < melhor) melhor = lam; const passo = 0.2 * n / Math.sqrt(it); for (const [i, j] of livres) { M[i][j] -= passo * v[i] * v[j]; M[j][i] = M[i][j]; } }
  return melhor; }
function omega(A, V0) { let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0 || [...Array(A.length).keys()]); return best; }
function dsatur(A, V) { const cor = new Map(); let k = 0; for (let p = 0; p < V.length; p++) { let v = -1, bs = -1, bg = -1; for (const u of V) if (!cor.has(u)) { const s = new Set(); let g = 0; for (const w of V) if (A[u][w]) { g++; if (cor.has(w)) s.add(cor.get(w)); } if (s.size > bs || (s.size === bs && g > bg)) { bs = s.size; bg = g; v = u; } }
  const s = new Set(); for (const w of V) if (A[v][w] && cor.has(w)) s.add(cor.get(w)); let c = 0; while (s.has(c)) c++; cor.set(v, c); k = Math.max(k, c + 1); } return k; }
const EPS = 1e-6, chao = x => Math.floor(x + EPS);
function cliquesAte(A, J) { const n = A.length, niveis = [null, [...Array(n).keys()].map(v => [v])]; for (let i = 2; i <= J; i++) { const prox = []; for (const S of niveis[i - 1]) for (let w = S[S.length - 1] + 1; w < n; w++) { let ok = true; for (const u of S) if (!A[u][w]) { ok = false; break; } if (ok) prox.push([...S, w]); } niveis.push(prox); } return niveis; }
function descascar(A, m, J, niveis, limite) { const n = A.length, vivo = [null]; for (let i = 1; i <= J; i++) vivo.push(new Set(niveis[i].map(S => S.join(","))));
  const chave = arr => arr.slice().sort((a, b) => a - b).join(","); const memo = new Map();
  let mudou = true; while (mudou) { mudou = false;
    for (let i = J; i >= 1; i--) for (const k of [...vivo[i]]) { const S = k.split(",").map(Number), W = [];
      for (let w = 0; w < n; w++) { if (S.includes(w)) continue; let adj = true; for (const u of S) if (!A[u][w]) { adj = false; break; } if (!adj) continue;
        if (i < J) { if (vivo[i + 1].has(chave([...S, w]))) W.push(w); } else { let todos = true; for (let x = 0; x < S.length && todos; x++) if (!vivo[J].has(chave([...S.filter((_, y) => y !== x), w]))) todos = false; if (todos) W.push(w); } }
      let s = W.length; if (s >= m - i) { const kw = W.join(","); if (!memo.has(kw)) memo.set(kw, limite(A, W)); s = memo.get(kw); }
      if (s < m - i) { vivo[i].delete(k); mudou = true; } } }
  return vivo[1].size; }
function nivel(A, limite) { const n = A.length, w = omega(A); if (limite(A, [...Array(n).keys()]) <= w) return { w, J: 0 }; const niv = cliquesAte(A, w);
  for (let J = 1; J <= w; J++) if (descascar(A, w + 1, J, niv, limite) === 0) { if (descascar(A, w, J, niv, limite) === 0) throw new Error("matou um K_ω que existe"); return { w, J }; } throw new Error("nivel ω nao provou"); }
const limCores = (A, W) => dsatur(A, W), limTheta = (A, W) => chao(teto(A, W));
// conferências
const C5 = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => +((j - i + 5) % 5 === 1 || (i - j + 5) % 5 === 1)));
console.log(`CONFERENCIA | teto theta do C5 = ${teto(C5, [0, 1, 2, 3, 4], 2000).toFixed(4)} (esperado √5 = ${Math.sqrt(5).toFixed(4)}, relato)`);
{ const r = rng(151); let ok = 0; for (let t = 0; t < 40; t++) { const n = 8 + t % 5, A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.6) A[i][j] = A[j][i] = 1; const V = [...Array(n).keys()]; if (teto(A, V) >= omega(A) - EPS) ok++; }
  console.log(`CONFERENCIA | teto theta >= ω em grafos sorteados de 8 a 12 vertices | ${ok}/40`); }
function grotzsch() { const A = Array.from({ length: 11 }, () => Array(11).fill(0)), e = (a, b) => { A[a][b] = A[b][a] = 1; }; for (let i = 0; i < 5; i++) { e(i, (i + 1) % 5); e(5 + i, (i + 1) % 5); e(5 + i, (i + 4) % 5); e(5 + i, 10); } return A; }
function juncao(t) { const H = grotzsch(), n = 11 * t; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => Math.floor(i / 11) !== Math.floor(j / 11) ? 1 : H[i % 11][j % 11])); }
console.log("CASO | grafo | n | ω | cores (DSATUR) | teto theta | nivel cores+descascar | nivel theta+descascar | ms theta+descascar");
for (const t of [1, 2, 3]) { const A = juncao(t), V = [...Array(A.length).keys()], t0 = performance.now(), th = nivel(A, limTheta), ms = performance.now() - t0, co = nivel(A, limCores);
  console.log(`CASO | juncao de ${t} Grotzsch | ${A.length} | ${th.w} | ${dsatur(A, V)} | ${teto(A, V).toFixed(3)} | ${co.J} | ${th.J} | ${ms.toFixed(0)}`); }
// fábrica de piores casos contra theta + descascar
const r = rng(157);
for (const n of [8, 10, 12]) { let melhor = null;
  for (let rep = 0; rep < 3; rep++) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.5 + 0.15 * rep) A[i][j] = A[j][i] = 1;
    let R = nivel(A, limTheta); const nota = R => R.J * 100 + R.w;
    for (let it = 0; it < 150; it++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; A[i][j] = A[j][i] = 1 - A[i][j]; const R2 = nivel(A, limTheta); if (nota(R2) >= nota(R)) R = R2; else A[i][j] = A[j][i] = 1 - A[i][j]; }
    if (!melhor || nota(R) > nota(melhor)) melhor = R; }
  console.log(`FABRICA | n=${n} | pior contra theta+descascar (busca curta, 3 x 150 trocas): ω=${melhor.w}, nivel ${melhor.J}`); }
