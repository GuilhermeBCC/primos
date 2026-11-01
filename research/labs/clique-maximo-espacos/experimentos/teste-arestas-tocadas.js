// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-arestas-tocadas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Contagem pedida pelo Guilherme em 2026-11-01: no K_n, quantas arestas um clique de k vértices "toca" (as de dentro
// e as que ligam ele ao resto), comparado com o total C(n,2); o que não é tocado é o clique dos n − k vértices de fora.
// Exemplos dele: K6 → clique de 5 toca 15; de 4 toca 14 e sobra K2; de 3 toca 12 e sobra K3. K7 → 6 toca 21; 5 toca
// 20 e sobra K2; 4 toca 18 e sobra K3.
// Para cada n de 3 a 12 e cada um dos 2^n conjuntos de vértices, conta aresta por aresta e confere:
// (1) a função arestasTocadas da página cliques-duas-cores.html dá a mesma contagem;
// (2) toca = C(k,2) + k(n−k) e sobra = C(n−k,2), e as duas somam C(n,2);
// (3) os exemplos do Guilherme.
// Depois imprime a tabela de n = 4 a 12 no formato dele.
// Uso: node teste-arestas-tocadas.js cliques-duas-cores.html
const fs = require("fs");
const js = fs.readFileSync(process.argv[2], "utf8").split("<script>")[1].split("</script>")[0];
const i0 = js.indexOf("  function arestasTocadas(T) {"), fonte = js.slice(i0, js.indexOf("\n  }\n", i0) + 4);
const C = (n, k) => { if (k < 0 || k > n) return 0; let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return Math.round(x); };
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
let falhou = false, conjuntos = 0;
for (let n = 3; n <= 12; n++) {
  const pagina = new Function("n", `${fonte}; return arestasTocadas;`)(n);
  for (let T = 0; T < 1 << n; T++) {
    conjuntos++;
    let toca = 0, sobra = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (T >> i & 1 || T >> j & 1) toca++; else sobra++;
    const k = pop(T), p = pagina(T);
    if (p.toca !== toca || p.sobra !== sobra || p.dentro !== C(k, 2) || p.fora !== k * (n - k)) falhou = true;
    if (toca !== C(k, 2) + k * (n - k) || sobra !== C(n - k, 2) || toca + sobra !== C(n, 2)) falhou = true;
  }
}
const toca = (n, k) => C(k, 2) + k * (n - k);
const exemplos = [[6, 5, 15], [6, 4, 14], [6, 3, 12], [7, 6, 21], [7, 5, 20], [7, 4, 18]];
for (const [n, k, t] of exemplos) if (toca(n, k) !== t) falhou = true;
console.log(`${conjuntos} conjuntos de vértices (n = 3 a 12): página e contagem aresta por aresta ${falhou ? "DIFEREM" : "iguais"}; exemplos do Guilherme ${exemplos.every(([n, k, t]) => toca(n, k) === t) ? "batem" : "NÃO batem"}`);
for (let n = 4; n <= 12; n++) {
  console.log(`\nGrafo ${n}v (${C(n, 2)} arestas)`);
  for (let k = n - 1; k >= 2; k--) console.log(`  1 clique de ${k}v toca ${toca(n, k)} arestas (${C(k, 2)} dentro + ${k * (n - k)} para fora)` + (n - k >= 2 ? ` e sobra um clique de ${n - k}v (${C(n - k, 2)} aresta${C(n - k, 2) > 1 ? "s" : ""})` : ""));
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
