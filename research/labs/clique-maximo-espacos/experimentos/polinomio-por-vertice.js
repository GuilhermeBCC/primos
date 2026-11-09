// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.polinomio-por-vertice
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pergunta do Guilherme (2026-11-09): dá para representar qualquer grafo como um polinômio?
// Polinômio por vértice: P_G = soma, sobre as cliques S (inclui a vazia), de prod_{i em S} x_i. É a fita da
// fita-pascal-remocao.js escrita como polinômio (bit 1 na posição S = termo x^S).
// Confere, em TODOS os grafos rotulados com n = 1..N vértices:
//   (a) os termos de grau 2 de P_G são exatamente as arestas (P_G devolve o grafo);
//   (b) fatoração: H = grafo das arestas AUSENTES; P_G = produto, sobre os pedaços conexos C de H, de P_{G[C]}
//       (variáveis disjuntas, então o produto é "uma clique de cada pedaço, unidas");
//   (c) um vértice que não perdeu aresta é pedaço sozinho, fator (1+x_i); uma ausente isolada uv dá (1+x_u+x_v);
//       duas ausentes va, vb (pedaço {v,a,b}) dão (1+x_v+x_a+x_b+x_a x_b).
// E mostra o par caminho P4 x estrela K_{1,3}: mesmo polinômio de uma variável, polinômios por vértice diferentes.
// Uso: node polinomio-por-vertice.js N   (padrão N=7)
'use strict';
const N = +(process.argv[2] || 7);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function tapeOf(n, adj) { // adj[i] = máscara dos vizinhos; fita[S]=1 se S é clique
  const t = new Uint8Array(1 << n); t[0] = 1;
  for (let S = 1; S < 1 << n; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); t[S] = t[R] && (adj[i] & R) === R ? 1 : 0; }
  return t;
}
function pedacos(n, adj) { // componentes conexas do grafo das ausentes
  const todos = (1 << n) - 1, aus = i => todos & ~adj[i] & ~(1 << i);
  const vis = new Set(), comps = [];
  for (let s = 0; s < n; s++) if (!vis.has(s)) { let C = 0; const pilha = [s]; vis.add(s);
    while (pilha.length) { const v = pilha.pop(); C |= 1 << v; for (let w = 0; w < n; w++) if (aus(v) >> w & 1 && !vis.has(w)) { vis.add(w); pilha.push(w); } }
    comps.push(C); }
  return comps;
}
let grafos = 0, fA = 0, fB = 0, fC = 0, tC = 0;
for (let n = 1; n <= N; n++) {
  const pares = []; for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) pares.push([u, v]);
  for (let g = 0; g < 1 << pares.length; g++) {
    grafos++;
    const adj = new Array(n).fill(0);
    pares.forEach(([u, v], b) => { if (g >> b & 1) { adj[u] |= 1 << v; adj[v] |= 1 << u; } });
    const t = tapeOf(n, adj);
    // (a) termos de grau 2 = arestas
    for (let b = 0; b < pares.length; b++) { const [u, v] = pares[b]; if (t[(1 << u) | (1 << v)] !== (g >> b & 1)) { fA++; break; } }
    // (b) produto dos fatores dos pedaços
    let prod = [0];
    for (const C of pedacos(n, adj)) {
      const fator = []; for (let S = C; ; S = (S - 1) & C) { if (t[S]) fator.push(S); if (S === 0) break; }
      const novo = []; for (const a of prod) for (const b of fator) novo.push(a | b); prod = novo;
      // (c) formas fechadas dos pedaços pequenos
      const k = pc(C);
      if (k <= 3) { tC++; const vs = [...Array(n).keys()].filter(i => C >> i & 1);
        let esperado;
        if (k === 1) esperado = [0, C];
        else if (k === 2) esperado = [0, 1 << vs[0], 1 << vs[1]];
        else { // pedaço de 3 vértices: caminho de ausentes (2 ausentes) ou triângulo de ausentes (3)
          const ausentes = [[0, 1], [0, 2], [1, 2]].filter(([p, q]) => !(adj[vs[p]] >> vs[q] & 1));
          if (ausentes.length === 3) esperado = [0, ...vs.map(v => 1 << v)];
          else { const presente = [[0, 1], [0, 2], [1, 2]].find(([p, q]) => adj[vs[p]] >> vs[q] & 1);
            esperado = [0, ...vs.map(v => 1 << v), (1 << vs[presente[0]]) | (1 << vs[presente[1]])]; } }
        const a = [...fator].sort((x, y) => x - y).join(), e = esperado.sort((x, y) => x - y).join(); if (a !== e) fC++; }
    }
    const lidos = []; for (let S = 0; S < 1 << n; S++) if (t[S]) lidos.push(S);
    const p2 = new Set(prod); if (p2.size !== prod.length || p2.size !== lidos.length || lidos.some(S => !p2.has(S))) fB++;
  }
}
console.log(`grafos rotulados n=1..${N}: ${grafos}`);
console.log(`(a) grau 2 = arestas: falhas=${fA}`);
console.log(`(b) P_G = produto dos pedaços das ausentes: falhas=${fB}`);
console.log(`(c) formas fechadas dos pedaços com <=3 vértices: pedaços testados=${tC} falhas=${fC}`);
// exemplo P4 x estrela
const mostra = (nome, n, arestas) => { const adj = new Array(n).fill(0); for (const [u, v] of arestas) { adj[u] |= 1 << v; adj[v] |= 1 << u; }
  const t = tapeOf(n, adj), uni = Array(n + 1).fill(0), termos = [];
  for (let S = 0; S < 1 << n; S++) if (t[S]) { uni[pc(S)]++; termos.push(S ? [...Array(n).keys()].filter(i => S >> i & 1).map(i => 'x' + i).join('') : '1'); }
  console.log(`${nome.padEnd(8)} uma variável: ${uni.join(',')}   por vértice: ${termos.join(' + ')}`); };
mostra('P4', 4, [[0, 1], [1, 2], [2, 3]]);
mostra('estrela', 4, [[0, 1], [0, 2], [0, 3]]);
