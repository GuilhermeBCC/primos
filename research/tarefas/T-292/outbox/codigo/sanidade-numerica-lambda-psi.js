// research-meta
// id: COD-T-292-SANIDADE-LAMBDA-PSI
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t292)
// criado_em: 2026-11-23
//
// PRE-REGISTRO (gravado antes da primeira execucao deste arquivo).
//  Quantidades (todas RAZOES, sem unidade; cada linha diz o que e numerador e denominador):
//   (A) Sdir  = |sum_{D<d<=2D} Lambda(d) psi(x/d)| / (x^2 D^7)^(1/12)       (D = x^0,4615.. [6/13], x^0,48, e bloco do topo (sqrt(x)/2, sqrt(x)], D=sqrt(x)/2)
//   (B) Stot  = |sum_{p^k<=sqrt x} Lambda ... psi(x/d)| / x^(11/24)          (soma inteira d<=sqrt x, a quantidade do Teorema C')
//   (C) TipoI = |sum_{m<=D^(1/3)} mu(m) sum_{D<mn<=2D} psi(x/(mn))| / (x^3 D^2)^(1/9)   (coeficiente alpha(m)=mu(m), peso 1)
//   (D) TipoII_{uns}   = |sum_{m,n in (M,2M]} psi(x/(mn))| / (x^2 D^7)^(1/12), D = M^2, coeficientes todos 1 (o mais coerente)
//       TipoII_{sinais} = idem com a_m, b_n = +-1 aleatorios (20 sementes por x)
//  x: inteiro uniforme em [X, 1,1 X), X em {1e8,1e10,1e12} para (C),(D) e {1e10,1e12,1e14} para (A),(B); 40 x por celula em (A),(B), 20 em (C),(D) [dado simulado >=20 sementes].
//  Hipotese: se a cota (x^2 D^7)^(1/12) e (x^3 D^2)^(1/9) vale com constante absoluta, essas razoes sao <= constante e NAO crescem com x.
//  Criterio de sucesso (apoiada): em toda celula max(razao) < 1 e o expoente OLS de rms(razao) em x (3 escalas) e negativo.
//  Criterio de morte: alguma celula com max(razao) >= 1, ou expoente OLS positivo em duas escalas consecutivas. (Constante implicita nao conhecida:
//   razao >= 1 nao refuta o teorema, mas dispara investigacao antes de qualquer afirmacao.)
//  Nao exercita: coeficientes adversariais; so coeficientes mu, 1 e sinais aleatorios. Nao e prova.
//  Rigor: R1 (apoio numerico).
//  Ground truth no output: pi(10^6)=78498, pi(10^7)=664579 e psi_Chebyshev(10^6)/10^6 ~ 0,9996 (papel secao 3).

function mulberry32(a) { return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const LIM = 11000000;
function crivo() {
  const comp = new Uint8Array(LIM + 1); const primos = [];
  for (let i = 2; i <= LIM; i++) { if (!comp[i]) { primos.push(i); if (i * i <= LIM) for (let j = i * i; j <= LIM; j += i) comp[j] = 1; } }
  return { comp, primos: Int32Array.from(primos) };
}
function psi(x, d) { return (x % d) / d - 0.5; }
// soma de Lambda(d) psi(x/d) sobre d em (A,B]: primos + potencias de primos (q^k, k>=2)
function somaLambdaPsi(x, A, B, P, pp) {
  let s = 0;
  // primos em (A,B]: busca binaria no primeiro > A
  let lo = 0, hi = P.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (P[mid] <= A) lo = mid + 1; else hi = mid; }
  for (let i = lo; i < P.length && P[i] <= B; i++) s += Math.log(P[i]) * psi(x, P[i]);
  for (const [d, lg] of pp) if (d > A && d <= B) s += lg * psi(x, d);
  return s;
}
function potenciasDePrimos(P, max) { const out = []; for (const q of P) { if (q * q > max) break; let v = q * q; while (v <= max) { out.push([v, Math.log(q)]); v *= q; } } return out; }
function mobiusAte(n) { const mu = new Int8Array(n + 1); mu[1] = 1; const spf = new Int32Array(n + 1); for (let i = 2; i <= n; i++) if (!spf[i]) for (let j = i; j <= n; j += i) if (!spf[j]) spf[j] = i;
  for (let i = 2; i <= n; i++) { const p = spf[i], m = i / p; mu[i] = (m % p === 0) ? 0 : -mu[m]; } return mu; }
function estat(v) { const n = v.length; const m = v.reduce((a, b) => a + b, 0) / n; const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / (n - 1)); const rms = Math.sqrt(v.reduce((a, b) => a + b * b, 0) / n); return { n, media: m, sd, min: Math.min(...v), max: Math.max(...v), rms }; }
function ols(xs, ys) { const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; } return sxy / sxx; }
const fmt = v => v.toExponential(3);

function principal() {
  const t0 = Date.now();
  const { primos } = crivo();
  const cont = L => { let lo = 0, hi = primos.length; while (lo < hi) { const m = (lo + hi) >> 1; if (primos[m] <= L) lo = m + 1; else hi = m; } return lo; };
  const pp = potenciasDePrimos(primos, LIM);
  console.log(`ground truth: pi(10^6)=${cont(1e6)} (78498) pi(10^7)=${cont(1e7)} (664579)  ${cont(1e6) === 78498 && cont(1e7) === 664579 ? 'OK' : 'FALHA'}`);
  let psiCheb = 0; for (let i = 0; primos[i] <= 1e6; i++) { let v = primos[i]; while (v <= 1e6) { psiCheb += Math.log(primos[i]); v *= primos[i]; } }
  console.log(`ground truth: psi_Chebyshev(10^6)/10^6 = ${(psiCheb / 1e6).toFixed(5)} (esperado ~0,9996)`);
  if (cont(1e6) !== 78498 || cont(1e7) !== 664579) { process.exitCode = 1; return; }
  console.log('ground truth exercita: crivo e contagem; NAO exercita psi(x/d) (usa x % d exato em double para x < 2^53) nem a soma bilinear; por isso a comparacao e com a cota teorica, nao com tabela.\n');

  const seed = 20261123 ^ 292; const rnd = mulberry32(seed);
  const amostraX = (X, n) => { const out = []; for (let i = 0; i < n; i++) out.push(Math.floor(X * (1 + 0.1 * rnd()))); return out; };

  // (A) e (B)
  console.log('## (A) razao |sum_{D<d<=2D} Lambda psi| / (x^2 D^7)^(1/12)  e (B) razao |sum_{d<=sqrt x}| / x^(11/24)   [seed ' + seed + ', n=40 por celula]');
  console.log('X\tbloco\tn\tmedia\trms\tmax\t');
  const seriesA = {};
  for (const X of [1e10, 1e12, 1e14]) {
    const xs = amostraX(X, 40);
    const cel = { '6/13': [], '0,48': [], 'topo': [], 'total(B)': [] };
    for (const x of xs) {
      const sx = Math.sqrt(x);
      for (const [nome, D] of [['6/13', Math.pow(x, 6 / 13)], ['0,48', Math.pow(x, 0.48)], ['topo', sx / 2]]) {
        const s = somaLambdaPsi(x, Math.floor(D), Math.floor(2 * D), primos, pp);
        cel[nome].push(Math.abs(s) / Math.pow(Math.pow(x, 2) * Math.pow(D, 7), 1 / 12));
      }
      cel['total(B)'].push(Math.abs(somaLambdaPsi(x, 0, Math.floor(sx), primos, pp)) / Math.pow(x, 11 / 24));
    }
    for (const k of Object.keys(cel)) { const e = estat(cel[k]); (seriesA[k] = seriesA[k] || []).push({ X, ...e }); console.log(`${X}\t${k}\t${e.n}\t${fmt(e.media)}\t${fmt(e.rms)}\t${fmt(e.max)}`); }
  }
  for (const k of Object.keys(seriesA)) { const s = seriesA[k]; const sl = ols(s.map(r => Math.log(r.X)), s.map(r => Math.log(r.rms))); console.log(`expoente OLS (3 escalas) de rms(razao ${k}) em x: ${sl.toFixed(3)}   max global ${fmt(Math.max(...s.map(r => r.max)))}`); }

  // (C) tipo I
  console.log('\n## (C) tipo I: |sum_{m<=D^(1/3)} mu(m) sum_{D<mn<=2D} psi(x/(mn))| / (x^3 D^2)^(1/9), D=x^0,48   [n=20 por celula]');
  console.log('X\tn\tmedia\trms\tmax');
  const mu = mobiusAte(5000); const serieC = [];
  for (const X of [1e8, 1e10, 1e12]) {
    const xs = amostraX(X, 20); const r = [];
    for (const x of xs) {
      const D = Math.pow(x, 0.48); const mmax = Math.floor(Math.cbrt(D)); let s = 0;
      for (let m = 1; m <= mmax; m++) { if (!mu[m]) continue; const n0 = Math.floor(D / m), n1 = Math.floor(2 * D / m); let t = 0; for (let n = n0 + 1; n <= n1; n++) t += psi(x, m * n); s += mu[m] * t; }
      r.push(Math.abs(s) / Math.pow(Math.pow(x, 3) * Math.pow(D, 2), 1 / 9));
    }
    const e = estat(r); serieC.push({ X, ...e }); console.log(`${X}\t${e.n}\t${fmt(e.media)}\t${fmt(e.rms)}\t${fmt(e.max)}`);
  }
  console.log(`expoente OLS (3 escalas) de rms(razao tipo I) em x: ${ols(serieC.map(r => Math.log(r.X)), serieC.map(r => Math.log(r.rms))).toFixed(3)}   max global ${fmt(Math.max(...serieC.map(r => r.max)))}`);
  console.log('(nota: psi(x/(mn)) usa x % (mn) exato, e (mn) <= 2D)');

  // (D) tipo II
  console.log('\n## (D) tipo II com M=N: |sum_{m,n in (M,2M]} a_m b_n psi(x/(mn))| / (x^2 D^7)^(1/12), D=M^2   [n=20 por celula]');
  console.log('X\tcoef\tn\tmedia\trms\tmax');
  const serieD = { uns: [], sinais: [] };
  for (const X of [1e8, 1e10, 1e12]) {
    const xs = amostraX(X, 20); const ru = [], rs = [];
    for (const x of xs) {
      const M = Math.floor(Math.pow(x, 0.25) / 2) * 2; const D = M * M; const bound = Math.pow(Math.pow(x, 2) * Math.pow(D, 7), 1 / 12);
      const a = [], b = []; for (let i = 0; i <= M; i++) { a.push(rnd() < 0.5 ? -1 : 1); b.push(rnd() < 0.5 ? -1 : 1); }
      let su = 0, ss = 0;
      for (let m = M + 1; m <= 2 * M; m++) for (let n = M + 1; n <= 2 * M; n++) { const v = psi(x, m * n); su += v; ss += a[m - M] * b[n - M] * v; }
      ru.push(Math.abs(su) / bound); rs.push(Math.abs(ss) / bound);
    }
    for (const [nome, r] of [['uns', ru], ['sinais', rs]]) { const e = estat(r); serieD[nome].push({ X, ...e }); console.log(`${X}\t${nome}\t${e.n}\t${fmt(e.media)}\t${fmt(e.rms)}\t${fmt(e.max)}`); }
  }
  for (const nome of ['uns', 'sinais']) console.log(`expoente OLS (3 escalas) de rms(razao tipo II ${nome}) em x: ${ols(serieD[nome].map(r => Math.log(r.X)), serieD[nome].map(r => Math.log(r.rms))).toFixed(3)}   max global ${fmt(Math.max(...serieD[nome].map(r => r.max)))}`);

  // criterio
  const todosMax = [...Object.values(seriesA).flat(), ...serieC, ...serieD.uns, ...serieD.sinais].map(r => r.max);
  console.log(`\nmaior razao em todas as celulas: ${fmt(Math.max(...todosMax))}   (criterio de morte: >= 1)  ${Math.max(...todosMax) < 1 ? 'nenhuma celula dispara' : 'DISPARA'}`);
  console.log(`tempo de parede: ${((Date.now() - t0) / 1000).toFixed(1)} s (parede de uma sessao; CPU/parede nao registrado)`);
}
if (require.main === module) principal();
module.exports = { principal };
