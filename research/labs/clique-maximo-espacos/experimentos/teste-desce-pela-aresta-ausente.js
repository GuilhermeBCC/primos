// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teste-desce-pela-aresta-ausente
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
// Hipótese do Guilherme (2026-10-31): "partindo do topo da árvore binária, basta uma aresta ausente para descermos;
// o primeiro clique que não desce é o clique máximo". Desce linha por linha (do maior conjunto para o menor) e para
// no primeiro nó que é clique. Duas árvores:
//   W (fileiras, a da página): filhos tiram o último e o primeiro vértice; só tem fileiras de vértices seguidos.
//   E (pela aresta ausente):   acha uma aresta ausente {u,v} no nó e abre dois filhos, sem u e sem v
//                              (todo clique do nó deixa de fora u ou v). Nó repetido na mesma linha conta uma vez.
// Confere o tamanho do primeiro clique contra o ω da força bruta, e conta quantos nós E abre até parar.
// Precedência (conferida em 2026-10-31): E é a árvore de busca limitada da cobertura de vértices aplicada ao
// complemento do grafo (aresta ausente aqui = aresta lá; "sem u / sem v" = "u ou v entra na cobertura").
//   Niedermeier & Rossmanith, "Upper Bounds for Vertex Cover Further Improved" (STACS'99) [LIDO — §1, p.3–6 e
//   referências]: atribui o método ao livro de Mehlhorn, "Graph algorithms and NP-completeness", Springer, 1984,
//   p.216 (o livro não foi lido). Karger, notas MIT 6.854 n.22 [LIDO — trecho de vertex cover]: "Pick any edge",
//   2^k folhas, tempo O(2^k m). Marino, Buffoni & Zavalnij, arXiv:2403.09742 (2024) [LIDO — §2, via pdftotext]:
//   clique de G = complemento de uma cobertura do complemento; clique é FPT no parâmetro |V| − k.
// Uso: node teste-desce-pela-aresta-ausente.js
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const baixo = x => 31 - Math.clz32(x & -x);
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  return adj;
}
const moonMoser = m => [...Array(3 * m).keys()].map(v => [...Array(3 * m).keys()].reduce((a, u) => (Math.floor(u / 3) !== Math.floor(v / 3) ? a | (1 << u) : a), 0));
function bruto(n, adj) {
  const ok = new Uint8Array(1 << n); ok[0] = 1; let omega = 0;
  for (let S = 1; S < 1 << n; S++) { const v = baixo(S), r = S & (S - 1); if (ok[r] && (adj[v] & r) === r) { ok[S] = 1; omega = Math.max(omega, pop(S)); } }
  return omega;
}
function arestaAusente(adj, S) { // devolve [u,v] com u,v em S sem aresta, ou null se S é clique
  for (let r = S; r; r &= r - 1) { const u = baixo(r), fora = S & ~adj[u] & ~(1 << u); if (fora) return [u, baixo(fora)]; }
  return null;
}
function arvoreW(n, adj) {
  for (let d = 0; d < n; d++) { const m = n - d; for (let s = 0; s <= d; s++) { const S = ((1 << m) - 1) << s; if (!arestaAusente(adj, S)) return m; } }
  return 0;
}
function arvoreE(n, adj) {
  let linha = new Set([(1 << n) - 1]), nos = 0;
  while (linha.size) {
    const prox = new Set();
    for (const S of linha) {
      nos++;
      const e = arestaAusente(adj, S);
      if (!e) return { omega: pop(S), nos };
      prox.add(S & ~(1 << e[0])); prox.add(S & ~(1 << e[1]));
    }
    linha = prox;
  }
  return { omega: 0, nos };
}
let falhou = false, wErrou = 0, wTotal = 0;
console.log("grafo          | n  | ω bruto | W primeiro clique | E primeiro clique | nós E | n−ω | 2^(n−ω)");
const casos = [];
for (const p of [0.5, 0.9]) for (const n of [10, 14, 18, 20]) for (const k of [1, 2, 3]) casos.push([`G(${n},${p}) #${k}`, n, aleatorio(n, p, k * 7919 + n)]);
for (let m = 2; m <= 6; m++) casos.push([`MM m=${m}`, 3 * m, moonMoser(m)]);
for (const [nome, n, adj] of casos) {
  const w = bruto(n, adj), W = arvoreW(n, adj), E = arvoreE(n, adj);
  wTotal++; if (W !== w) wErrou++;
  if (E.omega !== w) falhou = true;
  console.log(`${nome.padEnd(14)} | ${String(n).padEnd(2)} | ${String(w).padStart(7)} | ${String(W).padStart(4)} ${W === w ? "certo " : "ERRADO"}       | ${String(E.omega).padStart(4)} ${E.omega === w ? "certo " : "ERRADO"}       | ${String(E.nos).padStart(5)} | ${String(n - w).padStart(3)} | ${2 ** (n - w)}`);
}
console.log(`\nW (fileiras) acertou ${wTotal - wErrou} de ${wTotal}; E (aresta ausente) ${falhou ? "ERROU em algum" : `acertou ${wTotal} de ${wTotal}`}`);

console.log("\nCusto de E sem força bruta (ω vem do próprio E), G(30,p), média de 3 sementes");
console.log("p    | ω (por semente) | n−ω médio | nós E (média)");
for (const p of [0.97, 0.95, 0.9, 0.8, 0.7]) {
  let soma = 0, somaK = 0; const om = [];
  for (let k = 1; k <= 3; k++) { const r = arvoreE(30, aleatorio(30, p, k * 104729)); soma += r.nos; somaK += 30 - r.omega; om.push(r.omega); }
  console.log(`${String(p).padEnd(4)} | ${om.join(" ").padEnd(15)} | ${(somaK / 3).toFixed(1).padStart(9)} | ${(soma / 3).toFixed(1)}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU (E deu o ω da força bruta em todos)");
process.exit(falhou ? 1 : 0);
