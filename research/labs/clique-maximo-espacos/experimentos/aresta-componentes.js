// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-componentes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme ("pode seguir com a 1"): número da aresta por componentes.
// Ao tirar uv do grafo atual h, seja S = N(u) ∩ N(v). As arestas JÁ tiradas dentro de S (não-arestas de h em S)
// partem S em componentes S_1..S_r. Entre componentes diferentes, h tem todas as arestas, então h[S] é a junção
// dos h[S_i] e C(h[S]) = Π C(h[S_i]). O número da aresta é x² · Π C(h[S_i]).
// Pascal: toda componente com 1 vértice. Multipartido: toda componente sem aresta de h dentro (grupo de soltos).
// Custo do número: depende do tamanho da maior componente (c_max); uma componente de c vértices custa até 2^c.
// Mede-se c_max por aresta ao longo da ordem de retirada, para várias ordens.
// Uso: node aresta-componentes.js conferir | medir "n:p;..." [arquivos DIMACS ...]
const fs = require('fs'), path = require('path');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const B1 = 1n, Z = 0n, M32 = 0xffffffffn, bit = i => B1 << BigInt(i);
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pc = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= bit(j); g[j] |= bit(i); } return g; };
const completo = n => Array(n).fill(0).map((_, i) => ((B1 << BigInt(n)) - B1) & ~bit(i));
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] & bit(j))) r.push([i, j]); return r; };
// componentes de S pelas não-arestas de h (vizinhança no complemento, restrita a S)
function componentes(h, S) { const out = []; let R = S;
  while (R) { const v = baixo(R); let C = bit(v), fr = bit(v); R &= ~bit(v);
    while (fr) { const w = baixo(fr); fr &= ~bit(w); const novos = R & ~h[w]; C |= novos; fr |= novos; R &= ~novos; }
    out.push(C); }
  return out; }
function polC(h, S) { const a = []; const rec = (P, k) => { a[k] = (a[k] || 0) + 1; let Q = P; while (Q) { const v = baixo(Q); Q &= ~bit(v); rec(Q & h[v], k + 1); } }; rec(S, 0); return a; }
const mult = (a, b) => { const c = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { c[i + j] += x * y; })); return c; };
const pascal = c => { const r = [1]; for (let j = 1; j <= c; j++) r.push(r[j - 1] * (c - j + 1) / j); return r; };
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, g; const poe = (i, j) => { g[i] |= bit(j); g[j] |= bit(i); };
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); g = Array(n).fill(Z); let q = nl + 1 + L;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) poe(i, j); q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); g = Array(n).fill(Z); } else if (t[0] === 'e' && t[1] !== t[2]) poe(t[1] - 1, t[2] - 1); }
  return { n, g }; }
// percorre uma ordem e devolve, por aresta, c_max e |S|
function percorre(n, ordem) { const h = completo(n), cm = [], cs = [];
  for (const [u, v] of ordem) { const S = h[u] & h[v], comps = componentes(h, S); let m = 0; for (const C of comps) m = Math.max(m, pc(C)); cm.push(m); cs.push(pc(S)); h[u] &= ~bit(v); h[v] &= ~bit(u); }
  return { cm, cs }; }
// guloso: a cada passo, tira a aresta pendente de menor c_max
function gulosoMin(n, g) { const h = completo(n), pend = naoArestas(g), cm = [], cs = [];
  while (pend.length) { let j = 0, m = Infinity;
    for (let i = 0; i < pend.length && m > 1; i++) { const [u, v] = pend[i], comps = componentes(h, h[u] & h[v]); let c = 0; for (const C of comps) c = Math.max(c, pc(C)); if (c < m) { m = c; j = i; } }
    const [u, v] = pend[j]; pend[j] = pend[pend.length - 1]; pend.pop(); cm.push(m); cs.push(pc(h[u] & h[v])); h[u] &= ~bit(v); h[v] &= ~bit(u); }
  return { cm, cs }; }
const modo = process.argv[2];
if (modo === 'conferir') {
  let ok = 0, tot = 0, okJ = 0, totJ = 0;
  for (let n = 3; n <= 11; n++) for (const p of [.3, .5, .7, .9]) for (let s = 1; s <= 4; s++) { const g = aleat(n, p, n * 61 + s * 11 + p * 10), r = rng(n * 7 + s), ordem = naoArestas(g).sort(() => r() - .5);
    const h = completo(n); let soma = pascal(n).slice(); tot++;
    for (const [u, v] of ordem) { const S = h[u] & h[v]; let num = [1]; for (const C of componentes(h, S)) num = mult(num, polC(h, C));
      totJ++; const direto = polC(h, S); if (direto.length === num.length && direto.every((x, k) => x === num[k])) okJ++; else console.log('ERRO juncao', n, p, s);
      for (let k = 0; k < num.length; k++) soma[k + 2] = (soma[k + 2] || 0) - num[k]; h[u] &= ~bit(v); h[v] &= ~bit(u); }
    const ref = polC(g, (B1 << BigInt(n)) - B1); if (ref.every((x, k) => x === soma[k]) && soma.slice(ref.length).every(x => !x)) ok++; else console.log('ERRO telescopio', n, p, s); }
  console.log('conferencia: produto das componentes = C(vizinhanca) em', okJ, 'de', totJ, '| telescopio = forca bruta em', ok, 'de', tot, '(n=3..11)');
} else if (modo === 'medir') {
  const casos = [];
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1)]); }
  for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
  const GULOSO_ATE = Number(process.env.GULOSO_ATE || 60);
  console.log('grafo | n | M | ordem | c_max no pior passo | media de c_max | fracao com c_max<=1 (Pascal) | fracao com c_max >= n/4 | media |S| | log2 da soma de 2^c_max | ms');
  for (const [nome, n, g] of casos) { const ne = naoArestas(g), M = ne.length, r = rng(n * 17);
    const cnG = ([u, v]) => pc(g[u] & g[v]);
    const ordens = [['aleatoria', () => percorre(n, ne.slice().sort(() => r() - .5))],
      ['viz G crescente', () => percorre(n, ne.slice().sort((a, b) => cnG(a) - cnG(b)))],
      ['viz G decrescente', () => percorre(n, ne.slice().sort((a, b) => cnG(b) - cnG(a)))]];
    if (n <= GULOSO_ATE) ordens.push(['gulosa min c_max', () => gulosoMin(n, g)]);
    for (const [nomeO, f] of ordens) { const t0 = Date.now(), { cm, cs } = f();
      const lg = Math.log2(cm.reduce((s, c) => s + 2 ** c, 0));
      console.log(`${nome} | ${n} | ${M} | ${nomeO} | ${Math.max(...cm)} | ${(cm.reduce((a, b) => a + b, 0) / M).toFixed(1)} | ${(cm.filter(c => c <= 1).length / M).toFixed(3)} | ${(cm.filter(c => c >= n / 4).length / M).toFixed(3)} | ${(cs.reduce((a, b) => a + b, 0) / M).toFixed(1)} | ${lg.toFixed(1)} | ${Date.now() - t0}`); } }
} else if (modo === 'piso') {
  // Qualquer ordem: a última aresta e a sair vê o grafo G + e, cuja vizinhança comum de e é N_G(u) ∩ N_G(v), com
  // todas as arestas tiradas de dentro dela já tiradas. Então o pior passo de QUALQUER ordem tem
  // c_max ≥ min_e (maior componente de H[N_G(u) ∩ N_G(v)]). Imprime esse mínimo e a mediana sobre e.
  const casos = [];
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1)]); }
  for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
  console.log('grafo | n | M | piso do pior passo (min_e) | mediana_e | max_e | media |N_G(u)∩N_G(v)| | ms');
  for (const [nome, n, g] of casos) { const t0 = Date.now(), vals = [], cns = [];
    for (const [u, v] of naoArestas(g)) { const S = g[u] & g[v]; let m = 0; for (const C of componentes(g, S)) m = Math.max(m, pc(C)); vals.push(m); cns.push(pc(S)); }
    vals.sort((a, b) => a - b);
    console.log(`${nome} | ${n} | ${vals.length} | ${vals[0]} | ${vals[vals.length >> 1]} | ${vals[vals.length - 1]} | ${(cns.reduce((a, b) => a + b, 0) / cns.length).toFixed(1)} | ${Date.now() - t0}`); }
} else console.log('uso: conferir | medir "n:p;..." | piso "n:p;..." [arquivos DIMACS]');
