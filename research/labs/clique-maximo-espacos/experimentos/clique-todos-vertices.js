// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.clique-todos-vertices
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08

// Pedido do Guilherme (2026-12-08): "Sim, atalho 3" — ler os valores de TODOS os vertices de uma vez
// (clique-do-vertice-2026-12-07.md §5, atalho 3).
//
// Valores por vertice v (os mesmos de clique-do-vertice-curto.js): omega_v, M_v, h_v(w) = quantos cliques maximos de v
// contem w, e um clique maximo de v.
//   POR-E1  E1 de clique-do-vertice-curto.js em cada vertice: n enumeracoes, uma por vizinhanca. Um clique C de G e
//           visitado |C| vezes (uma na vizinhanca de cada membro).
//   POR-E2  E2 (cota de coloracao) em cada vertice.
//   T1      uma enumeracao de TODOS os cliques de G; em cada clique, atualiza cada membro.
//   T2      so os cliques maximais por inclusao (Bron-Kerbosch com pivo de Tomita). Basta: um clique de tamanho omega_v
//           com v e maximal, porque crescer manteria v e passaria omega_v. Atualiza os membros so nos maximais.
//   T3      T2 com corte: o ramo (R, P) morre quando |R| + cores(P) < menor best[u] com u em R ∪ P. Nenhum clique do
//           ramo tem tamanho >= best[u] para algum membro u, e best so cresce. best[] comeca de um clique guloso por
//           vertice (um clique real), entao o corte vale desde o inicio; empates continuam contados ("<", nao "<=").
// Conferencia: omega_v, M_v, h_v e o clique devolvido, em todo vertice, contra POR-E1.
// Custo: nos da recursao, atualizacoes (membro x clique), vertices coloridos pela cota, e tempo (menor de 5 rodadas,
// depois de um aquecimento).
// Uso: node clique-todos-vertices.js

const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const full = n => (n === 32 ? 0xFFFFFFFF : (1 << n) - 1) >>> 0;
function gnp(n, p, seed) { const r = rng(seed), adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (r() < p) { adj[u] |= 1 << v; adj[v] |= 1 << u; } return adj.map(x => x >>> 0); }
function paley(q) { const qr = new Set(); for (let x = 1; x < q; x++) qr.add(x * x % q); const adj = new Array(q).fill(0); for (let u = 0; u < q; u++) for (let v = 0; v < q; v++) if (u !== v && qr.has(((v - u) % q + q) % q)) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }
function plantado(n, p, k, seed) { const adj = gnp(n, p, seed), r = rng(seed + 77), ids = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } const S = ids.slice(0, k); for (const u of S) for (const v of S) if (u !== v) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }
const bits = P => { const o = []; while (P) { const b = P & -P; o.push(31 - Math.clz32(b)); P = (P & ~b) >>> 0; } return o; };
const ehClique = (adj, S) => S.every((a, i) => S.every((b, k) => i === k || (adj[a] >>> b & 1)));

let NOS = 0, COR = 0, UPD = 0;
function cores(adj, P) { let c = 0; while (P) { c++; let Q = P; while (Q) { const b = Q & -Q, x = 31 - Math.clz32(b); COR++; Q = (Q & ~b & ~adj[x]) >>> 0; P = (P & ~b) >>> 0; } } return c; }

// ---------- por vertice (E1 / E2 de clique-do-vertice-curto.js)
function unica(adj, v, comCota) {
  const N = adj[v], cnt = new Map();
  if (!N) return { omega: 1, M: 1, h: cnt, clique: [v] };
  let melhor = 0, M = 0, um = null; const pilha = [];
  const visita = P => {
    NOS++; const s = pilha.length;
    if (s > melhor) { melhor = s; M = 0; cnt.clear(); um = null; }
    if (s === melhor && s > 0) { M++; for (const x of pilha) { UPD++; cnt.set(x, (cnt.get(x) || 0) + 1); } if (!um) um = pilha.slice(); }
    if (!P) return;
    if (comCota && s + cores(adj, P) < melhor) return;
    while (P) { const b = P & -P, x = 31 - Math.clz32(b); P = (P & ~b) >>> 0; pilha.push(x); visita((P & adj[x]) >>> 0); pilha.pop(); if (comCota && s + 1 + pop(P) < melhor) return; }
  };
  visita(N);
  return { omega: melhor + 1, M, h: cnt, clique: [v, ...um] };
}

// ---------- todos de uma vez
function novoEstado(n) { return Array.from({ length: n }, (_, v) => ({ best: 1, M: 1, h: new Map(), clique: [v] })); } // so v: clique de 1
function registra(E, C) { // C: clique (lista de vertices); atualiza cada membro
  const s = C.length;
  for (const v of C) {
    UPD++; const X = E[v];
    if (s > X.best) { X.best = s; X.M = 0; X.h.clear(); X.clique = null; }
    if (s === X.best) { X.M++; for (const w of C) if (w !== v) X.h.set(w, (X.h.get(w) || 0) + 1); if (!X.clique) X.clique = C.slice(); }
  }
}
function T1(adj) { // todos os cliques de G, cada um uma vez (vertices em ordem crescente)
  const n = adj.length, E = novoEstado(n), pilha = [];
  const visita = P => { NOS++; if (pilha.length >= 2) registra(E, pilha); while (P) { const b = P & -P, x = 31 - Math.clz32(b); P = (P & ~b) >>> 0; pilha.push(x); visita((P & adj[x]) >>> 0); pilha.pop(); } };
  visita(full(n));
  return E;
}
function T2(adj, comCota) { // Bron-Kerbosch com pivo de Tomita; registra so maximais
  const n = adj.length, E = novoEstado(n), R = [];
  if (comCota) { // best inicial: clique guloso por vertice (cada um e um clique real, entao sera reencontrado e contado)
    for (let v = 0; v < n; v++) { let P = adj[v], C = [v]; while (P) { let bx = -1, bd = -1; for (const x of bits(P)) { const d = pop((P & adj[x]) >>> 0); if (d > bd) { bd = d; bx = x; } } C.push(bx); P = (P & adj[bx]) >>> 0; } for (const u of C) if (C.length > E[u].best) { E[u].best = C.length; E[u].M = 0; E[u].h.clear(); E[u].clique = null; } }
  }
  const minBest = M => { let m = Infinity; for (const u of bits(M)) if (E[u].best < m) m = E[u].best; return m; };
  let Rmask = 0;
  const bk = (P, X) => {
    NOS++;
    if (!P && !X) { if (R.length >= 2) registra(E, R); return; }
    if (!P) return;
    if (comCota && R.length + cores(adj, P) < minBest((Rmask | P) >>> 0)) return;
    let piv = -1, pd = -1; for (const u of bits((P | X) >>> 0)) { const d = pop((P & adj[u]) >>> 0); if (d > pd) { pd = d; piv = u; } }
    for (const x of bits((P & ~adj[piv]) >>> 0)) {
      R.push(x); Rmask |= 1 << x;
      bk((P & adj[x]) >>> 0, (X & adj[x]) >>> 0);
      R.pop(); Rmask = (Rmask & ~(1 << x)) >>> 0;
      P = (P & ~(1 << x)) >>> 0; X = (X | (1 << x)) >>> 0;
    }
  };
  bk(full(n), 0);
  return E;
}

const familias = [
  ['G(24,0.3)', r => gnp(24, 0.3, 9000 + r), 10],
  ['G(24,0.5)', r => gnp(24, 0.5, 9000 + r), 10],
  ['G(24,0.7)', r => gnp(24, 0.7, 9000 + r), 10],
  ['G(24,0.9)', r => gnp(24, 0.9, 9000 + r), 10],
  ['G(30,0.5)', r => gnp(30, 0.5, 9100 + r), 10],
  ['G(30,0.7)', r => gnp(30, 0.7, 9100 + r), 5],
  ['G(30,0.9)', r => gnp(30, 0.9, 9100 + r), 3],
  ['plantado G(30,0.5)+K10', r => plantado(30, 0.5, 10, 7000 + r), 20],
  ['Paley(29)', () => paley(29), 1],
];
const out = [], P = (...s) => out.push(s.join(' '));
const f2 = x => (Number.isInteger(x) ? String(x) : x.toFixed(2));
// aquecimento: roda tudo uma vez antes de medir, para o JIT nao pesar na primeira familia
for (let r = 0; r < 3; r++) { const adj = gnp(24, 0.7, 1 + r); for (let v = 0; v < 24; v++) { unica(adj, v, false); unica(adj, v, true); } T1(adj); T2(adj, false); T2(adj, true); }
P('# custo medio por GRAFO para ler os valores de todos os vertices; conferencia contra POR-E1');
for (const [nome, ger, reps] of familias) {
  const nomes = ['POR-E1', 'POR-E2', 'T1', 'T2', 'T3'], c = Object.fromEntries(nomes.map(k => [k, [0, 0, 0, 0]])), err = Object.fromEntries(nomes.map(k => [k, 0]));
  for (let r = 0; r < reps; r++) {
    const adj = ger(r), n = adj.length;
    // tempo = menor de 5 rodadas (os contadores sao iguais em toda rodada); tira o ruido de JIT e de coleta de lixo
    const medir = f => { let R, tmin = Infinity; for (let i = 0; i < 5; i++) { NOS = 0; COR = 0; UPD = 0; const t = process.hrtime.bigint(); R = f(); tmin = Math.min(tmin, Number(process.hrtime.bigint() - t) / 1e3); } return [R, NOS, UPD, COR, tmin]; };
    const res = {
      'POR-E1': medir(() => [...Array(n).keys()].map(v => unica(adj, v, false))),
      'POR-E2': medir(() => [...Array(n).keys()].map(v => unica(adj, v, true))),
      T1: medir(() => T1(adj)),
      T2: medir(() => T2(adj, false)),
      T3: medir(() => T2(adj, true)),
    };
    const ref = res['POR-E1'][0];
    for (const k of nomes) {
      const [E, nn, uu, cc, tt] = res[k]; c[k][0] += nn; c[k][1] += uu; c[k][2] += cc; c[k][3] += tt;
      for (let v = 0; v < n; v++) {
        const A = ref[v], X = E[v], om = X.omega ?? X.best;
        const hOk = [...A.h.entries()].every(([w, x]) => (X.h.get(w) || 0) === x) && [...X.h.keys()].every(w => (A.h.get(w) || 0) > 0);
        if (om !== A.omega || X.M !== A.M || !hOk || !X.clique || X.clique.length !== A.omega || !X.clique.includes(v) || !ehClique(adj, X.clique)) err[k]++;
      }
    }
  }
  P(`\n## ${nome}: ${reps} grafo(s) | erros ${nomes.map(k => `${k}=${err[k]}`).join(' ')}`);
  const b = c['POR-E1'][0] + c['POR-E1'][1];
  for (const k of nomes) { const [nn, uu, cc, tt] = c[k].map(x => x / reps); P(`  ${k.padEnd(6)} nos=${f2(nn).padStart(11)} atualizacoes=${f2(uu).padStart(11)} cor=${f2(cc).padStart(10)} (nos+atual.+cor)/(POR-E1 nos+atual.)=${((nn + uu + cc) / (b / reps)).toFixed(4)} tempo_us=${f2(tt)}`); }
}
console.log(out.join('\n'));
