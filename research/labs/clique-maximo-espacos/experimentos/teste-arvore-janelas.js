// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-arvore-janelas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Confere a árvore de janelas da página (desenho do Guilherme): no grafo completo K_n,
// (1) cada janela é a soma das filhas (Pascal), (2) nenhum índice se repete na árvore,
// (3) arestas da última linha + ligações de união cobrem todas as C(n,2) arestas, cada uma uma vez,
// (4) o índice de cada janela bate com uma contagem lexicográfica feita aqui, sem o combToIndex da página.
// Uso: node teste-arvore-janelas.js cliques-duas-cores.html
const fs = require("fs");
const js = fs.readFileSync(process.argv[2], "utf8").split("<script>")[1].split("</script>")[0];
const topo = js.slice(0, js.indexOf("(() => {")), fonte = js.slice(js.indexOf("  // Árvore das janelas"), js.indexOf("\n  function render() {"));
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const comb = (n, k) => { const o = []; (function rec(s, c) { if (c.length === k) { o.push(c.join(",")); return; } for (let v = s; v <= n; v++) rec(v + 1, [...c, v]); })(1, []); return o; };
let falhou = false;
for (const n of [3, 4, 5, 6, 8, 10]) {
  const adj = [[...Array(n).keys()].map(v => ((1 << n) - 1) & ~(1 << v)), Array(n).fill(0)], col = [...Array(n)].map(() => Array(n).fill(0));
  const svg = { setAttribute() {}, innerHTML: "" }, tit = { textContent: "" };
  const r = new Function("n", "pop", "sub", "$", "hl", "A", "col", "isSel", `${topo}; let nosT; ${fonte}; drawTree(A); return { nosT, svg: $("tSvg").innerHTML };`)(n, pop, String, id => (id === "tSvg" ? svg : tit), null, { adj }, col, () => false);
  const nos = [...r.nosT.values()];
  const somaErrada = nos.filter(w => w.kids && !w.kids.confere).length;
  const idx = nos.map(w => w.idx), repetidos = idx.length - new Set(idx).size;
  // índice esperado: cliques de 2 vértices primeiro, em ordem lexicográfica, depois os de 3, e assim por diante
  const ordem = []; for (let k = 2; k <= n; k++) ordem.push(...comb(n, k));
  const idxErrado = nos.filter(w => ordem.indexOf([...Array(w.m).keys()].map(i => i + w.s + 1).join(",")) !== w.idx).length;
  const ligas = [...r.svg.matchAll(/<title>aresta \{(\d+),(\d+)\} · número (\d+)/g)].map(m => +m[3]);
  const arestas = [...nos.filter(w => w.m === 2).map(w => w.idx), ...ligas], cobertas = new Set(arestas).size;
  const ok = somaErrada === 0 && repetidos === 0 && idxErrado === 0 && cobertas === n * (n - 1) / 2 && arestas.length === cobertas;
  if (!ok) falhou = true;
  console.log(`n=${n} | janelas=${nos.length} soma_errada=${somaErrada} indices_repetidos=${repetidos} indice_errado=${idxErrado} | arestas: linha_K2+ligacoes=${arestas.length} distintas=${cobertas} de ${n * (n - 1) / 2} | ${ok ? "PASSOU" : "FALHOU"}`);
}
process.exit(falhou ? 1 : 0);
