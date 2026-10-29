// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.conferir-niveis
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Confere dois detalhes de comparar-niveis.js em n=6:
// (1) qual é a assinatura T ambígua; (2) um grafo onde o limite E erra.
const src = require("fs").readFileSync(__dirname + "/comparar-niveis.js", "utf8").split('console.log("PARTE 1')[0];
eval(src + `
const n = 6, pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
const amb = new Map(); let ex = null, errosE = 0;
for (let m = 0; m < 1 << pares.length; m++) {
  const A = Array.from({ length: n }, () => new Uint8Array(n)); pares.forEach(([i, j], k) => { if (m >> k & 1) A[i][j] = A[j][i] = 1; });
  const w = search(A).best, s = assin.T(A);
  if (!amb.has(s)) amb.set(s, new Set()); amb.get(s).add(w);
  if (lim.E(A) !== w) { errosE++; if (!ex) ex = { arestas: pares.filter(([i, j]) => A[i][j]).map(p => p.join("-")).join(" "), omega: w, limE: lim.E(A) }; }
}
for (const [s, o] of amb) if (o.size > 1) console.log("assinatura T ambigua: [" + s + "] omegas=" + [...o]);
console.log("erros do limite E: " + errosE + " exemplo: " + JSON.stringify(ex));
`);
