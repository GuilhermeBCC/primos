// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.indices-subida
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): "olhe para os índices de 4-clique que formam 5-clique entre si, depois para os
// índices de 5-clique que formam 6-clique entre si; consegue encontrar alguma regra?"
// Índice = combToIndex lexicográfico do lab (vértices 1..n, posição dentro da camada k).
// Regras testadas (dedução; o script confere em TODO (k+1)-conjunto de {1..n}):
//   R1 (salto entre vizinhos): S = x1<…<x(k+1); D_i = S sem x_i. Então
//        idx(D_i) − idx(D_(i+1)) = C(n − x_i, k − i + 1) − C(n − x_(i+1), k − i + 1).
//   R2 (peso): com y = n − x, idx(A) = C(n,k) − 1 − peso(A), peso(A) = Σ_i C(y_i, k − i + 1).
//        O pai S tem termos T_j = C(y_j, k + 2 − j). O filho D_i tem: os termos do pai DEPOIS de i, iguais; o termo i,
//        fora; os termos ANTES de i, com um grau a menos: C(y_j, k + 1 − j).
// Uso: node indices-subida.js exemplo N | conferir NMAX
'use strict';
const [modo, a1] = process.argv.slice(2);
const Cb = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
function idx(A, n) { const k = A.length; let r = 0, prev = 0; for (let i = 0; i < k; i++) { for (let x = prev + 1; x < A[i]; x++) r += Cb(n - x, k - i - 1); prev = A[i]; } return r; }
function* conjuntos(n, k, ini = 1, pre = []) { if (pre.length === k) { yield pre; return; } for (let x = ini; x <= n; x++) yield* conjuntos(n, k, x + 1, [...pre, x]); }
const R1 = (S, i, n) => { const k = S.length - 1; return Cb(n - S[i - 1], k - i + 1) - Cb(n - S[i], k - i + 1); }; // i 1-based, 1 ≤ i ≤ k
const R2 = (S, i, n) => { const k = S.length - 1, y = S.map(x => n - x); let p = 0; for (let j = 1; j <= k + 1; j++) { if (j < i) p += Cb(y[j - 1], k + 1 - j); else if (j > i) p += Cb(y[j - 1], k + 2 - j); } return Cb(n, k) - 1 - p; };
if (modo === 'exemplo') {
  const n = +a1;
  for (const S of [[1, 2, 3, 4, 5], [2, 3, 5, 7, 8], [1, 2, 3, 4, 5, 6], [1, 3, 4, 6, 7, 8]].filter(S => S[S.length - 1] <= n)) {
    const k = S.length - 1, linhas = [];
    for (let i = k + 1; i >= 1; i--) { const D = S.filter((_, j) => j !== i - 1); linhas.push({ i, D: D.join(''), id: idx(D, n) }); }
    console.log(`n=${n} | ${k + 1}-conjunto ${S.join('')} | seus ${k + 1} subconjuntos de ${k} (tira x_i), do menor índice ao maior:`);
    console.log(' tira x_i | subconjunto | índice | salto até o próximo | R1 prevê');
    for (let t = 0; t < linhas.length; t++) {
      const L = linhas[t], prox = linhas[t + 1];
      console.log(` x${L.i}=${S[L.i - 1]} | ${L.D} | ${L.id} | ${prox ? prox.id - L.id : '-'} | ${prox ? R1(S, prox.i, n) : '-'}`);
    }
  }
} else if (modo === 'conferir') {
  for (let n = 6; n <= +a1; n++) for (const k of [4, 5]) {
    let tot = 0, ok1 = 0, ok2 = 0;
    for (const S of conjuntos(n, k + 1)) {
      const id = []; for (let i = 1; i <= k + 1; i++) id[i] = idx(S.filter((_, j) => j !== i - 1), n);
      for (let i = 1; i <= k + 1; i++) { tot++; if (R2(S, i, n) === id[i]) ok2++; if (i <= k && id[i] - id[i + 1] === R1(S, i, n)) ok1++; }
    }
    console.log(`n=${n} k=${k}→${k + 1} | subconjuntos olhados ${tot} | R1 certos ${ok1}/${tot - tot / (k + 1)} | R2 certos ${ok2}/${tot}`);
  }
}
