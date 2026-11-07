// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.varredura-arestas-duas-cores
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-07
// atualizado_em: 2026-11-07
// Pedido do Guilherme (2026-11-07): percorrer a lista de arestas de um grafo de duas cores aleatorio e, a cada
// aresta, usando so o indice dela, atualizar a lista de cliques (que comeca como uma linha do triangulo de Pascal).
// Duas listas: V[k] = k-conjuntos ainda sem aresta azul vista; A[k] = k-conjuntos ainda sem aresta vermelha vista.
// Comecam iguais a C(n,k) (nada visto, todo conjunto ainda pode ser clique das duas cores). A aresta de indice i:
//   (1) vira o par {u,v} so pelo indice (taco de hoquei, sem tabela de pares);
//   (2) se for azul, tira de V os k-conjuntos vivos que contem u e v; se for vermelha, tira de A.
//   Quantos sair = (k-2)-conjuntos vivos dentro dos vizinhos comuns de u e v (regra ja conferida em
//   remocao-de-aresta-2026-11-05). No fim, V = cliques do grafo vermelho e A = cliques do grafo azul.
// Confere contra forca bruta. Uso: node varredura-arestas-duas-cores.js [n=7] [semente=1] [rodadas=200]
'use strict';
const n = +(process.argv[2] || 7), semente0 = +(process.argv[3] || 1), rodadas = +(process.argv[4] || 200);
const C = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return Math.round(r); };
const pascal = () => Array.from({ length: n + 1 }, (_, k) => C(n, k));
const M = C(n, 2);

// (1) indice -> {u,v}, ordem lexicografica: arestas que comecam em u sao n-1-u seguidas.
// Inicio do bloco de u = C(n,2) - C(n-u,2) (taco de hoquei). Acha u pelo maior inicio <= i.
function par(i) {
  let u = 0; while (M - C(n - u - 1, 2) <= i) u++;
  const v = u + 1 + (i - (M - C(n - u, 2)));
  return [u, v];
}

// conta cliques por tamanho dentro de 'cand' no grafo 'viz' (mascaras), somando em out[k+base]
function contar(cand, viz, base, out) {
  out[base] += 1;
  while (cand) { const b = cand & -cand, x = 31 - Math.clz32(b); cand &= cand - 1; contar(cand & viz[x], viz, base + 1, out); }
}

function rodar(semente, mostrar) {
  let s = semente >>> 0; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
  const cor = Array.from({ length: M }, () => (rnd() < 0.5 ? 'V' : 'A'));
  const V = pascal(), A = pascal();
  const full = (1 << n) - 1;
  const semAzul = Array(n).fill(0).map((_, x) => full & ~(1 << x)); // viz no grafo "ainda pode ser vermelho"
  const semVerm = semAzul.slice();
  if (mostrar) console.log(`  inicio            V=[${V}]  A=[${A}]`);
  for (let i = 0; i < M; i++) {
    const [u, v] = par(i);
    const [lista, viz] = cor[i] === 'A' ? [V, semAzul] : [A, semVerm];
    const perde = new Array(n + 1).fill(0);
    contar(viz[u] & viz[v], viz, 0, perde); // perde[j] = j-conjuntos vivos no meio de u e v
    for (let k = 2; k <= n; k++) lista[k] -= perde[k - 2];
    viz[u] &= ~(1 << v); viz[v] &= ~(1 << u);
    if (mostrar) console.log(`  i=${String(i).padStart(2)} {${u},${v}} ${cor[i]}  V=[${V}]  A=[${A}]`);
  }
  // forca bruta
  const adj = c => { const g = Array(n).fill(0); for (let i = 0; i < M; i++) if (cor[i] === c) { const [u, v] = par(i); g[u] |= 1 << v; g[v] |= 1 << u; } return g; };
  const bruta = c => { const g = adj(c), out = new Array(n + 1).fill(0);
    for (let m = 0; m < 1 << n; m++) { let ok = true, k = 0; for (let x = 0; x < n && ok; x++) if (m >> x & 1) { k++; if ((g[x] & m) !== (m & ~(1 << x))) ok = false; } if (ok) out[k]++; } return out; };
  const bV = bruta('V'), bA = bruta('A');
  return V.every((x, k) => x === bV[k]) && A.every((x, k) => x === bA[k]);
}

// confere o par() contra a lista de pares direta
let ip = 0, falhaPar = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) { const [a, b] = par(ip++); if (a !== u || b !== v) falhaPar++; }
console.log(`n=${n} arestas=${M} | par(i) contra lista direta: falhas=${falhaPar}`);
console.log(`EXEMPLO semente=${semente0} (V = sem azul ainda, A = sem vermelha ainda):`);
rodar(semente0, true);
let ok = 0; for (let r = 0; r < rodadas; r++) if (rodar(semente0 + r, false)) ok++;
console.log(`CONFERENCIA contra forca bruta: ${ok}/${rodadas}`);
