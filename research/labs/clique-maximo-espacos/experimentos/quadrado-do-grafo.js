// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.quadrado-do-grafo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pergunta do Guilherme (2026-12-01): com o valor final do grafo, dá para relacionar o clique máximo com um quadrado
// perfeito? Primeiro: como achar um quadrado perfeito dentro do número que representa o grafo?
// Modelo 1, um primo por aresta. Número do grafo N_G = produto de todos os vértices = (produto dos primos das arestas)^2.
//  A  N_G sozinho determina ω? Contraexemplo: P4 e K3 ∪ K1 (3 arestas cada, mesmos primos)
//  B  divisores quadrados de N_G: d^2 com d | P = ∏ p_e, um para cada subconjunto F de arestas (2^m).
//     d^2 tem "forma de clique" se F = todos os pares dos vértices que F toca. Conta essas formas contra os cliques
//     (força bruta) e o maior vértice-suporte contra ω (Bron–Kerbosch). Compara 2^m (divisores) com 2^n (subconjuntos).
// Uso: node quadrado-do-grafo.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const PR = []; for (let x = 2n; PR.length < 64; x++) if (PR.every(p => x % p)) PR.push(x);
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const numeros = (n, E) => { const V = Array(n).fill(1n); E.forEach(([u, v], i) => { V[u] *= PR[i]; V[v] *= PR[i]; }); return V; };
function omega(n, E) { const adj = Array(n).fill(0); E.forEach(([u, v]) => { adj[u] |= 1 << v; adj[v] |= 1 << u; }); let best = 0;
  const bk = (R, P, X) => { if (!P && !X) { best = Math.max(best, R); return; } if (R + pc(P) <= best) return; let cand = P; while (cand) { const b = cand & -cand, v = 31 - Math.clz32(b); cand ^= b; bk(R + 1, P & adj[v], X & adj[v]); P &= ~b; X |= b; } };
  bk(0, (1 << n) - 1, 0); return best; }

console.log('== A. O número do grafo sozinho determina ω? ==');
for (const [nome, n, E] of [['P4 (caminho 1-2-3-4)', 4, [[0, 1], [1, 2], [2, 3]]], ['K3 ∪ K1 (triângulo + isolado)', 4, [[0, 1], [0, 2], [1, 2]]]]) {
  const V = numeros(n, E), NG = V.reduce((a, b) => a * b, 1n), P = PR.slice(0, E.length).reduce((a, b) => a * b, 1n);
  console.log(`${nome.padEnd(32)} vértices = ${V.join(', ').padEnd(14)} N_G = ${NG}  (∏p_e)^2 = ${P * P}  ω = ${omega(n, E)}`);
}

console.log('\n== B. Divisores quadrados de N_G com forma de clique ==');
console.log('n  p    m   N_G=(∏p)^2  divisores_quadrados(2^m)  subconjuntos(2^n)  forma_de_clique  cliques(>=2)  maior_suporte  ω   bate');
let ok = 0, tot = 0;
for (const n of [6, 7, 8, 9]) for (const p of [0.4, 0.6, 0.8]) {
  const E = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (rnd() < p) E.push([u, v]);
  const m = E.length, V = numeros(n, E), NG = V.reduce((a, b) => a * b, 1n), P = PR.slice(0, m).reduce((a, b) => a * b, 1n);
  const temAresta = new Set(E.map(([u, v]) => u * n + v));
  let forma = 0, maior = 1;
  for (let F = 1; F < 2 ** m; F++) {                       // cada F é um divisor d = ∏_{e∈F} p_e; d^2 divide N_G
    let sup = 0, k = 0; for (let i = 0; i < m; i++) if (F / 2 ** i % 2 >= 1) { sup |= 1 << E[i][0] | 1 << E[i][1]; k++; }
    const s = pc(sup); if (k === s * (s - 1) / 2) { forma++; if (s > maior) maior = s; }   // F = todos os pares do suporte
  }
  let cliques = 0;                                          // força bruta: subconjuntos com >= 2 vértices que são cliques
  for (let S = 1; S < 1 << n; S++) { if (pc(S) < 2) continue; let c = true; for (let u = 0; u < n && c; u++) if (S >> u & 1) for (let v = u + 1; v < n; v++) if (S >> v & 1 && !temAresta.has(u * n + v)) { c = false; break; } if (c) cliques++; }
  const w = omega(n, E), bate = NG === P * P && forma === cliques && maior === w; tot++; if (bate) ok++;
  console.log(`${n}  ${p.toFixed(1)}  ${String(m).padEnd(3)} ${String(NG === P * P).padEnd(11)} ${String(2 ** m).padEnd(25)} ${String(2 ** n).padEnd(18)} ${String(forma).padEnd(16)} ${String(cliques).padEnd(13)} ${String(maior).padEnd(14)} ${String(w).padEnd(3)} ${bate}`);
}
console.log(`\nresumo: ${ok}/${tot} grafos com N_G = (∏p)^2, formas de clique = cliques e maior suporte = ω`);
