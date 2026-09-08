#!/usr/bin/env node
"use strict";
// T-123 — quantos vereditos de POS_A e POS_Q, a 1 casa, foram decididos pelo DESEMPATE (C3,
// "W menor") e nao pela estatistica? Conta empates exatos no topo da ordenacao sobre as MESMAS
// 25 grades, a MESMA cadeia congelada, o MESMO C1 com piso 10 e as MESMAS duas estatisticas.
//
// NADA DO INSTRUMENTO MUDA DE COMPORTAMENTO. O que e novo e a pergunta feita a saida.
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// PROVENIENCIA — LEIA ANTES DE JULGAR QUALQUER NUMERO DAQUI.
// As linhas abaixo, do `const fs = require(...)` ate o fim de `episodios`, sao COPIA VERBATIM,
// byte a byte, de medir-resolucao-horas.js de T-120 (sha256
// 9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108, congelado neste bundle),
// em dois trechos: as linhas 34 a 403 (o bloco herdado inteiro, do require ate o fim de
// verificarGroundTruth) e as linhas 413 a 444 (passagem, nomesPOS, nomesPOSguarda, inter,
// menos, lista, episodios). A UNICA excecao e este cabecalho.
//
// ZERO EDICOES DE COMPORTAMENTO. T-123 nao precisa de nenhuma: T-120 ja parametrizou a
// resolucao em FATOR_ORDEM e FATOR_S, e esta tarefa so usa os dois valores que T-120 ja rodou:
//   1 CASA  = (FATOR_S 10,   FATOR_ORDEM 10)   — a resolucao PUBLICADA da linhagem inteira,
//                                                 e a unica que o criterio de morte julga.
//                                                 RES-T-120 sec. 2.2 mede 82/82 celulas aqui.
//   3 CASAS = (FATOR_S 1000, FATOR_ORDEM 1000) — usada SO para a pergunta Q4 (o empate some?).
//
// Aquele arquivo, por sua vez, declara que seu bloco herdado e copia verbatim de
// medir-c1-q-selecao.js de T-118 (sha256 4218c32d...), que declara copia de medir-c1-selecao.js
// de T-116 (sha256 4999e06e...), que declara copia de medir-c2-selecao.js de T-114 (sha256
// 1a4f5859...), e vazaoAsOf de replay.js de T-106 (sha256 dd7b0433...).
//
// RES-T-118 sec. 2.1 registra que a primeira versao daquele programa falhou o ground truth
// (21 de 82) porque o executor REESCREVEU vazaoAsOf em vez de copia-lo. A licao foi copiar.
//
// O main() e as funcoes de varredura de empate sao NOVOS e estao abaixo do marcador de fim.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const CADEIA = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const PISO_C1 = 10;      // RES-T-106 secao 1.4
const SEEDS = 200;       // pre-registro 1.8

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — replay.js de T-106, via medir-c2-selecao.js de T-114
 * ------------------------------------------------------------------ */
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// [T-120 EDICAO 1 de 2] a UNICA mudanca de comportamento desta copia. O congelado tinha:
//     const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
// Dois fatores, e nao um, porque `horas` alimenta DUAS coisas distintas: a chave de ordenacao
// de `espera` (linha 101 do congelado), que escolhe o `gargalo`, e `media_recente_horas`
// (linha 114), que E a serie `s`. Trocar so a constante confundiria M1 (o piso sobre s) com
// M2 (a troca de gargalo). Com FATOR_S = FATOR_ORDEM = 10 esta copia e funcionalmente
// IDENTICA ao congelado, e a passagem P1 confere isso contra o ground truth de 82 celulas.
let FATOR_ORDEM = 10;
let FATOR_S = 10;
const horas = (ms) => Math.round((ms / HORA) * FATOR_ORDEM) / FATOR_ORDEM;
const horasS = (ms) => Math.round((ms / HORA) * FATOR_S) / FATOR_S;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horasS(v.reduce((s, d) => s + d, 0) / v.length) : null,   // [T-120 EDICAO 2 de 2] era horas(...)
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}
/* ------------------------- fim do bloco verbatim ------------------------- */

/* --------------------------- entrada congelada --------------------------- */
function carregarCadeiaCongelada() {
  const buf = fs.readFileSync(CADEIA);
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const corpo = buf.toString("utf8");
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.trim().split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: buf.length, linhas: corpo.trim().split("\n").length };
}

/* ----------------------------- estatistica ------------------------------ */
function quantil7(valores, p) {
  const s = [...valores].sort((a, b) => a - b);
  const m = s.length;
  if (!m) return null;
  if (m === 1) return s[0];
  const h = (m - 1) * p;
  const f = Math.floor(h);
  if (f + 1 >= m) return s[m - 1];
  return s[f] + (h - f) * (s[f + 1] - s[f]);
}

function calcularQ(serie) {
  const v = serie.filter((x) => x !== null && x !== undefined);
  if (!v.length) return { Q: null, m: 0, p25: null, p75: null };
  const p25 = quantil7(v, 0.25);
  const p75 = quantil7(v, 0.75);
  return { Q: p25 === 0 ? Infinity : p75 / p25, m: v.length, p25, p75 };
}

// NOVO — A(W) = max_t s / min_t s sobre as celulas com s estritamente positivo, que e a
// convencao do instrumento congelado (`validos`) e a que reproduz o ground truth publicado.
// Devolve a forma CHEIA (governante, pre-registro 1.5) e a ARREDONDADA (a publicada).
function calcularA(serie) {
  const validos = serie.filter((x) => x !== null && x !== undefined && x > 0);
  const comN = serie.filter((x) => x !== null && x !== undefined);
  if (!validos.length) return { A: null, Around: null, nValidos: 0, descartadas: comN.length };
  const A = Math.max(...validos) / Math.min(...validos);
  return { A, Around: Math.round(A * 10) / 10, nValidos: validos.length, descartadas: comN.length - validos.length };
}

// Ordenacao decrescente em A; empate resolve pelo W MENOR (C3, RES-T-106 sec. 1.4).
function ordenarPor(porW, campo) {
  return GRADE_W
    .filter((w) => porW[w][campo] !== null && Number.isFinite(porW[w][campo]))
    .sort((a, b) => (porW[b][campo] - porW[a][campo]) || (a - b));
}

/* -------------------------------- grades -------------------------------- */
const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) out.push(iso(t));
  return out;
})();
const S = [];
for (let k = 0; k + 5 <= G3.length; k += 1) S.push({ nome: `S${k + 1}`, instantes: G3.slice(k, k + 5) });

const GRADES = [
  { nome: "G1", instantes: G1 },
  { nome: "G2", instantes: G2 },
  { nome: "G3", instantes: G3 },
  ...S,
];

const DEFINIDOR = new Set([
  ...["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  ...(() => {
    const o = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) o.push(iso(t));
    return o;
  })(),
]);

/* --------------------------------- N1 ----------------------------------- */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(v, rnd) {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ------------------------------- medicao -------------------------------- */
/* --------- constantes de conferencia, novas em T-118 (dados de entrada) --------- */
// POS_A: as 14 grades positivas sob A, de RES-T-116 secao 3.1. Entram como DADO DE ENTRADA;
// o programa recomputa POS_A do zero e confere contra esta lista (pre-registro 1.3).
const POS_A_PUBLICADO = ["G3", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
// as 11 de POS_A com min_t s = 0,1 no argmax de A — RES-T-116 secao 7.1, reconferidas em
// RC-T-116 achado 2. Usadas so para testar a predicao P2 (pre-registro 1.2).
const COM_PISO_RESOLUCAO = ["G3", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17"];
// as 5 saturadas sob C1 — RES-T-116 secao 3. Conferencia obrigatoria: C1 nao mudou.
const SATURADAS_PUBLICADO = ["G1", "S18", "S19", "S20", "S21"];

function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const q = calcularQ(s);
    const a = calcularA(s);
    const medN = mediana(n);                        // mediana sobre TODOS os instantes
    const validos = s.filter((x) => x !== null && x !== undefined);
    porW[w] = {
      w, n, cobertura, s,
      covMediana: mediana(cobertura.filter((x) => x !== null)),
      medianaN: medN,
      c1: medN !== null && medN >= PISO_C1,         // o filtro sob teste, INALTERADO
      guarda: q.m >= 3,                             // RES-T-106 sec. 1.4
      vacuo: n.some((x) => x === 0),                // OP-450
      // NOVO — min e max de s, para localizar o piso de resolucao de horas() (RES-T-116 7.1)
      minS: validos.length ? Math.min(...validos) : null,
      maxS: validos.length ? Math.max(...validos) : null,
      ...a, ...q,
    };
    // NOVO — a forma de DUAS CASAS de Q, que e a publicada em RES-T-107 sec. 3.2 e em
    // medicao.txt de T-114. Reportada ao lado; a CHEIA governa (pre-registro 1.4).
    porW[w].Qround = (porW[w].Q === null || !Number.isFinite(porW[w].Q))
      ? porW[w].Q
      : Math.round(porW[w].Q * 100) / 100;
  }

  const ordemQ = ordenarPor(porW, "Q");             // NOVO e GOVERNANTE (pre-registro 1.4)
  const ordemQround = ordenarPor(porW, "Qround");   // NOVO — a forma publicada
  const ordemA = ordenarPor(porW, "A");             // a de T-116, mantida para comparacao
  const admissiveis = GRADE_W.filter((w) => porW[w].c1);
  const idx = (w) => GRADE_W.indexOf(w);
  const indices = admissiveis.map(idx);
  const contiguo = indices.length === 0
    || indices.every((v, i) => i === 0 || v === indices[i - 1] + 1);
  const sufixo = indices.length > 0 && contiguo && indices.at(-1) === GRADE_W.length - 1;
  const prefixo = indices.length > 0 && contiguo && indices[0] === 0;
  const corte = admissiveis.length ? admissiveis[0] : null;   // MENOR admissivel
  let monoMedN = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a0 = porW[GRADE_W[i - 1]].medianaN;
    const b0 = porW[GRADE_W[i]].medianaN;
    if (a0 !== null && b0 !== null && b0 < a0) monoMedN = false;
  }

  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW,
    ordemQ, ordemQround, ordemA, admissiveis, corte, contiguo, sufixo, prefixo, monoMedN,
    argmaxQ: ordemQ[0] ?? null, segundoQ: ordemQ[1] ?? null,
    argmaxQround: ordemQround[0] ?? null, segundoQround: ordemQround[1] ?? null,
    argmaxA: ordemA[0] ?? null, segundoA: ordemA[1] ?? null,
    degenerada: admissiveis.length === 0,
    saturada: admissiveis.length === GRADE_W.length,
    infinitos: GRADE_W.filter((w) => porW[w].Q === Infinity),
    nulos: GRADE_W.filter((w) => porW[w].Q === null),
  };
}

// theta = fracao de seeds em que o argmax de Q, sob o nulo de rotulo, cai num W que C1
// reprova. C1 vem do n REAL e NAO e permutado (pre-registro 1.9). Estrutura identica ao
// `n1` de T-116; a unica troca e calcularA -> calcularQ e o campo "A" -> "Q".
function n1Q(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularQ(perm.map((l) => l[i]));
    const ordem = ordenarPor(q, "Q");
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

// NOVO — a grade e positiva sob o nulo NESTE seed? Serve a distribuicao da intersecao sob o
// nulo (pre-registro 1.9). Usa o mesmo mulberry32(seed) que n1Q, entao o seed k desta funcao
// e o mesmo sorteio que a iteracao k de n1Q.
function posQNuloDeUmSeed(grade, seed) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  const rnd = mulberry32(seed);
  const perm = M.map((linha) => embaralhar(linha, rnd));
  const q = {};
  for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularQ(perm.map((l) => l[i]));
  const ordem = ordenarPor(q, "Q");
  return ordem.length > 0 && reprovados.has(ordem[0]);
}

/* ---------------------------- ground truth ------------------------------ */
const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
  medN: { 0.5: 0, 1: 6, 2: 18, 3: 28, 5: 44, 7: 56, 10: 77 },
  c1: { 0.5: false, 1: false, 2: true, 3: true, 5: true, 7: true, 10: true },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    if (esperado === obtido) ok += 1;
    else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  out.push("## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1 = 82");
  out.push("");
  out.push(`estados obtidos:    ${g.gargalos.join(" / ")}`);
  out.push(`estados publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  for (let i = 0; i < GT.estados.length; i += 1) cmp(`estado[${i}]`, GT.estados[i], g.gargalos[i]);
  out.push("| W (d) | n obtido | n pub | cob.med. | pub | A obt | pub | **Q obt** | **pub** | m | pub | medN | pub | C1 | pub |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    const cov = p.covMediana === null ? null : Math.round(p.covMediana * 1000) / 1000;
    const qq = p.Q === null ? null : Math.round(p.Q * 100) / 100;
    for (let i = 0; i < GT.n[w].length; i += 1) cmp(`n[${w}][${i}]`, GT.n[w][i], p.n[i]);
    cmp(`cov[${w}]`, GT.cov[w], cov);
    cmp(`A[${w}]`, GT.A[w], p.Around);
    cmp(`Q[${w}]`, GT.Q[w], qq);
    cmp(`m[${w}]`, GT.m[w], p.m);
    cmp(`medN[${w}]`, GT.medN[w], p.medianaN);
    cmp(`C1[${w}]`, GT.c1[w], p.c1);
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.Around} | ${GT.A[w]} | **${qq.toFixed(2)}** | **${GT.Q[w].toFixed(2)}** | ${p.m} | ${GT.m[w]} | ${p.medianaN} | ${GT.medN[w]} | ${p.c1 ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); for (const d of detalhe) out.push(`- DIVERGE ${d}`); }
  out.push("");
  out.push(`admissivel por C1 na grade primaria: {${GRADE_W.filter((w) => g.porW[w].c1).join(", ")}}`);
  out.push(`argmax de Q (cheia) = ${g.argmaxQ} | segundo = ${g.segundoQ} | os dois admissiveis por C1: ${g.porW[g.argmaxQ].c1 && g.porW[g.segundoQ].c1 ? "SIM" : "NAO"}`);
  out.push(`argmax de A (cheia) = ${g.argmaxA} | segundo = ${g.segundoA}   (RES-T-116: argmax 3, segundo 2)`);
  out.push("");
  out.push("A grade primaria e do conjunto DEFINIDOR e NAO conta entre as 25 (Instrucoes sec. 11).");
  out.push("");
  return falhas === 0;
}

// Roda uma passagem inteira com um par (fatorS, fatorOrdem) e devolve tudo que as
// comparacoes entre passagens precisam. NAO imprime.
function passagem(cadeias, fatorS, fatorOrdem) {
  FATOR_S = fatorS; FATOR_ORDEM = fatorOrdem;
  const res = GRADES.map((g) => ({ nome: g.nome, m: medirGrade(cadeias, g.instantes) }));
  return { fatorS, fatorOrdem, res, porNome: new Map(res.map((r) => [r.nome, r.m])) };
}

const nomesPOS = (p, campo) => p.res
  .filter((r) => r.m.porW[r.m[campo]] && !r.m.porW[r.m[campo]].c1)
  .map((r) => r.nome);
const nomesPOSguarda = (p, campo) => p.res
  .filter((r) => { const c = r.m.porW[r.m[campo]]; return c && !(c.c1 && c.guarda); })
  .map((r) => r.nome);
const inter = (a, b) => a.filter((x) => b.includes(x));
const menos = (a, b) => a.filter((x) => !b.includes(x));
const lista = (a) => (a.length ? a.join(", ") : "VAZIO");

// EPISODIOS: S1..S22 sao janelas deslizantes de G3 com 4 de 5 instantes comuns; contar 12
// janelas como 12 achados e o que RC-T-107 achado 1 proibe. Um episodio = um bloco de
// indices S consecutivos. G1, G2 e G3 contam como episodios proprios so se presentes.
function episodios(nomes) {
  const idxS = nomes.filter((n) => /^S\d+$/.test(n)).map((n) => Number(n.slice(1))).sort((a, b) => a - b);
  let blocos = 0;
  for (let i = 0; i < idxS.length; i += 1) if (i === 0 || idxS[i] !== idxS[i - 1] + 1) blocos += 1;
  const outros = nomes.filter((n) => !/^S\d+$/.test(n));
  // G3 CONTEM todas as janelas S; se G3 esta presente e ha ao menos um bloco S, G3 nao e um
  // episodio a mais (foi a leitura de RES-T-118 sec. 3.5 e eu a mantenho por consistencia).
  const g3Absorvido = outros.includes("G3") && blocos > 0;
  const extras = outros.filter((n) => !(n === "G3" && g3Absorvido)).length;
  return { blocos, extras, total: blocos + extras, janelas: nomes.length };
}

// sha256 do pre-registro congelado ANTES de qualquer numero: outbox/tabelas/pre-registro.txt
const PRE_REGISTRO_SHA = "49441a2d0ed995b9522bdd4d2d5e619201588d022fe4f5c0b69b8e1d387afef5";

/* =========================================================================== *
 * FIM DO BLOCO HERDADO. O QUE SEGUE E NOVO EM T-123.                          *
 * =========================================================================== */

// As QUATRO formas, pre-registro 3.6. As duas CHEIAS governam o veredito; as duas
// ARREDONDADAS sao as formas PUBLICADAS e vao ao lado.
const FORMAS = [
  { campo: "A", rotulo: "A cheia", governa: true, est: "A" },
  { campo: "Around", rotulo: "A arred(1)", governa: false, est: "A" },
  { campo: "Q", rotulo: "Q cheia", governa: true, est: "Q" },
  { campo: "Qround", rotulo: "Q arred(2)", governa: false, est: "Q" },
];

// O NUCLEO DESTA TAREFA, e ele nao mexe em nada: le a ordenacao que `ordenarPor` (= C3) ja
// produz e pergunta quem esta empatado no topo. `ordenarPor` ordena decrescente pelo campo e
// resolve empate pelo W MENOR, entao dentro de um bloco empatado a ordem e W crescente:
// grupo[0] E a escolha de C3 e grupo[ultimo] e a escolha da regra rival "W MAIOR".
// Igualdade por === (IEEE-754), que e a definicao normativa de RES-T-114 sec. 1.3 e
// RES-T-115 sec. 1.3, escrita naquelas entregas antes de qualquer empate ser visto.
function grupoTopo(porW, campo) {
  const ordem = ordenarPor(porW, campo);
  if (!ordem.length) return null;
  const topo = porW[ordem[0]][campo];
  const grupo = ordem.filter((w) => porW[w][campo] === topo);
  const admit = grupo.filter((w) => porW[w].c1);
  const repro = grupo.filter((w) => !porW[w].c1);
  const c3 = grupo[0];
  const rival = grupo[grupo.length - 1];
  const classe = grupo.length < 2 ? "SEM-EMPATE"
    : (admit.length && repro.length) ? "MISTO"
      : (repro.length ? "HOM-REPROVADO" : "HOM-ADMITIDO");
  // margem relativa entre 1o e 2o colocado, na MESMA quantidade que RC-T-120 achado 2 mede,
  // para que a replicacao seja comparavel numero a numero e nao por impressao.
  const margem = ordem.length > 1 && porW[ordem[0]][campo] !== 0
    ? (porW[ordem[0]][campo] - porW[ordem[1]][campo]) / porW[ordem[0]][campo]
    : null;
  return {
    ordem, valorTopo: topo, grupo, tamanho: grupo.length, classe, admit, repro,
    escolhaC3: c3, escolhaRival: rival,
    posC3: !porW[c3].c1,        // veredito POS (argmax reprovado por C1) sob C3
    posRival: !porW[rival].c1,  // o mesmo veredito sob a regra rival "W MAIOR"
    // pre-registro 3.5: o veredito DEPENDE de C3 quando o grupo e MISTO e as duas regras
    // divergem. Medido, e nao argumentado.
    dependeDeC3: grupo.length >= 2 && (!porW[c3].c1) !== (!porW[rival].c1),
    margem,
  };
}

// Empates em QUALQUER posicao (pre-registro 3.7). Nao movem veredito; servem de ground truth
// da varredura, porque o empate de S20 sob Q esta publicado nas posicoes 5 e 6.
function todosEmpates(porW, campo) {
  const ordem = ordenarPor(porW, campo);
  const grupos = [];
  let i = 0;
  while (i < ordem.length) {
    let j = i;
    while (j + 1 < ordem.length && porW[ordem[j + 1]][campo] === porW[ordem[i]][campo]) j += 1;
    if (j > i) grupos.push({ de: i + 1, ate: j + 1, ws: ordem.slice(i, j + 1), valor: porW[ordem[i]][campo] });
    i = j + 1;
  }
  return grupos;
}

// MODELO NULO (pre-registro secao 7 e predicao P6). Permuta os sete W dentro de cada instante
// — o mesmo embaralhamento de rotulo que `n1Q` e `posQNuloDeUmSeed` ja fazem, com o mesmo
// `mulberry32` — e pergunta com que frequencia aparece empate exato no topo. C1 vem do `n`
// REAL e NAO e permutado, exatamente como em `n1Q`. Uma passada por seed serve as 4 formas.
function nuloEmpates(grade, seedInicial, seeds) {
  const { instantes, porW } = grade;
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  const cont = Object.fromEntries(FORMAS.map((f) => [f.campo, 0]));
  for (let k = 0; k < seeds; k += 1) {
    const rnd = mulberry32(seedInicial + k);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const st = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const serie = perm.map((l) => l[i]);
      const q = calcularQ(serie);
      const a = calcularA(serie);
      st[GRADE_W[i]] = { ...a, ...q, c1: porW[GRADE_W[i]].c1 };
      st[GRADE_W[i]].Qround = (q.Q === null || !Number.isFinite(q.Q)) ? q.Q : Math.round(q.Q * 100) / 100;
    }
    for (const f of FORMAS) {
      const g = grupoTopo(st, f.campo);
      if (g && g.tamanho >= 2) cont[f.campo] += 1;
    }
  }
  return Object.fromEntries(FORMAS.map((f) => [f.campo, cont[f.campo] / seeds]));
}

const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
const desvio = (v) => { const m = media(v); return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / v.length); };
const pct = (x) => (x === null ? "-" : `${(x * 100).toFixed(3)}%`);
const num = (x) => (x === null || x === undefined ? "-" : (Number.isFinite(x) ? x.toFixed(4) : String(x)));

/* --------------------------------- main --------------------------------- */
const BLOCOS = 20;          // papel sec. 4: >= 20 realizacoes, com <t> +- sigma, min e max
const SEEDS_BLOCO = SEEDS;  // 200, a constante herdada

function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();

  out.push("# MED-T-123 — empates exatos no topo da ordenacao, e quantos vereditos dependem de C3");
  out.push("");
  out.push("Gerado por `outbox/codigo/medir-empates-desempate.js`. Entrada unica: a cadeia congelada.");
  out.push(`cadeia: ${linhas} linhas, ${bytes} B, sha256 ${sha} — **CONFERE** (o programa aborta se divergir)`);
  out.push(`pre-registro congelado antes do primeiro numero: sha256 ${PRE_REGISTRO_SHA}`);
  out.push(`piso de C1: ${PISO_C1} (RES-T-106 sec. 1.4, FIXO nesta tarefa) | grade de W: {${GRADE_W.join(", ")}} d`);
  out.push("");
  out.push("A resolucao GOVERNANTE aqui e **1 casa** (FATOR 10), que e a publicada pela linhagem e a");
  out.push("unica que o criterio de morte julga. A de 3 casas entra so na secao 5 (pergunta Q4).");
  out.push("");

  /* ---------------- 0. GROUND TRUTH, antes de qualquer numero ---------------- */
  FATOR_S = 10; FATOR_ORDEM = 10;
  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("");
    out.push("**GROUND TRUTH FALHOU. Nenhum numero deste programa vale (papel, sec. 3). Abortando.**");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  /* ---------------- 1. as 25 grades e a conferencia do DEFINIDOR ---------------- */
  const p1 = passagem(cadeias, 10, 10);
  out.push("## 1. As 25 grades e a conferencia contra o conjunto DEFINIDOR");
  out.push("");
  const colisoes = GRADES.filter((g) => g.instantes.every((i) => DEFINIDOR.has(i)));
  out.push(`grades medidas: ${p1.res.length} (G1, G2, G3 e S1..S22)`);
  out.push(`grades inteiramente contidas no DEFINIDOR: ${colisoes.length ? colisoes.map((g) => g.nome).join(", ") : "**NENHUMA**"} (RES-T-114 sec. 2.2: NENHUMA)`);
  out.push("");

  /* ---------------- 2. POS_A, POS_Q e a intersecao, por NOME ---------------- */
  const posA = nomesPOS(p1, "argmaxA");
  const posQ = nomesPOS(p1, "argmaxQ");
  const interAQ = inter(posA, posQ);
  out.push("## 2. POS_A, POS_Q e a intersecao a 1 casa — cross-check obrigatorio por NOME");
  out.push("");
  out.push("| conjunto | medido aqui | publicado (RES-T-118 sec. 3) | bate? |");
  out.push("|---|--:|--:|:-:|");
  out.push(`| POS_A | ${posA.length} | 14 | ${posA.length === 14 ? "SIM" : "**NAO**"} |`);
  out.push(`| POS_Q | ${posQ.length} | 14 | ${posQ.length === 14 ? "SIM" : "**NAO**"} |`);
  out.push(`| INTERSECAO | ${interAQ.length} | 12 | ${interAQ.length === 12 ? "SIM" : "**NAO**"} |`);
  out.push("");
  out.push(`POS_A medido: ${lista(posA)}`);
  out.push(`POS_A publicado (constante POS_A_PUBLICADO): ${lista(POS_A_PUBLICADO)}`);
  const difA = [...menos(posA, POS_A_PUBLICADO), ...menos(POS_A_PUBLICADO, posA)];
  out.push(`diferenca por NOME contra o publicado: ${difA.length ? `**${lista(difA)}**` : "NENHUMA"}`);
  out.push(`POS_Q medido: ${lista(posQ)}`);
  out.push(`INTERSECAO medida: ${lista(interAQ)}`);
  out.push(`saturadas sob C1 (admissiveis = 7 de 7): ${lista(p1.res.filter((r) => r.m.saturada).map((r) => r.nome))} (RES-T-116 sec. 3: G1, S18, S19, S20, S21)`);
  out.push("");

  /* ---------------- 3. AS DUAS CONFERENCIAS DE INSTRUMENTO DA VARREDURA ---------------- */
  out.push("## 3. Ground truth da VARREDURA DE EMPATES — as duas conferencias nomeadas");
  out.push("");
  const s20 = p1.porNome.get("S20");
  const empS20 = todosEmpates(s20.porW, "Q");
  out.push("### 3.1 O empate de `S20` sob `Q`, fora do topo (RES-T-115 sec. 2.3, RES-T-114 sec. 7.2)");
  out.push("");
  out.push(`ordenacao de Q em S20: ${ordenarPor(s20.porW, "Q").map((w) => `${w}d=${s20.porW[w].Q.toFixed(4)}`).join(" > ")}`);
  if (empS20.length) {
    for (const g of empS20) {
      out.push(`empate encontrado nas posicoes ${g.de} e ${g.ate}: W = {${g.ws.join(", ")}}, Q = ${g.valor}`);
      out.push(`publicado: Q(1) = Q(2) = 1.0616740088105727 nas posicoes 5 e 6 — **${g.valor === 1.0616740088105727 && g.de === 5 && g.ate === 6 && g.ws.join(",") === "1,2" ? "BATE" : "DIVERGE"}**`);
    }
  } else {
    out.push("**NENHUM empate encontrado em S20 sob Q. A VARREDURA ESTA ERRADA (pre-registro P5).**");
  }
  out.push("");
  const g3 = p1.porNome.get("G3");
  const topG3A = grupoTopo(g3.porW, "A");
  out.push("### 3.2 `G3` sob `A` no topo (RES-T-120 sec. 4.1)");
  out.push("");
  out.push(`A(W) em G3, ordem decrescente: ${topG3A.ordem.map((w) => `${w}d=${g3.porW[w].A.toFixed(4)}`).join(" > ")}`);
  out.push(`grupo empatado no topo: W = {${topG3A.grupo.join(", ")}} (tamanho ${topG3A.tamanho}), valor ${num(topG3A.valorTopo)}`);
  out.push(`C3 escolhe W = ${topG3A.escolhaC3}; C1 o admite? ${g3.porW[topG3A.escolhaC3].c1 ? "SIM" : "NAO"}`);
  out.push(`publicado: A(1d) = A(2d) = A(3d) = 505,0000, grupo de TRES, C3 escolhe W = 1 que C1 reprova — **${topG3A.tamanho === 3 && topG3A.grupo.join(",") === "1,2,3" && topG3A.escolhaC3 === 1 && !g3.porW[1].c1 ? "BATE" : "DIVERGE"}**`);
  out.push("");

  /* ---------------- 4. O RESULTADO — Q1, Q2, Q3 nas quatro formas ---------------- */
  out.push("## 4. O RESULTADO — Q1, Q2 e Q3 nas quatro formas, a 1 casa");
  out.push("");
  const achados = {};
  for (const f of FORMAS) {
    achados[f.campo] = p1.res.map((r) => ({ nome: r.nome, g: grupoTopo(r.m.porW, f.campo), m: r.m }));
  }

  out.push("### 4.1 Q1 — quantos dos 25 pares por forma tem empate exato NO TOPO");
  out.push("");
  out.push("| forma | governa? | com empate no topo | de | quais (tamanho do grupo) |");
  out.push("|---|:-:|--:|--:|---|");
  for (const f of FORMAS) {
    const com = achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2);
    out.push(`| ${f.rotulo} | ${f.governa ? "**SIM**" : "nao"} | **${com.length}** | 25 | ${com.length ? com.map((x) => `${x.nome}(${x.g.tamanho})`).join(", ") : "NENHUMA"} |`);
  }
  const q1CheiaTotal = FORMAS.filter((f) => f.governa).reduce((s, f) => s + achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2).length, 0);
  const q1ArredTotal = FORMAS.filter((f) => !f.governa).reduce((s, f) => s + achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2).length, 0);
  out.push("");
  out.push(`**Q1 somando as duas estatisticas: forma CHEIA = ${q1CheiaTotal} de 50 pares; forma ARREDONDADA = ${q1ArredTotal} de 50.**`);
  out.push(`predicao P2 (arredondada ESTRITAMENTE maior que cheia): **${q1ArredTotal > q1CheiaTotal ? "CERTA" : "FALSEADA"}** (${q1ArredTotal} contra ${q1CheiaTotal})`);
  out.push("");
  out.push("Replicacao de `RC-T-120` achado 2, que publica 1 de 50 pares com margem `0,000%` em P1:");
  const margZero = [];
  for (const f of FORMAS.filter((x) => x.governa)) {
    for (const x of achados[f.campo]) if (x.g && x.g.margem === 0) margZero.push(`${x.nome} sob ${f.est}`);
  }
  out.push(`pares com margem 1o-x-2o EXATAMENTE 0,000% nas formas cheias: **${margZero.length} de 50** — ${margZero.length ? margZero.join(", ") : "NENHUM"}`);
  out.push(`bate com RC-T-120 achado 2 (1 de 50, G3 sob A)? **${margZero.length === 1 && margZero[0] === "G3 sob A" ? "SIM, replica" : "NAO — e a divergencia e o resultado (papel, sec. 7)"}**`);
  out.push("");

  out.push("### 4.2 Q2 — como cada grupo empatado se classifica sob `C1`");
  out.push("");
  out.push("Classes (pre-registro 3.4): HOM-REPROVADO e HOM-ADMITIDO nao dependem de C3 — qualquer");
  out.push("desempate da o mesmo veredito. So MISTO faz o veredito depender da convencao.");
  out.push("");
  out.push("| forma | grade | grupo (W) | tam | valor | C1 admite | C1 reprova | classe | C3 escolhe | veredito C3 | veredito rival (W maior) | depende de C3 |");
  out.push("|---|---|---|--:|--:|---|---|---|--:|:-:|:-:|:-:|");
  let linhasQ2 = 0;
  for (const f of FORMAS) {
    for (const x of achados[f.campo]) {
      if (!x.g || x.g.tamanho < 2) continue;
      linhasQ2 += 1;
      out.push(`| ${f.rotulo} | ${x.nome} | {${x.g.grupo.join(", ")}} | ${x.g.tamanho} | ${num(x.g.valorTopo)} | {${x.g.admit.join(", ") || "-"}} | {${x.g.repro.join(", ") || "-"}} | **${x.g.classe}** | ${x.g.escolhaC3} | ${x.g.posC3 ? "POS" : "neg"} | ${x.g.posRival ? "POS" : "neg"} | ${x.g.dependeDeC3 ? "**SIM**" : "nao"} |`);
    }
  }
  if (!linhasQ2) out.push("| — | — | — | — | — | — | — | **NENHUM EMPATE EM NENHUMA FORMA** | — | — | — | — |");
  out.push("");
  for (const f of FORMAS) {
    const com = achados[f.campo].filter((x) => x.g && x.g.tamanho >= 2);
    const c = (k) => com.filter((x) => x.g.classe === k).length;
    out.push(`- ${f.rotulo}: MISTO ${c("MISTO")}, HOM-REPROVADO ${c("HOM-REPROVADO")}, HOM-ADMITIDO ${c("HOM-ADMITIDO")}`);
  }
  out.push("");

  out.push("### 4.3 Q3 — quantos vereditos de POS_A e POS_Q DEPENDEM do desempate");
  out.push("");
  out.push("| forma | grades positivas | dessas, decididas por C3 | quais | episodios (RC-T-107 achado 1) |");
  out.push("|---|--:|--:|---|---|");
  const dep = {};
  for (const f of FORMAS) {
    const positivas = achados[f.campo].filter((x) => x.g && x.g.posC3).map((x) => x.nome);
    const dependentes = achados[f.campo].filter((x) => x.g && x.g.posC3 && x.g.dependeDeC3).map((x) => x.nome);
    dep[f.campo] = dependentes;
    const ep = episodios(dependentes);
    out.push(`| ${f.rotulo} | ${positivas.length} | **${dependentes.length}** | ${lista(dependentes)} | ${dependentes.length ? `${ep.total} (${ep.blocos} bloco(s) S + ${ep.extras} outra(s))` : "0"} |`);
  }
  out.push("");
  const q3CheiaA = dep.A.length; const q3CheiaQ = dep.Q.length;
  const q3Cheia = q3CheiaA + q3CheiaQ;
  out.push(`**Q3 GOVERNANTE (formas cheias): ${q3Cheia} vereditos positivos dependem de C3 — ${q3CheiaA} sob A, ${q3CheiaQ} sob Q.**`);
  out.push(`predicao P3 (existe pelo menos 1 grupo MISTO na forma cheia): **${q3Cheia >= 1 ? "CERTA" : "FALSEADA"}**`);
  out.push("");

  out.push("### 4.4 Empates FORA do topo (pre-registro 3.7) — nao movem veredito");
  out.push("");
  out.push("| forma | grades com empate em alguma posicao | total de grupos empatados | detalhe |");
  out.push("|---|--:|--:|---|");
  for (const f of FORMAS) {
    const linhasF = p1.res.map((r) => ({ nome: r.nome, gs: todosEmpates(r.m.porW, f.campo) })).filter((x) => x.gs.length);
    const total = linhasF.reduce((s, x) => s + x.gs.length, 0);
    const det = linhasF.map((x) => x.gs.map((g) => `${x.nome}[${g.de}-${g.ate}]{${g.ws.join(",")}}`).join(" ")).join(" | ");
    out.push(`| ${f.rotulo} | ${linhasF.length} | ${total} | ${det || "—"} |`);
  }
  out.push("");

  /* ---------------- 5. Q4 — os empates sobrevivem a 3 casas? ---------------- */
  const p3c = passagem(cadeias, 1000, 1000);
  out.push("## 5. Q4 — quais empates SOBREVIVEM a resolucao de 3 casas");
  out.push("");
  out.push("A resolucao de 3 casas nao e o objeto desta tarefa e nao julga o criterio de morte.");
  out.push("Ela entra so para separar empate que e artefato de quantizacao de empate que e");
  out.push("igualdade real da serie. A passagem de 3 casas ja foi rodada por T-120.");
  out.push("");
  out.push("| forma | grade | grupo a 1 casa | valor a 1 casa | grupo a 3 casas | valor a 3 casas | sobrevive? |");
  out.push("|---|---|---|--:|---|--:|:-:|");
  let sobreviventes = 0; let totalEmpates1c = 0;
  for (const f of FORMAS) {
    for (const x of achados[f.campo]) {
      if (!x.g || x.g.tamanho < 2) continue;
      totalEmpates1c += 1;
      const m3 = p3c.porNome.get(x.nome);
      const g3f = grupoTopo(m3.porW, f.campo);
      const viva = g3f && g3f.tamanho >= 2;
      if (viva) sobreviventes += 1;
      out.push(`| ${f.rotulo} | ${x.nome} | {${x.g.grupo.join(", ")}} | ${num(x.g.valorTopo)} | {${g3f ? g3f.grupo.join(", ") : "-"}} | ${g3f ? num(g3f.valorTopo) : "-"} | ${viva ? "**SIM**" : "nao"} |`);
    }
  }
  if (!totalEmpates1c) out.push("| — | — | — | — | — | — | — |");
  out.push("");
  out.push(`**${sobreviventes} de ${totalEmpates1c} empates de topo medidos a 1 casa sobrevivem a 3 casas.**`);
  const g3A3c = grupoTopo(p3c.porNome.get("G3").porW, "A");
  out.push(`predicao P4 (o empate de G3 sob A NAO sobrevive a 3 casas): **${g3A3c.tamanho < 2 ? "CERTA" : "FALSEADA"}** — a 3 casas o grupo de G3 sob A tem tamanho ${g3A3c.tamanho}, argmax ${g3A3c.escolhaC3}, C1 ${p3c.porNome.get("G3").porW[g3A3c.escolhaC3].c1 ? "admite" : "reprova"}`);
  out.push("");

  /* ---------------- 6. modelo nulo ---------------- */
  FATOR_S = 10; FATOR_ORDEM = 10;
  out.push("## 6. Modelo nulo N — empate exato no topo sob permutacao de rotulo");
  out.push("");
  out.push(`${BLOCOS} blocos de ${SEEDS_BLOCO} seeds = **${BLOCOS * SEEDS_BLOCO} seeds** por grade; o bloco b usa as seeds (b-1)*${SEEDS_BLOCO}+1 a b*${SEEDS_BLOCO}.`);
  out.push("Permuta os sete W dentro de cada instante (mesmo `mulberry32` e mesmo `embaralhar` de `n1Q`).");
  out.push("`C1` vem do `n` REAL e NAO e permutado. **O nulo nao decide o criterio de morte.**");
  out.push("");
  out.push("| forma | media por grade das fracoes | sigma entre blocos (mediana) | min bloco | max bloco | grades com fracao > 0 |");
  out.push("|---|--:|--:|--:|--:|--:|");
  const nuloPorForma = {};
  for (const f of FORMAS) nuloPorForma[f.campo] = [];
  for (const r of p1.res) {
    const porBloco = [];
    for (let b = 0; b < BLOCOS; b += 1) porBloco.push(nuloEmpates(r.m, b * SEEDS_BLOCO + 1, SEEDS_BLOCO));
    for (const f of FORMAS) {
      const v = porBloco.map((x) => x[f.campo]);
      nuloPorForma[f.campo].push({ nome: r.nome, media: media(v), sigma: desvio(v), min: Math.min(...v), max: Math.max(...v) });
    }
  }
  for (const f of FORMAS) {
    const g = nuloPorForma[f.campo];
    const medias = g.map((x) => x.media);
    const sigmas = g.map((x) => x.sigma).sort((a, b) => a - b);
    out.push(`| ${f.rotulo} | ${pct(media(medias))} | ${pct(sigmas[Math.floor(sigmas.length / 2)])} | ${pct(Math.min(...g.map((x) => x.min)))} | ${pct(Math.max(...g.map((x) => x.max)))} | ${g.filter((x) => x.media > 0).length} de 25 |`);
  }
  out.push("");
  out.push("### 6.1 Por grade, a forma que governa cada estatistica");
  out.push("");
  out.push("| grade | A cheia: media +- sigma [min, max] | Q cheia: media +- sigma [min, max] | observado A | observado Q |");
  out.push("|---|---|---|:-:|:-:|");
  for (let i = 0; i < p1.res.length; i += 1) {
    const nome = p1.res[i].nome;
    const a = nuloPorForma.A[i]; const q = nuloPorForma.Q[i];
    const obsA = achados.A[i].g && achados.A[i].g.tamanho >= 2;
    const obsQ = achados.Q[i].g && achados.Q[i].g.tamanho >= 2;
    out.push(`| ${nome} | ${pct(a.media)} +- ${pct(a.sigma)} [${pct(a.min)}, ${pct(a.max)}] | ${pct(q.media)} +- ${pct(q.sigma)} [${pct(q.min)}, ${pct(q.max)}] | ${obsA ? "**EMPATE**" : "-"} | ${obsQ ? "**EMPATE**" : "-"} |`);
  }
  out.push("");
  const maxMediaNulo = Math.max(...FORMAS.map((f) => Math.max(...nuloPorForma[f.campo].map((x) => x.media))));
  out.push(`predicao P6 (fracao de empate sob o nulo < 50% em toda grade e toda forma): **${maxMediaNulo < 0.5 ? "CERTA" : "FALSEADA"}** — a maior media por grade em qualquer forma e ${pct(maxMediaNulo)}`);
  out.push(`Com ${BLOCOS * SEEDS_BLOCO} seeds o percentil extremo resolvivel e 1 - 1/${BLOCOS * SEEDS_BLOCO}; nada mais fino que isso e reportado.`);
  out.push("");

  /* ---------------- 7. o criterio de morte, nas duas leituras ---------------- */
  out.push("## 7. O CRITERIO DE MORTE — as duas leituras, medidas em separado");
  out.push("");
  const positivasA = achados.A.filter((x) => x.g && x.g.posC3);
  const positivasQ = achados.Q.filter((x) => x.g && x.g.posC3);
  const empatePositiva = [...positivasA.filter((x) => x.g.tamanho >= 2).map((x) => `${x.nome} sob A`),
    ...positivasQ.filter((x) => x.g.tamanho >= 2).map((x) => `${x.nome} sob Q`)];
  out.push("| leitura | o que exige para a tarefa FALHAR | medido | veredito |");
  out.push("|---|---|--:|:-:|");
  out.push(`| **PRINCIPAL (governa)** | nenhum veredito positivo depende de C3 (Q3 = 0, formas cheias) | Q3 = ${q3Cheia} | ${q3Cheia === 0 ? "**MORTE DISPARA**" : "morte NAO dispara"} |`);
  out.push(`| "isto e" (mais forte) | para toda grade positiva o argmax e ESTRITAMENTE maior que o segundo | ${empatePositiva.length} grade(s) positiva(s) com empate no topo | ${empatePositiva.length === 0 ? "**MORTE DISPARA**" : "morte NAO dispara"} |`);
  out.push("");
  out.push(`grades positivas com empate no topo (formas cheias): ${empatePositiva.length ? empatePositiva.join(", ") : "NENHUMA"}`);
  out.push("");
  out.push("**Lembrete pre-registrado (pre-registro secao 0): o executor JA SABIA, antes de medir, que");
  out.push("`G3` sob `A` empatava, porque `RES-T-120` sec. 4.1 e `RC-T-120` achado 2 o publicam. Um");
  out.push("`passou` nesta tarefa vale quase nada: o criterio ja estava refutado por caso publicado**");
  out.push("**quando a tarefa foi criada. O resultado informativo e a CONTAGEM, nao a existencia.**");
  out.push("");

  /* ---------------- 8. placar das predicoes ---------------- */
  out.push("## 8. Placar das predicoes pre-registradas");
  out.push("");
  const g3NoTopo = achados.A.find((x) => x.nome === "G3");
  out.push("| predicao | o que dizia | resultado |");
  out.push("|---|---|:-:|");
  out.push(`| P1 | Q1 cheia de A >= 1 e G3 entre eles | ${g3NoTopo.g.tamanho >= 2 ? "**CERTA**" : "**FALSEADA**"} |`);
  out.push(`| P2 | Q1 arredondada ESTRITAMENTE maior que cheia | ${q1ArredTotal > q1CheiaTotal ? "**CERTA**" : "**FALSEADA**"} (${q1ArredTotal} x ${q1CheiaTotal}) |`);
  out.push(`| P3 | existe >= 1 grupo MISTO na forma cheia | ${q3Cheia >= 1 ? "**CERTA**" : "**FALSEADA**"} |`);
  out.push(`| P4 | o empate de G3 sob A nao sobrevive a 3 casas | ${g3A3c.tamanho < 2 ? "**CERTA**" : "**FALSEADA**"} |`);
  out.push(`| P5 | a varredura reencontra o empate de S20 sob Q | ${empS20.length ? "**CERTA**" : "**FALSEADA — nada aqui vale**"} |`);
  out.push(`| P6 | fracao de empate sob o nulo < 50% em toda grade | ${maxMediaNulo < 0.5 ? "**CERTA**" : "**FALSEADA**"} (max ${pct(maxMediaNulo)}) |`);
  out.push("");


  /* ---------------- 9. DIAGNOSTICO POST-HOC, declarado como tal ---------------- */
  // ESTE BLOCO NAO ESTAVA PRE-REGISTRADO. Foi acrescentado DEPOIS de ver que o nulo de G3
  // sob A empata em 68% dos seeds, porque o papel sec. 7 obriga a dar o teste que distingue
  // bug de fenomeno ao reportar anomalia. Ele NAO produz veredito e NAO entra em Q1..Q4:
  // so imprime numeros que o instrumento ja tinha computado (minS, maxS, a serie s), para
  // que a leitura do 68% seja verificavel em vez de argumentada. Nenhuma linha acima muda.
  out.push("## 9. DIAGNOSTICO POST-HOC (nao pre-registrado) — por que o nulo de `G3` sob `A` empata tanto");
  out.push("");
  out.push("Acrescentado DEPOIS de ver a secao 6 (papel, sec. 7: reportar a anomalia e dar o teste que");
  out.push("distingue bug de fenomeno). Nao move nenhum numero das secoes 0 a 8.");
  out.push("");
  out.push("`A = max_t s / min_t s` sobre as celulas com `s > 0`. Duas janelas dao `A` identico");
  out.push("quando compartilham o MESMO maximo e o MESMO minimo. Se o piso de resolucao (`0,1 h`)");
  out.push("prende o minimo de varias janelas no mesmo valor, o unico grau de liberdade que resta e");
  out.push("o maximo — e empate deixa de ser coincidencia.");
  out.push("");
  out.push("| grade | W | n valido | min s | max s | celulas em `s = 0,1` | A cheia |");
  out.push("|---|--:|--:|--:|--:|--:|--:|");
  for (const nome of ["G3", "S16", "S20", "S21", "G1"]) {
    const m = p1.porNome.get(nome);
    for (const w of GRADE_W) {
      const p = m.porW[w];
      const noPiso = p.s.filter((x) => x === 0.1).length;
      out.push(`| ${nome} | ${w} | ${p.nValidos} | ${num(p.minS)} | ${num(p.maxS)} | ${noPiso} | ${num(p.A)} |`);
    }
  }
  out.push("");
  out.push("| grade | instantes | fracao de empate no nulo, A cheia | fracao, Q cheia |");
  out.push("|---|--:|--:|--:|");
  for (let i = 0; i < p1.res.length; i += 1) {
    const nome = p1.res[i].nome;
    if (!["G1", "G2", "G3", "S16", "S20", "S21", "S7"].includes(nome)) continue;
    out.push(`| ${nome} | ${p1.res[i].m.instantes.length} | ${pct(nuloPorForma.A[i].media)} | ${pct(nuloPorForma.Q[i].media)} |`);
  }
  out.push("");
  process.stdout.write(`${out.join("\n")}\n`);
}

/* =========================================================================== *
 * INTERFACE REUTILIZAVEL — acrescentada na REENTREGA de 2026-09-08 (OP-482).  *
 * =========================================================================== */
// Esta secao esta INTEIRAMENTE abaixo do marcador "FIM DO BLOCO HERDADO" da linha 445:
// nenhuma linha de calculo, entrada, saida ou formatacao foi tocada. O que muda e so a
// fronteira do modulo: `main()` deixa de rodar no `require` e as declaracoes ficam
// alcancaveis por nome.
//
// AUTORIDADE: evento `000014` de T-123 (decisao de escopo do `diretor` `agente-2`,
// 2026-09-03), rota (i) de `OP-571`. A edicao foi autorizada como SOMENTE ESTRUTURAL, e a
// autorizacao exige que a saida continue identica a `outbox/tabelas/medicao.txt` — conferido:
// 265 linhas, `exit=0`, `stderr` vazio, `sha256` LF `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`,
// o MESMO de antes da edicao. Os dois digests deste arquivo estao na errata de `resultado.md`.
//
// NAO ha `setResolucao` aqui, ao contrario do que `medir-resolucao-horas.js` de T-120 fez pelo
// mesmo `OP-482`: a autorizacao permite exportar "as funcoes JA definidas", e `passagem(cadeias,
// fatorS, fatorOrdem)` ja atribui `FATOR_S`/`FATOR_ORDEM` na primeira linha, entao um consumidor
// varia a resolucao por ela, sem funcao nova. Acrescentar um setter seria codigo novo, e codigo
// novo nao esta autorizado.

module.exports = {
  // entrada congelada (confere o sha256 da cadeia antes de devolver)
  carregarCadeiaCongelada,
  // nucleo herdado
  vazaoAsOf, mediana, quantil7, calcularA, calcularQ, ordenarPor,
  // grades e constantes do experimento
  GRADE_W, GRADES, DEFINIDOR, PISO_C1, SEEDS, HORA, DIA, TERMINAIS,
  POS_A_PUBLICADO, COM_PISO_RESOLUCAO, SATURADAS_PUBLICADO,
  // medicao herdada
  medirGrade, n1Q, posQNuloDeUmSeed, verificarGroundTruth, passagem,
  // o objeto de T-123: empates de topo, empates fora do topo e o nulo deles
  FORMAS, grupoTopo, todosEmpates, nuloEmpates, episodios,
  // executavel
  main,
};

if (require.main === module) main();
