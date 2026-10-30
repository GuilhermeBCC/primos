// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-pior-caso-corte
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Confere se a árvore C de teste-sem-v-com-vizinhos.js ("sem v / com v", só vizinhos, com corte) continua pequena
// quando o grafo cresce. Mede as folhas em duas famílias:
//   Moon–Moser: K_{3,3,…,3} (n = 3m vértices em m grupos de 3, aresta entre grupos diferentes). ω = m.
//   G(n,½): aresta com chance ½, média de 5 sementes.
// Para cada n imprime as folhas de C e a razão para o n anterior. O ω de Moon–Moser é conferido contra m.
// Uso: node teste-pior-caso-corte.js
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  return adj;
}
const moonMoser = m => [...Array(3 * m).keys()].map(v => [...Array(3 * m).keys()].reduce((a, u) => (Math.floor(u / 3) !== Math.floor(v / 3) ? a | (1 << u) : a), 0));
function arvoreC(n, adj) { // mesma árvore C de teste-sem-v-com-vizinhos.js
  let folhas = 0, omega = 0;
  (function rec(P, tam) {
    if (tam + pop(P) <= omega) { folhas++; return; }
    if (!P) { folhas++; omega = Math.max(omega, tam); return; }
    const v = 31 - Math.clz32(P & -P), sem = P & ~(1 << v);
    rec(sem & adj[v], tam + 1);
    rec(sem, tam);
  })((1 << n) - 1, 0);
  return { folhas, omega };
}
let falhou = false;
console.log("Moon–Moser K_{3,…,3}");
console.log("n  | m  | ω | folhas C | razão p/ n anterior | 3^m");
let ant = null;
for (let m = 2; m <= 10; m++) {
  const n = 3 * m, r = arvoreC(n, moonMoser(m));
  if (r.omega !== m) falhou = true;
  console.log(`${String(n).padEnd(2)} | ${String(m).padEnd(2)} | ${r.omega} | ${String(r.folhas).padStart(8)} | ${ant ? (r.folhas / ant).toFixed(2).padStart(18) : "-".padStart(18)} | ${3 ** m}`);
  ant = r.folhas;
}
console.log("\nG(n,½), média de 5 sementes");
console.log("n  | folhas C (média) | razão p/ n anterior");
ant = null;
for (let n = 10; n <= 30; n += 4) {
  let soma = 0; for (let k = 1; k <= 5; k++) soma += arvoreC(n, aleatorio(n, 0.5, k * 104729 + n)).folhas;
  const media = soma / 5;
  console.log(`${String(n).padEnd(2)} | ${media.toFixed(1).padStart(16)} | ${ant ? (media / ant).toFixed(2) : "-"}`);
  ant = media;
}
console.log(falhou ? "\nFALHOU (ω de Moon–Moser errado)" : "\nPASSOU (ω de Moon–Moser = m em todos)");
process.exit(falhou ? 1 : 0);
