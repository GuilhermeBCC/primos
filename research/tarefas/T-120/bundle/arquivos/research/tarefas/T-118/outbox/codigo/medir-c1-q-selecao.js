#!/usr/bin/env node
"use strict";
// T-118 — o argmax de Q cai alguma vez num W que C1 reprova, nas 25 grades de T-114, e
// quantas das 14 grades positivas de T-116 (medidas sob A) sobrevivem a troca da estatistica?
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// PROVENIENCIA. As linhas 1 a 214 deste arquivo sao COPIA VERBATIM, byte a byte, de
// medir-c1-selecao.js de T-116 (sha256 4999e06e..., congelado neste bundle), com a UNICA
// excecao deste cabecalho. Aquele arquivo declara, por sua vez, que `horas`, `mediana`,
// `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `mulberry32`, `embaralhar`, `G1`, `G2`,
// `G3`, `S`, `GRADES` e `DEFINIDOR` sao copia verbatim de medir-c2-selecao.js de T-114
// (sha256 1a4f5859...), e `vazaoAsOf` de replay.js de T-106 (sha256 dd7b0433...).
//
// O QUE MUDA em relacao a medir-c1-selecao.js, e so isto:
//   (1) a ordenacao SELECIONADA passa a ser por Q — cheia (GOVERNANTE, pre-registro 1.4) e a
//       duas casas (reportada ao lado). A ordenacao por A continua computada e impressa,
//       porque a comparacao entre os dois argmax e metade do objeto da tarefa;
//   (2) `n1` vira `n1Q`: permuta igual, mas reordena por Q em vez de por A;
//   (3) NOVO `posQNuloDeUmSeed`, para a distribuicao da intersecao sob o nulo (pre-reg. 1.9);
//   (4) NOVO em `medirGrade`: `minS`, `maxS` e `Qround`;
//   (5) NOVO no main: POS_A recomputado e conferido contra RES-T-116 sec. 3.1, POS_Q, a
//       intersecao, as duas diferencas, a predicao P2 e as bordas de 1.5.
// PISO_C1, SEEDS, GRADE_W, `vazaoAsOf`, as grades, o DEFINIDOR e o ground truth NAO mudam.
//
// A PRIMEIRA VERSAO DESTE PROGRAMA FALHOU O GROUND TRUTH (21 de 82) porque eu reescrevi
// `vazaoAsOf` e `carregarCadeiaCongelada` em vez de copia-los. Registrado em RES-T-118
// secao 2.1; a correcao foi voltar a copia verbatim.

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
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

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
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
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

/* ---------------------------------- main -------------------------------- */
function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-118 — saida bruta de medir-c1-q-selecao.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO contra o valor das Instrucoes)`);
  out.push(`PISO_C1 = ${PISO_C1} (fixo) | SEEDS = ${SEEDS} | estatistica GOVERNANTE = Q cheia`);
  out.push("");

  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH FALHOU — nenhum resultado abaixo vale (papel, secao 3).");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }

  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  let colisoes = 0; const colididos = [];
  for (const g of GRADES) for (const i of g.instantes) if (DEFINIDOR.has(i)) { colisoes += 1; colididos.push(`${g.nome}:${i}`); }
  out.push(`grades: ${GRADES.length} | instantes definidores testados: ${DEFINIDOR.size}`);
  out.push(`**colisoes: ${colisoes ? colididos.join(", ") : "NENHUMA"}**`);
  out.push("");

  const res = GRADES.map((g) => ({ nome: g.nome, m: medirGrade(cadeias, g.instantes) }));

  out.push("## 2. As 25 grades — uma tabela por grade");
  out.push("");
  for (const r of res) {
    const m = r.m;
    out.push(`### ${r.nome} — ${m.instantes.length} instantes: ${m.instantes[0]} .. ${m.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${m.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda | **Q cheia** | Q 2 casas | A cheia | min_t s | max_t s |");
    out.push("|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|--:|--:|");
    for (const w of GRADE_W) {
      const p = m.porW[w];
      const sTxt = p.s.map((x) => (x === null ? "-" : x)).join("/");
      const qTxt = p.Q === null ? "-" : (Number.isFinite(p.Q) ? p.Q.toFixed(4) : "inf");
      const qrTxt = p.Qround === null ? "-" : (Number.isFinite(p.Qround) ? p.Qround.toFixed(2) : "inf");
      const aTxt = p.A === null ? "-" : (Number.isFinite(p.A) ? p.A.toFixed(4) : "inf");
      out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${p.medianaN} | ${p.c1 ? "ok" : "**reprova**"}${p.vacuo ? " [vacuo]" : ""} | ${sTxt} | ${p.m} | ${p.guarda ? "ok" : "reprova"} | **${qTxt}** | ${qrTxt} | ${aTxt} | ${p.minS === null ? "-" : p.minS} | ${p.maxS === null ? "-" : p.maxS} |`);
    }
    const pq = m.porW[m.argmaxQ], sq = m.porW[m.segundoQ], pa = m.porW[m.argmaxA];
    out.push("");
    out.push(`ordem de Q cheia (desc, empate: W menor):  ${m.ordemQ.join(" > ")}`);
    out.push(`ordem de Q a duas casas:                   ${m.ordemQround.join(" > ")}`);
    out.push(`ordem de A cheia (a de T-116):             ${m.ordemA.join(" > ")}`);
    out.push(`argmax_Q(cheia) = ${m.argmaxQ} (indice ${GRADE_W.indexOf(m.argmaxQ) + 1}/7) | segundo_Q = ${m.segundoQ} | argmax_Q(2 casas) = ${m.argmaxQround} | segundo_Q(2 casas) = ${m.segundoQround}`);
    out.push(`DIVERGENCIA Q cheia x 2 casas — argmax: ${m.argmaxQ === m.argmaxQround ? "nao" : "**SIM**"} | segundo: ${m.segundoQ === m.segundoQround ? "nao" : "**SIM**"}`);
    out.push(`argmax_A = ${m.argmaxA} (indice ${GRADE_W.indexOf(m.argmaxA) + 1}/7) | segundo_A = ${m.segundoA} | argmax_Q == argmax_A: ${m.argmaxQ === m.argmaxA ? "SIM" : "**NAO**"}`);
    out.push(`admissiveis por C1: {${m.admissiveis.join(", ") || "VAZIO"}} | corte = ${m.corte === null ? "-" : m.corte} | contiguo: ${m.contiguo ? "SIM" : "**NAO**"} | sufixo: ${m.sufixo ? "SIM" : "NAO"} | prefixo: ${m.prefixo ? "SIM" : "NAO"} | degenerada: ${m.degenerada ? "**SIM**" : "nao"} | saturada: ${m.saturada ? "SIM" : "nao"}`);
    out.push(`**argmax_Q admissivel por C1 (a) PURO: ${pq ? (pq.c1 ? "SIM" : "**NAO**") : "-"}** | segundo_Q admissivel: ${sq ? (sq.c1 ? "SIM" : "**NAO**") : "-"}`);
    out.push(`argmax_Q admissivel por C1+guarda (b): ${pq ? ((pq.c1 && pq.guarda) ? "SIM" : "**NAO**") : "-"}`);
    out.push(`argmax_A admissivel por C1 (a): ${pa ? (pa.c1 ? "SIM" : "**NAO**") : "-"}  [o resultado de T-116]`);
    out.push(`N0 — mediana de n nao-decrescente em W: ${m.monoMedN ? "SIM" : "**NAO**"} | corte ESTRITAMENTE a esquerda do argmax_Q: ${m.corte === null ? "-" : (GRADE_W.indexOf(m.corte) < GRADE_W.indexOf(m.argmaxQ) ? "SIM" : "NAO")} | corte a esquerda OU IGUAL: ${m.corte === null ? "-" : (GRADE_W.indexOf(m.corte) <= GRADE_W.indexOf(m.argmaxQ) ? "SIM" : "NAO")}`);
    out.push(`bordas: Q infinito em {${m.infinitos.join(", ") || "nenhum"}} | Q nulo em {${m.nulos.join(", ") || "nenhum"}}`);
    out.push("");
  }

  out.push("## 3. N0 — controle de estrutura, dedutivo e sem seed");
  out.push("");
  const conta = (f) => res.filter(f).length;
  out.push("| medida | resultado |");
  out.push("|---|---|");
  out.push(`| admissivel por C1 contiguo | ${conta((r) => r.m.contiguo)} de ${res.length} |`);
  out.push(`| admissivel por C1 sufixo | ${conta((r) => r.m.sufixo)} de ${res.length} |`);
  out.push(`| admissivel por C1 prefixo | ${conta((r) => r.m.prefixo)} de ${res.length} |`);
  out.push(`| mediana de n nao-decrescente em W | ${conta((r) => r.m.monoMedN)} de ${res.length} |`);
  out.push(`| grades degeneradas (C1 nao admite nenhum W) | ${conta((r) => r.m.degenerada)} |`);
  out.push(`| grades saturadas (C1 admite os 7 W) | ${conta((r) => r.m.saturada)} |`);
  out.push(`| argmax_Q == argmax_A | ${conta((r) => r.m.argmaxQ === r.m.argmaxA)} de ${res.length} |`);
  out.push(`| divergencia Q cheia x 2 casas no argmax | ${conta((r) => r.m.argmaxQ !== r.m.argmaxQround)} de ${res.length} |`);
  out.push(`| corte ESTRITAMENTE a esquerda do argmax_Q | ${conta((r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) < GRADE_W.indexOf(r.m.argmaxQ))} de ${res.length} |`);
  out.push(`| corte a esquerda OU IGUAL ao argmax_Q (a linha que RC-T-116 achado 3 pune) | ${conta((r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmaxQ))} de ${res.length} |`);
  out.push("");
  const sat = res.filter((r) => r.m.saturada).map((r) => r.nome);
  out.push(`saturadas medidas:    ${sat.join(", ") || "nenhuma"}`);
  out.push(`saturadas publicadas: ${SATURADAS_PUBLICADO.join(", ")}   (RES-T-116 sec. 3)`);
  out.push(`**conferem: ${sat.join(",") === SATURADAS_PUBLICADO.join(",") ? "SIM" : "NAO — ANOMALIA"}**`);
  out.push("");

  out.push("## 4. POS_A recomputado do zero e conferido contra RES-T-116 secao 3.1");
  out.push("");
  const posA = res.filter((r) => r.m.porW[r.m.argmaxA] && !r.m.porW[r.m.argmaxA].c1).map((r) => r.nome);
  out.push(`POS_A medido aqui: ${posA.join(", ")}   (${posA.length})`);
  out.push(`POS_A publicado:   ${POS_A_PUBLICADO.join(", ")}   (${POS_A_PUBLICADO.length})`);
  const soMedido = posA.filter((x) => !POS_A_PUBLICADO.includes(x));
  const soPublicado = POS_A_PUBLICADO.filter((x) => !posA.includes(x));
  out.push(`**conferem: ${soMedido.length === 0 && soPublicado.length === 0 ? "SIM" : "NAO — ANOMALIA"}** | so no medido: ${soMedido.join(", ") || "-"} | so no publicado: ${soPublicado.join(", ") || "-"}`);
  out.push("");

  out.push("## 5. O RESULTADO — POS_Q, a intersecao e as duas diferencas");
  out.push("");
  const posQ = res.filter((r) => r.m.porW[r.m.argmaxQ] && !r.m.porW[r.m.argmaxQ].c1).map((r) => r.nome);
  const posQb = res.filter((r) => { const p = r.m.porW[r.m.argmaxQ]; return p && !(p.c1 && p.guarda); }).map((r) => r.nome);
  const inter = POS_A_PUBLICADO.filter((x) => posQ.includes(x));
  const naoSobrevivem = POS_A_PUBLICADO.filter((x) => !posQ.includes(x));
  const novas = posQ.filter((x) => !POS_A_PUBLICADO.includes(x));
  out.push("| quantidade | valor | quais |");
  out.push("|---|--:|---|");
  out.push(`| POS_A (entrada, RES-T-116 sec. 3.1) | ${POS_A_PUBLICADO.length} | ${POS_A_PUBLICADO.join(", ")} |`);
  out.push(`| **POS_Q, leitura (a) C1 puro — GOVERNANTE** | **${posQ.length}** | ${posQ.join(", ") || "VAZIO"} |`);
  out.push(`| POS_Q, leitura (b) C1 + guarda | ${posQb.length} | ${posQb.join(", ") || "VAZIO"} |`);
  out.push(`| **INTERSECAO POS_A com POS_Q** | **${inter.length}** | ${inter.join(", ") || "VAZIA"} |`);
  out.push(`| POS_A menos POS_Q — as que NAO sobrevivem | ${naoSobrevivem.length} | ${naoSobrevivem.join(", ") || "nenhuma"} |`);
  out.push(`| POS_Q menos POS_A — as que Q acha e A nao achava | ${novas.length} | ${novas.join(", ") || "nenhuma"} |`);
  out.push("");
  out.push(`**CRITERIO DE MORTE (leitura (i), governante — Instrucoes sec. 6): intersecao >= 12 ? ${inter.length >= 12 ? "SIM — DISPARA" : "NAO — nao dispara"}**   (medido: ${inter.length})`);
  out.push(`**CRITERIO DE SUCESSO (pre-registro 1.7): intersecao <= 11 ? ${inter.length <= 11 ? "SIM" : "NAO"}**`);
  out.push(`leituras (a) e (b) coincidem grade a grade: ${posQ.join(",") === posQb.join(",") ? "SIM" : "**NAO**"}`);
  out.push("");
  const comPisoSobrev = COM_PISO_RESOLUCAO.filter((x) => posQ.includes(x));
  const semPiso = POS_A_PUBLICADO.filter((x) => !COM_PISO_RESOLUCAO.includes(x));
  const semPisoSobrev = semPiso.filter((x) => posQ.includes(x));
  out.push("### 5.1 Predicao P2 — a separacao por min_t s do argmax de A");
  out.push("");
  out.push(`das 11 COM min_t s = 0,1 (RES-T-116 sec. 7.1): sobrevivem ${comPisoSobrev.length} de ${COM_PISO_RESOLUCAO.length} — ${comPisoSobrev.join(", ") || "nenhuma"}`);
  out.push(`das 3 SEM o piso (${semPiso.join(", ")}):  sobrevivem ${semPisoSobrev.length} de ${semPiso.length} — ${semPisoSobrev.join(", ") || "nenhuma"}`);
  out.push(`P2 predizia: as 11 caem em maioria (<= 5 sobrevivem) E as 3 sobrevivem em maioria (>= 2). Confirmada: ${comPisoSobrev.length <= 5 && semPisoSobrev.length >= 2 ? "SIM" : "**NAO**"}`);
  out.push("");

  out.push("## 6. N1 — modelo nulo por permutacao de rotulo, com poder medido");
  out.push("");
  out.push("| grade | argmax_Q inadmissivel (real) | theta | delta = real - theta | informativa (theta em [0,05; 0,95]) |");
  out.push("|---|:-:|--:|--:|:-:|");
  const thetas = [];
  for (const r of res) {
    const real = posQ.includes(r.nome) ? 1 : 0;
    const th = n1Q(r.m, SEEDS);
    thetas.push({ nome: r.nome, th, real });
    out.push(`| ${r.nome} | ${real} | ${th.toFixed(3)} | ${(real - th).toFixed(4)} | ${th >= 0.05 && th <= 0.95 ? "sim" : "**nao**"} |`);
  }
  const media = thetas.reduce((s, x) => s + x.th, 0) / thetas.length;
  const sigma = Math.sqrt(thetas.reduce((s, x) => s + (x.th - media) ** 2, 0) / thetas.length);
  const deltas = thetas.map((x) => x.real - x.th);
  const mediaD = deltas.reduce((s, x) => s + x, 0) / deltas.length;
  out.push("");
  out.push(`theta sobre as 25 grades: media ${media.toFixed(4)} +/- ${sigma.toFixed(4)} | min ${Math.min(...thetas.map((x) => x.th)).toFixed(3)} | max ${Math.max(...thetas.map((x) => x.th)).toFixed(3)}`);
  out.push(`delta medio = ${mediaD.toFixed(4)}`);
  out.push(`grades NAO informativas (theta fora de [0,05; 0,95]): ${thetas.filter((x) => x.th < 0.05 || x.th > 0.95).map((x) => x.nome).join(", ") || "nenhuma"}`);
  out.push("");

  out.push("### 6.1 A distribuicao da INTERSECAO sob o nulo (pre-registro 1.9)");
  out.push("");
  const dist = [];
  for (let seed = 1; seed <= SEEDS; seed += 1) {
    const posQn = res.filter((r) => posQNuloDeUmSeed(r.m, seed)).map((r) => r.nome);
    dist.push(POS_A_PUBLICADO.filter((x) => posQn.includes(x)).length);
  }
  const mD = dist.reduce((s, x) => s + x, 0) / dist.length;
  const sD = Math.sqrt(dist.reduce((s, x) => s + (x - mD) ** 2, 0) / dist.length);
  const fracSucesso = dist.filter((x) => x <= 11).length / dist.length;
  const fracMorte = dist.filter((x) => x >= 12).length / dist.length;
  out.push(`intersecao sob o nulo, ${SEEDS} seeds: media ${mD.toFixed(3)} +/- ${sD.toFixed(3)} | min ${Math.min(...dist)} | max ${Math.max(...dist)}`);
  out.push(`**fracao de seeds em que o meu criterio de sucesso (<= 11) e satisfeito POR ACASO: ${fracSucesso.toFixed(4)}**`);
  out.push(`fracao de seeds em que o criterio de morte (>= 12) dispararia sob o nulo: ${fracMorte.toFixed(4)}`);
  out.push("RESSALVA OBRIGATORIA: as 25 grades NAO sao independentes (G2 contido em G3; S_k deslizantes com 4 de 5 instantes comuns). O numero e indicativo, nao um teste (RC-T-107 achado 1, RC-T-114 achado 2).");
  out.push("");

  out.push("## 7. Bordas do pre-registro 1.5 — ocorreram ou ficaram sem uso");
  out.push("");
  const comInf = res.filter((r) => r.m.infinitos.length);
  const comNul = res.filter((r) => r.m.nulos.length);
  const degen = res.filter((r) => r.m.degenerada);
  out.push(`- borda 1, Q infinito (p25 = 0): ${comInf.length ? `OCORREU em ${comInf.length} grades — ${comInf.map((r) => `${r.nome}:{${r.m.infinitos.join(",")}}`).join(" | ")}` : "**nao ocorreu — ficou sem uso**"}`);
  out.push(`- borda 2, Q nulo (m = 0): ${comNul.length ? `OCORREU em ${comNul.length} grades — ${comNul.map((r) => `${r.nome}:{${r.m.nulos.join(",")}}`).join(" | ")}` : "**nao ocorreu — ficou sem uso**"}`);
  out.push(`- borda 3, grade degenerada: ${degen.length ? `OCORREU — ${degen.map((r) => r.nome).join(", ")}` : "**nao ocorreu — ficou sem uso**"}`);
  out.push(`- borda 4, grade saturada: ${sat.length} — ${sat.join(", ")}`);
  out.push(`- borda 5, guarda m<3: leituras (a) e (b) ${posQ.join(",") === posQb.join(",") ? "coincidem grade a grade" : "**DIVERGEM**"}`);
  out.push("");
  const proibidas = ["S19", "S20"].filter((x) => posQ.includes(x));
  out.push(`conferencia dedutiva (Instrucoes sec. 11): S19 e S20 sao saturadas sob C1, logo NAO podem estar em POS_Q. Estao? ${proibidas.length ? `SIM — ${proibidas.join(", ")} — BUG` : "nao"}`);
  out.push("");
  let vacuosAdmitidos = 0; const vacuosLista = [];
  for (const r of res) for (const w of GRADE_W) if (r.m.porW[w].c1 && r.m.porW[w].vacuo) { vacuosAdmitidos += 1; vacuosLista.push(`${r.nome}:W=${w}`); }
  out.push(`pares (grade, W) em que C1 ADMITE um W com n = 0 em algum instante (OP-450, ja medido em RES-T-116 sec. 7.2): **${vacuosAdmitidos}** em ${new Set(vacuosLista.map((x) => x.split(":")[0])).size} grades`);
  out.push(`      lista: ${vacuosLista.join(" | ")}`);
  out.push("");

  process.stdout.write(`${out.join("\n")}\n`);
}

main();
