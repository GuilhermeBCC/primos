// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.contagem-inferior
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Hipótese do Guilherme (2026-11-02), foco no gargalo "provar que não existe um maior":
// "a contagem de cliques inferiores já nos diz se pode ou não ter um clique superior".
// Um K_m tem C(m,j) cliques de tamanho j dentro. Então, para existir K_m, é preciso ter cliques inferiores
// suficientes. Duas versões:
// (G) GLOBAL: só os totais c_j (quantos j-cliques o grafo tem). Teste: os totais (c_1..c_k) decidem se existe
//     K_{k+1}? Varre TODOS os grafos de 7 vértices (2^21) e procura dois grafos com os mesmos totais, um com
//     K_{k+1} e outro sem. Também mede quantas vezes a condição necessária c_j >= C(k+1, j) prova "não".
// (L) LOCAL: a mesma conta, mas por peça e repetida até parar ("descascar"):
//     L1 vértice vivo só se está em >= m-1 arestas vivas            (núcleo, k-core)
//     L2 + aresta viva só se está em >= m-2 triângulos vivos         (k-truss)
//     L3 + triângulo vivo só se está em >= m-3 K_4 vivos
//     Se tudo morre, "não existe K_m" está provado. Conferência de que nunca mata um clique que existe: em m = ω
//     sempre sobra alguém (o script para com erro se não sobrar). Compara com o limite por cores (DSATUR) em m = ω+1.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
// ---------- (G) global, todos os grafos de 7 vértices ----------
const n7 = 7, pares = []; for (let i = 0; i < n7; i++) for (let j = i + 1; j < n7; j++) pares.push([i, j]);
const em = new Int32Array(1 << n7), tam = new Int32Array(1 << n7);
for (let S = 0; S < 1 << n7; S++) { tam[S] = S.toString(2).split("1").length - 1; pares.forEach(([a, b], i) => { if ((S >> a & 1) && (S >> b & 1)) em[S] |= 1 << i; }); }
const grupos = new Map(); let provaNecessaria = [0, 0, 0, 0, 0, 0], semSuperior = [0, 0, 0, 0, 0, 0];
const exemplo = {};
for (let g = 0; g < 1 << pares.length; g++) {
  const c = new Int32Array(n7 + 1); for (let S = 1; S < 1 << n7; S++) if ((g & em[S]) === em[S]) c[tam[S]]++;
  for (let k = 2; k <= 5; k++) { const tem = c[k + 1] > 0, chave = k + "|" + Array.from(c.slice(1, k + 1)).join(","); const ant = grupos.get(chave);
    if (ant === undefined) grupos.set(chave, tem ? 1 : 2); else if (ant !== 3 && ant !== (tem ? 1 : 2)) { grupos.set(chave, 3); if (!exemplo[k]) exemplo[k] = chave; }
    if (!tem) { semSuperior[k]++; let falta = false; for (let j = 1; j <= k; j++) if (c[j] < binom(k + 1, j)) falta = true; if (falta) provaNecessaria[k]++; } } }
for (let k = 2; k <= 5; k++) { let tot = 0, mist = 0; for (const [ch, v] of grupos) if (ch.startsWith(k + "|")) { tot++; if (v === 3) mist++; }
  console.log(`GLOBAL 7v | totais c_1..c_${k} decidem K_${k + 1}? | vetores de totais distintos ${tot} | vetores ambiguos (um grafo com, outro sem) ${mist} | ex: ${exemplo[k] ? exemplo[k].split("|")[1] : "-"} | grafos sem K_${k + 1}: ${semSuperior[k]}, provados pela condicao c_j >= C(${k + 1},j): ${provaNecessaria[k]}`); }
// ---------- (L) local: descascar ----------
function descascar(A, m, nivel) { const n = A.length; const V = new Uint8Array(n).fill(1); const E = A.map(l => Uint8Array.from(l)); const T = new Map(); const ch = (a, b, c) => { const s = [a, b, c].sort((x, y) => x - y); return (s[0] * n + s[1]) * n + s[2]; };
  if (nivel >= 3) for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (E[a][b]) for (let c = b + 1; c < n; c++) if (E[a][c] && E[b][c]) T.set(ch(a, b, c), 1);
  const triVivo = (a, b, c) => V[a] && V[b] && V[c] && E[a][b] && E[a][c] && E[b][c] && (nivel < 3 || T.get(ch(a, b, c)) === 1);
  let mudou = true, rodadas = 0;
  while (mudou) { mudou = false; rodadas++;
    if (nivel >= 3) for (const [k, vivo] of T) if (vivo) { const c = k % n, b = Math.floor(k / n) % n, a = Math.floor(k / n / n); let s = 0;
      for (let w = 0; w < n && s < m - 3; w++) if (w !== a && w !== b && w !== c && triVivo(a, b, w) && triVivo(a, c, w) && triVivo(b, c, w)) s++;
      if (s < m - 3 || !triVivo(a, b, c)) { T.set(k, 0); mudou = true; } }
    if (nivel >= 2) for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (E[a][b]) { let s = 0; for (let w = 0; w < n && s < m - 2; w++) if (w !== a && w !== b && triVivo(a, b, w)) s++; if (s < m - 2) { E[a][b] = E[b][a] = 0; mudou = true; } }
    for (let a = 0; a < n; a++) if (V[a]) { let s = 0; for (let w = 0; w < n; w++) if (V[w] && E[a][w]) s++; if (s < m - 1) { V[a] = 0; for (let w = 0; w < n; w++) E[a][w] = E[w][a] = 0; mudou = true; } } }
  return { vivos: V.reduce((s, x) => s + x, 0), rodadas }; }
function dsatur(A) { const n = A.length, cor = Array(n).fill(-1); let k = 0; for (let p = 0; p < n; p++) { let v = -1, bs = -1, bg = -1; for (let u = 0; u < n; u++) if (cor[u] < 0) { const s = new Set(); let g = 0; for (let w = 0; w < n; w++) if (A[u][w]) { g++; if (cor[w] >= 0) s.add(cor[w]); } if (s.size > bs || (s.size === bs && g > bg)) { bs = s.size; bg = g; v = u; } }
  const s = new Set(); for (let w = 0; w < n; w++) if (A[v][w] && cor[w] >= 0) s.add(cor[w]); let c = 0; while (s.has(c)) c++; cor[v] = c; k = Math.max(k, c + 1); } return k; }
function omega(A) { const n = A.length; let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, [...Array(n).keys()]); return best; }
// todos os grafos de 7 vértices, 1 em cada 16: quantos têm "não existe K_{ω+1}" provado por cada método
{ const prova = { L1: 0, L2: 0, L3: 0, cores: 0 }; let tot = 0;
  for (let g = 0; g < 1 << pares.length; g += 16) { const A = Array.from({ length: n7 }, () => Array(n7).fill(0)); pares.forEach(([a, b], i) => { if (g >> i & 1) A[a][b] = A[b][a] = 1; });
    const w = omega(A), m = w + 1; tot++; if (w >= 1 && descascar(A, w, 3).vivos === 0) throw new Error("descascar matou um K_ω que existe"); for (const L of [1, 2, 3]) if (descascar(A, m, L).vivos === 0) prova["L" + L]++; if (dsatur(A) === w) prova.cores++; }
  console.log(`LOCAL 7v | 1 em cada 16 grafos (${tot}) | "nao existe K_(ω+1)" provado | L1 nucleo ${prova.L1} | L2 +arestas ${prova.L2} | L3 +triangulos ${prova.L3} | cores DSATUR ${prova.cores}`); }
const r = rng(101);
function grafo(n, q, pl) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1;
  const vs = [...Array(n).keys()].sort(() => r() - 0.5).slice(0, pl); for (const a of vs) for (const b of vs) if (a !== b) A[a][b] = 1; return A; }
function moonMoser(n) { return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i !== j && Math.floor(i / 3) !== Math.floor(j / 3) ? 1 : 0)); }
console.log("CASO | grafo | ω | m = ω+1 | vivos depois de L1 / L2 / L3 (0 = provado) | ms L3 | cores DSATUR");
for (const [nome, A] of [["G(30,0.3)", grafo(30, 0.3, 0)], ["G(30,0.5)", grafo(30, 0.5, 0)], ["G(30,0.9)", grafo(30, 0.9, 0)], ["G(60,0.2)", grafo(60, 0.2, 0)], ["G(60,0.5)", grafo(60, 0.5, 0)], ["G(60,0.3)+K12", grafo(60, 0.3, 12)], ["G(60,0.9)", grafo(60, 0.9, 0)], ["Moon-Moser 30", moonMoser(30)]]) {
  if (descascar(A, omega(A), 3).vivos === 0) throw new Error("descascar matou um K_ω que existe");
  const w = omega(A), m = w + 1, v = [1, 2, 3].map(L => descascar(A, m, L).vivos); const t0 = performance.now(); descascar(A, m, 3); const ms = performance.now() - t0;
  console.log(`CASO | ${nome} | ${w} | ${m} | ${v.join(" / ")} | ${ms.toFixed(1)} | ${dsatur(A)}`); }
