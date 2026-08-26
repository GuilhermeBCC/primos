#!/usr/bin/env node
"use strict";
// T-113 — reconciliar Q(W) com o criterio C2 de cobertura.
//
// Entradas HARDCODED, transcritas do bundle congelado em research/tarefas/T-113/bundle/.
// Nenhuma leitura do repositorio, nenhuma medicao nova, nenhuma rede. A unica leitura de
// arquivo e a do proprio resultado.md, e so para computar o digest de congelamento da
// secao 1.8 — nao le nenhuma fonte cientifica de fora do bundle.
//
// Uso:  node reconciliacao.js congelar <caminho-do-resultado.md>
//       node reconciliacao.js medir

const fs = require("fs");
const crypto = require("crypto");

// ---------------------------------------------------------------------------
// 1. Dados transcritos
// ---------------------------------------------------------------------------

const W = [0.5, 1, 2, 3, 5, 7, 10];

// Grade primaria: 12:00Z de 20 a 24/ago, cinco instantes, top-1 movel.
// Fonte: manifesto-montagem.md "Dados transcritos 2", identica a RES-T-106 sec. 4 / varredura_w.txt.
// null = n=0 no instante (medida ausente, NAO zero) -> instante excluido, RES-T-106 sec. 1.4.
const PRIMARIA = {
  0.5: [0.5, 1.6, null, null, null],
  1: [1, 1.3, 2.7, null, null],
  2: [4.6, 1.2, 1.7, 9.8, null],
  3: [13.7, 3.2, 1.5, 10, 9.8],
  5: [15.4, 11.7, 8.7, 12.5, 12.1],
  7: [20.8, 16.8, 10.5, 10.2, 11],
  10: [17.7, 15.2, 15.7, 7.2, 7.3],
};

// Cobertura mediana PUBLICADA da grade primaria. Fonte: RES-T-106 sec. 4, coluna "cobertura mediana".
const COBERTURA_PRIMARIA = { 0.5: 0.0, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.45, 7: 0.554, 10: 0.871 };

// Oito pontos de RES-T-047 sec. 4; serie de media_recente_horas por W: RES-T-072 sec. 5.
const OITO = {
  0.5: [16.5, 26, 46.4, 31.3, 15.6, 19.2, 11.7, 2.8],
  1: [9.6, 26, 44.9, 32.3, 11, 25.9, 14.8, 1.5],
  2: [9.6, 10.1, 41.8, 32, 26.9, 27.4, 20.7, 14.8],
  3: [9.6, 10.1, 22.9, 25, 27.4, 24.1, 22.7, 20],
  5: [9.6, 10.1, 22.9, 20.1, 18.9, 27.4, 25.1, 17],
  7: [9.6, 10.1, 22.9, 20.1, 18.9, 21.2, 22.9, 23.3],
  10: [9.6, 10.1, 22.9, 20.1, 18.9, 21.2, 20.2, 19.4],
};

// n(W,t) nos oito pontos: RES-T-072 sec. 5 publica SO 2d e 7d. Os outros cinco NAO existem.
const N_OITO = { 2: [20, 22, 14, 19, 22, 16, 18, 18], 7: [20, 22, 34, 40, 45, 61, 59, 50] };
// Denominador comum a todo W: RES-T-072 sec. 5 ("total de passagens"), conferido contra
// RES-T-047 sec. 4 coluna "passagens".
const PASSAGENS = [34, 34, 41, 41, 52, 64, 68, 71];

// Colunas PUBLICADAS, para ground truth (papel sec. 3). Fonte: RES-T-107 sec. 3 / ordenacoes.txt.
const PUB_OITO = {
  0.5: { A: 16.57, Q: 1.87 }, 1: { A: 29.93, Q: 2.59 }, 2: { A: 4.35, Q: 2.1 },
  3: { A: 2.85, Q: 1.39 }, 5: { A: 2.85, Q: 1.54 }, 7: { A: 2.43, Q: 1.37 }, 10: { A: 2.39, Q: 1.22 },
};
const PUB_PRIMARIA = {
  0.5: { A: 3.2, Q: 1.71 }, 1: { A: 2.7, Q: 1.74 }, 2: { A: 8.17, Q: 3.75 },
  3: { A: 9.13, Q: 3.13 }, 5: { A: 1.77, Q: 1.07 }, 7: { A: 2.04, Q: 1.6 }, 10: { A: 2.46, Q: 2.15 },
};

const C2_LIMIAR = 0.5;
const GUARDA_M_MIN = 3; // RES-T-106 sec. 1.4: menos de 3 instantes com n>=1 => A(W) nao computavel.

// ---------------------------------------------------------------------------
// 2. Estatisticas
// ---------------------------------------------------------------------------

// Quantil por interpolacao linear tipo 7 (default de R e de numpy.percentile),
// exatamente como RES-T-107 sec. 1.3 definiu.
function quantil(ordenados, p) {
  const m = ordenados.length;
  if (m === 0) return NaN;
  if (m === 1) return ordenados[0];
  const h = (m - 1) * p, base = Math.floor(h), resto = h - base;
  if (base + 1 >= m) return ordenados[m - 1];
  return ordenados[base] + resto * (ordenados[base + 1] - ordenados[base]);
}

function mediana(valores) {
  const s = [...valores].sort((a, b) => a - b);
  return quantil(s, 0.5);
}

function estatisticas(serie) {
  const validos = serie.filter((v) => v !== null && v !== undefined);
  const s = [...validos].sort((a, b) => a - b);
  if (s.length === 0) return { m: 0, min: NaN, max: NaN, P25: NaN, P75: NaN, A: NaN, Q: NaN };
  return {
    m: s.length, min: s[0], max: s[s.length - 1],
    P25: quantil(s, 0.25), P75: quantil(s, 0.75),
    A: s[s.length - 1] / s[0], Q: quantil(s, 0.75) / quantil(s, 0.25),
  };
}

// Postos por competicao (empate recebe o mesmo posto, o proximo pula), maior valor = posto 1.
// E a convencao que RES-T-107 sec. 3.1 usa: A = 2,85 em 3d e 5d recebem ambos posto 4 e o
// seguinte recebe 6.
function postos(pares) {
  const ord = [...pares].sort((a, b) => b.valor - a.valor || a.w - b.w);
  const out = new Map();
  let posto = 0, vistos = 0, anterior = null;
  for (const p of ord) {
    vistos += 1;
    if (anterior === null || p.valor !== anterior) { posto = vistos; anterior = p.valor; }
    out.set(p.w, posto);
  }
  return out;
}

// Sequencia dos W em ordem decrescente de Q. Empate: W menor primeiro (RES-T-106 sec. 1.4, C3).
function sequencia(pares) {
  return [...pares].sort((a, b) => b.valor - a.valor || a.w - b.w).map((p) => p.w);
}

function arred(x, casas) { return Number(x.toFixed(casas)); }

// ---------------------------------------------------------------------------
// 3. Ground truth (papel, secao 3)
// ---------------------------------------------------------------------------

function groundTruth(nome, grade, publicado) {
  const linhas = [], falhas = [];
  for (const w of W) {
    const e = estatisticas(grade[w]);
    const aOk = arred(e.A, 2) === publicado[w].A || arred(e.A, 1) === arred(publicado[w].A, 1);
    const qOk = arred(e.Q, 2) === publicado[w].Q || arred(e.Q, 1) === arred(publicado[w].Q, 1);
    if (!aOk) falhas.push(`${nome} A(${w}d): recomputado ${arred(e.A, 2)} x publicado ${publicado[w].A}`);
    if (!qOk) falhas.push(`${nome} Q(${w}d): recomputado ${arred(e.Q, 2)} x publicado ${publicado[w].Q}`);
    linhas.push({ w, m: e.m, min: e.min, P25: arred(e.P25, 2), P75: arred(e.P75, 2), max: e.max,
      A: arred(e.A, 2), Apub: publicado[w].A, Aok: aOk, Q: arred(e.Q, 2), Qpub: publicado[w].Q, Qok: qOk });
  }
  return { linhas, falhas, celulas: W.length * 2 };
}

// ---------------------------------------------------------------------------
// 4. As tres leituras
// ---------------------------------------------------------------------------

function leituras(grade, admissiveis) {
  const paresTodos = W.map((w) => ({ w, valor: estatisticas(grade[w]).Q }));
  const paresRestr = paresTodos.filter((p) => admissiveis.includes(p.w));

  const seqTodos = sequencia(paresTodos);
  const seqRestr = sequencia(paresRestr);
  const seqInduzida = seqTodos.filter((w) => admissiveis.includes(w));

  const postosTodos = postos(paresTodos);
  const postosRestr = postos(paresRestr);

  const L1 = {
    antes: seqInduzida, depois: seqRestr,
    identica: JSON.stringify(seqInduzida) === JSON.stringify(seqRestr),
  };
  const L2 = {
    antes: admissiveis.map((w) => postosTodos.get(w)),
    depois: admissiveis.map((w) => postosRestr.get(w)),
  };
  L2.identica = JSON.stringify(L2.antes) === JSON.stringify(L2.depois);
  const L3 = { antes: seqTodos[0], depois: seqRestr[0] };
  L3.identica = L3.antes === L3.depois;

  return { admissiveis, seqTodos, L1, L2, L3 };
}

// ---------------------------------------------------------------------------
// 5. Congelamento (secao 1.8), com o recorte declarado e o tamanho em bytes
// ---------------------------------------------------------------------------

const MARCA = "`sha256` deste arquivo, do inicio ate o fim desta secao 1.8, tomado antes de a secao 2 existir:";

function congelamento(caminho) {
  const texto = fs.readFileSync(caminho, "utf8");
  const idx = texto.indexOf(MARCA);
  if (idx < 0) throw new Error("marca de congelamento ausente");
  const recorte = `${texto.slice(0, idx + MARCA.length)}\n`;
  const bytes = Buffer.byteLength(recorte, "utf8");
  return { sha256: crypto.createHash("sha256").update(recorte, "utf8").digest("hex"), bytes };
}

// ---------------------------------------------------------------------------
// 6. Saida
// ---------------------------------------------------------------------------

function tabelaGT(nome, gt) {
  const l = [`### ${nome} — falhas: ${gt.falhas.length} em ${gt.celulas} celulas`, "",
    "| W (d) | m | min | P25 | P75 | max | A recomp | A pub | bate | Q recomp | Q pub | bate |",
    "|--:|--:|--:|--:|--:|--:|--:|--:|---|--:|--:|---|"];
  for (const r of gt.linhas) {
    l.push(`| ${r.w} | ${r.m} | ${r.min} | ${r.P25} | ${r.P75} | ${r.max} | ${r.A} | ${r.Apub} | ${r.Aok ? "sim" : "NAO"} | ${r.Q} | ${r.Qpub} | ${r.Qok ? "sim" : "NAO"} |`);
  }
  return l.join("\n");
}

function blocoLeituras(titulo, res) {
  const l = [`### ${titulo}`, "",
    `admissiveis por C2: ${res.admissiveis.join(", ")}`,
    `ordenacao de Q sobre os SETE W (decrescente): ${res.seqTodos.join(" > ")}`, "",
    `- L1 subsequencia induzida  : antes ${res.L1.antes.join(" > ")} | depois ${res.L1.depois.join(" > ")} | identica = ${res.L1.identica}`,
    `- L2 vetor de postos        : antes [${res.L2.antes.join(",")}] | depois [${res.L2.depois.join(",")}] | identica = ${res.L2.identica}`,
    `- L3 argmax                 : antes ${res.L3.antes}d | depois ${res.L3.depois}d | identica = ${res.L3.identica}`];
  return l.join("\n");
}

function medir() {
  const out = [];
  out.push("# T-113 — Q(W) restrita por C2 contra Q(W) sobre os sete W", "",
    "Gerado por outbox/codigo/reconciliacao.js. Entradas hardcoded de tabela congelada no",
    "bundle; nenhuma leitura de repositorio, nenhuma medicao nova.", "");

  out.push("## Ground truth (papel, secao 3) — A e Q recomputados contra as colunas publicadas", "");
  const gtP = groundTruth("primaria", PRIMARIA, PUB_PRIMARIA);
  const gtO = groundTruth("oito pontos", OITO, PUB_OITO);
  out.push(tabelaGT("grade primaria (RES-T-107 sec. 3.2)", gtP), "");
  out.push(tabelaGT("oito pontos (RES-T-107 sec. 3.1)", gtO), "");
  const totalFalhas = gtP.falhas.length + gtO.falhas.length;
  out.push(`TOTAL DE FALHAS DE GROUND TRUTH: ${totalFalhas} em ${gtP.celulas + gtO.celulas} celulas.`, "");
  if (totalFalhas) out.push("FALHAS:", ...gtP.falhas.map((f) => `  - ${f}`), ...gtO.falhas.map((f) => `  - ${f}`), "");

  out.push("## Guarda de RES-T-106 secao 1.4 (m >= 3)", "");
  for (const [nome, grade] of [["primaria", PRIMARIA], ["oito pontos", OITO]]) {
    const reprova = W.filter((w) => estatisticas(grade[w]).m < GUARDA_M_MIN);
    out.push(`- ${nome}: reprova ${reprova.length ? reprova.map((w) => `${w}d`).join(", ") : "nenhum"}`);
  }
  out.push("");

  out.push("## C2 — cobertura mediana e admissibilidade", "");
  out.push("### grade primaria — cobertura PUBLICADA em RES-T-106 sec. 4", "");
  out.push("| W (d) | cobertura mediana | C2 (<= 0,50) |", "|--:|--:|---|");
  const admP = [];
  for (const w of W) {
    const c = COBERTURA_PRIMARIA[w], ok = c <= C2_LIMIAR;
    if (ok) admP.push(w);
    out.push(`| ${w} | ${c.toFixed(3)} | ${ok ? "ok" : "REPROVA"} |`);
  }
  out.push("");

  out.push("### oito pontos — so 2d e 7d tem numerador publicado (RES-T-072 sec. 5)", "");
  out.push("| W (d) | n por instante | cobertura por instante | cobertura mediana | C2 |", "|--:|---|---|--:|---|");
  const covOito = {};
  for (const w of [2, 7]) {
    const razoes = N_OITO[w].map((n, i) => n / PASSAGENS[i]);
    const med = mediana(razoes);
    covOito[w] = med;
    out.push(`| ${w} | ${N_OITO[w].join(" / ")} | ${razoes.map((r) => r.toFixed(3)).join(" / ")} | ${med.toFixed(3)} | ${med <= C2_LIMIAR ? "ok" : "REPROVA"} |`);
  }
  out.push(`| 0.5, 1, 3, 5, 10 | NAO PUBLICADO | NAO PUBLICADO | — | bracket |`, "");
  out.push("Bracket por monotonia (cobertura nao-decrescente em W, denominador independente de W):",
    `  cov(0.5d) <= cov(1d) <= cov(2d) = ${covOito[2].toFixed(3)}  =>  0.5d e 1d ADMISSIVEIS com certeza`,
    `  cov(3d), cov(5d) em [${covOito[2].toFixed(3)}, ${covOito[7].toFixed(3)}]  =>  INDETERMINADOS`,
    `  cov(10d) >= cov(7d) = ${covOito[7].toFixed(3)}  =>  10d REPROVADO com certeza (junto com 7d)`, "");

  // A monotonia forca o conjunto admissivel a ser um PREFIXO: se 5d passa, 3d passa.
  const casos = [
    { nome: "minimo do bracket (3d e 5d reprovados)", adm: [0.5, 1, 2] },
    { nome: "intermediario (3d admissivel, 5d reprovado)", adm: [0.5, 1, 2, 3] },
    { nome: "maximo do bracket (3d e 5d admissiveis)", adm: [0.5, 1, 2, 3, 5] },
  ];

  out.push("## As tres leituras, declaradas em RES-T-113 secao 1.3", "");
  const resP = leituras(PRIMARIA, admP);
  out.push(blocoLeituras("grade primaria — conjunto admissivel DETERMINADO", resP), "");
  const resO = casos.map((c) => ({ caso: c.nome, r: leituras(OITO, c.adm) }));
  for (const c of resO) out.push(blocoLeituras(`oito pontos — ${c.caso}`, c.r), "");

  out.push("## Criterio de morte — dispara se IDENTICA nas DUAS grades", "");
  out.push("| leitura | grade primaria | oito pontos (min) | oito pontos (inter) | oito pontos (max) | dispara |", "|---|---|---|---|---|---|");
  for (const L of ["L1", "L2", "L3"]) {
    const p = resP[L].identica;
    const o = resO.map((c) => c.r[L].identica);
    const disparaPorCaso = o.map((x) => p && x);
    const dispara = disparaPorCaso.every(Boolean) ? "SIM" : disparaPorCaso.some(Boolean) ? "DEPENDE DO BRACKET" : "nao";
    out.push(`| ${L} | ${p ? "identica" : "diferente"} | ${o.map((x) => (x ? "identica" : "diferente")).join(" | ")} | **${dispara}** |`);
  }
  out.push("", "LEITURA GOVERNANTE: L1 (RES-T-113 secao 1.3).", "");

  // SENSIBILIDADE POS-HOC, declarada como tal: NAO faz parte do criterio pre-registrado.
  // C2 admite 0.5d na grade primaria (cobertura 0,000) enquanto a guarda de RES-T-106 sec. 1.4
  // o reprova (m = 2). Os dois criterios discordam, e discordam no W de menos dado.
  out.push("## Sensibilidade pos-hoc — C2 mais a guarda de RES-T-106 sec. 1.4 (NAO pre-registrada)", "");
  const admPguarda = admP.filter((w) => estatisticas(PRIMARIA[w]).m >= GUARDA_M_MIN);
  out.push(blocoLeituras("grade primaria — C2 E guarda m >= 3", leituras(PRIMARIA, admPguarda)), "");
  out.push(blocoLeituras("oito pontos, maximo do bracket — C2 E guarda m >= 3 (guarda nao reprova ninguem)",
    leituras(OITO, [0.5, 1, 2, 3, 5].filter((w) => estatisticas(OITO[w]).m >= GUARDA_M_MIN))), "");

  return out.join("\n");
}

function main(argv) {
  const [cmd, arg] = argv;
  if (cmd === "congelar") { process.stdout.write(`${JSON.stringify(congelamento(arg), null, 2)}\n`); return; }
  if (cmd === "medir") { process.stdout.write(`${medir()}\n`); return; }
  throw new Error("Uso: reconciliacao.js congelar <resultado.md> | medir");
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { quantil, estatisticas, postos, sequencia, leituras, congelamento };
