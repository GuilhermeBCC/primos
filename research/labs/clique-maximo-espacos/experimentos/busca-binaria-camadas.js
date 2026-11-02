// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.busca-binaria-camadas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): os modos diretos (F: todas as arestas do grupo; B: apagar pelas ausentes)
// vão de G a qualquer camada sem passar pelas de baixo. Isso faz deles o melhor modo para a busca binária
// nas camadas (pergunta no meio; sim -> sobe, não -> desce; desenho da §28 do relatório)?
// Custo = leituras de luz para montar o número de cada camada perguntada (sem parar cedo):
//   F: C(n,k) * C(k,2)      B: C(n,k) * (arestas ausentes)      escada com C: soma_{k=3..w+1} C(n,k) * 3
// Também mede a versão com parada cedo: "sim" para na primeira luz acesa; "não" lê a camada inteira.
// Parte 1 é fórmula (só depende de n, ω e do número de ausentes); parte 2 roda em grafos reais e confere ω.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
function perguntasBinarias(n, w) { const q = []; let lo = 1, hi = n; while (lo < hi) { const m = Math.ceil((lo + hi) / 2); q.push([m, m <= w]); if (m <= w) lo = m; else hi = m - 1; } return q; }
const fmt = x => x >= 1e6 ? x.toExponential(2) : String(x);

console.log("PARTE 1 (formula, sem parada cedo) | n | w | ausentes | perguntas binarias | maior camada perguntada C(n,k) | binaria F | binaria B | escada C ate w+1 | binaria F / escada C");
for (const [n, w, aus] of [[20, 5, 95], [20, 12, 20], [30, 7, 218], [30, 20, 44], [40, 8, 390], [40, 28, 78]]) {
  const q = perguntasBinarias(n, w); let F = 0, B = 0, maior = 0;
  for (const [k] of q) { const c = binom(n, k); maior = Math.max(maior, c); F += c * binom(k, 2); B += c * aus; }
  let esc = 0; for (let k = 3; k <= Math.min(w + 1, n); k++) esc += 3 * binom(n, k);
  console.log(`PARTE 1 | ${n} | ${w} | ${aus} | ${q.map(([k, s]) => "K" + k + (s ? " sim" : " nao")).join(", ")} | ${fmt(maior)} | ${fmt(F)} | ${fmt(B)} | ${fmt(esc)} | ${(F / esc).toFixed(1)}`);
}

// PARTE 2: grafos reais, com parada cedo no "sim"
function conjuntosIter(n, k, f) { const S = Array.from({ length: k }, (_, i) => i); for (;;) { if (f(S) === false) return false; let i = k - 1; while (i >= 0 && S[i] === n - k + i) i--; if (i < 0) return true; S[i]++; for (let j = i + 1; j < k; j++) S[j] = S[j - 1] + 1; } }
function grafo(n, q, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1; return A; }
// pergunta "existe K_k?" pelo modo F, lendo luz por luz; devolve [resposta, leituras]
function existeF(A, n, k) { let lidas = 0, achou = false; conjuntosIter(n, k, S => { let ok = true; for (let i = 0; i < k && ok; i++) for (let j = i + 1; j < k; j++) { lidas++; if (!A[S[i]][S[j]]) { ok = false; break; } } if (ok) { achou = true; return false; } }); return [achou, lidas]; }
// escada pelo modo D com parada: monta L_k só a partir das luzes acesas de L_{k-1} (lista de cliques)
function escada(A, n) { let L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) L.push([i, j]); let lidas = 0, w = L.length ? 2 : 1;
  while (L.length) { const prox = []; for (const S of L) for (let v = S[S.length - 1] + 1; v < n; v++) { let ok = true; for (const u of S) { lidas++; if (!A[u][v]) { ok = false; break; } } if (ok) prox.push([...S, v]); } if (prox.length) w++; L = prox; } return [w, lidas]; }
const r = rng(41);
console.log("PARTE 2 (grafos reais, F com parada cedo no sim) | grafo | w | perguntas (camada resposta leituras) | binaria F total | escada (so cliques que existem) | binaria / escada");
for (const [n, q] of [[16, 0.5], [16, 0.9], [20, 0.5], [20, 0.8], [24, 0.5], [24, 0.85]]) {
  const A = grafo(n, q, r); const [w, le] = escada(A, n);
  let lo = 1, hi = n, tot = 0; const log = [];
  while (lo < hi) { const m = Math.ceil((lo + hi) / 2); const [s, l] = existeF(A, n, m); tot += l; log.push(`K${m} ${s ? "sim" : "nao"} ${l}`); if (s) lo = m; else hi = m - 1; }
  console.log(`PARTE 2 | G(${n},${q}) | ${w}${lo === w ? "" : " (ERRO: binaria deu " + lo + ")"} | ${log.join(", ")} | ${tot} | ${le} | ${(tot / le).toFixed(1)}`);
}
