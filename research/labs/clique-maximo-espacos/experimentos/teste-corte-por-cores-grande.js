// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-corte-por-cores-grande
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Mesma árvore D de teste-corte-por-cores.js (sem v / com v, só vizinhos, corte por cores), com máscaras BigInt
// para passar de 31 vértices. Mede as folhas de D em G(n,p) (aresta com chance p), média de 3 sementes, e a razão para o n anterior:
// se a razão não cai, o corte por cores também cresce multiplicando.
// Uso: node teste-corte-por-cores-grande.js [n_max] [chance_da_aresta]  (padrão 70 e 0.5)
const NMAX = +(process.argv[2] || 70), PROB = +(process.argv[3] || 0.5);
const pop = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
const baixo = x => (x & -x).toString(2).length - 1;
function aleatorio(n, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = Array(n).fill(0n);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < PROB) { adj[i] |= 1n << BigInt(j); adj[j] |= 1n << BigInt(i); }
  return adj;
}
function cores(P, adj) {
  const cls = [];
  for (let r = P; r; r &= r - 1n) {
    const v = baixo(r);
    let c = 0; while (c < cls.length && (adj[v] & cls[c])) c++;
    if (c === cls.length) cls.push(0n);
    cls[c] |= 1n << BigInt(v);
  }
  return cls.length;
}
function arvoreD(n, adj) {
  let folhas = 0, omega = 0;
  (function rec(P, tam) {
    if (tam + pop(P) <= omega || tam + cores(P, adj) <= omega) { folhas++; return; }
    if (!P) { folhas++; omega = Math.max(omega, tam); return; }
    const v = baixo(P), sem = P & ~(1n << BigInt(v));
    rec(sem & adj[v], tam + 1);
    rec(sem, tam);
  })((1n << BigInt(n)) - 1n, 0);
  return { folhas, omega };
}
console.log(`G(n,${PROB}), árvore D, média de 3 sementes`);
console.log("n  | ω (por semente) | folhas D (média) | razão p/ n anterior");
let ant = null;
for (let n = 30; n <= NMAX; n += 10) {
  let soma = 0; const om = [];
  for (let k = 1; k <= 3; k++) { const r = arvoreD(n, aleatorio(n, k * 7907 + n)); soma += r.folhas; om.push(r.omega); }
  const media = soma / 3;
  console.log(`${String(n).padEnd(2)} | ${om.join(" ").padEnd(15)} | ${media.toFixed(1).padStart(16)} | ${ant ? (media / ant).toFixed(2) : "-"}`);
  ant = media;
}
