// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pecas-sem-k4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04, claims-certas §24): o próximo degrau, peças sem K4.
// Regra das peças: ω ≤ Σ ω(P_i). Guloso igual ao da §24 (começa no vértice de menor grau; a cada passo entra, entre
// os que não fecham K4 com três vértices da peça, o que tem menos vizinhos já nela). A peça vale ω(P) exato, por busca
// na própria peça (pequena), que é no máximo 3.
// Família de teste: H com ω(H) = 3 vindo da construção de Mycielski (ver "busca de H" abaixo), escolhido pela maior
// folga dos tetos antigos; depois junções de t cópias de H sem 20 arestas entre cópias, rótulos embaralhados (semente 5).
// Base copiada de pecas-sem-triangulo.js (que copia nivel-dois.js e complemento-partido.js).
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
function pecasAnti(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x));
  const H = [...buracos(A, V).map(h => ({ v: h, w: 2 })), ...buracos(C, V, [7, 9]).map(h => ({ v: h, w: (h.length - 1) / 2 }))];
  for (const h of H) if (omega(A, h.v) !== h.w) throw new Error("peça com ω errado");
  const toca = new Map(); for (const h of H) for (const v of h.v) toca.set(v, (toca.get(v) || 0) + 1);
  H.sort((x, y) => (x.v.length - x.w) / x.v.length > (y.v.length - y.w) / y.v.length ? -1 : 1);
  const usado = new Set(), P = []; for (const h of H) if (h.v.every(v => !usado.has(v))) { h.v.forEach(v => usado.add(v)); P.push(h); }
  const resto = V.filter(v => !usado.has(v)); for (const c of (resto.length ? dsatur(A, resto) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tTres = (A, W) => Math.min(tMin(A, W), pecasAnti(A, W).teto);
const r = rng(191);
const NOS_MAX = 200000;
const custo = { nos: 0, estourou: 0, chamadas: 0 };
// buracos ímpares induzidos de qualquer tamanho 5..MAXP dentro de V; a = menor vértice do ciclo
function buracosQualquer(A, V) { const achados = [], vistos = new Set(); let nos = 0, estourou = false; custo.chamadas++;
  for (const a of V) { const cam = [a], em = new Set([a]);
    (function ext() { if (nos >= NOS_MAX) { estourou = true; return; } nos++; const u = cam[cam.length - 1];
      for (const w of V) { if (w <= a || em.has(w) || !A[u][w]) continue;
        let ok = true; for (let i = 1; i < cam.length - 1; i++) if (A[cam[i]][w]) { ok = false; break; } if (!ok) continue;
        if (cam.length >= 2 && A[a][w]) { const L = cam.length + 1; if (L >= 5 && L % 2 === 1) { const h = [...cam, w], k = [...h].sort((x, y) => x - y).join(","); if (!vistos.has(k)) { vistos.add(k); achados.push(h); } } continue; }
        if (cam.length + 1 >= MAXP) continue; cam.push(w); em.add(w); ext(); cam.pop(); em.delete(w); if (estourou) return; } })();
    if (estourou) break; }
  custo.nos += nos; if (estourou) custo.estourou++; return achados; }
function pecasQualquer(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = comp(A);
  const H = [...buracosQualquer(A, V).map(h => ({ v: h, w: 2 })), ...buracosQualquer(C, V).map(h => ({ v: h, w: (h.length - 1) / 2 }))];
  for (const h of H) if (omega(A, h.v) !== h.w) throw new Error("peça com ω errado");
  H.sort((x, y) => (x.v.length - x.w) / x.v.length > (y.v.length - y.w) / y.v.length ? -1 : 1);
  const usado = new Set(), P = []; for (const h of H) if (h.v.every(v => !usado.has(v))) { h.v.forEach(v => usado.add(v)); P.push(h); }
  const resto = V.filter(v => !usado.has(v)); for (const c of (resto.length ? dsatur(A, resto) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tQuatro = (A, W) => Math.min(tTres(A, W), pecasQualquer(A, W).teto);
const rep = (g, t) => juntaVarios(...Array(t).fill(g));
const zera = () => { custo.nos = 0; custo.estourou = 0; custo.chamadas = 0; };
// Pedido do Guilherme (2026-11-03, claims-certas §12): em vez de listar TODOS os buracos, achar UM, tirar seus vértices
// e repetir. Primeiro antiburacos (buraco no complemento), depois buracos no grafo, depois cores no resto, e por fim
// o mesmo juntar() guloso. Pergunta: o teto piora em relação a listar todos, e quanto o custo cai?
const custoUm = { nos: 0, estourou: 0 };
function buracoUm(A, V) { let nos = 0, achado = null;
  for (const a of V) { const cam = [a], em = new Set([a]);
    (function ext() { if (nos >= NOS_MAX) return; nos++; const u = cam[cam.length - 1];
      for (const w of V) { if (achado || nos >= NOS_MAX) return; if (w <= a || em.has(w) || !A[u][w]) continue;
        let ok = true; for (let i = 1; i < cam.length - 1; i++) if (A[cam[i]][w]) { ok = false; break; } if (!ok) continue;
        if (cam.length >= 2 && A[a][w]) { const L = cam.length + 1; if (L >= 5 && L % 2 === 1) { achado = [...cam, w]; return; } continue; }
        if (cam.length + 1 >= MAXP) continue; cam.push(w); em.add(w); ext(); cam.pop(); em.delete(w); } })();
    if (achado || nos >= NOS_MAX) break; }
  custoUm.nos += nos; if (!achado && nos >= NOS_MAX) custoUm.estourou++; return achado; }
function pecasUm(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = comp(A), P = []; let livres = [...V];
  for (const [G, peso] of [[C, L => (L - 1) / 2], [A, () => 2]]) { let h;
    while ((h = buracoUm(G, livres))) { const p = { v: h, w: peso(h.length) }; if (omega(A, h) !== p.w) throw new Error("peça com ω errado"); P.push(p); const s = new Set(h); livres = livres.filter(v => !s.has(v)); } }
  for (const c of (livres.length ? dsatur(A, livres) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tUm = (A, W) => Math.min(tTres(A, W), pecasUm(A, W).teto);
// Pedido do Guilherme (2026-11-03, claims-certas §13): pegar uma peça só quando ela sai mais barata que as cores.
// Regra exata: aceita o buraco h se w(h) + cores(resto sem h) < cores(resto). Cada aceite baixa a conta estritamente,
// e juntar() só baixa, então o teto final nunca passa das cores do DSATUR em V. Busca os candidatos um a um (antiburacos
// primeiro, depois buracos) e testa no máximo TESTES por rodada.
const TESTES = 60, custoB = { nos: 0, testes: 0 };
function varreBuracos(A, V, fn) { let nos = 0, parar = false;
  for (const a of V) { const cam = [a], em = new Set([a]);
    (function ext() { if (nos >= NOS_MAX) return; nos++; const u = cam[cam.length - 1];
      for (const w of V) { if (parar || nos >= NOS_MAX) return; if (w <= a || em.has(w) || !A[u][w]) continue;
        let ok = true; for (let i = 1; i < cam.length - 1; i++) if (A[cam[i]][w]) { ok = false; break; } if (!ok) continue;
        if (cam.length >= 2 && A[a][w]) { const L = cam.length + 1; if (L >= 5 && L % 2 === 1 && fn([...cam, w])) { parar = true; return; } continue; }
        if (cam.length + 1 >= MAXP) continue; cam.push(w); em.add(w); ext(); cam.pop(); em.delete(w); } })();
    if (parar || nos >= NOS_MAX) break; }
  custoB.nos += nos; }
function pecasBarato(A, V) { if (!V.length) return { teto: 0, pecas: [] }; const C = comp(A), P = []; let livres = [...V], base = dsatur(A, livres).length;
  for (;;) { let pego = null;
    for (const [G, peso] of [[C, L => (L - 1) / 2], [A, () => 2]]) { if (pego) break; let t = 0;
      varreBuracos(G, livres, h => { if (++t > TESTES) return true; custoB.testes++; const s = new Set(h), resto = livres.filter(v => !s.has(v)), w = peso(h.length), c = resto.length ? dsatur(A, resto).length : 0;
        if (w + c < base) { pego = { h, w, resto, c }; return true; } return false; }); }
    if (!pego) break; if (omega(A, pego.h) !== pego.w) throw new Error("peça com ω errado");
    P.push({ v: pego.h, w: pego.w }); livres = pego.resto; base = pego.c; }
  for (const c of (livres.length ? dsatur(A, livres) : [])) P.push({ v: c, w: 1 }); return juntar(A, P); }
const tBarato = (A, W) => pecasBarato(A, W).teto, tFinal = (A, W) => Math.min(tTres(A, W), tBarato(A, W));
const corta = (A, n) => A.slice(0, n).map(l => l.slice(0, n));
// Pedido do Guilherme (2026-11-03, claims-certas §15): nível 2 nos grafos que escaparam do nível 1. Para testar K_m
// (m = ω + 1): um vértice morre se tem menos de m − 1 vizinhos vivos ou se o teto nos vizinhos vivos fica < m − 1; uma
// aresta viva uv morre se o teto nos vizinhos comuns vivos (ligados a u e a v por arestas vivas) fica < m − 2. Repete
// até parar. Se nada sobrar, não existe K_m. O teto é o mesmo da §14 (menor entre o de três e o barato).
// Comparação: o branch-and-bound omega() deste arquivo, que acha ω e prova que não há maior.
let chamadas = 0;
const teto = (A, W) => { chamadas++; return W.length === 0 ? 0 : tPartido(A, W); };
function descascar(A, m, nivel) { const n = A.length, vivo = new Set([...Array(n).keys()]), E = new Set(), k = (a, b) => a < b ? a * n + b : b * n + a;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) E.add(k(i, j));
  const viz = v => [...vivo].filter(u => u !== v && E.has(k(u, v)));
  let mudou = true, rodadas = 0;
  while (mudou) { mudou = false; rodadas++;
    for (const v of [...vivo]) { const N = viz(v); if (N.length < m - 1 || teto(A, N) < m - 1) { vivo.delete(v); for (const u of N) E.delete(k(u, v)); mudou = true; } }
    if (nivel >= 2 && !mudou) for (const e of [...E]) { const a = Math.floor(e / n), b = e % n; if (!vivo.has(a) || !vivo.has(b)) { E.delete(e); continue; }
      const W = [...vivo].filter(u => u !== a && u !== b && E.has(k(u, a)) && E.has(k(u, b)));
      if (W.length < m - 2 || teto(A, W) < m - 2) { E.delete(e); mudou = true; } } }
  return { vivos: vivo.size, arestas: [...E].filter(e => vivo.has(Math.floor(e / n)) && vivo.has(e % n)).length, rodadas }; }
let nosBB = 0;
function omegaContado(A, V0) { let best = 0; function cores(P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
  (function rec(t, P) { nosBB++; if (!P.length) { if (t > best) best = t; return; } const o = cores(P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, V0); return best; }
// Pedido do Guilherme (2026-11-03, claims-certas §19): caçar uma família que peça o nível 3, isto é, onde o nível 2
// ainda deixa vértices vivos. Não roda a busca comum (em Grötzsch com t ≥ 9 ela levaria horas): parte do clique guloso
// k e testa K_{k+1}. Se o nível 2 zera, ω = k está provado. Se sobra algo, há duas leituras: o guloso ficou abaixo de ω,
// ou o grafo pede nível ≥ 3. Para distinguir, a saída traz o ω conhecido quando há (junção pura: soma das partes).
const quebras = { co: 0, g: 0 };
function embaralha(A, r) { const n = A.length, p = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return A.map((_, i) => A.map((__, j) => A[p[i]][p[j]])); }
// peça por "menos vizinhos na peça primeiro": começa no vértice de menor grau em W; a cada passo, entre os que não
// fecham triângulo, põe o que tem menos vizinhos já na peça (empate: menor grau em W).
function pecasTri2(A, W) { const resto = new Set(W), g = new Map(W.map(v => [v, W.reduce((s, u) => s + A[v][u], 0)])); let soma = 0;
  while (resto.size) { let s0 = null; for (const v of resto) if (s0 === null || g.get(v) < g.get(s0)) s0 = v;
    const P = [s0]; resto.delete(s0); let aresta = false; const nIn = new Map([...resto].map(v => [v, A[v][s0]]));
    while (true) { let best = null;
      for (const v of resto) { const nv = P.filter(a => A[v][a]); let tri = false;
        for (let i = 0; i < nv.length && !tri; i++) for (let j = i + 1; j < nv.length; j++) if (A[nv[i]][nv[j]]) { tri = true; break; }
        if (tri) continue; if (best === null || nIn.get(v) < nIn.get(best) || (nIn.get(v) === nIn.get(best) && g.get(v) < g.get(best))) best = v; }
      if (best === null) break; if (nIn.get(best) > 0) aresta = true; P.push(best); resto.delete(best); for (const v of resto) nIn.set(v, nIn.get(v) + A[v][best]); }
    soma += aresta ? 2 : 1; }
  return soma; }
const tTri = (A, W) => W.length ? pecasTri2(A, W) : 0;
let USAR_K4 = true;
const tBase = (A, W) => Math.min(tFinal(A, W), tTri(A, W), USAR_K4 ? tK4(A, W) : Infinity);
function pedacos(W, liga) { const resto = new Set(W), out = [];
  while (resto.size) { const s = resto.values().next().value, p = [s], fila = [s]; resto.delete(s);
    while (fila.length) { const v = fila.pop(); for (const u of [...resto]) if (liga(u, v)) { resto.delete(u); p.push(u); fila.push(u); } } out.push(p); }
  return out; }
function tPartido(A, W) { if (!W.length) return 0;
  const co = pedacos(W, (u, v) => !A[u][v]); if (co.length > 1) { quebras.co++; return Math.min(co.reduce((s, P) => s + tPartido(A, P), 0), tBase(A, W)); }
  const g = pedacos(W, (u, v) => A[u][v]); if (g.length > 1) { quebras.g++; return Math.min(Math.max(...g.map(P => tPartido(A, P))), tBase(A, W)); }
  return tBase(A, W); }
function pecasK4(A, W) { const resto = new Set(W), g = new Map(W.map(v => [v, W.reduce((s, u) => s + A[v][u], 0)])); let soma = 0;
  const temTri = X => { for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) if (A[X[i]][X[j]]) for (let k = j + 1; k < X.length; k++) if (A[X[i]][X[k]] && A[X[j]][X[k]]) return true; return false; };
  while (resto.size) { let s0 = null; for (const v of resto) if (s0 === null || g.get(v) < g.get(s0)) s0 = v;
    const P = [s0]; resto.delete(s0); const nIn = new Map([...resto].map(v => [v, A[v][s0]]));
    while (true) { let best = null;
      for (const v of resto) { if (best !== null && (nIn.get(v) > nIn.get(best) || (nIn.get(v) === nIn.get(best) && g.get(v) >= g.get(best)))) continue;
        if (temTri(P.filter(a => A[v][a]))) continue; best = v; }
      if (best === null) break; P.push(best); resto.delete(best); for (const v of resto) nIn.set(v, nIn.get(v) + A[v][best]); }
    soma += omega(A, P); }
  return soma; }
function tK4(A, W) { return W.length ? pecasK4(A, W) : 0; }
function cliqueGuloso(A) { const n = A.length; let melhor = [];
  for (let s = 0; s < n; s++) { const K = [s]; let C = [...Array(n).keys()].filter(u => A[s][u]);
    while (C.length) { let b = C[0], bg = -1; for (const u of C) { const g = C.reduce((x, w) => x + A[u][w], 0); if (g > bg) { bg = g; b = u; } } K.push(b); C = C.filter(u => u !== b && A[b][u]); }
    if (K.length > melhor.length) melhor = K; } return melhor.length; }
// busca de H: 900 grafos sorteados sem K4 com ω = 3 (n = 14, 18, 22; semente 23) deram todos tFinal = 3 (exato), então
// H vem da construção de Mycielski M(G), que mantém ω (para ω ≥ 2) e sobe o número cromático em 1. É a mesma construção
// que leva C5 ao Grötzsch; aqui ela parte de grafos com ω = 3. Escolhe o H de maior folga min(tFinal, sem tri) − 3.
function mycielski(A) { const n = A.length, N = 2 * n + 1, B = Array.from({ length: N }, () => Array(N).fill(0)), e = (x, y) => { B[x][y] = B[y][x] = 1; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][j]) { e(i, j); e(n + i, j); } for (let i = 0; i < n; i++) e(2 * n, n + i); return B; }
const K3 = [[0, 1, 1], [1, 0, 1], [1, 1, 0]];
const candH = [["M(K3)", mycielski(K3)], ["M(M(K3))", mycielski(mycielski(K3))], ["M(complemento de C7)", mycielski(comp(ciclo(7)))], ["M(M(complemento de C7))", mycielski(mycielski(comp(ciclo(7))))]];
let H = null, hInfo = null; const tentativas = candH.length;
for (const [nome, B] of candH) { const V = [...Array(B.length).keys()], w = omega(B, V), tf = tFinal(B, V), tt3 = tTri(B, V), tk = tK4(B, V), folga = Math.min(tf, tt3) - w;
  console.log(`CANDH | ${nome} | n=${B.length} | ω=${w} | cores (dsatur)=${dsatur(B, V).length} | tFinal=${tf} | sem triangulo=${tt3} | sem K4=${tk}`);
  if (w === 3 && (!hInfo || folga > hInfo.folga)) { H = B; hInfo = { nome, n: B.length, q: "-", arestas: B.flat().reduce((x, y) => x + y, 0) / 2, tf, tt3, tk, folga }; } }
console.log(`H | escolhido=${hInfo.nome} | n=${hInfo.n} | arestas=${hInfo.arestas} | ω=3 | tFinal=${hInfo.tf} | sem triangulo=${hInfo.tt3} | sem K4=${hInfo.tk}`);
const RE = rng(5), sel = (process.argv[2] || "6,8,10").split(",").map(Number), modos = (process.argv[3] || "k4,sem").split(",");
console.log("SEMK4 | grafo | n | modo | guloso k | ω (pecas = copias) | teto do grafo inteiro: tFinal, sem tri, sem K4 | nivel 1: vivos, chamadas, ms | nivel 2: vivos, chamadas, ms | veredito");
for (const t of sel) { const b = H.length, A0 = perturba(juncao(H, t), 20, b, rng(11)), A = embaralha(A0, RE), n = A.length, V = [...Array(n).keys()], k = cliqueGuloso(A);
  const tf = tFinal(A, V), t3 = tTri(A, V), t4 = tK4(A, V);
  for (const modo of modos) { USAR_K4 = modo === "k4";
    chamadas = 0; let t0 = performance.now(); const d1 = descascar(A, k + 1, 1), ms1 = performance.now() - t0, c1 = chamadas;
    let d2 = { vivos: 0 }, ms2 = 0, c2 = 0; if (d1.vivos > 0) { chamadas = 0; t0 = performance.now(); d2 = descascar(A, k + 1, 2); ms2 = performance.now() - t0; c2 = chamadas; }
    const tet = USAR_K4 ? Math.min(tf, t3, t4) : Math.min(tf, t3);
    const vered = tet === k ? `o teto do grafo inteiro ja prova ω = ${k}` : d1.vivos === 0 ? `nivel 1 prova ω = ${k}` : d2.vivos === 0 ? `nivel 2 prova ω = ${k}` : (k === 3 * t ? "pede nivel >= 3 (guloso = 3t, o teto pelas copias)" : "sobra");
    console.log(`SEMK4 | juncao de ${t} H sem 20 arestas entre copias | ${n} | ${USAR_K4 ? "com K4" : "sem K4 (teto da §24)"} | ${k} | ${3 * t} | ${tf}, ${t3}, ${t4} | ${d1.vivos}, ${c1}, ${ms1.toFixed(0)} | ${d2.vivos}, ${c2}, ${ms2.toFixed(0)} | ${vered}`); } }
