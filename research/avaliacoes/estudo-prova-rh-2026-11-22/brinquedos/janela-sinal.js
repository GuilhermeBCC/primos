// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.janela-sinal
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// G(x) = sum_{n<=x} Lambda(n)(x/n - 1) - x log x + (1+gama) x      (Formalism.Gz, src/Formalism/StatementOC.lean)
// Formula explicita: G(x) = sum_rho x^rho/(rho(1-rho)) + log(2 pi) - sum_k x^(-2k)/(2k(2k+1))
// Se RH vale: G(x) <= c sqrt(x) + log(2 pi), com c = 2 + gama - log(4 pi).
// Uso: node janela-sinal.js <limite>
const N = Number(process.argv[2] || 1e7);
const gama = 0.5772156649015329, L2 = Math.log(2 * Math.PI), c = 2 + gama - Math.log(4 * Math.PI);

// ---- parte A: so primos, sem usar zero nenhum
const raiz = Math.floor(Math.sqrt(N)), comp = new Uint8Array(raiz + 1), base = [];
for (let i = 2; i <= raiz; i++) if (!comp[i]) { base.push(i); for (let j = i * i; j <= raiz; j += i) comp[j] = 1; }
const pot = [];
for (const p of base) for (let q = p * p; q <= N; q *= p) pot.push([q, Math.log(p)]);
pot.sort((a, b) => a[0] - b[0]); pot.push([Infinity, 0]);

let A = 0, Ac = 0, P = 0, Pc = 0; // somas de Neumaier
function soma(n, lam) {
  const v = lam / n; let t = A + v;
  Ac += Math.abs(A) >= v ? (A - t) + v : (v - t) + A; A = t;
  t = P + lam; Pc += Math.abs(P) >= lam ? (P - t) + lam : (lam - t) + P; P = t;
}
const G = (x, lx) => x * ((A - lx) + Ac + 1 + gama) - (P + Pc);

const dec = [], amostras = [], falso = 1000003, lf = Math.log(falso);
let violou = 0, pioraFolga = -Infinity, repetido = null, removido = null, prox = 10, x0 = 1, l0 = 0;
function confere(x, lx) {
  const g = G(x, lx), r = Math.sqrt(x), m = g - c * r - L2, z = (g - L2) / (c * r);
  if (m > 0) violou++;
  if (m > pioraFolga) pioraFolga = m;
  if (x >= 10) {
    const i = Math.ceil(Math.log10(x) - 1e-12) - 1, d = dec[i] || (dec[i] = { max: -Infinity, min: Infinity });
    if (z > d.max) { d.max = z; d.x = x; }
    if (z < d.min) d.min = z;
  }
  if (x >= falso) {
    const e = lf * (x / falso - 1);
    if (!repetido && m + e > 0) repetido = x;
    if (!removido && g - e - L2 < -c * r - 1) removido = x;
  }
}
// entre potencias de primo G e concava: o maximo esta na ponta ou no unico ponto critico
function trecho(x1, l1) {
  while (prox < x1 && prox <= N) { amostras.push([prox, G(prox, Math.log(prox))]); prox *= 1.02; }
  const a = A + Ac + gama;
  if (a - l0 - c / (2 * Math.sqrt(x0)) > 0 && a - l1 - c / (2 * Math.sqrt(x1)) < 0) {
    let l = Math.min(l1, Math.max(l0, a));
    l = Math.min(l1, Math.max(l0, a - c / (2 * Math.exp(l / 2))));
    confere(Math.exp(l), l);
  }
  confere(x1, l1); x0 = x1; l0 = l1;
}
confere(1, 0);
let k = 0, nPrimos = 0;
function evento(n, ln, lam) { trecho(n, ln); soma(n, lam); }
function primo(p) {
  while (pot[k][0] < p) { evento(pot[k][0], Math.log(pot[k][0]), pot[k][1]); k++; }
  const l = Math.log(p); evento(p, l, l); nPrimos++;
}
primo(2);
const S = 1 << 19, seg = new Uint8Array(S);
for (let ini = 3; ini <= N; ini += 2 * S) {
  seg.fill(0);
  const fim = Math.min(N + 1, ini + 2 * S);
  for (let b = 1; b < base.length; b++) {
    const p = base[b]; if (p * p >= fim) break;
    let m = Math.max(p * p, Math.ceil(ini / p) * p);
    if (m % 2 === 0) m += p;
    for (let j = (m - ini) / 2; j < S; j += p) seg[j] = 1;
  }
  for (let j = 0, n = ini; n < fim; j++, n += 2) if (!seg[j]) primo(n);
}
while (pot[k][0] <= N) { evento(pot[k][0], Math.log(pot[k][0]), pot[k][1]); k++; }
trecho(N, Math.log(N));

console.log('N', N, '| primos', nPrimos, '| c', c.toFixed(6), '| log2pi', L2.toFixed(6));
console.log('VIOLACOES de G <= c sqrt(x) + log2pi:', violou, '| menor folga', (-pioraFolga).toFixed(6));
dec.forEach((d, i) => console.log(`faixa 1e${i}..1e${i + 1}: usa de +${(100 * d.max).toFixed(1)}% a ${(100 * d.min).toFixed(1)}% do teto; pico em x=${d.x.toFixed(1)}`));
console.log('CONTROLE primo', falso, 'contado 2x: quebra em x=', repetido, '| removido: quebra em x=', removido);

// ---- parte B: so zeros, calculados aqui por Euler-Maclaurin
const B = [1/12, -1/720, 1/30240, -1/1209600, 1/47900160, -691/1307674368000, 1/74724249600, -3617/10670622842880000];
function Z(t) {
  const n0 = Math.ceil(t) + 20; let re = 0, im = 0;
  for (let n = 1; n < n0; n++) { const r = 1 / Math.sqrt(n), a = t * Math.log(n); re += r * Math.cos(a); im -= r * Math.sin(a); }
  const ln = Math.log(n0), h = Math.exp(-ln / 2), ur = h * Math.cos(t * ln), ui = -h * Math.sin(t * ln), den = 0.25 + t * t;
  let cr = n0 * -0.5 / den + 0.5, ci = -n0 * t / den, pr = 0.5 / n0, pi = t / n0;
  for (let j = 0; j < B.length; j++) {
    cr += B[j] * pr; ci += B[j] * pi;
    for (const q of [2 * j + 1, 2 * j + 2]) { const a = (0.5 + q) / n0, b = t / n0, v = pr * a - pi * b; pi = pr * b + pi * a; pr = v; }
  }
  re += ur * cr - ui * ci; im += ur * ci + ui * cr;
  const th = t / 2 * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 + 1 / (48 * t) + 7 / (5760 * t ** 3);
  return re * Math.cos(th) - im * Math.sin(th);
}
const T = 1000, zeros = [];
for (let t = 10, za = Z(t); t < T; t += 0.02) {
  const zb = Z(t + 0.02);
  if (za * zb < 0) {
    let a = t, b = t + 0.02, fa = za;
    for (let i = 0; i < 36; i++) { const m = (a + b) / 2, fm = Z(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } }
    zeros.push((a + b) / 2);
  }
  za = zb;
}
const esperado = T / (2 * Math.PI) * Math.log(T / (2 * Math.PI)) - T / (2 * Math.PI) + 7 / 8;
console.log('zeros ate', T, ':', zeros.length, '| formula de contagem', esperado.toFixed(2), '| primeiro', zeros[0].toFixed(6));
const cauda = c - zeros.reduce((s, g) => s + 2 / (0.25 + g * g), 0);
let pior = 0, fora = 0;
for (const [x, g] of amostras) {
  let s = 0; const lx = Math.log(x);
  for (const gz of zeros) s += 2 * Math.cos(gz * lx) / (0.25 + gz * gz);
  let triv = 0; for (let j = 1; j < 12; j++) triv += x ** (-2 * j) / (2 * j * (2 * j + 1));
  const dif = Math.abs(g - (Math.sqrt(x) * s + L2 - triv)) / (Math.sqrt(x) * cauda);
  if (dif > 1) fora++;
  pior = Math.max(pior, dif);
}
console.log('PRIMOS x ZEROS:', amostras.length, 'pontos | fora do erro permitido', fora, '| pior uso do erro', (100 * pior).toFixed(1) + '%');

// ---- parte C: controle com zero falso fora da linha, beta +- i g0 e o espelho
function par(x, b, g0) {
  const dr = b * (1 - b) + g0 * g0, di = g0 * (1 - 2 * b), a = g0 * Math.log(x);
  return 2 * x ** b * (Math.cos(a) * dr + Math.sin(a) * di) / (dr * dr + di * di);
}
for (const b of [0.6, 0.75, 0.9]) for (const g0 of [20.5, 100.5, 1000.5, 10000.5]) {
  const f = amostras.find(([x, g]) => g + par(x, b, g0) + par(x, 1 - b, g0) > c * Math.sqrt(x) + L2);
  console.log(`ZERO FALSO beta=${b} altura=${g0}:`, f ? 'pego em x=' + f[0].toExponential(2) : 'NAO pego ate N');
}
const H = 3000175332800; // altura verificada por Platt-Trudgian (arXiv:2004.09765)
for (const b of [0.51, 0.6, 0.75, 0.9, 0.99])
  console.log(`zero falso beta=${b} acima de H: so aparece com certeza perto de x=10^${(Math.log10(c * H * H) / (b - 0.5)).toFixed(0)}`);
