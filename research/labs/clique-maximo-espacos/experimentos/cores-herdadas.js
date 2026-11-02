// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cores-herdadas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ordem do Guilherme (2026-11-02: "pode seguir"), depois da §31: o caro em cada método é o trabalho DENTRO do nó.
// Hipótese testada: o filho herda as cores do pai em vez de recolorir do zero.
//   Ao ramificar no vértice v da cor c, o filho recebe as classes 1..c−1 cortadas por N(v). Cada classe continua sem
//   arestas por dentro, então é uma coloração válida do filho, e o número de classes não vazias é um teto para o clique.
//   Custo de herdar: a soma dos tamanhos das classes cortadas, que é o mesmo P ∩ N(v) que a MCQ já paga.
// Métodos:
//   MCQ       — recolore com a gulosa em todo nó (igual a pior-caso-passos.js)
//   herda     — colore só na raiz; todo nó usa as classes herdadas
//   herda+rec — usa as classes herdadas; se elas não podam, recolore com a gulosa e fica com a de menos classes
// Passo elementar igual ao de pior-caso-passos.js: consulta "x está em A?"; operação sobre o conjunto X custa |X|.
// Precedência: cota superior incremental/herdada provavelmente já existe na literatura de clique máximo
// [NÃO LIDO — não procurado]; nada aqui é reivindicado como novo.
// Uso: node cores-herdadas.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
let custo = 0;
const E = (X, Y) => { custo += pop(X); return X & Y; };
const M = (X, Y) => { custo += pop(X); return X & ~Y; };
const menor = X => { custo += 1; return 31 - Math.clz32(X & -X); };
function classes(P, adj) { // gulosa: devolve a lista de classes (máscaras), na ordem das cores
  const K = []; let U = P;
  while (U) { let Q = U, k = 0; while (Q) { const v = menor(Q); k |= 1 << v; Q = M(Q, adj[v] | 1 << v); U &= ~(1 << v); custo++; } K.push(k); }
  return K;
}
function busca(n, adj, modo) {
  let best = 0, nos = 0;
  const expande = (tam, K) => {
    nos++;
    if (!K.length) { if (tam > best) best = tam; return; }
    if (modo === "MCQ") K = classes(K.reduce((a, b) => a | b, 0), adj);
    else if (tam + K.length <= best) return;
    else if (modo === "herda+rec") { custo += K.length; const K2 = classes(K.reduce((a, b) => a | b, 0), adj); if (K2.length < K.length) K = K2; }
    for (let c = K.length - 1; c >= 0; c--) {
      if (tam + c + 1 <= best) return;
      let R = K[c];
      while (R) {
        const v = menor(R); R &= ~(1 << v); custo++;
        const filho = []; for (let j = 0; j < c; j++) { const k = E(K[j], adj[v]); if (k) filho.push(k); }
        expande(tam + 1, filho);
      }
    }
  };
  expande(0, modo === "MCQ" ? [(1 << n) - 1] : classes((1 << n) - 1, adj));
  return { w: best, nos };
}
const NOMES = ["MCQ", "herda", "herda+rec"];
const roda = (nm, n, adj) => { custo = 0; const r = busca(n, adj, nm); return { w: r.w, nos: r.nos, passos: custo }; };
const deMascara = (n, g) => { const adj = Array(n).fill(0); let e = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++, e++) if (g / 2 ** e % 2 >= 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; };
const forca = (n, adj) => { let w = 0; for (let x = 1; x < 1 << n; x++) { const k = pop(x); if (k <= w) continue; let ok = true; for (let v = 0; v < n && ok; v++) if (x >> v & 1 && (adj[v] & x) !== (x & ~(1 << v))) ok = false; if (ok) w = k; } return w; };
let falhou = false;
console.log("(1) pior caso EXATO em passos (todos os grafos rotulados); célula = passos (ω, nós)");
console.log("n | " + NOMES.map(x => x.padEnd(22)).join(" | "));
const pior = {};
for (let n = 3; n <= 7; n++) {
  const tot = 2 ** (n * (n - 1) / 2), max = NOMES.map(() => null);
  for (let g = 0; g < tot; g++) {
    const adj = deMascara(n, g), w0 = forca(n, adj);
    NOMES.forEach((nm, i) => { const r = roda(nm, n, adj); if (r.w !== w0) falhou = true; if (!max[i] || r.passos > max[i].passos) max[i] = r; });
  }
  pior[n] = max.map(x => x.passos);
  console.log(`${n} | ${max.map(r => `${r.passos} (ω=${r.w}, ${r.nos} nós)`.padEnd(22)).join(" | ")}`);
}
console.log("razão pior(n)/pior(n−1), n = 4..7: " + NOMES.map((nm, i) => `${nm} ${[4, 5, 6, 7].map(n => (pior[n][i] / pior[n - 1][i]).toFixed(2)).join(" ")}`).join(" | "));
console.log("\n(2) busca adversarial em passos (limite de BAIXO): 4 partidas × 1500 trocas por método; célula = passos (ω, nós)");
console.log("n  | " + NOMES.map(x => x.padEnd(24)).join(" | "));
let s = 4242; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
for (const n of [10, 14, 18]) {
  const cel = [];
  for (const nm of NOMES) {
    let melhor = null;
    for (const p0 of [0.3, 0.5, 0.7, 0.9]) {
      const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p0) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
      let atual = roda(nm, n, adj).passos;
      for (let t = 0; t < 1500; t++) {
        const i = Math.floor(rnd() * n); let j = Math.floor(rnd() * (n - 1)); if (j >= i) j++;
        adj[i] ^= 1 << j; adj[j] ^= 1 << i;
        const r = roda(nm, n, adj);
        if (r.passos >= atual) atual = r.passos; else { adj[i] ^= 1 << j; adj[j] ^= 1 << i; }
      }
      const r = roda(nm, n, adj); if (!melhor || r.passos > melhor.passos) melhor = r;
      if (r.w !== forca(n, adj)) falhou = true;
    }
    cel.push(`${melhor.passos} (ω=${melhor.w}, ${melhor.nos} nós)`);
  }
  console.log(`${String(n).padEnd(2)} | ${cel.map(x => x.padEnd(24)).join(" | ")}`);
}
console.log("\n(3) pista, não placar: média de passos em G(n, p), 20 grafos por célula");
for (const n of [24, 30]) for (const p of [0.5, 0.7, 0.9]) {
  const soma = NOMES.map(() => 0), nos = NOMES.map(() => 0);
  for (let t = 0; t < 20; t++) {
    const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
    let w0 = null; NOMES.forEach((nm, i) => { const r = roda(nm, n, adj); soma[i] += r.passos; nos[i] += r.nos; if (w0 === null) w0 = r.w; else if (r.w !== w0) falhou = true; });
  }
  console.log(`G(${n}, ${p}): ` + NOMES.map((nm, i) => `${nm} ${Math.round(soma[i] / 20)} passos / ${Math.round(nos[i] / 20)} nós`).join(" | "));
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU (os três métodos deram o ω da força bruta em todos os grafos de 3 a 7 vértices e nos do adversarial; concordam entre si em G(n, p))");
process.exit(falhou ? 1 : 0);
