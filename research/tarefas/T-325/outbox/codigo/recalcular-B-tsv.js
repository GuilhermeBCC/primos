// research-meta
// id: research.tarefas.T-325.outbox.codigo.recalcular-b-tsv
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
//
// T-325, passo 3. Cota B da Proposicao (rascunho do lab §2) sobre o m e o a REAIS de cada no theta do TSV (nao o sintetico de T-324).
//   B(n, d) = eps*X*(tr + n^2 mu X) + n*X*mu*(n + lmax),  X = (1-u)^-n (1-s)^-2, eps = X-1, tr = n*d, lmax = (Y+1)/2, Y = X(d + n mu X),
//   u = s = 2^-53, mu = 2^-1075, d = fl(-1 + t), t = L - 1e-6*L em double, L = a+1 (a diagonal de A~ em choleskyOk, A = -M, A[jj] += t).
// Aritmetica racional exata em BigInt. B depende so de (n, a): calcula-se por par (m, a) distinto presente nos nos theta e confere-se
// folga/B em CADA par, com folga = L - (d + 1). Uso: LAB=<lab> node recalcular-B-tsv.js
'use strict';
function main() {
const fs = require('fs'), path = require('path');
const LAB = process.env.LAB || path.join(__dirname, '..', '..', '..', '..', 'labs', 'clique-maximo-espacos');
const linhas = fs.readFileSync(path.join(LAB, 'experimentos', 'arvore-c1000', 'rodada-alvo115.tsv'), 'utf8').split(/\r?\n/).filter(l => l.length);
const frac = (n, d = 1n) => ({ n, d }), plus = (a, b) => frac(a.n * b.d + b.n * a.d, a.d * b.d), minus = (a, b) => frac(a.n * b.d - b.n * a.d, a.d * b.d), times = (a, b) => frac(a.n * b.n, a.d * b.d);
const potr = (a, k) => frac(a.n ** BigInt(k), a.d ** BigInt(k)), inv = x => frac(x.d, x.n);
const aprox = a => { const e = a.n.toString(2).length - a.d.toString(2).length; const sh = 60 - e; const q = sh >= 0 ? (a.n << BigInt(sh)) / a.d : a.n / (a.d << BigInt(-sh)); return Number(q) * 2 ** (-sh); };
const dv = new DataView(new ArrayBuffer(8));
function exato(x) { dv.setFloat64(0, x); const b = dv.getBigUint64(0), ex = Number((b >> 52n) & 0x7ffn), fr = b & ((1n << 52n) - 1n), m = ex ? fr | (1n << 52n) : fr, e = (ex || 1) - 1075; const v = e >= 0 ? frac(m << BigInt(e)) : frac(m, 1n << BigInt(-e)); return b >> 63n ? frac(-v.n, v.d) : v; }
const dois = e => (e >= 0 ? frac(1n << BigInt(e)) : frac(1n, 1n << BigInt(-e)));
function B(n, d) {
  const u = dois(-53), s = dois(-53), um = frac(1n), mu = dois(-1075), N = frac(BigInt(n));
  const X = times(potr(inv(minus(um, u)), n), potr(inv(minus(um, s)), 2));
  const eps = minus(X, um), Y = times(X, plus(d, times(times(N, mu), X))), lmax = times(plus(Y, um), frac(1n, 2n));
  return plus(times(times(eps, X), plus(times(N, d), times(times(times(N, N), mu), X))), times(times(times(N, X), mu), plus(N, lmax)));
}
const pares = new Map(), cont = {};
for (const l of linhas.slice(1)) { const c = l.split('\t'); if (c[3] !== 'theta') continue; const a = +c[2], m = +c[1]; const k = a + ':' + m; pares.set(k, (pares.get(k) || 0) + 1); cont[a] = (cont[a] || 0) + 1; }
console.log(`# nos theta lidos do TSV real: ${Object.values(cont).reduce((x, y) => x + y, 0)} | por a: ${JSON.stringify(cont)} | pares (a,m) distintos: ${pares.size}`);
for (const a of [112, 113]) {
  const L = a + 1, t = L - 1e-6 * L; let dh = -1; dh += t; const d = exato(dh), folga = minus(frac(BigInt(L)), plus(d, frac(1n)));
  let minRazao = Infinity, mMax = 0, mMin = Infinity, nPares = 0, nNaoCobre = 0, nosNaoCobre = 0, argMin = 0;
  for (const [k, nn] of pares) {
    const [aa, m] = k.split(':').map(Number); if (aa !== a) continue; nPares++; mMax = Math.max(mMax, m); mMin = Math.min(mMin, m);
    const b = B(m, d), razao = aprox(folga) / aprox(b);
    if (razao < minRazao) { minRazao = razao; argMin = m; }
    if (!(razao >= 1)) { nNaoCobre++; nosNaoCobre += nn; }
  }
  const bMax = B(mMax, d);
  console.log(`a=${a} L=${L} t=${t} d_hat=${dh} folga=L-(d_hat+1)=${aprox(folga).toExponential(6)} | pares ${nPares} (m de ${mMin} a ${mMax}) | B(m=${mMax})=${aprox(bMax).toExponential(6)} | min sobre pares de folga/B=${minRazao.toExponential(4)} em m=${argMin} | pares com folga/B<1: ${nNaoCobre} (nos: ${nosNaoCobre})`);
}
console.log('Node ' + process.version);
}
module.exports = { main };
if (require.main === module) main();
