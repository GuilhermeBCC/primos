// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arestas-ausentes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Ideia do Guilherme: multiplicar todas as arestas AUSENTES (p*q de cada par sem ligação) num número M
// e usar mdc para achar o clique máximo.
// Regra de base: S é clique <=> nenhum p*q ausente divide id(S).
// Testa: (1) grafo B; (2) dois grafos com o MESMO M e omega diferente; (3) quantos divisores a busca olha.
const P = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function analisa(nome, n, ausentes) {
  const fal = ausentes.map(([a, b]) => P[a] * P[b]), M = fal.reduce((x, y) => x * y, 1n);
  let melhor = [], testados = 0;
  for (let m = 1; m < 1 << n; m++) {
    const id = [...Array(n).keys()].filter(i => m >> i & 1).reduce((a, i) => a * P[i], 1n); testados++;
    if (fal.every(f => id % f !== 0n)) { const S = [...Array(n).keys()].filter(i => m >> i & 1); if (S.length > melhor.length) melhor = S; }
  }
  const idTodos = P.slice(0, n).reduce((a, b) => a * b, 1n);
  console.log(`${nome}: ausentes=[${fal}] M=${M} mdc(M,produto_de_todos)=${gcd(M, idTodos)} | clique_maximo=${melhor.map(i => P[i])} omega=${melhor.length} | divisores_testados=${testados}`);
  return M;
}
analisa("grafo B (K5 sem 7-11)", 5, [[3, 4]]);
analisa("grafo B sem 7-11 e sem 2-3", 5, [[3, 4], [0, 1]]);
const c6 = analisa("ausentes formam ciclo C6", 6, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]);
const tt = analisa("ausentes formam dois triangulos", 6, [[0, 1], [1, 2], [0, 2], [3, 4], [4, 5], [3, 5]]);
console.log(`mesmo M nos dois ultimos? ${c6 === tt}`);
for (const n of [10, 20, 30]) console.log(`n=${n}: divisores de id(todos) = 2^${n} = ${2 ** n}`);
