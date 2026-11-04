// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.ligada-aresta-n7
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): testar a peça "ligada a uma aresta" em TODOS os grafos de 7 vértices, sem limite
// de tabela, para separar regra de decoreba (pecas-operacoes-2026-11-03.md, Leitura item 3).
// Peça da aresta uv: P_uv = {u, v} ∪ (N(u) ∩ N(v)). Para cada aresta: s = |P_uv| e m = arestas induzidas em P_uv.
// As leituras da força bruta viram somas e máximos destes números (dedução, pela codificação):
//   E-produto-Ω = Σ m      E-maiorΩ = max m      V-produto-Ω = Σ s      V-maiorΩ = max s
// Mais uma leitura nova, a mais direta: "maior peça que é clique" = max s sobre as arestas com m = s(s-1)/2.
// Mede, em n = 6 e n = 7 (todos os grafos rotulados): valores distintos, erro (grafos fora do ω da maioria do seu valor),
// contradições da tabela de n = 6 aplicada a n = 7, e um exemplo de dois grafos com o mesmo valor e ω diferente.
// Uso: node ligada-aresta-n7.js
'use strict';
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const eIdx = (a, b) => b * (b - 1) / 2 + a; // a < b; grafos menores são prefixo
function omega(n, adj) {
  let best = 0;
  (function bk(R, P, X) {
    if (!P && !X) { best = Math.max(best, pc(R)); return; }
    if (pc(R) + pc(P) <= best) return;
    let Pv = P;
    while (Pv) { const v = 31 - Math.clz32(Pv & -Pv); Pv &= Pv - 1; bk(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  return best;
}
function leituras(n, adj) {
  let sm = 0, mm = 0, ss = 0, ms = 0, cl = n ? 1 : 0;
  for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (adj[a] >> b & 1) {
    const P = (adj[a] & adj[b]) | 1 << a | 1 << b, s = pc(P);
    let m = 0; for (let x = 0; x < n; x++) if (P >> x & 1) m += pc(adj[x] & P);
    m /= 2;
    sm += m; mm = Math.max(mm, m); ss += s; ms = Math.max(ms, s);
    if (m === s * (s - 1) / 2) cl = Math.max(cl, s);
  }
  return { 'E-produto-Omega (soma m)': sm, 'E-maiorOmega (max m)': mm, 'V-produto-Omega (soma s)': ss, 'V-maiorOmega (max s)': ms, 'maior peca que e clique': cl };
}
const NOMES = Object.keys(leituras(1, [0]));
const tabelas = {};
for (const n of [6, 7]) {
  const NE = n * (n - 1) / 2, t0 = Date.now();
  const tab = Object.fromEntries(NOMES.map(k => [k, new Map()]));
  const ex = Object.fromEntries(NOMES.map(k => [k, new Map()])); // valor -> {ω: g} primeiro grafo visto
  let contra = Object.fromEntries(NOMES.map(k => [k, 0])), semResp = Object.fromEntries(NOMES.map(k => [k, 0]));
  for (let g = 0; g < 2 ** NE; g++) {
    const adj = new Array(n).fill(0);
    for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (g >> eIdx(a, b) & 1) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    const om = omega(n, adj), L = leituras(n, adj);
    for (const k of NOMES) {
      const v = L[k];
      let h = tab[k].get(v); if (!h) tab[k].set(v, h = new Int32Array(n + 1)); h[om]++;
      let e = ex[k].get(v); if (!e) ex[k].set(v, e = {}); if (e[om] === undefined) e[om] = g;
      if (n === 7) { const h6 = tabelas[k].get(v); if (!h6) semResp[k]++; else if (!h6[om]) contra[k]++; }
    }
  }
  console.log(`\n=== n=${n} | grafos=${2 ** NE} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  for (const k of NOMES) {
    let err = 0, tot = 0, pior = null;
    for (const [v, h] of tab[k]) {
      let s = 0, m = 0; for (const x of h) { s += x; m = Math.max(m, x); }
      err += s - m; tot += s;
      if (s - m > 0 && (!pior || s - m > pior.e)) pior = { v, e: s - m, h };
    }
    let linha = `${k.padEnd(26)} valores=${String(tab[k].size).padStart(4)} | erro=${(100 * err / tot).toFixed(3)}% (${err}/${tot})`;
    if (n === 7) linha += ` | tabela n=6 em n=7: contradicoes=${contra[k]} sem_resposta=${semResp[k]}`;
    console.log(linha);
    if (pior) {
      const oms = [...pior.h].map((c, o) => [o, c]).filter(([, c]) => c), e = ex[k].get(pior.v);
      console.log(`   pior valor=${pior.v}: ω -> grafos ${oms.map(([o, c]) => `${o}:${c}`).join(' ')} | exemplos (numero do grafo, bit = aresta) ${oms.map(([o]) => `ω${o}=G${e[o]}`).join(' ')}`);
    }
  }
  if (n === 6) for (const k of NOMES) tabelas[k] = tab[k];
}
