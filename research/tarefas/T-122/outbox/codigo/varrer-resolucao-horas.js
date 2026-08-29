#!/usr/bin/env node
"use strict";
// T-122 — a MESMA cadeia congelada, as MESMAS 25 grades, o MESMO C1 e o MESMO piso 10, com a
// resolucao de horas() varrida em CINCO degraus: 1, 2, 3, 4 e 6 casas decimais. Publica a
// curva de POS_A, POS_Q e da intersecao por degrau, POR NOME de grade.
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// PROVENIENCIA — LEIA ANTES DE JULGAR QUALQUER NUMERO DAQUI.
// As linhas 35 a 406 de medir-resolucao-horas.js de T-120 (sha256
// 9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108, congelado neste bundle)
// foram copiadas BYTE A BYTE, sem uma unica alteracao, e sao o bloco herdado abaixo. As
// linhas 408 a 479 daquele arquivo — passagem(), nomesPOS, nomesPOSguarda, inter, menos,
// lista, episodios() e diffGroundTruth() — tambem foram copiadas byte a byte.
// As DUAS UNICAS diferencas em relacao ao congelado sao:
//   (1) este cabecalho;
//   (2) PRE_REGISTRO_SHA, que passa a ser o sha256 do pre-registro DESTA tarefa;
//   (3) main(), que e NOVO e esta abaixo do marcador de fim do bloco de T-120.
// Nenhuma funcao foi reescrita. RES-T-118 secao 2.1 registra que a primeira versao daquele
// programa falhou o ground truth (21 de 82) porque o executor reescreveu vazaoAsOf em vez de
// copia-lo, e a licao foi copiar. Instrucoes secao 3 desta tarefa repete a ordem.
//
// Aquele arquivo, por sua vez, declara que o bloco herdado dele vem de medir-c1-q-selecao.js
// de T-118 (sha256 4218c32d...), que vem de medir-c1-selecao.js de T-116 (sha256 4999e06e...),
// que vem de medir-c2-selecao.js de T-114 (sha256 1a4f5859...), e vazaoAsOf de replay.js de
// T-106 (sha256 dd7b0433...). As duas EDICOES de T-120 (FATOR_ORDEM/FATOR_S em horas() e
// horasS(), e media_recente_horas chamando horasS) continuam marcadas no codigo e sao
// exatamente o que esta tarefa varre.
//
// PISO_C1, SEEDS, GRADE_W, as grades, o DEFINIDOR e o ground truth NAO mudam.
//
// OS CINCO DEGRAUS PRE-REGISTRADOS (fatorS = fatorOrdem = 10^k):
//   k = 1  F = 10        grade 360.000 ms = 6 min      — conferencia de reproducao (14/14/12)
//   k = 2  F = 100       grade  36.000 ms = 36 s       — objeto novo, termo do criterio
//   k = 3  F = 1.000     grade   3.600 ms = 3,6 s      — conferencia contra RES-T-120 (13/13/11)
//   k = 4  F = 10.000    grade     360 ms = 0,36 s     — objeto novo, termo do criterio
//   k = 6  F = 1.000.000 grade     3,6 ms              — objeto novo, termo do criterio
// e um DIAGNOSTICO opcional, FORA da curva e FORA do criterio (pre-registro secao 7):
//   k = 12 F = 1e12      grade 3,6e-6 ms = 3,6 ns      — PROXY do limite exato, nao a identidade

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


// sha256 do pre-registro congelado ANTES de qualquer numero: outbox/tabelas/pre-registro.txt
const PRE_REGISTRO_SHA = "13b00103505d0bb5a35f5631ca35e4775c68aac622142d4b2b84f54aa411ab39";

/* =========================================================================== *
 * FIM DO BLOCO HERDADO. O QUE SEGUE E NOVO EM T-120.                          *
 * =========================================================================== */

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

// Ground truth em modo DIFERENCA. A leitura pre-registrada (Instrucoes sec. 3.2) e:
// 68 das 82 celulas NAO dependem de horas() e tem de ser identicas; 14 (os 7 A e os 7 Q)
// sao livres. Esta funcao MEDE isso em vez de aprovar/reprovar.
function diffGroundTruth(cadeias, out, rotulo) {
  const g = medirGrade(cadeias, GT.instantes);
  let invIguais = 0, invDif = 0, livresIguais = 0, livresDif = 0;
  const difDetalhe = [];
  const cmpInv = (rot, esp, obt) => {
    if (esp === obt) invIguais += 1; else { invDif += 1; difDetalhe.push(`${rot}: pub ${esp}, ${rotulo} ${obt}`); }
  };
  for (let i = 0; i < GT.estados.length; i += 1) cmpInv(`estado[${i}]`, GT.estados[i], g.gargalos[i]);
  out.push(`| W (d) | n ${rotulo} | n pub | cob | pub | m | pub | medN | pub | C1 | pub | **A ${rotulo}** | **A pub** | **Q ${rotulo}** | **Q pub** |`);
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|:-:|:-:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    const cov = p.covMediana === null ? null : Math.round(p.covMediana * 1000) / 1000;
    const qq = p.Q === null || !Number.isFinite(p.Q) ? null : Math.round(p.Q * 100) / 100;
    for (let i = 0; i < GT.n[w].length; i += 1) cmpInv(`n[${w}][${i}]`, GT.n[w][i], p.n[i]);
    cmpInv(`cov[${w}]`, GT.cov[w], cov);
    cmpInv(`m[${w}]`, GT.m[w], p.m);
    cmpInv(`medN[${w}]`, GT.medN[w], p.medianaN);
    cmpInv(`C1[${w}]`, GT.c1[w], p.c1);
    if (GT.A[w] === p.Around) livresIguais += 1; else livresDif += 1;
    if (GT.Q[w] === qq) livresIguais += 1; else livresDif += 1;
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov === null ? "-" : cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.m} | ${GT.m[w]} | ${p.medianaN} | ${GT.medN[w]} | ${p.c1 ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} | ${p.Around} | ${GT.A[w]} | ${qq === null ? "-" : qq.toFixed(2)} | ${GT.Q[w].toFixed(2)} |`);
  }
  out.push("");
  out.push(`**INVARIANTES (n, cob, m, medN, C1, estados) = 68 celulas: iguais ${invIguais}, diferentes ${invDif}**`);
  out.push(`**LIVRES (A e Q) = 14 celulas: iguais ${livresIguais}, diferentes ${livresDif}**`);
  if (invDif) { out.push(""); out.push("ANOMALIA — invariante que se moveu (suspeito nomeado: M2, troca de gargalo):"); for (const d of difDetalhe) out.push(`- ${d}`); }
  out.push("");
  return { invIguais, invDif, livresIguais, livresDif };
}


/* =========================================================================== *
 * FIM DO BLOCO DE T-120. O QUE SEGUE E NOVO EM T-122.                         *
 * =========================================================================== */

// Os cinco degraus pre-registrados. fatorS = fatorOrdem = 10^k, como o `objetivo` fixa.
const DEGRAUS = [1, 2, 3, 4, 6];
// Diagnostico OPCIONAL, fora da curva e fora do criterio (pre-registro secao 7). NAO e a
// identidade: e uma grade finita de 3,6 nanossegundos, seis ordens de grandeza abaixo da
// granularidade de 1 ms da entrada. Declarado como PROXY do limite exato.
const K_DIAG = 12;

// RES-T-120 secao 3 — os tres conjuntos do degrau 3, por NOME. ENTRADA de conferencia.
const REF3_POS_A = ["S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
const REF3_POS_Q = ["G3", "S1", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
const REF3_INTER = ["S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];

// RC-T-120 achado 2 — os tres limiares do deslocamento entre 1 e 3 casas, e as contagens que
// a minha tabela de margens no degrau 1 TEM de reproduzir (pre-registro P-MARG).
const RC120_LIMIARES = [
  { rot: "0,21% (mediana do deslocamento 1->3)", v: 0.0021, esperado: 1 },
  { rot: "2,98% (p95 do deslocamento 1->3)", v: 0.0298, esperado: 3 },
  { rot: "20,5% (deslocamento maximo 1->3)", v: 0.205, esperado: 12 },
];

const pct = (x, d = 3) => (x === null || x === undefined ? "-" : `${(x * 100).toFixed(d)}%`);
const iguais = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

// Margem relativa entre 1o e 2o colocado, na forma CHEIA da estatistica (RC-T-120 achado 2 e
// Instrucoes secao 7). Devolve null quando nao ha segundo colocado — nao existe margem.
function margemDe(m, campo) {
  const ordem = campo === "A" ? m.ordemA : m.ordemQ;
  if (ordem.length < 2) return null;
  const v1 = m.porW[ordem[0]][campo];
  const v2 = m.porW[ordem[1]][campo];
  if (!Number.isFinite(v1) || !Number.isFinite(v2) || v1 === 0) return null;
  return (v1 - v2) / v1;
}

// Os 50 pares (grade, estatistica) de uma passagem, com a margem e o argmax de cada um.
function paresDe(P) {
  const pares = [];
  for (const r of P.res) {
    for (const campo of ["A", "Q"]) {
      const m = r.m;
      const argmax = campo === "A" ? m.argmaxA : m.argmaxQ;
      pares.push({
        nome: r.nome, campo, argmax,
        margem: margemDe(m, campo),
        admissivel: argmax !== null && m.porW[argmax] ? m.porW[argmax].c1 : null,
      });
    }
  }
  return pares;
}

// Deslocamento dos `s` de uma passagem contra o degrau 1: |s1 - sk| / sk, celula a celula.
function deslocamento(P1, Pk) {
  let cel = 0, nulasAmbas = 0, identicas = 0, diferentes = 0;
  const desvios = [];
  for (const r of P1.res) {
    const mk = Pk.porNome.get(r.nome);
    for (const w of GRADE_W) {
      const s1 = r.m.porW[w].s, sk = mk.porW[w].s;
      for (let i = 0; i < s1.length; i += 1) {
        cel += 1;
        if (s1[i] === null && sk[i] === null) { nulasAmbas += 1; continue; }
        if (s1[i] === sk[i]) identicas += 1; else diferentes += 1;
        if (s1[i] !== null && sk[i] !== null && sk[i] !== 0) desvios.push(Math.abs(s1[i] - sk[i]) / sk[i]);
      }
    }
  }
  desvios.sort((a, b) => a - b);
  const q = (p) => (desvios.length ? desvios[Math.min(desvios.length - 1, Math.floor(p * (desvios.length - 1)))] : null);
  return { cel, nulasAmbas, identicas, diferentes, comValor: cel - nulasAmbas, desvios, min: q(0), mediana: q(0.5), p95: q(0.95), max: q(1) };
}

// M2 — o gargalo troca contra o degrau 1? `gargalo = espera[0]`, ordenado por `horas(total_ms)`,
// que e chave ARREDONDADA e depende de FATOR_ORDEM.
function m2Contra(P1, Pk) {
  let total = 0, dif = 0; const lista = [];
  for (const r of P1.res) {
    const g1 = r.m.gargalos, gk = Pk.porNome.get(r.nome).gargalos;
    for (let i = 0; i < g1.length; i += 1) {
      total += 1;
      if (g1[i] !== gk[i]) { dif += 1; lista.push(`${r.nome}[${i}] ${g1[i]} -> ${gk[i]}`); }
    }
  }
  return { total, dif, lista };
}

// C1 invariante: `admissiveis` identico ao do degrau 1, grade a grade.
function c1Contra(P1, Pk) {
  const mudou = [];
  for (const r of P1.res) {
    const a = r.m.admissiveis.join(","), b = Pk.porNome.get(r.nome).admissiveis.join(",");
    if (a !== b) mudou.push(`${r.nome}: {${a}} -> {${b}}`);
  }
  return mudou;
}

function bordas(P) {
  const infs = [], nuls = [];
  for (const r of P.res) {
    for (const w of r.m.infinitos) infs.push(`${r.nome}:${w}`);
    for (const w of r.m.nulos) nuls.push(`${r.nome}:${w}`);
  }
  return {
    infs, nuls,
    degen: P.res.filter((r) => r.m.degenerada).map((r) => r.nome),
    sat: P.res.filter((r) => r.m.saturada).map((r) => r.nome),
  };
}

function rodarN1(P, posQP) {
  FATOR_S = P.fatorS; FATOR_ORDEM = P.fatorOrdem;
  const ths = P.res.map((r) => ({ nome: r.nome, th: n1Q(r.m, SEEDS), real: posQP.includes(r.nome) ? 1 : 0 }));
  const media = ths.reduce((s, x) => s + x.th, 0) / ths.length;
  const sigma = Math.sqrt(ths.reduce((s, x) => s + (x.th - media) ** 2, 0) / ths.length);
  const mediaD = ths.reduce((s, x) => s + (x.real - x.th), 0) / ths.length;
  return {
    ths, media, sigma, mediaD,
    min: Math.min(...ths.map((x) => x.th)), max: Math.max(...ths.map((x) => x.th)),
    naoInf: ths.filter((x) => x.th < 0.05 || x.th > 0.95).map((x) => x.nome),
  };
}

function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-122 — saida bruta de varrer-resolucao-horas.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  out.push(`PISO_C1 = ${PISO_C1} (fixo) | SEEDS = ${SEEDS} | pre-registro sha256 ${PRE_REGISTRO_SHA}`);
  out.push(`degraus pre-registrados (fatorS = fatorOrdem = 10^k): k = ${DEGRAUS.join(", ")}`);
  out.push(`diagnostico opcional, FORA da curva e do criterio: k = ${K_DIAG} (proxy do limite exato, NAO a identidade)`);
  out.push("");

  /* ---------------- 0. ground truth de 82 celulas, no degrau 1 ---------------- */
  out.push("## 0. GROUND TRUTH no degrau 1 — 82 celulas (papel sec. 3; vem PRIMEIRO)");
  out.push("");
  FATOR_S = 10; FATOR_ORDEM = 10;
  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH DO DEGRAU 1 FALHOU — nenhum resultado abaixo vale (papel, secao 3), e a");
    out.push("causa e esta copia de trabalho, nao a resolucao. Classificacao: `erro`.");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }

  /* ---------------- 1. grades contra o DEFINIDOR ---------------- */
  out.push("## 1. Conferencia das grades contra o conjunto DEFINIDOR");
  out.push("");
  let colisoes = 0; const colididos = [];
  for (const g of GRADES) for (const i of g.instantes) if (DEFINIDOR.has(i)) { colisoes += 1; colididos.push(`${g.nome}:${i}`); }
  out.push(`grades: ${GRADES.length} | instantes definidores testados: ${DEFINIDOR.size}`);
  out.push(`**colisoes: ${colisoes ? colididos.join(", ") : "NENHUMA"}**`);
  out.push("");

  /* ---------------- 2. as cinco passagens + o diagnostico ---------------- */
  const P = new Map();
  for (const k of DEGRAUS) P.set(k, passagem(cadeias, 10 ** k, 10 ** k));
  const PD = passagem(cadeias, 10 ** K_DIAG, 10 ** K_DIAG);
  const P1 = P.get(1);

  const conj = new Map();
  for (const k of DEGRAUS) {
    const p = P.get(k);
    const a = nomesPOS(p, "argmaxA"), q = nomesPOS(p, "argmaxQ");
    conj.set(k, { a, q, i: inter(a, q), qGuarda: nomesPOSguarda(p, "argmaxQ") });
  }
  const cD = (() => { const a = nomesPOS(PD, "argmaxA"), q = nomesPOS(PD, "argmaxQ"); return { a, q, i: inter(a, q) }; })();

  /* ---------------- 3. conferencia de reproducao do degrau 1 ---------------- */
  out.push("## 2. CONFERENCIA — o degrau 1 reproduz 14/14/12 por NOME? (pre-registro P-REP1)");
  out.push("");
  out.push("Se NAO reproduzir, nenhum numero desta tarefa vale e a causa e esta copia (Instrucoes sec. 5.3).");
  out.push("");
  const confere = (medido, publicado) => {
    const a = menos(medido, publicado), b = menos(publicado, medido);
    return { ok: a.length === 0 && b.length === 0, soMedido: a, soPublicado: b };
  };
  const PUB_POS_Q = ["G3", "S1", "S5", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const PUB_INTER = ["G3", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const c1A = confere(conj.get(1).a, POS_A_PUBLICADO);
  const c1Q = confere(conj.get(1).q, PUB_POS_Q);
  const c1I = confere(conj.get(1).i, PUB_INTER);
  out.push("| conjunto | degrau 1 medido | publicado | confere | so no medido | so no publicado |");
  out.push("|---|--:|--:|:-:|---|---|");
  out.push(`| POS_A | ${conj.get(1).a.length} | ${POS_A_PUBLICADO.length} | ${c1A.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(c1A.soMedido)} | ${lista(c1A.soPublicado)} |`);
  out.push(`| POS_Q | ${conj.get(1).q.length} | ${PUB_POS_Q.length} | ${c1Q.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(c1Q.soMedido)} | ${lista(c1Q.soPublicado)} |`);
  out.push(`| INTERSECAO | ${conj.get(1).i.length} | ${PUB_INTER.length} | ${c1I.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(c1I.soMedido)} | ${lista(c1I.soPublicado)} |`);
  out.push("");
  const rep1 = c1A.ok && c1Q.ok && c1I.ok;
  out.push(`**degrau 1 reproduz integralmente: ${rep1 ? "SIM" : "NAO — e entao nenhum numero abaixo vale"}**`);
  out.push("");

  /* ---------------- 4. conferencia do degrau 3 ---------------- */
  out.push("## 3. CONFERENCIA — o degrau 3 reproduz RES-T-120 secao 3 (13/13/11) por NOME? (P-REP3)");
  out.push("");
  const c3A = confere(conj.get(3).a, REF3_POS_A);
  const c3Q = confere(conj.get(3).q, REF3_POS_Q);
  const c3I = confere(conj.get(3).i, REF3_INTER);
  out.push("| conjunto | degrau 3 medido | RES-T-120 sec. 3 | confere | so no medido | so no publicado |");
  out.push("|---|--:|--:|:-:|---|---|");
  out.push(`| POS_A | ${conj.get(3).a.length} | ${REF3_POS_A.length} | ${c3A.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(c3A.soMedido)} | ${lista(c3A.soPublicado)} |`);
  out.push(`| POS_Q | ${conj.get(3).q.length} | ${REF3_POS_Q.length} | ${c3Q.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(c3Q.soMedido)} | ${lista(c3Q.soPublicado)} |`);
  out.push(`| INTERSECAO | ${conj.get(3).i.length} | ${REF3_INTER.length} | ${c3I.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(c3I.soMedido)} | ${lista(c3I.soPublicado)} |`);
  out.push("");
  const rep3 = c3A.ok && c3Q.ok && c3I.ok;
  out.push(`**degrau 3 reproduz RES-T-120: ${rep3 ? "SIM" : "NAO — o problema e o instrumento, nao o eixo"}**`);
  out.push("");

  /* ---------------- 5. A CURVA ---------------- */
  out.push("## 4. A CURVA — degrau x (POS_A, POS_Q, intersecao), por NOME");
  out.push("");
  out.push("| k | F = 10^k | grade | POS_A | POS_Q | INTER | POS_A (nomes) |");
  out.push("|--:|--:|---|--:|--:|--:|---|");
  const GRADE_LEGIVEL = { 1: "360.000 ms = 6 min", 2: "36.000 ms = 36 s", 3: "3.600 ms = 3,6 s", 4: "360 ms = 0,36 s", 6: "3,6 ms", 12: "3,6e-6 ms = 3,6 ns" };
  for (const k of DEGRAUS) {
    const c = conj.get(k);
    out.push(`| ${k} | ${10 ** k} | ${GRADE_LEGIVEL[k]} | **${c.a.length}** | **${c.q.length}** | **${c.i.length}** | ${lista(c.a)} |`);
  }
  out.push("");
  out.push("| k | POS_Q (nomes) |");
  out.push("|--:|---|");
  for (const k of DEGRAUS) out.push(`| ${k} | ${lista(conj.get(k).q)} |`);
  out.push("");
  out.push("| k | INTERSECAO (nomes) |");
  out.push("|--:|---|");
  for (const k of DEGRAUS) out.push(`| ${k} | ${lista(conj.get(k).i)} |`);
  out.push("");
  out.push("| k | POS_Q leitura (b), C1 + guarda | nomes |");
  out.push("|--:|--:|---|");
  for (const k of DEGRAUS) out.push(`| ${k} | ${conj.get(k).qGuarda.length} | ${lista(conj.get(k).qGuarda)} |`);
  out.push("");
  out.push("Contagem igual com nomes diferentes NAO e conjunto igual. Diferencas contra o degrau 3, por nome:");
  out.push("");
  out.push("| k | POS_A so em k | POS_A so em 3 | POS_Q so em k | POS_Q so em 3 | INTER so em k | INTER so em 3 |");
  out.push("|--:|---|---|---|---|---|---|");
  for (const k of DEGRAUS) {
    const c = conj.get(k), t = conj.get(3);
    out.push(`| ${k} | ${lista(menos(c.a, t.a))} | ${lista(menos(t.a, c.a))} | ${lista(menos(c.q, t.q))} | ${lista(menos(t.q, c.q))} | ${lista(menos(c.i, t.i))} | ${lista(menos(t.i, c.i))} |`);
  }
  out.push("");

  /* ---------------- 6. O CRITERIO DE MORTE ---------------- */
  out.push("## 5. O CRITERIO DE MORTE — leitura fixada em Instrucoes sec. 4, degraus 2, 4 e 6");
  out.push("");
  out.push("DISPARA se e somente se os degraus 2, 4 e 6 derem, os TRES, exatamente POS_A = as 13 de");
  out.push("RES-T-120 sec. 3, POS_Q = as 13 e intersecao = as 11, POR NOME. Um nome diferente em um");
  out.push("degrau basta para NAO disparar. A leitura foi fixada ANTES de medir e nao pode ser trocada.");
  out.push("");
  out.push("| k | POS_A == as 13 | POS_Q == as 13 | INTER == as 11 | degrau constante |");
  out.push("|--:|:-:|:-:|:-:|:-:|");
  const constante = {};
  for (const k of [2, 4, 6]) {
    const c = conj.get(k);
    const ea = iguais(c.a, REF3_POS_A), eq = iguais(c.q, REF3_POS_Q), ei = iguais(c.i, REF3_INTER);
    constante[k] = ea && eq && ei;
    out.push(`| ${k} | ${ea ? "SIM" : "**NAO**"} | ${eq ? "SIM" : "**NAO**"} | ${ei ? "SIM" : "**NAO**"} | ${constante[k] ? "SIM" : "**NAO**"} |`);
  }
  out.push("");
  const dispara = constante[2] && constante[4] && constante[6];
  out.push(`**CRITERIO DE MORTE: ${dispara ? "DISPARA — a tarefa FALHA por varrer um eixo constante" : "NAO DISPARA"}**`);
  out.push(`**HIPOTESE do pre-registro (secao 1, saturacao acima do degrau 2): ${dispara ? "APOIADA" : "FALSEADA"}**`);
  out.push("");
  out.push("RC-T-120 achado 3, que vale igual aqui: as tres condicoes NAO sao tres graus de liberdade —");
  out.push("a intersecao e funcao dos outros dois e as mesmas trocas de argmax movem os tres. Sao DOIS.");
  out.push("");
  out.push("O executor NAO transiciona a tarefa para `falhou`: entrega em `resultado_entregue` e o");
  out.push("`revisor-critico` pratica a transicao terminal com --por-criterio-de-morte.");
  out.push("");

  /* ---------------- 7. M2 ---------------- */
  out.push("## 6. M2 — a troca de gargalo, conferida em CADA degrau contra o degrau 1");
  out.push("");
  out.push("`gargalo = espera[0]`, e `espera` e ordenada por `horas(total_ms)`, chave ARREDONDADA que");
  out.push("depende de FATOR_ORDEM. Arredondar e monotono: a resolucao fina so DESEMPATA, nunca inverte.");
  out.push("Mas o `sort` e estavel, e um empate desfeito troca o gargalo, e com ele n, cobertura e C1.");
  out.push("RES-T-120 sec. 2.4 mediu que M2 nao ocorre entre 1 e 3 casas. Isso e SABIDO para 1 e 3 e");
  out.push("DESCONHECIDO para 2, 4 e 6 — aqui e medido, nao herdado.");
  out.push("");
  out.push("| k | instantes comparados | com gargalo DIFERENTE do degrau 1 | lista |");
  out.push("|--:|--:|--:|---|");
  const m2 = {};
  for (const k of DEGRAUS) { m2[k] = m2Contra(P1, P.get(k)); out.push(`| ${k} | ${m2[k].total} | **${m2[k].dif}** | ${m2[k].dif ? m2[k].lista.join(" \\| ") : "—"} |`); }
  const m2d = m2Contra(P1, PD);
  out.push(`| ${K_DIAG} (diag.) | ${m2d.total} | **${m2d.dif}** | ${m2d.dif ? m2d.lista.join(" \\| ") : "—"} |`);
  out.push("");
  const houveM2 = DEGRAUS.some((k) => m2[k].dif > 0);
  out.push(`**M2 ocorreu em algum degrau? ${houveM2 ? "SIM — a leitura desse degrau MISTURA M1 e M2, e isso vem antes de qualquer veredito sobre ele" : "NAO — o gargalo e o mesmo em todos os instantes das 25 grades, nos cinco degraus"}**`);
  out.push("");
  if (houveM2) {
    out.push("### 6.1 Controle M1 x M2 — (fatorS = 10^k, fatorOrdem = 10) nos degraus em que M2 ocorreu");
    out.push("");
    out.push("| k | POS_A com fatorOrdem 10 | POS_Q | INTER | coincide com o degrau k cheio |");
    out.push("|--:|--:|--:|--:|:-:|");
    for (const k of DEGRAUS) {
      if (!m2[k].dif) continue;
      const pm = passagem(cadeias, 10 ** k, 10);
      const a = nomesPOS(pm, "argmaxA"), q = nomesPOS(pm, "argmaxQ"), i = inter(a, q);
      const c = conj.get(k);
      out.push(`| ${k} | ${a.length} | ${q.length} | ${i.length} | ${iguais(a, c.a) && iguais(q, c.q) && iguais(i, c.i) ? "SIM — M2 nao contribui" : "**NAO — o numero do degrau mistura M1 e M2**"} |`);
    }
    out.push("");
  }

  /* ---------------- 8. C1 invariante ---------------- */
  out.push("## 7. C1 invariante por degrau — `admissiveis` muda em alguma das 25 grades?");
  out.push("");
  out.push("Se mudar, o que se mover naquele degrau deixa de ser atribuivel so ao argmax.");
  out.push("");
  out.push("| k | grades com `admissiveis` diferente do degrau 1 | quais |");
  out.push("|--:|--:|---|");
  for (const k of DEGRAUS) { const c = c1Contra(P1, P.get(k)); out.push(`| ${k} | **${c.length}** | ${c.length ? c.join(" \\| ") : "—"} |`); }
  const cd = c1Contra(P1, PD);
  out.push(`| ${K_DIAG} (diag.) | **${cd.length}** | ${cd.length ? cd.join(" \\| ") : "—"} |`);
  out.push("");

  /* ---------------- 9. N0-fino ---------------- */
  out.push("## 8. N0-fino por degrau — quanto os `s` mudaram contra o degrau 1");
  out.push("");
  out.push("Sem isto, um resultado nulo e ambiguo entre *a resolucao nao importa* e *a resolucao mal");
  out.push("mudou os dados*. Referencia de RES-T-120 sec. 5.1 (1 -> 3 casas): 1.029 celulas, 125 nulas");
  out.push("nas duas, 904 com valor, 0 identicas, mediana 0,002147.");
  out.push("");
  out.push("| k | celulas | nulas nas duas | com valor | identicas ao degrau 1 | diferentes | min | mediana | p95 | max |");
  out.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  const desl = {};
  for (const k of DEGRAUS) {
    const d = deslocamento(P1, P.get(k)); desl[k] = d;
    out.push(`| ${k} | ${d.cel} | ${d.nulasAmbas} | ${d.comValor} | **${d.identicas}** | **${d.diferentes}** | ${pct(d.min, 6)} | ${pct(d.mediana, 6)} | ${pct(d.p95, 6)} | ${pct(d.max, 6)} |`);
  }
  const dD = deslocamento(P1, PD);
  out.push(`| ${K_DIAG} (diag.) | ${dD.cel} | ${dD.nulasAmbas} | ${dD.comValor} | **${dD.identicas}** | **${dD.diferentes}** | ${pct(dD.min, 6)} | ${pct(dD.mediana, 6)} | ${pct(dD.p95, 6)} | ${pct(dD.max, 6)} |`);
  out.push("");
  out.push("### 8.1 O deslocamento satura? (a hipotese da secao 1 do pre-registro depende disto)");
  out.push("");
  out.push("| k | mediana do deslocamento | razao contra o degrau 2 | celulas diferentes do degrau 3 |");
  out.push("|--:|--:|--:|--:|");
  for (const k of DEGRAUS.filter((x) => x > 1)) {
    const d = desl[k];
    const dk3 = deslocamento(P.get(3), P.get(k));
    out.push(`| ${k} | ${pct(d.mediana, 6)} | ${desl[2].mediana ? (d.mediana / desl[2].mediana).toFixed(4) : "-"} | ${dk3.diferentes} |`);
  }
  out.push("");

  /* ---------------- 10. MARGENS — o controle obrigatorio ---------------- */
  out.push("## 9. MARGENS — o controle que decide se um resultado nulo tem PODER (RC-T-120 achado 2, OP-505)");
  out.push("");
  out.push("Margem relativa = (1o - 2o) / 1o, na forma CHEIA da estatistica, por grade e por");
  out.push("estatistica: 25 grades x 2 estatisticas = 50 pares. Sem isto, um resultado constante e");
  out.push("ambiguo entre *a resolucao nao decide* e *o deslocamento nunca alcancou margem nenhuma*.");
  out.push("");
  const pares1 = paresDe(P1);
  out.push("### 9.1 Reproducao das margens do degrau 1 contra RC-T-120 achado 2 (pre-registro P-MARG)");
  out.push("");
  out.push("| limiar | quantos de 50 (medido) | RC-T-120 publica | confere | quais |");
  out.push("|---|--:|--:|:-:|---|");
  for (const L of RC120_LIMIARES) {
    const abaixo = pares1.filter((x) => x.margem !== null && x.margem < L.v);
    out.push(`| ${L.rot} | **${abaixo.length}** | ${L.esperado} | ${abaixo.length === L.esperado ? "SIM" : "**NAO — DIVERGE**"} | ${lista(abaixo.map((x) => `${x.nome}/${x.campo} ${pct(x.margem)}`))} |`);
  }
  out.push("");
  const semMargem1 = pares1.filter((x) => x.margem === null);
  out.push(`pares sem segundo colocado (margem nao definida) no degrau 1: ${semMargem1.length} — ${lista(semMargem1.map((x) => `${x.nome}/${x.campo}`))}`);
  const finitas1 = pares1.filter((x) => x.margem !== null).map((x) => x.margem).sort((a, b) => a - b);
  out.push(`margens medidas no degrau 1: ${finitas1.length} pares, min ${pct(finitas1[0])}, max ${pct(finitas1.at(-1))}`);
  out.push("");

  out.push("### 9.2 EXPOSICAO e CONSEQUENCIA por degrau");
  out.push("");
  out.push("EXPOSICAO: quantos dos 50 pares tinham margem (no degrau 1) abaixo da mediana, do p95 e do");
  out.push("maximo do deslocamento daquele degrau. TROCOU: desses, quantos efetivamente mudaram de");
  out.push("argmax. CONSEQUENCIA: dos que trocaram, quantos mudaram o status do par sob C1 — que e o");
  out.push("que move a grade de conjunto. Margem pequena e condicao NECESSARIA, nao suficiente");
  out.push("(RC-T-120 achado 2, ressalva que o proprio parecer registra contra si).");
  out.push("");
  out.push("| k | limiar | pares expostos | desses, trocaram | trocaram / expostos | trocas no total dos 50 | trocas com consequencia sob C1 |");
  out.push("|--:|---|--:|--:|---|--:|--:|");
  for (const k of DEGRAUS.filter((x) => x > 1)) {
    const paresK = paresDe(P.get(k));
    const trocou = new Map();
    for (let i = 0; i < pares1.length; i += 1) {
      const a = pares1[i], b = paresK[i];
      trocou.set(`${a.nome}/${a.campo}`, { mudouArgmax: a.argmax !== b.argmax, mudouStatus: a.admissivel !== b.admissivel });
    }
    const totalTrocas = [...trocou.values()].filter((x) => x.mudouArgmax).length;
    const comConsequencia = [...trocou.values()].filter((x) => x.mudouArgmax && x.mudouStatus).length;
    for (const [rot, v] of [["mediana", desl[k].mediana], ["p95", desl[k].p95], ["maximo", desl[k].max]]) {
      const expostos = pares1.filter((x) => x.margem !== null && x.margem < v);
      const trocaram = expostos.filter((x) => trocou.get(`${x.nome}/${x.campo}`).mudouArgmax);
      out.push(`| ${k} | ${rot} = ${pct(v, 4)} | ${expostos.length} | **${trocaram.length}** | ${expostos.length ? `${trocaram.length} de ${expostos.length}` : "—"} | ${totalTrocas} | ${comConsequencia} |`);
    }
  }
  out.push("");
  out.push("### 9.3 As margens dos 50 pares, degrau a degrau (forma cheia)");
  out.push("");
  out.push(`| grade / est. | ${DEGRAUS.map((k) => `k=${k}`).join(" | ")} | argmax k=1 | ${DEGRAUS.filter((x) => x > 1).map((k) => `argmax k=${k}`).join(" | ")} |`);
  out.push(`|---|${DEGRAUS.map(() => "--:").join("|")}|--:|${DEGRAUS.filter((x) => x > 1).map(() => "--:").join("|")}|`);
  const paresPorK = new Map(DEGRAUS.map((k) => [k, paresDe(P.get(k))]));
  for (let i = 0; i < pares1.length; i += 1) {
    const p1 = pares1[i];
    const margens = DEGRAUS.map((k) => pct(paresPorK.get(k)[i].margem, 4));
    const argmaxes = DEGRAUS.filter((x) => x > 1).map((k) => {
      const b = paresPorK.get(k)[i];
      return b.argmax === p1.argmax ? `${b.argmax}` : `**${b.argmax}**`;
    });
    out.push(`| ${p1.nome} / ${p1.campo} | ${margens.join(" | ")} | ${p1.argmax} | ${argmaxes.join(" | ")} |`);
  }
  out.push("");
  out.push("argmax em **negrito** = mudou em relacao ao degrau 1.");
  out.push("");

  /* ---------------- 11. N1 ---------------- */
  out.push("## 10. N1 — modelo nulo por permutacao de rotulo, em CADA degrau");
  out.push("");
  out.push("Permuta os sete `s(W,t)` ENTRE os W dentro de cada instante; `n` e portanto `C1` ficam REAIS.");
  out.push(`theta = fracao dos ${SEEDS} seeds em que o argmax de Q cai num W que C1 reprova.`);
  out.push("");
  out.push("| k | theta medio | sigma | min | max | delta medio (real - theta) | grades nao informativas |");
  out.push("|--:|--:|--:|--:|--:|--:|---|");
  const n1 = {};
  for (const k of DEGRAUS) {
    n1[k] = rodarN1(P.get(k), conj.get(k).q);
    out.push(`| ${k} | ${n1[k].media.toFixed(4)} | ${n1[k].sigma.toFixed(4)} | ${n1[k].min.toFixed(3)} | ${n1[k].max.toFixed(3)} | ${n1[k].mediaD.toFixed(4)} | ${n1[k].naoInf.length} — ${lista(n1[k].naoInf)} |`);
  }
  FATOR_S = 10; FATOR_ORDEM = 10;
  out.push("");
  const moveMax = Math.max(...DEGRAUS.map((k) => Math.abs(n1[k].media - n1[1].media)));
  out.push(`**o proprio nulo e sensivel a resolucao? o maior movimento de theta medio contra o degrau 1 e ${moveMax.toFixed(4)} — ${moveMax < 0.01 ? "praticamente nao (pre-registro P-N1 APOIADA)" : "SIM, e isso e resultado sobre o INSTRUMENTO e nao sobre a fila (P-N1 FALSEADA)"}**`);
  out.push("");
  out.push("| grade | " + DEGRAUS.map((k) => `real k=${k} | theta k=${k}`).join(" | ") + " |");
  out.push("|---|" + DEGRAUS.map(() => ":-:|--:").join("|") + "|");
  for (let i = 0; i < n1[1].ths.length; i += 1) {
    out.push(`| ${n1[1].ths[i].nome} | ` + DEGRAUS.map((k) => `${n1[k].ths[i].real} | ${n1[k].ths[i].th.toFixed(3)}`).join(" | ") + " |");
  }
  out.push("");
  out.push("RECUO OBRIGATORIO (RC-T-116 achado 2): o `delta` acima NAO discrimina entre *C1 interage com");
  out.push("a selecao* e *a regua quebra onde C1 corta*, porque N1 destroi a associacao entre W e s que e");
  out.push("justamente o artefato de `horas()`. Nesta tarefa quem separa as duas leituras e a VARIAVEL");
  out.push("MANIPULADA — o degrau —, nao o nulo.");
  out.push("RESSALVA (RC-T-107 achado 1, RC-T-114 achado 2): as 25 grades nao sao independentes.");
  out.push("");

  /* ---------------- 12. bordas ---------------- */
  out.push("## 11. Bordas por degrau — Q infinito (p25 = 0) e Q nulo (m = 0)");
  out.push("");
  out.push("| k | Q infinito: pares (grade, W) | Q nulo: pares | em quantas grades | degeneradas | saturadas |");
  out.push("|--:|---|--:|--:|--:|---|");
  const bd = {};
  for (const k of DEGRAUS) {
    const b = bordas(P.get(k)); bd[k] = b;
    out.push(`| ${k} | **${b.infs.length}** ${b.infs.length ? `(${b.infs.join(" ")})` : "— sem uso"} | ${b.nuls.length} | ${new Set(b.nuls.map((x) => x.split(":")[0])).size} | ${b.degen.length} | ${b.sat.length} — ${lista(b.sat)} |`);
  }
  const bD = bordas(PD);
  out.push(`| ${K_DIAG} (diag.) | **${bD.infs.length}** ${bD.infs.length ? `(${bD.infs.join(" ")})` : "— sem uso"} | ${bD.nuls.length} | ${new Set(bD.nuls.map((x) => x.split(":")[0])).size} | ${bD.degen.length} | ${bD.sat.length} — ${lista(bD.sat)} |`);
  out.push("");
  out.push(`saturadas publicadas (RES-T-116 sec. 3): ${SATURADAS_PUBLICADO.join(", ")}`);
  out.push(`**conferem em todos os degraus: ${DEGRAUS.every((k) => bd[k].sat.join(",") === SATURADAS_PUBLICADO.join(",")) ? "SIM" : "NAO — ANOMALIA"}**`);
  out.push("");
  const houveInf = DEGRAUS.some((k) => bd[k].infs.length > 0);
  out.push("### 11.1 A proposta 3 de PROP-T-118 e OP-504");
  out.push("");
  out.push("A proposta 3 afirma que uma resolucao mais fina torna `p25 = 0` MAIS provavel. A aritmetica de");
  out.push("`Math.round` diz o oposto: `s = 0` exige media < 0,5 * 10^-k h, intervalo que encolhe por 10 a");
  out.push("cada casa. RES-T-120 sec. 5.5 registra que a borda ficou sem uso nas duas resolucoes de la e");
  out.push("que por isso a medicao NAO decide. Medido agora em cinco degraus:");
  out.push("");
  out.push(`**${houveInf ? "a borda OCORREU em algum degrau — isto DECIDE OP-504 e e achado" : "a borda continua SEM USO nos cinco degraus: a medicao NAO decide OP-504, que segue ABERTA. Ausencia nao a resolve"}**`);
  out.push("");
  out.push("### 11.2 Conferencia dedutiva — S19 e S20 sao saturadas sob C1 e NAO podem estar em POS_Q");
  out.push("");
  out.push("| k | S19 ou S20 em POS_Q |");
  out.push("|--:|---|");
  let bugSat = false;
  for (const k of DEGRAUS) {
    const proib = ["S19", "S20"].filter((x) => conj.get(k).q.includes(x));
    if (proib.length) bugSat = true;
    out.push(`| ${k} | ${proib.length ? `**SIM — ${proib.join(", ")} — BUG**` : "nao"} |`);
  }
  out.push("");
  out.push(`**conferencia dedutiva: ${bugSat ? "FALHOU — ha BUG no instrumento" : "passou nos cinco degraus"}**`);
  out.push("");

  /* ---------------- 13. episodios ---------------- */
  out.push("## 12. EPISODIOS, nao janelas (RC-T-107 achado 1 obriga; convencao no pre-registro sec. 9)");
  out.push("");
  out.push("Convencao declarada: um episodio e um bloco maximal de indices S CONSECUTIVOS; G1, G2 e G3");
  out.push("contam como episodios proprios; G3 e ABSORVIDO quando ha ao menos um bloco S. OP-503 mede que");
  out.push("RES-T-118 e RES-T-120 contam a MESMA intersecao de 12 janelas como 2 e como 3 episodios, por");
  out.push("duas convencoes nao declaradas — NAO corrijo nenhuma das duas, nao e desta tarefa.");
  out.push("");
  out.push("| k | POS_A janelas / episodios | POS_Q janelas / episodios | INTER janelas / episodios |");
  out.push("|--:|---|---|---|");
  for (const k of DEGRAUS) {
    const c = conj.get(k);
    const f = (nomes) => { const e = episodios(nomes); return `${e.janelas} / **${e.total}** (${e.blocos} blocos S + ${e.extras} fora de S)`; };
    out.push(`| ${k} | ${f(c.a)} | ${f(c.q)} | ${f(c.i)} |`);
  }
  out.push("");

  /* ---------------- 14. diagnostico opcional ---------------- */
  out.push("## 13. DIAGNOSTICO OPCIONAL — o degrau 6 ja convergiu? (pre-registro sec. 7; FORA do criterio)");
  out.push("");
  out.push("NAO e a identidade. E uma grade FINITA de 3,6 nanossegundos (k = 12), seis ordens de grandeza");
  out.push("abaixo da granularidade de 1 ms da entrada. Chamo-a de PROXY do limite exato porque o erro");
  out.push("relativo residual dela fica proximo do erro de ponto flutuante do double. A identidade literal");
  out.push("exigiria editar `horasS`, que esta no bloco herdado, e Instrucoes sec. 3 proibe toca-lo.");
  out.push("");
  out.push("| conjunto | k = 6 | proxy k = 12 | coincidem por NOME |");
  out.push("|---|--:|--:|:-:|");
  out.push(`| POS_A | ${conj.get(6).a.length} | ${cD.a.length} | ${iguais(conj.get(6).a, cD.a) ? "SIM" : "**NAO**"} |`);
  out.push(`| POS_Q | ${conj.get(6).q.length} | ${cD.q.length} | ${iguais(conj.get(6).q, cD.q) ? "SIM" : "**NAO**"} |`);
  out.push(`| INTERSECAO | ${conj.get(6).i.length} | ${cD.i.length} | ${iguais(conj.get(6).i, cD.i) ? "SIM" : "**NAO**"} |`);
  out.push("");
  out.push(`proxy k=12: POS_A = ${lista(cD.a)}`);
  out.push(`proxy k=12: POS_Q = ${lista(cD.q)}`);
  out.push(`proxy k=12: INTER = ${lista(cD.i)}`);
  out.push("");
  const convergiu = iguais(conj.get(6).a, cD.a) && iguais(conj.get(6).q, cD.q) && iguais(conj.get(6).i, cD.i);
  out.push(`**${convergiu ? "o degrau 6 coincide com o proxy do limite: a curva ja tinha convergido quando o eixo pre-registrado acabou" : "o degrau 6 NAO coincide com o proxy do limite: a curva AINDA ESTAVA ANDANDO quando o eixo pre-registrado acabou — e isso e achado"}**`);
  out.push("");

  /* ---------------- 15. N0 estrutural ---------------- */
  out.push("## 14. N0 — controle de estrutura, por degrau");
  out.push("");
  out.push(`| medida | ${DEGRAUS.map((k) => `k=${k}`).join(" | ")} |`);
  out.push(`|---|${DEGRAUS.map(() => "--:").join("|")}|`);
  const linhaN0 = (rot, f) => out.push(`| ${rot} | ${DEGRAUS.map((k) => P.get(k).res.filter(f).length).join(" | ")} |`);
  linhaN0("admissivel por C1 contiguo", (r) => r.m.contiguo);
  linhaN0("admissivel por C1 sufixo", (r) => r.m.sufixo);
  linhaN0("mediana de n nao-decrescente em W", (r) => r.m.monoMedN);
  linhaN0("grades saturadas", (r) => r.m.saturada);
  linhaN0("grades degeneradas", (r) => r.m.degenerada);
  linhaN0("argmax_Q == argmax_A", (r) => r.m.argmaxQ === r.m.argmaxA);
  linhaN0("divergencia Q cheia x Q 2 casas no argmax", (r) => r.m.argmaxQ !== r.m.argmaxQround);
  linhaN0("corte ESTRITAMENTE a esquerda do argmax_Q", (r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) < GRADE_W.indexOf(r.m.argmaxQ));
  linhaN0("corte a esquerda OU IGUAL ao argmax_Q  [a linha que RC-T-116 achado 3 pune]", (r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmaxQ));
  out.push("");
  out.push("As DUAS contagens do corte vao separadas de proposito: RC-T-116 achado 3 mede que o");
  out.push("instrumento de T-116 contava `<=` sob o rotulo *estritamente a esquerda*. Nao herdo o defeito.");
  out.push("");
  out.push("A forma do admissivel sob C1 (contiguo e sufixo, 25 de 25) e ENTRADA fixa de RES-T-116 sec. 4,");
  out.push("recomputada aqui como conferencia e nao como achado (Instrucoes sec. 11).");
  out.push("");

  /* ---------------- 16. ground truth como diferenca, no degrau 6 ---------------- */
  out.push("## 15. Grade primaria como DIFERENCA no degrau 6 (68 invariantes / 14 livres)");
  out.push("");
  out.push("O ground truth publicado e de 1 casa e NAO vale como aprovacao fora do degrau 1. n, cobertura,");
  out.push("m, medN, C1 e estados nao dependem de `horas()` — 68 celulas que TEM de ser identicas; A e Q");
  out.push("sao 14 celulas livres.");
  out.push("");
  FATOR_S = 10 ** 6; FATOR_ORDEM = 10 ** 6;
  diffGroundTruth(cadeias, out, "k=6");
  FATOR_S = 10; FATOR_ORDEM = 10;

  /* ---------------- 17. as 25 grades, argmax por degrau ---------------- */
  out.push("## 16. As 25 grades — argmax e admissiveis por degrau");
  out.push("");
  out.push(`| grade | ${DEGRAUS.map((k) => `argmax_A k=${k}`).join(" | ")} | ${DEGRAUS.map((k) => `argmax_Q k=${k}`).join(" | ")} | admissiveis k=1 |`);
  out.push(`|---|${DEGRAUS.map(() => "--:").join("|")}|${DEGRAUS.map(() => "--:").join("|")}|---|`);
  for (const r of P1.res) {
    const as = DEGRAUS.map((k) => P.get(k).porNome.get(r.nome).argmaxA);
    const qs = DEGRAUS.map((k) => P.get(k).porNome.get(r.nome).argmaxQ);
    const marca = (v, i) => (i === 0 || v === as[0] ? `${v}` : `**${v}**`);
    const marcaQ = (v, i) => (i === 0 || v === qs[0] ? `${v}` : `**${v}**`);
    out.push(`| ${r.nome} | ${as.map(marca).join(" | ")} | ${qs.map(marcaQ).join(" | ")} | {${r.m.admissiveis.join(", ") || "VAZIO"}} |`);
  }
  out.push("");
  out.push("argmax em **negrito** = diferente do degrau 1.");
  out.push("");

  process.stdout.write(`${out.join("\n")}\n`);
}

main();
