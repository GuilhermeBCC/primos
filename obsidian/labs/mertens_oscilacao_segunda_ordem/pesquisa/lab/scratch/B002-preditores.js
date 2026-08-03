// SCRATCH descartavel B-002. Nao e evidencia permanente.
// Compara tres familias de preditores da oscilacao de Mertens
//   O(p) = restante(p)*ln(p) - e^-gamma        (= scaledRestante - e^-gamma)
// no MESMO conjunto de pontos, SOMENTE ate 10^6. NAO toca 10^6..10^7.
//
// Preditores:
//   (1) erro de contagem   E(p)  = pi(p) - li(p)     (pi = indice exato)
//       normalizado a la Chebyshev  Estar(p) = E(p)*ln(p)/sqrt(p)
//   (2) lacuna bruta        gap(p)  e  gap(p)/ln(p)   (baseline de avancos.md)
//   (3) desequilibrio agregado de lacunas:
//         d(p) = gap(p) - ln(p);  curta se d<0, longa se d>0
//         Acount(p) = #curtas - #longas  ate p   (corrida de lacunas, D-003)
//         Asum(p)   = sum d(q) ate p             (variante, telescopa p - sum ln)
//
// li: convencao PRINCIPAL DE CAUCHY, li(x) = integral_0^x dt/ln t = Ei(ln x).
//     (a versao com offset Li(x)=li(x)-li(2) so muda E por uma constante e nao
//      altera correlacao/R^2; documentado na nota.)
//
// Uso: node B002-preditores.js <limite>   (limite default 1e6; teto 1e6 aqui)

const {
  EULER_GAMMA_EXP_NEG,
  gerarPrimosAteCrivo,
  gerarTabelaNumerica,
} = require("../../../lib/pesquisa");

const GAMMA = 0.5772156649015328606; // Euler-Mascheroni

// Ei(z) = gamma + ln z + sum_{k>=1} z^k/(k*k!)  (z>0). Termo incremental estavel.
function ei(z) {
  let term = 1; // z^0/0!
  let sum = 0;
  for (let k = 1; k <= 2000; k += 1) {
    term *= z / k; // agora term = z^k/k!
    const t = term / k;
    sum += t;
    if (k > z && Math.abs(t) < 1e-17 * Math.abs(sum)) break;
  }
  return GAMMA + Math.log(z) + sum;
}
function li(x) {
  return ei(Math.log(x));
}

function media(v) {
  return v.reduce((a, b) => a + b, 0) / v.length;
}
function desvio(v) {
  const m = media(v);
  return Math.sqrt(media(v.map((x) => (x - m) ** 2)));
}
// correlacao de Pearson + R^2 + reta OLS y=a+bx
function fit(xs, ys) {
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
    sxy += dy * dx;
    syy += dy * dy;
  }
  const r = sxy / Math.sqrt(sxx * syy);
  const b = sxy / sxx;
  const a = my - b * mx;
  return { r, r2: r * r, a, b, n };
}

const limite = Math.min(1000000, Math.max(1000, Math.floor(Number(process.argv[2]) || 1000000)));
if (limite > 1000000) {
  throw new Error("PROIBIDO: faixa 10^6..10^7 e reservada. Aborte.");
}

const primos = gerarPrimosAteCrivo(limite);
const linhas = gerarTabelaNumerica(primos);

// -------- sanidade da implementacao de li --------
console.log("===== SANIDADE li(x) = Ei(ln x) (PV de Cauchy) =====");
const refs = [
  [10, 6.1656, 4], // li(10) ~ 6.1655
  [100, 30.126, 5], // li(100) ~ 30.1261
  [1000, 177.61, 8], // li(1000) ~ 177.6097
  [1000000, 78627.5, 78498], // li(1e6) ~ 78627.549 ; pi(1e6)=78498
];
for (const [x, esperado] of refs) {
  console.log(`  li(${x}) = ${li(x).toFixed(4)}   (ref ~ ${esperado})`);
}
console.log(`  pi(1e6) da sequencia = ${linhas.length}  (esperado 78498)`);
console.log(`  li(1e6)-pi(1e6) = ${(li(1000000) - linhas.length).toFixed(3)}  (Littlewood: li>pi, ~+129.5)`);

// -------- montar vetores no MESMO conjunto de pontos --------
// filtro: gap definido e p>=100 (mesma guarda de B-001 contra ln instavel)
const dados = linhas.filter((l) => l.gap !== null && l.primo >= 100);

// agregados de lacunas: precisam varrer TODA a sequencia (inclui p<100) para o
// running count ser fiel; construo cumulativos sobre todas as linhas com gap e
// depois seleciono os pontos p>=100.
let acc = 0; // #curtas - #longas
let accSum = 0; // sum d
const acumPorIndice = new Map();
for (const l of linhas) {
  if (l.gap === null) continue;
  const d = l.gap - Math.log(l.primo);
  if (d < 0) acc += 1;
  else if (d > 0) acc -= 1;
  accSum += d;
  acumPorIndice.set(l.indice, { acc, accSum });
}

const O = [];
const E = [];
const Estar = [];
const gap = [];
const gapln = [];
const Acount = [];
const Asum = [];
const lnp = [];
const pv = [];
for (const l of dados) {
  const lp = Math.log(l.primo);
  const o = l.scaledRestante - EULER_GAMMA_EXP_NEG; // O(p)
  const e = l.indice - li(l.primo); // pi - li
  O.push(o);
  E.push(e);
  Estar.push((e * lp) / Math.sqrt(l.primo));
  gap.push(l.gap);
  gapln.push(l.gap / lp);
  const ag = acumPorIndice.get(l.indice);
  Acount.push(ag.acc);
  Asum.push(ag.accSum);
  lnp.push(lp);
  pv.push(l.primo);
}

console.log(`\n===== CONJUNTO DE PONTOS: ${O.length} primos, 100 <= p <= ${pv[pv.length - 1]} =====`);
console.log(`O(p): min ${Math.min(...O).toExponential(3)}  max ${Math.max(...O).toExponential(3)}  frac>0 ${(O.filter((x) => x > 0).length / O.length).toFixed(3)}`);

// -------- tamanhos de efeito lado a lado (faixa cheia) --------
function linha(nome, xs) {
  const f = fit(xs, O);
  console.log(`  ${nome.padEnd(22)} r=${f.r.toFixed(4).padStart(8)}  R2=${f.r2.toFixed(4)}`);
  return f;
}
console.log(`\n[A] Correlacao NIVEL BRUTO de O(p) vs cada preditor (n=${O.length}):`);
linha("E = pi-li", E);
linha("E* = E*ln/sqrt(p)", Estar);
linha("gap", gap);
linha("gap/ln", gapln);
linha("Acount (#curt-#long)", Acount);
linha("Asum (sum d)", Asum);

// -------- detrend vs ln(p): correlacao das FLUTUACOES --------
// Remove tendencia lenta (funcao de ln p) de O e de cada preditor por OLS em
// [1, 1/ln, 1/ln^2] e correlaciona os residuos. Isola flutuacao de trend.
function detrend(ys) {
  // base: 1, 1/ln, 1/ln^2
  const b0 = lnp.map(() => 1);
  const b1 = lnp.map((v) => 1 / v);
  const b2 = lnp.map((v) => 1 / (v * v));
  // normal equations 3x3
  const B = [b0, b1, b2];
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const c = [0, 0, 0];
  for (let i = 0; i < ys.length; i += 1) {
    for (let r = 0; r < 3; r += 1) {
      c[r] += B[r][i] * ys[i];
      for (let s = 0; s < 3; s += 1) A[r][s] += B[r][i] * B[s][i];
    }
  }
  // resolver 3x3 (eliminacao)
  const M = A.map((row, i) => [...row, c[i]]);
  for (let col = 0; col < 3; col += 1) {
    let piv = col;
    for (let r = col + 1; r < 3; r += 1) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    [M[col], M[piv]] = [M[piv], M[col]];
    for (let r = 0; r < 3; r += 1) {
      if (r === col) continue;
      const f = M[r][col] / M[col][col];
      for (let s = col; s < 4; s += 1) M[r][s] -= f * M[col][s];
    }
  }
  const coef = [M[0][3] / M[0][0], M[1][3] / M[1][1], M[2][3] / M[2][2]];
  return ys.map((y, i) => y - (coef[0] * b0[i] + coef[1] * b1[i] + coef[2] * b2[i]));
}
const Od = detrend(O);
console.log(`\n[B] Correlacao das FLUTUACOES (residuo apos remover trend em 1,1/ln,1/ln^2):`);
function linhaD(nome, xs) {
  const f = fit(detrend(xs), Od);
  console.log(`  ${nome.padEnd(22)} r=${f.r.toFixed(4).padStart(8)}  R2=${f.r2.toFixed(4)}`);
  return f;
}
linhaD("E = pi-li", E);
linhaD("E* = E*ln/sqrt(p)", Estar);
linhaD("gap", gap);
linhaD("gap/ln", gapln);
linhaD("Acount (#curt-#long)", Acount);
linhaD("Asum (sum d)", Asum);

// -------- por janela: cortes cumulativos e janelas disjuntas --------
const cortes = [100000, 200000, 500000, 1000000];
console.log(`\n[C] R2 (nivel bruto) por CORTE CUMULATIVO p<=corte:`);
console.log(`  corte      n       E        E*       gap      gap/ln   Acount   Asum`);
for (const corte of cortes) {
  const idx = [];
  for (let i = 0; i < pv.length; i += 1) if (pv[i] <= corte) idx.push(i);
  const sel = (arr) => idx.map((i) => arr[i]);
  const oo = sel(O);
  const r2 = (arr) => fit(sel(arr), oo).r2;
  console.log(
    `  ${String(corte).padStart(8)} ${String(idx.length).padStart(6)}  ${r2(E).toFixed(4)}   ${r2(Estar).toFixed(4)}   ${r2(gap).toFixed(4)}   ${r2(gapln).toFixed(4)}   ${r2(Acount).toFixed(4)}   ${r2(Asum).toFixed(4)}`
  );
}

const janelas = [[100, 100000], [100000, 200000], [200000, 500000], [500000, 1000000]];
console.log(`\n[D] R2 (nivel bruto) por JANELA DISJUNTA (lo<p<=hi):`);
console.log(`  janela                 n       E        E*       gap      gap/ln   Acount   Asum`);
for (const [lo, hi] of janelas) {
  const idx = [];
  for (let i = 0; i < pv.length; i += 1) if (pv[i] > lo && pv[i] <= hi) idx.push(i);
  const sel = (arr) => idx.map((i) => arr[i]);
  const oo = sel(O);
  const r2 = (arr) => fit(sel(arr), oo).r2;
  console.log(
    `  (${String(lo).padStart(7)},${String(hi).padStart(8)}] ${String(idx.length).padStart(6)}  ${r2(E).toFixed(4)}   ${r2(Estar).toFixed(4)}   ${r2(gap).toFixed(4)}   ${r2(gapln).toFixed(4)}   ${r2(Acount).toFixed(4)}   ${r2(Asum).toFixed(4)}`
  );
}

// tambem: FLUTUACAO (detrended) por janela disjunta, para o vencedor E vs E*
console.log(`\n[D2] R2 das FLUTUACOES por janela disjunta (detrend local em 1,1/ln,1/ln^2):`);
console.log(`  janela                 n       E        E*       gap/ln   Acount`);
for (const [lo, hi] of janelas) {
  const idx = [];
  for (let i = 0; i < pv.length; i += 1) if (pv[i] > lo && pv[i] <= hi) idx.push(i);
  const sub = {};
  for (const key of ["O", "E", "Estar", "gapln", "Acount", "lnp"]) sub[key] = idx.map((i) => ({ O, E, Estar, gapln, Acount, lnp }[key][i]));
  // detrend local
  const dl = (ys) => {
    const ln = sub.lnp;
    const b1 = ln.map((v) => 1 / v);
    const b2 = ln.map((v) => 1 / (v * v));
    const B = [ln.map(() => 1), b1, b2];
    const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    const c = [0, 0, 0];
    for (let i = 0; i < ys.length; i += 1)
      for (let r = 0; r < 3; r += 1) {
        c[r] += B[r][i] * ys[i];
        for (let s = 0; s < 3; s += 1) A[r][s] += B[r][i] * B[s][i];
      }
    const M = A.map((row, i) => [...row, c[i]]);
    for (let col = 0; col < 3; col += 1) {
      let piv = col;
      for (let r = col + 1; r < 3; r += 1) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
      [M[col], M[piv]] = [M[piv], M[col]];
      for (let r = 0; r < 3; r += 1) {
        if (r === col) continue;
        const f = M[r][col] / M[col][col];
        for (let s = col; s < 4; s += 1) M[r][s] -= f * M[col][s];
      }
    }
    const coef = [M[0][3] / M[0][0], M[1][3] / M[1][1], M[2][3] / M[2][2]];
    return ys.map((y, i) => y - (coef[0] + coef[1] * b1[i] + coef[2] * b2[i]));
  };
  const od = dl(sub.O);
  const r2 = (arr) => fit(dl(arr), od).r2;
  console.log(
    `  (${String(lo).padStart(7)},${String(hi).padStart(8)}] ${String(idx.length).padStart(6)}  ${r2(sub.E).toFixed(4)}   ${r2(sub.Estar).toFixed(4)}   ${r2(sub.gapln).toFixed(4)}   ${r2(sub.Acount).toFixed(4)}`
  );
}

// -------- estrutura do residuo apos remover o melhor preditor --------
// melhor candidato provavel: E (nivel) ou E* ; ajusto O ~ a + b*E e vejo residuo
console.log(`\n[E] Residuo de O apos regressao linear no melhor preditor (faixa cheia):`);
for (const [nome, xs] of [["E", E], ["E*", Estar]]) {
  const f = fit(xs, O);
  const rem = O.map((o, i) => o - (f.a + f.b * xs[i]));
  // trocas de sinal, correlacao residuo vs 1/ln (trend remanescente), vs gap/ln
  let trocas = 0;
  for (let i = 1; i < rem.length; i += 1)
    if (Math.sign(rem[i]) !== Math.sign(rem[i - 1]) && rem[i] && rem[i - 1]) trocas += 1;
  const trendln = fit(lnp.map((v) => 1 / v), rem);
  const corGap = fit(gapln, rem);
  console.log(
    `  vs ${nome.padEnd(3)}: RMS_res=${desvio(rem).toExponential(3)}  frac_pos=${(rem.filter((x) => x > 0).length / rem.length).toFixed(3)}  trocas=${trocas}  R2(res~1/ln)=${trendln.r2.toFixed(4)}  R2(res~gap/ln)=${corGap.r2.toFixed(4)}`
  );
}

// -------- alavanca futura 10^6..10^7 SEM tocar a faixa --------
// Extrapolo o comportamento do R2(cumulativo) e a magnitude tipica de O e E*.
// Uso os cortes ja calculados para estimar tendencia de R2 e a escala esperada.
console.log(`\n[F] Extrapolacao de alavanca para 10^6..10^7 (SEM tocar a faixa):`);
// magnitude tipica de O ~ desvio(O) na cauda; E* ~ desvio; e o quanto ln varia
const cauda = pv.length;
const lnMin6 = Math.log(1000000);
const lnMax7 = Math.log(10000000);
console.log(`  ln(p) varia de ${lnMin6.toFixed(3)} (10^6) a ${lnMax7.toFixed(3)} (10^7): fator ${(lnMax7 / lnMin6).toFixed(3)}`);
console.log(`  RMS O(p) na faixa cheia = ${desvio(O).toExponential(3)}; ultimo O = ${O[O.length - 1].toExponential(3)}`);
console.log(`  RMS E* na faixa cheia   = ${desvio(Estar).toExponential(3)}`);
// separacao R2 vencedor vs gap: reporta o gap de R2 no maior corte
const idxFull = pv.map((_, i) => i);
const r2E = fit(E, O).r2;
const r2Es = fit(Estar, O).r2;
const r2gap = fit(gapln, O).r2;
console.log(`  Separacao de R2 (nivel, faixa cheia): E=${r2E.toFixed(4)}  E*=${r2Es.toFixed(4)}  gap/ln=${r2gap.toFixed(4)}`);
