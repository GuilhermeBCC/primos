// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-topo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29

// Nivel do TOPO exato da linha da aresta: o maior j com L[j] > 0, e o proprio L[j] nesse j.
// Pedido do Guilherme (2026-11-29): "deixe o nivel do topo exato tambem".
//
// H = grafo das nao-arestas distantes da aresta (vertices = os m vizinhos comuns).
// Um j-subconjunto sem aresta de H dentro e um conjunto independente de H. Entao:
//   topo  = alfa(H)                         (maior conjunto independente de H)
//   L[topo] = quantos conjuntos independentes de H tem tamanho alfa(H)
// Vertices sem nao-aresta (isolados em H) entram sempre. O resto se resolve ramificando num vertice v
// de maior grau em H: ou v fica de fora (tira v), ou v entra (tira v e os vizinhos dele em H).
// Os dois ramos nao se cruzam, entao, no mesmo tamanho, as contagens somam.
// O custo cresce com as NAO-arestas (cada ramo tira pelo menos uma), nao com m.
//
// Uso: node pascal-porcentagem-topo.js     (confere topo e contagem contra a contagem direta)
// Exporta topo(m, lista) para pascal-porcentagem-formas.js.

function topo(m, lista) {
  const adj = new Map(), add = (a, b) => { if (!adj.has(a)) adj.set(a, new Set()); adj.get(a).add(b); };
  for (const [a, b] of lista) { add(a, b); add(b, a); }
  const isolados = m - adj.size;
  let nos = 0, passos = 0;
  const mis = vivos => { // vivos: Set de vertices de H ainda no jogo; devolve [tamanho, quantos]
    nos++; passos += vivos.size;
    let v = -1, gv = -1;
    for (const x of vivos) { let g = 0; for (const y of adj.get(x)) if (vivos.has(y)) g++; if (g > gv) { gv = g; v = x; } }
    if (v === -1) return [0, 1];
    if (gv === 0) return [vivos.size, 1];
    const semV = new Set(vivos); semV.delete(v);
    const comV = new Set(semV); for (const y of adj.get(v)) comV.delete(y);
    const [a, ca] = mis(semV), [b0, cb] = mis(comV), b = b0 + 1;
    if (a > b) return [a, ca];
    if (b > a) return [b, cb];
    return [a, ca + cb];
  };
  const [k, quantos] = mis(new Set(adj.keys()));
  return { topo: isolados + k, quantos, nos, passos };
}
module.exports = { topo };

if (require.main === module) {
  function rng(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const rand = rng(23);
  // contagem direta: cliques dentro de N (como conjuntos de indices), por tamanho
  const direto = (m, B) => { // B[i][k] = true se ha nao-aresta entre i e k
    const c = Array(m + 1).fill(0); c[0] = 1;
    const rec = (cand, t) => { for (let i = 0; i < cand.length; i++) { c[t + 1]++; const v = cand[i], novo = []; for (let q = i + 1; q < cand.length; q++) if (!B[v][cand[q]]) novo.push(cand[q]); rec(novo, t + 1); } };
    rec([...Array(m).keys()], 0);
    let j = m; while (j > 0 && c[j] === 0) j--; return [j, c[j]];
  };
  let certas = 0, total = 0;
  // teste 1: arestas de G(n,p)
  for (let g = 0; g < 300; g++) {
    const n = [14, 18, 22][g % 3], p = [0.5, 0.7, 0.8, 0.9][g % 4];
    const A = Array.from({ length: n }, () => Array(n).fill(false));
    for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
    for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) {
      if (!A[u][w]) continue;
      const N = []; for (let v = 0; v < n; v++) if (v !== u && v !== w && A[u][v] && A[w][v]) N.push(v);
      const m = N.length, lista = [], B = Array.from({ length: m }, () => Array(m).fill(false));
      for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (!A[N[i]][N[k]]) { lista.push([N[i], N[k]]); B[i][k] = B[k][i] = true; }
      const [j, c] = direto(m, B), r = topo(m, lista);
      total++; if (r.topo === j && r.quantos === c) certas++;
    }
  }
  console.log(`topo exato, arestas de G(n,p): certo em ${certas} de ${total} arestas (300 grafos, n em {14,18,22}, p em {0.5,0.7,0.8,0.9})`);
  // teste 2: H sorteado direto
  let c2 = 0, t2 = 0;
  for (let g = 0; g < 3000; g++) {
    const m = 1 + Math.floor(rand() * 18), q = rand(), rot = []; let x = 0;
    for (let i = 0; i < m; i++) { x += 1 + Math.floor(rand() * 3); rot.push(x); }
    const B = Array.from({ length: m }, () => Array(m).fill(false)), lista = [];
    for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (rand() < q) { B[i][k] = B[k][i] = true; lista.push([rot[i], rot[k]]); }
    const [j, c] = direto(m, B), r = topo(m, lista);
    t2++; if (r.topo === j && r.quantos === c) c2++;
  }
  console.log(`topo exato, H sorteado direto: certo em ${c2} de ${t2} casos (m de 1 a 18, densidade de H em [0,1])`);
}
