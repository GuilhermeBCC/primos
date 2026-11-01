// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.exemplo-vertice-camadas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Mostra, passo a passo, como a conta por camada é feita com primo por VÉRTICE (pedido do Guilherme, 2026-11-01:
// "como o cálculo por camada está sendo feito?"). Grafo de 5 vértices, primos 2, 3, 5, 7, 11 nos vértices 1 … 5.
//   rótulo:      L_x = p_x · Π p_y dos vizinhos y de x
//   candidatos:  para um clique S, C_S = mdc(L_x : x em S) / Π p_x (x em S) = produto dos vértices ligados a todos de S
//   camada k+1:  cada primo p_w que divide C_S dá o clique S ∪ {w}; e C_{S∪{w}} = mdc(C_S, L_w) / p_w (um mdc por passo)
//   existe clique de k+1 vértices ⟺ algum clique S de k vértices tem C_S > 1.
// Confere cada camada contra a força bruta.
// Uso: node exemplo-vertice-camadas.js [arestas que faltam, ex.: 45,15]   (padrão: falta só {4,5})
const faltam = (process.argv[2] || "45").split(",").map(s => [+s[0] - 1, +s[1] - 1]);
const n = 5, p = [2, 3, 5, 7, 11];
const mdc = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const liga = (i, j) => !faltam.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
const L = p.map((px, x) => p.reduce((l, py, y) => (y !== x && liga(x, y) ? l * py : l), px));
const nome = S => "{" + S.map(x => x + 1).join(",") + "}";
const fatores = c => p.map((q, w) => (c % q === 0 ? w + 1 : null)).filter(x => x).join(",");
console.log(`grafo de 5 vértices sem ${faltam.map(([a, b]) => `{${a + 1},${b + 1}}`).join(" e ")}`);
console.log("primo de cada vértice: " + p.map((q, x) => `${x + 1}→${q}`).join("  "));
console.log("rótulo (o primo dele vezes os primos dos vizinhos):");
p.forEach((q, x) => console.log(`  L${x + 1} = ${[q, ...p.filter((r, y) => y !== x && liga(x, y))].join("·")} = ${L[x]}`));
let camada = p.map((q, x) => ({ S: [x], C: L[x] / q })), falhou = false;
const bruto = k => { let c = 0; for (let T = 0; T < 32; T++) { const S = [...Array(n).keys()].filter(x => T >> x & 1); if (S.length === k && S.every((a, i) => S.slice(i + 1).every(b => liga(a, b)))) c++; } return c; };
for (let k = 2; k <= n; k++) {
  console.log(`\ncamada K${k}: parte dos cliques de ${k - 1} vértices; cada primo que sobra no candidato vira um clique de ${k}`);
  const prox = [];
  for (const { S, C } of camada) {
    const ws = p.map((q, w) => w).filter(w => C % p[w] === 0 && w > S[S.length - 1]); // w maior que o último, para não repetir
    for (const w of ws) {
      const T = [...S, w], Cn = mdc(C, L[w]) / p[w];
      console.log(`  ${nome(T)}: mdc(${C}, L${w + 1}=${L[w]}) / ${p[w]} = ${Cn}${Cn > 1 ? `  → candidatos a crescer: vértice(s) ${fatores(Cn)}` : "  → não cresce"}`);
      prox.push({ S: T, C: Cn });
    }
  }
  if (!prox.length) console.log("  nenhum");
  const b = bruto(k);
  if (prox.length !== b) falhou = true;
  console.log(`  K${k}: ${prox.length} clique(s) achados por mdc; força bruta: ${b} → ${prox.length ? "EXISTE" : "NÃO EXISTE"}`);
  camada = prox;
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
