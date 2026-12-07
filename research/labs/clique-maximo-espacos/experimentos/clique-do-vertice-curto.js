// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.clique-do-vertice-curto
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07

// Pedido do Guilherme (2026-12-07): "Sim, comecar" — encurtar a leitura do clique maximo do vertice
// (clique-do-vertice.js), comecando pela enumeracao unica da vizinhanca.
//
// Os valores a ler sao os mesmos: omega_v, h(w) = quantos cliques maximos de v contem w, M_v, e um clique maximo.
//   BASE  leitura de clique-do-vertice.js: uma linha A_vw por aresta (d contagens) + descida quando M_v > 1
//   E1    enumeracao unica: conta os cliques de G[N(v)] uma vez; cada clique do maior tamanho visto ate ali soma 1 em
//         cada membro (se aparece um maior, zera). Sai h(w) de todo vizinho e um clique maximo, sem descida.
//   E2    E1 so no topo: a mesma enumeracao, mas corta o ramo quando |S| + cores(P) < melhor (cota de coloracao gulosa).
//         Corte com "<" e nao "<=", para ainda contar todos os empates do topo (h e M_v exatos).
//   E3    E2 com a ordem: vizinhos de maior grau dentro de N(v) primeiro, para achar o topo cedo e cortar mais.
// Conferencia: omega_v, M_v e o vetor h de E1, E2 e E3 iguais aos da BASE, em todo vertice; o clique devolvido e clique,
// contem v e tem omega_v vertices.
// Custo: nos (chamadas da recursao) e, em E2/E3, vertices coloridos pela cota (trabalho extra por no).
// Uso: node clique-do-vertice-curto.js

const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const full = n => (n === 32 ? 0xFFFFFFFF : (1 << n) - 1) >>> 0;
function gnp(n, p, seed) { const r = rng(seed), adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (r() < p) { adj[u] |= 1 << v; adj[v] |= 1 << u; } return adj.map(x => x >>> 0); }
function paley(q) { const qr = new Set(); for (let x = 1; x < q; x++) qr.add(x * x % q); const adj = new Array(q).fill(0); for (let u = 0; u < q; u++) for (let v = 0; v < q; v++) if (u !== v && qr.has(((v - u) % q + q) % q)) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }
function plantado(n, p, k, seed) { const adj = gnp(n, p, seed), r = rng(seed + 77), ids = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } const S = ids.slice(0, k); for (const u of S) for (const v of S) if (u !== v) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }
const ultimo = r => r.findLastIndex(x => x > 0);
const bits = P => { const o = []; while (P) { const b = P & -P; o.push(31 - Math.clz32(b)); P = (P & ~b) >>> 0; } return o; };
const ehClique = (adj, S) => S.every((a, i) => S.every((b, k) => i === k || (adj[a] >>> b & 1)));

let NOS = 0, COR = 0;
function linha(adj, P, row = [], d = 0) { NOS++; row[d] = (row[d] || 0) + 1; while (P) { const b = P & -P, v = 31 - Math.clz32(b); P = (P & ~b) >>> 0; linha(adj, (P & adj[v]) >>> 0, row, d + 1); } return row; }

// ---------------- BASE (copia da leitura de clique-do-vertice.js)
function base(adj, v) {
  const N = adj[v], h = new Map();
  if (!N) return { omega: 1, M: 1, h, clique: [v] };
  const val = bits(N).map(w => ({ w, A: linha(adj, (N & adj[w]) >>> 0) }));
  const omega = 2 + Math.max(...val.map(x => ultimo(x.A)));
  for (const x of val) h.set(x.w, x.A[omega - 2] || 0);
  const M = [...h.values()].reduce((s, x) => s + x, 0) / (omega - 1);
  const H = val.filter(x => h.get(x.w) > 0);
  if (M === 1) return { omega, M, h, clique: [v, ...H.map(x => x.w)] };
  let S = [v], cand = H.reduce((m, x) => (m | (1 << x.w)) >>> 0, 0), falta = omega - 1, hA = new Map(h);
  while (falta > 0) {
    let best = -1, bh = -1; for (const x of bits(cand)) { const t = hA.get(x) || 0; if (t > bh) { bh = t; best = x; } }
    S.push(best); falta--; cand = (cand & adj[best]) >>> 0; if (!falta) break;
    hA = new Map(); for (const x of bits(cand)) hA.set(x, linha(adj, (cand & adj[x]) >>> 0)[falta - 1] || 0);
  }
  return { omega, M, h, clique: S };
}

// ---------------- E1 / E2 / E3: uma enumeracao de G[N(v)]
function cores(adj, P) { // coloracao gulosa: numero de classes de independentes que cobrem P (teto do clique em P)
  let c = 0; while (P) { c++; let Q = P; while (Q) { const b = Q & -Q, x = 31 - Math.clz32(b); COR++; Q = (Q & ~b & ~adj[x]) >>> 0; P = (P & ~b) >>> 0; } } return c;
}
function unica(adj, v, modo) { // modo: 1 = E1, 2 = E2, 3 = E3
  const N = adj[v], cnt = new Map();
  if (!N) return { omega: 1, M: 1, h: cnt, clique: [v] };
  let melhor = 0, M = 0, um = null; const pilha = [];
  let ordem = null;
  if (modo === 3) { const vs = bits(N); vs.sort((a, b) => pop((adj[b] & N) >>> 0) - pop((adj[a] & N) >>> 0) || a - b); ordem = vs; }
  const visita = P => {
    NOS++;
    const s = pilha.length;
    if (s > melhor) { melhor = s; M = 0; cnt.clear(); um = null; }
    if (s === melhor && s > 0 && P === 0) { /* folha: so conta quando nao da para crescer */ }
    if (s === melhor && s > 0) { M++; for (const x of pilha) cnt.set(x, (cnt.get(x) || 0) + 1); if (!um) um = pilha.slice(); }
    if (!P) return;
    if (modo >= 2 && s + cores(adj, P) < melhor) return;
    if (modo === 3) {
      for (const x of ordem) { if (!(P >>> x & 1)) continue; P = (P & ~(1 << x)) >>> 0; pilha.push(x); visita((P & adj[x]) >>> 0); pilha.pop(); if (modo >= 2 && s + 1 + pop(P) < melhor) return; }
    } else {
      while (P) { const b = P & -P, x = 31 - Math.clz32(b); P = (P & ~b) >>> 0; pilha.push(x); visita((P & adj[x]) >>> 0); pilha.pop(); if (modo >= 2 && s + 1 + pop(P) < melhor) return; }
    }
  };
  visita(N);
  // cada clique do tamanho 'melhor' foi visitado exatamente uma vez (enumeracao sem repeticao), e um clique desse
  // tamanho e sempre maximal no tamanho, entao M e cnt contam os cliques maximos de G[N(v)].
  return { omega: melhor + 1, M, h: cnt, clique: [v, ...um] };
}

const familias = [
  ['G(24,0.3)', r => gnp(24, 0.3, 9000 + r), 10],
  ['G(24,0.5)', r => gnp(24, 0.5, 9000 + r), 10],
  ['G(24,0.7)', r => gnp(24, 0.7, 9000 + r), 10],
  ['G(24,0.9)', r => gnp(24, 0.9, 9000 + r), 10],
  ['G(30,0.5)', r => gnp(30, 0.5, 9100 + r), 10],
  ['G(30,0.7)', r => gnp(30, 0.7, 9100 + r), 5],
  ['plantado G(30,0.5)+K10', r => plantado(30, 0.5, 10, 7000 + r), 20],
  ['Paley(29)', () => paley(29), 1],
];
const out = [], P = (...s) => out.push(s.join(' '));
const f2 = x => (Number.isInteger(x) ? String(x) : x.toFixed(2));
P('# custo medio por vertice (nos da recursao; cor = vertices coloridos pela cota) e conferencia contra a BASE');
for (const [nome, ger, reps] of familias) {
  const custo = { BASE: [0, 0, 0], E1: [0, 0, 0], E2: [0, 0, 0], E3: [0, 0, 0] }; let vs = 0; const erros = { E1: 0, E2: 0, E3: 0 };
  for (let r = 0; r < reps; r++) {
    const adj = ger(r);
    for (let v = 0; v < adj.length; v++) {
      vs++;
      const medir = f => { NOS = 0; COR = 0; const t = process.hrtime.bigint(); const R = f(); return [R, NOS, COR, Number(process.hrtime.bigint() - t) / 1e3]; };
      const [B, nb, , tb] = medir(() => base(adj, v)); custo.BASE[0] += nb; custo.BASE[2] += tb;
      for (const [k, m] of [['E1', 1], ['E2', 2], ['E3', 3]]) {
        const [R, nn, cc, tt] = medir(() => unica(adj, v, m)); custo[k][0] += nn; custo[k][1] += cc; custo[k][2] += tt;
        const hOk = [...B.h.entries()].every(([w, x]) => (R.h.get(w) || 0) === x) && [...R.h.keys()].every(w => B.h.has(w));
        if (R.omega !== B.omega || R.M !== B.M || !hOk || R.clique.length !== B.omega || !R.clique.includes(v) || !ehClique(adj, R.clique)) erros[k]++;
      }
    }
  }
  const b = custo.BASE[0] / vs;
  P(`\n## ${nome}: ${reps} grafo(s), ${vs} vertices | erros E1=${erros.E1} E2=${erros.E2} E3=${erros.E3}`);
  for (const k of ['BASE', 'E1', 'E2', 'E3']) P(`  ${k.padEnd(4)} nos=${f2(custo[k][0] / vs).padStart(10)} cor=${f2(custo[k][1] / vs).padStart(9)} nos/BASE=${(custo[k][0] / vs / b).toFixed(4)} (nos+cor)/BASE=${((custo[k][0] + custo[k][1]) / vs / b).toFixed(4)} tempo_us=${f2(custo[k][2] / vs)}`);
}
console.log(out.join('\n'));
