// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.ajuste-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Pergunta do Guilherme: o erro do nível das arestas é só ajuste?
// Teste: dois grafos de 16 vértices onde TODA aresta tem exatamente 2 vizinhos comuns
// (mesma assinatura E), mas omega diferente.
//   torre 4x4: (i,j)~(k,l) se mesma linha ou mesma coluna
//   Shrikhande: Z4xZ4, (i,j)~(k,l) se a diferença está em {±(1,0), ±(0,1), ±(1,1)}
// Também testa o "ajuste": exigir que os vizinhos comuns de cada aresta tenham uma aresta entre si.
const V = [...Array(16).keys()], co = v => [v >> 2, v & 3];
const torre = (a, b) => { const [i, j] = co(a), [k, l] = co(b); return a !== b && (i === k || j === l); };
const D = [[1, 0], [3, 0], [0, 1], [0, 3], [1, 1], [3, 3]];
const shri = (a, b) => { const [i, j] = co(a), [k, l] = co(b); return D.some(([x, y]) => (i - k + 4) % 4 === x && (j - l + 4) % 4 === y); };
function info(nome, adj) {
  const ar = []; for (const u of V) for (const v of V) if (u < v && adj(u, v)) ar.push([u, v]);
  const comuns = ([u, v]) => V.filter(w => adj(u, w) && adj(v, w));
  const assin = [...new Set(ar.map(e => comuns(e).length))].join(",");
  const ajuste = ar.every(e => { const c = comuns(e); return c.some(x => c.some(y => x < y && adj(x, y))); });
  let w = 0; (function rec(c, s) { w = Math.max(w, s); c.forEach((v, i) => rec(c.slice(i + 1).filter(x => adj(v, x)), s + 1)); })(V, 0);
  console.log(`${nome}: arestas=${ar.length} vizinhos_comuns_por_aresta={${assin}} ajuste(vizinhos comuns ligados em toda aresta)=${ajuste} omega=${w}`);
}
info("torre 4x4", torre); info("Shrikhande", shri);
