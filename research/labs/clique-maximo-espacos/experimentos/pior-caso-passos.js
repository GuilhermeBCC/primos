// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pior-caso-passos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Refaz o placar de pior-caso.js (ordem do Guilherme, 2026-11-02: "Sim, refaça") com um passo IGUAL para todos os métodos.
// Passo elementar = uma consulta "o vértice x pertence ao conjunto A?", onde A é um conjunto de vértices ou a vizinhança
// de um vértice. Toda operação sobre um conjunto X custa |X| passos (cada elemento de X é olhado uma vez):
//   X ∩ N(v), X − N(v), |X| (contar), X ∩ Y, X − Y   → |X| passos
//   tirar o menor elemento, pôr ou tirar um vértice   → 1 passo
// Assim a vantagem de uma palavra de 32 bits (32 consultas de uma vez) não conta: o passo é da ideia, não da máquina.
// (Contar só consultas de ARESTA não serviria: ler as n(n−1)/2 arestas uma vez e depois calcular de graça daria n² para
// qualquer método. Por isso o cálculo sobre conjuntos também é cobrado.)
// Métodos iguais aos de pior-caso.js, com DSATUR reescrita para O(m²) consultas por nó (graus calculados uma vez por nó).
// Uso: node pior-caso-passos.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
let custo = 0;
const E = (X, Y) => { custo += pop(X); return X & Y; };        // X ∩ Y  (Y pode ser N(v))
const M = (X, Y) => { custo += pop(X); return X & ~Y; };       // X − Y
const C = X => { custo += pop(X); return pop(X); };            // |X|
const menor = X => { custo += 1; return 31 - Math.clz32(X & -X); };
function gulosa(P, adj) { // devolve [ordem, cor]
  const ordem = [], cor = []; let U = P, c = 0;
  while (U) { c++; let Q = U; while (Q) { const v = menor(Q); Q = M(Q, adj[v] | 1 << v); U &= ~(1 << v); custo++; ordem.push(v); cor.push(c); } }
  return [ordem, cor];
}
function dsatur(P, adj) {
  const vs = []; let R = P; while (R) { const v = menor(R); R &= ~(1 << v); vs.push(v); }
  const grau = new Map(vs.map(v => [v, C(E(P, adj[v]))])), viz = new Map(vs.map(v => [v, 0])), cor = new Map();
  while (cor.size < vs.length) {
    let m = -1, ms = -1, md = -1;
    for (const v of vs) { custo++; if (!cor.has(v)) { const s = pop(viz.get(v)), d = grau.get(v); if (s > ms || (s === ms && d > md)) { ms = s; md = d; m = v; } } }
    let c = 1; while (viz.get(m) >> c & 1) { c++; custo++; }
    cor.set(m, c);
    let N = E(P, adj[m]); while (N) { const u = menor(N); N &= ~(1 << u); if (!cor.has(u)) viz.set(u, viz.get(u) | 1 << c); }
  }
  const par = vs.map(v => [v, cor.get(v)]).sort((a, b) => a[1] - b[1]); custo += vs.length;
  return [par.map(x => x[0]), par.map(x => x[1])];
}
function ramifica(n, adj, colorir, piso = 0, alvo = 0) {
  let best = piso, nos = 0, achou = false;
  const expande = (tam, P) => {
    if (achou) return; nos++;
    if (!P) { if (tam > best) { best = tam; if (alvo && best >= alvo) achou = true; } return; }
    const [ordem, cor] = colorir(P, adj);
    for (let i = ordem.length - 1; i >= 0 && !achou; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, E(P, adj[v])); P &= ~(1 << v); custo++; }
  };
  expande(0, (1 << n) - 1);
  return { w: best, nos };
}
const METODOS = {
  "força bruta": (n, adj) => { let nos = 0; for (let k = n; k >= 1; k--) { let x = (1 << k) - 1; while (x < 1 << n) { nos++; let ok = true, R = x; while (R) { const v = menor(R); R &= ~(1 << v); if (C(M(x & ~(1 << v), adj[v])) !== 0) { ok = false; break; } } if (ok) return { w: k, nos }; const c = x & -x, r = x + c; x = (((r ^ x) >>> 2) / c) | r; custo++; } } return { w: 0, nos }; },
  "subida": (n, adj) => { let nos = 0, w = 0; const rec = (k, P) => { while (P) { const v = menor(P); P &= ~(1 << v); nos++; if (k + 1 > w) w = k + 1; rec(k + 1, E(P, adj[v])); } }; rec(0, (1 << n) - 1); return { w, nos }; },
  "MCQ": (n, adj) => ramifica(n, adj, gulosa),
  "MCQ-DSATUR": (n, adj) => ramifica(n, adj, dsatur),
  "descida R3": (n, adj) => {
    let best = 0, nos = 0;
    const desce = S => {
      nos++;
      let mudou = true;
      while (mudou) { mudou = false; let R = S; while (R) { const u = menor(R); R &= ~(1 << u); if (!(S >> u & 1)) continue; const a = M(S & ~(1 << u), adj[u]); if (a && C(a) === 1) { S &= ~a; mudou = true; custo++; } } }
      const s = C(S); if (s <= best) return;
      let u = -1, mu = -1, R = S; while (R) { const v = menor(R); R &= ~(1 << v); const m = C(M(S & ~(1 << v), adj[v])); if (m > mu) { mu = m; u = v; } }
      if (mu === 0) { best = s; return; }
      if (gulosa(S, adj)[1].reduce((a, b) => Math.max(a, b), 0) <= best) return;
      desce(S & ~(1 << u)); desce(S & ~M(S & ~(1 << u), adj[u]));
    };
    desce((1 << n) - 1); return { w: best, nos };
  },
  "metades": (n, adj) => { let lo = 1, hi = n, nos = 0; while (lo < hi) { const k = Math.ceil((lo + hi) / 2), r = ramifica(n, adj, gulosa, k - 1, k); nos += r.nos; if (r.w >= k) lo = k; else hi = k - 1; } return { w: lo, nos }; },
};
const NOMES = Object.keys(METODOS);
const roda = (nm, n, adj) => { custo = 0; const r = METODOS[nm](n, adj); return { w: r.w, nos: r.nos, passos: custo }; };
const deMascara = (n, g) => { const adj = Array(n).fill(0); let e = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++, e++) if (g / 2 ** e % 2 >= 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; };
let falhou = false;
console.log("(1) pior caso EXATO em passos elementares (todos os grafos rotulados); célula = maior número de passos (ω, nós)");
console.log("n | " + NOMES.map(x => x.padEnd(20)).join(" | "));
const pior = {};
for (let n = 3; n <= 7; n++) {
  const tot = 2 ** (n * (n - 1) / 2), max = NOMES.map(() => null);
  for (let g = 0; g < tot; g++) {
    const adj = deMascara(n, g); let w0 = null;
    NOMES.forEach((nm, i) => { const r = roda(nm, n, adj); if (w0 === null) w0 = r.w; else if (r.w !== w0) falhou = true; if (!max[i] || r.passos > max[i].passos) max[i] = r; });
  }
  pior[n] = max.map(x => x.passos);
  console.log(`${n} | ${max.map(r => `${r.passos} (ω=${r.w}, ${r.nos} nós)`.padEnd(20)).join(" | ")}`);
}
console.log("razão pior(n)/pior(n−1), n = 4..7: " + NOMES.map((nm, i) => `${nm} ${[4, 5, 6, 7].map(n => (pior[n][i] / pior[n - 1][i]).toFixed(2)).join(" ")}`).join(" | "));
console.log("\n(2) busca adversarial em passos (limite de BAIXO): 4 partidas × 1500 trocas de aresta por método; célula = passos (ω, nós)");
console.log("n  | " + NOMES.map(x => x.padEnd(22)).join(" | "));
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
    }
    cel.push(`${melhor.passos} (ω=${melhor.w}, ${melhor.nos} nós)`);
  }
  console.log(`${String(n).padEnd(2)} | ${cel.map(x => x.padEnd(22)).join(" | ")}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU (todos os métodos deram o mesmo ω em todos os grafos de 3 a 7 vértices)");
process.exit(falhou ? 1 : 0);
