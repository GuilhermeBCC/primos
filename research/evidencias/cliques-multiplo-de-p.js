// research-meta
// id: research.evidencias.cliques-multiplo-de-p
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ideia do Guilherme (2026-11-02), a partir da linha p do Triângulo de Pascal: "a quantidade de cliques
// quando um grafo tem número primo de vértices é múltiplo do primo".
// Testa c_k (cliques de tamanho k, 1 <= k < n) em quatro famílias:
//   completo K_n; aleatório G(n,1/2); circulante (i~j conforme |i-j| mod n num conjunto simétrico); Paley.
// Conta em quantos grafos TODO c_k com 1 <= k < n é múltiplo de n. Faz para n primo e n composto.
// Também confere 2^p - 2 ≡ 0 (mod p): soma da linha p de Pascal sem as pontas (Fermat).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(1);
function contar(n, A) { const c = Array(n + 1).fill(0); (function rec(cand, s) { c[s]++; cand.forEach((v, i) => rec(cand.slice(i + 1).filter(w => A[v][w]), s + 1)); })([...Array(n).keys()], 0); return c; }
const todosMultiplos = (n, c) => c.slice(1, n).every(x => x % n === 0);
function completo(n) { return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i !== j)); }
function aleatorio(n) { const A = Array.from({ length: n }, () => Array(n).fill(false)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.5) A[i][j] = A[j][i] = true; return A; }
function circulante(n) { const D = new Set(); for (let d = 1; d <= n / 2; d++) if (r() < 0.5) { D.add(d); D.add(n - d); } return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i !== j && D.has(((j - i) % n + n) % n))); }
function paley(p) { const Q = new Set(); for (let x = 1; x < p; x++) Q.add(x * x % p); return Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => i !== j && Q.has(((j - i) % p + p) % p))); }
console.log("n | primo | completo | aleatorio(20) | circulante(20) | paley");
for (const n of [5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 17]) {
  const primo = [2, 3, 5, 7, 11, 13, 17].includes(n);
  const conta = f => { let ok = 0; for (let t = 0; t < 20; t++) if (todosMultiplos(n, contar(n, f(n)))) ok++; return ok + "/20"; };
  const pal = n % 4 === 1 && primo ? (todosMultiplos(n, contar(n, paley(n))) ? "sim" : "nao") : "-";
  console.log(`${n} | ${primo} | ${todosMultiplos(n, contar(n, completo(n))) ? "sim" : "nao"} | ${conta(aleatorio)} | ${conta(circulante)} | ${pal}`);
}
// exemplo de falha num circulante composto: n=6, ligações a distância 2 -> dois triângulos {0,2,4},{1,3,5}
const C6 = Array.from({ length: 6 }, (_, i) => Array.from({ length: 6 }, (_, j) => i !== j && [2, 4].includes(((j - i) % 6 + 6) % 6)));
console.log(`circulante n=6 distancia 2: c = ${contar(6, C6).slice(1).join(",")} (triangulos=2, nao multiplo de 6)`);
for (const p of [5, 7, 11, 13, 17, 19, 23]) console.log(`p=${p}: 2^p - 2 = ${2 ** p - 2}, resto mod p = ${(2 ** p - 2) % p}`);
