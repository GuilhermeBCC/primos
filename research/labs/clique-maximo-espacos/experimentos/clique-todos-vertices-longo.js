// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.clique-todos-vertices-longo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-09
// atualizado_em: 2026-12-09

// Pedido do Guilherme (2026-12-09): "Sim, DIMACS" — levar a leitura de todos os vertices (clique-todos-vertices.js:
// POR-E2, T2, T3) para instancias DIMACS, com conjunto de bits longo (n > 32).
//
// Instancias:
//  - hamming e johnson do DIMACS sao definidas por formula, entao sao geradas aqui, e o numero de arestas e conferido
//    contra a tabela do DIMACS (valores citados de memoria, marcados na saida):
//      hamming{b}-{d}: palavras de b bits, aresta quando a distancia de Hamming e >= d
//      johnson{n}-{w}-{d}: subconjuntos de w elementos de {1..n}, aresta quando a distancia de Hamming dos indicadores e >= d
//  - subgrafos induzidos de C1000.9 (dados/C1000.9.clq, ja no lab) nos vertices 1..m: NAO sao instancias DIMACS, sao
//    pedacos de uma.
//  - G(n,p) com n = 40 e 50 (mais de uma palavra de 32 bits) para conferir a versao longa contra POR-E1 sem cota.
// Valores por vertice: omega_v, M_v, h_v(w), um clique maximo de v (clique-do-vertice-2026-12-07.md §1, §9).
// Cada metodo tem orcamento de tempo (ORC segundos); se passa, a linha diz "excedeu" e o metodo nao entra na conferencia.
// Conferencia: entre os metodos que terminaram, omega_v, M_v e h_v iguais em todo vertice, e cada clique devolvido e
// clique, contem v e tem omega_v vertices.
//  - (2026-12-09) instancias DIMACS baixadas da COLOR04 para dados/ (C125.9, brock200_2, brock200_4, keller4,
//    p_hat300-1), cada uma com sidecar .meta.md e sha256.
// Uso: node clique-todos-vertices-longo.js [ORC=60] [secoes=todas|baixadas]
//      "baixadas" roda so as instancias baixadas (saida em clique-todos-vertices-longo-baixadas.saida.txt).

const fs = require('fs'), path = require('path');
const ORC = +(process.argv[2] ?? 60), SECOES = process.argv[3] ?? 'todas';
const pop32 = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- conjunto de bits longo
let W = 1;
const novo = () => new Uint32Array(W);
const copia = a => a.slice();
const vazio = a => { for (let i = 0; i < W; i++) if (a[i]) return false; return true; };
const popc = a => { let s = 0; for (let i = 0; i < W; i++) s += pop32(a[i]); return s; };
const e_ = (a, b) => { const o = new Uint32Array(W); for (let i = 0; i < W; i++) o[i] = a[i] & b[i]; return o; };
const menos = (a, b) => { const o = new Uint32Array(W); for (let i = 0; i < W; i++) o[i] = a[i] & ~b[i]; return o; };
const ou = (a, b) => { const o = new Uint32Array(W); for (let i = 0; i < W; i++) o[i] = a[i] | b[i]; return o; };
const tem = (a, x) => (a[x >>> 5] >>> (x & 31)) & 1;
const poe = (a, x) => { a[x >>> 5] |= 1 << (x & 31); };
const tira = (a, x) => { a[x >>> 5] &= ~(1 << (x & 31)); };
const lista = a => { const o = []; for (let i = 0; i < W; i++) { let w = a[i]; while (w) { const b = w & -w; o.push(i * 32 + 31 - Math.clz32(b)); w = (w & ~b) >>> 0; } } return o; };
const primeiro = a => { for (let i = 0; i < W; i++) if (a[i]) { const w = a[i]; return i * 32 + 31 - Math.clz32(w & -w); } return -1; };
const popE = (a, b) => { let s = 0; for (let i = 0; i < W; i++) s += pop32(a[i] & b[i]); return s; };

function grafo(n, arestas) { W = Math.ceil(n / 32); const adj = Array.from({ length: n }, novo); for (const [u, v] of arestas) { poe(adj[u], v); poe(adj[v], u); } return adj; }
function hamming(b, d) { const n = 1 << b, A = []; for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) if (pop32(x ^ y) >= d) A.push([x, y]); return { n, A }; }
function johnson(nn, w, d) { const V = []; for (let m = 0; m < (1 << nn); m++) if (pop32(m) === w) V.push(m); const A = []; for (let i = 0; i < V.length; i++) for (let k = i + 1; k < V.length; k++) if (pop32(V[i] ^ V[k]) >= d) A.push([i, k]); return { n: V.length, A }; }
function gnp(n, p, seed) { const r = rng(seed), A = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (r() < p) A.push([u, v]); return { n, A }; }
function clq(nome) { const txt = fs.readFileSync(path.join(__dirname, '..', 'dados', nome + '.clq'), 'utf8'), A = []; let n = 0; for (const l of txt.split(/\r?\n/)) { const t = l.trim().split(/\s+/); if (t[0] === 'p') n = +t[2]; else if (t[0] === 'e') A.push([+t[1] - 1, +t[2] - 1]); } return { n, A }; }
function c1000(m) { const txt = fs.readFileSync(path.join(__dirname, '..', 'dados', 'C1000.9.clq'), 'utf8'), A = []; for (const l of txt.split('\n')) if (l[0] === 'e') { const [, a, b] = l.trim().split(/\s+/); const u = +a - 1, v = +b - 1; if (u < m && v < m) A.push([u, v]); } return { n: m, A }; }

// ---------- contadores e orcamento
let NOS = 0, COR = 0, UPD = 0, LIMITE = 0;
class Excedeu extends Error {}
const passo = () => { if ((++NOS & 1023) === 0 && Date.now() > LIMITE) throw new Excedeu(); };
function cores(adj, P) { let c = 0; const U = copia(P); while (!vazio(U)) { c++; let Q = copia(U); for (;;) { const x = primeiro(Q); if (x < 0) break; COR++; tira(U, x); tira(Q, x); Q = menos(Q, adj[x]); } } return c; }

// ---------- POR-E1 / POR-E2: uma enumeracao por vizinhanca
function porVertice(adj, comCota) {
  const n = adj.length, E = [];
  for (let v = 0; v < n; v++) {
    const cnt = new Map(); let melhor = 0, M = 0, um = null; const pilha = [];
    const visita = P => {
      passo(); const s = pilha.length;
      if (s > melhor) { melhor = s; M = 0; cnt.clear(); um = null; }
      if (s === melhor && s > 0) { M++; for (const x of pilha) { UPD++; cnt.set(x, (cnt.get(x) || 0) + 1); } if (!um) um = pilha.slice(); }
      if (vazio(P)) return;
      if (comCota && s + cores(adj, P) < melhor) return;
      const R = copia(P);
      for (const x of lista(P)) { tira(R, x); pilha.push(x); visita(e_(R, adj[x])); pilha.pop(); if (comCota && s + 1 + popc(R) < melhor) return; }
    };
    if (vazio(adj[v])) E.push({ best: 1, M: 1, h: cnt, clique: [v] });
    else { visita(adj[v]); E.push({ best: melhor + 1, M, h: cnt, clique: [v, ...um] }); }
  }
  return E;
}

// ---------- T2 / T3: Bron-Kerbosch com pivo, so maximais
function registra(E, C) {
  const s = C.length;
  for (const v of C) { UPD++; const X = E[v]; if (s > X.best) { X.best = s; X.M = 0; X.h.clear(); X.clique = null; } if (s === X.best) { X.M++; for (const w of C) if (w !== v) X.h.set(w, (X.h.get(w) || 0) + 1); if (!X.clique) X.clique = C.slice(); } }
}
function T(adj, comCota) {
  const n = adj.length, E = Array.from({ length: n }, (_, v) => ({ best: 1, M: 1, h: new Map(), clique: [v] })), R = [];
  if (comCota) for (let v = 0; v < n; v++) {
    let P = copia(adj[v]); const C = [v];
    while (!vazio(P)) { let bx = -1, bd = -1; for (const x of lista(P)) { const d = popE(P, adj[x]); if (d > bd) { bd = d; bx = x; } } C.push(bx); P = e_(P, adj[bx]); }
    for (const u of C) if (C.length > E[u].best) { E[u].best = C.length; E[u].M = 0; E[u].h.clear(); E[u].clique = null; }
  }
  const bk = (P, X) => {
    passo();
    const Pv = vazio(P);
    if (Pv && vazio(X)) { if (R.length >= 2) registra(E, R); return; }
    if (Pv) return;
    if (comCota) { let m = Infinity; for (const u of R) if (E[u].best < m) m = E[u].best; for (const u of lista(P)) if (E[u].best < m) m = E[u].best; if (R.length + cores(adj, P) < m) return; }
    let piv = -1, pd = -1; for (const u of lista(ou(P, X))) { const d = popE(P, adj[u]); if (d > pd) { pd = d; piv = u; } }
    for (const x of lista(menos(P, adj[piv]))) { R.push(x); bk(e_(P, adj[x]), e_(X, adj[x])); R.pop(); tira(P, x); poe(X, x); }
  };
  bk((() => { const a = novo(); for (let v = 0; v < n; v++) poe(a, v); return a; })(), novo());
  return E;
}

// ---------- rodada
const ehClique = (adj, S) => S.every((a, i) => S.every((b, k) => i === k || tem(adj[a], b)));
function roda(nome, G, publicado, metodos) {
  const adj = grafo(G.n, G.A), n = G.n, dens = 2 * G.A.length / (n * (n - 1));
  const out = [`\n## ${nome}: n=${n} arestas=${G.A.length}${publicado ? ` (tabela DIMACS citada de memoria: ${publicado}; ${publicado === G.A.length ? 'bate' : 'NAO BATE'})` : ''} densidade=${dens.toFixed(4)}`];
  const res = {};
  for (const [k, f] of metodos) {
    NOS = 0; COR = 0; UPD = 0; LIMITE = Date.now() + ORC * 1000; const t0 = process.hrtime.bigint();
    try { const E = f(adj); const ms = Number(process.hrtime.bigint() - t0) / 1e6; res[k] = E; out.push(`  ${k.padEnd(6)} ok      nos=${String(NOS).padStart(11)} atualizacoes=${String(UPD).padStart(11)} cor=${String(COR).padStart(12)} tempo_ms=${ms.toFixed(1)}`); }
    catch (e) { if (!(e instanceof Excedeu)) throw e; out.push(`  ${k.padEnd(6)} excedeu ${ORC}s (nos ate ali=${NOS})`); }
  }
  const ks = Object.keys(res);
  if (ks.length) {
    const ref = res[ks[0]]; let difer = 0, ruins = 0;
    for (const k of ks) for (let v = 0; v < n; v++) {
      const A = ref[v], X = res[k][v];
      const hOk = A.h.size === X.h.size && [...A.h.entries()].every(([w, x]) => X.h.get(w) === x);
      if (A.best !== X.best || A.M !== X.M || !hOk) difer++;
      if (!X.clique || X.clique.length !== X.best || !X.clique.includes(v) || !ehClique(adj, X.clique)) ruins++;
    }
    const om = Math.max(...ref.map(x => x.best)), Ms = ref.map(x => x.M), naMax = ref.filter(x => x.best === om).length;
    out.push(`  conferencia entre ${ks.join(', ')}: vertices com valores diferentes do ${ks[0]}=${difer} cliques invalidos=${ruins} | omega=${om} vertices em clique maximo=${naMax}/${n} M_v min/med/max=${Math.min(...Ms)}/${(Ms.reduce((a, b) => a + b) / n).toFixed(2)}/${Math.max(...Ms)} omega_v min=${Math.min(...ref.map(x => x.best))}`);
  }
  console.log(out.join('\n'));
}

console.log(`# leitura de todos os vertices em DIMACS e afins; orcamento ${ORC}s por metodo; Node ${process.version}`);
const todos = [['POR-E2', a => porVertice(a, true)], ['T2', a => T(a, false)], ['T3', a => T(a, true)]];
if (SECOES === 'baixadas') {
  for (const nome of ['p_hat300-1', 'brock200_2', 'keller4', 'brock200_4', 'C125.9']) roda(nome + ' (dados/)', clq(nome), null, todos);
  process.exit(0);
}
// 1) conferencia da versao longa contra POR-E1 (sem cota) em G(n,p) com mais de uma palavra
for (const [n, p, s] of [[40, 0.5, 1], [40, 0.7, 2], [50, 0.5, 3], [50, 0.7, 4], [64, 0.5, 5]]) roda(`G(${n},${p}) semente ${s}`, gnp(n, p, s), null, [['POR-E1', a => porVertice(a, false)], ...todos]);
// 2) DIMACS por formula
roda('johnson8-2-4', johnson(8, 2, 4), 210, todos);
roda('johnson8-4-4', johnson(8, 4, 4), 1855, todos);
roda('johnson16-2-4', johnson(16, 2, 4), 5460, todos);
roda('hamming6-2', hamming(6, 2), 1824, todos);
roda('hamming6-4', hamming(6, 4), 704, todos);
roda('hamming8-4', hamming(8, 4), 20864, todos);
roda('hamming8-2', hamming(8, 2), 31616, todos);
// 3) pedacos de C1000.9 (vertices 1..m)
for (const m of [50, 75, 100, 150]) roda(`C1000.9 induzido em 1..${m}`, c1000(m), null, todos);
