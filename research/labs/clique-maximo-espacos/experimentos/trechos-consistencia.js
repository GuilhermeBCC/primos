// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.trechos-consistencia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Algoritmo em construção do Guilherme, parte 2: "conferência entre trechos" (teste pedido em 2026-11-04).
// Trecho de um triângulo C: os 4-cliques C+x. Ligações vivas entre eles = arestas entre os x (regra do par de fora).
// Então o trecho é o grafo G[X(C)], X(C) = vizinhos comuns dos 3 vértices de C.
// Um m-clique S aparece em TODOS os C(m,3) trechos dos triângulos dentro dele, como (m−3)-clique.
// Teto TRECHO(m): triângulo é "forte" se o teto barato (cores gulosas) do seu trecho é ≥ m−3. No trecho de C só
//   vale o x cujos três triângulos novos ({a,b,x}, {a,c,x}, {b,c,x}) também são fortes. Repete até parar.
//   Se não sobra triângulo forte, ω < m.
// Prova curta de que o teto não erra para baixo: num m-clique S, todo triângulo de S tem no trecho os m−3 vértices
//   de S − C (todos com triângulos de S, fortes por indução), e as cores de um grafo com (m−3)-clique são ≥ m−3.
// Custo: triângulos O(n^3), cores de um trecho O(n^2), rodadas ≤ número de triângulos, valores de m ≤ n: polinomial.
// Compara, nos MESMOS grafos de parte2-exploratorio.js (mesmas sementes): CORES em G, NUCLEO5, ARESTA5, TRECHO,
// piso guloso, "fechou" (piso = menor teto) e passos no pior caso contra o BK.
// Uso: node trechos-consistencia.js Q
'use strict';
const Q = +process.argv[2] || 0;
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const Cb = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V) {
  let best = 0;
  (function rec(r, P, X) {
    passos++;
    if (!P) { if (!X) best = Math.max(best, r); return; }
    if (r + cores(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, V, 0);
  return best;
}
function cliquesK(adj, n, k) { const out = []; (function rec(m, cand, d) { if (d === k) { out.push(m); return; } for (const v of bits(cand)) rec(m | 1 << v, cand & adj[v] & ~((2 << v) - 1), d + 1); })(0, (1 << n) - 1, 0); return out; }
function nucleoVert(n, L5, tMax) {
  for (let t = tMax; t >= 5; t--) {
    let V = 0; for (const m of L5) V |= m; const lim = Cb(t - 1, 4);
    for (;;) { const c = new Array(n).fill(0); for (const m of L5) { passos++; if ((m & V) === m) for (const v of bits(m)) c[v]++; } let tirou = 0; for (const v of bits(V)) if (c[v] < lim) { V &= ~(1 << v); tirou = 1; } if (!tirou) break; }
    if (pc(V) >= t) return t;
  }
  return 4;
}
// ---- TRECHO ----
function tetoTrecho(adj, n, tMax) {
  const T = cliquesK(adj, n, 3), id = new Map(); T.forEach((m, i) => id.set(m, i));
  for (let m = tMax; m >= 4; m--) {
    const forte = new Uint8Array(T.length).fill(1); let mudou = true, vivos = T.length;
    while (mudou && vivos) {
      mudou = false;
      for (let i = 0; i < T.length; i++) {
        if (!forte[i]) continue;
        const [a, b, c] = bits(T[i]); let X = adj[a] & adj[b] & adj[c], Xb = 0;
        for (const x of bits(X)) { passos += 3; if (forte[id.get(1 << a | 1 << b | 1 << x)] && forte[id.get(1 << a | 1 << c | 1 << x)] && forte[id.get(1 << b | 1 << c | 1 << x)]) Xb |= 1 << x; }
        if (pc(Xb) < m - 3 || cores(adj, Xb) < m - 3) { forte[i] = 0; vivos--; mudou = true; }
      }
    }
    if (vivos) return m;
  }
  return 3;
}
function analisar(adj, n) {
  const R = {};
  passos = 0; R.om = bk(adj, (1 << n) - 1); R.bk = passos;
  const L5 = cliquesK(adj, n, 5); if (!L5.length) return null;
  passos = 0; R.cores = cores(adj, (1 << n) - 1); const pc0 = passos;
  passos = 0; R.nuc = nucleoVert(n, L5, R.cores); R.pNuc = passos + pc0;
  passos = 0; R.tre = tetoTrecho(adj, n, R.cores); R.pTre = passos + pc0;
  if (R.tre < R.om) throw new Error(`TRECHO ${R.tre} < ω ${R.om}`);
  const cnt = new Array(n).fill(0); for (const m of L5) for (const v of bits(m)) cnt[v]++;
  let V2 = 0; for (const m of L5) V2 |= m; const ordem = bits(V2).sort((a, b) => cnt[b] - cnt[a]); let C = 0; for (const v of ordem) if ((adj[v] & C) === C) C |= 1 << v; R.piso = pc(C);
  return R;
}
function gnp(n, q, r) { const adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; }
const mx = v => Math.max(...v);
if (Q) console.log(`Q=${Q} grafos por linha, mesmas sementes de parte2-exploratorio.js; MAX = pior caso`);
if (Q) console.log('família | n | ω med | erro máx teto CORES / NUCLEO5 / TRECHO | TRECHO exato | fechou: piso=min(CORES,NUCLEO5) / piso=TRECHO | passos MAX: BK / NUCLEO5 / TRECHO');
const lin = [];
if (Q) for (const q of [0.5, 0.75, 0.9]) for (const n of [12, 16, 20, 24, 28]) {
  const nome = `G(n,${q})`, r = rng(2026 + n * 7 + Math.round(nome.length * 13)), A = [];
  for (let i = 0; i < Q; i++) { const x = analisar(gnp(n, q, r), n); if (x) A.push(x); }
  const om = A.map(x => x.om).sort((a, b) => a - b)[A.length >> 1];
  const L = { nome, n, bk: mx(A.map(x => x.bk)), nuc: mx(A.map(x => x.pNuc)), tre: mx(A.map(x => x.pTre)) }; lin.push(L);
  console.log(`${nome} | ${n} | ${om} | ${mx(A.map(x => x.cores - x.om))} / ${mx(A.map(x => x.nuc - x.om))} / ${mx(A.map(x => x.tre - x.om))} | ${A.filter(x => x.tre === x.om).length}/${A.length} | ${A.filter(x => x.piso === Math.min(x.cores, x.nuc)).length}/${A.length} / ${A.filter(x => x.piso === x.tre).length}/${A.length} | ${L.bk} / ${L.nuc} / ${L.tre}`);
}
if (Q) console.log('\nexpoente local p do pior caso: BK | NUCLEO5 | TRECHO');
for (let i = 1; i < lin.length; i++) { const a = lin[i - 1], b = lin[i]; if (a.nome !== b.nome) continue; const p = k => (Math.log(b[k] / a[k]) / Math.log(b.n / a.n)).toFixed(1); console.log(`${b.nome} ${a.n}→${b.n} | ${p('bk')} | ${p('nuc')} | ${p('tre')}`); }
// ---- modo difícil (2026-11-04): famílias onde as cores erram, e busca adversária ----
// Uso: node trechos-consistencia.js dificil
//   JUNCAO-C5 t: t cópias de C5, todas ligadas entre si (ω = 2t, cores = 3t). PALEY p. E uma busca adversária: parte de
//   G(n,q) e troca uma aresta por vez, aceitando a troca se o erro (TRECHO − ω) não cai; 3 sementes por n.
function juncaoC5(t) { const n = 5 * t, adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v && (Math.floor(u / 5) !== Math.floor(v / 5) || (u - v + 5) % 5 === 1 || (v - u + 5) % 5 === 1)) adj[u] |= 1 << v; return adj; }
function paley(p) { const R = new Set(); for (let x = 1; x < p; x++) R.add(x * x % p); const adj = new Array(p).fill(0); for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) if (a !== b && R.has(((a - b) % p + p) % p)) adj[a] |= 1 << b; return adj; }
function medirUm(adj, n) { passos = 0; const om = bk(adj, (1 << n) - 1), b = passos; passos = 0; const c = cores(adj, (1 << n) - 1); passos = 0; const t = tetoTrecho(adj, n, c); return { om, c, t, pt: passos, b }; }
if (process.argv[2] === 'dificil') {
  console.log('família | n | ω | teto CORES | teto TRECHO | erro TRECHO | passos BK / TRECHO');
  for (let t = 1; t <= 6; t++) { const x = medirUm(juncaoC5(t), 5 * t); console.log(`junção de ${t} C5 | ${5 * t} | ${x.om} | ${x.c} | ${x.t} | ${x.t - x.om} | ${x.b} / ${x.pt}`); }
  for (const p of [13, 17, 29]) { const x = medirUm(paley(p), p); console.log(`Paley ${p} | ${p} | ${x.om} | ${x.c} | ${x.t} | ${x.t - x.om} | ${x.b} / ${x.pt}`); }
  for (const n of [10, 12, 14]) for (const s of [1, 2, 3]) {
    const r = rng(9000 + n * 10 + s), q = 0.5 + 0.4 * r(); let adj = gnp(n, q, r), x = medirUm(adj, n), err = x.t - x.om;
    for (let it = 0; it < 1500; it++) {
      const a = Math.floor(r() * n), b = Math.floor(r() * n); if (a === b) continue;
      const novo = adj.slice(); novo[a] ^= 1 << b; novo[b] ^= 1 << a; const y = medirUm(novo, n);
      if (y.t - y.om >= err) { adj = novo; err = y.t - y.om; x = y; }
    }
    console.log(`adversário semente ${s} | ${n} | ${x.om} | ${x.c} | ${x.t} | ${err} | ${x.b} / ${x.pt}`);
  }
}
