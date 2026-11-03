// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pecas-sobrepostos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): testar a regra "menor dos dois" (claims-certas-2026-11-03.md §9) contra grafos com
// buracos ímpares sobrepostos, que nenhuma partição em peças consegue separar.
// Regra testada: teto = menor entre "peças pela cor" e "peças pelos buracos" (pecas-pequenas.js, pecas-buracos.js);
// as duas rodam sempre. Nível 1: vértice morre se esse teto na vizinhança viva der < m - 1.
// Construções (todas com ω conhecido pela ramificação exata):
//   - C5[K_s] e C7[K_s]: cada vértice do ciclo vira um clique de s vértices; buracos sobrepostos em toda parte;
//   - complemento do C7 (antiburaco: ω = 3, χ = 4) e junções dele;
//   - junção de C5[K_2] com antiburacos; e grafos sorteados de 20 a 40 vértices;
// e a fábrica de piores casos contra o "menor dos dois", n = 12 a 22.
// Segunda rodada (mesmo dia): as junções de antiburacos resistiram, então entra um terceiro teto, "peças por
// buracos e antiburacos": antiburaco de 2k+1 vértices (buraco no complemento, tamanhos 7 e 9) vira peça com ω = k.
// O menor dos três é o teto da linha ANTI.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function omega(A, V0) { let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0); return best; }
function dsatur(A, V) { const cor = new Map(); let k = 0; for (let p = 0; p < V.length; p++) { let v = -1, bs = -1, bg = -1; for (const u of V) if (!cor.has(u)) { const s = new Set(); let g = 0; for (const w of V) if (A[u][w]) { g++; if (cor.has(w)) s.add(cor.get(w)); } if (s.size > bs || (s.size === bs && g > bg)) { bs = s.size; bg = g; v = u; } }
  const s = new Set(); for (const w of V) if (A[v][w] && cor.has(w)) s.add(cor.get(w)); let c = 0; while (s.has(c)) c++; cor.set(v, c); k = Math.max(k, c + 1); }
  const cl = Array.from({ length: k }, () => []); for (const [v, c] of cor) cl[c].push(v); return cl; }
const MAXP = 16;
// buracos ímpares induzidos de tamanho 5 e 7 dentro de V (caminhos induzidos que fecham)
function buracos(A, V, tamanhos = [5, 7], limite = 20000) { const emV = new Set(V), achados = [], vistos = new Set();
  for (const L of tamanhos) { for (const a of V) { const cam = [a];
      (function ext() { if (achados.length >= limite) return; const u = cam[cam.length - 1];
        if (cam.length === L) { if (A[u][a]) { const k = [...cam].sort((x, y) => x - y).join(","); if (!vistos.has(k)) { vistos.add(k); achados.push([...cam]); } } return; }
        for (const w of V) { if (w <= a || cam.includes(w) || !A[u][w]) continue; let ok = true; for (let i = 0; i < cam.length - 1; i++) if (A[cam[i]][w] && !(i === 0 && cam.length === L - 1)) { ok = false; break; } if (!ok) continue; cam.push(w); ext(); cam.pop(); } })(); } }
  return achados; }
function pecasBuracos(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const H = buracos(A, V), toca = new Map();
  for (const h of H) for (const v of h) toca.set(v, (toca.get(v) || 0) + 1);
  H.sort((x, y) => x.reduce((s, v) => s + toca.get(v), 0) - y.reduce((s, v) => s + toca.get(v), 0));
  const usado = new Set(), P = []; for (const h of H) if (h.every(v => !usado.has(v))) { h.forEach(v => usado.add(v)); P.push({ v: h, w: 2 }); }
  const resto = V.filter(v => !usado.has(v)); for (const c of (resto.length ? dsatur(A, resto) : [])) P.push({ v: c, w: 1 });
  return juntar(A, P); }
function pecas(A, V) { if (!V.length) return { teto: 0, pecas: [] }; return juntar(A, dsatur(A, V).map(c => ({ v: c, w: 1 }))); }
function juntar(A, P) {
  let mudou = true; while (mudou) { mudou = false;
    for (let a = 0; a < P.length && !mudou; a++) for (let b = a + 1; b < P.length && !mudou; b++) {
      const ab = [...P[a].v, ...P[b].v]; if (ab.length <= MAXP) { const w = omega(A, ab); if (w < P[a].w + P[b].w) { P[a] = { v: ab, w }; P.splice(b, 1); mudou = true; break; } }
      for (let c = b + 1; c < P.length; c++) { const abc = [...ab, ...P[c].v]; if (abc.length > MAXP) continue; const w = omega(A, abc); if (w < P[a].w + P[b].w + P[c].w) { P[a] = { v: abc, w }; P.splice(c, 1); P.splice(b, 1); mudou = true; break; } } } }
  return { teto: P.reduce((s, p) => s + p.w, 0), pecas: P }; }
// nível 1 com um teto qualquer na vizinhança
function sobra1(A, m, teto) { const n = A.length; const vivo = new Set([...Array(n).keys()]); let mudou = true;
  while (mudou) { mudou = false; for (const v of [...vivo]) { const W = [...vivo].filter(u => A[v][u]); if (W.length < m - 1 || teto(A, W) < m - 1) { vivo.delete(v); mudou = true; } } } return vivo.size; }
const tCores = (A, W) => dsatur(A, W).length, tPecas = (A, W) => pecas(A, W).teto, tBuracos = (A, W) => pecasBuracos(A, W).teto;
function juncao(base, t) { const b = base.length, n = b * t; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : Math.floor(i / b) !== Math.floor(j / b) ? 1 : base[i % b][j % b])); }
const C5 = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => +(Math.abs(i - j) === 1 || Math.abs(i - j) === 4)));
function grotzsch() { const A = Array.from({ length: 11 }, () => Array(11).fill(0)), e = (a, b) => { A[a][b] = A[b][a] = 1; }; for (let i = 0; i < 5; i++) { e(i, (i + 1) % 5); e(5 + i, (i + 1) % 5); e(5 + i, (i + 4) % 5); e(5 + i, 10); } return A; }
function perturba(A, tirar, base, r) { const B = A.map(l => [...l]), cruz = []; for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) if (B[i][j] && Math.floor(i / base) !== Math.floor(j / base)) cruz.push([i, j]);
  for (let k = 0; k < tirar; k++) { const [i, j] = cruz.splice(Math.floor(r() * cruz.length), 1)[0]; B[i][j] = B[j][i] = 0; } return B; }
function sorteado(n, q, r) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < q) A[i][j] = A[j][i] = 1; return A; }
const tMin = (A, W) => Math.min(tPecas(A, W), tBuracos(A, W));
function blowup(base, s) { const b = base.length, n = b * s; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : Math.floor(i / s) === Math.floor(j / s) ? 1 : base[Math.floor(i / s)][Math.floor(j / s)])); }
const ciclo = k => Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => +(Math.abs(i - j) === 1 || Math.abs(i - j) === k - 1)));
const comp = A => A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x));
function juntaVarios(...Gs) { const n = Gs.reduce((s, g) => s + g.length, 0), A = Array.from({ length: n }, () => Array(n).fill(1)); let o = 0; for (const g of Gs) { for (let i = 0; i < g.length; i++) for (let j = 0; j < g.length; j++) A[o + i][o + j] = g[i][j]; o += g.length; } for (let i = 0; i < n; i++) A[i][i] = 0; return A; }
const r = rng(181);
console.log("CASO | grafo | n | ω | cores | teto pela cor / pelos buracos / menor | sobra nivel 1 com o menor | ms nivel 1");
const casos = [["C5[K2]", blowup(ciclo(5), 2)], ["C5[K3]", blowup(ciclo(5), 3)], ["C7[K2]", blowup(ciclo(7), 2)], ["C7[K3]", blowup(ciclo(7), 3)],
  ["antiburaco C7", comp(ciclo(7))], ["juncao de 2 antiburacos C7", juntaVarios(comp(ciclo(7)), comp(ciclo(7)))], ["juncao de 3 antiburacos C7", juntaVarios(comp(ciclo(7)), comp(ciclo(7)), comp(ciclo(7)))],
  ["antiburaco C9", comp(ciclo(9))], ["juncao de 2 antiburacos C9", juntaVarios(comp(ciclo(9)), comp(ciclo(9)))],
  ["juncao C5[K2] + antiburaco C7", juntaVarios(blowup(ciclo(5), 2), comp(ciclo(7)))],
  ["juncao de 3 antiburacos C7 sem 20 arestas entre copias", perturba(juntaVarios(comp(ciclo(7)), comp(ciclo(7)), comp(ciclo(7))), 20, 7, r)],
  ["G(30,0.7)", sorteado(30, 0.7, r)], ["G(40,0.6)", sorteado(40, 0.6, r)]];
for (const [nome, A] of casos) { const n = A.length, V = [...Array(n).keys()], w = omega(A, V), Pc = pecas(A, V).teto, Pb = pecasBuracos(A, V).teto, m = Math.min(Pc, Pb);
  if (m < w) throw new Error("teto abaixo de ω"); const t0 = performance.now(), s1 = m === w ? 0 : sobra1(A, w + 1, tMin), ms = performance.now() - t0;
  if (sobra1(A, w, tMin) === 0) throw new Error("nivel 1 matou um K_ω que existe");
  console.log(`CASO | ${nome} | ${n} | ${w} | ${dsatur(A, V).length} | ${Pc} / ${Pb} / ${m}${m === w ? " (prova)" : ""} | ${s1} | ${ms.toFixed(0)}`); }
function pecasAnti(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x));
  const H = [...buracos(A, V).map(h => ({ v: h, w: 2 })), ...buracos(C, V, [7, 9]).map(h => ({ v: h, w: (h.length - 1) / 2 }))];
  for (const h of H) if (omega(A, h.v) !== h.w) throw new Error("peça com ω errado");
  const toca = new Map(); for (const h of H) for (const v of h.v) toca.set(v, (toca.get(v) || 0) + 1);
  H.sort((x, y) => (x.v.length - x.w) / x.v.length > (y.v.length - y.w) / y.v.length ? -1 : 1);
  const usado = new Set(), P = []; for (const h of H) if (h.v.every(v => !usado.has(v))) { h.v.forEach(v => usado.add(v)); P.push(h); }
  const resto = V.filter(v => !usado.has(v)); for (const c of (resto.length ? dsatur(A, resto) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tTres = (A, W) => Math.min(tMin(A, W), pecasAnti(A, W).teto);
for (const [nome, A] of casos) { const n = A.length, V = [...Array(n).keys()], w = omega(A, V), T = tTres(A, V);
  if (T < w) throw new Error("teto abaixo de ω"); const s1 = T === w ? 0 : sobra1(A, w + 1, tTres); if (sobra1(A, w, tTres) === 0) throw new Error("nivel 1 matou um K_ω que existe");
  console.log(`ANTI | ${nome} | ω=${w} | teto com antiburacos (menor dos tres) ${T}${T === w ? " (prova)" : ""} | sobra nivel 1 ${s1}`); }
for (const n of [12, 16, 22]) { let melhor = null;
  for (let rep = 0; rep < 5; rep++) { const A = sorteado(n, 0.45 + 0.1 * rep, r); const V = [...Array(n).keys()];
    const nota = () => { const w = omega(A, V), T = tMin(A, V); return [T === w ? 0 : sobra1(A, w + 1, tMin), T - w, w]; };
    let sc = nota(); const melhorQue = (x, y) => x[0] !== y[0] ? x[0] > y[0] : x[1] >= y[1];
    for (let it = 0; it < 250; it++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; A[i][j] = A[j][i] = 1 - A[i][j]; const s2 = nota(); if (melhorQue(s2, sc)) sc = s2; else A[i][j] = A[j][i] = 1 - A[i][j]; }
    if (!melhor || sc[0] > melhor[0] || (sc[0] === melhor[0] && sc[1] > melhor[1])) melhor = sc; }
  console.log(`FABRICA | n=${n} | pior contra o menor dos dois: sobra do nivel 1 = ${melhor[0]} | teto - ω = ${melhor[1]} | ω=${melhor[2]}`); }
