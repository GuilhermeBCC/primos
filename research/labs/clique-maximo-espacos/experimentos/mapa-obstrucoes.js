// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.mapa-obstrucoes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): cercar o clique máximo procurando padrões, a partir de claims-certas-2026-11-03.md.
// Primeiro cerco: em TODOS os grafos de 5, 6 e 7 vértices, qual prova do "não existe K_(ω+1)" basta, em escada:
//   A  cores gulosas (DSATUR) = ω
//   B  senão, menor número de cores (χ exato, por subconjuntos) = ω       — a gulosa errou, a ideia não
//   C  senão (χ > ω, grafo "imperfeito"): cores + descascar nível 1 (nao-cores-descascar.js) prova?
//   D  senão: teto theta de Lovász (theta-lovasz.js), floor(ϑ) = ω?
//   E  nada acima provou
// Padrão testado nos grafos com χ > ω: todos contêm um buraco ímpar induzido (C5, C7) ou o complemento de um
// (C7 complementar; o de C5 é C5)? É o que o teorema forte dos grafos perfeitos diz [NÃO LIDO — de memória].
// Contagem em grafos rotulados (cada desenho com vértices numerados conta uma vez).
const n0 = +(process.argv[2] || 7), modo = process.argv[3] || "completo";
// modo "rapido" (para n = 8): pula o χ exato (B some, os grafos dele caem em C) e roda só n0.
// modo "adversario": busca, de n = 8 a n0, o grafo em que cores + descascar nível 1 deixa mais vértices vivos.
function bits(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
function analisa(n, adj) { const todos = (1 << n) - 1;
  let w = 0; (function rec(R, P) { if (!P) { w = Math.max(w, bits(R)); return; } if (bits(R) + bits(P) <= w) return; let Q = P; while (Q) { const v = 31 - Math.clz32(Q & -Q); Q &= Q - 1; rec(R | 1 << v, P & adj[v] & Q); } })(0, todos);
  const dsat = V => { const cor = new Array(n).fill(-1); let k = 0, rest = V; while (rest) { let v = -1, bs = -1, bg = -1; let Q = rest; while (Q) { const u = 31 - Math.clz32(Q & -Q); Q &= Q - 1; let m = 0; let N = adj[u] & V & ~rest; while (N) { const x = 31 - Math.clz32(N & -N); N &= N - 1; m |= 1 << cor[x]; } const s = bits(m), g = bits(adj[u] & V); if (s > bs || (s === bs && g > bg)) { bs = s; bg = g; v = u; } }
      let m = 0, N = adj[v] & V & ~rest; while (N) { const x = 31 - Math.clz32(N & -N); N &= N - 1; m |= 1 << cor[x]; } let c = 0; while (m >> c & 1) c++; cor[v] = c; k = Math.max(k, c + 1); rest &= ~(1 << v); } return k; };
  return { w, dsat }; }
function chi(n, adj) { const N = 1 << n, ind = new Uint8Array(N); ind[0] = 1; for (let S = 1; S < N; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); ind[S] = ind[R] && !(adj[v] & R) ? 1 : 0; }
  const dp = new Uint8Array(N).fill(99); dp[0] = 0; for (let S = 1; S < N; S++) { const low = S & -S; for (let I = S; I; I = (I - 1) & S) if ((I & low) && ind[I] && dp[S ^ I] + 1 < dp[S]) dp[S] = dp[S ^ I] + 1; } return dp[N - 1]; }
function nivel1(n, adj, w, dsat) { const m = w + 1; let vivo = (1 << n) - 1, mudou = true;
  while (mudou) { mudou = false; for (let v = 0; v < n; v++) if (vivo >> v & 1) { const W = adj[v] & vivo; if (bits(W) < m - 1 || dsat(W) < m - 1) { vivo &= ~(1 << v); mudou = true; } } } return vivo === 0; }
function jacobi(M) { const n = M.length, a = M.map(l => [...l]), V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  for (let sw = 0; sw < 60; sw++) { let off = 0; for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += a[p][q] * a[p][q]; if (off < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (Math.abs(a[p][q]) < 1e-15) continue; const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; } } }
  let im = 0; for (let i = 1; i < n; i++) if (a[i][i] > a[im][im]) im = i; return [a[im][im], V.map(l => l[im])]; }
function teto(n, adj, iters = 800) { const livres = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(adj[i] >> j & 1)) livres.push([i, j]); if (!livres.length) return n;
  const M = Array.from({ length: n }, () => Array(n).fill(1)); for (const [i, j] of livres) M[i][j] = M[j][i] = 0; let melhor = Infinity;
  for (let it = 1; it <= iters; it++) { const [lam, v] = jacobi(M); if (lam < melhor) melhor = lam; const passo = 0.2 * n / Math.sqrt(it); for (const [i, j] of livres) { M[i][j] -= passo * v[i] * v[j]; M[j][i] = M[i][j]; } } return melhor; }
// buraco ímpar induzido (ciclo sem atalho, tamanho 5 ou 7) em G ou no complemento
function temBuracoImpar(n, adj) { const comp = adj.map((a, v) => ((1 << n) - 1) & ~a & ~(1 << v));
  const ciclo = (A, S) => { let ok = true, Q = S; while (Q) { const v = 31 - Math.clz32(Q & -Q); Q &= Q - 1; if (bits(A[v] & S) !== 2) ok = false; } if (!ok) return false; const ini = 31 - Math.clz32(S & -S); let vis = 1 << ini, fila = [ini]; while (fila.length) { const v = fila.pop(); let N = A[v] & S & ~vis; while (N) { const u = 31 - Math.clz32(N & -N); N &= N - 1; vis |= 1 << u; fila.push(u); } } return vis === S; };
  for (let S = 0; S < 1 << n; S++) { const k = bits(S); if (k !== 5 && k !== 7) continue; if (ciclo(adj, S) || ciclo(comp, S)) return true; } return false; }
if (modo === "completo" || modo === "rapido") for (let n = modo === "rapido" ? n0 : 5; n <= n0; n++) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
  const cont = { A: 0, B: 0, C: 0, D: 0, E: 0 }; let imperfeitos = 0, comBuraco = 0, menorE = null, thetaMax = 0;
  for (let g = 0; g < 2 ** pares.length; g++) { const adj = new Array(n).fill(0); pares.forEach(([a, b], i) => { if (g / 2 ** i & 1) { adj[a] |= 1 << b; adj[b] |= 1 << a; } });
    const { w, dsat } = analisa(n, adj); if (dsat((1 << n) - 1) === w) { cont.A++; continue; }
    if (modo !== "rapido") { const x = chi(n, adj); if (x === w) { cont.B++; continue; } imperfeitos++; if (temBuracoImpar(n, adj)) comBuraco++; }
    if (nivel1(n, adj, w, dsat)) { cont.C++; continue; }
    if (modo === "rapido") { imperfeitos++; if (temBuracoImpar(n, adj)) comBuraco++; }
    const t = teto(n, adj); thetaMax = Math.max(thetaMax, t - w); if (Math.floor(t + 1e-6) === w) { cont.D++; continue; }
    cont.E++; if (!menorE) menorE = pares.filter((_, i) => g / 2 ** i & 1).map(p => p.join("-")).join(" "); }
  console.log(`MAPA | n=${n} | ${2 ** pares.length} grafos | A cores gulosas ${cont.A} | B so cores exatas ${cont.B} | C so cores+descascar 1 ${cont.C} | D so theta ${cont.D} | E nada ${cont.E}`);
  console.log(`PADRAO | n=${n} | grafos com χ > ω: ${imperfeitos} | destes, com buraco impar (C5, C7) ou complemento: ${comBuraco} | maior teto theta - ω entre os que chegaram ao theta: ${thetaMax.toFixed(3)}${menorE ? " | primeiro E: " + menorE : ""}`); }
// adversário: maximizar os vértices que sobrevivem a cores + descascar nível 1 (com m = ω+1)
function sobra1(n, adj, w, dsat) { const m = w + 1; let vivo = (1 << n) - 1, mudou = true; while (mudou) { mudou = false; for (let v = 0; v < n; v++) if (vivo >> v & 1) { const W = adj[v] & vivo; if (bits(W) < m - 1 || dsat(W) < m - 1) { vivo &= ~(1 << v); mudou = true; } } } return bits(vivo); }
if (modo === "adversario") { let s = 163; const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let n = 8; n <= n0; n++) { let melhor = -1, Am = null, wm = 0;
    for (let rep = 0; rep < 20; rep++) { const adj = new Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.3 + 0.03 * rep) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
      const nota = () => { const { w, dsat } = analisa(n, adj); return [sobra1(n, adj, w, dsat), w]; }; let [sc] = nota();
      for (let it = 0; it < 4000; it++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; adj[i] ^= 1 << j; adj[j] ^= 1 << i; const [s2] = nota(); if (s2 >= sc) sc = s2; else { adj[i] ^= 1 << j; adj[j] ^= 1 << i; } }
      if (sc > melhor) { melhor = sc; Am = [...adj]; wm = nota()[1]; } }
    const fal = melhor > 0, t = fal ? teto(n, Am) : 0, arestas = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Am[i] >> j & 1) arestas.push(i + "-" + j);
    console.log(`ADVERSARIO | n=${n} | maior sobra de cores+descascar 1: ${melhor} vertices | ω=${wm}${fal ? " | teto theta " + t.toFixed(3) + (Math.floor(t + 1e-6) === wm ? " (theta prova)" : " (theta NAO prova)") + " | buraco impar: " + (temBuracoImpar(n, Am) ? "sim" : "nao") + " | arestas: " + arestas.join(" ") : ""}`); } }
// modo "c5": junção de t ciclos C5 (cada C5: ω = 2, χ = 3). A junção liga toda cópia a todas as outras: ω = 2t, χ = 3t.
// Na vizinhança de um vértice ficam 2 vizinhos soltos + t−1 cópias inteiras: cores 1 + 3(t−1) >= 2t para t >= 2,
// então cores + descascar nível 1 não mata ninguém. Mede: sobra do nível 1 e o teto theta.
if (modo === "c5") for (let t = 1; t <= n0; t++) { const n = 5 * t, adj = new Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const mesma = Math.floor(i / 5) === Math.floor(j / 5), d = Math.abs(i - j); if (!mesma || d === 1 || d === 4) { adj[i] |= 1 << j; adj[j] |= 1 << i; } }
  const { w, dsat } = analisa(n, adj), t0 = performance.now(), th = teto(n, adj, 600);
  console.log(`C5 | juncao de ${t} C5 | n=${n} | ω=${w} | cores ${dsat((1 << n) - 1)} | sobra de cores+descascar 1: ${sobra1(n, adj, w, dsat)} | teto theta ${th.toFixed(3)} ${Math.floor(th + 1e-6) === w ? "(theta prova)" : "(theta NAO prova)"} | ms ${(performance.now() - t0).toFixed(0)}`); }
// modo "juncao": uma junção se desmonta. O complemento da junção fica desconectado, e ω(G) = soma dos ω das partes
// (um clique pega um clique de cada parte, e partes diferentes estão todas ligadas). Então partir pelo complemento
// resolve a junção de C5 exatamente. Teste do próximo pior caso: tirar r arestas entre cópias (o complemento volta a
// ser conexo, a decomposição não se aplica) e ver se ω, as cores, o nível 1 e o theta mudam.
if (modo === "juncao") { let s = 167; const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const t = 5, n = 5 * t;
  for (const tirar of [0, 1, 3, 10, 30]) { const adj = new Array(n).fill(0); const cruz = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const mesma = Math.floor(i / 5) === Math.floor(j / 5), d = Math.abs(i - j); if (!mesma || d === 1 || d === 4) { adj[i] |= 1 << j; adj[j] |= 1 << i; if (!mesma) cruz.push([i, j]); } }
    for (let k = 0; k < tirar; k++) { const idx = Math.floor(r() * cruz.length), [i, j] = cruz.splice(idx, 1)[0]; adj[i] &= ~(1 << j); adj[j] &= ~(1 << i); }
    const comp = adj.map((a, v) => ((1 << n) - 1) & ~a & ~(1 << v)); let vis = 1, fila = [0]; while (fila.length) { const v = fila.pop(); let N = comp[v] & ~vis; while (N) { const u = 31 - Math.clz32(N & -N); N &= N - 1; vis |= 1 << u; fila.push(u); } }
    const { w, dsat } = analisa(n, adj), th = teto(n, adj, 600);
    console.log(`JUNCAO | 5 C5, tirando ${tirar} arestas entre copias | complemento ${vis === (1 << n) - 1 ? "conexo (nao desmonta)" : "desconexo (desmonta)"} | ω=${w} | cores ${dsat((1 << n) - 1)} | sobra cores+descascar 1: ${sobra1(n, adj, w, dsat)} | teto theta ${th.toFixed(3)} ${Math.floor(th + 1e-6) === w ? "(prova)" : "(NAO prova)"}`); } }
