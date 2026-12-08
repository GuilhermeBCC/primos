// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cholesky-ieee-cota
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
// Confere, em racional exato (BigInt), o corolário de cholesky-ieee-sem-higham-2026-12-07.md §2 para os nós theta
// da rodada de arvore-c1000.js: para cada nível a que aparece com status theta no TSV, com n = maior |S| do nível,
//   - refaz t̂ = fl(L − fl(1e-6·L)) e d̂ = fl(−1 + t̂) como choleskyOk faz, com L = a + 1;
//   - calcula a cota B da Proposição (s = u = 2^-53, μ = 2^-1075) como racional exato, com
//     X = (1−u)^-n (1−s)^-2, ε = X − 1, tr Ã = n·d̂, Y = X(d̂ + nμX), max l̂_jj ≤ (Y + 1)/2,
//     B = εX(tr Ã + n²μX) + nXμ(n + (Y + 1)/2);
//   - exige folga = L − (d̂ + 1) > B, e acha o maior s = 2^-k para o qual a folga ainda cobre B.
// Controles do ambiente (não são prova, são conferência da hipótese (E)):
//   - Math.sqrt arredonda certo numa amostra (conferido em racional exato contra os vizinhos binary64);
//   - a·b − c não é contraído em FMA, nem depois de o laço esquentar no compilador otimizador.
// Uso, da pasta experimentos/:  node cholesky-ieee-cota.js [tsv] [amostrasSqrt=200000]
'use strict';
// corpo embrulhado em main() por exigencia do portao CODIGO_SEM_INTERFACE (tarefas.js); a logica abaixo e a original
function main() {
const fs = require('fs');
const path = require('path');

// ---------- racionais exatos ----------
// sem reduzir por mdc: com milhares de bits o mdc domina o tempo, e as comparações não precisam de forma reduzida
const R = (n, d = 1n) => (d < 0n ? { n: -n, d: -d } : { n, d });
const add = (x, y) => R(x.n * y.d + y.n * x.d, x.d * y.d);
const sub = (x, y) => R(x.n * y.d - y.n * x.d, x.d * y.d);
const mul = (x, y) => R(x.n * y.n, x.d * y.d);
const div = (x, y) => R(x.n * y.d, x.d * y.n);
const cmp = (x, y) => { const v = x.n * y.d - y.n * x.d; return v < 0n ? -1 : v > 0n ? 1 : 0; };
const pow = (x, k) => R(x.n ** BigInt(k), x.d ** BigInt(k));
const pot2 = e => (e >= 0 ? R(1n << BigInt(e)) : R(1n, 1n << BigInt(-e)));
const comoNum = x => { // aproximação só para imprimir
  const nb = x.n.toString(2).length - x.d.toString(2).length, sh = 60 - nb;
  const q = sh >= 0 ? (x.n << BigInt(sh)) / x.d : x.n / (x.d << BigInt(-sh));
  return Number(q) * 2 ** (-sh);
};

// binary64 → racional exato
const dv = new DataView(new ArrayBuffer(8));
function exato(x) {
  if (!Number.isFinite(x)) throw new Error('não finito');
  dv.setFloat64(0, x); const bits = dv.getBigUint64(0);
  const sinal = bits >> 63n ? -1n : 1n, ex = Number((bits >> 52n) & 0x7ffn), fr = bits & ((1n << 52n) - 1n);
  const mant = ex === 0 ? fr : fr | (1n << 52n), e = (ex === 0 ? 1 : ex) - 1075;
  return mul(R(sinal * mant), pot2(e));
}
function vizinho(x, passo) { dv.setFloat64(0, x); dv.setBigUint64(0, dv.getBigUint64(0) + BigInt(passo)); return dv.getFloat64(0); }

// ---------- níveis theta no TSV ----------
const tsv = process.argv[2] || path.join(__dirname, 'arvore-c1000', 'rodada-alvo115.tsv');
const amostras = +(process.argv[3] || 200000);
const linhas = fs.readFileSync(tsv, 'utf8').trim().split(/\r?\n/);
const cab = linhas[0].split('\t'), iM = cab.indexOf('m'), iA = cab.indexOf('a'), iS = cab.indexOf('status');
const niveis = new Map();
for (const l of linhas.slice(1)) { const c = l.split('\t'); if (c[iS] !== 'theta') continue; const a = +c[iA], m = +c[iM]; const v = niveis.get(a) || { n: 0, nos: 0 }; v.n = Math.max(v.n, m); v.nos++; niveis.set(a, v); }
console.log(`TSV ${path.basename(tsv)}: ${linhas.length - 1} linhas; nós theta por nível a: ${[...niveis].map(([a, v]) => `a=${a}: ${v.nos} nós, maior |S| ${v.n}`).join('; ')}`);

const u = pot2(-53), mu = pot2(-1075), um = R(1n);
function cotaB(n, d, s) {
  const X = mul(pow(div(um, sub(um, u)), n), pow(div(um, sub(um, s)), 2));
  const eps = sub(X, um), N = R(BigInt(n));
  const tr = mul(N, d);
  const Y = mul(X, add(d, mul(mul(N, mu), X)));
  const lmax = div(add(Y, um), R(2n));
  return add(mul(mul(eps, X), add(tr, mul(mul(mul(N, N), mu), X))), mul(mul(mul(N, X), mu), add(N, lmax)));
}

let tudoOk = true;
for (const [a, v] of [...niveis].sort((p, q) => p[0] - q[0])) {
  const L = a + 1;
  const t = L - 1e-6 * L;            // como em theta-escala.js l. 199 e 202
  let A = -1; A += t;                 // como em choleskyOk: A[i] = −M[i], depois A[ii] += t
  const d = exato(A), folga = sub(R(BigInt(L)), add(d, um));
  const B = cotaB(v.n, d, u), ok = cmp(B, folga) < 0;
  if (!ok) tudoOk = false;
  let kMin = null; // menor k (maior s = 2^-k) com B(s) < folga
  for (let k = 53; k >= 2; k--) { if (cmp(cotaB(v.n, d, pot2(-k)), folga) < 0) kMin = k; else break; }
  console.log(`NIVEL a=${a} L=${L} n=${v.n}: t̂=${t} d̂=${A} folga L−(d̂+1)=${comoNum(folga).toExponential(6)} B(s=2^-53)=${comoNum(B).toExponential(6)} razão folga/B=${(comoNum(folga) / comoNum(B)).toExponential(4)} ${ok ? 'OK' : 'FALHA'} | maior s=2^-k que ainda cobre: k=${kMin}`);
}

// ---------- controle: Math.sqrt arredonda certo ----------
function rngf(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const sorteio = rngf(20261208);
let ruins = 0, testados = 0;
function confereSqrt(x) {
  const r = Math.sqrt(x), X = exato(x), rr = exato(r);
  const lo = div(add(rr, exato(vizinho(r, -1))), R(2n)), hi = div(add(rr, exato(vizinho(r, 1))), R(2n));
  testados++; if (cmp(mul(lo, lo), X) > 0 || cmp(X, mul(hi, hi)) > 0) ruins++;
}
for (let i = 0; i < amostras; i++) { const e = Math.floor(sorteio() * 90) - 70; confereSqrt((1 + sorteio()) * 2 ** e); }
for (const x of [2, 3, 113.999886, 1e-300, 5e-324, 1.7976931348623157e308, 0.5, 2 ** -1022]) confereSqrt(x);
console.log(`SQRT ${testados} valores (expoente de -70 a 19, mais 8 bordas; semente 20261208): ${ruins} fora do arredondamento correto`);

// ---------- controle: sem contração em FMA ----------
// a·b = 1 − 2^-54 exato, que arredonda para 1 (empate, par); separado dá a·b − 1 = 0, fundido daria −2^-54.
function fms(a, b, c) { return a * b - c; }
const a0 = 1 + 2 ** -27, b0 = 1 - 2 ** -27;
let fundidos = 0; for (let i = 0; i < 5e6; i++) if (fms(a0, b0, 1) !== 0) fundidos++;
console.log(`FMA 5e6 chamadas quentes de a·b − c: ${fundidos} resultados fundidos (esperado 0); primeira chamada ${fms(a0, b0, 1)}`);
console.log(`Node ${process.version}`);
console.log(tudoOk && ruins === 0 && fundidos === 0 ? 'RESULTADO OK: a folga cobre B em todo nível, e os controles passaram' : 'RESULTADO FALHA');
process.exitCode = tudoOk && ruins === 0 && fundidos === 0 ? 0 : 1;
}
module.exports = { main };
if (require.main === module) main();
