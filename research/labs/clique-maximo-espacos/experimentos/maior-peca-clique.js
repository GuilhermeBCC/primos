// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.maior-peca-clique
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): testar "a maior peça que é um clique" em 8, 9, 10 e 11 vértices
// (pecas-operacoes-2026-11-03.md, acréscimo de n = 7).
// Peça da aresta uv: P_uv = {u, v} ∪ (N(u) ∩ N(v)). Leitura: cl(G) = maior |P_uv| entre as arestas cuja peça é clique
// (1 se não houver aresta). cl(G) <= ω(G) sempre, porque a peça é um clique.
// Modo "todos": todos os grafos rotulados de n vértices (só cabe até n = 8: 2^28 grafos).
// Modo "amostra": Q grafos sorteados com cada aresta a 1/2 (mesma distribuição de "todos"), e Q com densidade sorteada
// em [0.05, 0.98] para cobrir ω alto.
// Mede: erro (cl < ω), a distribuição da falta ω - cl, o erro por ω, e um exemplo.
// Uso: node maior-peca-clique.js todos 8      |      node maior-peca-clique.js amostra 9 1000000
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), n = +nArg, Q = +(qArg || 1000000);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function omega(adj) {
  let best = 0;
  (function bk(R, P, X) {
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let Pv = P;
    while (Pv) { const v = 31 - Math.clz32(Pv & -Pv); Pv &= Pv - 1; bk(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  return best;
}
function cl(adj) {
  let c = 1;
  for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (adj[a] >> b & 1) {
    const P = (adj[a] & adj[b]) | 1 << a | 1 << b, s = pc(P);
    if (s <= c) continue;
    let ok = true;
    for (let x = 0; x < n && ok; x++) if (P >> x & 1) ok = ((adj[x] | 1 << x) & P) === P;
    if (ok) c = s;
  }
  return c;
}
const ausentes = adj => { const o = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) o.push(`${a + 1}-${b + 1}`); return o.join(','); };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function medir(nome, gerar, total) {
  const t0 = Date.now(), falta = new Map(), porOm = new Map(); let erros = 0, ex = null;
  for (let i = 0; i < total; i++) {
    const adj = gerar(i), om = omega(adj), c = cl(adj);
    const po = porOm.get(om) || [0, 0]; po[0]++; if (c < om) po[1]++; porOm.set(om, po);
    if (c < om) { erros++; falta.set(om - c, (falta.get(om - c) || 0) + 1); if (!ex) ex = { om, c, aus: ausentes(adj) }; }
  }
  console.log(`${nome} | n=${n} | grafos=${total} | erro=${(100 * erros / total).toFixed(4)}% (${erros}) | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`   falta (ω - cl): ${[...falta].sort((a, b) => a[0] - b[0]).map(([d, c]) => `${d}:${c}`).join(' ') || 'nenhuma'}`);
  console.log(`   por ω (grafos/erros): ${[...porOm].sort((a, b) => a[0] - b[0]).map(([o, [t, e]]) => `ω${o}=${t}/${e}`).join(' ')}`);
  if (ex) console.log(`   exemplo: ω=${ex.om} cl=${ex.c} ausentes=[${ex.aus}]`);
}
const adjDe = bit => { const adj = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++, e++) if (bit(e)) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; };
if (modo === 'todos') {
  const NE = n * (n - 1) / 2;
  medir('TODOS', g => adjDe(e => (g >>> e) & 1), 2 ** NE); // g < 2^31 até n = 8
} else {
  const r = rng(20261103 + n);
  medir('AMOSTRA p=1/2', () => adjDe(() => r() < 0.5), Q);
  medir('AMOSTRA densidade sorteada', () => { const q = 0.05 + 0.93 * r(); return adjDe(() => r() < q); }, Q);
}
