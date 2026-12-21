// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.perfil-sobreposicao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// Pedido do Guilherme ("Sim, seguir", 2026-12-21): medir quanto a poda por cliques achados (raio j fechado) exclui.
// Dado um k-clique K fixo num G(n,p), E_s = C(k,s) C(n-k,k+1-s) p^{C(k+1,2)-C(s,2)} é o número esperado de
// (k+1)-cliques Q com |Q ∩ K| = s (só as arestas fora de K são aleatórias).
// O raio j fechado exclui s >= k - j. Imprime log10 E_s e a fração excluída.
// Uso: node perfil-sobreposicao.js   (sem argumentos; casos fixos abaixo)
'use strict';
const lf = x => { let s = 0; for (let i = 2; i <= x; i++) s += Math.log(i); return s; };
const lc = (a, b) => (b < 0 || b > a) ? -Infinity : lf(a) - lf(b) - lf(a - b);
for (const [nome, n, p, k, j] of [['C500.9', 500, 0.90046, 57, 4], ['C1000.9', 1000, 0.90106, 68, 4]]) {
  const K1 = k + 1; const L = [];
  for (let s = 0; s <= k; s++) L.push(lc(k, s) + lc(n - k, K1 - s) + (K1 * (K1 - 1) / 2 - s * (s - 1) / 2) * Math.log(p));
  const mx = Math.max(...L); const tot = L.reduce((a, x) => a + Math.exp(x - mx), 0);
  const exc = L.reduce((a, x, s) => a + (s >= k - j ? Math.exp(x - mx) : 0), 0);
  const smax = L.indexOf(mx);
  const fx = s => (L[s] / Math.LN10).toFixed(2);
  console.log(`${nome} k=${k} alvo=${K1} raio=${j} log10E_total=${((Math.log(tot) + mx) / Math.LN10).toFixed(2)} s_mais_provavel=${smax} log10E_s_max=${fx(smax)} fracao_excluida=${(exc / tot).toExponential(2)}`);
  console.log(`  log10 E_s: ` + [0, 5, 10, 15, 20, 25, 30, 40, 50, k - j, k].map(s => `s=${s}:${fx(s)}`).join(' '));
}
