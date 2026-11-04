// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.quatro-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Ideia do Guilherme (2026-11-03): "o 4-clique é a peça chave para encontrar o clique máximo; busque na fita de bits o
// que a informação dos 4-cliques nos dá". A fita é a camada L4 (um bit por 4-conjunto, índice do lab).
// Deduções usadas (todas curtas):
//   D1. Para k >= 4, S é clique ⟺ todo 4-subconjunto de S é 4-clique (cada par de S cabe num 4-subconjunto).
//       Então L4 sozinha determina todas as camadas de cima.
//   D2. Num k-clique, cada vértice está em C(k-1,3) dos seus 4-cliques, cada aresta em C(k-2,2), cada triângulo em k-3.
//       Logo: ω ≤ 1 + max{m : C(m,3) ≤ c4(v)} (vértice), ω ≤ 2 + max{m : C(m,2) ≤ c4(e)} (aresta), ω ≤ 3 + max c4(t)
//       (triângulo), sempre que ω >= 4. c4 = quantos 4-cliques contêm o vértice/aresta/triângulo (popcount da fita).
//   D3. Núcleo: para um k candidato, tira repetidamente vértice com c4 < C(k-1,3), aresta com c4 < C(k-2,2) e triângulo
//       com c4 < k-3, contando só 4-cliques ainda vivos. Um k-clique nunca perde nada (todos os seus 4-cliques ficam).
//       Se sobrar menos de k vértices, ω < k. O menor k que sobrevive é um teto.
//   D4. L4 vazia ⟺ ω <= 3 (exato, junto com L3).
// Mede: em que fração dos grafos com ω >= 4 cada teto é igual a ω, e passos (listar 4-cliques, núcleo, BK com pivô),
// médio e MÁXIMO (critério do lab). n = 7 inteiro; 9, 11 por amostra; 16, 20, 25, 30 por amostra menor.
// Uso: node quatro-cliques.js todos 7 | node quatro-cliques.js amostra N Q | node quatro-cliques.js denso N Q
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), n = +nArg, Q = +(qArg || 100000);
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const C = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
const maxM = (f, c) => { let m = 0; while (f(m + 1) <= c) m++; return m; }; // maior m com f(m) <= c
function listar4(adj) { // lista de 4-cliques como [a,b,c,d], a<b<c<d
  const L = [];
  for (let a = 0; a < n; a++) for (const b of bits(adj[a] & ~((2 << a) - 1))) { const Nab = adj[a] & adj[b];
    for (const c of bits(Nab & ~((2 << b) - 1))) { passos++; for (const d of bits(Nab & adj[c] & ~((2 << c) - 1))) { passos++; L.push([a, b, c, d]); } } }
  return L;
}
const kE = (a, b) => a * 32 + b, kT = (a, b, c) => (a * 32 + b) * 32 + c;
function contar(L, vivo) {
  const cv = new Array(n).fill(0), ce = new Map(), ct = new Map();
  L.forEach((q, i) => { if (!vivo[i]) return; passos++; const [a, b, c, d] = q;
    for (const v of q) cv[v]++;
    for (const [x, y] of [[a, b], [a, c], [a, d], [b, c], [b, d], [c, d]]) ce.set(kE(x, y), (ce.get(kE(x, y)) || 0) + 1);
    for (const [x, y, z] of [[a, b, c], [a, b, d], [a, c, d], [b, c, d]]) ct.set(kT(x, y, z), (ct.get(kT(x, y, z)) || 0) + 1); });
  return { cv, ce, ct };
}
function sobrevive(L, k) { // D3: núcleo para k; devolve quantos vértices sobram
  const vivo = L.map(() => true);
  for (;;) {
    const { cv, ce, ct } = contar(L, vivo); let mudou = false;
    L.forEach((q, i) => { if (!vivo[i]) return; const [a, b, c, d] = q;
      const ruim = q.some(v => cv[v] < C(k - 1, 3)) || [[a, b], [a, c], [a, d], [b, c], [b, d], [c, d]].some(([x, y]) => ce.get(kE(x, y)) < C(k - 2, 2))
        || [[a, b, c], [a, b, d], [a, c, d], [b, c, d]].some(([x, y, z]) => ct.get(kT(x, y, z)) < k - 3);
      if (ruim) { vivo[i] = false; mudou = true; } });
    if (!mudou) { const vs = new Set(); L.forEach((q, i) => { if (vivo[i]) q.forEach(v => vs.add(v)); }); return vs.size; }
  }
}
function bk(adj) {
  let best = 0;
  (function rec(R, P, X) {
    passos++;
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, n === 31 ? -1 >>> 0 : (1 << n) - 1, 0);
  return best;
}
const R = { total: 0, com4: 0, exato: { V: 0, E: 0, T: 0, nucleo: 0 }, falta: new Map(), ps: { listar4: [0, 0], nucleo: [0, 0], 'BK pivo': [0, 0] }, ex: null };
const somaP = (k, p) => { R.ps[k][0] += p; R.ps[k][1] = Math.max(R.ps[k][1], p); };
function analisar(adj) {
  R.total++;
  passos = 0; const om = bk(adj); somaP('BK pivo', passos);
  passos = 0; const L = listar4(adj); somaP('listar4', passos);
  if (!L.length) { if (om >= 4) throw new Error('D4 falhou'); return; }
  R.com4++;
  const { cv, ce, ct } = contar(L, L.map(() => true));
  const tV = 1 + Math.max(...cv.map(c => maxM(m => C(m, 3), c)));
  const tE = 2 + Math.max(...[...ce.values()].map(c => maxM(m => C(m, 2), c)));
  const tT = 3 + Math.max(...ct.values());
  passos = 0; let tN = 4;
  for (let k = Math.min(tV, tE, tT); k >= 4; k--) if (sobrevive(L, k) >= k) { tN = k; break; }
  somaP('nucleo', passos);
  for (const [nome, t] of [['V', tV], ['E', tE], ['T', tT], ['nucleo', tN]]) { if (t < om) throw new Error(`teto ${nome} abaixo de ω`); if (t === om) R.exato[nome]++; }
  if (tN > om) { R.falta.set(tN - om, (R.falta.get(tN - om) || 0) + 1); if (!R.ex) R.ex = `ω=${om} nucleo=${tN} T=${tT} E=${tE} V=${tV}`; }
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const t0 = Date.now();
if (modo === 'adversario') { // subida: troca uma aresta por vez, aceita se (nucleo - ω) não cai; procura o maior excesso
  const r = rng(99 + n), tetoN = adj => { const L = listar4(adj); if (!L.length) return null; let t = 4; for (let k = n; k >= 4; k--) if (sobrevive(L, k) >= k) { t = k; break; } return t; };
  let melhor = { d: 0 }, rein = 0;
  for (; rein < Q; rein++) {
    const adj = adjDe(() => r() < 0.6 + 0.3 * r()); let om = bk(adj), t = tetoN(adj), d = t === null ? -1 : t - om;
    for (let p = 0; p < 400; p++) {
      const a = Math.floor(r() * n); let b = Math.floor(r() * (n - 1)); if (b >= a) b++;
      adj[a] ^= 1 << b; adj[b] ^= 1 << a;
      const om2 = bk(adj), t2 = tetoN(adj), d2 = t2 === null ? -1 : t2 - om2;
      if (d2 >= d) { d = d2; om = om2; t = t2; } else { adj[a] ^= 1 << b; adj[b] ^= 1 << a; }
    }
    if (d > melhor.d) { const aus = []; for (let y = 1; y < n; y++) for (let x = 0; x < y; x++) if (!(adj[x] >> y & 1)) aus.push(`${x + 1}-${y + 1}`); melhor = { d, om, t, aus: aus.join(',') }; }
  }
  console.log(`ADVERSARIO | n=${n} | reinicios=${rein} x 400 trocas | maior excesso nucleo - ω: ${melhor.d}${melhor.d > 0 ? ` | ω=${melhor.om} nucleo=${melhor.t} ausentes=[${melhor.aus}]` : ''} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(0);
}
if (modo === 'todos') { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) analisar(adjDe(e => (g >>> e) & 1)); }
else { const r = rng(4444 + n); for (let i = 0; i < Q; i++) { const q = modo === 'denso' ? 0.05 + 0.93 * r() : 0.5; analisar(adjDe(() => r() < q)); } }
const pct = x => `${(100 * x / R.com4).toFixed(2)}% (${x})`;
console.log(`${modo.toUpperCase()} | n=${n} | grafos=${R.total} | com 4-clique: ${R.com4} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
console.log(`  teto = ω (entre os com 4-clique): V=${pct(R.exato.V)} | E=${pct(R.exato.E)} | T=${pct(R.exato.T)} | nucleo=${pct(R.exato.nucleo)}`);
console.log(`  nucleo acima de ω por: ${[...R.falta].sort((a, b) => a[0] - b[0]).map(([d, c]) => `+${d}:${c}`).join(' ') || 'nunca'}${R.ex ? ` | ex: ${R.ex}` : ''}`);
console.log('  passos medio / MAXIMO: ' + Object.entries(R.ps).map(([k, [s, m]]) => `${k}=${(s / R.total).toFixed(0)}/${m}`).join(' | '));
