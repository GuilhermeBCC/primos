// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.repeticoes-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02), olhando a camada K3 do grafo de 5 vértices na página cliques-duas-cores.html: cada
// aresta aparece repetida 3 vezes; tabela das repetições para 6 vértices.
// No grafo completo K_n, conta em cada camada K_k quantas vezes cada aresta (índice lexicográfico, como combToIndex da
// página: {1,2} = 0, {1,3} = 1, …) aparece dentro de um clique, e confere com a fórmula C(n−2, k−2) (fixar as duas pontas
// e escolher os outros k−2 vértices entre os n−2 que sobram).
// Uso: node repeticoes-arestas.js [n, padrão 6] [camada detalhada, padrão 3]
const n = +(process.argv[2] || 6), kDet = +(process.argv[3] || 3);
const C = (a, b) => (b < 0 || b > a ? 0 : [...Array(b).keys()].reduce((r, i) => (r * (a - i)) / (i + 1), 1));
const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
const nome = v => "{" + v.map(x => x + 1).join(",") + "}";
const subconj = k => { const out = [], rec = (ini, acc) => { if (acc.length === k) return out.push(acc.slice()); for (let v = ini; v < n; v++) { acc.push(v); rec(v + 1, acc); acc.pop(); } }; rec(0, []); return out; };
let falhou = false;
console.log(`grafo completo de ${n} vértices, ${pares.length} arestas (índices 0..${pares.length - 1})\n`);
console.log("camada | cliques | arestas por clique | aparições de aresta | vezes que cada aresta aparece | fórmula C(n−2,k−2) | confere");
const porCamada = {};
for (let k = 2; k <= n; k++) {
  const cl = subconj(k), cont = Array(pares.length).fill(0), onde = pares.map(() => []);
  cl.forEach((v, ci) => { for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) { const e = pares.findIndex(([i, j]) => i === v[a] && j === v[b]); cont[e]++; onde[e].push(ci); } });
  const iguais = cont.every(c => c === cont[0]), ok = iguais && cont[0] === C(n - 2, k - 2);
  if (!ok) falhou = true;
  porCamada[k] = { cl, onde };
  console.log(`K${k}`.padEnd(6) + ` | ${String(cl.length).padStart(7)} | ${String(C(k, 2)).padStart(18)} | ${String(cont.reduce((s, c) => s + c, 0)).padStart(19)} | ${(iguais ? String(cont[0]) : "diferente").padStart(29)} | ${String(C(n - 2, k - 2)).padStart(18)} | ${ok ? "sim" : "NÃO"}`);
}
if (porCamada[kDet]) {
  const { cl, onde } = porCamada[kDet];
  console.log(`\ncamada K${kDet} em detalhe: em quais cliques cada aresta aparece`);
  console.log("índice | aresta | cliques que a contêm");
  pares.forEach(([i, j], e) => console.log(`${String(e).padStart(6)} | ${nome([i, j]).padEnd(6)} | ${onde[e].map(ci => nome(cl[ci])).join(" ")}`));
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
