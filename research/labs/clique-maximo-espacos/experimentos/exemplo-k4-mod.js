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
// Imprime o exemplo (grafo completo sem a última aresta) e confere TODOS os 2^C(n,2) grafos de n vértices, em
// todas as camadas K3 … Kn, contra a conferência aresta por aresta.
// atualizado_em 2026-11-01: aceita n (o Guilherme perguntou se vale para 5 vértices); com n = 4 a saída é a mesma
// de antes.
// Uso: node exemplo-k4-mod.js [n]   (padrão 4; n = 5 confere 1024 grafos, n = 6 confere 32768)
const n = +(process.argv[2] || 4);
const primos = []; for (let x = 2; primos.length < n * (n - 1) / 2; x++) if (primos.every(p => x % p)) primos.push(x);
const arestas = []; for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) arestas.push([i, j]); // ordem do combToIndex
const conj = []; for (let T = 1; T < 1 << n; T++) { const S = []; for (let v = 0; v < n; v++) if (T >> v & 1) S.push(v + 1); if (S.length >= 3) conj.push(S); }
conj.sort((a, b) => a.length - b.length || a.join() .localeCompare(b.join(), undefined, { numeric: true }));
const doConj = S => arestas.map((e, i) => (S.includes(e[0]) && S.includes(e[1]) ? i : -1)).filter(i => i >= 0);
const P = S => doConj(S).reduce((a, i) => a * BigInt(primos[i]), 1n);
console.log(`grafo de ${n} vértices: ${arestas.length} arestas, ${conj.length} conjuntos de 3 ou mais vértices`);
console.log("número de cada aresta: " + arestas.map((e, i) => `{${e}}=${primos[i]}`).join("  "));
const E = arestas.length, exemplo = (1 << (E - 1)) - 1; // todas menos a última aresta
const N = arestas.reduce((a, e, i) => (exemplo >> i & 1 ? a * BigInt(primos[i]) : a), 1n);
console.log(`\nexemplo: grafo sem a aresta {${arestas[E - 1]}}; N = ${N}`);
for (const S of conj) console.log(`  {${S}}: valor do clique cheio ${P(S)}; ${N} mod ${P(S)} = ${N % P(S)} → ${N % P(S) === 0n ? "existe" : "não existe"}`);
let erros = 0;
for (let g = 0; g < 2 ** E; g++) {
  const Ng = arestas.reduce((a, e, i) => (Math.floor(g / 2 ** i) % 2 ? a * BigInt(primos[i]) : a), 1n);
  for (const S of conj) if ((Ng % P(S) === 0n) !== doConj(S).every(i => Math.floor(g / 2 ** i) % 2)) erros++;
}
console.log(`\n${2 ** E} grafos × ${conj.length} conjuntos: ${erros} erros`);
console.log(erros ? "FALHOU" : "PASSOU");
process.exit(erros ? 1 : 0);
