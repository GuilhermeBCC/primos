// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.escada-alvo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Acréscimo (2026-11-09, §37): CEDO=B faz o nível 1 desistir se os B primeiros vértices testados (ordem dos rótulos)
// não morrem; com NUCLEO=1 a busca comum roda então no grafo inteiro. Custo extra no pior caso: B escadas.
// Acréscimo (2026-11-09, §36): NUCLEO=1 roda a busca comum nos vivos do nível 1 (pula o nível 2); NUCLEO=2 roda nos
// vivos do nível 2. Todo K_{k+1} fica nos vivos, então ω = max(k, ω(vivos)).
// Acréscimo (2026-11-09, §35): se o descascar de K_{k+1} deixa exatamente k+1 vivos e eles formam clique, ω = k+1;
// no P120 conta quantos vivos estão no clique plantado.
// Acréscimo (2026-11-09, §34): grafos G70, G100, G100b, G120, P120 pelo argumento; BB=1 roda também a busca comum.
// Pedido do Guilherme (2026-11-09, claims-certas §32, M85): a escada recebe um alvo e para assim que o teto chega a
// ele. No topo o alvo é k (clique guloso): teto <= k prova ω = k. No descascar de K_m o alvo é o corte: vértice
// morre se teto(N) <= m-2, aresta morre se teto(W) <= m-3. No complemento partido (soma) as partes rodam sem alvo
// e, se a soma já bate o alvo, a folha do todo não roda; no grafo partido (máximo) cada parte recebe o alvo.
// MODO=sem desliga o alvo (escada como na §27). Mesma matriz de corrida-grau.js (rótulos rng(5)).
// Base copiada de corrida-grau.js; escada e descascar são redefinidos abaixo (a última declaração vence).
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
const teto = (A, W) => { chamadas++; return W.length === 0 ? 0 : tPartido2(A, W); };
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
function cliqueGuloso(A) { const n = A.length; let melhor = [];
  for (let s = 0; s < n; s++) { const K = [s]; let C = [...Array(n).keys()].filter(u => A[s][u]);
    while (C.length) { let b = C[0], bg = -1; for (const u of C) { const g = C.reduce((x, w) => x + A[u][w], 0); if (g > bg) { bg = g; b = u; } } K.push(b); C = C.filter(u => u !== b && A[b][u]); }
    if (K.length > melhor.length) melhor = K; } return melhor.length; }
function mycielski(A) { const n = A.length, N = 2 * n + 1, B = Array.from({ length: N }, () => Array(N).fill(0)), e = (x, y) => { B[x][y] = B[y][x] = 1; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][j]) { e(i, j); e(n + i, j); } for (let i = 0; i < n; i++) e(2 * n, n + i); return B; }
function degrau(A, W, r) { const t0 = performance.now(); nosBB = 0; if (!W.length) return { teto: 0, pecas: 0, maior: 0, nos: 0, ms: 0 };
  const resto = new Set(W), g = new Map(W.map(v => [v, W.reduce((s, u) => s + A[v][u], 0)])); let soma = 0, pecas = 0, maior = 0;
  while (resto.size) { let s0 = null; for (const v of resto) if (s0 === null || g.get(v) < g.get(s0)) s0 = v;
    const P = [s0]; resto.delete(s0); const nIn = new Map([...resto].map(v => [v, A[v][s0]]));
    while (true) { let best = null;
      for (const v of resto) { if (best !== null && (nIn.get(v) > nIn.get(best) || (nIn.get(v) === nIn.get(best) && g.get(v) >= g.get(best)))) continue;
        const X = P.filter(a => A[v][a]); if (X.length >= r && omegaContado(A, X) >= r) continue; best = v; }
      if (best === null) break; P.push(best); resto.delete(best); for (const v of resto) nIn.set(v, nIn.get(v) + A[v][best]); }
    soma += omegaContado(A, P); pecas++; maior = Math.max(maior, P.length); }
  return { teto: soma, pecas, maior, nos: nosBB, ms: performance.now() - t0 }; }
const FRAC = 0.6, MODO = process.argv[3] || "escada", custoE = { nos: 0, degraus: 0, rmax: 0 };
function escada(A, W) { if (!W.length) return 0; let melhor = Infinity, semGanho = 0;
  for (let r = 2; ; r++) { const d = degrau(A, W, r); custoE.nos += d.nos; custoE.degraus++; custoE.rmax = Math.max(custoE.rmax, r); if (d.teto < melhor) { melhor = d.teto; semGanho = 0; } else semGanho++;
    if (d.maior > FRAC * W.length || r + 1 >= melhor || semGanho >= 2) break; }
  return melhor; }
const folha = (A, W) => MODO === "escada+tfinal" ? Math.min(tFinal(A, W), escada(A, W)) : escada(A, W);
function tPartido2(A, W) { if (!W.length) return 0;
  const co = pedacos(W, (u, v) => !A[u][v]); if (co.length > 1) return Math.min(co.reduce((s, P) => s + tPartido2(A, P), 0), folha(A, W));
  const g = pedacos(W, (u, v) => A[u][v]); if (g.length > 1) return Math.min(Math.max(...g.map(P => tPartido2(A, P))), folha(A, W));
  return folha(A, W); }
function plantado(n, p, s, r) { const A = sorteado(n, p, r), perm = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const C = perm.slice(0, s), emC = new Set(C), alvo = Math.round(p * (n - 1));
  for (const a of C) for (const b of C) if (a !== b) A[a][b] = 1;
  for (const v of C) { const fora = [...Array(n).keys()].filter(u => !emC.has(u) && A[v][u]);
    for (let i = fora.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [fora[i], fora[j]] = [fora[j], fora[i]]; }
    let g = A[v].reduce((x, y) => x + y, 0); while (g > alvo && fora.length) { const u = fora.pop(); A[v][u] = A[u][v] = 0; g--; } }
  return A; }
const COM = (process.env.MODO || "alvo") !== "sem"; let nEsc = 0, nDeg = 0;
function escada(A, W, alvo = -Infinity) { if (!W.length) return 0; let melhor = Infinity, semGanho = 0; nEsc++;
  for (let r = 2; ; r++) { const d = degrau(A, W, r); nDeg++; if (d.teto < melhor) { melhor = d.teto; semGanho = 0; } else semGanho++;
    if ((COM && melhor <= alvo) || d.maior > FRAC * W.length || r + 1 >= melhor || semGanho >= 2) break; }
  return melhor; }
function tPartido3(A, W, alvo = -Infinity) { if (!W.length) return 0; if (!COM) alvo = -Infinity;
  const co = pedacos(W, (u, v) => !A[u][v]); if (co.length > 1) { const s = co.reduce((x, P) => x + tPartido3(A, P), 0); return s <= alvo ? s : Math.min(s, escada(A, W, alvo)); }
  const g = pedacos(W, (u, v) => A[u][v]); if (g.length > 1) { const s = Math.max(...g.map(P => tPartido3(A, P, alvo))); return s <= alvo ? s : Math.min(s, escada(A, W, alvo)); }
  return escada(A, W, alvo); }
function descascar(A, m, nivel) { const n = A.length, vivo = new Set([...Array(n).keys()]), E = new Set(), k = (a, b) => a < b ? a * n + b : b * n + a;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) E.add(k(i, j));
  const viz = v => [...vivo].filter(u => u !== v && E.has(k(u, v)));
  let mudou = true, rodada = 0, testados = 0, mortos = 0;
  while (mudou) { mudou = false; rodada++;
    for (const v of [...vivo]) { const N = viz(v); if (N.length < m - 1 || tPartido3(A, N, m - 2) < m - 1) { vivo.delete(v); for (const u of N) E.delete(k(u, v)); mudou = true; mortos++; }
      if (rodada === 1 && ++testados === CEDO && mortos === 0) return { vivos: vivo.size, vivo: [...vivo], desistiu: true }; }
    if (nivel >= 2 && !mudou) for (const e of [...E]) { const a = Math.floor(e / n), b = e % n; if (!vivo.has(a) || !vivo.has(b)) { E.delete(e); continue; }
      const W = [...vivo].filter(u => u !== a && u !== b && E.has(k(u, a)) && E.has(k(u, b)));
      if (W.length < m - 2 || tPartido3(A, W, m - 3) < m - 2) { E.delete(e); mudou = true; } } }
  return { vivos: vivo.size, vivo: [...vivo] }; }
const BB = process.env.BB === "1", NUCLEO = +(process.env.NUCLEO || 0), CEDO = +(process.env.CEDO || 0);
// refaz o sorteio de plantado() com a mesma semente para saber quais vértices formam o clique plantado
function cPlantado(n, p, s0, seed) { const r = rng(seed); sorteado(n, p, r); const perm = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; } return perm.slice(0, s0); }
const outros = { G70: ["G(70,0.7)", () => sorteado(70, 0.7, rng(13))], G100: ["G(100,0.85)", () => sorteado(100, 0.85, rng(13))],
  G100b: ["G(100,0.75)", () => sorteado(100, 0.75, rng(13))], G80: ["G(80,0.75)", () => sorteado(80, 0.75, rng(13))], G120: ["G(120,0.8)", () => sorteado(120, 0.8, rng(13))],
  P120: ["plantado n=120 p=0.8 s=26", () => plantado(120, 0.8, 26, rng(29))] };
const sel = (process.argv[2] || "10,11,12,13,14,15,16").split(",");
console.log(`ALVO | modo=${COM ? "alvo" : "sem"} | grafo | n | guloso k | teto | ms teto | nivel | vivos | ms total | escadas | degraus | veredito${BB ? " | busca comum: ω, nos, ms" : ""}`);
for (const x of sel) { const [nome, f] = outros[x] || [`juncao de ${x} Grotzsch sem 20 arestas`, () => embaralha(perturba(juncao(grotzsch(), +x), 20, 11, rng(11)), rng(5))];
  const A = f(), V = [...Array(A.length).keys()];
  nEsc = 0; nDeg = 0; const t0 = performance.now(), kk = cliqueGuloso(A), tg = tPartido3(A, V, kk), t1 = performance.now(); let nivel = 0, vivos = "-", w = null;
  let nucleo = "";
  const busca = d => { nosBB = 0; const n0 = performance.now(), wn = omegaContado(A, d.vivo); w = Math.max(kk, wn); nucleo = ` | nucleo${d.desistiu ? " (nivel 1 desistiu apos " + CEDO + " testes sem morte)" : ""}: ${d.vivos} vivos, ω ${wn}, ${nosBB} nos, ${(performance.now() - n0).toFixed(0)} ms`; };
  if (tg <= kk) w = kk; else { let d = descascar(A, kk + 1, 1); nivel = 1;
    if (NUCLEO === 1 && d.vivos > 0) busca(d);
    else { if (d.vivos > 0) { d = descascar(A, kk + 1, 2); nivel = 2; }
      vivos = d.vivos; if (d.vivos === 0) w = kk; else if (d.vivos === kk + 1 && d.vivo.every(a => d.vivo.every(b => a === b || A[a][b]))) { w = kk + 1; vivos += " (formam K_" + (kk + 1) + ")"; } else if (NUCLEO === 2) busca(d);
      if (x === "P120") { const C = cPlantado(120, 0.8, 26, 29), emC = new Set(C); vivos += ", " + d.vivo.filter(v => emC.has(v)).length + " de " + d.vivo.length + " no clique plantado"; } } }
  const ms = performance.now() - t0; let bb = "";
  if (BB) { nosBB = 0; const b0 = performance.now(), wb = omegaContado(A, V); bb = ` | ${wb}, ${nosBB}, ${(performance.now() - b0).toFixed(0)}`; }
  console.log(`ALVO | modo=${COM ? "alvo" : "sem"} | ${nome} | ${A.length} | ${kk} | ${tg} | ${(t1 - t0).toFixed(0)} | ${nivel} | ${vivos} | ${ms.toFixed(0)} | ${nEsc} | ${nDeg} | ${w === null ? "nao provou" : "prova ω = " + w}${nucleo}${bb}`); }
