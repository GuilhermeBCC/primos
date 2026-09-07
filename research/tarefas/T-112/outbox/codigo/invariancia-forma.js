#!/usr/bin/env node
"use strict";
// T-112 — Q(W) = P75/P25 e invariante a troca de media_recente_horas por
// mediana_recente_horas na grade primaria de RES-T-106?
//
// LE SOMENTE O BUNDLE. Nao abre o repositorio, nao usa rede, nao grava nada.
// Quatro entradas, todas de research/tarefas/T-112/bundle/:
//
//   replay.js        arquivos/research/tarefas/T-106/outbox/codigo/replay.js
//                    (sha256 dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a)
//                    O INSTRUMENTO. Usamos `vazaoAsOf`, `grade` e `GRADE_W`.
//                    NAO chamamos `carregarCadeias`: ela varreria research/tarefas vivo, que
//                    esta fora do bundle. O unico require relativo de replay.js esta DENTRO
//                    dessa funcao, entao nao chama-la mantem o arquivo carregavel sozinho e
//                    OP-394 (o congelamento nao fecha transitivamente os require) nao o alcanca.
//
//   estatistica.js   arquivos/research/tarefas/T-107/outbox/codigo/estatistica.js
//                    (sha256 4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650)
//                    A FORMULA. Usamos `quantil`, `razaoInterquartil` e `amplitude` VERBATIM,
//                    para que a diferenca de ordenacao seja atribuivel a forma da grandeza e
//                    nao a uma reimplementacao minha. `postos` e `vetorDePostos` nao sao
//                    exportados por ele; estao reproduzidos abaixo e o programa CONFERE a
//                    reproducao contra o texto do arquivo congelado, em vez de declarar
//                    igualdade por inspecao (papel, secao 2).
//
//   varredura_w.txt  arquivos/research/tarefas/T-106/outbox/tabelas/varredura_w.txt
//                    (sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12)
//                    A tabela publicada contra a qual o GT1 confere. As colunas usadas estao
//                    transcritas nas constantes PUB_* abaixo.
//
//   instrucoes.md    o bloco de cadeia de eventos congelada
//                    (sha256 9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd,
//                    28.428 B em LF, 101 tarefas, 836 eventos, at <= 2026-08-24T12:00:00Z)
//                    A FONTE que replay.js le.
//
// Ground truth (papel, secao 3), no output e nao em teste separado:
//   GT1  n e media_recente_horas, 70 celulas, contra varredura_w.txt congelado
//   GT2  A(W) com a media contra RES-T-106 secao 4
//   GT3  A(W) com a MEDIANA contra RES-T-106 secao 8.2  <- a unica que toca a forma nova
// Falhou qualquer uma, nenhum resultado deste programa vale.
//
// INTERFACE REUTILIZAVEL (module.exports, no fim do arquivo). As duas tarefas propostas em
// outbox/propostas.md reusam `carregarEntradas` e `serieDasDuasFormas` sem reimplementar o
// recorte do bloco de instrucoes.md, que e a parte facil de errar em silencio; `quadro`,
// `kendallTauB`, `postos` e `vetorDePostos` servem a qualquer comparacao de ordenacao futura.
// A proposta 2 (grade secundaria) so precisa passar outro nome de grade a `serieDasDuasFormas`.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");

const SHA_REPLAY = "dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a";
const SHA_ESTAT = "4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650";
const SHA_VARREDURA = "cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12";
const SHA_CADEIAS = "9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd";

// A ordenacao de referencia, literal de tarefa.md e de RES-T-107 secao 3.2.
const REFERENCIA = [5, 4, 1, 2, 7, 6, 3];

// Guarda pre-registrada em RES-T-106 secao 1.4: menos de 3 instantes com n >= 1 torna a
// estatistica NAO computavel para aquele W.
const MIN_INSTANTES_VALIDOS = 3;

// Regime que RC-T-107 achado 1 isola como o unico em que Q e exatamente invariante ao minimo.
const M_ROBUSTO = 5;

// Colunas publicadas contra as quais o ground truth confere.
const PUB_N = {
  0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6],
  5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76],
};
const PUB_MEDIA = {
  0.5: [0.5, 1.6, null, null, null], 1: [1, 1.3, 2.7, null, null], 2: [4.6, 1.2, 1.7, 9.8, null],
  3: [13.7, 3.2, 1.5, 10, 9.8], 5: [15.4, 11.7, 8.7, 12.5, 12.1], 7: [20.8, 16.8, 10.5, 10.2, 11],
  10: [17.7, 15.2, 15.7, 7.2, 7.3],
};
const PUB_A_MEDIA = { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2, 10: 2.5 };   // RES-T-106 sec. 4
const PUB_A_MEDIANA = { 0.5: 2.5, 1: 4.5, 2: 13, 3: 39, 5: 78, 7: 102, 10: 85 };   // RES-T-106 sec. 8.2
const PUB_ESTADOS = ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"];

const CRLF = /\r\n/g;
const lf = (buf) => Buffer.from(buf.toString("utf8").replace(CRLF, "\n"), "utf8");
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const r1 = (x) => (x === null || !Number.isFinite(x) ? x : Math.round(x * 10) / 10);
const r2 = (x) => (x === null || !Number.isFinite(x) ? x : Math.round(x * 100) / 100);
const validos = (serie) => serie.filter((v) => v !== null);

// --- 0. entradas: le o bundle e confere os digests antes de qualquer numero ----------------

function carregarEntradas(bundle = BUNDLE) {
  const q = (...partes) => path.join(bundle, ...partes);
  const caminhoReplay = q("arquivos/research/tarefas/T-106/outbox/codigo/replay.js");
  const caminhoEstat = q("arquivos/research/tarefas/T-107/outbox/codigo/estatistica.js");
  const bufReplay = fs.readFileSync(caminhoReplay);
  const bufEstat = fs.readFileSync(caminhoEstat);
  const bufVarredura = fs.readFileSync(q("arquivos/research/tarefas/T-106/outbox/tabelas/varredura_w.txt"));

  // O bloco de cadeias e o unico bloco cercado de instrucoes.md que comeca com a primeira tarefa.
  const textoInstrucoes = fs.readFileSync(q("instrucoes.md")).toString("utf8");
  const bruto = textoInstrucoes.split("```").find((b) => b.trimStart().startsWith('{"id":"T-001"'));
  if (!bruto) throw new Error("bloco de cadeia de eventos ausente de instrucoes.md");
  const bufCadeias = lf(Buffer.from(bruto.replace(/^\r?\n/, ""), "utf8"));

  const digests = [
    { entrada: "replay.js", esperado: SHA_REPLAY, obtido: sha(bufReplay), bytes: bufReplay.length },
    { entrada: "estatistica.js", esperado: SHA_ESTAT, obtido: sha(bufEstat), bytes: bufEstat.length },
    { entrada: "varredura_w.txt (LF)", esperado: SHA_VARREDURA, obtido: sha(lf(bufVarredura)), bytes: lf(bufVarredura).length },
    { entrada: "cadeias congeladas (LF)", esperado: SHA_CADEIAS, obtido: sha(bufCadeias), bytes: bufCadeias.length },
  ].map((d) => ({ ...d, bate: d.esperado === d.obtido }));

  const cadeias = bufCadeias.toString("utf8").trim().split("\n").map(JSON.parse)
    .map((c) => ({ id: c.id, eventos: c.ev.map(([at, destino]) => ({ at, destino })) }));

  return { digests, cadeias, textoEstatistica: bufEstat.toString("utf8"), R: require(caminhoReplay), E: require(caminhoEstat) };
}

// --- 1. postos e vetorDePostos, reproduzidos e CONFERIDOS contra o original ----------------
//
// estatistica.js define os dois mas nao os exporta, e a comparacao do criterio de morte e
// contra um vetor produzido por essa exata definicao de posto (posto minimo em empate,
// decrescente por valor). Reimplementar convidaria a divergencia inatribuivel entre "a forma
// mudou a ordenacao" e "o meu posto empata diferente".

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

const vetorDePostos = (p, ws) => ws.filter((w) => p[w] !== undefined).map((w) => p[w]).join(",");

// Compara o texto da copia com o texto do arquivo congelado, sem tolerancia: se `estatistica.js`
// mudar, isto avisa em vez de produzir numero silenciosamente incomparavel.
function conferirCopia(nome, funcao, texto) {
  const alvo = funcao.toString().replace(CRLF, "\n");
  return { nome, presente: texto.replace(CRLF, "\n").includes(alvo), bytes: alvo.length };
}

// --- 2. a serie, pelas duas formas, do instrumento congelado -------------------------------
//
// `gargalo` E o tratamento primario "top-1 movel" de RES-T-106 secao 1.6: o estado que e
// vazao.gargalo em cada instante, que e o que o codigo publicado le.

function serieDasDuasFormas(R, cadeias, nomeGrade = "primaria") {
  const instantes = R.grade(nomeGrade);
  const saidas = instantes.map((s) => R.vazaoAsOf(cadeias, Date.parse(s)));
  const serie = { media: {}, mediana: {} };
  const nPorW = {};
  for (const w of R.GRADE_W) {
    nPorW[w] = saidas.map((s) => s.gargalo.janela[w].n);
    serie.media[w] = saidas.map((s) => s.gargalo.janela[w].media_recente_horas);
    serie.mediana[w] = saidas.map((s) => s.gargalo.janela[w].mediana_recente_horas);
  }
  return { instantes, saidas, serie, nPorW, estados: saidas.map((s) => s.gargalo.estado) };
}

// --- 3. ground truth ------------------------------------------------------------------------

function gt1(R, serie, nPorW, estados) {
  const linhas = [];
  let conferem = 0;
  let total = 0;
  for (const w of R.GRADE_W) {
    const okN = nPorW[w].map((v, i) => v === PUB_N[w][i]);
    const okM = serie.media[w].map((v, i) => v === PUB_MEDIA[w][i]);
    total += okN.length + okM.length;
    conferem += okN.filter(Boolean).length + okM.filter(Boolean).length;
    linhas.push({ w, n: nPorW[w], n_publicado: PUB_N[w], media: serie.media[w], media_publicada: PUB_MEDIA[w], celulas_ok: okN.filter(Boolean).length + okM.filter(Boolean).length, de: 10 });
  }
  const estadosOk = JSON.stringify(estados) === JSON.stringify(PUB_ESTADOS);
  return { nome: "GT1 — n e media_recente_horas contra varredura_w.txt", linhas, conferem, total, estados, estados_publicados: PUB_ESTADOS, estados_ok: estadosOk, passou: conferem === total && estadosOk };
}

function gtA(nome, R, E, serieDaForma, publicada) {
  const linhas = R.GRADE_W.map((w) => {
    const v = validos(serieDaForma[w]);
    const bruto = v.length ? E.amplitude(serieDaForma[w]) : null;
    const arred = r1(bruto);
    return { w, m: v.length, min: v.length ? Math.min(...v) : null, max: v.length ? Math.max(...v) : null, A_recomputado: r2(bruto), A_arredondado: arred, A_publicado: publicada[w], bate: arred === publicada[w] };
  });
  return { nome, linhas, conferem: linhas.filter((l) => l.bate).length, total: linhas.length, passou: linhas.every((l) => l.bate) };
}

// --- 4. Q sob uma forma ---------------------------------------------------------------------

function quadro(forma, R, E, serie) {
  const Q = {};
  const A = {};
  const m = {};
  const linhas = R.GRADE_W.map((w) => {
    const v = validos(serie[forma][w]).sort((a, b) => a - b);
    m[w] = v.length;
    A[w] = v.length ? E.amplitude(serie[forma][w]) : null;
    Q[w] = v.length ? E.razaoInterquartil(serie[forma][w]) : null;
    return {
      w,
      m: v.length,
      guarda: v.length >= MIN_INSTANTES_VALIDOS ? "ok" : "REPROVA",
      serie: serie[forma][w],
      min: v.length ? r1(v[0]) : null,
      p25: v.length ? r2(E.quantil(v, 0.25)) : null,
      p75: v.length ? r2(E.quantil(v, 0.75)) : null,
      max: v.length ? r1(v[v.length - 1]) : null,
      A: r2(A[w]),
      Q: r2(Q[w]),
    };
  });
  const admissiveis = R.GRADE_W.filter((w) => m[w] >= MIN_INSTANTES_VALIDOS);
  const robustos = R.GRADE_W.filter((w) => m[w] >= M_ROBUSTO);
  const pQ = postos(Q, R.GRADE_W);
  const pA = postos(A, R.GRADE_W);
  for (const l of linhas) { l.posto_Q = pQ[l.w]; l.posto_A = pA[l.w]; }
  const maior = (valores) => {
    const cs = R.GRADE_W.filter((w) => valores[w] !== null && valores[w] !== undefined);
    return cs.length ? cs.reduce((b, w) => (valores[w] > valores[b] ? w : b)) : null;
  };
  return {
    forma, linhas, admissiveis, robustos, Q, A, m,
    postos_Q_sete: vetorDePostos(pQ, R.GRADE_W),
    postos_A_sete: vetorDePostos(pA, R.GRADE_W),
    postos_Q_admissiveis: vetorDePostos(postos(Q, admissiveis), admissiveis),
    postos_Q_robustos: vetorDePostos(postos(Q, robustos), robustos),
    argmax_Q: maior(Q),
    argmax_A: maior(A),
  };
}

// --- 5. magnitude da diferenca entre dois vetores de posto ---------------------------------
//
// Tau-b, e nao tau-a, porque o esquema de posto minimo de `postos` produz empate quando dois W
// tem valor identico. Os empates sao contados e publicados ao lado do tau.

function kendallTauB(a, b) {
  let concordantes = 0;
  let discordantes = 0;
  let empatesA = 0;
  let empatesB = 0;
  for (let i = 0; i < a.length; i += 1) {
    for (let j = i + 1; j < a.length; j += 1) {
      const da = Math.sign(a[i] - a[j]);
      const db = Math.sign(b[i] - b[j]);
      if (da === 0 && db === 0) { empatesA += 1; empatesB += 1; continue; }
      if (da === 0) { empatesA += 1; continue; }
      if (db === 0) { empatesB += 1; continue; }
      if (da === db) concordantes += 1; else discordantes += 1;
    }
  }
  const n0 = (a.length * (a.length - 1)) / 2;
  const den = Math.sqrt((n0 - empatesA) * (n0 - empatesB));
  return { concordantes, discordantes, empates_a: empatesA, empates_b: empatesB, pares: n0, tau_b: den === 0 ? null : (concordantes - discordantes) / den };
}

// --- 6. o mecanismo: a mediana colapsa onde a media nao colapsa? ---------------------------
//
// RES-T-106 secao 7.1 mede a causa candidata: a mediana da janela fica em ~0,1h sempre que a
// janela contem o lote de represamento, entao cresce em amplitude onde a media achata. O teste
// que a separa de acaso e a razao mediana/media por instante.

function mecanismo(R, serie) {
  return R.GRADE_W.map((w) => ({
    w,
    razao_mediana_sobre_media: serie.media[w].map((mv, i) => {
      const md = serie.mediana[w][i];
      return mv === null || md === null || mv === 0 ? null : r2(md / mv);
    }),
    media: serie.media[w],
    mediana: serie.mediana[w],
  }));
}

// --- medir: a rodada inteira, como objeto -------------------------------------------------

function medir(bundle = BUNDLE) {
  const { digests, cadeias, textoEstatistica, R, E } = carregarEntradas(bundle);
  const copias = [
    conferirCopia("postos", postos, textoEstatistica),
    conferirCopia("vetorDePostos", vetorDePostos, textoEstatistica),
  ];

  const { serie, nPorW, estados } = serieDasDuasFormas(R, cadeias, "primaria");

  const groundTruth = [
    gt1(R, serie, nPorW, estados),
    gtA("GT2 — A(W) com a media contra RES-T-106 secao 4", R, E, serie.media, PUB_A_MEDIA),
    gtA("GT3 — A(W) com a MEDIANA contra RES-T-106 secao 8.2", R, E, serie.mediana, PUB_A_MEDIANA),
  ];

  const qMedia = quadro("media", R, E, serie);
  const qMediana = quadro("mediana", R, E, serie);

  const vetorReferencia = REFERENCIA.join(",");
  const vetorMediana = qMediana.postos_Q_sete;
  const postosMediana = vetorMediana.split(",").map(Number);
  const detalhe = R.GRADE_W.map((w, i) => ({ w, referencia: REFERENCIA[i], mediana: postosMediana[i], mudou: REFERENCIA[i] !== postosMediana[i] }));

  return {
    entradas: digests,
    copias_verbatim: copias,
    estados_de_gargalo: estados,
    ground_truth: groundTruth,
    ground_truth_passou: groundTruth.every((g) => g.passou),
    // Sem este controle a comparacao do criterio de morte ficaria sem chao.
    media_reproduz_RES_T_107_secao_3_2: qMedia.postos_Q_sete === vetorReferencia,
    quadro_media: qMedia,
    quadro_mediana: qMediana,
    criterio_de_morte: {
      leitura: "permutacao completa dos sete W, fixada em tarefa.md",
      referencia: vetorReferencia,
      obtido_sob_a_forma_mediana: vetorMediana,
      dispara: vetorMediana === vetorReferencia,
      postos_que_mudaram: detalhe.filter((x) => x.mudou).map((x) => x.w),
      quantos_mudaram: detalhe.filter((x) => x.mudou).length,
      detalhe,
      kendall: kendallTauB(REFERENCIA, postosMediana),
      nulo: "1/7! = 1.984e-4 sob permutacao aleatoria uniforme dos sete W",
    },
    leituras_secundarias: {
      admissiveis_guarda_3: { ws: qMediana.admissiveis, media: qMedia.postos_Q_admissiveis, mediana: qMediana.postos_Q_admissiveis, mesma: qMedia.postos_Q_admissiveis === qMediana.postos_Q_admissiveis },
      robustos_m_maior_igual_5: { ws: qMediana.robustos, media: qMedia.postos_Q_robustos, mediana: qMediana.postos_Q_robustos, mesma: qMedia.postos_Q_robustos === qMediana.postos_Q_robustos },
      argmax: { media: qMedia.argmax_Q, mediana: qMediana.argmax_Q, mesma: qMedia.argmax_Q === qMediana.argmax_Q },
    },
    mecanismo: mecanismo(R, serie),
  };
}

function main() {
  process.stdout.write(`${JSON.stringify(medir(), null, 2)}\n`);
}

if (require.main === module) main();

module.exports = {
  BUNDLE, REFERENCIA, MIN_INSTANTES_VALIDOS, M_ROBUSTO,
  PUB_N, PUB_MEDIA, PUB_A_MEDIA, PUB_A_MEDIANA, PUB_ESTADOS,
  carregarEntradas, serieDasDuasFormas, conferirCopia, postos, vetorDePostos,
  gt1, gtA, quadro, kendallTauB, mecanismo, medir, main,
};
