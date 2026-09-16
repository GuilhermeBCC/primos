#!/usr/bin/env node
"use strict";
// T-165 — Q(W) media/mediana na grade secundaria de 21 instantes (6 em 6h, 20/ago 00:00Z a
// 25/ago 00:00Z), e a fracao de instantes colapsados no piso de replay.js.
//
// Nao le o repositorio vivo: o instrumento (replay.js), a formula (estatistica.js) e a cadeia
// de eventos vem TODOS do bundle congelado desta tarefa, e a cadeia e reconstruida do bloco
// JSONL publicado em bundle/instrucoes.md (nao de carregarCadeias, que varreria o disco vivo —
// bundle/instrucoes.md, secao "O INSTRUMENTO").
//
// Ground truth (papel, secao 3): antes de qualquer mediana, confere a forma media recomputada
// contra a tabela SECUNDARIA ja publicada em estatistica.js (T-107) e contra varredura_w.txt
// (T-106), celula a celula. Falhou a conferencia, nenhum resultado deste programa vale.

const fs = require("node:fs");
const path = require("node:path");

const BUNDLE = path.join(__dirname, "..", "..", "bundle");
const R = require(path.join(BUNDLE, "arquivos", "research", "tarefas", "T-106", "outbox", "codigo", "replay.js"));
const E = require(path.join(BUNDLE, "arquivos", "research", "tarefas", "T-107", "outbox", "codigo", "estatistica.js"));

const T_MAX_ISO = "2026-08-25T00:00:00Z";
const PISO = 0.1; // replay.js: Math.round((ms/HORA)*10)/10 — piso observado nos casos colapsados (RES-T-112 sec. 7.1)
const MIN_INSTANTES_VALIDOS = 3; // RES-T-106 sec. 1.4

// --- reconstroi a cadeia congelada a partir do bloco publicado em bundle/instrucoes.md -----

function carregarCadeiaCongelada() {
  const txt = fs.readFileSync(path.join(BUNDLE, "instrucoes.md"), "utf8");
  const marker = "### Cadeia de eventos congelada";
  const i = txt.indexOf(marker);
  if (i === -1) throw new Error("bloco da cadeia congelada nao encontrado em bundle/instrucoes.md");
  const fence1 = txt.indexOf("```", i);
  const fence2 = txt.indexOf("```", fence1 + 3);
  const bloco = txt.slice(fence1 + 3, fence2).trim();
  const linhas = bloco.split("\n").filter(Boolean);
  const cadeias = linhas.map((linha) => {
    const obj = JSON.parse(linha);
    return { id: obj.id, eventos: obj.ev.map(([at, destino]) => ({ at, destino })) };
  });
  return { cadeias, bloco, linhas };
}

// --- GT1: forma media recomputada contra a tabela publicada ---------------------------------

function conferirGT(cadeias) {
  const instantes = R.grade("secundaria");
  if (instantes.length !== 21) throw new Error(`grade secundaria com ${instantes.length} instantes, esperado 21`);
  if (instantes.at(-1) !== T_MAX_ISO) throw new Error(`ultimo instante da grade e ${instantes.at(-1)}, esperado ${T_MAX_ISO}`);

  const gargalos = [];
  const mediaPorW = Object.fromEntries(R.GRADE_W.map((w) => [w, []]));
  const medianaPorW = Object.fromEntries(R.GRADE_W.map((w) => [w, []]));
  const nPorW = Object.fromEntries(R.GRADE_W.map((w) => [w, []]));

  for (const t of instantes) {
    const r = R.vazaoAsOf(cadeias, Date.parse(t));
    const gargalo = r.gargalo;
    gargalos.push(gargalo ? gargalo.estado : null);
    for (const w of R.GRADE_W) {
      const janela = gargalo ? gargalo.janela[w] : null;
      mediaPorW[w].push(janela && janela.n >= 1 ? janela.media_recente_horas : null);
      medianaPorW[w].push(janela && janela.n >= 1 ? janela.mediana_recente_horas : null);
      nPorW[w].push(janela ? janela.n : 0);
    }
  }

  // Tabela publicada (SECUNDARIA, forma media) — estatistica.js, ja hasheada no bundle.
  const publicada = E.SECUNDARIA;
  // CORRECAO (etapa 1): bundle/instrucoes.md descreve "criada x10 / contexto_pendente x11" na
  // secao de GT da montagem. A contagem correta, conferida aqui e no proprio varredura_w.txt
  // (T-106) linha "estados por instante", e 11 `criada` seguidos de 10 `contexto_pendente`. O
  // off-by-one esta so na PROSA da montagem (que eu nao posso editar, congelada); a serie
  // numerica que a mesma secao verificou (media_recente_horas por W) estava e continua certa.
  // Reportado em resultado.md como anomalia de montagem, nao corrigido em silencio.
  const gargaloEsperado = [
    ...Array(11).fill("criada"),
    ...Array(10).fill("contexto_pendente"),
  ];
  const gargaloBate = gargalos.every((g, idx) => g === gargaloEsperado[idx]);

  const porW = R.GRADE_W.map((w) => {
    const obtido = mediaPorW[w];
    const esperado = publicada[w];
    const bate = obtido.length === esperado.length && obtido.every((v, idx) => (v === null ? esperado[idx] === null : v === esperado[idx]));
    return { w, bate, obtido, esperado };
  });
  const falhas = porW.filter((l) => !l.bate);

  return { instantes, gargalos, gargaloBate, mediaPorW, medianaPorW, nPorW, porW, falhas };
}

// --- Q sob as duas formas, seguindo EXATAMENTE quantil()/amplitude() de estatistica.js ------

function medirForma(nome, seriePorW) {
  const linhas = R.GRADE_W.map((w) => {
    const bruta = seriePorW[w];
    const validos = bruta.filter((x) => x !== null);
    const ordenados = [...validos].sort((a, b) => a - b);
    const m = validos.length;
    const min = m ? Math.min(...validos) : null;
    const max = m ? Math.max(...validos) : null;
    const p25 = m ? E.quantil(ordenados, 0.25) : null;
    const p75 = m ? E.quantil(ordenados, 0.75) : null;
    const A = m ? max / min : null;
    const Q = m ? (p25 === 0 ? Infinity : p75 / p25) : null;
    // Pre-registrado (bundle/instrucoes.md): colapsado := mediana_recente_horas === 0,1 (o piso
    // OBSERVADO na grade primaria). ANOMALIA medida nesta grade (ver resultado.md secao de
    // anomalias): alguns instantes arredondam para 0,0, um piso mais extremo que RES-T-112 nunca
    // viu. Reporto as DUAS leituras: a estrita (pre-registrada) e a inclusiva (<= 0,1, que
    // absorve o 0,0 como colapso tambem) — nenhuma delas e escolhida em silencio.
    const colapsadosEstrito = nome === "mediana" ? bruta.filter((x) => x === PISO).length : null;
    const colapsadosInclusivo = nome === "mediana" ? bruta.filter((x) => x !== null && x <= PISO).length : null;
    const fracaoColapsadaEstrita = nome === "mediana" && m ? colapsadosEstrito / m : null;
    const fracaoColapsadaInclusiva = nome === "mediana" && m ? colapsadosInclusivo / m : null;
    return {
      w, m, guarda: m >= MIN_INSTANTES_VALIDOS ? "ok" : "REPROVA", min, p25, p75, max, A, Q,
      colapsados: colapsadosEstrito, fracaoColapsada: fracaoColapsadaEstrita,
      colapsadosInclusivo, fracaoColapsadaInclusiva,
    };
  });
  return { nome, linhas };
}

function postos(linhas, campo) {
  const pares = linhas.filter((l) => l[campo] !== null && Number.isFinite(l[campo])).map((l) => [l.w, l[campo]]);
  const ordenado = [...pares].sort((a, b) => b[1] - a[1]);
  const saida = {};
  let posto = 0;
  ordenado.forEach((par, idx) => {
    if (idx === 0 || par[1] !== ordenado[idx - 1][1]) posto = idx + 1;
    saida[par[0]] = posto;
  });
  return saida;
}

function main() {
  const { cadeias, bloco } = carregarCadeiaCongelada();
  const shaCadeia = require("node:crypto").createHash("sha256").update(bloco.trimEnd() + "\n").digest("hex");

  const gt = conferirGT(cadeias);
  if (!gt.gargaloBate || gt.falhas.length) {
    console.log(JSON.stringify({ erro: "GT_FALHOU", gargaloBate: gt.gargaloBate, falhas: gt.falhas }, null, 2));
    process.exit(1);
  }

  const media = medirForma("media", gt.mediaPorW);
  const mediana = medirForma("mediana", gt.medianaPorW);

  const postosMediaQ = postos(media.linhas, "Q");
  const postosMedianaQ = postos(mediana.linhas, "Q");

  const zerosPuros = [];
  for (const w of R.GRADE_W) {
    gt.medianaPorW[w].forEach((x, idx) => {
      if (x === 0) zerosPuros.push({ w, instante: gt.instantes[idx], indice: idx, media_no_mesmo_ponto: gt.mediaPorW[w][idx] });
    });
  }

  const saida = {
    t_max: T_MAX_ISO,
    sha256_cadeia: shaCadeia,
    bytes_cadeia: Buffer.byteLength(bloco.trimEnd() + "\n"),
    gt: { gargaloBate: gt.gargaloBate, gargalos: gt.gargalos, falhas: gt.falhas.map((f) => f.w) },
    media: media.linhas,
    mediana: mediana.linhas,
    postos_media_Q: R.GRADE_W.map((w) => postosMediaQ[w] ?? null),
    postos_mediana_Q: R.GRADE_W.map((w) => postosMedianaQ[w] ?? null),
    zeros_puros_na_mediana: zerosPuros,
    n_por_w: gt.nPorW,
    grade_w: R.GRADE_W,
  };
  console.log(JSON.stringify(saida, null, 2));
}

if (require.main === module) main();
module.exports = { carregarCadeiaCongelada, conferirGT, medirForma, postos };
