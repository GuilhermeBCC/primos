// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.exemplo-5-vertices
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Exemplo: 5 vértices com primos 2,3,5,7,11. Mostra o número do grafo, dos subconjuntos de 4 vértices,
// e a relação (divisão). Caso A: K5 completo. Caso B: K5 sem a aresta 7–11.
const P = [2, 3, 5, 7, 11];
const prod = s => s.reduce((a, i) => a * P[i], 1);
const gcd = (a, b) => b ? gcd(b, a % b) : a;
for (const [nome, falta] of [["A: K5 completo", null], ["B: K5 sem a aresta 7-11", [3, 4]]]) {
  const adj = (i, j) => !(falta && ((i === falta[0] && j === falta[1]) || (i === falta[1] && j === falta[0])));
  const L = P.map((_, x) => prod([0, 1, 2, 3, 4].filter(y => y === x || adj(x, y))));
  const G = prod([0, 1, 2, 3, 4]);
  console.log(`\n${nome}`);
  console.log(`numero do grafo (todos os vertices) = ${G} = ${P.join("*")}`);
  console.log(`rotulos L_x (x e vizinhos): ${P.map((p, x) => `L_${p}=${L[x]}`).join(" ")}`);
  console.log(`numero do grafo e clique? ${P.every((_, x) => L[x] % G === 0)}`);
  for (let tira = 0; tira < 5; tira++) {
    const S = [0, 1, 2, 3, 4].filter(i => i !== tira), id = prod(S);
    const clique = S.every(x => L[x] % id === 0);
    console.log(`  sem ${P[tira]}: {${S.map(i => P[i]).join(",")}} numero=${id}  ${G}/${id}=${G / id}  clique=${clique}`);
  }
  const ids = [0, 1, 2, 3, 4].map(t => G / P[t]);
  console.log(`mdc dos 5 numeros de 4 vertices = ${ids.reduce(gcd)}; produto deles = ${ids.reduce((a, b) => a * b)} ; ${G}^4 = ${G ** 4}`);
}
console.log(`\nbinario: grafo=${0b11111}; sem o vertice x: ${[0, 1, 2, 3, 4].map(x => 31 - (1 << x)).join(",")}`);
