// SCRATCH descartavel B-001. Nao e evidencia permanente.
// Explora a estrutura do residuo de segunda ordem:
//   residual(p) = total_inf(p) - (1 - e^-gamma/ln p) = e^-gamma/ln p - restante(p)
// Faixas autorizadas: ate 10^6 (limites 10^5, 5*10^5, 10^6).
//
// Uso: node B001-explora.js <limite>

const {
  EULER_GAMMA_EXP_NEG,
  gerarPrimosAteCrivo,
  gerarTabelaNumerica,
} = require("../../../lib/pesquisa");

function media(v) {
  return v.reduce((a, b) => a + b, 0) / v.length;
}
function desvio(v) {
  const m = media(v);
  return Math.sqrt(media(v.map((x) => (x - m) ** 2)));
}
// OLS simples y = a + b x -> {a, b, r2}
function ols(xs, ys) {
  const n = xs.length;
  const mx = media(xs);
  const my = media(ys);
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  const b = sxy / sxx;
  const a = my - b * mx;
  const r2 = (sxy * sxy) / (sxx * syy);
  return { a, b, r2 };
}
// OLS de 2 bases sem intercepto: y ~ c2*f2 + c3*f3 (normal equations)
function ols2(f2, f3, ys) {
  let a11 = 0;
  let a12 = 0;
  let a22 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < ys.length; i += 1) {
    a11 += f2[i] * f2[i];
    a12 += f2[i] * f3[i];
    a22 += f3[i] * f3[i];
    b1 += f2[i] * ys[i];
    b2 += f3[i] * ys[i];
  }
  const det = a11 * a22 - a12 * a12;
  const c2 = (b1 * a22 - b2 * a12) / det;
  const c3 = (a11 * b2 - a12 * b1) / det;
  return { c2, c3 };
}

const limite = Math.max(1000, Math.floor(Number(process.argv[2]) || 1000000));
const primos = gerarPrimosAteCrivo(limite);
const linhas = gerarTabelaNumerica(primos);
// Descartar primos muito pequenos onde ln e instavel (p < 100)
const dados = linhas.filter((l) => l.primo >= 100);

console.log(`\n===== LIMITE ${limite} | primos usados: ${dados.length} (p>=100 .. ${dados[dados.length - 1].primo}) =====`);

// ---------- 1. c2 local por bins logaritmicos em p, para ver a "instabilidade" ----------
// bins por ln(p): dividir a faixa de ln em 12 fatias iguais
const lnMin = Math.log(dados[0].primo);
const lnMax = Math.log(dados[dados.length - 1].primo);
const NB = 12;
console.log(`\n[1] c2_local = mean(residual*ln^2) por bin de ln(p); tambem c3_local via g~c2+c3/ln`);
console.log(`bin  lnMid    p_mid       n      c2_local(=mean g)   mean(1/ln)`);
const binMids = [];
const binC2 = [];
for (let b = 0; b < NB; b += 1) {
  const lo = lnMin + ((lnMax - lnMin) * b) / NB;
  const hi = lnMin + ((lnMax - lnMin) * (b + 1)) / NB;
  const sub = dados.filter((l) => {
    const lp = Math.log(l.primo);
    return lp >= lo && (b === NB - 1 ? lp <= hi + 1e-9 : lp < hi);
  });
  if (sub.length < 5) continue;
  const g = sub.map((l) => l.residual * Math.log(l.primo) ** 2);
  const invln = sub.map((l) => 1 / Math.log(l.primo));
  const lnMid = (lo + hi) / 2;
  binMids.push(media(invln));
  binC2.push(media(g));
  console.log(
    `${String(b).padStart(2)}  ${lnMid.toFixed(3)}  ${Math.round(Math.exp(lnMid)).toString().padStart(9)}  ${String(sub.length).padStart(6)}   ${media(g).toExponential(6)}   ${media(invln).toFixed(5)}`
  );
}
// regressao dos c2_local vs mean(1/ln): intercepto = c2 assintotico, slope = c3
const fit = ols(binMids, binC2);
console.log(`\n  Regressao c2_local ~ a + b*(1/ln):  a(=c2_inf)=${fit.a.toExponential(6)}  b(=c3)=${fit.b.toExponential(6)}  r2=${fit.r2.toFixed(5)}`);

// ---------- 2. Ajustes rivais na faixa inteira (p>=1000 para estabilidade) ----------
const forte = dados.filter((l) => l.primo >= 1000);
const res = forte.map((l) => l.residual);
const f2 = forte.map((l) => 1 / Math.log(l.primo) ** 2);
const f3 = forte.map((l) => 1 / Math.log(l.primo) ** 3);

// modelo A: c2/ln^2 (c2 = mean(res*ln^2) OLS 1 base)
let num = 0;
let den = 0;
for (let i = 0; i < res.length; i += 1) {
  num += f2[i] * res[i];
  den += f2[i] * f2[i];
}
const c2A = num / den;
const maeA = media(forte.map((l, i) => Math.abs(res[i] - c2A * f2[i])));
const remA = forte.map((l, i) => res[i] - c2A * f2[i]);

// modelo B: c2/ln^2 + c3/ln^3
const { c2: c2B, c3: c3B } = ols2(f2, f3, res);
const maeB = media(forte.map((l, i) => Math.abs(res[i] - c2B * f2[i] - c3B * f3[i])));
const remB = forte.map((l, i) => res[i] - c2B * f2[i] - c3B * f3[i]);

const maeBaseline = media(res.map(Math.abs));
console.log(`\n[2] Ajustes rivais na faixa p>=1000 (n=${forte.length}):`);
console.log(`  baseline (sem correcao)      MAE=${maeBaseline.toExponential(5)}`);
console.log(`  A: c2/ln^2                    c2=${c2A.toExponential(6)}                 MAE=${maeA.toExponential(5)}  (${(maeA / maeBaseline).toFixed(4)}x)`);
console.log(`  B: c2/ln^2 + c3/ln^3         c2=${c2B.toExponential(6)}  c3=${c3B.toExponential(6)}  MAE=${maeB.toExponential(5)}  (${(maeB / maeBaseline).toFixed(4)}x)`);

// ---------- 3. Forma do residuo remanescente apos cada modelo ----------
function analisaResiduo(nome, rem, sub) {
  const positivos = rem.filter((x) => x > 0).length;
  const trocas = (() => {
    let t = 0;
    for (let i = 1; i < rem.length; i += 1) {
      if (Math.sign(rem[i]) !== Math.sign(rem[i - 1]) && rem[i] !== 0 && rem[i - 1] !== 0) t += 1;
    }
    return t;
  })();
  // correlacao do remanescente com gap normalizado
  const gaps = sub.map((l) => (l.gap || 0) / Math.log(l.primo));
  const cor = (() => {
    const mx = media(gaps);
    const my = media(rem);
    let s = 0;
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < rem.length; i += 1) {
      const dx = gaps[i] - mx;
      const dy = rem[i] - my;
      s += dx * dy;
      sx += dx * dx;
      sy += dy * dy;
    }
    return s / Math.sqrt(sx * sy);
  })();
  // tendencia do remanescente vs 1/ln (ainda ha termo de ordem superior?)
  const invln = sub.map((l) => 1 / Math.log(l.primo));
  const trend = ols(invln, rem);
  console.log(
    `  ${nome}: RMS=${desvio(rem).toExponential(4)}  frac_pos=${(positivos / rem.length).toFixed(3)}  trocas_sinal=${trocas}  corr_gap=${cor.toFixed(4)}  slope_vs_1/ln=${trend.b.toExponential(4)}(r2=${trend.r2.toFixed(3)})`
  );
}
console.log(`\n[3] Forma do residuo remanescente (faixa p>=1000):`);
analisaResiduo("apos A (c2/ln^2)   ", remA, forte);
analisaResiduo("apos B (+c3/ln^3)  ", remB, forte);

// ---------- 4. Estabilidade de c2 (janelas finais, replicando o script oficial) ----------
console.log(`\n[4] c2 por janela final (replicando research:second-order):`);
[200, 500, 1000, 2000, 5000, 20000, 50000].filter((s) => s < dados.length).forEach((size) => {
  const tail = dados.slice(-size);
  const c2 = media(tail.map((l) => l.residual * Math.log(l.primo) ** 2));
  console.log(`  janela ${String(size).padStart(6)}  c2=${c2.toExponential(6)}  ln_p range [${Math.log(tail[0].primo).toFixed(3)}, ${Math.log(tail[tail.length - 1].primo).toFixed(3)}]`);
});

// sinal global do residual
const todosPos = dados.every((l) => l.residual > 0);
console.log(`\n[5] residual > 0 em toda a faixa (p>=100)? ${todosPos}`);
console.log(`    residual final (p=${dados[dados.length - 1].primo}) = ${dados[dados.length - 1].residual.toExponential(6)}`);
