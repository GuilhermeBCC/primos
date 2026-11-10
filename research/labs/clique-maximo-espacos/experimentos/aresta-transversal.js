// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-transversal
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// §7 de forma-das-ausentes/forma-das-ausentes-2026-11-10.md. Item 1 da lista do Guilherme: a forma do "termo de buracos" do §5l.
// Hipergrafo dos buracos H(G): os vértices são as não-arestas de G; para cada conjunto S que induz um ciclo de
// comprimento >= 4 em G, uma hiperaresta = as não-arestas de G dentro de S. tau(H) = menor conjunto de não-arestas
// que toca toda hiperaresta. Cota provada no §7: mínimo de ruins >= tau(H). O C4 dá hiperaresta de 2 (as diagonais),
// que é a aresta de Γ; então tau(H) >= M − α(Γ).
// Uso: node aresta-transversal.js todos [nmax] | amostra "n:quantos:Mmax;..." | nomeados | aleat "n:p:sementes;..."
const K = require('./aresta-passo-k4.js'), A = require('./aresta-minimo-medio.js');
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] >> j & 1)) r.push([i, j]); return r; };
function buracos(g) { // conjuntos S (máscara) com G[S] ciclo induzido, |S| >= 4
  const n = g.length, r = [];
  for (let S = 0; S < 1 << n; S++) { const k = pc(S); if (k < 4) continue; let ok = true;
    for (let v = 0; v < n && ok; v++) if (S >> v & 1 && pc(g[v] & S) !== 2) ok = false;
    if (!ok) continue; // 2-regular: é ciclo se for conexo
    const v0 = 31 - Math.clz32(S); let vis = 1 << v0, fr = vis; while (fr) { let nf = 0; for (let v = 0; v < n; v++) if (fr >> v & 1) nf |= g[v] & S & ~vis; vis |= nf; fr = nf; }
    if (vis === S) r.push(S); }
  return r; }
function hiper(g) { const ne = naoArestas(g); return { M: ne.length, H: buracos(g).map(S => { let m = 0n; ne.forEach(([a, b], k) => { if (S >> a & 1 && S >> b & 1) m |= 1n << BigInt(k); }); return m; }) }; }
function tau(H) { // menor transversal, ramifica na hiperaresta não tocada com menos elementos
  let best = Infinity;
  const rec = (T, t, vivas) => { if (t >= best) return; let e = null, ce = Infinity; for (const h of vivas) { if (h & T) continue; const c = pc(Number(h & 0xffffffffn)) + pc(Number(h >> 32n)); if (c < ce) { ce = c; e = h; } }
    if (e === null) { best = t; return; } let x = e; while (x) { const b = x & -x; x &= x - 1n; rec(T | b, t + 1, vivas); } };
  rec(0n, 0, H); return best; }
const deMascaras = (n, E) => { const g = Array(n).fill(0); for (const [i, j] of E) { g[i] |= 1 << j; g[j] |= 1 << i; } return g; };
function minimo(g, lim) { const P = A.preparar(g); if (!P.M) return { v: 0, piso: 0 }; const r = A.rng(5), UB = Math.min(...Array(200).fill(0).map(() => A.guloso(P, r))) + 1, x = A.exato(P, UB, lim || 3e6); return { v: x.val, lb: x.lb, ub: UB - 1, piso: A.cota(P, 0n) }; }
const modo = process.argv[2];
if (modo === 'todos' || modo === 'amostra') {
  const specs = modo === 'todos' ? [...Array(Number(process.argv[3] || 6) - 3).keys()].map(i => [i + 4, null, 99]) : process.argv[3].split(';').filter(Boolean).map(s => s.split(':').map(Number));
  for (const [n, q, Mmax] of specs) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    const tot = 2 ** pares.length, r = A.rng(900 + n); let t = 0, ig = 0, igPiso = 0, dmax = 0, acima = 0; const contra = [];
    for (let k = 0; k < (q || tot); k++) { const E = q ? Math.floor(r() * tot) : k, g = Array(n).fill(0);
      pares.forEach(([i, j], b) => { if (Math.floor(E / 2 ** b) % 2) { g[i] |= 1 << j; g[j] |= 1 << i; } });
      const { M, H } = hiper(g); if (M > Mmax) continue; t++;
      const tv = tau(H), m = K.minRuins(g, 'aresta'), piso = A.cota(A.preparar(g), 0n);
      if (tv > m) acima++; if (tv === m) ig++; else if (contra.length < 4) contra.push(JSON.stringify(g) + ` tau ${tv} min ${m} piso ${piso}`);
      if (piso === m) igPiso++; dmax = Math.max(dmax, m - tv); }
    console.log(`n=${n} ${q ? 'amostra M<=' + Mmax : 'todos'} | grafos ${t} | min = tau(H) em ${ig} | min = piso M-alfa em ${igPiso} | tau > min (violaria a cota) ${acima} | maior min - tau ${dmax}` + (contra.length ? ' | contra: ' + contra.join(' ; ') : '')); }
} else if (modo === 'nomeados') {
  const C = (k, off = 0) => [...Array(k).keys()].map(i => [off + i, off + (i + 1) % k]);
  const L = {
    'C5': [5, C(5)], 'C6': [6, C(6)], 'C7': [7, C(7)], 'C8': [8, C(8)],
    '2C5 com aresta comum': [8, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [5, 6], [6, 7], [7, 1]]],
    '2C5 com vertice comum': [9, [...C(5), [0, 5], [5, 6], [6, 7], [7, 8], [8, 0]]],
    '2C5 disjuntos': [10, [...C(5), ...C(5, 5)]],
    'C5 + C6 com vertice comum': [10, [...C(5), [0, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]]],
    'juncao 2C5': [10, [...C(5), ...C(5, 5), ...[0, 1, 2, 3, 4].flatMap(i => [5, 6, 7, 8, 9].map(j => [i, j]))]],
    'K23': [5, [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4]]],
    'roda W5 sem centro = C5; roda W6': [7, [...C(6), ...[0, 1, 2, 3, 4, 5].map(i => [6, i])]],
    'prisma C3xK2': [6, [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]]],
    // achado pela amostra n = 9 (contra [320,488,344,326,484,402,159,114,63]) tirando o vértice 0; dado como lista de adjacência
    'critico 8': [8, [[244, 172, 163, 242, 201, 79, 57, 31]].flatMap(g => g.flatMap((m, i) => [...Array(8).keys()].filter(j => j > i && m >> j & 1).map(j => [i, j])))],
    'Petersen':[10, [...C(5), [5, 7], [7, 9], [9, 6], [6, 8], [8, 5], ...[0, 1, 2, 3, 4].map(i => [i, i + 5])]],
  };
  const sel = process.argv[3] ? process.argv[3].split(',') : Object.keys(L);
  for (const nome of sel) { const [n, E] = L[nome], g = deMascaras(n, E), { M, H } = hiper(g), tv = tau(H), t0 = Date.now(), m = minimo(g, Number(process.env.LIMITE || 3e6));
    console.log(`${nome} | n ${n} | M ${M} | buracos ${H.length} | piso M-alfa ${m.piso} | tau(H) ${tv} | minimo ${m.v === null ? 'entre ' + Math.max(m.lb, tv) + ' e ' + m.ub : m.v} | ${Date.now() - t0} ms`); }
} else if (modo === 'aleat') {
  for (const s0 of process.argv[3].split(';').filter(Boolean)) { const [n, p, ns] = s0.split(':').map(Number);
    for (let s = 1; s <= ns; s++) { const r = A.rng(n * 977 + s * 31 + Math.round(p * 100)), g = Array(n).fill(0);
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= 1 << j; g[j] |= 1 << i; }
      const t0 = Date.now(), { M, H } = hiper(g), tv = tau(H), m = minimo(g, Number(process.env.LIMITE || 3e6));
      console.log(`${n} | ${p} | ${s} | M ${M} | buracos ${H.length} | piso ${m.piso} | tau ${tv} | minimo ${m.v === null ? 'entre ' + Math.max(m.lb, tv) + ' e ' + m.ub : m.v} | ${Date.now() - t0} ms`); } }
} else console.log('uso: todos [nmax] | amostra "n:quantos:Mmax;..." | nomeados [nomes] | aleat "n:p:sementes;..."');
