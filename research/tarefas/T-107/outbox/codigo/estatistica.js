#!/usr/bin/env node
"use strict";
// T-107 — razao interquartil Q(W) = P75/P25 contra a amplitude A(W) = max/min.
//
// Nao le o repositorio, nao usa rede, nao grava nada. Toda entrada esta HARDCODED abaixo e vem
// de tabela congelada no bundle de T-107:
//
//   OITO_PONTOS       RES-T-072 secao 5, coluna "valores nos 8 pontos", congelada em
//                     bundle/arquivos/research/tarefas/T-072/outbox/resultado.md
//                     (sha256 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f)
//   PRIMARIA          bundle/instrucoes.md, "Dados transcritos", bloco "primario — top-1 movel",
//                     transcrito na etapa 0 de research/tarefas/T-106/outbox/tabelas/varredura_w.txt
//                     (sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12)
//   SECUNDARIA        mesma fonte, bloco "grade secundaria" — SO sensibilidade, fora do criterio
//                     de morte.
//
// `null` significa n = 0 no instante: medida ausente, e nao zero. Instante ausente NAO entra na
// estatistica, exatamente como em RES-T-106 secao 1.4 ("sobre os instantes com n >= 1").
//
// Ground truth (papel, secao 3): antes de qualquer Q, o programa recomputa A(W) das duas grades
// do criterio de morte e confere contra a coluna publicada. Falhou a conferencia, nenhum
// resultado deste programa vale.

// --- entradas congeladas -----------------------------------------------------------------

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

// RES-T-072 secao 5. Ordem: 12, 13, 14, 15, 16, 18, 19 e 19/ago (vivo).
const OITO_PONTOS = {
  0.5: [16.5, 26, 46.4, 31.3, 15.6, 19.2, 11.7, 2.8],
  1:   [9.6, 26, 44.9, 32.3, 11, 25.9, 14.8, 1.5],
  2:   [9.6, 10.1, 41.8, 32, 26.9, 27.4, 20.7, 14.8],
  3:   [9.6, 10.1, 22.9, 25, 27.4, 24.1, 22.7, 20],
  5:   [9.6, 10.1, 22.9, 20.1, 18.9, 27.4, 25.1, 17],
  7:   [9.6, 10.1, 22.9, 20.1, 18.9, 21.2, 22.9, 23.3],
  10:  [9.6, 10.1, 22.9, 20.1, 18.9, 21.2, 20.2, 19.4],
};
// Coluna "amplitude max/min" da mesma tabela, para a conferencia.
const A_OITO_PUBLICADA = { 0.5: 16.6, 1: 29.9, 2: 4.4, 3: 2.9, 5: 2.9, 7: 2.4, 10: 2.4 };

// Grade primaria de RES-T-106, tratamento primario (top-1 movel). 12:00Z de 20 a 24/ago.
const PRIMARIA = {
  0.5: [0.5, 1.6, null, null, null],
  1:   [1, 1.3, 2.7, null, null],
  2:   [4.6, 1.2, 1.7, 9.8, null],
  3:   [13.7, 3.2, 1.5, 10, 9.8],
  5:   [15.4, 11.7, 8.7, 12.5, 12.1],
  7:   [20.8, 16.8, 10.5, 10.2, 11],
  10:  [17.7, 15.2, 15.7, 7.2, 7.3],
};
const A_PRIMARIA_PUBLICADA = { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2, 10: 2.5 };

// Grade secundaria, 21 instantes de 6 em 6h. SO sensibilidade — nao entra no criterio de morte.
const SECUNDARIA = {
  0.5: [2, 1.1, 0.5, 0.8, 1.1, 1.5, 1.6, 1.3, 2.7, 4, null, null, null, null, null, null, null, null, null, null, 49.5],
  1:   [1.6, 1.1, 1, 1, 0.8, 1.2, 1.3, 1.4, 2.1, 2.7, 2.7, 0.1, null, null, null, null, null, null, null, null, 49.5],
  2:   [11.5, 9.3, 4.6, 3.6, 1, 1.2, 1.2, 1.2, 1.4, 1.6, 1.7, 7.6, 6.1, 9.5, 9.8, 0.1, null, null, null, null, 49.5],
  3:   [19.2, 14.7, 13.7, 11.7, 6.5, 5.7, 3.2, 2.8, 1.4, 1.5, 1.5, 12, 12.1, 10.7, 10, 7.6, 6.1, 9.5, 9.8, 0.1, 49.5],
  5:   [16.1, 16.3, 15.4, 13.6, 13, 11.7, 11.7, 10.9, 10.1, 8.7, 8.7, 11, 11.7, 11.7, 12.5, 13.1, 14.1, 12.7, 12.1, 12, 24.3],
  7:   [22.9, 21.6, 20.8, 19.2, 18.4, 16.8, 16.8, 15.1, 9.9, 10.5, 10.5, 9.7, 9.8, 10.2, 10.2, 10.4, 10.6, 11, 11, 11, 20.8],
  10:  [19.1, 18.1, 17.7, 16.7, 16.1, 15.2, 15.2, 14.7, 14.4, 15.7, 15.7, 6.3, 7, 7.2, 7.2, 7.2, 7.2, 7.3, 7.3, 7.5, 16.6],
};
const A_SECUNDARIA_PUBLICADA = { 0.5: 99, 1: 495, 2: 495, 3: 495, 5: 2.8, 7: 2.4, 10: 3 };

// A guarda pre-registrada em RES-T-106 secao 1.4: menos de 3 instantes com n >= 1 torna a
// estatistica NAO computavel para aquele W.
const MIN_INSTANTES_VALIDOS = 3;

// --- estatisticas ------------------------------------------------------------------------

const validos = (serie) => serie.filter((v) => v !== null);

// Quantil por interpolacao linear, tipo 7 (default de R e de numpy.percentile).
function quantil(ordenados, p) {
  const m = ordenados.length;
  if (m === 0) return null;
  if (m === 1) return ordenados[0];
  const h = (m - 1) * p;
  const baixo = Math.floor(h);
  const alto = Math.min(baixo + 1, m - 1);
  return ordenados[baixo] + (h - baixo) * (ordenados[alto] - ordenados[baixo]);
}

const amplitude = (serie) => {
  const v = validos(serie);
  if (!v.length) return null;
  return Math.max(...v) / Math.min(...v);
};

const razaoInterquartil = (serie) => {
  const v = validos(serie).sort((a, b) => a - b);
  if (!v.length) return null;
  const p25 = quantil(v, 0.25);
  return p25 === 0 ? Infinity : quantil(v, 0.75) / p25;
};

// Postos por valor decrescente. Empate recebe o mesmo posto (posto medio nao — posto minimo,
// que e o que "mesma ordenacao" quer dizer quando dois W sao indistinguiveis).
function postos(valorPorW, ws) {
  const pares = ws.map((w) => [w, valorPorW[w]]).filter(([, v]) => v !== null && v !== undefined);
  const ordenado = [...pares].sort((a, b) => b[1] - a[1]);
  const saida = {};
  let posto = 0;
  ordenado.forEach((par, indice) => {
    if (indice === 0 || par[1] !== ordenado[indice - 1][1]) posto = indice + 1;
    saida[par[0]] = posto;
  });
  return saida;
}

const argmax = (valorPorW, ws) => {
  const pares = ws.map((w) => [w, valorPorW[w]]).filter(([, v]) => v !== null && v !== undefined);
  if (!pares.length) return null;
  return pares.reduce((melhor, par) => (par[1] > melhor[1] ? par : melhor))[0];
};

const vetorDePostos = (p, ws) => ws.filter((w) => p[w] !== undefined).map((w) => p[w]).join(",");

const r1 = (x) => (x === null || x === undefined ? null : Math.round(x * 10) / 10);
const r2 = (x) => (x === null || x === undefined ? null : Math.round(x * 100) / 100);

// --- ground truth: recomputar A(W) e conferir contra o publicado --------------------------

function conferirA(nome, grade, publicada) {
  const linhas = [];
  let falhas = 0;
  for (const w of GRADE_W) {
    const recomputado = amplitude(grade[w]);
    const arredondado = r1(recomputado);
    const bate = arredondado === publicada[w];
    if (!bate) falhas += 1;
    linhas.push({ w, recomputado: r2(recomputado), arredondado, publicado: publicada[w], bate });
  }
  return { nome, linhas, falhas };
}

// --- comparacao ---------------------------------------------------------------------------

function comparar(nome, grade) {
  const A = {}, Q = {}, mValidos = {};
  for (const w of GRADE_W) {
    const v = validos(grade[w]);
    mValidos[w] = v.length;
    A[w] = amplitude(grade[w]);
    Q[w] = razaoInterquartil(grade[w]);
  }
  const admissiveis = GRADE_W.filter((w) => mValidos[w] >= MIN_INSTANTES_VALIDOS);

  const postosA = postos(A, GRADE_W), postosQ = postos(Q, GRADE_W);
  const postosAadm = postos(A, admissiveis), postosQadm = postos(Q, admissiveis);

  return {
    nome,
    admissiveis,
    reprovadosPelaGuarda: GRADE_W.filter((w) => mValidos[w] < MIN_INSTANTES_VALIDOS),
    linhas: GRADE_W.map((w) => ({
      w,
      m: mValidos[w],
      guarda: mValidos[w] >= MIN_INSTANTES_VALIDOS ? "ok" : "REPROVA",
      min: r1(Math.min(...validos(grade[w]))),
      p25: r2(quantil(validos(grade[w]).sort((a, b) => a - b), 0.25)),
      p75: r2(quantil(validos(grade[w]).sort((a, b) => a - b), 0.75)),
      max: r1(Math.max(...validos(grade[w]))),
      A: r2(A[w]),
      Q: r2(Q[w]),
      postoA: postosA[w],
      postoQ: postosQ[w],
    })),
    O1: {
      A: vetorDePostos(postosA, GRADE_W),
      Q: vetorDePostos(postosQ, GRADE_W),
      mesma: vetorDePostos(postosA, GRADE_W) === vetorDePostos(postosQ, GRADE_W),
    },
    O2: { A: argmax(A, GRADE_W), Q: argmax(Q, GRADE_W), mesma: argmax(A, GRADE_W) === argmax(Q, GRADE_W) },
    O3: {
      A: vetorDePostos(postosAadm, admissiveis),
      Q: vetorDePostos(postosQadm, admissiveis),
      mesma: vetorDePostos(postosAadm, admissiveis) === vetorDePostos(postosQadm, admissiveis),
    },
  };
}

// --- controle de ruptura: perturbar SO o minimo e medir o que cada estatistica faz ---------
//
// Este e o teste que distingue "Q ordena diferente por acaso" de "Q ordena diferente porque e
// insensivel ao minimo". Substitui o menor valor valido da serie por uma sequencia de valores
// cada vez menores, mantendo TODO o resto igual, e reporta A e Q em cada caso. Uma estatistica
// com ponto de ruptura zero diverge; uma com ponto de ruptura positivo nao se move.
function controleRuptura(serie, fatores = [1, 0.5, 0.1, 0.01, 0.001]) {
  const v = validos(serie);
  const minimo = Math.min(...v);
  const indice = serie.indexOf(minimo);
  return fatores.map((f) => {
    const perturbada = serie.map((x, i) => (i === indice ? minimo * f : x));
    return { fator: f, minimo: r2(minimo * f), A: r2(amplitude(perturbada)), Q: r2(razaoInterquartil(perturbada)) };
  });
}

// --- main ----------------------------------------------------------------------------------

function main() {
  const gt = [
    conferirA("oito pontos (RES-T-072 sec. 5)", OITO_PONTOS, A_OITO_PUBLICADA),
    conferirA("grade primaria (RES-T-106 sec. 4)", PRIMARIA, A_PRIMARIA_PUBLICADA),
    conferirA("grade secundaria (RES-T-106 sec. 7.2)", SECUNDARIA, A_SECUNDARIA_PUBLICADA),
  ];
  const totalFalhas = gt.reduce((s, g) => s + g.falhas, 0);

  const comparacoes = [
    comparar("oito pontos (RES-T-047 sec. 4 / RES-T-072 sec. 5)", OITO_PONTOS),
    comparar("grade primaria (RES-T-106 sec. 1.3.2)", PRIMARIA),
    comparar("grade secundaria — SO sensibilidade", SECUNDARIA),
  ];

  // O criterio de morte olha SO as duas primeiras.
  const criterio = ["O1", "O2", "O3"].map((leitura) => ({
    leitura,
    oitoPontos: comparacoes[0][leitura].mesma,
    gradePrimaria: comparacoes[1][leitura].mesma,
    dispara: comparacoes[0][leitura].mesma && comparacoes[1][leitura].mesma,
  }));

  const ruptura = [
    { grade: "oito pontos", w: 1, tabela: controleRuptura(OITO_PONTOS[1]) },
    { grade: "primaria", w: 3, tabela: controleRuptura(PRIMARIA[3]) },
    { grade: "primaria", w: 2, tabela: controleRuptura(PRIMARIA[2]) },
    { grade: "secundaria", w: 3, tabela: controleRuptura(SECUNDARIA[3]) },
    { grade: "primaria", w: 0.5, tabela: controleRuptura(PRIMARIA[0.5]) },
  ];

  process.stdout.write(`${JSON.stringify({
    ground_truth: gt,
    controle_ruptura: ruptura,
    ground_truth_falhas: totalFalhas,
    comparacoes,
    criterio_de_morte: criterio,
    dispara_sob_a_leitura_governante_O1: criterio[0].dispara,
  }, null, 2)}\n`);
}

if (require.main === module) main();
module.exports = { amplitude, quantil, razaoInterquartil, comparar, GRADE_W, OITO_PONTOS, PRIMARIA, SECUNDARIA };
