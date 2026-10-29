// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.ramificar-ausentes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Ideia derivada da do Guilherme (arestas ausentes p*q): em vez de multiplicar, RAMIFICAR.
// Cada aresta ausente p*q obriga a tirar p ou q. Clique máximo = n - (menor número de primos que
// "quebra" todas as ausentes) = n - cobertura mínima de vértices do complemento.
// Ramificação: pega o vértice v com mais ausentes; ou tira v, ou fica com v e tira todos os
// seus ausentes. Corte: tirados + emparelhamento guloso das ausentes restantes >= melhor.
// Compara número de nós com a busca de clique usual (a mesma de estrutura-em-N.js).
const SEED = +(process.argv[2] || 1), REP = +(process.argv[3] || 5);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
const pop = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const low = m => 31 - Math.clz32(m & -m);
function gnp(n, p) { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
function buscaClique(adj) { // busca usual por clique, com corte simples
  const n = adj.length; let best = 0, nos = 0;
  (function rec(cand, s) { nos++; if (s > best) best = s; if (s + pop(cand) <= best) return; for (let c = cand; c; c &= c - 1) { if (s + pop(c) <= best) return; const v = low(c); rec(cand & adj[v] & ~((2 << v) - 1), s + 1); } })(((1 << n) - 1) >>> 0, 0);
  return { omega: best, nos };
}
function ramificaAusentes(adj) {
  const n = adj.length, todos = ((1 << n) - 1) >>> 0, aus = adj.map((a, v) => todos & ~a & ~(1 << v));
  let best = n, nos = 0;
  (function rec(vivos, tirados) {
    nos++;
    let v = -1, dv = 0; for (let c = vivos; c; c &= c - 1) { const u = low(c), d = pop(aus[u] & vivos); if (d > dv) { dv = d; v = u; } }
    if (v < 0) { if (tirados < best) best = tirados; return; }
    let lb = 0, livre = vivos; for (let c = vivos; c; c &= c - 1) { const u = low(c); if (!(livre >> u & 1)) continue; const w = aus[u] & livre & ~(1 << u); if (w) { lb++; livre &= ~(1 << u) & ~(1 << low(w)); } }
    if (tirados + lb >= best) return;
    rec(vivos & ~(aus[v] & vivos) & ~(1 << v), tirados + dv); // fica com v (sai do problema), tira os ausentes dele
    rec(vivos & ~(1 << v), tirados + 1);                      // tira v
  })(todos, 0);
  return { omega: n - best, nos };
}
console.log("familia | omega(soma) | ausentes(soma) | nos_busca_usual(soma) | nos_ramificando_ausentes(soma) | iguais");
for (const [n, p] of [[30, 0.5], [30, 0.7], [30, 0.9], [30, 0.95]]) {
  let w = 0, a = 0, n1 = 0, n2 = 0, ok = true;
  for (let t = 0; t < REP; t++) { const adj = gnp(n, p), x = buscaClique(adj), y = ramificaAusentes(adj); w += x.omega; n1 += x.nos; n2 += y.nos; ok = ok && x.omega === y.omega; a += n * (n - 1) / 2 - adj.reduce((s, m) => s + pop(m), 0) / 2; }
  console.log(`G(${n},${p}) | ${w} | ${a} | ${n1} | ${n2} | ${ok}`);
}
