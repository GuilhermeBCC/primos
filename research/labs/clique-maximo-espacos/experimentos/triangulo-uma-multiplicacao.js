// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.triangulo-uma-multiplicacao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Pergunta do Guilherme (2026-11-01): dá para saber se existe um 3-clique (triângulo) com uma única operação?
// Resposta testada aqui: sim, com UMA multiplicação de dois números inteiros grandes, seguida de um E bit a bit.
//
// Ideia (contas de matriz guardadas dentro de um número só, cada entrada numa "gaveta" de b bits):
//   U = Σ A[i][k] · 2^(b·(i·LIN + k))                 (linha i, coluna k)
//   V = Σ A[k][j] · 2^(b·(j·COL + (n−1−k)))           (coluna k virada ao contrário)
//   No produto U·V, a gaveta i·LIN + j·COL + (n−1) recebe Σ_k A[i][k]·A[k][j] = (A²)[i][j]:
//   número de vizinhos comuns de i e j. As outras gavetas recebem lixo de k ≠ k' e são ignoradas.
//   Com COL = 2n−1 e LIN = n·(2n−1) as gavetas não se misturam, e b bits (2^b > n) evitam o "vai um".
//   MÁSCARA = gavetas (i, j, n−1) cheias de 1 onde {i,j} é aresta.
//   Existe triângulo ⟺ (U·V) & MÁSCARA ≠ 0: uma aresta {i,j} com um vizinho comum.
//   Somando as gavetas da máscara sai traço(A³) = 6 × número de triângulos.
// Confere contra a força bruta em grafos de 4 a 30 vértices e imprime o tamanho dos números.
// Uso: node triangulo-uma-multiplicacao.js
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const A = [...Array(n)].map(() => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = 1;
  return A;
}
function bipartido(n) { const A = [...Array(n)].map(() => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i % 2 !== j % 2) A[i][j] = 1; return A; }
function porMultiplicacao(A) {
  const n = A.length, b = BigInt(Math.ceil(Math.log2(n + 1)) + 1), COL = 2 * n - 1, LIN = n * COL;
  const g = x => BigInt(x) * b; // posição em bits da gaveta x
  let U = 0n, V = 0n, MASC = 0n; const cheia = (1n << b) - 1n;
  for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) if (A[i][k]) { U |= 1n << g(i * LIN + k); V |= 1n << g(i * COL + (n - 1 - k)); }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][j]) MASC |= cheia << g(i * LIN + j * COL + (n - 1));
  const W = U * V;                  // a única multiplicação
  const existe = (W & MASC) !== 0n; // o E bit a bit
  let traco = 0n; for (let r = W & MASC, pos = 0n; r; r >>= b, pos++) traco += r & cheia;
  return { existe, triangulos: Number(traco) / 6, bitsU: U.toString(2).length, bitsW: W.toString(2).length };
}
function bruto(A) { const n = A.length; let t = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) for (let k = j + 1; k < n; k++) if (A[i][k] && A[j][k]) t++; return t; }
let falhou = false, grafos = 0;
for (let n = 4; n <= 30; n++) for (const p of [0.1, 0.2, 0.5, 0.9]) for (let s = 1; s <= 5; s++) {
  const A = aleatorio(n, p, s * 7919 + n), r = porMultiplicacao(A), t = bruto(A); grafos++;
  if (r.existe !== (t > 0) || r.triangulos !== t) falhou = true;
}
for (const n of [4, 10, 30]) { const A = bipartido(n), r = porMultiplicacao(A); grafos++; if (r.existe || bruto(A) !== 0) falhou = true; }
console.log(`${grafos} grafos (n = 4 a 30, aleatórios e bipartidos sem triângulo): multiplicação e força bruta ${falhou ? "DIFEREM" : "concordam"} em existe e em quantos`);
console.log("\nn  | bits de U | bits do produto | triângulos (por multiplicação = força bruta)");
for (const n of [4, 10, 30, 60]) { const A = aleatorio(n, 0.5, 13 * n + 1), r = porMultiplicacao(A); console.log(`${String(n).padEnd(2)} | ${String(r.bitsU).padStart(9)} | ${String(r.bitsW).padStart(15)} | ${r.triangulos} = ${bruto(A)}`); }
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
