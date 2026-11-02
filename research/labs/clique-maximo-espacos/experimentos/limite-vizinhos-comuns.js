// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.limite-vizinhos-comuns
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Complemento de arestas-ordenadas.js: mede o limite 2 + |N(u) ∩ N(v)| de cada aresta contra o clique máximo ω,
// nos mesmos grafos (mesmas sementes). Mostra por que a parada "2 + conectividade ≤ recorde" nunca dispara.
// Uso: node limite-vizinhos-comuns.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); } return { n, nw, adj }; }
for (const [n, p, w] of [[100, 0.5, 10], [100, 0.9, 30], [200, 0.7, 19], [300, 0.7, 20]]) {
  const g = aleatorio(n, p, 12345 + n), cs = [];
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if ((g.adj[u][v >>> 5] >>> (v & 31)) & 1) { let c = 0; for (let j = 0; j < g.nw; j++) c += pop(g.adj[u][j] & g.adj[v][j]); cs.push(c); }
  cs.sort((a, b) => a - b);
  console.log(`G(${n}, ${p}): ω = ${w}; limite 2+comuns: menor ${2 + cs[0]}, mediana ${2 + cs[cs.length >> 1]}, maior ${2 + cs[cs.length - 1]}; arestas com limite <= ω: ${cs.filter(c => 2 + c <= w).length} de ${cs.length}`);
}
