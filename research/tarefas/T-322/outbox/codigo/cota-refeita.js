// research-meta
// id: research.tarefas.T-322.outbox.codigo.cota-refeita
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// T-322, passo (2). Tres medicoes sobre o que a leitura do teorema cobre, sem rodar a arvore e sem reexecutar nos:
//  (A) refaz a cota a priori de T-320 em forma fechada para todo par (m, a) de interesse e confere o maximo;
//  (B) confere que choleskyOk (forma produto-escalar, k crescente) e a forma de atualizacao sucessiva (a que a fonte
//      secundaria lida analisa) dao L bit a bit igual e o mesmo passa/falha, em matrizes aleatorias com a estrutura de M;
//  (C) confere, em aritmetica EXATA (BigInt), o enunciado componente a componente |L L^T - A| <= gama_{m+1} |L||L|^T
//      na saida de choleskyOk, em matrizes aleatorias com a estrutura de M e t perto do limiar. Isto e consistencia
//      empirica do enunciado em instancias, NAO prova do teorema.
// Uso: THETA=<caminho de theta-escala.js> node cota-refeita.js
'use strict';
function main() {
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const THETA = process.env.THETA || path.join(process.cwd(), 'research', 'labs', 'clique-maximo-espacos', 'experimentos', 'theta-escala.js');
const SHA_ESPERADO = '44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac';
const sha = crypto.createHash('sha256').update(fs.readFileSync(THETA)).digest('hex');
console.log(`theta-escala.js sha256 ${sha} ${sha === SHA_ESPERADO ? '(confere com o manifesto)' : '(DIFERE do manifesto: abortar)'}`);
if (sha !== SHA_ESPERADO) process.exit(2);
const T = require(THETA);

// ---- ground truth (papel §3): crivo contra tabela conhecida
function pi(N) { const s = new Uint8Array(N + 1); let c = 0; for (let i = 2; i <= N; i++) { if (!s[i]) { c++; for (let j = i * i; j <= N; j += i) s[j] = 1; } } return c; }
const p6 = pi(1e6), p7 = pi(1e7);
console.log(`ground truth: pi(10^6) = ${p6} (esperado 78498) ${p6 === 78498}; pi(10^7) = ${p7} (esperado 664579) ${p7 === 664579}`);
if (p6 !== 78498 || p7 !== 664579) process.exit(2);

const U = Math.pow(2, -53), gama = k => k * U / (1 - k * U);
function twoSumErr(a, b) { const s = a + b, bb = s - a, e = (a - (s - bb)) + (b - bb); return e; }

// ---- (A) cota a priori em forma fechada
function cotaApriori(m, a) {
  const t = (a + 1) - 1e-6 * (a + 1), d = t - 1;               // t e fl(t-1) como em choleskyOk (A_ii = -1 + t)
  const efa = Math.abs(twoSumErr(t, -1));                      // |fl(t-1) - (t-1)|, exato por TwoSum
  const g = gama(m + 1);
  return { cota: efa + g / (1 - g) * m * d, margem: (a + 1) - t, g, hip: (m + 1) * U };
}
let maxC = 0, onde = null, hipMax = 0;
for (const a of [112, 113]) for (let m = 1; m <= 809; m++) { const r = cotaApriori(m, a); if (r.cota > maxC) { maxC = r.cota; onde = { m, a, ...r }; } if (r.hip > hipMax) hipMax = r.hip; }
console.log(`(A) varredura m 1..809, a em {112,113}: cota maxima ${maxC.toExponential(4)} em m ${onde.m}, a ${onde.a}; margem efetiva ${onde.margem.toExponential(6)}; razao margem/cota ${(onde.margem / maxC).toExponential(3)}; (m+1)u maximo ${hipMax.toExponential(3)} (hipotese da fonte: (n+1)u < 1 -> ${hipMax < 1})`);
for (const [m, a] of [[809, 113], [809, 112], [1000, 113]]) { const r = cotaApriori(m, a); console.log(`    (m ${m}, a ${a}): cota ${r.cota.toExponential(4)} margem ${r.margem.toExponential(6)} razao ${(r.margem / r.cota).toExponential(3)} (m+1)u ${r.hip.toExponential(3)}`); }

// ---- instancias: M com a estrutura do no (simetrica, diagonal 1, arestas 1, nao-arestas em [0,1] arbitrarias)
function mulberry32(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
function geraM(m, dens, rnd) {
  const M = new Float64Array(m * m);
  for (let i = 0; i < m; i++) { M[i * m + i] = 1; for (let j = 0; j < i; j++) { const v = rnd() < dens ? 1 : rnd() * 0.7; M[i * m + j] = v; M[j * m + i] = v; } }
  return M;
}
function lambdaMax(M, m, rnd) { let x = new Float64Array(m).map(() => rnd() + 0.5), l = 0; for (let it = 0; it < 400; it++) { const y = new Float64Array(m); for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < m; j++) s += M[i * m + j] * x[j]; y[i] = s; } let n = 0; for (let i = 0; i < m; i++) n += y[i] * y[i]; n = Math.sqrt(n); l = n; for (let i = 0; i < m; i++) x[i] = y[i] / n; } return l; }
function montaA(M, m, t) { const A = new Float64Array(m * m); for (let i = 0; i < m * m; i++) A[i] = -M[i]; for (let i = 0; i < m; i++) A[i * m + i] += t; return A; }
// forma de choleskyOk (produto escalar, k crescente), devolvendo L no triangulo inferior
function cholDot(A0, m) {
  const A = Float64Array.from(A0);
  for (let j = 0; j < m; j++) {
    const oj = j * m; let d = A[oj + j]; for (let k = 0; k < j; k++) d -= A[oj + k] * A[oj + k]; if (!(d > 0)) return null; d = Math.sqrt(d); A[oj + j] = d;
    for (let i = j + 1; i < m; i++) { const oi = i * m; let s = A[oi + j]; for (let k = 0; k < j; k++) s -= A[oi + k] * A[oj + k]; A[oi + j] = s / d; }
  }
  return A;
}
// atualizacao sucessiva (produto externo): a cada passo k subtrai l_ik*l_jk do que resta
function cholUpd(A0, m) {
  const R = Float64Array.from(A0); // R guarda o triangulo inferior restante; L sai coluna a coluna
  const L = new Float64Array(m * m);
  for (let k = 0; k < m; k++) {
    const d0 = R[k * m + k]; if (!(d0 > 0)) return null; const d = Math.sqrt(d0); L[k * m + k] = d;
    for (let i = k + 1; i < m; i++) L[i * m + k] = R[i * m + k] / d;
    for (let j = k + 1; j < m; j++) for (let i = j; i < m; i++) R[i * m + j] -= L[i * m + k] * L[j * m + k];
  }
  return L;
}

// ---- (B) e (C)
const S = 150n, ESC = Math.pow(2, 150);
function big(x) { const y = x * ESC; if (!Number.isInteger(y) || y / ESC !== x) throw new Error('conversao inexata'); return BigInt(y); }
const configs = [[20, 0.9], [40, 0.9], [60, 0.95]]; const SEEDS = 20;
let nB = 0, bitDif = 0, pfDif = 0, nC = 0, naoCompleta = 0, razMax = 0, razMaxCfg = null, ordemOk = 0;
for (const [m, dens] of configs) {
  let razCfg = 0, nCfg = 0;
  for (let seed = 1; seed <= SEEDS; seed++) {
    const rnd = mulberry32(20261207 + 1000 * m + seed); const M = geraM(m, dens, rnd); const lam = lambdaMax(M, m, rnd);
    // t a partir do limiar: bisseccao com a forma produto-escalar; depois tres valores: logo acima, +1e-4, +1e-2 do limiar
    let lo = lam * 0.95, hi = lam * 1.2; for (let it = 0; it < 70; it++) { const mid = (lo + hi) / 2; if (cholDot(montaA(M, m, mid), m)) hi = mid; else lo = mid; }
    for (const t of [hi, hi + 1e-4, hi + 1e-2, lo]) {
      const A = montaA(M, m, t); const L1 = cholDot(A, m), L2 = cholUpd(A, m), ok = T.choleskyOk(M, m, t);
      nB++; if ((L1 !== null) !== (L2 !== null) || (L1 !== null) !== ok) pfDif++;
      if (L1 && L2) { for (let i = 0; i < m * m; i++) { const jj = i % m, ii = (i - jj) / m; if (jj <= ii && !Object.is(L1[i], L2[i])) { bitDif++; break; } } }
      if (!L1) { naoCompleta++; continue; }
      // (C): F = L L^T - A, exato, so triangulo inferior (a simetria define o resto)
      let rmax = 0;
      const Lb = Array.from({ length: m }, (_, i) => Array.from({ length: i + 1 }, (_, k) => big(L1[i * m + k])));
      for (let i = 0; i < m; i++) for (let j = 0; j <= i; j++) {
        let q = 0n, p = 0n; for (let k = 0; k <= j; k++) { const pr = Lb[i][k] * Lb[j][k]; q += pr; p += pr < 0n ? -pr : pr; }
        const F = q - big(A[i * m + j]) * (1n << S); const aF = F < 0n ? -F : F;
        if (p === 0n) continue; const r = Number((aF << 100n) / p) / Math.pow(2, 100) / gama(m + 1); if (r > rmax) rmax = r;
      }
      nC++; nCfg++; if (rmax > razCfg) razCfg = rmax; if (rmax > razMax) { razMax = rmax; razMaxCfg = { m, seed, t }; }
    }
  }
  console.log(`    config m ${m}, densidade ${dens}, ${SEEDS} sementes: matrizes com Cholesky completa ${nCfg}; max |F|/(gama_{m+1}|L||L|^T) ${razCfg.toExponential(3)}`);
}
console.log(`(B) forma produto-escalar x atualizacao sucessiva x choleskyOk: ${nB} pares (A, t); passa/falha divergente ${pfDif}; L diferente em algum bit ${bitDif}; nao completaram ${naoCompleta}`);
console.log(`(C) enunciado componente a componente em aritmetica exata: ${nC} fatoracoes completas; razao maxima |F_ij|/(gama_{m+1}(|L||L|^T)_ij) = ${razMax.toExponential(3)} (m ${razMaxCfg.m}, semente ${razMaxCfg.seed}); violacoes (razao > 1): ${razMax > 1 ? 'SIM' : 'nenhuma'}`);
console.log('(C) e consistencia do enunciado nestas instancias; nao e prova do teorema e nao cobre os nos da arvore.');
}
module.exports = { main };
if (require.main === module) main();
