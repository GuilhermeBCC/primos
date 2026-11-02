// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pior-caso
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Critério do Guilherme (2026-11-02): solução elegante, geral, com o menor número de passos no PIOR caso; tempo é só
// pista. Este script troca o placar: em vez de média ou famílias escolhidas, mede o MÁXIMO de passos de cada método
// sobre os grafos de cada tamanho n.
//   n = 3..7: TODOS os grafos rotulados (2^(n(n−1)/2)), pior caso exato.
//   n = 10, 14, 18: busca adversarial (troca uma aresta por vez e fica com a troca se os passos não caem), que dá só um
//   limite de BAIXO para o pior caso.
// Métodos e o que conta como passo:
//   força bruta  — subconjuntos conferidos, de cima para baixo, parando no primeiro clique
//   subida       — cliques listados (um passo por clique, como a dobra)
//   MCQ          — nós da ramificação com cores gulosas
//   MCQ-DSATUR   — nós da ramificação com cores DSATUR
//   descida R3   — nós da descida pelas ausentes (vértice com mais ausentes, P1/P2, limite pelas cores)
//   metades      — nós somados das perguntas D(k) da busca por metades (§28)
// Uso: node pior-caso.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const bits = P => { const o = []; while (P) { const b = P & -P; P ^= b; o.push(31 - Math.clz32(b)); } return o; };
function gulosa(P, adj) { const ordem = [], cor = []; let U = P, c = 0; while (U) { c++; let Q = U; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; U &= ~b; ordem.push(v); cor.push(c); } } return [ordem, cor]; }
function dsatur(P, adj) {
  const vs = bits(P), cor = new Map(), viz = new Map(vs.map(v => [v, 0])); // viz: máscara de cores vistas
  while (cor.size < vs.length) {
    let m = -1, ms = -1, md = -1;
    for (const v of vs) if (!cor.has(v)) { const s = pop(viz.get(v)), d = pop(adj[v] & P); if (s > ms || (s === ms && d > md)) { ms = s; md = d; m = v; } }
    let c = 1; while (viz.get(m) >> c & 1) c++;
    cor.set(m, c); for (const u of bits(adj[m] & P)) if (!cor.has(u)) viz.set(u, viz.get(u) | 1 << c);
  }
  const par = vs.map(v => [v, cor.get(v)]).sort((a, b) => a[1] - b[1]);
  return [par.map(x => x[0]), par.map(x => x[1])];
}
function ramifica(n, adj, colorir, piso = 0, alvo = 0) {
  let best = piso, nos = 0, achou = false;
  const expande = (tam, P) => {
    if (achou) return; nos++;
    if (!P) { if (tam > best) { best = tam; if (alvo && best >= alvo) achou = true; } return; }
    const [ordem, cor] = colorir(P, adj);
    for (let i = ordem.length - 1; i >= 0 && !achou; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, P & adj[v]); P &= ~(1 << v); }
  };
  expande(0, (1 << n) - 1);
  return { w: best, passos: nos };
}
const METODOS = {
  "força bruta": (n, adj) => { let p = 0; for (let k = n; k >= 1; k--) { let x = (1 << k) - 1; while (x < 1 << n) { p++; let ok = true, R = x; while (R) { const b = R & -R, v = 31 - Math.clz32(b); R ^= b; if ((adj[v] & x) !== (x ^ b)) { ok = false; break; } } if (ok) return { w: k, passos: p }; const c = x & -x, r = x + c; x = (((r ^ x) >>> 2) / c) | r; } } return { w: 0, passos: p }; },
  "subida": (n, adj) => { let p = 0, w = 0; const rec = (k, P) => { while (P) { const b = P & -P, v = 31 - Math.clz32(b); P ^= b; p++; if (k + 1 > w) w = k + 1; rec(k + 1, P & adj[v]); } }; rec(0, (1 << n) - 1); return { w, passos: p }; },
  "MCQ": (n, adj) => ramifica(n, adj, gulosa),
  "MCQ-DSATUR": (n, adj) => ramifica(n, adj, dsatur),
  "descida R3": (n, adj) => {
    let best = 0, nos = 0;
    const desce = S => {
      nos++;
      let mudou = true; while (mudou) { mudou = false; for (const u of bits(S)) { if (!(S >> u & 1)) continue; const a = S & ~adj[u] & ~(1 << u); if (a && (a & (a - 1)) === 0) { S &= ~a; mudou = true; } } }
      const s = pop(S); if (s <= best) return;
      let u = -1, mu = -1; for (const v of bits(S)) { const m = pop(S & ~adj[v] & ~(1 << v)); if (m > mu) { mu = m; u = v; } }
      if (mu === 0) { best = s; return; }
      if (gulosa(S, adj)[1].reduce((a, b) => Math.max(a, b), 0) <= best) return;
      desce(S & ~(1 << u)); desce(S & ~(S & ~adj[u] & ~(1 << u)));
    };
    desce((1 << n) - 1); return { w: best, passos: nos };
  },
  "metades": (n, adj) => { let lo = 1, hi = n, p = 0; while (lo < hi) { const k = Math.ceil((lo + hi) / 2), r = ramifica(n, adj, gulosa, k - 1, k); p += r.passos; if (r.w >= k) lo = k; else hi = k - 1; } return { w: lo, passos: p }; },
};
const NOMES = Object.keys(METODOS);
const deMascara = (n, g) => { const adj = Array(n).fill(0); let e = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++, e++) if (g / 2 ** e % 2 >= 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; };
let falhou = false;
console.log("(1) pior caso EXATO: todos os grafos rotulados de n vértices; célula = maior número de passos (ω do grafo que deu o pior)");
console.log("n | grafos  | " + NOMES.map(x => x.padEnd(16)).join(" | "));
const pior = {};
for (let n = 3; n <= 7; n++) {
  const m = n * (n - 1) / 2, tot = 2 ** m, max = NOMES.map(() => [-1, 0]);
  for (let g = 0; g < tot; g++) {
    const adj = deMascara(n, g); let w0 = null;
    NOMES.forEach((nm, i) => { const r = METODOS[nm](n, adj); if (w0 === null) w0 = r.w; else if (r.w !== w0) falhou = true; if (r.passos > max[i][0]) max[i] = [r.passos, r.w]; });
  }
  pior[n] = max.map(x => x[0]);
  console.log(`${n} | ${String(tot).padEnd(7)} | ${max.map(([p, w]) => `${p} (ω=${w})`.padEnd(16)).join(" | ")}`);
}
console.log("razão pior(n)/pior(n−1): " + NOMES.map((nm, i) => `${nm} ${[4, 5, 6, 7].map(n => (pior[n][i] / pior[n - 1][i]).toFixed(2)).join(" ")}`).join(" | "));
console.log("\n(2) busca adversarial (limite de BAIXO do pior caso): 4 partidas × 1500 trocas de aresta por método");
console.log("n  | " + NOMES.map(x => x.padEnd(22)).join(" | "));
let s = 4242; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
for (const n of [10, 14, 18]) {
  const cel = [];
  for (const nm of NOMES) {
    let melhor = [-1, 0, 0];
    for (const p0 of [0.3, 0.5, 0.7, 0.9]) {
      const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p0) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
      let atual = METODOS[nm](n, adj).passos;
      for (let t = 0; t < 1500; t++) {
        const i = Math.floor(rnd() * n); let j = Math.floor(rnd() * (n - 1)); if (j >= i) j++;
        adj[i] ^= 1 << j; adj[j] ^= 1 << i;
        const r = METODOS[nm](n, adj);
        if (r.passos >= atual) atual = r.passos; else { adj[i] ^= 1 << j; adj[j] ^= 1 << i; }
      }
      const r = METODOS[nm](n, adj); let e = 0; for (const a of adj) e += pop(a);
      if (r.passos > melhor[0]) melhor = [r.passos, r.w, e / (n * (n - 1))];
    }
    cel.push(`${melhor[0]} (ω=${melhor[1]}, d=${melhor[2].toFixed(2)})`);
  }
  console.log(`${String(n).padEnd(2)} | ${cel.map(x => x.padEnd(22)).join(" | ")}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU (todos os métodos deram o mesmo ω em todos os grafos de 3 a 7 vértices)");
process.exit(falhou ? 1 : 0);
