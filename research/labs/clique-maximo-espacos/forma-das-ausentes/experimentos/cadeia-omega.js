// research-meta
// id: research.labs.clique-maximo-espacos.forma-das-ausentes.experimentos.cadeia-omega
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Pedido do Guilherme (2026-11-10): encadear "remover grafos não conectados → remover ciclos e árvores → achar o
// clique máximo" e medir. Documento: forma-das-ausentes/forma-das-ausentes-2026-11-10.md §3.
// ω(G) = maior conjunto independente de peso máximo em H (ausentes), pesos começam em 1. A cadeia, em S (vivos):
//  1. G[S] partido → máximo das partes;  2. H[S] partido → soma das partes;
//  3. descascar H: isolado → soma o peso; folha v (vizinho u): se w_v ≥ w_u, pega v e tira u; senão w_u −= w_v e
//     soma w_v (regra exata do conjunto independente de peso máximo);
//  4. largura (ordem de menor grau) ≤ K → eliminação de variáveis (máx-soma), custo ~ 2^K;
//  5. senão ramifica no vértice de maior grau em H: máx(ω(S − v), w_v + ω(S − N_H[v])), e volta ao passo 1.
// Sem cota de poda: mede a ESTRUTURA (folhas = ramos), não um resolvedor afinado.
// Uso: node cadeia-omega.js conferir | medir "n:p:Q;..." [K] | familias [K] | grotzsch
const modo = process.argv[2];
const B = BigInt, um = 1n;
const bits = m => { const r = []; let i = 0; while (m) { if (m & 1n) r.push(i); m >>= 1n; i++; } return r; };
const pc = m => { let c = 0; while (m) { m &= m - 1n; c++; } return c; };
function rng(s) { s = s >>> 0 || 1; return () => ((s ^= s << 13, s >>>= 0, s ^= s >>> 17, s ^= s << 5, s >>>= 0) / 4294967296); }
function aleat(n, p, r) { const G = Array(n).fill(0n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { G[i] |= um << B(j); G[j] |= um << B(i); } return G; }
const compl = G => G.map((m, i) => ((um << B(G.length)) - um) & ~m & ~(um << B(i)));
function partes(A, S) { const r = []; let resto = S; while (resto) { let c = resto & -resto, f = c; while (f) { const v = bits(f & -f)[0]; f &= f - 1n; const nv = A[v] & resto & ~c; c |= nv; f |= nv; } r.push(c); resto &= ~c; } return r; }
function cadeia(G, K, LIMITE = 5e6) {
  const H = compl(G), st = { folhas: 0, ramos: 0, dp: 0, larguraMax: 0, cortesG: 0, cortesH: 0 };
  function largura(S) { const viz = new Map(bits(S).map(v => [v, new Set(bits(H[v] & S))])); let L = 0, ordem = [];
    while (viz.size) { let v = -1, d = Infinity; for (const [w, s] of viz) if (s.size < d) { d = s.size; v = w; }
      L = Math.max(L, d); ordem.push(v); const N = viz.get(v); for (const a of N) { const sa = viz.get(a); sa.delete(v); for (const b of N) if (a !== b) sa.add(b); } viz.delete(v); }
    return { L, ordem }; }
  function porDP(S, w, ordem) { // eliminação máx-soma: fatores aresta (proíbe 1-1) e vértice (0 ou w_v)
    let fat = []; for (const v of bits(S)) { fat.push({ esc: [v], tab: [0, w[v]] }); for (const u of bits(H[v] & S)) if (u > v) fat.push({ esc: [v, u], tab: [0, 0, 0, -Infinity] }); }
    for (const v of ordem) { const jun = fat.filter(F => F.esc.includes(v)); fat = fat.filter(F => !F.esc.includes(v));
      const U = [...new Set(jun.flatMap(F => F.esc))].filter(x => x !== v), pos = new Map(U.map((x, i) => [x, i])), mp = jun.map(F => F.esc.map(x => x === v ? -1 : pos.get(x)));
      const tab = new Float64Array(2 ** U.length);
      for (let m = 0; m < tab.length; m++) { let best = -Infinity;
        for (const val of [0, 1]) { let s = 0; for (let k = 0; k < jun.length && s > -Infinity; k++) { let idx = 0; const q = mp[k]; for (let i = 0; i < q.length; i++) if (q[i] === -1 ? val : (m >> q[i] & 1)) idx |= 1 << i; s += jun[k].tab[idx]; } if (s > best) best = s; }
        tab[m] = best; }
      fat.push({ esc: U, tab }); }
    return fat.reduce((s, F) => s + F.tab[0], 0); }
  function om(S, w) {
    if (st.folhas > LIMITE) throw new Error('limite');
    let ganho = 0; w = w.slice();
    for (let mudou = true; mudou && S;) { mudou = false;
      for (const v of bits(S)) { if (!(S >> B(v) & 1n)) continue; const N = H[v] & S, d = pc(N);
        if (d === 0) { ganho += w[v]; S &= ~(um << B(v)); mudou = true; }
        else if (d === 1) { const u = bits(N)[0]; if (w[v] >= w[u]) { ganho += w[v]; S &= ~(um << B(v)) & ~(um << B(u)); } else { ganho += w[v]; w[u] -= w[v]; S &= ~(um << B(v)); } mudou = true; } } }
    if (!S) { st.folhas++; return ganho; }
    const PG = partes(G, S); if (PG.length > 1) { st.cortesG++; return ganho + Math.max(...PG.map(c => om(c, w))); }
    const PH = partes(H, S); if (PH.length > 1) { st.cortesH++; return ganho + PH.reduce((s, c) => s + om(c, w), 0); }
    const { L, ordem } = largura(S);
    if (L <= K) { st.folhas++; st.dp++; st.larguraMax = Math.max(st.larguraMax, L); return ganho + porDP(S, w, ordem); }
    let v = -1, dv = -1; for (const x of bits(S)) { const d = pc(H[x] & S); if (d > dv) { dv = d; v = x; } }
    st.ramos++; const bv = um << B(v);
    return ganho + Math.max(om(S & ~bv, w), w[v] + om(S & ~bv & ~H[v], w)); }
  const n = G.length, w = Array(n).fill(1); return { omega: n ? om((um << B(n)) - um, w) : 0, ...st }; }
function bk(G) { // Bron–Kerbosch com pivô (referência independente); conta chamadas
  let best = 0, chamadas = 0;
  const rec = (R, P, X) => { chamadas++; if (!P && !X) { best = Math.max(best, R); return; } if (R + pc(P) <= best) return;
    let piv = -1, mx = -1; for (const u of bits(P | X)) { const c = pc(P & G[u]); if (c > mx) { mx = c; piv = u; } }
    for (const v of bits(P & ~G[piv])) { const bv = um << B(v); rec(R + 1, P & G[v], X & G[v]); P &= ~bv; X |= bv; } };
  rec(0, (um << B(G.length)) - um, 0n); return { omega: best, chamadas }; }
const K = Number(process.argv[modo === 'medir' ? 4 : 3] || 8);
if (modo === 'conferir') { const r = rng(11); let ok = 0, t = 0;
  for (let q = 0; q < 1500; q++) { const n = 1 + Math.floor(r() * 30), G = aleat(n, r(), r); t++; for (const k of [0, 3, 8]) { if (cadeia(G, k).omega !== bk(G).omega) { console.log('ERRO', n, k); } else if (k === 8) ok++; } }
  console.log('grafos', t, '(n = 1 a 30, K = 0, 3, 8) | cadeia = Bron-Kerbosch em', ok, 'de', t, '(K = 8; erros acima, se houver)');
} else if (modo === 'medir') {
  console.log(`K = ${K} | n | p | grafos | omega medio | folhas (media / max) | ramos medios | log2(folhas) medio | chamadas BK (media) | ms cadeia | ms BK`);
  for (const s0 of process.argv[3].split(';').filter(Boolean)) { const [n, p, Q] = s0.split(':').map(Number), r = rng(n * 7919 + Math.round(p * 1000));
    let om = 0, fo = 0, fm = 0, ra = 0, lg = 0, bc = 0, tc = 0, tb = 0, falhou = 0;
    for (let q = 0; q < Q; q++) { const G = aleat(n, p, r); let t0 = Date.now(), c;
      try { c = cadeia(G, K); } catch (e) { falhou++; continue; } tc += Date.now() - t0; t0 = Date.now(); const b = bk(G); tb += Date.now() - t0;
      if (c.omega !== b.omega) console.log('ERRO omega', n, p, q); om += c.omega; fo += c.folhas; fm = Math.max(fm, c.folhas); ra += c.ramos; lg += Math.log2(c.folhas); bc += b.chamadas; }
    const Q2 = Q - falhou;
    console.log(`${n} | ${p} | ${Q2}${falhou ? ' (' + falhou + ' passaram do limite)' : ''} | ${(om / Q2).toFixed(1)} | ${(fo / Q2).toFixed(1)} / ${fm} | ${(ra / Q2).toFixed(1)} | ${(lg / Q2).toFixed(2)} | ${(bc / Q2).toFixed(1)} | ${(tc / Q2).toFixed(0)} | ${(tb / Q2).toFixed(0)}`); }
} else if (modo === 'familias') { // junção de t C5 com 2t arestas entre cópias tiradas ao acaso (M14 de claims-certas)
  console.log(`K = ${K} | familia | n | omega | folhas | ramos | cortes G / H | chamadas BK | ms cadeia | ms BK`);
  for (const t of [5, 8, 10, 12, 16, 20]) for (const tira of [2 * t, 5 * t]) { const n = 5 * t, G = Array(n).fill(0n), lig = (i, j) => { G[i] |= um << B(j); G[j] |= um << B(i); };
    for (let c = 0; c < t; c++) for (let i = 0; i < 5; i++) lig(5 * c + i, 5 * c + (i + 1) % 5);
    const cruz = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 5) !== Math.floor(j / 5)) { lig(i, j); cruz.push([i, j]); }
    const r = rng(t * 31 + tira); for (let k = 0; k < tira; k++) { const q = Math.floor(r() * cruz.length), [i, j] = cruz.splice(q, 1)[0]; G[i] &= ~(um << B(j)); G[j] &= ~(um << B(i)); }
    let t0 = Date.now(); const c = cadeia(G, K), tc = Date.now() - t0; let b = { omega: '-', chamadas: '-' }, tb = '-';
    if (t <= 12) { t0 = Date.now(); b = bk(G); tb = Date.now() - t0; if (b.omega !== c.omega) console.log('ERRO'); }
    console.log(`${K} | juncao de ${t} C5 menos ${tira} cruzadas | ${n} | ${c.omega} | ${c.folhas} | ${c.ramos} | ${c.cortesG} / ${c.cortesH} | ${b.chamadas} | ${tc} | ${tb}`); }
} else if (modo === 'grotzsch') { // M44/M47 de claims-certas §20: mesmas construções, copiadas de experimentos/nivel-tres.js (linhas 10, 41, 43–45)
  function rngNT(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function juncao(base, t) { const b = base.length, n = b * t; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : Math.floor(i / b) !== Math.floor(j / b) ? 1 : base[i % b][j % b])); }
  function grotzsch() { const A = Array.from({ length: 11 }, () => Array(11).fill(0)), e = (a, b) => { A[a][b] = A[b][a] = 1; }; for (let i = 0; i < 5; i++) { e(i, (i + 1) % 5); e(5 + i, (i + 1) % 5); e(5 + i, (i + 4) % 5); e(5 + i, 10); } return A; }
  function perturba(A, tirar, base, r) { const Bm = A.map(l => [...l]), cruz = []; for (let i = 0; i < Bm.length; i++) for (let j = i + 1; j < Bm.length; j++) if (Bm[i][j] && Math.floor(i / base) !== Math.floor(j / base)) cruz.push([i, j]);
    for (let k = 0; k < tirar; k++) { const [i, j] = cruz.splice(Math.floor(r() * cruz.length), 1)[0]; Bm[i][j] = Bm[j][i] = 0; } return Bm; }
  const masc = A => A.map(l => l.reduce((m, x, j) => x ? m | (um << B(j)) : m, 0n));
  const casos = [['juncao pura de 6 Grotzsch', () => juncao(grotzsch(), 6), 12], ['juncao pura de 7 Grotzsch', () => juncao(grotzsch(), 7), 14],
    ['juncao de 9 Grotzsch sem 20 arestas entre copias', () => perturba(juncao(grotzsch(), 9), 20, 11, rngNT(11)), null],
    ['juncao de 10 Grotzsch sem 20 arestas entre copias', () => perturba(juncao(grotzsch(), 10), 20, 11, rngNT(11)), null]];
  console.log('grafo | n | omega conhecido | K | omega da cadeia | folhas | ramos | largura max nas folhas | ms');
  for (const [nome, mk, conh] of casos) { const G = masc(mk());
    for (const k of [8, 12, 0]) { const t0 = Date.now(); let c; try { c = cadeia(G, k, 2e6); } catch (e) { console.log(`${nome} | ${G.length} | ${conh ?? '-'} | ${k} | passou do limite | | | | ${Date.now() - t0}`); continue; }
      console.log(`${nome} | ${G.length} | ${conh ?? '-'} | ${k} | ${c.omega} | ${c.folhas} | ${c.ramos} | ${c.larguraMax} | ${Date.now() - t0}`); }
    if (process.env.BK) { const t0 = Date.now(), b = bk(G); console.log(`${nome} | Bron-Kerbosch (referencia independente) | omega ${b.omega} | chamadas ${b.chamadas} | ${Date.now() - t0} ms`); } }
} else console.log('uso: conferir | medir "n:p:Q;..." [K] | familias [K] | grotzsch');
