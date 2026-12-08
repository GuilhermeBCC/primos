'use strict';
// Passo 3 de T-324: teste independente de refutacao da Proposicao (rascunho sec. 2).
// Para matrizes simetricas pequenas adversariais, quando choleskyOk (extraido VERBATIM de theta-escala.js do bundle) devolve true,
// confere em aritmetica exata (BigInt) que  A~ + f*B*I  e semidefinida positiva com f = 1 (isto e, lambda_min(A~) >= -B),
// e acha por bissecao exata o menor f* tal que A~ + f*B*I >= 0 (f* = max(0, -lambda_min)/B), para medir a folga da cota.
// Uso: node teste-exato.js <theta-escala.js> <extrair-declaracao-js.js> [semente=324001] [casos=40000] [fator_B=1]
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fs = require('fs'), path = require('path');
const { extrairDeclaracaoJs } = require(path.resolve(process.argv[3]));
const fonte = fs.readFileSync(process.argv[2], 'utf8');
const textoChol = extrairDeclaracaoJs(fonte, 'choleskyOk');
if (!textoChol) throw new Error('choleskyOk nao extraido');
const choleskyOk = new Function(textoChol + '\nreturn choleskyOk;')();
// copia instrumentada (devolve o max l_jj); a booleana tem de coincidir com a de choleskyOk em TODO caso
function choleskyL(M, m, t) {
  const A = new Float64Array(m * m); for (let i = 0; i < m * m; i++) A[i] = -M[i]; for (let i = 0; i < m; i++) A[i * m + i] += t;
  let mx = 0;
  for (let j = 0; j < m; j++) {
    const oj = j * m; let d = A[oj + j]; for (let k = 0; k < j; k++) d -= A[oj + k] * A[oj + k]; if (!(d > 0)) return { ok: false }; d = Math.sqrt(d); A[oj + j] = d; if (d > mx) mx = d;
    for (let i = j + 1; i < m; i++) { const oi = i * m; let s = A[oi + j]; for (let k = 0; k < j; k++) s -= A[oi + k] * A[oj + k]; A[oi + j] = s / d; }
  }
  return { ok: true, mx };
}
const SEMENTE = +(process.argv[4] || 324001), CASOS = +(process.argv[5] || 40000), FB = +(process.argv[6] || 1);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(SEMENTE), gauss = () => { let u = 0; while (!u) u = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); };
// ---- exato ----
const dv = new DataView(new ArrayBuffer(8));
function inteiro1074(x) { // x * 2^1074, BigInt exato
  dv.setFloat64(0, x); const b = dv.getBigUint64(0), neg = b >> 63n, ex = Number((b >> 52n) & 0x7ffn), fr = b & ((1n << 52n) - 1n);
  if (ex === 0x7ff) throw new Error('nao finito'); const mant = ex === 0 ? fr : fr | (1n << 52n), e = ex === 0 ? 1 : ex;
  const v = mant << BigInt(e - 1); return neg ? -v : v;
}
function detBareiss(Mx) { // determinante inteiro exato de matriz BigInt k x k (fracao-livre, com troca de linhas)
  const k = Mx.length, A = Mx.map(r => r.slice()); let sinal = 1n, prev = 1n;
  for (let i = 0; i < k - 1; i++) {
    if (A[i][i] === 0n) { let p = -1; for (let r = i + 1; r < k; r++) if (A[r][i] !== 0n) { p = r; break; } if (p < 0) return 0n; [A[i], A[p]] = [A[p], A[i]]; sinal = -sinal; }
    for (let r = i + 1; r < k; r++) for (let c = i + 1; c < k; c++) A[r][c] = (A[r][c] * A[i][i] - A[r][i] * A[i][c]) / prev;
    prev = A[i][i];
  }
  return sinal * A[k - 1][k - 1];
}
function psd(Mx) { // todos os menores principais >= 0  <=>  semidefinida positiva
  const n = Mx.length;
  for (let mask = 1; mask < (1 << n); mask++) { const idx = []; for (let i = 0; i < n; i++) if (mask >> i & 1) idx.push(i); if (detBareiss(idx.map(i => idx.map(j => Mx[i][j]))) < 0n) return false; }
  return true;
}
const u_den = 1n << 53n; // u = 2^-53
function cotaBrac(n, trInt, lmx) { // B * 2^1074 como racional {p,q}; trInt = tr(A~)*2^1074 (BigInt); lmx = max l_jj (double) ou null -> usa so bound
  // X = (1-u)^-(n+2) = (2^53/(2^53-1))^(n+2)  (s = u)
  const e = BigInt(n + 2), Nx = u_den ** e, Dx = (u_den - 1n) ** e, N = BigInt(n);
  // trabalhar com racionais {a,b}
  const mul = (x, y) => ({ a: x.a * y.a, b: x.b * y.b }), add = (x, y) => ({ a: x.a * y.b + y.a * x.b, b: x.b * y.b });
  const X = { a: Nx, b: Dx }, eps = { a: Nx - Dx, b: Dx }, S = 1n << 1074n; // 2^1074
  const mu = { a: 1n, b: 1n << 1075n };
  const tr = { a: trInt, b: S };
  const t1 = add(tr, mul({ a: N * N, b: 1n }, mul(mu, X)));
  let lm = { a: 0n, b: 1n };
  if (lmx !== null) { const li = inteiro1074(lmx); lm = { a: li, b: S }; }
  const t2 = mul(mul({ a: N, b: 1n }, mul(X, mu)), add({ a: N, b: 1n }, lm));
  const B = add(mul(mul(eps, X), t1), t2);
  return { p: B.a * S, q: B.b }; // B*2^1074
}
function cotaBbnd(n, trInt, maxDiag) { // cota do script: max l <= (Y+1)/2, Y = X (maxDiag + n mu X)
  const e = BigInt(n + 2), Nx = u_den ** e, Dx = (u_den - 1n) ** e, S = 1n << 1074n;
  // Y = X*(maxDiag + n*mu*X)
  const md = { a: inteiro1074(maxDiag), b: S };
  const nmuX = { a: BigInt(n) * Nx, b: Dx * (1n << 1075n) };
  const inner = { a: md.a * nmuX.b + nmuX.a * md.b, b: md.b * nmuX.b };
  const Y = { a: Nx * inner.a, b: Dx * inner.b }; const lmax = { a: Y.a + Y.b, b: 2n * Y.b };
  // reutiliza cotaBrac com lmx racional: refazer aqui
  const mul = (x, y) => ({ a: x.a * y.a, b: x.b * y.b }), add = (x, y) => ({ a: x.a * y.b + y.a * x.b, b: x.b * y.b });
  const X = { a: Nx, b: Dx }, eps = { a: Nx - Dx, b: Dx }, N = BigInt(n), mu = { a: 1n, b: 1n << 1075n };
  const t1 = add({ a: trInt, b: S }, mul({ a: N * N, b: 1n }, mul(mu, X)));
  const t2 = mul(mul({ a: N, b: 1n }, mul(X, mu)), add({ a: N, b: 1n }, lmax));
  const B = add(mul(mul(eps, X), t1), t2); return { p: B.a * S, q: B.b };
}
function matrizComFB(N, B, k, m) { // q*N + (k/2^m)*p*I  -> inteira: (q*2^m)*N + k*p*I
  const n = N.length, esc = B.q << BigInt(m);
  return N.map((r, i) => r.map((v, j) => esc * v + (i === j ? BigInt(k) * B.p : 0n)));
}
function fstar(N, B) { // menor f em [0, 2^-0] (dyadic, 16 passos) tal que N + f B I >= 0 ; devolve intervalo [lo,hi] de f*; f*=0 se N>=0
  const m = 16; let lo = 0, hi = 2 ** m; // f = k/2^m, k in [0, 2^m*2]
  hi = 2 << m;
  if (psd(matrizComFB(N, B, 0, m))) return { lo: 0, hi: 0 };
  if (!psd(matrizComFB(N, B, hi, m))) return { lo: 2, hi: Infinity };
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (psd(matrizComFB(N, B, mid, m))) hi = mid; else lo = mid; }
  return { lo: lo / 2 ** m, hi: hi / 2 ** m };
}
// ---- geradores adversariais (rascunho: entradas do triangulo inferior; superior preenchido simetrico, ou lixo na variante) ----
const escala = () => { const c = R(); return c < 0.5 ? 0 : c < 0.7 ? Math.floor(R() * 40 - 20) : c < 0.85 ? Math.floor(R() * 1000 - 520) : Math.floor(R() * 1000 - 500); };
const ulp = x => { dv.setFloat64(0, Math.abs(x)); dv.setBigUint64(0, dv.getBigUint64(0) + 1n); return dv.getFloat64(0) - Math.abs(x); };
function gramLike(n, rank, esc) { // A = fl(D G G^T D), G n x rank gaussiana, D = 2^e_i diag
  const e = Array.from({ length: n }, () => esc ? escala() : 0); const G = Array.from({ length: n }, () => Array.from({ length: rank }, () => gauss()));
  const A = Array.from({ length: n }, () => new Float64Array(n));
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = 0; for (let k = 0; k < rank; k++) s += G[i][k] * G[j][k]; s = s * 2 ** Math.max(-1000, Math.min(1000, e[i])) ; s = s * 2 ** Math.max(-1000, Math.min(1000, e[j])); A[i][j] = s; }
  return A; // so triangulo inferior
}
function familia(f, n) {
  let A;
  if (f === 0) A = gramLike(n, Math.max(1, n - 1 - Math.floor(R() * 2)), false);            // quase singular, escala unitaria
  else if (f === 1) A = gramLike(n, Math.max(1, n - 1 - Math.floor(R() * 2)), true);        // quase singular, escalas extremas
  else if (f === 2) A = gramLike(n, Math.max(1, Math.floor(R() * n)), true);                // posto baixo, escalas extremas
  else if (f === 3) { // formato do lab: diag d, fora -1 ; d perto de n-1 (lambda_min = d+1-n)
    A = Array.from({ length: n }, () => new Float64Array(n)); const d = (n - 1) + Math.floor(R() * 9 - 4) * 2 ** -52 * (n - 1) + (R() < 0.5 ? 0 : (R() - 0.5) * 2 ** -40);
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) A[i][j] = -1; A[i][i] = d; }
  } else if (f === 4) { // formato do lab com arestas/nao-arestas e entradas livres em [0,1]
    A = Array.from({ length: n }, () => new Float64Array(n)); for (let i = 0; i < n; i++) { A[i][i] = n - 1 + (R() < 0.5 ? -1 : 1) * R() * 1e-6; for (let j = 0; j < i; j++) A[i][j] = R() < 0.6 ? -1 : -R(); }
  } else { // Gram + perturbacao relativa pequena em entradas aleatorias
    A = gramLike(n, n, true); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) if (R() < 0.3) A[i][j] *= 1 + (R() - 0.5) * 2 ** -50;
  }
  // empurra a diagonal ate a fronteira: subtrai k ulps (k in -2..6) da diagonal em parte dos casos
  if (R() < 0.7) for (let i = 0; i < n; i++) { const k = Math.floor(R() * 9 - 2); const v = A[i][i]; A[i][i] = v - k * ulp(v); }
  return A;
}
const stats = { casos: 0, true: 0, false: 0, porFam: {}, violacoes: 0, violBnd: 0, maxFstar: 0, maxFstarCaso: null, subnormais: 0, quadradosSubnormais: 0, grandes: 0, bool_discord: 0, lixo_discord: 0, nMax: 0 };
const hist = new Array(12).fill(0); // histograma de f* (so true): [0],(0,.001],(.001,.01],(.01,.1],(.1,.25],(.25,.5],(.5,1],(1,..)
const NMAX = 7;
for (let c = 0; c < CASOS; c++) {
  const n = 2 + Math.floor(R() * (NMAX - 1)), fam = Math.floor(R() * 6), A = familia(fam, n);
  const M = new Float64Array(n * n), Mlixo = new Float64Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = j <= i ? A[i][j] : A[j][i]; M[i * n + j] = -v; Mlixo[i * n + j] = j <= i ? -v : (R() < 0.5 ? 1e300 : -3.7); }
  stats.casos++;
  const ok = choleskyOk(M, n, 0), ob = choleskyL(M, n, 0), ok2 = choleskyOk(Mlixo, n, 0);
  if (ok !== ob.ok) stats.bool_discord++; if (ok !== ok2) stats.lixo_discord++;
  const F = stats.porFam[fam] || (stats.porFam[fam] = { true: 0, false: 0 }); 
  if (!ok) { stats.false++; F.false++; continue; }
  stats.true++; F.true++; stats.nMax = Math.max(stats.nMax, n);
  const N = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => inteiro1074(j <= i ? A[i][j] : A[j][i])));
  let trInt = 0n, maxDiag = 0; for (let i = 0; i < n; i++) { trInt += N[i][i]; maxDiag = Math.max(maxDiag, A[i][i]); }
  { let mn = Infinity, mxv = 0; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { const v = Math.abs(A[i][j]); if (v > 0) mn = Math.min(mn, v); mxv = Math.max(mxv, v); } if (mn < 2 ** -1022) stats.subnormais++; if (mn < 2 ** -511) stats.quadradosSubnormais++; if (mxv > 2 ** 500) stats.grandes++; }
  const B = cotaBrac(n, trInt, ob.mx), Bb = cotaBbnd(n, trInt, maxDiag);
  // criterio da tarefa: A~ + B I >= 0 (fator FB aplicado a B para provar que o teste tem dentes: com FB<1 deve haver violacoes)
  const pB = { p: B.p * BigInt(Math.round(FB * 1e6)), q: B.q * 1000000n }, pBb = { p: Bb.p * BigInt(Math.round(FB * 1e6)), q: Bb.q * 1000000n };
  if (!psd(matrizComFB(N, pB, 1, 0))) { stats.violacoes++; if (stats.violacoes <= 3) console.log('VIOLACAO (B real) caso', c, 'n', n, 'fam', fam, JSON.stringify([...A].map(r => [...r]))); }
  if (!psd(matrizComFB(N, pBb, 1, 0))) stats.violBnd++;
  const fs_ = fstar(N, B); const hi = fs_.hi; const k = hi === 0 ? 0 : hi <= 0.001 ? 1 : hi <= 0.01 ? 2 : hi <= 0.1 ? 3 : hi <= 0.25 ? 4 : hi <= 0.5 ? 5 : hi <= 1 ? 6 : 7; hist[k]++;
  if (hi > stats.maxFstar) { stats.maxFstar = hi; stats.maxFstarCaso = { c, n, fam }; }
}
console.log(`semente ${SEMENTE} casos ${CASOS} fator_B ${FB}`);
console.log(JSON.stringify(stats));
console.log('histograma de f*=max(0,-lambda_min)/B entre os casos choleskyOk=true (limite superior da bissecao de 16 bits): f*=0:', hist[0], '| (0,1e-3]:', hist[1], '| (1e-3,1e-2]:', hist[2], '| (1e-2,.1]:', hist[3], '| (.1,.25]:', hist[4], '| (.25,.5]:', hist[5], '| (.5,1]:', hist[6], '| >1:', hist[7]);
console.log(stats.violacoes === 0 ? 'SEM VIOLACAO da cota B (lambda_min >= -B) em ' + stats.true + ' casos com choleskyOk=true' : 'VIOLACOES: ' + stats.violacoes);
console.log('Node ' + process.version);
process.exitCode = stats.violacoes === 0 ? 0 : 1;
}
module.exports = { main };
if (require.main === module) main();
