'use strict';
// Passo 3 (parte em escala do lab) de T-324: A~ = (D+1) I - J, a matriz do no theta de um grafo COMPLETO (M = J, diag 1, t = D+1),
// cujo autovalor minimo e EXATO: lambda_min(A~) = D + 1 - n (autovetor 1/sqrt(n)), D = diagonal de A~ (binary64).
// Para n em {50, 200, 771, 809} acha por bissecao a menor diagonal D = (n-1) + k ulp para a qual choleskyOk (verbatim) devolve true,
// e confere, em racional exato, lambda_min >= -B (B da Proposicao com tr = n D e max l_jj do fator calculado).
// Uso: node teste-grafo-completo.js <theta-escala.js> <extrair-declaracao-js.js>
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fs = require('fs'), path = require('path');
const { extrairDeclaracaoJs } = require(path.resolve(process.argv[3]));
const txt = extrairDeclaracaoJs(fs.readFileSync(process.argv[2], 'utf8'), 'choleskyOk');
const choleskyOk = new Function(txt + '\nreturn choleskyOk;')();
const fator = new Function(txt.replace('return true;', 'return A;') + '\nreturn choleskyOk;')();
const dv = new DataView(new ArrayBuffer(8));
function exato(x) { dv.setFloat64(0, x); const b = dv.getBigUint64(0), ex = Number((b >> 52n) & 0x7ffn), fr = b & ((1n << 52n) - 1n), m = ex ? fr | (1n << 52n) : fr, e = (ex || 1) - 1075; return e >= 0 ? { n: m << BigInt(e), d: 1n } : { n: m, d: 1n << BigInt(-e) }; }
const P = (a, b) => ({ n: a.n * b.n, d: a.d * b.d }), S = (a, b) => ({ n: a.n * b.d + b.n * a.d, d: a.d * b.d }), Sub = (a, b) => ({ n: a.n * b.d - b.n * a.d, d: a.d * b.d });
const cmp = (a, b) => { const v = a.n * b.d - b.n * a.d; return v < 0n ? -1 : v > 0n ? 1 : 0; };
const pw = (a, k) => ({ n: a.n ** BigInt(k), d: a.d ** BigInt(k) });
const apr = a => { const e = a.n.toString(2).length - a.d.toString(2).length, sh = 60 - e, q = sh >= 0 ? (a.n << BigInt(sh)) / a.d : a.n / (a.d << BigInt(-sh)); return Number(q) * 2 ** (-sh); };
function cotaB(n, D, lmx) {
  const one = { n: 1n, d: 1n }, u = { n: 1n, d: 1n << 53n }, X = pw({ n: 1n << 53n, d: (1n << 53n) - 1n }, n + 2), eps = Sub(X, one), N = { n: BigInt(n), d: 1n }, mu = { n: 1n, d: 1n << 1075n };
  const t1 = S(P(N, exato(D)), P(P({ n: BigInt(n * n), d: 1n }, mu), X)), t2 = P(P(P(N, X), mu), S(N, exato(lmx)));
  return S(P(P(eps, X), t1), t2);
}
const ulp = x => { dv.setFloat64(0, x); dv.setBigUint64(0, dv.getBigUint64(0) + 1n); return dv.getFloat64(0) - x; };
let falhou = false;
for (const n of [50, 200, 771, 809]) {
  const monta = D => { const M = new Float64Array(n * n).fill(1); for (let i = 0; i < n; i++) M[i * n + i] = -D; return M; }; // A = -M: diag D, fora -1; t = 0
  const base = n - 1, u1 = ulp(base); let lo = -400, hi = 400; // k em ulps de n-1
  const ok = k => choleskyOk(monta(base + k * u1), n, 0);
  if (ok(lo) || !ok(hi)) { console.log(`n=${n}: faixa de bissecao nao contem a fronteira`); falhou = true; continue; }
  while (hi - lo > 1) { const mid = Math.floor((lo + hi) / 2); if (ok(mid)) hi = mid; else lo = mid; }
  for (const k of [hi, hi + 1, hi + 20]) {
    const D = base + k * u1, A = fator(monta(D), n, 0); let mx = 0; for (let j = 0; j < n; j++) mx = Math.max(mx, A[j * n + j]);
    const lam = Sub(Sub({ n: exato(D).n, d: exato(D).d }, { n: BigInt(n), d: 1n }), { n: -1n, d: 1n }); // D + 1 - n exato
    const B = cotaB(n, D, mx), ok2 = cmp(lam, { n: -B.n, d: B.d }) >= 0;
    if (!ok2) falhou = true;
    console.log(`n=${n} k=${k} (D=(n-1)+k ulp): choleskyOk=true; lambda_min exato=D+1-n=${apr(lam).toExponential(4)}; B=${apr(B).toExponential(4)}; -lambda_min/B=${(apr({ n: -lam.n, d: lam.d }) / apr(B)).toExponential(3)}; ${ok2 ? 'lambda_min >= -B' : 'VIOLA'}${k === hi ? '  [menor D com Cholesky completa]' : ''}`);
  }
  console.log(`  n=${n}: k=${hi - 1} (um ulp abaixo): choleskyOk=false`);
}
console.log('Node ' + process.version); console.log(falhou ? 'FALHA' : 'SEM VIOLACAO'); process.exitCode = falhou ? 1 : 0;
}
module.exports = { main };
if (require.main === module) main();
