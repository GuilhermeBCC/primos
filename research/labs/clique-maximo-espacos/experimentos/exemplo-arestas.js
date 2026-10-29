// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.exemplo-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Número de aresta = p_x * p_y. Exemplo B (K5 sem 7-11) e um teste: o produto de todas as arestas
// identifica o grafo? Compara C6 (ciclo de 6) com dois triângulos (mesmos graus).
const P = [2, 3, 5, 7, 11, 13];
const prod = a => a.reduce((s, x) => s * BigInt(x), 1n);
const B = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (!(i === 3 && j === 4)) B.push([i, j]);
const L = [0, 1, 2, 3, 4].map(x => prod([P[x], ...B.filter(e => e.includes(x)).map(e => P[e[0] === x ? e[1] : e[0]])]));
console.log("arestas de B:", B.map(([i, j]) => `${P[i]}-${P[j]}=${P[i] * P[j]}`).join(" "));
for (const [i, j] of [[0, 1], [3, 4]]) { const id = BigInt(P[i] * P[j]); console.log(`par ${P[i]}-${P[j]} numero=${id}: divide L_${P[i]}=${L[i]}? ${L[i] % id === 0n}`); }
console.log("produto de todas as arestas de B =", prod(B.map(([i, j]) => P[i] * P[j])).toString());
const C6 = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]], T2 = [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]];
const pe = E => prod(E.map(([i, j]) => P[i] * P[j])).toString();
console.log(`C6: produto=${pe(C6)} | dois triangulos: produto=${pe(T2)} | iguais? ${pe(C6) === pe(T2)}`);
