// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.matrizes-passos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ordem do Guilherme (2026-11-02: "Sim, conta"): pôr os cruzamentos de matriz da §34 no placar de pior caso da §31.
// Passo elementar igual ao da §31: consulta "x está em A?"; operação sobre o conjunto X custa |X|; ler uma entrada de
// matriz custa 1. Um produto de matrizes conta as entradas que de fato lê (produto ingênuo; o produto rápido de
// Strassen e sucessores não cabe neste modelo de passo e não é medido).
// Métodos:
//   MCQ          — igual a pior-caso-passos.js (referência)
//   forma (a)    — de cima para baixo, valida cada S por xᵀ(A+I)x = |S|²; a forma custa Σ_{v∈S} |S ∩ N[v]| = |S|²
//   triângulo (e)— para k = 1, 2, …: decide se há K_k pelo método de Nešetřil–Poljak [NÃO LIDO — de memória]: parte
//                  k = a + b + c (cada parte perto de k/3), lista as cliques de tamanho a, b, c com a vizinhança comum
//                  de cada uma, monta as matrizes M_ab, M_bc, M_ac (1 se a união é clique) e procura triângulo pelo
//                  produto (M_ab · M_bc) ∘ M_ac; para no primeiro k sem triângulo. Listas guardadas entre os k.
// Uso: node matrizes-passos.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
let custo = 0;
const E = (X, Y) => { custo += pop(X); return X & Y; };
const M = (X, Y) => { custo += pop(X); return X & ~Y; };
const menor = X => { custo += 1; return 31 - Math.clz32(X & -X); };
const contido = (Y, X) => { custo += pop(Y); return (Y & ~X) === 0; }; // Y ⊆ X, uma consulta por elemento de Y
function gulosa(P, adj) {
  const ordem = [], cor = []; let U = P, c = 0;
  while (U) { c++; let Q = U; while (Q) { const v = menor(Q); Q = M(Q, adj[v] | 1 << v); U &= ~(1 << v); custo++; ordem.push(v); cor.push(c); } }
  return [ordem, cor];
}
function mcq(n, adj) {
  let best = 0, nos = 0;
  const expande = (tam, P) => {
    nos++;
    if (!P) { if (tam > best) best = tam; return; }
    const [ordem, cor] = gulosa(P, adj);
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, E(P, adj[v])); P &= ~(1 << v); custo++; }
  };
  expande(0, (1 << n) - 1);
  return { w: best, extra: `${nos} nós` };
}
function forma(n, adj) {
  let vistos = 0;
  for (let k = n; k >= 1; k--) {
    let x = (1 << k) - 1;
    while (x < 1 << n) {
      vistos++; let q = 0, R = x;
      while (R) { const v = menor(R); R &= ~(1 << v); q += pop(E(x, adj[v] | 1 << v)); }
      if (q === k * k) return { w: k, extra: `${vistos} conjuntos` };
      const c = x & -x, r = x + c; x = (((r ^ x) >>> 2) / c) | r; custo++;
    }
  }
  return { w: 0, extra: `${vistos} conjuntos` };
}
function triangulo(n, adj) {
  const todos = (1 << n) - 1, listas = new Map();
  const lista = s => { // cliques de tamanho s, cada uma com a vizinhança comum cn
    if (listas.has(s)) return listas.get(s);
    const L = [];
    const rec = (X, tam, cn, acima) => {
      if (tam === s) { L.push({ X, cn }); return; }
      let R = acima;
      while (R) { const v = menor(R); R &= ~(1 << v); rec(X | 1 << v, tam + 1, E(cn, adj[v]), E(R, adj[v])); }
    };
    rec(0, 0, todos, todos); listas.set(s, L); return L;
  };
  const liga = (P, Q) => P.map(p => Q.map(q => contido(q.X, p.cn))); // 1 se p ∪ q é clique
  let w = 0, maiorMatriz = 0;
  for (let k = 1; k <= n; k++) {
    const a = Math.ceil(k / 3), b = Math.ceil((k - a) / 2), c = k - a - b;
    const La = lista(a), Lb = lista(b), Lc = lista(c);
    const Mab = liga(La, Lb), Mbc = liga(Lb, Lc), Mac = liga(La, Lc);
    maiorMatriz = Math.max(maiorMatriz, La.length * Lb.length, Lb.length * Lc.length, La.length * Lc.length);
    let achou = false;
    for (let i = 0; i < La.length && !achou; i++) for (let l = 0; l < Lc.length && !achou; l++) {
      custo++; if (!Mac[i][l]) continue;
      for (let j = 0; j < Lb.length && !achou; j++) { custo++; if (Mab[i][j]) { custo++; if (Mbc[j][l]) achou = true; } }
    }
    if (!achou) break;
    w = k;
  }
  return { w, extra: `maior matriz ${maiorMatriz} entradas` };
}
const METODOS = { "MCQ": mcq, "forma (a)": forma, "triângulo (e)": triangulo };
const NOMES = Object.keys(METODOS);
const roda = (nm, n, adj) => { custo = 0; const r = METODOS[nm](n, adj); return { ...r, passos: custo }; };
const deMascara = (n, g) => { const adj = Array(n).fill(0); let e = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++, e++) if (g / 2 ** e % 2 >= 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; };
let falhou = false;
console.log("(1) pior caso EXATO em passos (todos os grafos rotulados); célula = passos (ω; detalhe)");
const pior = {};
for (let n = 3; n <= 7; n++) {
  const tot = 2 ** (n * (n - 1) / 2), max = NOMES.map(() => null);
  for (let g = 0; g < tot; g++) {
    const adj = deMascara(n, g); let w0 = null;
    NOMES.forEach((nm, i) => { const r = roda(nm, n, adj); if (w0 === null) w0 = r.w; else if (r.w !== w0) falhou = true; if (!max[i] || r.passos > max[i].passos) max[i] = r; });
  }
  pior[n] = max.map(x => x.passos);
  console.log(`n=${n}: ` + max.map((r, i) => `${NOMES[i]} ${r.passos} (ω=${r.w}; ${r.extra})`).join(" | "));
}
console.log("razão pior(n)/pior(n−1), n = 4..7: " + NOMES.map((nm, i) => `${nm} ${[4, 5, 6, 7].map(n => (pior[n][i] / pior[n - 1][i]).toFixed(2)).join(" ")}`).join(" | "));
console.log("\n(2) grafo completo K_n (ω = n)");
for (const n of [8, 10, 12, 14]) {
  const adj = Array.from({ length: n }, (_, i) => ((1 << n) - 1) & ~(1 << i));
  console.log(`K${n}: ` + NOMES.map(nm => { const r = roda(nm, n, adj); if (r.w !== n) falhou = true; return `${nm} ${r.passos} (${r.extra})`; }).join(" | "));
}
console.log("\n(3) busca adversarial (limite de BAIXO): 4 partidas × T trocas por método; célula = passos (ω; detalhe)");
let s = 4242; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
for (const [n, T] of [[10, 1500], [12, 600]]) {
  const cel = [];
  for (const nm of NOMES) {
    let melhor = null;
    for (const p0 of [0.3, 0.5, 0.7, 0.9]) {
      const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p0) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
      let atual = roda(nm, n, adj).passos;
      for (let t = 0; t < T; t++) {
        const i = Math.floor(rnd() * n); let j = Math.floor(rnd() * (n - 1)); if (j >= i) j++;
        adj[i] ^= 1 << j; adj[j] ^= 1 << i;
        const r = roda(nm, n, adj);
        if (r.passos >= atual) atual = r.passos; else { adj[i] ^= 1 << j; adj[j] ^= 1 << i; }
      }
      const r = roda(nm, n, adj); if (!melhor || r.passos > melhor.passos) melhor = r;
      if (r.w !== roda("MCQ", n, adj).w) falhou = true;
    }
    cel.push(`${nm} ${melhor.passos} (ω=${melhor.w}; ${melhor.extra})`);
  }
  console.log(`n=${n} (T=${T}): ${cel.join(" | ")}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU (os três métodos deram o mesmo ω em todos os grafos de 3 a 7 vértices, nos completos e nos do adversarial)");
process.exit(falhou ? 1 : 0);
