// research-meta
// id: research.tarefas.T-287.outbox.codigo.c094-conferencia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Uso: node c094-conferencia.js
// Objetivo: entender de onde vem o 0,415 de C-094 sem executar o script legado (Python sem numpy).
//  (1) recupera por git o script legado, o CSV que ele gravou e o texto da prova, e confere os blobs;
//  (2) recontar, sem importar nada do legado, para m=1..10: total (triangulo de 2^m linhas), SF (todo p: v_p<=1)
//      e N4 (v_2<=1); compara com as colunas do CSV legado e com a formula 3^m(1+(m-1)/9);
//  (3) mede os expoentes locais e de ajuste da densidade SF e da densidade da cota, e o log2(4/3).
'use strict';
function principal(argv) {
  const out = [];
  const { execFileSync } = require('node:child_process');
  const crypto = require('node:crypto');
  const git = (args) => execFileSync('git', args, { encoding: 'buffer', maxBuffer: 1 << 26 });
  const pai = execFileSync('git', ['rev-parse', '329f324e^'], { encoding: 'utf8' }).trim();
  const base = 'legacy/labs_archive/relacao_primo_quadrado_avancado/';
  const alvos = {
    script: [base + 'experiments/19_squarefree_binomial_density.py', '50f813f2f69606029f83de17fbfb4adb4fdf2afe'],
    csv: [base + 'outputs/csv/kummer_squarefree_binomial_density.csv', 'a5e83c13bc89183a6414d42905d85ccbbe4bf859'],
    prova: [base + '23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md', '314909bf50cf5b2ba3bb32d4342c8887d618fa01'],
  };
  const blobs = {};
  out.push(`pai de 329f324e = ${pai}`);
  for (const [nome, [caminho, esperado]] of Object.entries(alvos)) {
    const buf = git(['show', `${pai}:${caminho}`]);
    const sha1 = crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${buf.length}\0`), buf])).digest('hex');
    blobs[nome] = buf.toString('utf8');
    out.push(`${nome}: bytes=${buf.length} blob=${sha1} confere=${sha1 === esperado}`);
  }
  // primos
  const NMAX = 1024;
  const P = []; for (let i = 2; i <= NMAX; i++) if (P.every((p) => p * p > i || i % p)) P.push(i);
  const vf = (n, p) => { let r = 0; while (n) { n = Math.floor(n / p); r += n; } return r; };
  const s2 = (x) => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
  // ground truth: pi(1000)=168; pi(1024)=172 ; C(10,5)=252=2^2*3^2*7 nao e squarefree; C(7,3)=35 squarefree
  out.push(`ground truth: #primos<=1024 = ${P.length} (esperado 172); v_3(C(10,5)) = ${vf(10, 3) - 2 * vf(5, 3)} (esperado 2); v_2(C(7,3)) = ${s2(3) + s2(4) - s2(7)} (esperado 0)`);
  const leg = blobs.csv.trim().split('\n').slice(1).map((l) => l.split(','));
  const linhas = [];
  out.push('m | linhas | total | SF | N4 | 3^m(1+(m-1)/9) | densSF | densBound | confere CSV legado (total, sf, bound)');
  for (let m = 1; m <= 10; m++) {
    const R = 2 ** m; let total = 0, sf = 0, n4 = 0;
    for (let n = 0; n < R; n++) {
      for (let k = 0; k <= n; k++) {
        total++;
        if (s2(k) + s2(n - k) - s2(n) <= 1) {
          n4++;
          let ok = true;
          for (const p of P) { if (p > n) break; if (vf(n, p) - vf(k, p) - vf(n - k, p) >= 2) { ok = false; break; } }
          if (ok) sf++;
        }
      }
    }
    const formula = 3 ** m * (1 + (m - 1) / 9);
    const L = leg[m - 1];
    const ok = Number(L[2]) === total && Number(L[3]) === sf && Math.abs(Number(L[4]) - formula) < 0.005;
    linhas.push({ m, R, total, sf, n4, formula });
    out.push(`${m} | ${R} | ${total} | ${sf} | ${n4} | ${formula.toFixed(2)} | ${(sf / total).toFixed(6)} | ${(formula / total).toFixed(6)} | ${ok}${Math.abs(n4 - formula) < 1e-9 ? '' : ' (N4 != formula)'}`);
  }
  out.push(`N4 conta == formula em todos os m: ${linhas.every((x) => Math.abs(x.n4 - x.formula) < 1e-9)}; SF<=N4 em todos: ${linhas.every((x) => x.sf <= x.n4)}`);
  // expoentes. N = 2^m (linhas), densidade = contagem / total (triangulo).
  const lg = Math.log;
  const loc = (f, i) => -(lg(f(linhas[i])) - lg(f(linhas[i - 1]))) / (lg(linhas[i].R) - lg(linhas[i - 1].R));
  const dSF = (x) => x.sf / x.total, dB = (x) => x.formula / x.total;
  out.push(`log2(4/3) = ${(Math.log2(4 / 3)).toFixed(6)}  (2 - log2(3) = ${(2 - Math.log2(3)).toFixed(6)})`);
  out.push('expoente local entre m-1 e m (alfa = -dlog dens / dlog N): m | densSF | densBound');
  for (let i = 1; i < 10; i++) out.push(`${i + 1} | ${loc(dSF, i).toFixed(4)} | ${loc(dB, i).toFixed(4)}`);
  function ols(xs, ys) { const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; } return sxy / sxx; }
  for (const [a, b] of [[1, 10], [3, 10], [5, 10], [7, 10]]) {
    const sel = linhas.filter((x) => x.m >= a && x.m <= b);
    const xs = sel.map((x) => lg(x.R));
    out.push(`ajuste OLS log-log, m=${a}..${b} (${sel.length} pontos): densSF ${(-ols(xs, sel.map((x) => lg(dSF(x))))).toFixed(4)}  densBound ${(-ols(xs, sel.map((x) => lg(dB(x))))).toFixed(4)}`);
  }
  // contagem SF / linhas (a quantidade que o Corolario 1 de Granville-Ramare controla: ~ tau7*N)
  out.push('SF / linhas (R = 2^m):');
  for (const x of linhas) out.push(`m=${x.m} ${(x.sf / x.R).toFixed(4)}`);
  const ultimo = linhas[9], pen = linhas[8];
  out.push(`SF(m=10)/SF(m=9) = ${(ultimo.sf / pen.sf).toFixed(4)} (esperado 2 se contagem ~ N; N4 cresce ${(ultimo.n4 / pen.n4).toFixed(4)} = ~3)`);
  // definicao de densidade no script legado: linhas de texto relevantes
  const rel = blobs.script.split('\n').filter((l) => /total_count|range\(rows\)|density_sf =|rows = 2\*\*m|bound = /.test(l)).map((l) => l.trim());
  out.push('linhas do script legado que fixam a definicao:');
  for (const l of rel) out.push('  ' + l);

  return out.join(String.fromCharCode(10));
}
module.exports = { principal };
if (require.main === module) console.log(principal(process.argv.slice(2)));
