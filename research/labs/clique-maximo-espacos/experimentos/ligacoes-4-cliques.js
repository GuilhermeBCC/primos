// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.ligacoes-4-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): tabela com número de vértices, quantidade de 4-cliques e quantidade de "arestas que
// ligam um 4-clique a outros 4-cliques". Feita no grafo completo K_n (a fita inteira: todo 4-conjunto é 4-clique).
// Duas ligações entre 4-cliques, contadas como pares não ordenados:
//   TRIANGULO: os dois dividem 3 vértices (um triângulo; trocar um vértice leva de um ao outro);
//   ARESTA:    os dois dividem exatamente 2 vértices (uma aresta).
// Fórmulas (dedução): 4-cliques = C(n,4); TRIANGULO = C(n,4)·4·(n−4)/2; ARESTA = C(n,4)·C(4,2)·C(n−4,2)/2.
// Por 4-clique (cada um, sem dividir por 2): TRIANGULO = 4·(n−4); ARESTA = 6·C(n−4,2).
// Confere as fórmulas por contagem direta até n = 14.
// Uso: node ligacoes-4-cliques.js
'use strict';
const C = (a, b) => { if (b < 0 || b > a) return 0n; let x = 1n; for (let i = 0; i < b; i++) x = x * BigInt(a - i) / BigInt(i + 1); return x; };
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function contar(n) {
  const Q = []; for (let m = 0; m < 1 << n; m++) if (pc(m) === 4) Q.push(m);
  let tri = 0, are = 0;
  for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) { const s = pc(Q[i] & Q[j]); if (s === 3) tri++; else if (s === 2) are++; }
  return { q: Q.length, tri, are };
}
console.log('n | 4-cliques | por 4-clique: TRIANGULO | por 4-clique: ARESTA | total TRIANGULO | total ARESTA | conferido por contagem');
for (let n = 4; n <= 30; n++) {
  const q = C(n, 4), tri = q * 4n * BigInt(n - 4) / 2n, are = q * 6n * C(n - 4, 2) / 2n;
  let conf = '-';
  if (n <= 14) { const c = contar(n); conf = (BigInt(c.q) === q && BigInt(c.tri) === tri && BigInt(c.are) === are) ? 'sim' : `NAO (${c.q}, ${c.tri}, ${c.are})`; }
  console.log(`${n} | ${q} | ${4 * (n - 4)} | ${6n * C(n - 4, 2)} | ${tri} | ${are} | ${conf}`);
}
