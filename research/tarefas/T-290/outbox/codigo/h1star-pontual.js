// research-meta
// id: COD-T-290-H1STAR-PONTUAL
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t290)
// criado_em: 2026-11-23
//
// PRE-REGISTRO (escrito antes da primeira execucao deste arquivo)
// Hipotese H1*: R(x) = x^(-1/2) * soma_{p <= sqrt(x)} ln p * psi(x/p), psi(u) = {u} - 1/2, tende a 0.
//   A literatura lida (Liu-Wu-Yang, arXiv 2105.10844, Prop. 4.1 eq. (4.3) com delta=0) preve |R(x)| << x^(11/24-1/2+eps) = x^(-1/24+eps).
//   O modelo de soma independente (u_p uniforme) preve rms(R) ~ sqrt(soma ln^2 p / 12) / sqrt(x) ~ x^(-1/4) (log x)^(1/2).
// Predicao: rms(R) por escala cai com expoente em x entre -1/4 e -1/24; |R| maximo de familias "ma" (quadrados, m^2+-1, m^2+-m,
//   primorial*c, lcm(1..K)*c, fatorial, 2^k, 10^k) tambem cai com a escala.
// Sucesso (apoiada): rms(R) cai monotonicamente entre as escalas (1e8 ... 8e15) com expoente log-log <= -1/24, e todas as
//   familias "ma" tem max|R| na maior escala menor que na menor.
// Morte (refutada pontualmente): alguma familia "ma" com max|R| na escala >= 1e14 maior ou igual a 0,5 * max|R| na escala 1e10 em
//   duas escalas consecutivas, OU rms(R) que nao caia de 1e10 a 8e15.
// Rigor pretendido: R1 (numerico apoiando; nao e prova). x inteiro < 2^53 (x % p exato em double).
// Ground truth impresso: pi(1e6)=78498, pi(1e7)=664579, pi(1e8)=5761455; teta(sqrt(x))/sqrt(x) -> 1.

'use strict';
function principal() {
const LIM = 1e8;
function crivo(n) {
  const c = new Uint8Array(n + 1);
  const ps = [];
  for (let i = 2; i <= n; i++) {
    if (!c[i]) { ps.push(i); if (i * i <= n) for (let j = i * i; j <= n; j += i) c[j] = 1; }
  }
  return ps;
}
const t0 = Date.now();
const P = Float64Array.from(crivo(LIM));
const LN = Float64Array.from(P, Math.log);
function pi(n) { let lo = 0, hi = P.length; while (lo < hi) { const m = (lo + hi) >> 1; if (P[m] <= n) lo = m + 1; else hi = m; } return lo; }
console.log('GROUND TRUTH pi(1e6)=' + pi(1e6) + ' (78498) pi(1e7)=' + pi(1e7) + ' (664579) pi(1e8)=' + pi(1e8) + ' (5761455)');
if (pi(1e6) !== 78498 || pi(1e7) !== 664579 || pi(1e8) !== 5761455) { console.log('FALHOU ground truth'); process.exit(1); }
// prefixo de ln p
const CUM = new Float64Array(P.length + 1);
for (let i = 0; i < P.length; i++) CUM[i + 1] = CUM[i] + LN[i];
const CUM2 = new Float64Array(P.length + 1);
for (let i = 0; i < P.length; i++) CUM2[i + 1] = CUM2[i] + LN[i] * LN[i];

function S(x) { // soma ln p psi(x/p), p<=sqrt(x); x inteiro seguro
  const y = Math.floor(Math.sqrt(x));
  const k = pi(y); let s = 0;
  for (let i = 0; i < k; i++) { const p = P[i]; s += LN[i] * ((x % p) / p - 0.5); }
  return { s, k, y };
}
function R(x) { const r = S(x); return r.s / Math.sqrt(x); }
// teta(sqrt x)/sqrt x
{ const x = 8e15, k = pi(Math.floor(Math.sqrt(x))); console.log('teta(sqrt(8e15))/sqrt(8e15) = ' + (CUM[k] / Math.sqrt(x)).toFixed(6)); }

// RNG determinista (xorshift32 / mulberry32)
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mulberry(20261123);
const MAXX = 9007199254740991;
function randX(lo, hi) { return Math.floor(lo + rnd() * (hi - lo)); }

const escalas = [1e8, 1e10, 1e12, 1e13, 1e14, 1e15, 4e15, 8e15];
const NS = { 1e8: 4000, 1e10: 3000, 1e12: 2000, 1e13: 1000, 1e14: 600, 1e15: 300, 4e15: 150, 8e15: 120 };
console.log('\nTABELA A: R(x) para x inteiro aleatorio em [X, 1.1X) (seed 20261123); null = sqrt(soma ln^2 p /12)/sqrt(x) (soma de u iid)');
console.log('X\tn\tmedia\trms\tmax|R|\tnull_rms\trms/null\tx^(1/4)*rms');
const linhasA = [];
for (const X of escalas) {
  const n = NS[X]; let m = 0, q = 0, mx = 0;
  const xs = [];
  for (let i = 0; i < n; i++) { const x = randX(X, Math.min(1.1 * X, 8.8e15)); const r = R(x); xs.push(r); m += r; q += r * r; if (Math.abs(r) > mx) mx = Math.abs(r); }
  m /= n; const rms = Math.sqrt(q / n);
  const k = pi(Math.floor(Math.sqrt(X * 1.05)));
  const nullrms = Math.sqrt(CUM2[k] / 12) / Math.sqrt(X * 1.05);
  linhasA.push({ X, rms, mx });
  console.log([X.toExponential(0), n, m.toExponential(2), rms.toExponential(3), mx.toExponential(3), nullrms.toExponential(3), (rms / nullrms).toFixed(3), (Math.pow(X, .25) * rms).toFixed(3)].join('\t'));
}
// expoente log-log
{
  const xs = linhasA.map(l => Math.log(l.X)), ys = linhasA.map(l => Math.log(l.rms));
  const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let num = 0, den = 0; for (let i = 0; i < n; i++) { num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) ** 2; }
  console.log('expoente OLS de rms(R) em x: ' + (num / den).toFixed(4) + '  (previsto: <= -1/24 = -0.0417 (teorema); modelo iid ~ -0.25 mais log)');
  const ys2 = linhasA.map(l => Math.log(l.mx)); const my2 = ys2.reduce((a, b) => a + b) / n; num = 0; for (let i = 0; i < n; i++) num += (xs[i] - mx) * (ys2[i] - my2);
  console.log('expoente OLS de max|R| em x: ' + (num / den).toFixed(4));
}

// Nulo simulado: 20 sementes em X=1e14 (mesmos primos, pesos, u uniforme)
{
  const X = 1e14, k = pi(Math.floor(Math.sqrt(X))); const rs = [];
  for (let sd = 0; sd < 20; sd++) { const g = mulberry(1000 + sd); const ss = []; for (let t = 0; t < 40; t++) { let s = 0; for (let i = 0; i < k; i++) s += LN[i] * (g() - 0.5); ss.push(s / Math.sqrt(X)); } rs.push(Math.sqrt(ss.reduce((a, b) => a + b * b, 0) / ss.length)); }
  const mu = rs.reduce((a, b) => a + b) / 20, sdv = Math.sqrt(rs.reduce((a, b) => a + (b - mu) ** 2, 0) / 19);
  console.log('\nNULO SIMULADO (u_p iid, 20 sementes x 40 realizacoes, X=1e14): rms medio ' + mu.toExponential(3) + ' dp ' + sdv.toExponential(2) + ' min ' + Math.min(...rs).toExponential(3) + ' max ' + Math.max(...rs).toExponential(3));
}

// Famílias "más"
console.log('\nTABELA B: familias de x "maus": max|R| e R por escala (x inteiro seguro)');
function fam(nome, gerador) {
  const out = [];
  for (const X of [1e10, 1e12, 1e14, 1e15, 8e15]) {
    const xs = gerador(X).filter(v => v >= 1e6 && v <= 9e15 && Number.isSafeInteger(v));
    if (!xs.length) { out.push('--'); continue; }
    let mx = 0, rm = 0; for (const x of xs) { const r = R(x); if (Math.abs(r) > mx) mx = Math.abs(r); rm += r * r; }
    out.push('n=' + xs.length + ' max=' + mx.toExponential(2) + ' rms=' + Math.sqrt(rm / xs.length).toExponential(2));
  }
  console.log(nome.padEnd(34) + out.join(' | '));
}
const rs = (X, m) => { const r = Math.floor(Math.sqrt(X)); const a = []; for (let i = 0; i < m; i++) a.push(r - Math.floor(m / 2) + i); return a; };
fam('quadrados m^2', X => rs(X, 40).map(m => m * m));
fam('m^2-1', X => rs(X, 40).map(m => m * m - 1));
fam('m^2+1', X => rs(X, 40).map(m => m * m + 1));
fam('m^2+m', X => rs(X, 40).map(m => m * m + m));
fam('m^2-m', X => rs(X, 40).map(m => m * m - m));
fam('m(m+2)=(m+1)^2-1 e m^2+2m', X => rs(X, 40).map(m => m * m + 2 * m));
fam('primorial*c (c=1..40)', X => { let pr = 1; for (const p of [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]) { if (pr * p > X) break; pr *= p; } return Array.from({ length: 40 }, (_, i) => pr * (i + 1)); });
fam('lcm(1..K)*c (c=1..40)', X => { let l = 1; const g = (a, b) => b ? g(b, a % b) : a; for (let k = 2; k < 60; k++) { const nl = l / g(l, k) * k; if (nl > X) break; l = nl; } return Array.from({ length: 40 }, (_, i) => l * (i + 1)); });
fam('fatoriais n! e n!+-1', X => { let f = 1, o = []; for (let n = 2; n < 20; n++) { f *= n; if (f <= X * 1.0001 && f > X / 200) o.push(f, f - 1, f + 1); } return o; });
fam('2^k, 2^k+-1, 10^k', X => { const o = []; for (let k = 20; k < 53; k++) { const v = 2 ** k; if (v <= X * 2 && v > X / 8) o.push(v, v - 1, v + 1); } for (let k = 6; k < 16; k++) { const v = 10 ** k; if (v <= X * 2 && v > X / 8) o.push(v, v - 1, v + 1); } return o; });
fam('p*q, p,q ~ sqrt(X) (semiprimos)', X => { const y = Math.floor(Math.sqrt(X)); const k = pi(y); const o = []; for (let i = 0; i < 40; i++) { const a = P[k - 1 - i], b = P[k - 1 - ((i * 7) % 40)]; o.push(a * b); } return o; });
fam('multiplo de todo p<=1e3 nao', X => { // x = c * 2^a 3^b 5^c 7^d ... grande: x = c * 720720 (=lcm(1..16))
  return Array.from({ length: 40 }, (_, i) => 720720 * (Math.floor(X / 720720 / 41) + i)); });
console.log('\nTempo (parede, uma execucao): ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s');
}
if (require.main === module) principal();
module.exports = { principal };
