// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.indice-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Tamanho do "índice aresta -> todos os cliques que a contêm" no grafo de Moon-Moser
// (multipartido completo com partes de 3 vértices; n = 3t).
function countBySize(a, mask) { const cnt = [1]; (function rec(cand, s) { while (cand) { const v = 31 - Math.clz32(cand & -cand); cand &= cand - 1; cnt[s + 1] = (cnt[s + 1] || 0) + 1; rec(cand & a[v], s + 1); } })(mask, 0); return cnt; }
console.log("n | cliques_total(k>=1) | cliques_por_aresta(k>=2) | entradas_indice(soma sobre arestas) | arestas");
for (let t = 2; t <= 9; t++) {
  const n = 3 * t, a = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) a[i] |= 1 << j;
  const tot = countBySize(a, (1 << n) - 1).reduce((s, x, k) => s + (k >= 1 ? x : 0), 0);
  let soma = 0, porAresta = 0, m = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (a[i] >> j & 1) {
    m++;
    const c = countBySize(a, a[i] & a[j]).reduce((s, x) => s + x, 0); // inclui o vazio = a própria aresta
    soma += c; porAresta = c;
  }
  console.log(`${n} | ${tot} | ${porAresta} | ${soma} | ${m}`);
}
