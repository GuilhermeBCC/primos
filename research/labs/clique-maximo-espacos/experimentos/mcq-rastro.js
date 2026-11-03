// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.mcq-rastro
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): apresentação de como a MCQ trabalha. Este script imprime o rastro, nó a nó, da MCQ
// de pior-caso-passos.js (cores gulosas, ramifica do último vértice pintado para o primeiro, poda quando
// tamanho + cor ≤ recorde) num grafo pequeno, com o contador de passos da §31.
// Uso: node mcq-rastro.js [arestas que faltam, ex. 01,23] [n]   (padrão: 01 em 5 vértices)
const n = Number(process.argv[3] || 5), faltam = (process.argv[2] || "01").split(",").map(p => [Number(p[0]), Number(p[1])]);
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
let custo = 0;
const E = (X, Y) => { custo += pop(X); return X & Y; };
const M = (X, Y) => { custo += pop(X); return X & ~Y; };
const menor = X => { custo += 1; return 31 - Math.clz32(X & -X); };
const adj = Array(n).fill(0);
for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!faltam.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
const conj = X => "{" + [...Array(n).keys()].filter(v => X >> v & 1).join(",") + "}";
function gulosa(P) {
  const ordem = [], cor = []; let U = P, c = 0;
  while (U) { c++; let Q = U; while (Q) { const v = menor(Q); Q = M(Q, adj[v] | 1 << v); U &= ~(1 << v); custo++; ordem.push(v); cor.push(c); } }
  return [ordem, cor];
}
let best = 0, bestS = 0, nos = 0;
const expande = (tam, S, P, pre) => {
  nos++;
  if (!P) { console.log(`${pre}nó ${nos}: clique ${conj(S)}, sem candidatos → tamanho ${tam}${tam > best ? " → NOVO RECORDE" : ""}`); if (tam > best) { best = tam; bestS = S; } return; }
  const [ordem, cor] = gulosa(P);
  const classes = []; ordem.forEach((v, i) => { (classes[cor[i] - 1] ||= []).push(v); });
  console.log(`${pre}nó ${nos}: clique ${conj(S)}, candidatos ${conj(P)}, cores ${classes.map((k, i) => `${i + 1}:{${k}}`).join(" ")} → teto ${tam}+${classes.length} = ${tam + classes.length}, recorde ${best}`);
  for (let i = ordem.length - 1; i >= 0; i--) {
    const v = ordem[i];
    if (tam + cor[i] <= best) { console.log(`${pre}  vértice ${v} (cor ${cor[i]}): ${tam}+${cor[i]} = ${tam + cor[i]} ≤ recorde ${best} → PODA, para este nó`); return; }
    console.log(`${pre}  escolhe ${v} (cor ${cor[i]}): ${tam}+${cor[i]} = ${tam + cor[i]} > recorde ${best} → desce com ${conj(P)} ∩ N(${v})`);
    expande(tam + 1, S | 1 << v, E(P, adj[v]), pre + "    ");
    P &= ~(1 << v); custo++;
  }
};
console.log(`grafo: ${n} vértices, faltam ${faltam.map(p => `{${p}}`).join(" ")}; vizinhos: ${[...Array(n).keys()].map(v => `N(${v})=${conj(adj[v])}`).join(" ")}`);
expande(0, 0, (1 << n) - 1, "");
console.log(`\nresultado: ω = ${best}, clique ${conj(bestS)}; ${nos} nós; ${custo} passos`);
