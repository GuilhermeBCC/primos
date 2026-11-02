// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pular-o-meio
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Exploração pedida pelo Guilherme (2026-11-02): "dá para pular o meio?" — chegar a um clique grande sem construir todos
// os degraus menores (§22: de 94.4% a 100% dos cliques que a dobra guarda são menores que ω). Quatro formas medidas:
//   (0) dobra / subida  — linha de base: constrói todos os cliques (um objeto por clique).
//   (1) limites que se encontram — clique guloso (de baixo) = cores gulosas (de cima)? Então ω está provado sem degrau.
//   (2) descida pelas ausentes — começa com TODOS os vértices e, enquanto houver aresta ausente {u,v} no conjunto,
//       ramifica em "tira u" ou "tira v". Nunca constrói clique pequeno: só conjuntos grandes que encolhem.
//       Limite: |S| − (emparelhamento guloso de arestas ausentes em S) ≥ ω(S), pois cada ausente do emparelhamento
//       obriga a tirar um vértice diferente.
//   (3) meio-a-meio com tabela do OU — divide em A (metade de baixo) e B (de cima). Tabela f[S] = ω(G[S]) para todo
//       S ⊆ B, montada por f[S] = max(f[S − v], 1 + f[S ∩ N(v)]) (v = menor vértice de S). Depois, para cada clique T
//       de A: ω ≥ |T| + f[B ∩ N(T)] — UMA consulta responde "qual o maior clique que completa T dentro de B", um OU
//       sobre todos os candidatos de B sem listá-los. Custo: cliques de A + 2^|B| entradas da tabela.
// Cada forma conta os "objetos" que constrói. Todas conferem ω contra a ramificação MCQ.
// Uso: node pular-o-meio.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
const cores = (P, adj) => { let c = 0; while (P) { c++; let Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; P &= ~b; } } return c; };
function guloso(n, adj) { let best = 0; for (let s = 0; s < n; s++) { let P = adj[s], t = 1; while (P) { let m = -1, mg = -1, Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q ^= b; const g = pop(adj[v] & P); if (g > mg) { mg = g; m = v; } } t++; P &= adj[m]; } if (t > best) best = t; } return best; }
function mcq(n, adj) {
  let best = 0, nos = 0;
  const expande = (tam, P) => {
    nos++; if (!P) { if (tam > best) best = tam; return; }
    const ordem = [], cor = []; let U = P, c = 0;
    while (U) { c++; let Q = U; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; U &= ~b; ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, P & adj[v]); P &= ~(1 << v); }
  };
  expande(0, (1 << n) - 1);
  return { w: best, objetos: nos };
}
function subida(n, adj) { // (0) um objeto por clique
  let cl = 0, best = 0;
  const rec = (k, P) => { while (P) { const b = P & -P, v = 31 - Math.clz32(b); P ^= b; cl++; if (k + 1 > best) best = k + 1; rec(k + 1, P & adj[v]); } };
  rec(0, (1 << n) - 1);
  return { w: best, objetos: cl };
}
function descida(n, adj) { // (2)
  let best = 0, nos = 0;
  const desce = S => {
    nos++;
    const s = pop(S); if (s <= best) return;
    // procura aresta ausente e mede um emparelhamento guloso de ausentes
    let R = S, emp = 0, u0 = -1, v0 = -1;
    while (R) { const b = R & -R, u = 31 - Math.clz32(b); R ^= b; const fora = R & ~adj[u]; if (fora) { const b2 = fora & -fora, v = 31 - Math.clz32(b2); R ^= b2; emp++; if (u0 < 0) { u0 = u; v0 = v; } } }
    if (u0 < 0) { best = s; return; } // S é clique
    if (s - emp <= best) return;
    desce(S & ~(1 << u0)); desce(S & ~(1 << v0));
  };
  desce((1 << n) - 1);
  return { w: best, objetos: nos };
}
function meioAMeio(n, adj) { // (3)
  const a = n >> 1, nb = n - a, maskA = (1 << a) - 1;
  const f = new Uint8Array(1 << nb); // f[S] para S ⊆ B, com B renumerado 0..nb-1
  const adjB = [...Array(nb).keys()].map(j => adj[a + j] >>> a);
  for (let S = 1; S < 1 << nb; S++) { const b = S & -S, v = 31 - Math.clz32(b); const sem = f[S ^ b], com = 1 + f[S & adjB[v]]; f[S] = sem > com ? sem : com; }
  let best = f[(1 << nb) - 1], cl = 0;
  const rec = (k, P, NB) => { while (P) { const b = P & -P, v = 31 - Math.clz32(b); P ^= b; cl++; const NB2 = NB & (adj[v] >>> a), c = k + 1 + f[NB2]; if (c > best) best = c; rec(k + 1, P & adj[v] & maskA, NB2); } };
  rec(0, maskA, (1 << nb) - 1);
  return { w: best, objetos: cl + (1 << nb), cliquesA: cl, tabela: 1 << nb };
}
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
const mm = n => { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= 1 << j; return adj; };
const plantado = (n, p, k, semente) => { const adj = aleatorio(n, p, semente); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (i !== j) adj[i * 2] |= 1 << (j * 2); return adj; };
let falhou = false;
{ // correção
  let ok = true, fechou = 0, total = 0;
  for (const n of [10, 16, 20]) for (let s = 0; s < 200; s++) {
    const adj = aleatorio(n, [0.3, 0.5, 0.7, 0.9][s % 4], s * 7919 + n), w = mcq(n, adj).w;
    if (subida(n, adj).w !== w || descida(n, adj).w !== w || meioAMeio(n, adj).w !== w) ok = false;
    total++; if (guloso(n, adj) === cores((1 << n) - 1, adj)) fechou++;
  }
  if (!ok) falhou = true;
  console.log(`600 grafos de 10, 16 e 20 vértices: subida, descida e meio-a-meio = ramificação → ${ok ? "sim" : "NÃO"}`);
  console.log(`(1) limites que se encontram (guloso = cores) nesses 600: ${fechou} de ${total}`);
}
const casos = [];
for (const p of [0.3, 0.5, 0.7, 0.9, 0.95]) casos.push([`G(30, ${p})`, aleatorio(30, p, 12345 + 30)]);
casos.push(["G(30,0.5)+K12", plantado(30, 0.5, 12, 777)], ["Moon–Moser 30", mm(30)]);
console.log("\n\"objetos\" = o que cada forma constrói: cliques (subida), conjuntos visitados (descida), cliques de A + entradas da tabela (meio-a-meio), nós (ramificação)");
console.log("grafo          | ω  | guloso / cores | (0) subida: cliques | (2) descida: conjuntos | (3) meio-a-meio: cliques A + tabela | ramificação: nós | ms subida | ms descida | ms meio | ms ramif.");
for (const [nome, adj] of casos) {
  const med = f => { const t = agora(); const r = f(); return [r, agora() - t]; };
  const [s, ts] = med(() => subida(30, adj)), [d, td] = med(() => descida(30, adj)), [m, tm] = med(() => meioAMeio(30, adj)), [r, tr] = med(() => mcq(30, adj));
  const g = guloso(30, adj), c = cores((1 << 30) - 1, adj);
  const ok = s.w === r.w && d.w === r.w && m.w === r.w; if (!ok) falhou = true;
  console.log(`${nome.padEnd(14)} | ${String(r.w).padStart(2)} | ${(g + " / " + c + (g === c ? " fecha" : "")).padStart(14)} | ${String(s.objetos).padStart(19)} | ${String(d.objetos).padStart(22)} | ${(m.cliquesA + " + " + m.tabela).padStart(35)} | ${String(r.objetos).padStart(16)} | ${ts.toFixed(1).padStart(9)} | ${td.toFixed(1).padStart(10)} | ${tm.toFixed(1).padStart(7)} | ${tr.toFixed(1).padStart(9)}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
