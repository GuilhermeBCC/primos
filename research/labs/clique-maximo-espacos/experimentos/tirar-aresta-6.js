// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.tirar-aresta-6
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Pergunta do Guilherme: tirar a aresta 6 (=2*3) do grafo B equivale a apagar os múltiplos de 6 de cada nível?
// Compara (a) apagar múltiplos de 6 da tabela com (b) recalcular os cliques do grafo sem a aresta 2-3.
const P = [2, 3, 5, 7, 11], n = 5;
const cliques = sem => { const o = {}; for (let m = 1; m < 1 << n; m++) { const S = [...Array(n).keys()].filter(i => m >> i & 1); if (S.every(a => S.every(b => a >= b || !sem.some(([x, y]) => P[a] === x && P[b] === y)))) (o[S.length] ||= []).push(S.reduce((a, i) => a * P[i], 1)); } return o; };
const antes = cliques([[7, 11]]), depois = cliques([[7, 11], [2, 3]]);
for (const j of [1, 2, 3, 4]) {
  const filtrado = (antes[j] || []).filter(x => x % 6 !== 0).sort((a, b) => a - b), real = (depois[j] || []).sort((a, b) => a - b);
  console.log(`j=${j} | apagando multiplos de 6: ${filtrado.length} [${filtrado}] | recalculado: ${real.length} [${real}] | iguais=${String(filtrado) === String(real)}`);
}
