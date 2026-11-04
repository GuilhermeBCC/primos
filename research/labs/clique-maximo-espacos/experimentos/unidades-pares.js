// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.unidades-pares
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Enquadramento do Guilherme (2026-11-04): o 4-clique é a UNIDADE (como um vértice); o grafo original é só comparação.
// Pergunta: olhando só as relações entre PARES de unidades (quantos vértices dividem: 3, 2, 1, 0), dá para saber o ω?
// Compara dois grafos:
//   K5:   5 vértices, todos ligados (ω = 5).
//   FLOR: triângulo {0,1,2} + pétalas 3..7, cada pétala ligada ao triângulo, pétalas sem ligação entre si (ω = 4).
// Imprime as unidades, a tabela de pares (vértices em comum) e o que três unidades dividem.
// Uso: node unidades-pares.js
'use strict';
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function unidades(n, adj) {
  const U = [];
  for (let m = 0; m < 1 << n; m++) {
    if (pc(m) !== 4) continue;
    const v = []; for (let i = 0; i < n; i++) if (m >> i & 1) v.push(i);
    let ok = true; for (let a = 0; a < 4 && ok; a++) for (let b = a + 1; b < 4; b++) if (!adj(v[a], v[b])) { ok = false; break; }
    if (ok) U.push(m);
  }
  return U;
}
function mostrar(nome, n, adj) {
  const U = unidades(n, adj);
  console.log(`== ${nome}: ${U.length} unidades`);
  const tipos = {}; for (let i = 0; i < U.length; i++) for (let j = i + 1; j < U.length; j++) { const s = pc(U[i] & U[j]); tipos[s] = (tipos[s] || 0) + 1; }
  console.log('  pares por vértices em comum:', JSON.stringify(tipos));
  const trios = {}; for (let i = 0; i < U.length; i++) for (let j = i + 1; j < U.length; j++) for (let k = j + 1; k < U.length; k++) { const s = pc(U[i] & U[j] & U[k]); trios[s] = (trios[s] || 0) + 1; }
  console.log('  trios por vértices em comum:', JSON.stringify(trios));
}
mostrar('K5 (ω=5)', 5, () => true);
mostrar('FLOR (ω=4)', 8, (a, b) => a <= 2 || b <= 2);
