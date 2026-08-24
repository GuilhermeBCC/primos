// DETECTOR DE TAUTOLOGIA POLINOMIAL
// ==================================
// Origem: retratação c7 de 2026-06-06 (labs_archive/c7_paley_modular).
//
// LIÇÃO: uma "fórmula exata" para uma quantidade aritmética que é, na verdade,
// uma identidade polinomial em p NÃO tem conteúdo aritmético — vale para p
// composto, negativo e zero, logo não pode codificar traços de Frobenius nem
// símbolos de Legendre. A fórmula c7 de 2026-06-01 acertou 35 primos com erro
// ZERO, incluindo 5 predições cegas out-of-sample, e ainda assim era vazia.
//
// COROLÁRIO OPERACIONAL: validação out-of-sample NÃO protege contra erro
// semântico. Este teste protege.
//
// USO:
//   node detector_tautologia_polinomial.js                  -> auto-teste + dataset W3
//   node detector_tautologia_polinomial.js <arquivo.json>   -> testa outro dataset
//
// Um campo é TAUTOLÓGICO se um polinômio de grau <= 6 em p o reproduz com
// resíduo relativo < 1e-9. Nesse caso ele deve ser EXCLUÍDO de qualquer
// regressão que pretenda identificar invariantes modulares.
'use strict';
const fs = require('fs');
const path = require('path');

const DEFAULT_DATASET = path.join(__dirname, '..', 'exploratorio_c6', 'codigo', 'w3_invariants_34primes.json');
const LIMIAR = 1e-9;

/** Resíduo relativo máximo do melhor ajuste polinomial de grau d. */
function polyFitResidual(xs, ys, d) {
  const n = xs.length, m = d + 1;
  const mu = xs.reduce((a, b) => a + b, 0) / n;
  const sd = Math.max(...xs.map(x => Math.abs(x - mu))) || 1;
  const X = xs.map(x => (x - mu) / sd);
  const A = Array.from({ length: m }, () => new Array(m + 1).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) A[i][j] = X.reduce((a, x) => a + Math.pow(x, i + j), 0);
    A[i][m] = X.reduce((a, x, k) => a + Math.pow(x, i) * ys[k], 0);
  }
  for (let i = 0; i < m; i++) {
    let piv = i;
    for (let r = i + 1; r < m; r++) if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
    [A[i], A[piv]] = [A[piv], A[i]];
    if (Math.abs(A[i][i]) < 1e-14) continue;
    for (let r = 0; r < m; r++) {
      if (r === i) continue;
      const f = A[r][i] / A[i][i];
      for (let c = i; c <= m; c++) A[r][c] -= f * A[i][c];
    }
  }
  const coef = A.map((row, i) => Math.abs(row[i]) < 1e-14 ? 0 : row[m] / row[i]);
  const escala = Math.max(...ys.map(Math.abs)) || 1;
  let maxRes = 0;
  for (let k = 0; k < n; k++) {
    let pred = 0;
    for (let i = 0; i < m; i++) pred += coef[i] * Math.pow(X[k], i);
    maxRes = Math.max(maxRes, Math.abs(pred - ys[k]));
  }
  return maxRes / escala;
}

function avaliar(xs, ys) {
  let best = { d: null, r: Infinity };
  for (let d = 1; d <= 6; d++) {
    const r = polyFitResidual(xs, ys, d);
    if (r < best.r) best = { d, r };
  }
  return { ...best, tautologico: best.r < LIMIAR };
}

// ---------------------------------------------------------------- AUTO-TESTE
// Ground truth (§30): as órbitas c7 comprovadamente tautológicas DEVEM ser
// detectadas; um campo aritmético real (T5 sintético alternante) NÃO deve.
function autoTeste(primos) {
  console.log('=== AUTO-TESTE (ground truth da retratação c7) ===');
  const casos = [
    ['O_256 (c7, tautológico)', p => -30 * p ** 4 + 540 * p ** 3 - 3570 * p ** 2 + 10260 * p - 10800, true],
    ['O_11  (c7, tautológico)', p => 30 * p ** 3 - 540 * p ** 2 + 3210 * p - 6300, true],
    ['T[0]  (c7, tautológico)', p => (p - 2) * (p - 3) * (p - 4) * (p - 5) * (p - 6), true],
  ];
  let ok = true;
  for (const [nome, f, esperado] of casos) {
    const r = avaliar(primos, primos.map(f));
    const passou = r.tautologico === esperado;
    ok = ok && passou;
    console.log(`  ${nome.padEnd(26)} grau ${r.d}  res=${r.r.toExponential(2)}  ${passou ? '✅' : '❌ DETECTOR FALHOU'}`);
  }
  return ok;
}

// -------------------------------------------------------------------- MAIN
const arquivo = process.argv[2] || DEFAULT_DATASET;
if (!fs.existsSync(arquivo)) { console.error('Dataset não encontrado:', arquivo); process.exit(1); }
const D = JSON.parse(fs.readFileSync(arquivo, 'utf8'));
const P = D.primes || D.p || D.primos;
if (!Array.isArray(P)) { console.error('Dataset sem campo "primes".'); process.exit(1); }

console.log(`Dataset: ${path.basename(arquivo)} — ${P.length} primos (${P[0]}..${P[P.length - 1]})\n`);
const autoOk = autoTeste(P);
if (!autoOk) { console.error('\n❌ Auto-teste falhou — resultados abaixo NÃO são confiáveis.'); process.exit(2); }

console.log('\n=== CAMPOS DO DATASET ===');
console.log('campo        | grau | resíduo rel. | veredito');
console.log('-------------|------|--------------|------------------------------');
let nTaut = 0, nArit = 0;
for (const [chave, arr] of Object.entries(D)) {
  if (chave === 'primes' || !Array.isArray(arr) || arr.length !== P.length) continue;
  if (typeof arr[0] !== 'number') continue;
  const r = avaliar(P, arr);
  if (r.tautologico) nTaut++; else nArit++;
  console.log(`${chave.padEnd(12)} | ${String(r.d).padStart(4)} | ${r.r.toExponential(2).padStart(12)} | ` +
    (r.tautologico ? '🔴 TAUTOLÓGICO — excluir da regressão' : '🟢 conteúdo aritmético real'));
}

console.log(`\nstatus_global: ${nTaut === 0 ? 'PASSOU' : 'ATENÇÃO'} — ${nArit} campo(s) aritmético(s), ${nTaut} tautológico(s).`);
if (nTaut > 0) console.log('AÇÃO: excluir os campos 🔴 antes de qualquer LLL/regressão para invariantes modulares.');
