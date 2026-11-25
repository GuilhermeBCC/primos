// research-meta
// id: research.avaliacoes.e-ou-e-menos-1-2026-11-24.ponte-pesos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-25
// atualizado_em: 2026-11-25
// Confere a ferramenta que liga as duas fatoracoes do par. 12 da nota:
//   P(s) = soma sobre primos p^-s;   R(s) = soma sobre r nao potencia perfeita r^-s
//   (1) ln zeta(s)  = sum_k (1/k) P(ks)     <- primeiro jeito depois do log1p (pesos 1/k)
//   (2) zeta(s) - 1 = sum_k  1    R(ks)     <- segundo jeito, ja linear (pesos 1)
//   (3) inversas de Mobius: P(s) = sum_k mu(k)/k ln zeta(ks);  R(s) = sum_k mu(k) (zeta(ks)-1)
//   (4) no atomo: u_b = sum_k b^-ks (pesos 1) e log1p(u_b) = sum_k b^-ks / k (pesos 1/k)
// Uso: node research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-pesos.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-pesos.saida.txt
'use strict';

const f = (v) => v.toFixed(10);
const zeta = (s) => { let t = 0; for (let n = 1; n <= 5e6; n++) { const v = n ** -s; if (v < 1e-22) break; t += v; } return t; };
const mu = (k) => { let r = 1; for (let p = 2; p * p <= k; p++) if (k % p === 0) { k /= p; if (k % p === 0) return 0; r = -r; } return k > 1 ? -r : r; };

const N = 5e6, crivo = new Uint8Array(N + 1), primos = [];
for (let i = 2; i <= N; i++) if (!crivo[i]) { primos.push(i); for (let j = i * i; j <= N; j += i) crivo[j] = 1; }
const ePP = new Uint8Array(N + 1);
for (let b = 2; b * b <= N; b++) { let m = b * b; while (m <= N) { ePP[m] = 1; m *= b; } }
const Pd = (s) => { let t = 0; for (const p of primos) { const v = p ** -s; if (v < 1e-22) break; t += v; } return t; };
const Rd = (s) => { let t = 0; for (let r = 2; r <= N; r++) if (!ePP[r]) { const v = r ** -s; if (v < 1e-22) break; t += v; } return t; };
const K = 60;
console.log(`cortes: primos e r ate ${N}; zeta com n ate 5e6; k ate ${K}; mu(1..10) = ${[...Array(10).keys()].map((i) => mu(i + 1)).join(',')}`);

for (const s of [2, 3, 4]) {
  console.log(`\n## s=${s}`);
  const z = zeta(s);
  let lnz = 0, zm1 = 0;
  for (let k = 1; k <= K; k++) { if (k * s > 70) break; lnz += Pd(k * s) / k; zm1 += Rd(k * s); }
  console.log(`(1) ln zeta(s)=${f(Math.log(z))}   sum_k P(ks)/k=${f(lnz)}`);
  console.log(`(2) zeta(s)-1 =${f(z - 1)}   sum_k R(ks)  =${f(zm1)}`);
  let Pm = 0, Rm = 0;
  for (let k = 1; k <= K; k++) { if (k * s > 70) break; const m = mu(k); if (!m) continue; const zk = zeta(k * s); Pm += m / k * Math.log(zk); Rm += m * (zk - 1); }
  console.log(`(3) P(s) direto=${f(Pd(s))}   sum_k mu(k)/k ln zeta(ks)=${f(Pm)}`);
  console.log(`    R(s) direto=${f(Rd(s))}   sum_k mu(k)(zeta(ks)-1) =${f(Rm)}`);
}

console.log('\n## (4) o atomo nos dois pesos');
for (const [b, s] of [[2, 2], [3, 1.5], [10, 2]]) {
  let g = 0, l = 0; for (let k = 1; k <= 200; k++) { g += b ** (-k * s); l += b ** (-k * s) / k; }
  const u = 1 / (b ** s - 1);
  console.log(`b=${b} s=${s}: u_b=${f(u)} sum_k b^-ks=${f(g)}   log1p(u_b)=${f(Math.log1p(u))} sum_k b^-ks/k=${f(l)}`);
}
console.log('\nmotor=node ' + process.version);
