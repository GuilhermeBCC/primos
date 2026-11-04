// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.motzkin-straus-ordem
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Ideia do Guilherme (2026-11-03): "o lugar de maior densidade esconde o maior clique". Motzkin–Straus é a forma
// exata disso: max xᵀAx no simplex = 1 − 1/ω, e a dinâmica do replicador x ← x∘(Ax)/(xᵀAx), partindo do centro,
// escorrega até um clique. Pergunta: a "areia" final x serve de ORDEM (e de piso inicial) para a MCQ, e baixa o
// PIOR caso em passos elementares?
// Passo elementar igual ao de pior-caso-passos.js (§ desse script): operação sobre conjunto X custa |X|; tirar o menor,
// pôr ou tirar vértice custa 1. O replicador é cobrado assim: cada iteração lê, para cada vértice i, o conjunto N(i)
// inteiro para somar x_j → custo Σ|N(i)| = 2m por iteração, mais n para normalizar.
// Métodos (todos MCQ: cores gulosas, ramifica do último pintado, poda tamanho + cor ≤ recorde):
//   MCQ          rótulos do jeito que vêm (igual a pior-caso-passos.js)
//   grau         reordena por grau decrescente (custo: n conjuntos N(i) contados = 2m) e piso = clique guloso nessa ordem
//   MS           reordena pela areia do replicador (decrescente) e piso = clique guloso nessa ordem; custo do replicador somado
//   MS-T         MS com só T voltas do replicador (T = 2, 4, 8), custo cobrado. T = 1 a partir do centro dá a ordem por grau.
//   MS-sem-custo o mesmo que MS, mas sem cobrar o replicador (só para ver se a ORDEM ajuda, não é candidato)
// Uso: node motzkin-straus-ordem.js [NMAX=6] [métodos separados por vírgula, padrão todos] [semente=4242] [n do adversário=10,14,18] [trocas=1500]
// Piscina cruzada (acréscimo de 2026-11-03): cada método também roda nos grafos difíceis achados contra os outros.
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
let custo = 0;
const E = (X, Y) => { custo += pop(X); return X & Y; };
const M = (X, Y) => { custo += pop(X); return X & ~Y; };
const menor = X => { custo += 1; return 31 - Math.clz32(X & -X); };
function gulosa(P, adj) {
  const ordem = [], cor = []; let U = P, c = 0;
  while (U) { c++; let Q = U; while (Q) { const v = menor(Q); Q = M(Q, adj[v] | 1 << v); U &= ~(1 << v); custo++; ordem.push(v); cor.push(c); } }
  return [ordem, cor];
}
function ramifica(n, adj, piso) {
  let best = piso, nos = 0;
  const expande = (tam, P) => {
    nos++;
    if (!P) { if (tam > best) best = tam; return; }
    const [ordem, cor] = gulosa(P, adj);
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, E(P, adj[v])); P &= ~(1 << v); custo++; }
  };
  expande(0, (1 << n) - 1);
  return { w: best, nos };
}
// reordena: rótulo novo 0 = vértice de maior nota (a gulosa tira o menor rótulo primeiro)
function reordena(n, adj, nota) {
  const ord = [...Array(n).keys()].sort((a, b) => nota[b] - nota[a] || a - b), novo = Array(n);
  ord.forEach((v, k) => { novo[v] = k; });
  const adj2 = Array(n).fill(0);
  for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) if (adj[v] >> u & 1) adj2[novo[v]] |= 1 << novo[u];
  custo += n; // escrever a permutação
  return adj2;
}
// clique guloso na ordem dos rótulos: pega 0, depois o menor rótulo ainda compatível, ...
function cliqueGuloso(n, adj) { let P = (1 << n) - 1, k = 0; while (P) { const v = menor(P); k++; P = E(P, adj[v]); } return k; }
function replicador(n, adj, T = 500) {
  let x = Array(n).fill(1 / n), it = 0;
  for (; it < T; it++) {
    const Ax = x.map((_, i) => { custo += pop(adj[i]); let s = 0; for (let j = 0; j < n; j++) if (adj[i] >> j & 1) s += x[j]; return s; });
    const f = x.reduce((a, xi, i) => a + xi * Ax[i], 0); custo += n;
    if (f === 0) break;
    const y = x.map((xi, i) => xi * Ax[i] / f);
    const d = y.reduce((a, yi, i) => a + Math.abs(yi - x[i]), 0); x = y;
    if (d < 1e-9) break;
  }
  return { x, it };
}
const METODOS = {
  "MCQ": (n, adj) => ramifica(n, adj, 0),
  "grau": (n, adj) => { const g = adj.map(a => { custo += pop(a); return pop(a); }); const a2 = reordena(n, adj, g); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  "MS": (n, adj) => { const { x } = replicador(n, adj); const a2 = reordena(n, adj, x); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  "MS-2": (n, adj) => { const { x } = replicador(n, adj, 2); const a2 = reordena(n, adj, x); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  "MS-4": (n, adj) => { const { x } = replicador(n, adj, 4); const a2 = reordena(n, adj, x); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  "MS-8": (n, adj) => { const { x } = replicador(n, adj, 8); const a2 = reordena(n, adj, x); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  "MS-sem-custo": (n, adj) => { const c0 = custo; const { x } = replicador(n, adj); custo = c0; const a2 = reordena(n, adj, x); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  // Ordens baratas (acréscimo de 2026-11-03, pedido do Guilherme: procurar uma conta tão barata quanto o grau que
  // chegue perto da ordem do MS-sem-custo). Todas usam o mesmo piso (clique guloso na ordem).
  // vizinhos: nota = grau, desempate pela soma dos graus dos vizinhos. Custo: 2m (graus) + 2m (somar).
  "vizinhos": (n, adj) => { const g = adj.map(a => { custo += pop(a); return pop(a); }); const s = adj.map(a => { custo += pop(a); let t = 0; for (let j = 0; j < n; j++) if (a >> j & 1) t += g[j]; return t; }); const a2 = reordena(n, adj, g.map((d, i) => d * n * n + s[i])); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  // nucleo: descasca sempre o vértice de menor grau no que sobra; quem sai por último fica primeiro (ordem de
  // degeneração). Custo por retirada: achar o menor (|R|) + atualizar os vizinhos que sobram (|N(v) ∩ R|).
  "nucleo": (n, adj) => { const g = adj.map(a => { custo += pop(a); return pop(a); }), nota = Array(n); let R = (1 << n) - 1;
    for (let t = 0; t < n; t++) { custo += pop(R); let v = -1; for (let u = 0; u < n; u++) if (R >> u & 1 && (v < 0 || g[u] < g[v])) v = u; nota[v] = t; R &= ~(1 << v); let N = E(R, adj[v]); while (N) { const u = 31 - Math.clz32(N & -N); N &= N - 1; g[u]--; } }
    const a2 = reordena(n, adj, nota); return ramifica(n, a2, cliqueGuloso(n, a2)); },
  // triangulos: nota = número de triângulos que passam pelo vértice (desempate pelo grau). Custo: Σ_v Σ_{u∈N(v)} |N(v)|.
  "triangulos": (n, adj) => { const g = adj.map(a => pop(a)), t = adj.map((a, v) => { let s = 0, N = a; while (N) { const u = 31 - Math.clz32(N & -N); N &= N - 1; s += pop(E(a, adj[u])); } return s; }); const a2 = reordena(n, adj, t.map((x, i) => x * n + g[i])); return ramifica(n, a2, cliqueGuloso(n, a2)); },
};
const SEL = process.argv[3] ? process.argv[3].split(",") : Object.keys(METODOS);
const NOMES = SEL;
const roda = (nm, n, adj) => { custo = 0; const r = METODOS[nm](n, adj); return { w: r.w, nos: r.nos, passos: custo }; };
const deMascara = (n, g) => { const adj = Array(n).fill(0); let e = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++, e++) if (g / 2 ** e % 2 >= 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; };
const bruto = (n, adj) => { let w = 0; for (let S = 1; S < 1 << n; S++) { let ok = true; for (let v = 0; v < n && ok; v++) if (S >> v & 1 && (S & ~(1 << v) & ~adj[v])) ok = false; if (ok) w = Math.max(w, pop(S)); } return w; };
let erros = 0, conferidos = 0;
const NMAX = Number(process.argv[2] || 6);
console.log(`(1) pior caso EXATO, todos os grafos rotulados de n = 3..${NMAX}; célula = maior número de passos (ω, nós)`);
console.log("n | " + NOMES.map(x => x.padEnd(22)).join(" | "));
for (let n = 3; n <= NMAX; n++) {
  const tot = 2 ** (n * (n - 1) / 2), max = NOMES.map(() => null);
  for (let g = 0; g < tot; g++) {
    const adj = deMascara(n, g), w0 = bruto(n, adj); conferidos++;
    NOMES.forEach((nm, i) => { const r = roda(nm, n, adj); if (r.w !== w0) erros++; if (!max[i] || r.passos > max[i].passos) max[i] = r; });
  }
  console.log(`${n} | ${max.map(r => `${r.passos} (ω=${r.w}, ${r.nos} nós)`.padEnd(22)).join(" | ")}`);
}
const NS = (process.argv[5] || "10,14,18").split(",").map(Number), TROCAS = Number(process.argv[6] || 1500), P0 = [0.3, 0.5, 0.7, 0.9];
console.log(`
(2) busca adversarial (limite de BAIXO do pior caso): ${P0.length} partidas × ${TROCAS} trocas de aresta por método; célula = passos (ω, nós)`);
console.log("    depois, PISCINA CRUZADA: cada método roda também nos grafos difíceis achados contra os outros; vale o maior");
console.log("n  | " + NOMES.map(x => x.padEnd(24)).join(" | "));
let s = Number(process.argv[4] || 4242); const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
let cruzados = 0, discordancias = 0;
for (const n of NS) {
  const cel = [], piscina = [];
  for (const nm of NOMES) {
    let melhor = null;
    for (const p0 of P0) {
      const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p0) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
      let atual = roda(nm, n, adj).passos;
      for (let t = 0; t < TROCAS; t++) {
        const i = Math.floor(rnd() * n); let j = Math.floor(rnd() * (n - 1)); if (j >= i) j++;
        adj[i] ^= 1 << j; adj[j] ^= 1 << i;
        const r = roda(nm, n, adj);
        if (r.passos >= atual) atual = r.passos; else { adj[i] ^= 1 << j; adj[j] ^= 1 << i; }
      }
      piscina.push(adj.slice());
      const r = roda(nm, n, adj);
      if (n <= 20) { conferidos++; if (r.w !== bruto(n, adj)) erros++; }
      if (!melhor || r.passos > melhor.passos) melhor = r;
    }
    cel.push(melhor);
  }
  // piscina cruzada: ω de todos os métodos tem de concordar em cada grafo (n > 20 não tem força bruta)
  for (const adj of piscina) { let w0 = null; cruzados++;
    NOMES.forEach((nm, k) => { const r = roda(nm, n, adj); if (w0 === null) w0 = r.w; else if (r.w !== w0) discordancias++; if (r.passos > cel[k].passos) cel[k] = r; }); }
  console.log(`${String(n).padEnd(2)} | ${cel.map(r => `${r.passos} (ω=${r.w}, ${r.nos} nós)`.padEnd(24)).join(" | ")}`);
}
console.log(`
CONFERENCIA | ω de todos os métodos = força bruta em ${conferidos} grafos (n ≤ 20), ${erros} divergência(s)`);
console.log(`CONCORDANCIA | ω igual entre os métodos em ${cruzados} grafos da piscina, ${discordancias} discordância(s)`);
process.exit(erros || discordancias ? 1 : 0);
