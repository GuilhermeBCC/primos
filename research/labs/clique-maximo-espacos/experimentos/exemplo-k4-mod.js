// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.exemplo-k4-mod
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Ideia do Guilherme (2026-11-01), no grafo de 4 vértices: multiplicar os números das arestas que existem; cada
// clique da camada tem o seu número (o produto das arestas do clique cheio); uma operação entre os dois diz se o
// clique existe. Aqui: aresta = primo, na ordem do combToIndex ({1,2}=0 → 2, {1,3}=1 → 3, …); N = produto das
// arestas presentes; P_S = produto das arestas de S; S existe ⟺ N mod P_S = 0.
// Imprime o exemplo do K4 sem a aresta {3,4} e confere os 2^6 = 64 grafos de 4 vértices, camadas K3 e K4,
// contra a conferência aresta por aresta.
// Uso: node exemplo-k4-mod.js
const primos = [2, 3, 5, 7, 11, 13];
const arestas = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]; // ordem do combToIndex
const conj = [[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4], [1, 2, 3, 4]];
const doConj = S => arestas.map((e, i) => (S.includes(e[0]) && S.includes(e[1]) ? i : -1)).filter(i => i >= 0);
const P = S => doConj(S).reduce((a, i) => a * primos[i], 1);
console.log("número de cada aresta: " + arestas.map((e, i) => `{${e}}=${primos[i]}`).join("  "));
console.log("número de cada clique cheio: " + conj.map(S => `{${S}}=${doConj(S).map(i => primos[i]).join("·")}=${P(S)}`).join("  "));
const exemplo = 0b011111; // todas menos {3,4}
const N = arestas.reduce((a, e, i) => (exemplo >> i & 1 ? a * primos[i] : a), 1);
console.log(`\nexemplo: grafo sem a aresta {3,4}; N = ${arestas.map((e, i) => exemplo >> i & 1 ? primos[i] : null).filter(x => x).join("·")} = ${N}`);
for (const S of conj) console.log(`  {${S}}: ${N} mod ${P(S)} = ${N % P(S)} → ${N % P(S) === 0 ? "existe" : "não existe"}`);
let erros = 0;
for (let g = 0; g < 64; g++) {
  const Ng = arestas.reduce((a, e, i) => (g >> i & 1 ? a * primos[i] : a), 1);
  for (const S of conj) if ((Ng % P(S) === 0) !== doConj(S).every(i => g >> i & 1)) erros++;
}
console.log(`\n64 grafos × ${conj.length} conjuntos: ${erros} erros`);
console.log(erros ? "FALHOU" : "PASSOU");
process.exit(erros ? 1 : 0);
