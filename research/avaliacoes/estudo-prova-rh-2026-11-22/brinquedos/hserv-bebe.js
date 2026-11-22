// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.hserv-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Brinquedo do miolo do hServ (fenomeno classico; NAO e o objeto do Lean).
// Curva CM por i: y^2 = 4x^3 - 4x. t(z) = -2 P/P' = parametro da curva em z = 0.
// y(n,k) = n! [z^n] t(z)^k. Por linearidade, k = 1..n cobre toda serie inteira U(t).
// p = 3 mod 4 (inerte): espera-se v_p(y) >= n p/(p^2-1) - log_p(n) - 1.
// p = 1 mod 4 (parte em dois) e o controle: esse ganho tem de falhar.
'use strict';
const gcd = (a, b) => { if (a < 0n) a = -a; while (b) [a, b] = [b, a % b]; return a; };
const Q = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return [n / g, d / g]; };
const add = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const mul = (a, b) => Q(a[0] * b[0], a[1] * b[1]);
const N = 160, zero = Q(0n);
const c = Array(N + 1).fill(zero); c[2] = Q(4n, 20n);
for (let k = 4; k <= N / 2; k++) {
  let s = zero;
  for (let m = 2; m <= k - 2; m++) s = add(s, mul(c[m], c[k - m]));
  c[k] = mul(Q(3n, BigInt((2 * k + 1) * (k - 3))), s);
}
const num = Array(N + 1).fill(zero), den = num.slice(), u = num.slice();
num[0] = den[0] = Q(1n);
for (let k = 2; 2 * k <= N; k++) { num[2 * k] = c[k]; den[2 * k] = mul(Q(BigInt(1 - k)), c[k]); }
for (let n = 0; n <= N; n++) {
  let s = num[n];
  for (let i = 1; i <= n; i++) if (den[i][0] && u[n - i][0]) s = add(s, mul(Q(-1n), mul(den[i], u[n - i])));
  u[n] = s;
}
const t = [zero, ...u.slice(0, N)], fat = [1n];
for (let n = 1; n <= N; n++) fat.push(fat[n - 1] * BigInt(n));
const ps = [7, 11, 19, 23, 5, 13, 17, 29];
const v = (x, p) => { const P = BigInt(p); let e = 0; while (x % P === 0n) { x /= P; e++; } return e; };
const min = Object.fromEntries(ps.map(p => [p, Array(N + 1).fill(Infinity)]));
let pot = t.slice();
for (let k = 1; k <= N; k++) {
  for (let n = k; n <= N; n++) if (pot[n][0]) {
    const y = mul(pot[n], Q(fat[n]));
    for (const p of ps) min[p][n] = Math.min(min[p][n], v(y[0], p) - v(y[1], p));
  }
  if (k === N) break;
  const prox = Array(N + 1).fill(zero);
  for (let i = k; i < N; i++) if (pot[i][0]) for (let j = 1; i + j <= N; j++) if (t[j][0]) prox[i + j] = add(prox[i + j], mul(pot[i], t[j]));
  pot = prox;
}
console.log('node', process.version, '| N=' + N, '| confere t:', [1, 5, 9].map(n => t[n][0] + '/' + t[n][1]).join(' '));
for (const p of ps) {
  let cota = 0, mutante = 0;
  for (let n = 1; n <= N; n++) {
    const perda = Math.log(n) / Math.log(p) + 1;
    if (min[p][n] < n * p / (p * p - 1) - perda - 1e-9) cota++;       // so os e impares
    if (min[p][n] < n / (p - 1) - perda - 1e-9) mutante++;            // mutante: todos os e
  }
  console.log(`p=${p} ${p % 4 === 3 ? 'inerte ' : 'partido'} falhas_da_cota=${cota} | min v em n=${N}: ${min[p][N]} | n*p/(p^2-1)=${(N * p / (p * p - 1)).toFixed(2)} | falhas_do_mutante=${mutante}`);
}
