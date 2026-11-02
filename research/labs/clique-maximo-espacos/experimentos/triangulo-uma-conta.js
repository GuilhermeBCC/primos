// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.triangulo-uma-conta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Insistência do Guilherme (2026-11-02): achar uma operação matemática que diga se há triângulo.
// Cadeia "por que não dá -> ataque":
//  P1 mod testa E (todos os primos dividem); "existe triângulo" é OU sobre trios.
//     Ataque: trocar OU por CONTAGEM (existe <=> contagem > 0), e contagem é soma de produtos = polinômio,
//     que uma multiplicação de números grandes calcula (substituição de Kronecker).
//     ATAQUE 1: 6 * (nº de triângulos) = um "dígito" (base B) do produto F1*F2*F3, com
//       F1 = soma A_ij x^i y^(n-1-j), F2 = soma A_jk y^j z^(n-1-k), F3 = soma A_ki z^k x^(n-1-i),
//       x = B, y = B^D, z = B^(D^2), D = 2n-1, e o dígito na posição x^(n-1) y^(n-1) z^(n-1).
//  P2 então por que não é instantâneo? Os números têm ~D^3 dígitos: o tamanho esconde os n^3 trios.
//     ATAQUE 2: quebrar por aresta. Vértice u -> número X_u = soma_w A_uw B^w e R_v = soma_w A_vw B^(n-1-w).
//       vizinhos comuns de u,v = dígito n-1 de X_u * R_v. Uma multiplicação de n dígitos por aresta.
//       Com B = 2 e sem "vai um" (dígitos 0/1) isso é o AND de bits: o mesmo custo do teste por bits.
//  P3 dá para ficar abaixo de "ler o grafo"? Não: no pior caso é preciso ler as arestas (argumento do
//     adversário, por relato). O alvo realista é ficar abaixo de n^3.
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(7);
function gnp(n, p) { const A = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) A[i][j] = A[j][i] = 1; return A; }
function bruto(A) { const n = A.length; let t = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (A[a][b]) for (let c = b + 1; c < n; c++) if (A[a][c] && A[b][c]) t++; return t; }
function umaConta(A) { // ATAQUE 1
  const n = A.length, D = 2 * n - 1;
  let bb = 1; while ((1 << bb) <= n * n * n) bb++; const b = BigInt(bb); // B = 2^bb > n^3 (nenhum dígito transborda)
  const pos = (ex, ey, ez) => BigInt(ex + ey * D + ez * D * D) * b;
  let F1 = 0n, F2 = 0n, F3 = 0n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][j]) {
    F1 += 1n << pos(i, n - 1 - j, 0); F2 += 1n << pos(0, i, n - 1 - j); F3 += 1n << pos(n - 1 - j, 0, i);
  }
  const t0 = process.hrtime.bigint(), P = F1 * F2 * F3, ms = Number(process.hrtime.bigint() - t0) / 1e6;
  const digito = (P >> pos(n - 1, n - 1, n - 1)) & ((1n << b) - 1n);
  return { tri: Number(digito) / 6, bits: F2.toString(2).length, ms };
}
function porAresta(A) { // ATAQUE 2: um produto por aresta, B = 2^bb > n
  const n = A.length; let bb = 1; while ((1 << bb) <= n) bb++; const b = BigInt(bb);
  const X = A.map(row => row.reduce((s, a, w) => a ? s + (1n << BigInt(w) * b) : s, 0n));
  const R = A.map(row => row.reduce((s, a, w) => a ? s + (1n << BigInt(n - 1 - w) * b) : s, 0n));
  let soma = 0, mult = 0; const t0 = process.hrtime.bigint();
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) { mult++; soma += Number(((X[u] * R[v]) >> BigInt(n - 1) * b) & ((1n << b) - 1n)); }
  return { tri: soma / 3, mult, ms: Number(process.hrtime.bigint() - t0) / 1e6 };
}
function bits(A) { // referência: AND de máscaras, contando
  const n = A.length, M = A.map(row => row.reduce((s, a, w) => a ? s | (1n << BigInt(w)) : s, 0n));
  const pc = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
  let s = 0; const t0 = process.hrtime.bigint();
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) s += pc(M[u] & M[v]);
  return { tri: s / 3, ms: Number(process.hrtime.bigint() - t0) / 1e6 };
}
let ok1 = 0, ok2 = 0, tot = 0;
for (let g = 0; g < 60; g++) { const n = 4 + (g % 14), A = gnp(n, 0.2 + 0.6 * r()), t = bruto(A); tot++; if (umaConta(A).tri === t) ok1++; if (porAresta(A).tri === t) ok2++; }
console.log(`CONFERENCIA | grafos=${tot} (n=4..17) | uma_multiplicacao_certa=${ok1}/${tot} | uma_por_aresta_certa=${ok2}/${tot}`);
console.log("CUSTO | n | triangulos | bits de F2 (uma conta) | ms da uma conta | multiplicacoes por aresta | ms por aresta | ms bits(AND) | trios n^3/6");
for (const n of [10, 20, 30, 40]) {
  const A = gnp(n, 0.3), u = umaConta(A), e = porAresta(A), k = bits(A);
  console.log(`CUSTO | ${n} | ${bruto(A)} | ${u.bits} | ${u.ms.toFixed(1)} | ${e.mult} | ${e.ms.toFixed(2)} | ${k.ms.toFixed(2)} | ${Math.round(n * (n - 1) * (n - 2) / 6)}`);
}
