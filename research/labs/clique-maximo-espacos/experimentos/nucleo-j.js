// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.nucleo-j
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-03): subir a peça do núcleo de 4 para 5 e 6 vértices (quatro-cliques.js, D3) e ver se o
// grafo que enganou o núcleo de 4 também engana os de 5 e 6; medir quanto custa cada passo a mais de exatidão.
// Núcleo de j (dedução, generaliza D2/D3): num k-clique, cada i-subconjunto (1 <= i < j) está em C(k-i, j-i) dos seus
// j-cliques. Para um k candidato, tira repetidamente o j-clique que tem algum i-subconjunto com menos de C(k-i, j-i)
// j-cliques vivos. Um k-clique nunca perde nada. Se sobrarem menos de k vértices, ω < k. Teto = maior k que sobrevive.
// Sem nenhum j-clique: ω < j, e o teto é j - 1.
// Custo: listar j-cliques (até C(n,j)) + descascar (2^j - 2 subconjuntos por j-clique, por rodada): polinomial em n
// para j fixo.
// Uso: node nucleo-j.js minimo N Q W JMAX | node nucleo-j.js testemunhas | node nucleo-j.js denso N Q [JMAX] | node nucleo-j.js adversario N R J
// (denso sem JMAX = 6 repete a rodada de 4..6; com JMAX usa só grafos com ω >= JMAX)
'use strict';
const [modo, a1, a2, a3] = process.argv.slice(2);
let passos = 0, n = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const C = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
function omega(adj) {
  let best = 0;
  (function rec(R, P, X) {
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  return best;
}
function listarJ(adj, j) { // j-cliques como máscara
  const L = [];
  (function rec(R, P, t) { if (t === j) { L.push(R); return; } for (const v of bits(P)) { passos++; rec(R | 1 << v, P & adj[v] & ~((2 << v) - 1), t + 1); } })(0, (1 << n) - 1, 0);
  return L;
}
function subs(q) { const vs = bits(q), o = []; for (let s = 1; s < (1 << vs.length) - 1; s++) { let m = 0; for (let i = 0; i < vs.length; i++) if (s >> i & 1) m |= 1 << vs[i]; o.push(m); } return o; }
function tetoJ(adj, j, cap = Infinity) { // cap: um teto já conhecido (o núcleo menor); k acima dele nem é testado
  const L = listarJ(adj, j);
  if (!L.length) return j - 1;
  const S = L.map(subs);
  const sobra = k => {
    const vivo = L.map(() => true);
    for (;;) {
      const cnt = new Map();
      L.forEach((q, i) => { if (vivo[i]) for (const s of S[i]) { passos++; cnt.set(s, (cnt.get(s) || 0) + 1); } });
      let mudou = false;
      L.forEach((q, i) => { if (!vivo[i]) return; for (const s of S[i]) { passos++; if (cnt.get(s) < C(k - pc(s), j - pc(s))) { vivo[i] = false; mudou = true; break; } } });
      if (!mudou) { let m = 0; L.forEach((q, i) => { if (vivo[i]) m |= q; }); return pc(m); }
    }
  };
  let maxGrau = 0; for (let v = 0; v < n; v++) maxGrau = Math.max(maxGrau, pc(adj[v]));
  for (let k = Math.min(maxGrau + 1, cap); k > j; k--) if (sobra(k) >= k) return k;
  return j;
}
const adjDeAus = (N, aus) => { const a = new Array(N).fill((1 << N) - 1).map((x, i) => x & ~(1 << i)); for (const s of aus.split(',')) { const [x, y] = s.split('-').map(t => +t - 1); a[x] &= ~(1 << y); a[y] &= ~(1 << x); } return a; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const t0 = Date.now();
if (modo === 'testemunhas') { // os grafos que a busca adversária de quatro-cliques.js achou contra o núcleo de 4
  const T = [[10, '1-2,2-3,3-4,1-5,2-5,2-6,3-6,4-7,4-8,8-9,4-10,7-10'],
    [12, '1-2,2-4,2-5,2-7,5-7,2-8,3-8,4-9,2-10,6-10,1-11,3-11,4-11,5-11,6-11,10-11,1-12'],
    [14, '2-3,3-4,3-5,1-7,3-7,4-7,5-7,2-8,7-8,3-9,4-9,1-10,5-11,7-11,6-12,7-12,1-13,2-13,3-13,4-13,6-13,8-13,9-13,1-14,3-14,5-14,8-14,9-14,10-14,12-14']];
  for (const [N, aus] of T) { n = N; const adj = adjDeAus(N, aus), om = omega(adj); console.log(`TESTEMUNHA n=${N} | ω=${om} | ` + [4, 5, 6].map(j => `nucleo${j}=${tetoJ(adj, j)}`).join(' | ')); }
} else if (modo === 'denso') { // denso N Q [JMAX]: só grafos com ω >= JMAX, núcleos de 4 até JMAX
  n = +a1; const Q = +a2, JMAX = +(a3 || 6), JS = []; for (let j = 4; j <= JMAX; j++) JS.push(j);
  const r = rng(8080 + n + (JMAX === 6 ? 0 : 1000 * JMAX)), R = {}, exc = {}, hist = {}; for (const j of JS) { R[j] = [0, 0, 0]; exc[j] = 0; hist[j] = new Map(); }
  let tot = 0;
  for (let i = 0; i < Q; i++) {
    const q = 0.05 + 0.93 * r(), adj = adjDe(() => r() < q), om = omega(adj);
    if (om < JMAX) continue; tot++;
    let cap = Infinity; // cada núcleo começa do teto do anterior (os dois são tetos válidos)
    for (const j of JS) { passos = 0; const t = tetoJ(adj, j, cap); cap = Math.min(cap, t); if (t < om) throw new Error('teto abaixo'); if (t === om) R[j][0]++; exc[j] = Math.max(exc[j], t - om); hist[j].set(t - om, (hist[j].get(t - om) || 0) + 1); R[j][1] += passos; R[j][2] = Math.max(R[j][2], passos); }
  }
  console.log(`DENSO | n=${n} | grafos com ω>=${JMAX}: ${tot} (de ${Q} sorteados) | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  for (const j of JS) console.log(`  nucleo${j}: teto = ω em ${(100 * R[j][0] / tot).toFixed(2)}% (${R[j][0]}) | maior excesso ${exc[j]} | excesso: ${[...hist[j]].sort((a, b) => a[0] - b[0]).map(([d, c]) => `+${d}:${c}`).join(' ')} | passos medio/MAXIMO ${(R[j][1] / tot).toFixed(0)}/${R[j][2]}`);
} else if (modo === 'omegafixo') { // omegafixo N Q W [JMAX]: Q grafos com ω exatamente W; núcleos de 4 até JMAX (padrão W)
  n = +a1; const Q = +a2, W = +a3, JMAX = +(process.argv[6] || W), JS = []; for (let j = 4; j <= JMAX; j++) JS.push(j);
  const r = rng(3030 + 100 * n + W), R = {}, exc = {}; for (const j of JS) { R[j] = [0, 0]; exc[j] = 0; }
  let q = 0.5, tot = 0, tent = 0;
  while (tot < Q && tent < 200 * Q) {
    tent++; const adj = adjDe(() => r() < q), om = omega(adj);
    if (om !== W) { q = Math.min(0.98, Math.max(0.05, q + (om < W ? 0.01 : -0.01))); continue; } // densidade se ajusta para ω cair em W
    tot++;
    for (const j of JS) { passos = 0; const t = tetoJ(adj, j); if (t < om) throw new Error('teto abaixo'); if (t === om) R[j][0]++; exc[j] = Math.max(exc[j], t - om); R[j][1] = Math.max(R[j][1], passos); }
  }
  console.log(`OMEGA FIXO | ω=${W} | n=${n} | grafos=${tot} (densidade final ${q.toFixed(2)}) | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log('  ' + JS.map(j => `nucleo${j}: ${(100 * R[j][0] / tot).toFixed(2)}% erro max ${exc[j]} passos MAX ${R[j][1]}`).join(' | '));
} else if (modo === 'minimo') { // minimo N Q W JMAX: por grafo, a menor peça j (4..JMAX) cujo teto = ω; sobe j e para no primeiro acerto
  n = +a1; const Q = +a2, W = +a3, JMAX = +process.argv[6];
  const r = rng(5050 + 100 * n + W), hist = new Map(); let q = 0.5, tot = 0, tent = 0, pmax = 0, cert = 0;
  while (tot < Q && tent < 200 * Q) {
    tent++; const adj = adjDe(() => r() < q), om = omega(adj);
    if (om !== W) { q = Math.min(0.98, Math.max(0.05, q + (om < W ? 0.01 : -0.01))); continue; }
    tot++; passos = 0; let cap = Infinity, jm = JMAX + 1;
    for (let j = 4; j <= JMAX; j++) { const t = tetoJ(adj, j, cap); cap = Math.min(cap, t); if (t === om) { jm = j; if (t === j) cert++; break; } }
    hist.set(jm, (hist.get(jm) || 0) + 1); pmax = Math.max(pmax, passos);
  }
  const h = [...hist].sort((a, b) => a[0] - b[0]).map(([j, c]) => `${j > JMAX ? '>' + JMAX : j}:${c}`).join(' ');
  console.log(`MINIMO | ω=${W} | n=${n} | grafos=${tot} (densidade final ${q.toFixed(2)}) | menor peça: ${h} | pararam com teto = j: ${cert} | passos MAX ${pmax} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
} else if (modo === 'adversario') { // subida: troca arestas para aumentar tetoJ - ω
  n = +a1; const REIN = +a2, J = +a3, r = rng(1212 + n * 10 + J); let melhor = { d: 0 };
  for (let k = 0; k < REIN; k++) {
    let adj; do adj = adjDe(() => r() < 0.6 + 0.35 * r()); while (omega(adj) < J); // só vale grafo com ω >= J
    let d = tetoJ(adj, J) - omega(adj);
    for (let p = 0; p < 300; p++) {
      const x = Math.floor(r() * n); let y = Math.floor(r() * (n - 1)); if (y >= x) y++;
      adj[x] ^= 1 << y; adj[y] ^= 1 << x;
      const om = omega(adj), d2 = om >= J ? tetoJ(adj, J) - om : -1;
      if (d2 >= d) d = d2; else { adj[x] ^= 1 << y; adj[y] ^= 1 << x; }
    }
    if (d > melhor.d) { const aus = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) aus.push(`${a + 1}-${b + 1}`); melhor = { d, om: omega(adj), aus: aus.join(',') }; }
  }
  console.log(`ADVERSARIO | n=${n} | nucleo${J} | ${REIN} reinicios x 300 trocas | maior excesso: ${melhor.d}${melhor.d > 0 ? ` | ω=${melhor.om} ausentes=[${melhor.aus}]` : ''} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
