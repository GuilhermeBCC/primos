// Script PERMANENTE de confirmacao da proposta P-004 (T-007).
//
// Executa FIELMENTE o desenho pre-registrado em
//   pesquisa/propostas/P-004-erro-de-contagem-aninhado.md
// (bloco `criterios`, 13 regras r1-r13, APROVADO e OPERATIVO). Este script NAO
// redefine o experimento: apenas o executa e emite UM JSON consolidado com
// todas as metricas nomeadas na tabela de P-004. O veredito e emitido depois,
// exclusivamente por `npm run research:veredito` (Artigo 2.2). Este script NAO
// julga, NAO promove e NAO roda o veredito.
//
// Modelos ANINHADOS (todos sobre a MESMA base de tendencia):
//   nulo      : O ~ a0 + a1/ln + a2/ln^2
//   candidato : nulo + b*E*            (E* = (pi - li)*ln/sqrt(p))
//   lacuna    : nulo + b*(gap/ln)
//   agregado  : nulo + b*Acount        (Acount = #{gap<ln} - #{gap>ln} ate p)
//
// Convencao de `li` CRAVADA pelo revisor: li = Ei(ln x), valor principal de
// Cauchy, SEM offset, identica para primos reais e para TODA replica nula.
//
// Uso:
//   node scripts/pesquisa-confirmar-preditor.js [limite=10000000] \
//        [replicas=1000] [seed=20260726] [oraculoJson]
//   - limite: teto da faixa de teste (10^7).
//   - replicas: replicas POR modelo nulo (>= 1000 exigido por P-004).
//   - seed: semente registrada dos geradores nulos.
//   - oraculoJson: caminho do JSON de `research:oraculo -- 10000000`, de onde
//     copiamos maxErroRelFloat e sinalMinimoPromovivel (Artigo 4). Opcional
//     (ausente => campos ficam null; usado apenas em execucoes de sanidade).

const fs = require("fs");
const path = require("path");
const {
  EULER_GAMMA_EXP_NEG,
  criarCarimboArquivo,
  gerarPrimosAteCrivo,
  salvarJson,
} = require("../../../../lib/pesquisa");
const {
  criarRng,
  gerarSequenciaCramer,
  gerarSequenciaParidade,
} = require("./pesquisa-gerar-nulos");

const GAMMA = 0.5772156649015328606; // Euler-Mascheroni, para Ei.

// ---- Faixas cravadas em P-004 ("Desenho do experimento") ----
const CALIB_LO = 1e5; // calibracao real: 10^5 < p <= 10^6
const CALIB_HI = 1e6;
const TEST_LO = 1e6; // teste limpo: 10^6 < p <= 10^7
const TEST_HI = 1e7;
// T1: 10^6 < p <= sqrt(10)*10^6 ; T2: sqrt(10)*10^6 < p <= 10^7.
// A proposta escreve "3.16*10^6" e anota "(sqrt(10)*10^6)". Uso sqrt(10)*10^6,
// a intencao declarada (particao geometrica de [10^6,10^7] em duas metades de
// igual largura em log). Escolha registrada no JSON (particaoT1T2).
const T1_HI = Math.sqrt(10) * 1e6;
// Ensaio (tudo em faixa contaminada): calibra 10^5..5*10^5, avalia 5*10^5..10^6.
const ENS_CALIB_LO = 1e5;
const ENS_CALIB_HI = 5e5;
const ENS_TEST_LO = 5e5;
const ENS_TEST_HI = 1e6;

// ---- li = Ei(ln x), valor principal de Cauchy, SEM offset ----
// Ei(z) = gamma + ln z + sum_{k>=1} z^k/(k*k!). Mesma implementacao/convencao de
// N-002 / B002-preditores.js (identica para reais e nulas).
function ei(z) {
  let term = 1; // z^0/0!
  let sum = 0;
  for (let k = 1; k <= 2000; k += 1) {
    term *= z / k; // term = z^k/k!
    const t = term / k;
    sum += t;
    if (k > z && Math.abs(t) < 1e-16 * Math.abs(sum)) break;
  }
  return GAMMA + Math.log(z) + sum;
}
function li(x) {
  return ei(Math.log(x));
}

// ---- Algebra linear: OLS por equacoes normais (k x k), eliminacao de Gauss ----
function solve(A, b) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col += 1) {
    let piv = col;
    for (let r = col + 1; r < n; r += 1) {
      if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    }
    [M[col], M[piv]] = [M[piv], M[col]];
    const pivo = M[col][col];
    for (let r = 0; r < n; r += 1) {
      if (r === col) continue;
      const f = M[r][col] / pivo;
      for (let s = col; s <= n; s += 1) M[r][s] -= f * M[col][s];
    }
  }
  const x = new Array(n);
  for (let i = 0; i < n; i += 1) x[i] = M[i][n] / M[i][i];
  return x;
}

// Ajuste OLS de O ~ [colFns] sobre um conjunto de pontos. colFns: array de
// funcoes ponto->numero (colunas do design). Retorna coeficientes.
function ajustar(pontos, colFns) {
  const k = colFns.length;
  const XtX = Array.from({ length: k }, () => new Array(k).fill(0));
  const Xty = new Array(k).fill(0);
  for (let i = 0; i < pontos.length; i += 1) {
    const pt = pontos[i];
    const cols = new Array(k);
    for (let c = 0; c < k; c += 1) cols[c] = colFns[c](pt);
    for (let r = 0; r < k; r += 1) {
      Xty[r] += cols[r] * pt.O;
      for (let s = 0; s < k; s += 1) XtX[r][s] += cols[r] * cols[s];
    }
  }
  return solve(XtX, Xty);
}

function prever(pt, colFns, coef) {
  let acc = 0;
  for (let c = 0; c < colFns.length; c += 1) acc += coef[c] * colFns[c](pt);
  return acc;
}

function maeSobre(pontos, colFns, coef) {
  let soma = 0;
  for (let i = 0; i < pontos.length; i += 1) {
    soma += Math.abs(pontos[i].O - prever(pontos[i], colFns, coef));
  }
  return soma / pontos.length;
}

function mediaArr(v) {
  let s = 0;
  for (let i = 0; i < v.length; i += 1) s += v[i];
  return s / v.length;
}
function desvioArr(v) {
  const m = mediaArr(v);
  let s = 0;
  for (let i = 0; i < v.length; i += 1) s += (v[i] - m) * (v[i] - m);
  return Math.sqrt(s / v.length);
}
function pearson(xs, ys) {
  const mx = mediaArr(xs);
  const my = mediaArr(ys);
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < xs.length; i += 1) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxy += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }
  if (sxx === 0 || syy === 0) return 0;
  return sxy / Math.sqrt(sxx * syy);
}

// Colunas dos modelos aninhados. Base de tendencia comum: [1, 1/ln, 1/ln^2].
const colUm = () => 1;
const colInv = (pt) => 1 / pt.lnp;
const colInv2 = (pt) => 1 / (pt.lnp * pt.lnp);
const COLS_NULO = [colUm, colInv, colInv2];
const COLS_CAND = [colUm, colInv, colInv2, (pt) => pt.Estar];
const COLS_LAC = [colUm, colInv, colInv2, (pt) => pt.gapln];
const COLS_AGG = [colUm, colInv, colInv2, (pt) => pt.Acount];

// Detrend local em [1,1/ln,1/ln^2] DENTRO do subconjunto e residuo.
function residuoDetrend(pontos, valFn) {
  const objs = pontos.map((pt) => ({ ...pt, O: valFn(pt) }));
  const coef = ajustar(objs, COLS_NULO);
  return objs.map((pt) => pt.O - prever(pt, COLS_NULO, coef));
}

// R^2 detrended (r4-r7): (Pearson r)^2 entre O e preditor, AMBOS detrended
// localmente em [1,1/ln,1/ln^2] dentro da sub-faixa.
function r2Detrended(pontos, valFn) {
  const resO = residuoDetrend(pontos, (pt) => pt.O);
  const resX = residuoDetrend(pontos, valFn);
  const r = pearson(resO, resX);
  return r * r;
}

// -------------------------------------------------------------------------
// Pipeline REAL: constroi os pontos com primo > 1e5 (cobre calibracao, teste e
// ensaio). Acount e cumulativo sobre TODA a sequencia; li/E/E*/gap computados
// coerentemente. Retorna array de pontos.
// -------------------------------------------------------------------------
function pipelineReal(sequencia) {
  const pontos = [];
  let restante = 1;
  let anterior = null;
  let acc = 0; // #curtas - #longas (Acount)
  for (let i = 0; i < sequencia.length; i += 1) {
    const p = sequencia[i];
    restante *= 1 - 1 / p;
    const lnp = Math.log(p);
    let gap = null;
    if (anterior !== null) {
      gap = p - anterior;
      const d = gap - lnp;
      if (d < 0) acc += 1;
      else if (d > 0) acc -= 1;
    }
    if (p > CALIB_LO && p <= TEST_HI) {
      const indice = i + 1; // pi(p) = posicao na sequencia (contagem exata)
      const O = restante * lnp - EULER_GAMMA_EXP_NEG;
      const E = indice - li(p);
      const Estar = (E * lnp) / Math.sqrt(p);
      pontos.push({
        primo: p,
        lnp,
        O,
        Estar,
        gapln: gap / lnp,
        Acount: acc,
      });
    }
    anterior = p;
  }
  return pontos;
}

// -------------------------------------------------------------------------
// Estatistica de vantagem preditiva `1 - MAE_cand/MAE_nulo` na faixa de teste,
// calculada em UMA passada sobre a sequencia (os primos sao crescentes, entao a
// calibracao 1e5..1e6 termina antes de qualquer ponto de teste). Usada
// IDENTICAMENTE para primos reais e para cada replica nula. So precisa de
// nulo + candidato (E*), portanto so calcula li (nao gap/Acount).
// -------------------------------------------------------------------------
function vantagemPreditiva(sequencia) {
  let restante = 1;
  const k = 4; // candidato: [1,1/ln,1/ln^2,E*]; nulo = 3 primeiras colunas
  const XtX = Array.from({ length: k }, () => new Array(k).fill(0));
  const Xty = new Array(k).fill(0);
  let coefCand = null;
  let coefNulo = null;
  let somaErrNulo = 0;
  let somaErrCand = 0;
  let nTeste = 0;

  for (let i = 0; i < sequencia.length; i += 1) {
    const p = sequencia[i];
    restante *= 1 - 1 / p;
    if (p <= CALIB_LO) continue; // p <= 1e5: restante ja atualizado, nada a fazer
    if (p > TEST_HI) break; // fora da uniao calib+teste
    const lnp = Math.log(p);
    const inv = 1 / lnp;
    const inv2 = inv * inv;
    const O = restante * lnp - EULER_GAMMA_EXP_NEG;
    const Estar = ((i + 1 - li(p)) * lnp) / Math.sqrt(p);

    if (p <= CALIB_HI) {
      const cols = [1, inv, inv2, Estar];
      for (let r = 0; r < k; r += 1) {
        Xty[r] += cols[r] * O;
        for (let s = 0; s < k; s += 1) XtX[r][s] += cols[r] * cols[s];
      }
    } else {
      if (!coefCand) {
        coefCand = solve(XtX, Xty);
        const XtX3 = [XtX[0].slice(0, 3), XtX[1].slice(0, 3), XtX[2].slice(0, 3)];
        coefNulo = solve(XtX3, Xty.slice(0, 3));
      }
      const predN = coefNulo[0] + coefNulo[1] * inv + coefNulo[2] * inv2;
      const predC = coefCand[0] + coefCand[1] * inv + coefCand[2] * inv2 + coefCand[3] * Estar;
      somaErrNulo += Math.abs(O - predN);
      somaErrCand += Math.abs(O - predC);
      nTeste += 1;
    }
  }
  if (!coefCand || nTeste === 0) return null;
  const maeNulo = somaErrNulo / nTeste;
  const maeCand = somaErrCand / nTeste;
  return { maeNulo, maeCand, vantagem: 1 - maeCand / maeNulo, nTeste };
}

// -------------------------------------------------------------------------
function subfaixa(pontos, lo, hi) {
  return pontos.filter((pt) => pt.primo > lo && pt.primo <= hi);
}

function main() {
  const limite = Math.max(2000000, Math.floor(Number(process.argv[2]) || 1e7));
  const replicas = Math.max(1, Math.floor(Number(process.argv[3]) || 1000));
  const seed = Math.floor(Number(process.argv[4]) || 20260726);
  const oraculoJson = process.argv[5] || null;

  const inicio = Date.now();
  console.log(`[confirmar-preditor] limite=${limite} replicas=${replicas} seed=${seed}`);

  // ---- Oraculo (Artigo 4): copiado do JSON de research:oraculo na faixa de teste
  let maxErroRelFloat = null;
  let sinalMinimoPromovivel = null;
  if (oraculoJson && fs.existsSync(oraculoJson)) {
    const oradata = JSON.parse(fs.readFileSync(oraculoJson, "utf8"));
    const m = oradata.metricas || oradata;
    maxErroRelFloat = m.maxErroRelFloat;
    sinalMinimoPromovivel = m.sinalMinimoPromovivel;
    console.log(`[confirmar-preditor] oraculo lido de ${oraculoJson}`);
  } else {
    console.log("[confirmar-preditor] AVISO: oraculoJson ausente; guardas numericas ficam null");
  }

  // ---- Sanidade de li (declarada no JSON) ----
  const liSanidade = {
    "li(10)": li(10),
    "li(100)": li(100),
    "li(1000)": li(1000),
    "li(10^6)": li(1e6),
  };
  console.log(`[confirmar-preditor] li(10^6)=${liSanidade["li(10^6)"].toFixed(3)} (ref ~78627.549)`);

  // ---- Primos reais ate 10^7 (gerados UMA vez) ----
  console.log("[confirmar-preditor] gerando primos reais ate 10^7 ...");
  const primos = gerarPrimosAteCrivo(limite);
  console.log(`[confirmar-preditor] pi(${limite}) = ${primos.length}`);

  // ============ ENSAIO (faixa contaminada) — computado ANTES de tocar a faixa
  // limpa, como sanidade. NAO e portao de veredito e NAO influencia nenhum
  // parametro da confirmacao real (fits independentes). ============
  console.log("[confirmar-preditor] ENSAIO (sanidade, faixa contaminada <=10^6) ...");
  const pontosReais = pipelineReal(primos); // p > 1e5
  const ensCalib = subfaixa(pontosReais, ENS_CALIB_LO, ENS_CALIB_HI);
  const ensTeste = subfaixa(pontosReais, ENS_TEST_LO, ENS_TEST_HI);
  const ensCoefNulo = ajustar(ensCalib, COLS_NULO);
  const ensCoefCand = ajustar(ensCalib, COLS_CAND);
  const ensCoefLac = ajustar(ensCalib, COLS_LAC);
  const maeNuloEnsaio = maeSobre(ensTeste, COLS_NULO, ensCoefNulo);
  const maeCandidatoEnsaio = maeSobre(ensTeste, COLS_CAND, ensCoefCand);
  const maeLacunaEnsaio = maeSobre(ensTeste, COLS_LAC, ensCoefLac);
  const ensResiduoNulo = ensTeste.map((pt) => pt.O - prever(pt, COLS_NULO, ensCoefNulo));
  const razaoViesRuidoNuloEnsaio = Math.abs(mediaArr(ensResiduoNulo)) / desvioArr(ensResiduoNulo);
  const razaoCandidatoNuloEnsaio = maeCandidatoEnsaio / maeNuloEnsaio;
  const razaoCandidatoLacunaEnsaio = maeCandidatoEnsaio / maeLacunaEnsaio;
  console.log(
    `[confirmar-preditor] ENSAIO razoes: cand/nulo=${razaoCandidatoNuloEnsaio.toFixed(4)} ` +
      `cand/lacuna=${razaoCandidatoLacunaEnsaio.toFixed(4)} viesRuido=${razaoViesRuidoNuloEnsaio.toFixed(4)}`
  );

  // ============ CONFIRMACAO REAL na faixa limpa 10^6..10^7 ============
  console.log("[confirmar-preditor] CONFIRMACAO REAL: calibra 10^5..10^6, avalia 10^6..10^7 ...");
  const calib = subfaixa(pontosReais, CALIB_LO, CALIB_HI);
  const teste = subfaixa(pontosReais, TEST_LO, TEST_HI);
  const t1 = subfaixa(pontosReais, TEST_LO, T1_HI);
  const t2 = subfaixa(pontosReais, T1_HI, TEST_HI);

  const coefNulo = ajustar(calib, COLS_NULO);
  const coefCand = ajustar(calib, COLS_CAND);
  const coefLac = ajustar(calib, COLS_LAC);
  const coefAgg = ajustar(calib, COLS_AGG);
  const bCandidatoCalibrado = coefCand[3];

  const maeCandidatoT1 = maeSobre(t1, COLS_CAND, coefCand);
  const maeCandidatoT2 = maeSobre(t2, COLS_CAND, coefCand);
  const maeCandidatoTeste = maeSobre(teste, COLS_CAND, coefCand);
  const maeNuloT1 = maeSobre(t1, COLS_NULO, coefNulo);
  const maeNuloT2 = maeSobre(t2, COLS_NULO, coefNulo);
  const maeNuloTeste = maeSobre(teste, COLS_NULO, coefNulo);
  const maeLacunaT1 = maeSobre(t1, COLS_LAC, coefLac);
  const maeLacunaT2 = maeSobre(t2, COLS_LAC, coefLac);
  const maeLacunaTeste = maeSobre(teste, COLS_LAC, coefLac);
  const maeLacunaAgregadaTeste = maeSobre(teste, COLS_AGG, coefAgg);

  const razaoCandidatoNuloTeste = maeCandidatoTeste / maeNuloTeste;
  const razaoCandidatoLacunaTeste = maeCandidatoTeste / maeLacunaTeste;
  const vantagemPreditivaReal = 1 - maeCandidatoTeste / maeNuloTeste;

  // R^2 detrended dentro de cada sub-faixa (r4-r7)
  const r2CandidatoT1 = r2Detrended(t1, (pt) => pt.Estar);
  const r2CandidatoT2 = r2Detrended(t2, (pt) => pt.Estar);
  const r2LacunaT1 = r2Detrended(t1, (pt) => pt.gapln);
  const r2LacunaT2 = r2Detrended(t2, (pt) => pt.gapln);

  // Diagnostico de extrapolacao (residuo do nulo na faixa de teste)
  const residuoNuloTeste = teste.map((pt) => pt.O - prever(pt, COLS_NULO, coefNulo));
  const viesNuloTeste = mediaArr(residuoNuloTeste);
  const desvioPadraoResiduoNuloTeste = desvioArr(residuoNuloTeste);
  const razaoViesRuidoNuloTeste = Math.abs(viesNuloTeste) / desvioPadraoResiduoNuloTeste;

  // RMS de O na faixa de teste (guarda numerica r12)
  const rmsOscilacaoTeste = Math.sqrt(mediaArr(teste.map((pt) => pt.O * pt.O)));

  console.log(
    `[confirmar-preditor] REAL: razaoCandNulo=${razaoCandidatoNuloTeste.toFixed(4)} ` +
      `bCand=${bCandidatoCalibrado.toExponential(3)} ` +
      `r2CandT1=${r2CandidatoT1.toFixed(4)} r2LacT1=${r2LacunaT1.toFixed(4)} ` +
      `rmsO=${rmsOscilacaoTeste.toExponential(3)}`
  );

  // ============ Distribuicao nula (Artigo 3.2) — MESMO pipeline recalculado ============
  // >= 1000 replicas por modelo; geradores gerarSequenciaCramer/Paridade; a
  // estatistica DESTA proposta (`1 - MAE_cand/MAE_nulo`) e recalculada em cada
  // replica exatamente como nos primos reais. PROIBIDO reaproveitar research:nulos.
  function distribuicaoNula(gerador, nomeRng) {
    const rng = criarRng(seed + nomeRng.length * 7919); // mesmo padrao de pesquisa-gerar-nulos
    const vantagens = [];
    for (let r = 0; r < replicas; r += 1) {
      const seq = gerador(limite, rng);
      const res = vantagemPreditiva(seq);
      if (res) vantagens.push(res.vantagem);
      if ((r + 1) % 100 === 0) {
        console.log(
          `[confirmar-preditor] nula ${nomeRng}: ${r + 1}/${replicas} ` +
            `(t=${((Date.now() - inicio) / 1000).toFixed(0)}s)`
        );
      }
    }
    const abaixo = vantagens.filter((v) => v < vantagemPreditivaReal).length;
    const percentil = (100 * abaixo) / vantagens.length;
    return { percentil, replicasValidas: vantagens.length, vantagens };
  }

  console.log("[confirmar-preditor] nula Cramer ...");
  const nulaCramer = distribuicaoNula(gerarSequenciaCramer, "cramer");
  console.log("[confirmar-preditor] nula Paridade ...");
  const nulaParidade = distribuicaoNula(gerarSequenciaParidade, "paridade");
  const percentilVantagemContraNulosCramer = nulaCramer.percentil;
  const percentilVantagemContraNulosParidade = nulaParidade.percentil;

  // ============ JSON consolidado ============
  const metricas = {
    // MAE dos modelos aninhados
    maeCandidatoT1,
    maeCandidatoT2,
    maeCandidatoTeste,
    maeNuloT1,
    maeNuloT2,
    maeNuloTeste,
    maeLacunaT1,
    maeLacunaT2,
    maeLacunaTeste,
    maeLacunaAgregadaTeste,
    // Razoes
    razaoCandidatoNuloTeste,
    razaoCandidatoLacunaTeste,
    // R^2 detrended por sub-faixa
    r2CandidatoT1,
    r2CandidatoT2,
    r2LacunaT1,
    r2LacunaT2,
    // Vantagem preditiva e nulas
    vantagemPreditivaReal,
    percentilVantagemContraNulosCramer,
    percentilVantagemContraNulosParidade,
    replicasPorModeloNulo: replicas,
    seedNulos: seed,
    // Guarda numerica (Artigo 4)
    maxErroRelFloat,
    sinalMinimoPromovivel,
    rmsOscilacaoTeste,
    // Sanidade de li
    liSanidade,
    // Novas (aninhamento / diagnostico de extrapolacao)
    bCandidatoCalibrado,
    viesNuloTeste,
    desvioPadraoResiduoNuloTeste,
    razaoViesRuidoNuloTeste,
    // Ensaio (diagnostico, FORA do motor de veredito)
    maeCandidatoEnsaio,
    maeNuloEnsaio,
    maeLacunaEnsaio,
    razaoCandidatoNuloEnsaio,
    razaoCandidatoLacunaEnsaio,
    razaoViesRuidoNuloEnsaio,
  };

  const carimbo = criarCarimboArquivo();
  const baseDir = path.join(__dirname, "..", "pesquisa");
  const saidaPath = path.join(baseDir, "dados", `confirmacao-P004-${carimbo}.json`);

  salvarJson(saidaPath, {
    proposta: "P-004",
    tarefa: "T-007",
    geradoEm: new Date().toISOString(),
    parametros: {
      limite,
      replicasPorModeloNulo: replicas,
      seed,
      oraculoJson,
      particaoT1T2: "sqrt(10)*10^6",
      convencaoLi: "Ei(ln x) sem offset (valor principal de Cauchy)",
      faixaCalibracao: "10^5 < p <= 10^6",
      faixaTeste: "10^6 < p <= 10^7",
      faixaEnsaioCalibracao: "10^5 < p <= 5*10^5",
      faixaEnsaioTeste: "5*10^5 < p <= 10^6",
    },
    contagens: {
      pontosCalibracao: calib.length,
      pontosTeste: teste.length,
      pontosT1: t1.length,
      pontosT2: t2.length,
      pontosEnsaioCalibracao: ensCalib.length,
      pontosEnsaioTeste: ensTeste.length,
      replicasValidasCramer: nulaCramer.replicasValidas,
      replicasValidasParidade: nulaParidade.replicasValidas,
    },
    coeficientes: {
      nulo: coefNulo,
      candidato: coefCand,
      lacuna: coefLac,
      agregado: coefAgg,
    },
    metricas,
  });

  console.log(`[confirmar-preditor] CONCLUIDO em ${((Date.now() - inicio) / 1000).toFixed(0)}s`);
  console.log(`[confirmar-preditor] JSON: ${saidaPath}`);
}

main();
