// research-meta
// id: research.labs.clique-maximo-espacos.forma-das-ausentes.experimentos.ausentes-arvore
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Documento: forma-das-ausentes/forma-das-ausentes-2026-11-10.md (era §5o/§5p de aresta-pascal-vizinhanca).
// Pedido do Guilherme (2026-11-10): "e se resolver árvore ou ciclo antes, assim como os grafos conectados".
// Polinômio de cliques C(G) = polinômio de independência I(H), H = grafo das arestas AUSENTES de G.
// Cada vértice v carrega um par (a_v, b_v): fator se v fica FORA, fator se v entra (começa a = 1, b = x).
//  - grau 0 em H: C ganha o fator (a_v + b_v), tira v;
//  - grau 1 em H (folha, vizinho u): a_u *= (a_v + b_v), b_u *= a_v, tira v   — árvore some inteira assim;
//  - H partido: produto das partes (§5h);
//  - nada disso: ramifica no vértice v de maior grau: a_v·I(H − v) + b_v·Π_{u∈N(v)} a_u · I(H − N[v]).
//    Um ciclo vira caminho depois de UMA ramificação, e o caminho some descascando.
// Contas: folhas = nº de ramos da árvore de ramificação (1 = sem ramificar). Modo sem-descascar: mesma coisa sem as
// regras de grau 0 e 1 (só partes e ramificação), para medir o efeito da ideia.
// Modo largura (§2): mesma conta por eliminação de variáveis (largura de árvore), para a escada e o caso geral.
// Uso: node ausentes-arvore.js conferir | familias | aleatorios "n:p:Q;..." | largura ["n:p:Q;..."]
const modo = process.argv[2];
const B = BigInt, um = [1n], X = [0n, 1n];
const soma = (p, q) => { const r = []; for (let i = 0; i < Math.max(p.length, q.length); i++) r.push((p[i] || 0n) + (q[i] || 0n)); return r; };
const mult = (p, q) => { const r = Array(p.length + q.length - 1).fill(0n); for (let i = 0; i < p.length; i++) if (p[i]) for (let j = 0; j < q.length; j++) r[i + j] += p[i] * q[j]; return r; };
const bits = m => { const r = []; let i = 0; while (m) { if (m & 1n) r.push(i); m >>= 1n; i++; } return r; };
const pc = m => { let c = 0; while (m) { m &= m - 1n; c++; } return c; };
function ausentes(g) { const n = g.length, H = Array(n).fill(0n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && !g[i].has(j)) H[i] |= 1n << B(j); return H; }
function polinomio(g, descascar = true) {
  const H = ausentes(g), n = g.length, st = { folhas: 0, ramos: 0 };
  function partes(vivo) { const r = []; let resto = vivo; while (resto) { let c = resto & -resto, f = c; while (f) { const v = bits(f & -f)[0]; f &= f - 1n; const nv = H[v] & resto & ~c; c |= nv; f |= nv; } r.push(c); resto &= ~c; } return r; }
  function resolve(vivo, a, b) {
    a = a.slice(); b = b.slice(); let fator = um;
    if (descascar) for (let mudou = true; mudou;) { mudou = false;
      for (const v of bits(vivo)) { const N = H[v] & vivo, d = pc(N);
        if (d === 0) { fator = mult(fator, soma(a[v], b[v])); vivo &= ~(1n << B(v)); mudou = true; }
        else if (d === 1) { const u = bits(N)[0]; a[u] = mult(a[u], soma(a[v], b[v])); b[u] = mult(b[u], a[v]); vivo &= ~(1n << B(v)); mudou = true; } } }
    if (!vivo) { st.folhas++; return fator; }
    const P = partes(vivo); if (P.length > 1) return P.reduce((acc, c) => mult(acc, resolve(c, a, b)), fator);
    if (!descascar && pc(vivo) === 1) { st.folhas++; const v = bits(vivo)[0]; return mult(fator, soma(a[v], b[v])); }
    let v = -1, dv = -1; for (const w of bits(vivo)) { const d = pc(H[w] & vivo); if (d > dv) { dv = d; v = w; } }
    st.ramos++; const N = H[v] & vivo, bv = 1n << B(v);
    const fora = mult(a[v], resolve(vivo & ~bv, a, b));
    let dentro = b[v]; for (const u of bits(N)) dentro = mult(dentro, a[u]);
    dentro = mult(dentro, (vivo & ~bv & ~N) ? resolve(vivo & ~bv & ~N, a, b) : (st.folhas++, um));
    return mult(fator, soma(fora, dentro)); }
  const todos = n ? (1n << B(n)) - 1n : 0n, p = n ? resolve(todos, Array(n).fill(um), Array(n).fill(X)) : (st.folhas++, um);
  return { p, ...st }; }
const mk = (n, E) => { const g = Array.from({ length: n }, () => new Set()); for (const [i, j] of E) { g[i].add(j); g[j].add(i); } return g; };
const comp = g => g.map((s, i) => new Set([...Array(g.length).keys()].filter(j => j !== i && !s.has(j))));
const range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i), ciclo = vs => vs.map((v, i) => [v, vs[(i + 1) % vs.length]]);
function rng(s) { s = s >>> 0 || 1; return () => ((s ^= s << 13, s >>>= 0, s ^= s >>> 17, s ^= s << 5, s >>>= 0) / 4294967296); }
const aleat = (n, p, r) => { const E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) E.push([i, j]); return mk(n, E); };
function bruta(g) { const n = g.length, c = Array(n + 1).fill(0n);
  for (let m = 0; m < 2 ** n; m++) { let ok = true; const vs = range(0, n).filter(i => m >> i & 1); for (let i = 0; i < vs.length && ok; i++) for (let j = i + 1; j < vs.length && ok; j++) if (!g[vs[i]].has(vs[j])) ok = false; if (ok) c[vs.length]++; }
  while (c.length > 1 && !c[c.length - 1]) c.pop(); return c; }
const igual = (p, q) => { const L = Math.max(p.length, q.length); for (let i = 0; i < L; i++) if ((p[i] || 0n) !== (q[i] || 0n)) return false; return true; };
const cliques = p => p.reduce((s, c) => s + c, 0n);
if (modo === 'conferir') { const r = rng(2026); let t = 0, ok = 0, ok2 = 0;
  for (let q = 0; q < 2000; q++) { const n = 1 + Math.floor(r() * 13), g = aleat(n, r(), r), b = bruta(g); t++;
    if (igual(polinomio(g).p, b)) ok++; if (igual(polinomio(g, false).p, b)) ok2++; }
  console.log('grafos', t, '(n = 1 a 13) | descascando = forca bruta em', ok, '| sem descascar = forca bruta em', ok2);
} else if (modo === 'familias') {
  const fam = [
    ['complemento de C_n (ausentes = um ciclo)', [34, 41, 60, 100], n => comp(mk(n, ciclo(range(0, n))))],
    ['K_{2,...,2} (ausentes = emparelhamento)', [36, 60, 100], n => comp(mk(n, range(0, n / 2).map(i => [2 * i, 2 * i + 1])))],
    ['juncao de t C5 (ausentes = t C5 soltos)', [35, 60, 100], n => { const t = n / 5, E = range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5))); for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.floor(a / 5) !== Math.floor(b / 5)) E.push([a, b]); return mk(n, E); }],
    ['complemento de arvore aleatoria', [40, 100], n => { const r = rng(n); return comp(mk(n, range(1, n).map(i => [i, Math.floor(r() * i)]))); }],
    ['complemento de grade 2 x m (ausentes = escada)', [40, 60], n => { const m = n / 2, E = []; for (let i = 0; i < m; i++) { E.push([i, i + m]); if (i + 1 < m) E.push([i, i + 1], [i + m, i + 1 + m]); } return comp(mk(n, E)); }],
    ['complemento de grade 4 x m', [40, 60], n => { const m = n / 4, E = []; for (let l = 0; l < 4; l++) for (let i = 0; i < m; i++) { if (i + 1 < m) E.push([l * m + i, l * m + i + 1]); if (l < 3) E.push([l * m + i, (l + 1) * m + i]); } return comp(mk(n, E)); }],
  ];
  console.log('familia | n | cliques | folhas descascando | ms | folhas sem descascar | ms');
  for (const [nome, ns, f] of fam) for (const n of ns) { const g = f(n); let t0 = Date.now(); const A = polinomio(g), t1 = Date.now() - t0;
    let sem = '-', t2 = '-'; if (n <= 60) { t0 = Date.now(); const S = polinomio(g, false); t2 = Date.now() - t0; sem = S.folhas; if (!igual(S.p, A.p)) sem += ' (DIFERE)'; }
    console.log(`${nome} | ${n} | ${cliques(A.p)} | ${A.folhas} | ${t1} | ${sem} | ${t2}`); }
} else if (modo === 'aleatorios') {
  console.log('n | p | grafos | cliques (media) | folhas descascando (media / max) | folhas sem descascar (media) | arestas ausentes (media)');
  for (const s0 of process.argv[3].split(';').filter(Boolean)) { const [n, p, Q] = s0.split(':').map(Number), r = rng(n * 1000 + Math.round(p * 100));
    let fc = 0, fm = 0, fs = 0, cl = 0n, aus = 0;
    for (let q = 0; q < Q; q++) { const g = aleat(n, p, r), A = polinomio(g), S = n <= 40 ? polinomio(g, false) : { folhas: NaN }; fc += A.folhas; fm = Math.max(fm, A.folhas); fs += S.folhas; cl += cliques(A.p); aus += n * (n - 1) / 2 - g.reduce((s, x) => s + x.size, 0) / 2; }
    console.log(`${n} | ${p} | ${Q} | ${Number(cl) / Q} | ${(fc / Q).toFixed(1)} / ${fm} | ${(fs / Q).toFixed(1)} | ${(aus / Q).toFixed(1)}`); }
}
// Modo largura (§2): eliminação de variáveis em H (= programação dinâmica por largura de árvore). Fatores: aresta
// (u,w) de H proíbe u = w = 1; vértice v pesa 1 (fora) ou x (dentro). Elimina na ordem de menor grau (gulosa): junta os
// fatores que contêm v e soma v = 0 e v = 1. Custo ~ 2^(largura+1) por passo; largura = maior escopo − 1 da ordem.
function porLargura(g, LIM = 22) {
  const n = g.length, H = ausentes(g); let fat = [];
  for (let v = 0; v < n; v++) { fat.push({ esc: [v], tab: [um, X] }); for (const u of bits(H[v])) if (u > v) fat.push({ esc: [v, u], tab: [um, um, um, [0n]] }); }
  const viz = H.map(m => new Set(bits(m))), vivo = new Set(range(0, n)); let largura = 0;
  while (vivo.size) { let v = -1, dv = Infinity; for (const w of vivo) if (viz[w].size < dv) { dv = viz[w].size; v = w; }
    const juntos = fat.filter(F => F.esc.includes(v)); fat = fat.filter(F => !F.esc.includes(v));
    const U = [...new Set(juntos.flatMap(F => F.esc))].filter(w => w !== v); largura = Math.max(largura, U.length);
    if (U.length > LIM) return { p: null, largura: '>' + LIM };
    const pos = new Map(U.map((w, i) => [w, i])), mapas = juntos.map(F => F.esc.map(w => w === v ? -1 : pos.get(w)));
    const tab = Array(2 ** U.length);
    for (let m = 0; m < tab.length; m++) { let tot = [0n];
      for (const val of [0, 1]) { let pr = um;
        for (let k = 0; k < juntos.length && pr; k++) { let idx = 0; mapas[k].forEach((q, i) => { if (q === -1 ? val : (m >> q & 1)) idx |= 1 << i; }); const t = juntos[k].tab[idx]; pr = (t.length === 1 && t[0] === 0n) ? null : mult(pr, t); }
        if (pr) tot = soma(tot, pr); }
      tab[m] = tot; }
    fat.push({ esc: U, tab });
    for (const a of viz[v]) { viz[a].delete(v); for (const b of viz[v]) if (a !== b) viz[a].add(b); } vivo.delete(v); }
  return { p: fat.reduce((acc, F) => mult(acc, F.tab[0]), um).map(c => c), largura }; }
if (modo === 'largura') {
  const r = rng(7); let ok = 0; for (let q = 0; q < 2000; q++) { const n = 1 + Math.floor(r() * 13), g = aleat(n, r(), r); if (igual(porLargura(g).p, bruta(g))) ok++; }
  console.log('conferencia: largura = forca bruta em', ok, 'de 2000 (n = 1 a 13)');
  const fam = [
    ['complemento de C_n', [60, 100], n => comp(mk(n, ciclo(range(0, n))))],
    ['juncao de t C5', [100], n => { const t = n / 5, E = range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5))); for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (Math.floor(a / 5) !== Math.floor(b / 5)) E.push([a, b]); return mk(n, E); }],
    ['complemento de grade 2 x m (escada)', [40, 60, 100, 200], n => { const m = n / 2, E = []; for (let i = 0; i < m; i++) { E.push([i, i + m]); if (i + 1 < m) E.push([i, i + 1], [i + m, i + 1 + m]); } return comp(mk(n, E)); }],
    ['complemento de grade 4 x m', [40, 60, 100], n => { const m = n / 4, E = []; for (let l = 0; l < 4; l++) for (let i = 0; i < m; i++) { if (i + 1 < m) E.push([l * m + i, l * m + i + 1]); if (l < 3) E.push([l * m + i, (l + 1) * m + i]); } return comp(mk(n, E)); }],
  ];
  console.log('familia | n | largura | ms | cliques | igual ao descascar (n <= 60)');
  for (const [nome, ns, fg] of fam) for (const n of ns) { const g = fg(n), t0 = Date.now(), L = porLargura(g), t = Date.now() - t0;
    console.log(`${nome} | ${n} | ${L.largura} | ${t} | ${L.p ? cliques(L.p) : '-'} | ${n <= 60 && L.p ? igual(L.p, polinomio(g).p) : '-'}`); }
  console.log('aleatorios: n | p | grafos | largura media / max | ms medio | folhas do descascar (media, n <= 60)');
  for (const s0 of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p, Q] = s0.split(':').map(Number), rr = rng(n * 1000 + Math.round(p * 100));
    let ls = 0, lm = 0, ts = 0, fs = 0, nl = 0;
    for (let q = 0; q < Q; q++) { const g = aleat(n, p, rr), t0 = Date.now(), L = porLargura(g, 20); ts += Date.now() - t0;
      const w = typeof L.largura === 'number' ? L.largura : 21; ls += w; lm = Math.max(lm, w); if (!L.p) nl++; if (n <= 60) fs += polinomio(g).folhas; }
    console.log(`${n} | ${p} | ${Q} | ${(ls / Q).toFixed(1)} / ${lm}${nl ? ' (' + nl + ' acima de 20, contados como 21)' : ''} | ${(ts / Q).toFixed(0)} | ${n <= 60 ? (fs / Q).toFixed(1) : '-'}`); }
} else if (!['conferir', 'familias', 'aleatorios'].includes(modo)) console.log('uso: conferir | familias | aleatorios "n:p:Q;..." | largura ["n:p:Q;..."]');
