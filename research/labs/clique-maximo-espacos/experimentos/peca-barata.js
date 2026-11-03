// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.peca-barata
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): achar antiburacos de QUALQUER tamanho pelo complemento, em vez da busca de
// tamanho fixo (7, 9), e medir se isso fecha as junções de C̄11 e C̄13 (claims-certas-2026-11-03.md §11, M24).
// Não é o algoritmo polinomial de buraco ímpar [NÃO LIDO — de memória, Chudnovsky et al. 2020]; é uma busca em
// profundidade por caminhos induzidos que fecham em ciclo ímpar, de qualquer tamanho até MAXP, com um teto de nós
// (NOS_MAX). O custo é medido em nós visitados e se publica se o teto foi atingido, para não esconder o exponencial.
// Teto de quatro: o menor entre o teto de três (§10) e "peças por buracos e antiburacos de qualquer tamanho".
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
console.log("CASO | grafo | n | ω | cores | teto um por vez | teto barato | teto barato com o de tres | sobra nivel 1: barato sozinho / barato com o de tres | nos e testes do barato (global)");
const casos = [["juncao de 3 antiburacos C11", rep(comp(ciclo(11)), 3)], ["juncao de 3 antiburacos C13", rep(comp(ciclo(13)), 3)],
  ["juncao C̄11 + C̄13 + C̄7", juntaVarios(comp(ciclo(11)), comp(ciclo(13)), comp(ciclo(7)))],
  ["juncao de 3 antiburacos C11 sem 5 arestas entre copias", perturba(rep(comp(ciclo(11)), 3), 5, 11, r)],
  ["juncao de 3 antiburacos C13 sem 10 arestas entre copias", perturba(rep(comp(ciclo(13)), 3), 10, 13, r)],
  ["juncao de 8 C5 sem 20 arestas entre copias", perturba(juncao(C5, 8), 20, 5, r)], ["juncao de 3 Grotzsch", juncao(grotzsch(), 3)],
  ["G(30,0.5)", sorteado(30, 0.5, r)], ["G(30,0.7)", sorteado(30, 0.7, r)], ["G(40,0.6)", sorteado(40, 0.6, r)], ["G(70,0.6)", sorteado(70, 0.6, r)]];
for (const [nome, A] of casos) { const n = A.length, V = [...Array(n).keys()], w = omega(A, V);
  const Tum = pecasUm(A, V).teto; custoB.nos = 0; custoB.testes = 0; const Tb = tBarato(A, V), nb = custoB.nos, tb = custoB.testes, Tf = Math.min(Tb, tTres(A, V));
  if (Tb < w || Tf < w) throw new Error("teto abaixo de ω"); if (Tb > dsatur(A, V).length) throw new Error("barato passou das cores");
  const sb = n > 45 ? "-" : Tb === w ? 0 : sobra1(A, w + 1, tBarato), sf = n > 45 ? "-" : Tf === w ? 0 : sobra1(A, w + 1, tFinal);
  if (n <= 45 && sobra1(A, w, tFinal) === 0) throw new Error("nivel 1 matou um K_ω que existe");
  console.log(`CASO | ${nome} | ${n} | ${w} | ${dsatur(A, V).length} | ${Tum} | ${Tb}${Tb === w ? " (prova)" : ""} | ${Tf}${Tf === w ? " (prova)" : ""} | ${sb} / ${sf} | ${nb} nos, ${tb} testes`); }
for (const n of [12, 16, 20]) { let melhor = null;
  for (let k = 0; k < 3; k++) { const A = sorteado(n, 0.5 + 0.1 * k, r); const V = [...Array(n).keys()];
    const nota = () => { const w = omega(A, V), T = tFinal(A, V); return [T === w ? 0 : sobra1(A, w + 1, tFinal), T - w, w]; };
    let sc = nota(); const melhorQue = (x, y) => x[0] !== y[0] ? x[0] > y[0] : x[1] >= y[1];
    for (let it = 0; it < 100; it++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i === j) continue; A[i][j] = A[j][i] = 1 - A[i][j]; const s2 = nota(); if (melhorQue(s2, sc)) sc = s2; else A[i][j] = A[j][i] = 1 - A[i][j]; }
    if (!melhor || sc[0] > melhor[0] || (sc[0] === melhor[0] && sc[1] > melhor[1])) melhor = sc; }
  console.log(`FABRICA | n=${n} | pior contra o barato com o de tres: sobra do nivel 1 = ${melhor[0]} | teto - ω = ${melhor[1]} | ω=${melhor[2]}`); }
