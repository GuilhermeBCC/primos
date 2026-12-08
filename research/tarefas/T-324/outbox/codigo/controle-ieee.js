'use strict';
// Passo 4 de T-324: controle de (E) sobre o CODIGO REAL de choleskyOk (nao so sobre a*b-c isolado).
// choleskyOk e extraido verbatim de theta-escala.js; so o "return true;" final vira "return A;" para expor o fator L.
// Cada operacao e emulada em aritmetica exata (BigInt) com arredondamento ao mais proximo, empate ao par, em duas variantes:
//   SEPARADA (norma ECMA-262: multiplica, arredonda, depois subtrai) e FUNDIDA (FMA: a*b exato, uma so rodada).
// Confere que o L do Node coincide bit a bit com a SEPARADA em todo caso, e conta em quantos casos a FUNDIDA daria outro L (poder do teste).
// So faixa normal (entradas em [2^-20, 2^20]); resultado fora da faixa normal aborta o caso e e contado.
// Uso: node controle-ieee.js <theta-escala.js> <extrair-declaracao-js.js> [semente=324] [casos=30000]
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fs = require('fs'), path = require('path');
const { extrairDeclaracaoJs } = require(path.resolve(process.argv[3]));
const txt = extrairDeclaracaoJs(fs.readFileSync(process.argv[2], 'utf8'), 'choleskyOk');
if (!txt || (txt.match(/return true;/g) || []).length !== 1) throw new Error('forma inesperada de choleskyOk');
const choleskyL = new Function(txt.replace('return true;', 'return A;') + '\nreturn choleskyOk;')();
const SEM = +(process.argv[4] || 324), CASOS = +(process.argv[5] || 30000);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(SEM);
// dyadico {m: BigInt (com sinal), e: int}: valor m*2^e
const dv = new DataView(new ArrayBuffer(8));
function dy(x) { dv.setFloat64(0, x); const b = dv.getBigUint64(0), ex = Number((b >> 52n) & 0x7ffn), fr = b & ((1n << 52n) - 1n); if (ex === 0 || ex === 0x7ff) { if (x === 0) return { m: 0n, e: 0 }; throw new Error('subnormal/inf'); } const m = fr | (1n << 52n); return { m: b >> 63n ? -m : m, e: ex - 1075 }; }
const bl = x => (x < 0n ? -x : x).toString(2).length;
function dbl(d) { if (d.m === 0n) return 0; const lo = d.e + bl(d.m) - 1; if (lo < -1022 || lo > 1023) throw new Error('fora da faixa normal'); return Number(d.m) * 2 ** d.e; } // m<2^53: exato
function alinha(a, b) { const e = Math.min(a.e, b.e); return [a.m << BigInt(a.e - e), b.m << BigInt(b.e - e), e]; }
const addx = (a, b) => { const [x, y, e] = alinha(a, b); return { m: x + y, e }; }, subx = (a, b) => addx(a, { m: -b.m, e: b.e }), mulx = (a, b) => ({ m: a.m * b.m, e: a.e + b.e });
function arred(d) { // dyadico exato -> mais proximo 53 bits, empate ao par
  if (d.m === 0n) return d; const s = d.m < 0n ? -1n : 1n, a = s * d.m, L = bl(a); if (L <= 53) return d; const sh = BigInt(L - 53), q = a >> sh, r = a - (q << sh), h = 1n << (sh - 1n);
  let m = q; if (r > h || (r === h && (q & 1n))) m = q + 1n; return { m: s * m, e: d.e + Number(sh) };
}
function divr(a, b) { // arred(a/b)
  if (a.m === 0n) return a; const s = (a.m < 0n) !== (b.m < 0n) ? -1n : 1n, am = a.m < 0n ? -a.m : a.m, bm = b.m < 0n ? -b.m : b.m, S = 120n; const num = am << S, q = num / bm, rem = num - q * bm; // a/b = (q + rem/bm) * 2^(a.e-b.e-S)
  const L = bl(q), sh = BigInt(L - 53); let m = q >> sh; const rr = q - (m << sh), h = 1n << (sh - 1n); const sticky = rem !== 0n;
  if (rr > h || (rr === h && (sticky || (m & 1n)))) m += 1n; return { m: s * m, e: a.e - b.e - Number(S) + Number(sh) };
}
function raiz(a) { // arred(sqrt(a)), a > 0
  let m = a.m, e = a.e; if (e & 1) { m <<= 1n; e -= 1; } const K = 70n, N = m << (2n * K); let r = BigInt(Math.floor(Math.sqrt(Number(N)))); // isqrt
  const isq = n => { let x = 1n << BigInt((bl(n) >> 1) + 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } }; r = isq(N);
  const exata = r * r === N, L = bl(r), sh = BigInt(L - 53); let q = r >> sh; const rr = r - (q << sh), h = 1n << (sh - 1n);
  if (rr > h || (rr === h && (!exata || (q & 1n)))) q += 1n; return { m: q, e: e / 2 - Number(K) + Number(sh) };
}
function emula(Ad, n, fundida) { // Ad: dyadicos do triangulo inferior (n x n); devolve L (dyadicos) ou null se pivo <= 0
  const A = Ad.map(r => r.slice());
  for (let j = 0; j < n; j++) {
    let d = A[j][j]; for (let k = 0; k < j; k++) d = fundida ? arred(subx(d, mulx(A[j][k], A[j][k]))) : arred(subx(d, arred(mulx(A[j][k], A[j][k]))));
    if (!(d.m > 0n)) return null; d = raiz(d); A[j][j] = d;
    for (let i = j + 1; i < n; i++) { let s = A[i][j]; for (let k = 0; k < j; k++) s = fundida ? arred(subx(s, mulx(A[i][k], A[j][k]))) : arred(subx(s, arred(mulx(A[i][k], A[j][k])))); A[i][j] = divr(s, d); }
  }
  return A;
}
const st = { casos: 0, completa: 0, falha_pivo: 0, fora_faixa: 0, igual_separada: 0, diferente_separada: 0, fundida_daria_outro_L: 0, pivo_discorda: 0 };
// aquecimento: deixa o otimizador compilar choleskyOk antes de medir
{ const W = new Float64Array(16); for (let r = 0; r < 200000; r++) { for (let i = 0; i < 16; i++) W[i] = (i % 5 === 0) ? -4 - (r & 3) : (i % 5 === 1 ? 0.25 : 0.1); choleskyL(W, 4, 0); } }
for (let c = 0; c < CASOS; c++) {
  const n = 3 + Math.floor(R() * 4), G = Array.from({ length: n }, () => Array.from({ length: n }, () => (R() - 0.5) * 2 ** Math.floor(R() * 6 - 3)));
  const A = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = 0; for (let k = 0; k < n; k++) s += G[i][k] * G[j][k]; A[i][j] = s; }
  if (R() < 0.5) for (let i = 0; i < n; i++) A[i][i] += (R() - 0.3) * 1e-3 * (R() < 0.5 ? 1 : 2 ** -20); // aproxima da fronteira
  const M = new Float64Array(n * n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) M[i * n + j] = -(j <= i ? A[i][j] : A[j][i]);
  st.casos++;
  const Ln = (() => { const out = choleskyL(M, n, 0); return out === false ? null : out; })();
  let es, ef; try { const Ad = A.map(r => r.map(dy)); es = emula(Ad, n, false); ef = emula(Ad, n, true); } catch (x) { st.fora_faixa++; continue; }
  if ((Ln === null) !== (es === null)) { st.pivo_discorda++; continue; }
  if (Ln === null) { st.falha_pivo++; continue; }
  st.completa++;
  let igual = true, igualF = true;
  try { for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { if (!Object.is(Ln[i * n + j], dbl(es[i][j]))) igual = false; if (ef === null || !Object.is(Ln[i * n + j], dbl(ef[i][j]))) igualF = false; } } catch (x) { st.fora_faixa++; continue; }
  if (igual) st.igual_separada++; else st.diferente_separada++; if (!igualF) st.fundida_daria_outro_L++;
}
console.log(`semente ${SEM}`); console.log(JSON.stringify(st)); console.log('Node ' + process.version);
const ok = st.diferente_separada === 0 && st.pivo_discorda === 0 && st.igual_separada > 0; console.log(ok ? 'CONTROLE OK: L do Node = emulacao separada (norma) em todos os casos' : 'CONTROLE FALHOU');
// controle de poder: a emulacao fundida tem de se distinguir da separada em algum caso, senao o teste nao distingue FMA
console.log(st.fundida_daria_outro_L > 0 ? 'PODER OK: a emulacao fundida difere da separada em ' + st.fundida_daria_outro_L + ' casos' : 'SEM PODER: nenhuma diferenca fundida/separada nesta amostra');
process.exitCode = ok && st.fundida_daria_outro_L > 0 ? 0 : 1;
}
module.exports = { main };
if (require.main === module) main();
