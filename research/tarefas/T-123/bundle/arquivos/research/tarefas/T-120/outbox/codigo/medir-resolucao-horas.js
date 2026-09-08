#!/usr/bin/env node
"use strict";
// T-120 — o replay das 25 grades com a resolucao de horas() em 3 casas em vez de 1: quanto de
// POS_A, POS_Q e da intersecao entre eles sobrevive quando o piso de 0,1 h sai?
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// PROVENIENCIA — LEIA ANTES DE JULGAR QUALQUER NUMERO DAQUI.
// Este arquivo e COPIA VERBATIM, byte a byte, de medir-c1-q-selecao.js de T-118
// (sha256 4218c32dba2b18e199553404f55d1313e7a3620fab283ecf5b4be77adc885397, congelado neste
// bundle), da linha 1 ate o fim de verificarGroundTruth, com EXATAMENTE TRES excecoes:
//   (1) este cabecalho;
//   (2) EDICAO 1 — horas() passa a ler dois fatores de modulo, FATOR_ORDEM e FATOR_S, em vez
//       da constante 10 literal, e nasce horasS(). Marcada no codigo como [T-120 EDICAO 1 de 2];
//   (3) EDICAO 2 — media_recente_horas passa a chamar horasS em vez de horas. Marcada como
//       [T-120 EDICAO 2 de 2].
// Nenhuma outra linha do bloco herdado foi tocada. Nenhuma funcao foi reescrita: RES-T-118
// secao 2.1 registra que a primeira versao daquele programa falhou o ground truth (21 de 82)
// porque o executor reescreveu vazaoAsOf em vez de copia-lo, e a licao foi copiar.
// Aquele arquivo, por sua vez, declara que suas linhas 1 a 214 sao copia verbatim de
// medir-c1-selecao.js de T-116 (sha256 4999e06e...), que declara copia de medir-c2-selecao.js
// de T-114 (sha256 1a4f5859...), e vazaoAsOf de replay.js de T-106 (sha256 dd7b0433...).
//
// O main() e NOVO e esta abaixo do marcador de fim do bloco herdado.
//
// REENTREGA 2026-09-01 (OP-482): no FIM do arquivo, tambem abaixo daquele marcador, foram
// acrescentados `module.exports`, `setResolucao`/`getResolucao` e a guarda
// `if (require.main === module)`. Nenhuma linha do bloco herdado foi tocada e as tres excecoes
// acima continuam sendo tres; o comportamento como executavel e identico (a saida reproduz
// `outbox/tabelas/medicao.txt` byte a byte depois da mudanca).
//
// PISO_C1, SEEDS, GRADE_W, as grades, o DEFINIDOR e o ground truth NAO mudam.
//
// AS TRES PASSAGENS (pre-registro secao 9, sha256 abaixo):
//   P1 = (fatorS 10,   fatorOrdem 10)   — ground truth de 82 celulas obrigatorio AQUI e so aqui
//   P2 = (fatorS 1000, fatorOrdem 1000) — GOVERNANTE, a troca que o objetivo pede
//   P3 = (fatorS 1000, fatorOrdem 10)   — isola M1 (piso sobre s) de M2 (troca de gargalo)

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
const PRE_REGISTRO_SHA = "8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd";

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

function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-120 — saida bruta de medir-resolucao-horas.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  out.push(`PISO_C1 = ${PISO_C1} (fixo) | SEEDS = ${SEEDS} | pre-registro sha256 ${PRE_REGISTRO_SHA}`);
  out.push("passagens: P1 (fatorS 10, fatorOrdem 10) | P2 (1000, 1000) GOVERNANTE | P3 (1000, 10)");
  out.push("");

  /* ---------------- 0. P1 e o ground truth de 82 celulas ---------------- */
  out.push("## 0. P1 — GROUND TRUTH, 82 celulas (papel sec. 3; o `objetivo` obriga que venha PRIMEIRO)");
  out.push("");
  FATOR_S = 10; FATOR_ORDEM = 10;
  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH DE P1 FALHOU — nenhum resultado abaixo vale (papel, secao 3), e a causa e a");
    out.push("parametrizacao desta copia de trabalho, nao a resolucao.");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }

  out.push("## 1. Conferencia das grades contra o conjunto DEFINIDOR");
  out.push("");
  let colisoes = 0; const colididos = [];
  for (const g of GRADES) for (const i of g.instantes) if (DEFINIDOR.has(i)) { colisoes += 1; colididos.push(`${g.nome}:${i}`); }
  out.push(`grades: ${GRADES.length} | instantes definidores testados: ${DEFINIDOR.size}`);
  out.push(`**colisoes: ${colisoes ? colididos.join(", ") : "NENHUMA"}**`);
  out.push("");

  /* ---------------- as tres passagens ---------------- */
  const P1 = passagem(cadeias, 10, 10);
  const P2 = passagem(cadeias, 1000, 1000);
  const P3 = passagem(cadeias, 1000, 10);

  const posA1 = nomesPOS(P1, "argmaxA"), posQ1 = nomesPOS(P1, "argmaxQ");
  const inter1 = inter(posA1, posQ1);

  /* ---------------- 2. P1 contra RES-T-118 sec. 3 ---------------- */
  out.push("## 2. P1 conferida contra RES-T-118 secao 3 — por NOME de grade");
  out.push("");
  const PUB_POS_Q = ["G3", "S1", "S5", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const PUB_INTER = ["G3", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const confere = (medido, publicado) => {
    const a = menos(medido, publicado), b = menos(publicado, medido);
    return { ok: a.length === 0 && b.length === 0, soMedido: a, soPublicado: b };
  };
  const cA = confere(posA1, POS_A_PUBLICADO), cQ = confere(posQ1, PUB_POS_Q), cI = confere(inter1, PUB_INTER);
  out.push("| conjunto | P1 medido | RES-T-118 sec. 3 | confere | so no medido | so no publicado |");
  out.push("|---|--:|--:|:-:|---|---|");
  out.push(`| POS_A | ${posA1.length} | ${POS_A_PUBLICADO.length} | ${cA.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(cA.soMedido)} | ${lista(cA.soPublicado)} |`);
  out.push(`| POS_Q | ${posQ1.length} | ${PUB_POS_Q.length} | ${cQ.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(cQ.soMedido)} | ${lista(cQ.soPublicado)} |`);
  out.push(`| INTERSECAO | ${inter1.length} | ${PUB_INTER.length} | ${cI.ok ? "SIM" : "**NAO — ANOMALIA**"} | ${lista(cI.soMedido)} | ${lista(cI.soPublicado)} |`);
  out.push("");
  out.push(`P1 medido:  POS_A = ${lista(posA1)}`);
  out.push(`P1 medido:  POS_Q = ${lista(posQ1)}`);
  out.push(`P1 medido:  INTER = ${lista(inter1)}`);
  out.push("");
  const p1Confere = cA.ok && cQ.ok && cI.ok;
  out.push(`**P1 reproduz T-118 integralmente: ${p1Confere ? "SIM" : "NAO — e entao nenhum numero de P2 vale"}**`);
  out.push("");

  /* ---------------- 3. M2 — a troca de gargalo ---------------- */
  out.push("## 3. M2 — o gargalo troca entre resolucoes? (Instrucoes sec. 3.1)");
  out.push("");
  out.push("`gargalo = espera[0]`, e `espera` e ordenada por `horas(total_ms)` — uma chave ARREDONDADA.");
  out.push("Arredondar e monotono, logo a resolucao fina so pode DESEMPATAR, nunca inverter. Mas o");
  out.push("`sort` e estavel: um empate a 1 casa e resolvido pela ordem de insercao do Map, e a 3 casas");
  out.push("pela magnitude. Se isso acontecer, `n`, `cobertura` e `C1` mudam junto e a leitura de P2");
  out.push("mistura M1 (o piso sobre s) com M2 (a troca de gargalo).");
  out.push("");
  let instTotal = 0, instDif = 0; const difLista = [];
  for (const r of P1.res) {
    const g1 = r.m.gargalos, g2 = P2.porNome.get(r.nome).gargalos;
    for (let i = 0; i < g1.length; i += 1) {
      instTotal += 1;
      if (g1[i] !== g2[i]) { instDif += 1; difLista.push(`${r.nome}[${i}] ${g1[i]} -> ${g2[i]}`); }
    }
  }
  out.push(`instantes comparados (25 grades): ${instTotal} | **instantes com gargalo DIFERENTE entre P1 e P2: ${instDif}**`);
  out.push(`${instDif ? `lista: ${difLista.join(" | ")}` : "M2 **NAO OCORREU**: o gargalo e o mesmo em todos os instantes das 25 grades, nas duas resolucoes."}`);
  out.push("");

  /* ---------------- 4. P2 — ground truth como diferenca ---------------- */
  out.push("## 4. P2 — a mesma grade primaria, como DIFERENCA (68 invariantes / 14 livres)");
  out.push("");
  out.push("O ground truth publicado e de 1 casa e NAO vale como aprovacao aqui (o `objetivo` diz isso).");
  out.push("A leitura pre-registrada (Instrucoes sec. 3.2): n, cobertura, m, medN, C1 e estados nao");
  out.push("dependem de `horas()` — 68 celulas que TEM de ser identicas; A e Q sao 14 celulas livres.");
  out.push("");
  FATOR_S = 1000; FATOR_ORDEM = 1000;
  const dgt = diffGroundTruth(cadeias, out, "P2");
  FATOR_S = 10; FATOR_ORDEM = 10;

  /* ---------------- 5. N0-fino — quanto o dado mudou ---------------- */
  out.push("## 5. N0-fino — quanto os `s` mudaram entre P1 e P2 (o controle proprio desta tarefa)");
  out.push("");
  out.push("Sem isto, um resultado nulo e ambiguo entre *a resolucao nao importa* e *a resolucao mal");
  out.push("mudou os dados*.");
  out.push("");
  let cel = 0, celNulasAmbas = 0, celIguais = 0, celDif = 0;
  let eram01 = 0, eram0 = 0; const virou01 = []; const desvios = [];
  for (const r of P1.res) {
    const m2 = P2.porNome.get(r.nome);
    for (const w of GRADE_W) {
      const s1 = r.m.porW[w].s, s2 = m2.porW[w].s;
      for (let i = 0; i < s1.length; i += 1) {
        cel += 1;
        if (s1[i] === null && s2[i] === null) { celNulasAmbas += 1; continue; }
        if (s1[i] === s2[i]) celIguais += 1; else celDif += 1;
        if (s1[i] === 0.1) { eram01 += 1; virou01.push(s2[i]); }
        if (s1[i] === 0) eram0 += 1;
        if (s1[i] !== null && s2[i] !== null && s2[i] !== 0) desvios.push(Math.abs(s1[i] - s2[i]) / s2[i]);
      }
    }
  }
  desvios.sort((a, b) => a - b);
  virou01.sort((a, b) => a - b);
  const q = (v, p) => (v.length ? v[Math.min(v.length - 1, Math.floor(p * (v.length - 1)))] : null);
  out.push(`celulas (25 grades x 7 W x instantes): **${cel}** | nulas nas duas: ${celNulasAmbas} | com valor: ${cel - celNulasAmbas}`);
  out.push(`**identicas nas duas resolucoes: ${celIguais}** | **diferentes: ${celDif}**`);
  out.push(`desvio relativo |s1 - s2| / s2 das que tem valor: min ${q(desvios, 0)?.toFixed(6)} | mediana ${q(desvios, 0.5)?.toFixed(6)} | p95 ${q(desvios, 0.95)?.toFixed(6)} | max ${q(desvios, 1)?.toFixed(6)}`);
  out.push(`celulas que valiam exatamente **0,1** a 1 casa: **${eram01}** — a 3 casas viraram: min ${virou01[0]}, mediana ${q(virou01, 0.5)}, max ${virou01.at(-1)}`);
  out.push(`celulas que valiam exatamente **0** a 1 casa: **${eram0}**`);
  out.push("");

  /* ---------------- 6. O RESULTADO ---------------- */
  const posA2 = nomesPOS(P2, "argmaxA"), posQ2 = nomesPOS(P2, "argmaxQ");
  const posQ2b = nomesPOSguarda(P2, "argmaxQ");
  const inter2 = inter(posA2, posQ2);
  const sobrevA = inter(posA1, posA2);
  const sobrevQ = inter(posA1, posQ2);

  out.push("## 6. O RESULTADO — P2, resolucao de 3 casas");
  out.push("");
  out.push("| quantidade | P2 (3 casas) | referencia P1 / RES-T-118 | quais em P2 |");
  out.push("|---|--:|--:|---|");
  out.push(`| **POS_A_fino** | **${posA2.length}** | 14 | ${lista(posA2)} |`);
  out.push(`| **POS_Q_fino** (leitura (a), C1 puro — GOVERNA) | **${posQ2.length}** | 14 | ${lista(posQ2)} |`);
  out.push(`| POS_Q_fino, leitura (b), C1 + guarda | ${posQ2b.length} | 14 | ${lista(posQ2b)} |`);
  out.push(`| **INTERSECAO (leitura (i), GOVERNANTE)** | **${inter2.length}** | 12 | ${lista(inter2)} |`);
  out.push(`| POS_A_1casa inter POS_A_fino — das 14, sobrevivem sob **A** | ${sobrevA.length} | 14 | ${lista(sobrevA)} |`);
  out.push(`| POS_A_1casa inter POS_Q_fino — das 14, sobrevivem sob **Q** | ${sobrevQ.length} | 12 | ${lista(sobrevQ)} |`);
  out.push(`| POS_A_fino menos POS_A_1casa (as que a resolucao fina ACHA sob A) | ${menos(posA2, posA1).length} | — | ${lista(menos(posA2, posA1))} |`);
  out.push(`| POS_A_1casa menos POS_A_fino (as que ela PERDE sob A) | ${menos(posA1, posA2).length} | — | ${lista(menos(posA1, posA2))} |`);
  out.push(`| POS_Q_fino menos POS_Q_1casa (ACHA sob Q) | ${menos(posQ2, posQ1).length} | — | ${lista(menos(posQ2, posQ1))} |`);
  out.push(`| POS_Q_1casa menos POS_Q_fino (PERDE sob Q) | ${menos(posQ1, posQ2).length} | — | ${lista(menos(posQ1, posQ2))} |`);
  out.push("");
  const faixaA = posA2.length >= 13 && posA2.length <= 15;
  const faixaQ = posQ2.length >= 13 && posQ2.length <= 15;
  const faixaI = inter2.length >= 11 && inter2.length <= 13;
  const dispara = faixaA && faixaQ && faixaI;
  out.push("### 6.1 O criterio de morte, literal e por conjuncao (Instrucoes sec. 6, ambiguidade B)");
  out.push("");
  out.push("| condicao | faixa | medido | dentro? |");
  out.push("|---|---|--:|:-:|");
  out.push(`| POS_A_fino | [13, 15] | ${posA2.length} | ${faixaA ? "SIM" : "**NAO**"} |`);
  out.push(`| POS_Q_fino | [13, 15] | ${posQ2.length} | ${faixaQ ? "SIM" : "**NAO**"} |`);
  out.push(`| INTERSECAO | [11, 13] | ${inter2.length} | ${faixaI ? "SIM" : "**NAO**"} |`);
  out.push("");
  out.push(`**CRITERIO DE MORTE (conjuncao dos tres): ${dispara ? "DISPARA — a tarefa FALHA" : "NAO DISPARA"}**`);
  out.push(`**CRITERIO DE SUCESSO (pre-registro sec. 3: ao menos um fora da faixa): ${dispara ? "NAO satisfeito" : "satisfeito"}**`);
  out.push(`quantos dos tres sairam da faixa: ${[faixaA, faixaQ, faixaI].filter((x) => !x).length} de 3`);
  out.push("");
  out.push("### 6.2 EPISODIOS, nao janelas (RC-T-107 achado 1 obriga)");
  out.push("");
  for (const [rot, nomes] of [["POS_A_fino", posA2], ["POS_Q_fino", posQ2], ["INTERSECAO_fino", inter2], ["INTERSECAO_1casa (referencia)", inter1]]) {
    const e = episodios(nomes);
    out.push(`- ${rot}: **${e.janelas} janelas distintas**, **${e.total} episodios** (${e.blocos} blocos S contiguos + ${e.extras} grade(s) fora da familia S)`);
  }
  out.push("");

  /* ---------------- 7. classificacao das trocas de argmax ---------------- */
  out.push("## 7. Por que cada argmax trocou — PISO, DESEMPATE ou DERIVA (pre-registro sec. 7)");
  out.push("");
  out.push("Regra escrita ANTES de medir. PISO: a serie do argmax de P1 tinha valor `0,1` (para A) ou");
  out.push("`p25 == 0,1` (para Q). DESEMPATE: havia empate exato no topo da estatistica em P1 e ele some");
  out.push("em P2. DERIVA: nem uma nem outra.");
  out.push("");
  const classificar = (campo) => {
    const linhas = [];
    for (const r of P1.res) {
      const m1 = r.m, m2 = P2.porNome.get(r.nome);
      const a1 = m1[campo], a2 = m2[campo];
      if (a1 === a2) continue;
      const c1 = m1.porW[a1];
      const ordem1 = campo === "argmaxA" ? m1.ordemA : m1.ordemQ;
      const ordem2 = campo === "argmaxA" ? m2.ordemA : m2.ordemQ;
      const chave = campo === "argmaxA" ? "A" : "Q";
      const empate1 = ordem1.length > 1 && m1.porW[ordem1[0]][chave] === m1.porW[ordem1[1]][chave];
      const empate2 = ordem2.length > 1 && m2.porW[ordem2[0]][chave] === m2.porW[ordem2[1]][chave];
      const temPiso = campo === "argmaxA"
        ? c1.s.some((x) => x === 0.1)
        : c1.p25 === 0.1;
      const classe = temPiso ? "PISO" : (empate1 && !empate2 ? "DESEMPATE" : "DERIVA");
      linhas.push({ nome: r.nome, a1, a2, classe, empate1, temPiso });
    }
    return linhas;
  };
  for (const [rot, campo] of [["A", "argmaxA"], ["Q", "argmaxQ"]]) {
    const L = classificar(campo);
    out.push(`### 7.${campo === "argmaxA" ? "1" : "2"} argmax de ${rot} — ${L.length} trocas em 25 grades`);
    out.push("");
    if (!L.length) { out.push("nenhuma troca."); out.push(""); continue; }
    out.push("| grade | argmax P1 | argmax P2 | classe | havia empate em P1 | serie do argmax P1 tinha piso |");
    out.push("|---|--:|--:|:-:|:-:|:-:|");
    for (const x of L) out.push(`| ${x.nome} | ${x.a1} | ${x.a2} | **${x.classe}** | ${x.empate1 ? "SIM" : "nao"} | ${x.temPiso ? "SIM" : "nao"} |`);
    out.push("");
    for (const c of ["PISO", "DESEMPATE", "DERIVA"]) out.push(`- ${c}: ${L.filter((x) => x.classe === c).length}`);
    out.push("");
  }

  /* ---------------- 8. P3 ---------------- */
  const posA3 = nomesPOS(P3, "argmaxA"), posQ3 = nomesPOS(P3, "argmaxQ");
  const inter3 = inter(posA3, posQ3);
  out.push("## 8. P3 — `s` fino com o gargalo escolhido como em T-118 (isola M1 de M2)");
  out.push("");
  out.push("| quantidade | P2 | P3 | coincidem |");
  out.push("|---|--:|--:|:-:|");
  out.push(`| POS_A | ${posA2.length} | ${posA3.length} | ${posA2.join(",") === posA3.join(",") ? "SIM" : "**NAO**"} |`);
  out.push(`| POS_Q | ${posQ2.length} | ${posQ3.length} | ${posQ2.join(",") === posQ3.join(",") ? "SIM" : "**NAO**"} |`);
  out.push(`| INTERSECAO | ${inter2.length} | ${inter3.length} | ${inter2.join(",") === inter3.join(",") ? "SIM" : "**NAO**"} |`);
  out.push("");
  out.push(`P3: POS_A = ${lista(posA3)}`);
  out.push(`P3: POS_Q = ${lista(posQ3)}`);
  out.push(`P3: INTER = ${lista(inter3)}`);
  out.push("");
  out.push(`**leitura: ${inter2.join(",") === inter3.join(",") && posA2.join(",") === posA3.join(",") && posQ2.join(",") === posQ3.join(",") ? "P2 e P3 coincidem, logo M2 nao contribui e o numero de P2 e limpo de M1." : "P2 e P3 DIVERGEM, logo o numero de P2 mistura M1 e M2 — isto vem antes do veredito."}**`);
  out.push("");

  /* ---------------- 9. bordas ---------------- */
  out.push("## 9. Bordas do pre-registro — ocorreram ou ficaram sem uso");
  out.push("");
  out.push("| borda | P1 (1 casa) | P2 (3 casas) |");
  out.push("|---|---|---|");
  const bordas = (P) => {
    const infs = [], nuls = [];
    for (const r of P.res) {
      for (const w of r.m.infinitos) infs.push(`${r.nome}:${w}`);
      for (const w of r.m.nulos) nuls.push(`${r.nome}:${w}`);
    }
    return { infs, nuls, degen: P.res.filter((r) => r.m.degenerada).map((r) => r.nome), sat: P.res.filter((r) => r.m.saturada).map((r) => r.nome) };
  };
  const b1 = bordas(P1), b2 = bordas(P2);
  out.push(`| Q infinito (p25 = 0) — pares (grade, W) | **${b1.infs.length}** ${b1.infs.length ? `(${b1.infs.join(" ")})` : "— sem uso"} | **${b2.infs.length}** ${b2.infs.length ? `(${b2.infs.join(" ")})` : "— sem uso"} |`);
  out.push(`| Q nulo (m = 0) — pares (grade, W) | **${b1.nuls.length}** em ${new Set(b1.nuls.map((x) => x.split(":")[0])).size} grades | **${b2.nuls.length}** em ${new Set(b2.nuls.map((x) => x.split(":")[0])).size} grades |`);
  out.push(`| grades degeneradas (C1 reprova os 7) | ${b1.degen.length} | ${b2.degen.length} |`);
  out.push(`| grades saturadas (C1 admite os 7) | ${b1.sat.length} — ${lista(b1.sat)} | ${b2.sat.length} — ${lista(b2.sat)} |`);
  out.push("");
  out.push(`saturadas publicadas (RES-T-116 sec. 3): ${SATURADAS_PUBLICADO.join(", ")}`);
  out.push(`**P1 confere: ${b1.sat.join(",") === SATURADAS_PUBLICADO.join(",") ? "SIM" : "NAO — ANOMALIA"}** | **P2 confere: ${b2.sat.join(",") === SATURADAS_PUBLICADO.join(",") ? "SIM" : "NAO — ANOMALIA"}**`);
  out.push("");
  out.push("### 9.1 A proposta 3 de T-118 contra a aritmetica de Math.round");
  out.push("");
  out.push("A proposta 3 afirma que *uma resolucao mais fina torna `p25 = 0` MAIS provavel, nao menos*.");
  out.push("A montagem (Instrucoes sec. 3.3) registrou a leitura oposta e mandou medir. Medido:");
  out.push(`- `.concat(`Q infinito em P1 (1 casa): ${b1.infs.length} pares | em P2 (3 casas): ${b2.infs.length} pares`));
  out.push(`- celulas com s = 0 exato em P1: ${eram0} | (a 1 casa, s = 0 exige media < 0,05 h = 3 min; a 3 casas, < 0,0005 h = 1,8 s)`);
  out.push(`**veredito da medicao: ${b2.infs.length > b1.infs.length ? "a proposta 3 esta CERTA — p25 = 0 ficou mais frequente" : (b2.infs.length < b1.infs.length ? "a proposta 3 esta ERRADA — p25 = 0 ficou menos frequente" : "empate em zero: a borda nao ocorreu em NENHUMA das duas resolucoes, entao a medicao NAO decide entre as duas leituras — ela so mostra que a borda continua sem uso")}**`);
  out.push("");
  const proibidas2 = ["S19", "S20"].filter((x) => posQ2.includes(x));
  out.push(`conferencia dedutiva (Instrucoes sec. 11): S19 e S20 sao saturadas sob C1 e NAO podem estar em POS_Q. Em P2 estao? ${proibidas2.length ? `SIM — ${proibidas2.join(", ")} — BUG` : "nao"}`);
  out.push("");

  /* ---------------- 10. N0 por passagem ---------------- */
  out.push("## 10. N0 — controle de estrutura, por passagem");
  out.push("");
  out.push("| medida | P1 | P2 | P3 |");
  out.push("|---|--:|--:|--:|");
  const conta = (P, f) => P.res.filter(f).length;
  const linhaN0 = (rot, f) => out.push(`| ${rot} | ${conta(P1, f)} | ${conta(P2, f)} | ${conta(P3, f)} |`);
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

  /* ---------------- 11. N1 ---------------- */
  out.push("## 11. N1 — modelo nulo por permutacao de rotulo, com PODER medido");
  out.push("");
  out.push("Permuta os sete `s(W,t)` ENTRE os W dentro de cada instante; `n` e portanto `C1` ficam REAIS.");
  out.push(`theta = fracao de seeds (${SEEDS}) em que o argmax de Q cai num W que C1 reprova.`);
  out.push("Limiar de poder declarado no pre-registro: theta medio em [0,05; 0,95].");
  out.push("");
  const rodarN1 = (P, posQP) => {
    FATOR_S = P.fatorS; FATOR_ORDEM = P.fatorOrdem;
    const ths = P.res.map((r) => ({ nome: r.nome, th: n1Q(r.m, SEEDS), real: posQP.includes(r.nome) ? 1 : 0 }));
    const media = ths.reduce((s, x) => s + x.th, 0) / ths.length;
    const sigma = Math.sqrt(ths.reduce((s, x) => s + (x.th - media) ** 2, 0) / ths.length);
    const mediaD = ths.reduce((s, x) => s + (x.real - x.th), 0) / ths.length;
    return { ths, media, sigma, mediaD, min: Math.min(...ths.map((x) => x.th)), max: Math.max(...ths.map((x) => x.th)), naoInf: ths.filter((x) => x.th < 0.05 || x.th > 0.95).map((x) => x.nome) };
  };
  const n1p1 = rodarN1(P1, posQ1), n1p2 = rodarN1(P2, posQ2);
  FATOR_S = 10; FATOR_ORDEM = 10;
  out.push("| passagem | theta medio | sigma | min | max | delta medio (real - theta) | grades nao informativas |");
  out.push("|---|--:|--:|--:|--:|--:|---|");
  for (const [rot, x] of [["P1 (1 casa)", n1p1], ["P2 (3 casas)", n1p2]]) {
    out.push(`| ${rot} | ${x.media.toFixed(4)} | ${x.sigma.toFixed(4)} | ${x.min.toFixed(3)} | ${x.max.toFixed(3)} | ${x.mediaD.toFixed(4)} | ${x.naoInf.length} — ${lista(x.naoInf)} |`);
  }
  out.push("");
  out.push(`**o proprio nulo e sensivel a resolucao? theta medio move ${(n1p2.media - n1p1.media).toFixed(4)} — ${Math.abs(n1p2.media - n1p1.media) < 0.01 ? "praticamente nao" : "SIM, e isso e resultado sobre o INSTRUMENTO e nao sobre a fila"}**`);
  out.push("");
  out.push("| grade | real P1 | theta P1 | real P2 | theta P2 |");
  out.push("|---|:-:|--:|:-:|--:|");
  for (let i = 0; i < n1p1.ths.length; i += 1) {
    out.push(`| ${n1p1.ths[i].nome} | ${n1p1.ths[i].real} | ${n1p1.ths[i].th.toFixed(3)} | ${n1p2.ths[i].real} | ${n1p2.ths[i].th.toFixed(3)} |`);
  }
  out.push("");
  out.push("RECUO OBRIGATORIO (RC-T-116 achado 2): o `delta` acima NAO discrimina entre *C1 interage com");
  out.push("a selecao* e *a regua quebra onde C1 corta*, porque N1 destroi a associacao entre W e s que e");
  out.push("justamente o artefato de `horas()`. Nesta tarefa, porem, quem separa as duas leituras e a");
  out.push("VARIAVEL MANIPULADA — P1 contra P2 —, nao o nulo.");
  out.push("RESSALVA (RC-T-107 achado 1, RC-T-114 achado 2): as 25 grades nao sao independentes.");
  out.push("");

  /* ---------------- 12. tabela por grade, P1 e P2 lado a lado ---------------- */
  out.push("## 12. As 25 grades — P1 e P2 lado a lado");
  out.push("");
  for (const r of P1.res) {
    const m1 = r.m, m2 = P2.porNome.get(r.nome);
    out.push(`### ${r.nome} — ${m1.instantes.length} instantes: ${m1.instantes[0]} .. ${m1.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante (P1): ${m1.gargalos.join(" / ")}`);
    out.push(`gargalo por instante (P2): ${m2.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | mediana n | C1 | s P1 | s P2 | m | A P1 | A P2 | **Q P1** | **Q P2** | p25 P1 | p25 P2 |");
    out.push("|--:|--:|:-:|---|---|--:|--:|--:|--:|--:|--:|--:|");
    for (const w of GRADE_W) {
      const a = m1.porW[w], b = m2.porW[w];
      const f = (x, d) => (x === null ? "-" : (Number.isFinite(x) ? x.toFixed(d) : "inf"));
      const ser = (s) => s.map((x) => (x === null ? "-" : x)).join("/");
      out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${a.medianaN} | ${a.c1 ? "ok" : "**reprova**"} | ${ser(a.s)} | ${ser(b.s)} | ${a.m} | ${f(a.A, 4)} | ${f(b.A, 4)} | **${f(a.Q, 4)}** | **${f(b.Q, 4)}** | ${f(a.p25, 4)} | ${f(b.p25, 4)} |`);
    }
    out.push("");
    out.push(`P1: argmax_A = ${m1.argmaxA} (C1 ${m1.porW[m1.argmaxA]?.c1 ? "admite" : "**reprova**"}) | argmax_Q = ${m1.argmaxQ} (C1 ${m1.porW[m1.argmaxQ]?.c1 ? "admite" : "**reprova**"}) | admissiveis {${m1.admissiveis.join(", ") || "VAZIO"}}`);
    out.push(`P2: argmax_A = ${m2.argmaxA} (C1 ${m2.porW[m2.argmaxA]?.c1 ? "admite" : "**reprova**"}) | argmax_Q = ${m2.argmaxQ} (C1 ${m2.porW[m2.argmaxQ]?.c1 ? "admite" : "**reprova**"}) | admissiveis {${m2.admissiveis.join(", ") || "VAZIO"}}`);
    out.push(`mudou: argmax_A ${m1.argmaxA === m2.argmaxA ? "nao" : "**SIM**"} | argmax_Q ${m1.argmaxQ === m2.argmaxQ ? "nao" : "**SIM**"} | admissiveis ${m1.admissiveis.join(",") === m2.admissiveis.join(",") ? "nao" : "**SIM**"}`);
    out.push("");
  }

  process.stdout.write(`${out.join("\n")}\n`);
}

/* =========================================================================== *
 * INTERFACE REUTILIZAVEL — acrescentada na REENTREGA de 2026-09-01 (OP-482).  *
 * =========================================================================== */
// Esta secao esta INTEIRAMENTE abaixo do marcador "FIM DO BLOCO HERDADO": nenhuma linha do
// bloco copiado verbatim de medir-c1-q-selecao.js foi tocada, e as tres excecoes declaradas no
// cabecalho continuam sendo tres. O que muda aqui e so a fronteira do modulo: `main()` deixa de
// rodar no `require` e as declaracoes ficam alcancaveis por nome.
//
// A razao e concreta e eu a paguei nesta mesma rodada: para conferir de onde vinham os valores
// `0,083` e `0,095` da secao 5.2 de RES-T-120, tive de compilar este arquivo a mao (`new
// Module(...)._compile`) depois de remover a chamada `main();` por regex — exatamente o
// "neutraliza main() em VM" que OP-482 nomeia. Com a interface abaixo, a proxima tarefa faz
// `require` e chama.
//
// `setResolucao` existe porque FATOR_ORDEM e FATOR_S sao estado de modulo (`let`): sem ela um
// consumidor so alcanca as tres passagens que `main()` escolheu, e nao pode variar a resolucao
// por conta propria — que e o objeto desta tarefa.
const setResolucao = (fatorOrdem, fatorS) => { FATOR_ORDEM = fatorOrdem; FATOR_S = fatorS; };
const getResolucao = () => ({ FATOR_ORDEM, FATOR_S });

module.exports = {
  // entrada congelada (confere o sha256 da cadeia antes de devolver)
  carregarCadeiaCongelada,
  // nucleo herdado
  vazaoAsOf, mediana, quantil7, calcularA, calcularQ, ordenarPor,
  // grades e constantes do experimento
  GRADE_W, GRADES, DEFINIDOR, PISO_C1, SEEDS, HORA, DIA, TERMINAIS,
  POS_A_PUBLICADO, COM_PISO_RESOLUCAO, SATURADAS_PUBLICADO,
  // medicao
  medirGrade, n1Q, posQNuloDeUmSeed, verificarGroundTruth, passagem,
  // resolucao (o objeto de T-120)
  setResolucao, getResolucao,
  // executavel
  main,
};

if (require.main === module) main();
