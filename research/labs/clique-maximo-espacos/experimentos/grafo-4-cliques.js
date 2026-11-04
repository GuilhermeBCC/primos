// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.grafo-4-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Ideia do Guilherme (2026-11-04): montar um grafo novo G4 em que cada VÉRTICE é um 4-clique de G e cada ARESTA liga
// dois 4-cliques que dividem um triângulo (a ligação "por 4-clique: triângulo", que cresce linear: 4·(n−4) em K_n).
// O script:
//   exemplo          — mostra a tabela de adjacência de G4 para K6 (15 vértices) e para um grafo pequeno com buraco;
//   medir N Q        — sorteia Q grafos de N vértices (densidade variada) e mede: vértices/arestas/grau de G4, ω(G),
//                      ω(G4), e confere a hipótese H abaixo.
// Hipótese H (a conferir, não provada aqui): ω(G4) = max( max_t c4(t), 5 se ω(G) >= 5 ), onde c4(t) = quantos 4-cliques
//   contêm o triângulo t. Motivo: 4-conjuntos que se cruzam dois a dois em 3 vértices ou têm um triângulo comum, ou
//   cabem num mesmo 5-conjunto.
// Uso: node grafo-4-cliques.js exemplo | node grafo-4-cliques.js medir N Q
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function omegaArr(adj, N) { // BK com pivô; adj = array de BigInt (serve para G e para G4)
  let best = 0; const pcB = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
  const bitsB = x => { const o = []; let i = 0; while (x) { if (x & 1n) o.push(i); x >>= 1n; i++; } return o; };
  (function rec(r, P, X) {
    if (!P && !X) { best = Math.max(best, r); return; }
    if (r + pcB(P) <= best) return;
    let piv = -1, m = -1; for (const u of bitsB(P | X)) { const g = pcB(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bitsB(P & ~adj[piv])) { const b = 1n << BigInt(v); rec(r + 1, P & adj[v], X & adj[v]); P &= ~b; X |= b; }
  })(0, (1n << BigInt(N)) - 1n, 0n);
  return best;
}
function grafo4(adj, n) { // vértices = 4-cliques (máscara), arestas = dividem 3 vértices
  const Q = [];
  for (let a = 0; a < n; a++) for (const b of bits(adj[a] & ~((2 << a) - 1))) { const Nab = adj[a] & adj[b];
    for (const c of bits(Nab & ~((2 << b) - 1))) for (const d of bits(Nab & adj[c] & ~((2 << c) - 1))) Q.push(1 << a | 1 << b | 1 << c | 1 << d); }
  const A = Q.map(() => 0n);
  for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) if (pc(Q[i] & Q[j]) === 3) { A[i] |= 1n << BigInt(j); A[j] |= 1n << BigInt(i); }
  return { Q, A };
}
const nome = q => bits(q).map(v => v + 1).join('');
const adjDeAus = (N, aus) => { const a = new Array(N).fill((1 << N) - 1).map((x, i) => x & ~(1 << i)); if (aus) for (const s of aus.split(',')) { const [x, y] = s.split('-').map(t => +t - 1); a[x] &= ~(1 << y); a[y] &= ~(1 << x); } return a; };
function tabela(titulo, adj, n) {
  const { Q, A } = grafo4(adj, n), E = A.reduce((s, x) => s + bits32(x), 0) / 2;
  console.log(`\n${titulo}: G4 tem ${Q.length} vértices e ${E} arestas | ω(G)=${omegaArr(adj.map(BigInt), n)} | ω(G4)=${omegaArr(A, Q.length)}`);
  console.log('      ' + Q.map(nome).join(' ') + ' | grau');
  Q.forEach((q, i) => console.log(nome(q) + '  ' + Q.map((_, j) => (A[i] >> BigInt(j) & 1n ? '  1 ' : '  . ')).join(' ') + ' | ' + bits32(A[i])));
}
function bits32(x) { let c = 0; while (x) { x &= x - 1n; c++; } return c; }
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
if (modo === 'exemplo') {
  tabela('K6 (todos ligados)', adjDeAus(6, ''), 6);
  tabela('6 vértices sem a aresta 1-2', adjDeAus(6, '1-2'), 6);
} else if (modo === 'medir') {
  const n = +a1, Q = +a2, r = rng(7070 + n), t0 = Date.now();
  let tot = 0, comQ = 0, okH = 0, maxV = 0, maxE = 0, maxGrau = 0, ex = null; const pares = new Map();
  for (let i = 0; i < Q; i++) {
    const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0);
    for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    tot++; const { Q: L, A } = grafo4(adj, n); if (!L.length) continue; comQ++;
    const om = omegaArr(adj.map(BigInt), n), om4 = omegaArr(A, L.length);
    const ct = new Map(); for (const x of L) for (const v of bits(x)) { const t = x & ~(1 << v); ct.set(t, (ct.get(t) || 0) + 1); }
    const h = Math.max(...ct.values(), om >= 5 ? 5 : 0);
    if (h === om4) okH++; else if (!ex) ex = `ω(G)=${om} ω(G4)=${om4} H=${h}`;
    const k = `${om}->${om4}`; pares.set(k, (pares.get(k) || 0) + 1);
    maxV = Math.max(maxV, L.length); const E = A.reduce((s, x) => s + bits32(x), 0) / 2; maxE = Math.max(maxE, E);
    for (const x of A) maxGrau = Math.max(maxGrau, bits32(x));
  }
  console.log(`MEDIR | n=${n} | grafos=${tot} | com 4-clique: ${comQ} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`  G4 maior: ${maxV} vértices, ${maxE} arestas, grau máximo ${maxGrau} (teto em K_n: 4·(n−4) = ${4 * (n - 4)})`);
  console.log(`  hipótese H (ω(G4) = max(max c4(t), 5 se ω>=5)): vale em ${okH} de ${comQ}${ex ? ` | falha ex: ${ex}` : ''}`);
  console.log(`  ω(G) -> ω(G4): ${[...pares].sort().map(([k, c]) => `${k}:${c}`).join(' ')}`);
} else if (modo === 'nucleo' || modo === 'testemunhas') {
  // nucleo N Q: núcleo por GRAU em G4 contra ω(G) e contra o núcleo D3 (vértice/aresta/triângulo).
  // Núcleo por grau, para k candidato: tira o 4-clique com menos de 4·(k−4) vizinhos vivos em G4; repete.
  // Dedução: dentro de um k-clique, cada 4-clique tem exatamente 4·(k−4) vizinhos, então um k-clique nunca perde nada.
  // Se sobram menos de k vértices de G (união dos 4-cliques vivos) ou menos de C(k,4) 4-cliques, ω < k.
  // Teto = maior k que sobrevive. Passos = uma visita a um 4-clique vivo numa rodada.
  const C = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
  let passos = 0;
  function nucleoGrau(L, A, k) {
    const viz = A.map(x => { const o = []; let i = 0; while (x) { if (x & 1n) o.push(i); x >>= 1n; i++; } return o; });
    const vivo = L.map(() => true), grau = viz.map(v => v.length), fila = [];
    L.forEach((_, i) => { passos++; if (grau[i] < 4 * (k - 4)) { vivo[i] = false; fila.push(i); } });
    while (fila.length) { const i = fila.pop(); for (const j of viz[i]) { passos++; if (vivo[j] && --grau[j] < 4 * (k - 4)) { vivo[j] = false; fila.push(j); } } }
    let m = 0, c = 0; L.forEach((q, i) => { if (vivo[i]) { m |= q; c++; } });
    return pc(m) >= k && c >= C(k, 4);
  }
  function nucleoD3(L, k) {
    const vivo = L.map(() => true);
    for (;;) {
      const cnt = new Map(); L.forEach((q, i) => { if (!vivo[i]) return; passos++; for (let s = q; s; s = (s - 1) & q) if (s !== q) cnt.set(s, (cnt.get(s) || 0) + 1); });
      let mudou = false;
      L.forEach((q, i) => { if (!vivo[i]) return; passos++; for (let s = q; s; s = (s - 1) & q) if (s !== q && cnt.get(s) < C(k - pc(s), 4 - pc(s))) { vivo[i] = false; mudou = true; break; } });
      if (!mudou) { let m = 0; L.forEach((q, i) => { if (vivo[i]) m |= q; }); return pc(m) >= k; }
    }
  }
  const teto = (f, n) => { for (let k = n; k > 4; k--) if (f(k)) return k; return 4; };
  const R = { tot: 0, g: 0, d: 0, gd: 0, excG: new Map(), excD: new Map(), pG: 0, pD: 0, pGm: 0, pDm: 0, ex: null };
  const analisar = (adj, n) => {
    const { Q: L, A } = grafo4(adj, n); if (!L.length) return; const om = omegaArr(adj.map(BigInt), n); if (om < 4) throw new Error('D4');
    R.tot++;
    passos = 0; const tg = teto(k => nucleoGrau(L, A, k), n); R.pG += passos; R.pGm = Math.max(R.pGm, passos);
    passos = 0; const td = teto(k => nucleoD3(L, k), n); R.pD += passos; R.pDm = Math.max(R.pDm, passos);
    if (tg < om || td < om) throw new Error(`teto abaixo de ω: grau=${tg} D3=${td} ω=${om}`);
    if (tg === om) R.g++; if (td === om) R.d++; if (tg === td) R.gd++;
    R.excG.set(tg - om, (R.excG.get(tg - om) || 0) + 1); R.excD.set(td - om, (R.excD.get(td - om) || 0) + 1);
    if (tg > om && !R.ex) { const aus = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) aus.push(`${a + 1}-${b + 1}`); R.ex = `n=${n} ω=${om} grau=${tg} D3=${td} ausentes=[${aus}]`; }
  };
  const t0 = Date.now(); let n;
  if (modo === 'testemunhas') { // os grafos que enganaram o núcleo D3 (nucleo-j.js testemunhas)
    for (const [N, aus] of [[10, '1-2,2-3,3-4,1-5,2-5,2-6,3-6,4-7,4-8,8-9,4-10,7-10'],
      [12, '1-2,2-4,2-5,2-7,5-7,2-8,3-8,4-9,2-10,6-10,1-11,3-11,4-11,5-11,6-11,10-11,1-12'],
      [14, '2-3,3-4,3-5,1-7,3-7,4-7,5-7,2-8,7-8,3-9,4-9,1-10,5-11,7-11,6-12,7-12,1-13,2-13,3-13,4-13,6-13,8-13,9-13,1-14,3-14,5-14,8-14,9-14,10-14,12-14']]) {
      const adj = adjDeAus(N, aus), { Q: L, A } = grafo4(adj, N);
      console.log(`TESTEMUNHA n=${N} | ω=${omegaArr(adj.map(BigInt), N)} | nucleo grau=${teto(k => nucleoGrau(L, A, k), N)} | nucleo D3=${teto(k => nucleoD3(L, k), N)}`);
    }
    process.exit(0);
  }
  if (a1 === 'emparelhamento') { // nucleo emparelhamento NMAX: K_n sem m arestas que não se tocam (1-2, 3-4, ...)
    console.log('n | m | ω | nucleo grau | nucleo D3 | excesso D3');
    for (let N = 6; N <= +a2; N++) for (let m = 1; 2 * m <= N; m++) {
      const aus = []; for (let i = 0; i < m; i++) aus.push(`${2 * i + 1}-${2 * i + 2}`);
      const adj = adjDeAus(N, aus.join(',')), { Q: L, A } = grafo4(adj, N), om = omegaArr(adj.map(BigInt), N);
      const tg = teto(k => nucleoGrau(L, A, k), N), td = teto(k => nucleoD3(L, k), N);
      console.log(`${N} | ${m} | ${om} | ${tg} | ${td} | ${td - om}`);
    }
    process.exit(0);
  }
  n = +a1; const Q = +a2, r = rng(9090 + n);
  for (let i = 0; i < Q; i++) { const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } analisar(adj, n); }
  const h = m => [...m].sort((a, b) => a[0] - b[0]).map(([d, c]) => `+${d}:${c}`).join(' ');
  console.log(`NUCLEO | n=${n} | grafos com 4-clique: ${R.tot} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`  teto = ω: grau em G4 ${R.g} | D3 ${R.d} | os dois iguais entre si: ${R.gd}`);
  console.log(`  excesso grau: ${h(R.excG)} | excesso D3: ${h(R.excD)}`);
  console.log(`  passos medio/MAXIMO: grau ${(R.pG / R.tot).toFixed(0)}/${R.pGm} | D3 ${(R.pD / R.tot).toFixed(0)}/${R.pDm}`);
  if (R.ex) console.log(`  ex de excesso no grau: ${R.ex}`);
}
