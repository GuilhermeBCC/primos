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
  const A = Q.map(() => 0n), B = Q.map(() => 0n); // A: dividem triângulo (3 vértices); B: dividem só uma aresta (2)
  for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) { const s = pc(Q[i] & Q[j]);
    if (s === 3) { A[i] |= 1n << BigInt(j); A[j] |= 1n << BigInt(i); } else if (s === 2) { B[i] |= 1n << BigInt(j); B[j] |= 1n << BigInt(i); } }
  return { Q, A, B };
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
if (modo === 'raiox') { // raiox exemplo N AUSENTES | raiox medir N Q
  // Raio-x de cada linha q de G4 (um 4-clique), sem núcleo:
  //   s3, s2, s1, s0 = quantas outras linhas dividem 3, 2, 1, 0 vértices com q (espectro de cruzamento);
  //   ext  = vizinhos comuns dos 4 vértices de q em G (quantos 5-cliques contêm q);
  //   minT = menor c4 entre os 4 triângulos de q.
  //   noMax = q está dentro de algum clique máximo? (ω do G restrito a ext, + 4 == ω).
  // Pergunta: a linha com o MAIOR valor de um sinal está sempre num clique máximo? Empate conta no pior caso: se
  // alguma linha empatada no topo não está num clique máximo, conta como falha (critério do lab).
  const raio = (adj, n) => {
    const { Q } = grafo4(adj, n); if (!Q.length) return null;
    const om = omegaArr(adj.map(BigInt), n), ct = new Map();
    for (const x of Q) for (const v of bits(x)) { const t = x & ~(1 << v); ct.set(t, (ct.get(t) || 0) + 1); }
    const rows = Q.map(q => {
      const s = [0, 0, 0, 0]; for (const p of Q) if (p !== q) s[pc(p & q)]++;
      let N = (1 << n) - 1; for (const v of bits(q)) N &= adj[v];
      const sub = bits(N), sa = sub.map(v => BigInt(bits(adj[v] & N).reduce((m, u) => m | 1 << sub.indexOf(u), 0)));
      const omSub = sub.length ? omegaArr(sa, sub.length) : 0;
      return { q, s3: s[3], s2: s[2], s1: s[1], s0: s[0], ext: pc(N), minT: Math.min(...bits(q).map(v => ct.get(q & ~(1 << v)))), noMax: 4 + omSub === om };
    });
    return { om, rows };
  };
  const SINAIS = ['s3', 's2', 's1', 'ext', 'minT'];
  if (a1 === 'exemplo') {
    const n = +a2, adj = adjDeAus(n, process.argv[5] || ''), R = raio(adj, n);
    console.log(`G: ${n} vértices, ausentes [${process.argv[5] || 'nenhuma'}] | ω=${R.om} | linhas de G4: ${R.rows.length}`);
    console.log('linha | s3 | s2 | s1 | s0 | ext | minT | num clique máximo?');
    for (const r of R.rows) console.log(`${nome(r.q)} | ${r.s3} | ${r.s2} | ${r.s1} | ${r.s0} | ${r.ext} | ${r.minT} | ${r.noMax ? 'sim' : 'nao'}`);
  } else {
    const n = +a2, Q = +process.argv[5], r = rng(5151 + n), ok = {}, t0 = Date.now(); let tot = 0, frac = 0; const ex = {};
    for (const s of SINAIS) ok[s] = 0;
    for (let i = 0; i < Q; i++) {
      const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0);
      for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
      const R = raio(adj, n); if (!R) continue; tot++; frac += R.rows.filter(x => x.noMax).length / R.rows.length;
      for (const s of SINAIS) { const top = Math.max(...R.rows.map(x => x[s])); if (R.rows.filter(x => x[s] === top).every(x => x.noMax)) ok[s]++;
        else if (!ex[s]) { const aus = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) aus.push(`${a + 1}-${b + 1}`); ex[s] = `ω=${R.om} ausentes=[${aus}]`; } }
    }
    console.log(`RAIOX | n=${n} | grafos com 4-clique: ${tot} | linhas que estão num clique máximo, média: ${(100 * frac / tot).toFixed(1)}% | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    console.log('  o topo do sinal está sempre num clique máximo (pior caso, empate conta contra): ' + SINAIS.map(s => `${s} ${ok[s]}/${tot}`).join(' | '));
    for (const s of SINAIS) if (ex[s]) console.log(`  falha ${s}: ${ex[s]}`);
  }
} else if (modo === 'depara') { // depara N AUSENTES: cada clique de G -> o bloco que ele vira em G4, medido na tabela
  const n = +a1, adj = adjDeAus(n, a2 || ''), { Q, A, B } = grafo4(adj, n), idx = new Map(Q.map((q, i) => [q, i]));
  const Cn = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
  const todos = []; (function rec(R, P) { if (pc(R) >= 4) todos.push(R); for (const v of bits(P)) rec(R | 1 << v, P & adj[v] & ~((2 << v) - 1)); })(0, (1 << n) - 1);
  const maximal = R => { for (let v = 0; v < n; v++) if (!(R >> v & 1) && (adj[v] & R) === R) return false; return true; };
  const E3 = A.reduce((s, x) => s + bits32(x), 0) / 2, E2 = B.reduce((s, x) => s + bits32(x), 0) / 2;
  console.log(`G: ${n} vértices, ausentes [${a2 || 'nenhuma'}] | G4: ${Q.length} linhas, ${E3} ligações por triângulo, ${E2} por aresta`);
  console.log('\nCONTAGEM: tamanho k | quantos k-cliques em G | linhas de G4 por bloco C(k,4) | lig. triângulo por linha 4(k−4) | lig. aresta por linha 6·C(k−4,2)');
  for (let k = 4; k <= n; k++) { const c = todos.filter(R => pc(R) === k).length; if (c) console.log(`${k} | ${c} | ${Cn(k, 4)} | ${4 * (k - 4)} | ${6 * Cn(k - 4, 2)}`); }
  console.log('\nDE-PARA dos cliques MAXIMAIS (não cabem num maior):');
  console.log('clique de G | k | linhas de G4 no bloco | todas presentes? | lig. triângulo dentro (min-max) | lig. aresta dentro (min-max) | linhas');
  for (const R of todos.filter(maximal).sort((x, y) => pc(y) - pc(x) || x - y)) {
    const sub = []; for (const q of Q) if ((q & R) === q) sub.push(q);
    const mask = sub.reduce((m, q) => m | 1n << BigInt(idx.get(q)), 0n);
    const t = sub.map(q => bits32(A[idx.get(q)] & mask)), e = sub.map(q => bits32(B[idx.get(q)] & mask));
    const k = pc(R);
    console.log(`{${bits(R).map(v => v + 1).join(',')}} | ${k} | ${sub.length} | ${sub.length === Cn(k, 4) ? 'sim' : 'NAO'} | ${Math.min(...t)}-${Math.max(...t)} (esperado ${4 * (k - 4)}) | ${Math.min(...e)}-${Math.max(...e)} (esperado ${6 * Cn(k - 4, 2)}) | ${sub.map(nome).join(' ')}`);
  }
} else if (modo === 'exemplo') {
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
  // Com B (ligação por aresta): também tira o 4-clique com menos de 6·C(k−4,2) vizinhos-por-aresta vivos.
  // Dedução: dentro de um k-clique, cada 4-clique divide exatamente 2 vértices com 6·C(k−4,2) dos outros.
  const lista = x => { const o = []; let i = 0; while (x) { if (x & 1n) o.push(i); x >>= 1n; i++; } return o; };
  function nucleoGrau(L, A, k, B) {
    const viz = A.map(lista), vizB = B ? B.map(lista) : L.map(() => []);
    const lim = 4 * (k - 4), limB = B ? 6 * C(k - 4, 2) : 0;
    const vivo = L.map(() => true), grau = viz.map(v => v.length), grauB = vizB.map(v => v.length), fila = [];
    const tira = i => { vivo[i] = false; fila.push(i); };
    L.forEach((_, i) => { passos++; if (grau[i] < lim || grauB[i] < limB) tira(i); });
    while (fila.length) { const i = fila.pop();
      for (const j of viz[i]) { passos++; if (vivo[j] && --grau[j] < lim) tira(j); }
      for (const j of vizB[i]) { passos++; if (vivo[j] && --grauB[j] < limB) tira(j); } }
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
  const R = { tot: 0, g: 0, d: 0, gd: 0, excG: new Map(), excD: new Map(), pG: 0, pD: 0, pGm: 0, pDm: 0, ex: null,
    b: 0, excB: new Map(), pB: 0, pBm: 0, bMelhorD3: 0, d3MelhorB: 0, exB: null };
  const aus = (adj, n) => { const o = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) o.push(`${a + 1}-${b + 1}`); return o.join(','); };
  const analisar = (adj, n) => {
    const { Q: L, A, B } = grafo4(adj, n); if (!L.length) return; const om = omegaArr(adj.map(BigInt), n); if (om < 4) throw new Error('D4');
    R.tot++;
    passos = 0; const tg = teto(k => nucleoGrau(L, A, k), n); R.pG += passos; R.pGm = Math.max(R.pGm, passos);
    passos = 0; const td = teto(k => nucleoD3(L, k), n); R.pD += passos; R.pDm = Math.max(R.pDm, passos);
    passos = 0; const tb = teto(k => nucleoGrau(L, A, k, B), n); R.pB += passos; R.pBm = Math.max(R.pBm, passos);
    if (tg < om || td < om || tb < om) throw new Error(`teto abaixo de ω: grau=${tg} grau+aresta=${tb} D3=${td} ω=${om}`);
    if (tg === om) R.g++; if (td === om) R.d++; if (tg === td) R.gd++; if (tb === om) R.b++;
    if (tb < td) { R.bMelhorD3++; if (!R.exB) R.exB = `n=${n} ω=${om} grau+aresta=${tb} D3=${td} ausentes=[${aus(adj, n)}]`; }
    if (td < tb) R.d3MelhorB++;
    R.excG.set(tg - om, (R.excG.get(tg - om) || 0) + 1); R.excD.set(td - om, (R.excD.get(td - om) || 0) + 1); R.excB.set(tb - om, (R.excB.get(tb - om) || 0) + 1);
    if (tg > om && !R.ex) R.ex = `n=${n} ω=${om} grau=${tg} D3=${td} ausentes=[${aus(adj, n)}]`;
  };
  const t0 = Date.now(); let n;
  if (modo === 'testemunhas') { // os grafos que enganaram o núcleo D3 (nucleo-j.js testemunhas)
    for (const [N, aus] of [[10, '1-2,2-3,3-4,1-5,2-5,2-6,3-6,4-7,4-8,8-9,4-10,7-10'],
      [12, '1-2,2-4,2-5,2-7,5-7,2-8,3-8,4-9,2-10,6-10,1-11,3-11,4-11,5-11,6-11,10-11,1-12'],
      [14, '2-3,3-4,3-5,1-7,3-7,4-7,5-7,2-8,7-8,3-9,4-9,1-10,5-11,7-11,6-12,7-12,1-13,2-13,3-13,4-13,6-13,8-13,9-13,1-14,3-14,5-14,8-14,9-14,10-14,12-14']]) {
      const adj = adjDeAus(N, aus), { Q: L, A, B } = grafo4(adj, N);
      console.log(`TESTEMUNHA n=${N} | ω=${omegaArr(adj.map(BigInt), N)} | nucleo grau=${teto(k => nucleoGrau(L, A, k), N)} | grau+aresta=${teto(k => nucleoGrau(L, A, k, B), N)} | nucleo D3=${teto(k => nucleoD3(L, k), N)}`);
    }
    process.exit(0);
  }
  if (a1 === 'emparelhamento') { // nucleo emparelhamento NMAX: K_n sem m arestas que não se tocam (1-2, 3-4, ...)
    console.log('n | m | ω | nucleo grau | grau+aresta | nucleo D3 | excesso D3 | excesso grau+aresta');
    for (let N = 6; N <= +a2; N++) for (let m = 1; 2 * m <= N; m++) {
      const aus = []; for (let i = 0; i < m; i++) aus.push(`${2 * i + 1}-${2 * i + 2}`);
      const adj = adjDeAus(N, aus.join(',')), { Q: L, A, B } = grafo4(adj, N), om = omegaArr(adj.map(BigInt), N);
      const tg = teto(k => nucleoGrau(L, A, k), N), tb = teto(k => nucleoGrau(L, A, k, B), N), td = teto(k => nucleoD3(L, k), N);
      console.log(`${N} | ${m} | ${om} | ${tg} | ${tb} | ${td} | ${td - om} | ${tb - om}`);
    }
    process.exit(0);
  }
  n = +a1; const Q = +a2, r = rng(9090 + n);
  for (let i = 0; i < Q; i++) { const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } analisar(adj, n); }
  const h = m => [...m].sort((a, b) => a[0] - b[0]).map(([d, c]) => `+${d}:${c}`).join(' ');
  console.log(`NUCLEO | n=${n} | grafos com 4-clique: ${R.tot} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`  teto = ω: grau em G4 ${R.g} | grau+aresta ${R.b} | D3 ${R.d} | grau e D3 iguais entre si: ${R.gd}`);
  console.log(`  grau+aresta melhor que D3: ${R.bMelhorD3} | D3 melhor que grau+aresta: ${R.d3MelhorB}`);
  console.log(`  excesso grau: ${h(R.excG)} | excesso grau+aresta: ${h(R.excB)} | excesso D3: ${h(R.excD)}`);
  console.log(`  passos medio/MAXIMO: grau ${(R.pG / R.tot).toFixed(0)}/${R.pGm} | grau+aresta ${(R.pB / R.tot).toFixed(0)}/${R.pBm} | D3 ${(R.pD / R.tot).toFixed(0)}/${R.pDm}`);
  if (R.ex) console.log(`  ex de excesso no grau: ${R.ex}`);
  if (R.exB) console.log(`  ex de grau+aresta melhor que D3: ${R.exB}`);
}
