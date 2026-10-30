// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-corte-por-cores
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Ajuste na árvore "sem v / com v" (só vizinhos) para o obstáculo de teste-pior-caso-corte.js.
//   C (corte por contagem): corta se tamanho + |candidatos| ≤ melhor.
//   D (corte por cores):    pinta os candidatos com cores gulosas (vizinhos nunca com a mesma cor); um clique usa
//                           no máximo um vértice de cada cor, então corta se tamanho + cores ≤ melhor.
// Mede as folhas de C e D em três famílias e confere que o ω de D é igual ao de C:
//   Moon–Moser K_{3,…,3} (o obstáculo), G(n,½) e Mycielski (ω = 2 com muitas cores: feito para enganar o corte D).
// Uso: node teste-corte-por-cores.js
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  return adj;
}
const moonMoser = m => [...Array(3 * m).keys()].map(v => [...Array(3 * m).keys()].reduce((a, u) => (Math.floor(u / 3) !== Math.floor(v / 3) ? a | (1 << u) : a), 0));
function mycielski(k) { // M2 = uma aresta; M_{k+1}: cópia u_i de cada v_i ligada aos vizinhos de v_i, mais w ligado a todos os u_i
  let n = 2, E = [[0, 1]];
  for (let t = 2; t < k; t++) {
    const F = [...E];
    for (const [a, b] of E) { F.push([a, n + b]); F.push([b, n + a]); }
    for (let i = 0; i < n; i++) F.push([n + i, 2 * n]);
    n = 2 * n + 1; E = F;
  }
  const adj = Array(n).fill(0); for (const [a, b] of E) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
  return adj;
}
function cores(P, adj) {
  const cls = [];
  for (let r = P; r; r &= r - 1) {
    const v = 31 - Math.clz32(r & -r);
    let c = 0; while (c < cls.length && (adj[v] & cls[c])) c++;
    if (c === cls.length) cls.push(0);
    cls[c] |= 1 << v;
  }
  return cls.length;
}
function arvore(n, adj, porCores) {
  let folhas = 0, omega = 0;
  (function rec(P, tam) {
    if (tam + pop(P) <= omega || (porCores && tam + cores(P, adj) <= omega)) { folhas++; return; }
    if (!P) { folhas++; omega = Math.max(omega, tam); return; }
    const v = 31 - Math.clz32(P & -P), sem = P & ~(1 << v);
    rec(sem & adj[v], tam + 1);
    rec(sem, tam);
  })((1 << n) - 1, 0);
  return { folhas, omega };
}
let falhou = false;
function linha(nome, n, adj, esperado) {
  const C = arvore(n, adj, false), D = arvore(n, adj, true);
  const ok = C.omega === D.omega && (esperado === undefined || D.omega === esperado);
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(14)} | n=${String(n).padEnd(2)} | ω=${String(D.omega).padEnd(2)} | folhas C ${String(C.folhas).padStart(8)} | folhas D ${String(D.folhas).padStart(6)}${ok ? "" : "  FALHOU"}`);
}
console.log("Moon–Moser K_{3,…,3}");
for (let m = 2; m <= 10; m += 2) linha(`MM m=${m}`, 3 * m, moonMoser(m), m);
console.log("\nG(n,½)");
for (let n = 10; n <= 30; n += 4) linha(`G(${n},½)`, n, aleatorio(n, 0.5, 104729 + n));
console.log("\nMycielski (ω = 2)");
for (let k = 2; k <= 5; k++) { const adj = mycielski(k); linha(`M${k}`, adj.length, adj, 2); }
console.log(falhou ? "\nFALHOU" : "\nPASSOU (ω de D = ω de C, e = valor esperado onde há)");
process.exit(falhou ? 1 : 0);
