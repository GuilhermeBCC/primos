// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.gemeos-trocaveis
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): testar se toda falha de "maior peça que é clique" vem de gêmeos trocáveis
// (pecas-operacoes-2026-11-03.md, seção "O erro é previsível?", hipótese da paridade de M).
// Falha (dedução): cl < ω  ⟺  todo clique máximo K tem, em cada aresta uv, um vértice fora de K vizinho de u e de v.
// Duas versões de "gêmeo", para cada clique máximo K:
//   TROCA:  existe y fora de K vizinho de exatamente ω-1 vértices de K (então K - x + y é outro clique máximo);
//   GEMEO:  existe x em K e y fora de K com N(y) = N(x) (gêmeos falsos: mesma vizinhança, sem aresta entre eles).
// Para cada versão: "todos" = todo clique máximo tem; "algum" = pelo menos um tem.
// Mede, nos grafos que falham e nos que não falham, a fração com cada propriedade, e P(falha | propriedade).
// Uso: node gemeos-trocaveis.js todos 7   |   node gemeos-trocaveis.js amostra N 200000
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), n = +nArg, Q = +(qArg || 200000);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const PROPS = ['TROCA todos', 'TROCA algum', 'GEMEO todos', 'GEMEO algum'];
const cont = { falha: { total: 0 }, ok: { total: 0 } };
for (const k of ['falha', 'ok']) for (const p of PROPS) cont[k][p] = 0;
let exFalhaSemTroca = null;
function analisar(adj) {
  const max = [];
  (function bk(R, P, X) {
    if (!P && !X) { max.push(R); return; }
    let Pv = P;
    while (Pv) { const v = 31 - Math.clz32(Pv & -Pv); Pv &= Pv - 1; bk(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  const om = Math.max(...max.map(pc)), K = max.filter(m => pc(m) === om);
  if (om < 2) return;
  const salva = k => { for (let b = 0; b < n; b++) if (k >> b & 1) for (let a = 0; a < b; a++) if (k >> a & 1) if (((adj[a] & adj[b]) & ~k) === 0) return true; return false; };
  const falha = K.every(k => !salva(k));
  const troca = k => { for (let y = 0; y < n; y++) if (!(k >> y & 1) && pc(adj[y] & k) === om - 1) return true; return false; };
  const gemeo = k => { for (let x = 0; x < n; x++) if (k >> x & 1) for (let y = 0; y < n; y++) if (!(k >> y & 1) && adj[y] === adj[x]) return true; return false; };
  const tr = K.map(troca), ge = K.map(gemeo);
  const v = { 'TROCA todos': tr.every(Boolean), 'TROCA algum': tr.some(Boolean), 'GEMEO todos': ge.every(Boolean), 'GEMEO algum': ge.some(Boolean) };
  const c = cont[falha ? 'falha' : 'ok']; c.total++;
  for (const p of PROPS) if (v[p]) c[p]++;
  if (falha && !v['TROCA todos'] && !exFalhaSemTroca) {
    const aus = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (!(adj[a] >> b & 1)) aus.push(`${a + 1}-${b + 1}`);
    exFalhaSemTroca = `ω=${om} M=${K.length} ausentes=[${aus}]`;
  }
}
const adjDe = bit => { const adj = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++, e++) if (bit(e)) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; };
const t0 = Date.now();
if (modo === 'todos') { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) analisar(adjDe(e => (g >>> e) & 1)); }
else { const r = rng(4242 + n); for (let i = 0; i < Q; i++) analisar(adjDe(() => r() < 0.5)); }
const F = cont.falha, O = cont.ok;
console.log(`${modo.toUpperCase()} | n=${n} | grafos com ω>=2: ${F.total + O.total} | falham=${F.total} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
for (const p of PROPS) {
  const com = F[p] + O[p];
  console.log(`  ${p.padEnd(12)} | nas falhas: ${F[p]}/${F.total} (${(100 * F[p] / F.total).toFixed(2)}%) | nas que acertam: ${O[p]}/${O.total} (${(100 * O[p] / O.total).toFixed(2)}%) | P(falha|prop)=${com ? (100 * F[p] / com).toFixed(2) : '-'}%`);
}
console.log(`  exemplo de falha sem TROCA em todos os cliques: ${exFalhaSemTroca || 'nenhum'}`);
