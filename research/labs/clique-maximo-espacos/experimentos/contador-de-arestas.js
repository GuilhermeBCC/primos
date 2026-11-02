// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.contador-de-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ideia do Guilherme (2026-11-02): "uma aresta representa um conjunto (exemplo 1 3 3 1); precisamos dar um valor a
// esse conjunto e uma forma automática de testar se um desses cliques foi completado".
// Leitura usada: 1 3 3 1 é a linha 3 do triângulo de Pascal, o perfil de um K_3 completo (1 vazio, 3 vértices,
// 3 arestas, 1 triângulo). Um grupo de k vértices está completo quando tem as C(k,2) arestas da linha k.
// Modo "contador" (SOMA no lugar do AND):
//   - cada grupo de k vértices ganha uma CASA de b bits num número inteiro (ordem lex, casa 0 = primeiro grupo);
//   - cada aresta presente e vale K_e = soma de 2^(b*i) sobre os grupos i que contêm e (o "conjunto" da aresta);
//   - N_k = soma dos K_e das arestas presentes: a casa i guarda quantas arestas o grupo i tem;
//   - teste automático: somar 2^(b-1) - C(k,2) em toda casa; a casa chega a 2^(b-1) (bit de cima aceso)
//     se e só se tinha C(k,2). Um AND com a máscara dos bits de cima marca todos os cliques de uma vez.
// b é o menor com 2^(b-1) >= C(k,2), então nenhuma casa transborda para a vizinha.
// Confere contra força bruta em todos os grafos de 6 vértices e em grafos aleatórios até 12 vértices, todo k.
function grupos(n, k) { const out = [], S = []; (function rec(i) { if (S.length === k) { out.push([...S]); return; } for (let v = i; v < n; v++) { S.push(v); rec(v + 1); S.pop(); } })(0); return out; }
const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
function bitsCasa(k) { const m = binom(k, 2); let b = 1; while (2 ** (b - 1) < m) b++; return b; }
// devolve { N, L } : N = número contador, L = número de luzes (bit i = grupo i é clique)
function contador(n, k, temAresta) {
  const G = grupos(n, k), b = BigInt(bitsCasa(k)), m = BigInt(binom(k, 2));
  let N = 0n;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (temAresta(u, v)) {
    let Ke = 0n; G.forEach((S, i) => { if (S.includes(u) && S.includes(v)) Ke += 1n << (b * BigInt(i)); }); N += Ke; }
  let soma = 0n, topo = 0n; for (let i = 0; i < G.length; i++) { soma += ((1n << (b - 1n)) - m) << (b * BigInt(i)); topo += 1n << (b * BigInt(i) + b - 1n); }
  const marc = (N + soma) & topo;
  let L = 0n; for (let i = 0; i < G.length; i++) if (marc >> (b * BigInt(i) + b - 1n) & 1n) L |= 1n << BigInt(i);
  return { N, L, b: Number(b), G };
}
function bruto(n, k, tem) { let L = 0n; grupos(n, k).forEach((S, i) => { let ok = true; for (let a = 0; a < k; a++) for (let c = a + 1; c < k; c++) if (!tem(S[a], S[c])) ok = false; if (ok) L |= 1n << BigInt(i); }); return L; }
// exemplo 5v: sem {1,3} e {4,5} (vértices 1..5 -> 0..4)
const falta = new Set(["0,2", "3,4"]), tem5 = (u, v) => !falta.has(`${u},${v}`);
for (const k of [2, 3, 4]) {
  const { N, L, b, G } = contador(5, k, tem5), m = binom(k, 2);
  const casas = G.map((_, i) => Number(N >> BigInt(b * i) & ((1n << BigInt(b)) - 1n)));
  console.log(`EXEMPLO 5v | k=${k} | casa de ${b} bits | alvo C(${k},2)=${m} | casas (grupo 1 primeiro): ${casas.join(" ")} | N=${N} | L${k}=${L} (${L.toString(2).padStart(G.length, "0")}) | bruto=${bruto(5, k, tem5)}`);
}
// conferência
let ok = 0, tot = 0;
const n6 = 6, pares = []; for (let i = 0; i < n6; i++) for (let j = i + 1; j < n6; j++) pares.push([i, j]);
for (let g = 0; g < 1 << pares.length; g += 7) { const tem = (u, v) => (g >> pares.findIndex(([a, c]) => a === u && c === v)) & 1;
  for (let k = 2; k <= n6; k++) { tot++; if (contador(n6, k, tem).L === bruto(n6, k, tem)) ok++; } }
let s = 99; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let t = 0; t < 60; t++) { const n = 7 + t % 6, q = [0.5, 0.8, 0.95][t % 3], A = {}; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) A[u + "," + v] = r() < q;
  const tem = (u, v) => A[u + "," + v]; for (let k = 2; k <= n; k++) { tot++; if (contador(n, k, tem).L === bruto(n, k, tem)) ok++; } }
console.log(`CONFERENCIA | contador + teste do bit de cima = forca bruta | 6v (1 em cada 7 grafos) e 60 aleatorios de 7 a 12v, todo k | ${ok}/${tot}`);
console.log("TAMANHO | k | bits por casa | bits do numero com n=30 | luzes (1 bit por grupo)");
for (const k of [3, 4, 5, 8, 12]) console.log(`TAMANHO | ${k} | ${bitsCasa(k)} | ${binom(30, k) * bitsCasa(k)} | ${binom(30, k)}`);
