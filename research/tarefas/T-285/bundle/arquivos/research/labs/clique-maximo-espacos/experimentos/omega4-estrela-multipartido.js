// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega4-estrela-multipartido
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "atacar a (★)"; consolidado §6m; OP-972).
// Testa a (★) q ≤ x·n·(t − T₋) nos grafos 4-partidos completos K_{a1,a2,a3,a4}, onde c_j = e_j(a1..a4).
// Filtro: C4 (m² ≥ 4nt e t² ≥ 4mq) e janela n²/4 < m ≤ 8n²/27. Sinal da folga E = x·n·(t − T₋) − q em aritmética
// exata: com D = n² − 3m e s = √D, vale 81E = α + β·s, α = nU + 2D² − 81q, β = U + 2Dn, U = 27t − 9mn + 2n³.
// O sinal de α + β√D sai comparando quadrados, em BigInt. Imprime contagens por n e os menores contraexemplos.
// Uso: node omega4-estrela-multipartido.js <n máximo> [quantos exemplos]
'use strict';
const NMAX = +process.argv[2], NEX = +(process.argv[3] || 8);
// sinal de α + β√D (D ≥ 0), exato
const sinal = (a, b, D) => { const sa = a > 0n ? 1 : a < 0n ? -1 : 0, sb = b > 0n ? 1 : b < 0n ? -1 : 0;
  if (sb === 0 || D === 0n) return sa; if (sa === 0) return sb; if (sa === sb) return sa;
  const a2 = a * a, b2D = b * b * D; if (a2 === b2D) return 0; return a2 > b2D ? sa : sb; };
let tot = 0, viol = 0, zero = 0; const ex = [], porN = new Map();
for (let n = 4; n <= NMAX; n++) for (let a1 = 1; a1 <= n - 3; a1++) for (let a2 = 1; a2 <= a1; a2++) for (let a3 = 1; a3 <= a2; a3++) {
  const a4 = n - a1 - a2 - a3; if (a4 < 1 || a4 > a3) continue;
  const A = [a1, a2, a3, a4].map(BigInt), N = BigInt(n);
  let m = 0n, t = 0n; const q = A[0] * A[1] * A[2] * A[3];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { m += A[i] * A[j]; for (let k = j + 1; k < 4; k++) t += A[i] * A[j] * A[k]; }
  if (m * m < 4n * N * t || t * t < 4n * m * q) continue;          // C4
  if (4n * m <= N * N || 27n * m > 8n * N * N) continue;            // janela
  tot++; const D = N * N - 3n * m, U = 27n * t - 9n * m * N + 2n * N ** 3n;
  const sg = sinal(N * U + 2n * D * D - 81n * q, U + 2n * D * N, D);
  const r = porN.get(n) || { janela: 0, viol: 0 }; r.janela++; porN.set(n, r);
  if (sg < 0) { viol++; r.viol++; if (ex.length < NEX) ex.push(`K_{${[a1, a2, a3, a4].join(',')}}: n=${n} m=${m} t=${t} q=${q}`); }
  if (sg === 0) zero++;
}
console.log(`n ≤ ${NMAX}: ${tot} grafos 4-partidos completos com C4 na janela; ${viol} violam a (★) (sinal exato); ${zero} com folga exatamente 0`);
const nsViol = [...porN].filter(([, r]) => r.viol).map(([n]) => n);
console.log(`menor n com violação: ${nsViol.length ? Math.min(...nsViol) : '—'}`);
for (const e of ex) console.log('  ' + e);
