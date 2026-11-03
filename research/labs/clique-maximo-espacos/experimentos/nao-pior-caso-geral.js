// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.nao-pior-caso-geral
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02): "sem Paley, apenas grafos gerais". Critério do lab: pior caso sobre todos os
// grafos de cada n (exaustivo em n pequeno, busca adversarial em n maior), não famílias escolhidas.
// Pergunta: para provar "não existe K_(ω+1)" contando cliques inferiores peça por peça (descascar-niveis.js),
// qual é o MAIOR nível J que algum grafo de n vértices exige? Nível J custa ~n^J; J = ω é a força bruta.
// (1) exaustivo: todos os grafos de 5 e 6 vértices.
// (2) adversarial: n = 8..14, subida de encosta trocando uma aresta por vez, maximizando (J, depois ω).
//     Nada de família pronta: começa de grafos sorteados.
// Para cada pior grafo achado, mostra n, ω, J, arestas, menor e maior grau, e se tem simetria (giro que
// preserva arestas, procurado por força bruta só em n <= 9 — "?" acima disso).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cliquesAte(A, J) { const n = A.length, niveis = [null, [...Array(n).keys()].map(v => [v])];
  for (let i = 2; i <= J; i++) { const prox = []; for (const S of niveis[i - 1]) for (let w = S[S.length - 1] + 1; w < n; w++) { let ok = true; for (const u of S) if (!A[u][w]) { ok = false; break; } if (ok) prox.push([...S, w]); } niveis.push(prox); } return niveis; }
function descascar(A, m, J, niveis) { const n = A.length, vivo = [null]; for (let i = 1; i <= J; i++) vivo.push(new Set(niveis[i].map(S => S.join(","))));
  const chave = arr => arr.slice().sort((a, b) => a - b).join(",");
  let mudou = true; while (mudou) { mudou = false;
    for (let i = J; i >= 1; i--) for (const k of [...vivo[i]]) { const S = k.split(",").map(Number); let s = 0;
      for (let w = 0; w < n && s < m - i; w++) { if (S.includes(w)) continue; let adj = true; for (const u of S) if (!A[u][w]) { adj = false; break; } if (!adj) continue;
        if (i < J) { if (vivo[i + 1].has(chave([...S, w]))) s++; } else { let todos = true; for (let x = 0; x < S.length && todos; x++) if (!vivo[J].has(chave([...S.filter((_, y) => y !== x), w]))) todos = false; if (todos) s++; } }
      if (s < m - i) { vivo[i].delete(k); mudou = true; } } }
  return vivo[1].size; }
function omega(A) { const n = A.length; let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, [...Array(n).keys()]); return best; }
function nivel(A) { const w = omega(A); if (w <= 1) return { w, J: w }; const niv = cliquesAte(A, w); for (let J = 1; J <= w; J++) if (descascar(A, w + 1, J, niv) === 0) return { w, J }; throw new Error("nível ω não provou"); }
function simetrico(A) { const n = A.length; if (n > 9) return "?"; const p = [...Array(n).keys()]; let achou = false;
  (function rec(i, usado) { if (achou) return; if (i === n) { if (p.some((x, j) => x !== j)) achou = true; return; } for (let v = 0; v < n && !achou; v++) if (!usado[v]) { let ok = true; for (let j = 0; j < i; j++) if (A[i][j] !== A[v][p[j]]) { ok = false; break; } if (ok) { p[i] = v; usado[v] = 1; rec(i + 1, usado); usado[v] = 0; } } })(0, new Uint8Array(n)); return achou ? "sim" : "nao"; }
const desc = (A, R) => { const g = A.map(l => l.reduce((s, x) => s + x, 0)); return `ω=${R.w} | J=${R.J} | arestas ${g.reduce((s, x) => s + x, 0) / 2} | grau ${Math.min(...g)}..${Math.max(...g)} | simetria ${simetrico(A)}`; };
// (1) exaustivo
for (const n of [5, 6]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]); let pior = null, A0 = null, pioresJw = 0, tot = 0;
  for (let g = 0; g < 1 << pares.length; g++) { const A = Array.from({ length: n }, () => Array(n).fill(0)); pares.forEach(([a, b], i) => { if (g >> i & 1) A[a][b] = A[b][a] = 1; }); const R = nivel(A); tot++;
    if (R.w >= 2 && R.J === R.w) pioresJw++; if (!pior || R.J > pior.J || (R.J === pior.J && R.w > pior.w)) { pior = R; A0 = A; } }
  console.log(`EXAUSTIVO | n=${n} | ${tot} grafos | pior: ${desc(A0, pior)} | grafos com ω>=2 que exigem J=ω: ${pioresJw}`); }
// (2) adversarial
const r = rng(131);
for (const n of [8, 10, 12, 14]) { let melhor = null, Am = null;
  for (let rep = 0; rep < 6; rep++) { const q = 0.4 + 0.1 * rep; let A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
    let R = nivel(A); const nota = R => R.J * 100 + R.w;
    for (let it = 0; it < (n <= 10 ? 1500 : 600); it++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; A[i][j] = A[j][i] = 1 - A[i][j]; const R2 = nivel(A); if (nota(R2) >= nota(R)) R = R2; else A[i][j] = A[j][i] = 1 - A[i][j]; }
    if (!melhor || nota(R) > nota(melhor)) { melhor = R; Am = A.map(l => [...l]); } }
  console.log(`ADVERSARIAL | n=${n} | pior achado: ${desc(Am, melhor)} | arestas: ${Am.flatMap((l, i) => l.map((x, j) => x && i < j ? i + "-" + j : null)).filter(Boolean).join(" ")}`); }
