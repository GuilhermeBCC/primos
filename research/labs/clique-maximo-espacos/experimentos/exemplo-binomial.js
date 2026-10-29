// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.exemplo-binomial
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Exemplo: n=8, u=0, v=1, A={2,3,4,5} todo azul entre si e azul com u e v.
// Os outros vértices são vermelhos com u e v. Troca uv (azul -> vermelho) e mede a perda azul por tamanho k,
// comparando com C(|A|, k-2).
function countBySize(a, mask) { const cnt = [1]; (function rec(cand, s) { while (cand) { const v = 31 - Math.clz32(cand & -cand); cand &= cand - 1; cnt[s + 1] = (cnt[s + 1] || 0) + 1; rec(cand & a[v], s + 1); } })(mask, 0); return cnt; }
const n = 8, col = Array.from({ length: n }, () => Array(n).fill(1));
const blue = [0, 1, 2, 3, 4, 5];
for (const i of blue) for (const j of blue) if (i !== j) col[i][j] = 0;
const adj = () => [0, 1].map(c => { const a = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && col[i][j] === c) a[i] |= 1 << j; return a; });
const C = (m, k) => { if (k < 0 || k > m) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (m - i) / (i + 1); return r; };
const full = (1 << n) - 1;
const [b0, r0] = adj().map(a => countBySize(a, full));
col[0][1] = col[1][0] = 1;
const [b1, r1] = adj().map(a => countBySize(a, full));
let somaPerda = 0;
for (let k = 2; k <= n; k++) {
  const perda = (b0[k] || 0) - (b1[k] || 0), ganho = (r1[k] || 0) - (r0[k] || 0);
  somaPerda += perda;
  console.log(`k=${k} perda_azul=${perda} C(4,k-2)=${C(4, k - 2)} ganho_vermelho=${ganho}`);
}
console.log(`soma_perda_azul=${somaPerda} 2^4=${2 ** 4}`);
