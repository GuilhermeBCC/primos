// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.meio-a-meio-contagem
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Continuação da ideia do Guilherme (número pré-calculado + "multiplicação" = AND, §3d de
// remocao-ordem-2026-11-08.md). Lá o número da aresta tinha 2^n − 1 bits. Aqui: partir os vértices em A e B
// (metades). O número de cada vértice de A é só a sua vizinhança em B (n/2 bits). Tabela pré-calculada:
// g[T][k] = k-cliques dentro de T, para todo T ⊆ B (2^(n/2) entradas). Para cada clique C de A, o AND dos
// números dos vértices de C dá o pedaço de B que ainda serve; a lista por tamanho é a soma de g[AND]
// deslocada |C|. Conta operações e compara com força bruta.
// Uso: node meio-a-meio-contagem.js            (conferência + medição)
function aleatorio(n, p, sem) { let s = sem; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const adj = [...Array(n)].map(() => Array(n).fill(false)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) adj[i][j] = adj[j][i] = true; return adj; }
function semEmparelhamento(n) { const adj = [...Array(n)].map(() => Array(n).fill(false)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(j === i + 1 && i % 2 === 0)) adj[i][j] = adj[j][i] = true; return adj; }
const tem = (adj, i, j) => adj[i][j];   // matriz: o |= em 32 bits cortava as arestas com j >= 31
function bruta(n, adj) { const a = Array(n + 1).fill(0); a[0] = 1;
  for (let S = 1; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i);
    let ok = true; for (let x = 0; x < v.length && ok; x++) for (let y = x + 1; y < v.length; y++) if (!tem(adj, v[x], v[y])) { ok = false; break; }
    if (ok) a[v.length]++; } return a; }
function meioAMeio(n, adj) {
  const na = n >> 1, nb = n - na, ops = { tabela: 0, ladoA: 0 };
  const B = i => na + i;                                         // índice em B -> vértice
  const nbB = [...Array(nb)].map((_, i) => { let m = 0; for (let j = 0; j < nb; j++) if (j !== i && tem(adj, B(i), B(j))) m |= 1 << j; return m; });
  const numA = [...Array(na)].map((_, i) => { let m = 0; for (let j = 0; j < nb; j++) if (tem(adj, i, B(j))) m |= 1 << j; return m; });
  const nbA = [...Array(na)].map((_, i) => { let m = 0; for (let j = 0; j < na; j++) if (j !== i && tem(adj, i, j)) m |= 1 << j; return m; });
  // tabela: g[T] = lista por tamanho das cliques dentro de T ⊆ B
  const L = nb + 1, g = new Float64Array((1 << nb) * L); g[0] = 1;
  for (let T = 1; T < 1 << nb; T++) { const v = 31 - Math.clz32(T), sem = T & ~(1 << v), com = sem & nbB[v];
    for (let k = 0; k < L; k++) g[T * L + k] = g[sem * L + k] + (k ? g[com * L + k - 1] : 0); ops.tabela++; }
  // lado A: percorre só as cliques de A (cresce pelo menor vértice), carregando o AND dos números
  const a = Array(n + 1).fill(0);
  const desce = (cand, mascaraB, tam) => { ops.ladoA++;
    for (let k = 0; k < L; k++) a[tam + k] += g[mascaraB * L + k];
    let c = cand; while (c) { const v = 31 - Math.clz32(c); c &= ~(1 << v); desce(c & nbA[v], mascaraB & numA[v], tam + 1); } };
  desce((1 << na) - 1, (1 << nb) - 1, 0);
  return { a, ops };
}
// 1) conferência contra força bruta
let ok = 0, tot = 0;
for (let n = 2; n <= 18; n++) for (const p of [0.2, 0.5, 0.8]) { const adj = aleatorio(n, p, n * 1000 + p * 10);
  tot++; if (String(meioAMeio(n, adj).a) === String(bruta(n, adj))) ok++; }
for (let n = 4; n <= 18; n += 2) { tot++; if (String(meioAMeio(n, semEmparelhamento(n)).a) === String(bruta(n, semEmparelhamento(n)))) ok++; }
console.log('conferencia: meio-a-meio = forca bruta em', ok, 'de', tot, '(n=2..18, p=0.2/0.5/0.8, e K_n - emparelhamento)');
// 2) operações contra 2^n
console.log('n | grafo | tabela (2^(n/2)) | cliques de A visitadas | total | 2^n | total/2^n | omega');
for (const n of [20, 24, 28, 32, 36, 40]) for (const [nome, adj] of [['G(n,0.5)', aleatorio(n, 0.5, n)], ['G(n,0.9)', aleatorio(n, 0.9, n)], ['Kn-emp', semEmparelhamento(n)]]) {
  const { a, ops } = meioAMeio(n, adj), t = ops.tabela + ops.ladoA, om = a.reduce((m, x, k) => x > 0 ? k : m, 0);
  console.log(`${n} | ${nome} | ${ops.tabela} | ${ops.ladoA} | ${t} | ${2 ** n} | ${(t / 2 ** n).toExponential(2)} | ${om}`);
}
