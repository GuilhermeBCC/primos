#!/usr/bin/env node
"use strict";
// T-119 — o piso de C1 deixa de ser a constante 10 e vira um eixo, varrido nos inteiros 5..30
// sobre as MESMAS 25 grades pre-registradas de T-114 e a MESMA cadeia congelada.
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// sha256 conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao usa
// rede, e escreve apenas em outbox/tabelas/ (allowlist de bundle/outbox/MANIFESTO.md).
//
// `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `calcularA`,
// `ordenarPor`, `iso`, `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`, `mulberry32`,
// `embaralhar` e o corpo de `medirGrade` sao COPIA VERBATIM de
// bundle/arquivos/research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js (sha256
// 4999e06ef514183e241bd6c71834b4b9e9147d5b14a32443ffa77b3441a3d592, 27.173 B), que por sua
// vez copia verbatim de medir-c2-selecao.js de T-114 e de replay.js de T-106.
//
// O QUE MUDA, e so isto (Instrucoes secao 8): `PISO_C1` deixa de ser constante de modulo e
// vira parametro. Duas consequencias de percurso, ambas medidas aqui:
//   (1) PERCURSO A (governante): medir as 25 grades UMA vez — nada em `vazaoAsOf`,
//       `calcularA` ou `mediana_t n` depende do piso — e derivar os 26 pisos sobre o
//       resultado;
//   (2) PERCURSO B (cross-check): rodar `medirGrade` 26 vezes, uma por piso, com o piso
//       fechado por closure. As Instrucoes exigem que os numeros sejam IDENTICOS; divergir
//       seria estado compartilhado, e isso e anomalia (papel, secao 7).

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const CADEIA = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const TABELAS = path.resolve(__dirname, "..", "tabelas");

const PISO_PUBLICADO = 10;   // RES-T-106 secao 1.4 — o valor que T-116 fixou
const PISOS = [];            // o EIXO desta tarefa: 26 inteiros, extremos inclusos
for (let p = 5; p <= 30; p += 1) PISOS.push(p);
const SEEDS = 200;           // RES-T-116 pre-registro 1.8 — nao menos, para poder comparar

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — replay.js de T-106, via medir-c2-selecao.js de T-114,
 * via medir-c1-selecao.js de T-116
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

/* ------------------- medicao: a metade que NAO depende do piso ------------------- */
// Tudo aqui e identico ao `medirGrade` congelado MENOS as linhas que consultam o piso.
// `n`, `cobertura`, `s`, `A`, `Around`, `m`, `guarda`, `medianaN`, `ordemA`, `argmax`,
// `segundo` e as duas monotonias sao funcao da cadeia e da grade, e de mais nada.
function medirGradeBase(cadeias, instantes) {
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
    const medN = mediana(n);
    porW[w] = {
      w, n, cobertura, s,
      covMediana: mediana(cobertura.filter((x) => x !== null)),
      c2: mediana(cobertura.filter((x) => x !== null)) !== null && mediana(cobertura.filter((x) => x !== null)) <= 0.5,
      medianaN: medN,
      guarda: q.m >= 3,
      vacuo: n.some((x) => x === 0),
      ...a, ...q,
    };
  }

  const ordemA = ordenarPor(porW, "A");
  const ordemAround = ordenarPor(porW, "Around");
  let monoMedN = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a0 = porW[GRADE_W[i - 1]].medianaN;
    const b0 = porW[GRADE_W[i]].medianaN;
    if (a0 !== null && b0 !== null && b0 < a0) monoMedN = false;
  }
  let monoNInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      if (porW[GRADE_W[i]].n[t] < porW[GRADE_W[i - 1]].n[t]) monoNInstante = false;
    }
  }

  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW,
    ordemA, ordemAround, monoMedN, monoNInstante,
    argmax: ordemA[0] ?? null, segundo: ordemA[1] ?? null,
    argmaxRound: ordemAround[0] ?? null, segundoRound: ordemAround[1] ?? null,
    gargaloMisto: new Set(gargalos.map((g) => (g ? g.estado : null))).size > 1,
  };
}

// A metade que DEPENDE do piso. `C1_p` admite W sse `mediana_t n(W,t) >= p` — a definicao de
// RES-T-106 secao 1.4 com 10 trocado por p, e nada mais muda (Instrucoes secao 3.1).
function derivarPiso(base, p) {
  const c1 = {};
  for (const w of GRADE_W) c1[w] = base.porW[w].medianaN !== null && base.porW[w].medianaN >= p;
  const admissiveis = GRADE_W.filter((w) => c1[w]);
  const idx = (w) => GRADE_W.indexOf(w);
  const indices = admissiveis.map(idx);
  const contiguo = indices.length === 0 || indices.every((v, i) => i === 0 || v === indices[i - 1] + 1);
  const sufixo = indices.length > 0 && contiguo && indices.at(-1) === GRADE_W.length - 1;
  const prefixo = indices.length > 0 && contiguo && indices[0] === 0;
  const corte = admissiveis.length ? admissiveis[0] : null;
  const pa = base.argmax === null ? null : base.porW[base.argmax];
  const ps = base.segundo === null ? null : base.porW[base.segundo];
  return {
    p, c1, admissiveis, corte, contiguo, sufixo, prefixo,
    degenerada: admissiveis.length === 0,
    saturada: admissiveis.length === GRADE_W.length,
    // (a) C1 puro — GOVERNANTE (RES-T-116 pre-registro 1.6; e a leitura que o criterio enuncia)
    argmaxAdmA: pa === null ? null : c1[base.argmax],
    segundoAdmA: ps === null ? null : c1[base.segundo],
    // (b) C1 mais a guarda m >= 3 (RES-T-106 secao 1.4)
    argmaxAdmB: pa === null ? null : (c1[base.argmax] && pa.guarda),
  };
}

/* ---- PERCURSO B: o `medirGrade` congelado, com o piso fechado por closure ---- */
// Copia verbatim de medir-c1-selecao.js, com `PISO_C1` trocado pelo parametro `p` nas DUAS
// unicas linhas que o consultavam. Existe so para o cross-check do percurso.
function medirGradeComPiso(cadeias, instantes, p) {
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
    const medN = mediana(n);
    porW[w] = {
      w, n, cobertura, s,
      covMediana: mediana(cobertura.filter((x) => x !== null)),
      medianaN: medN,
      c1: medN !== null && medN >= p,
      guarda: q.m >= 3,
      vacuo: n.some((x) => x === 0),
      ...a, ...q,
    };
  }
  const ordemA = ordenarPor(porW, "A");
  const admissiveis = GRADE_W.filter((w) => porW[w].c1);
  const argmax = ordemA[0] ?? null;
  const segundo = ordemA[1] ?? null;
  return {
    argmax, segundo, admissiveis,
    corte: admissiveis.length ? admissiveis[0] : null,
    degenerada: admissiveis.length === 0,
    saturada: admissiveis.length === GRADE_W.length,
    argmaxAdmA: argmax === null ? null : porW[argmax].c1,
    segundoAdmA: segundo === null ? null : porW[segundo].c1,
    argmaxAdmB: argmax === null ? null : (porW[argmax].c1 && porW[argmax].guarda),
  };
}

/* -------- N1: a permutacao roda UMA vez por grade e serve os 26 pisos -------- */
// Instrucoes secao 6: "a permutacao tambem nao depende de p. Um unico passe de
// 25 grades x SEEDS permutacoes da, por seed, um argmax permutado; a admissibilidade dele em
// cada um dos 26 pisos e so uma comparacao. Nao rode a permutacao 26 vezes."
// O corpo abaixo e o `n1` congelado com uma unica mudanca: em vez de comparar contra
// `reprovados` e somar, DEVOLVE o argmax permutado de cada seed.
function argmaxPermutados(base, seeds) {
  const { instantes, porW } = base;
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  const out = [];
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularA(perm.map((l) => l[i]));
    const ordem = ordenarPor(q, "A");
    out.push(ordem.length ? ordem[0] : null);
  }
  return out;
}

// theta(grade, p) = fracao de seeds em que o argmax permutado cai num W que C1_p reprova.
function thetaDe(perms, derivado) {
  let acertos = 0;
  for (const w of perms) if (w !== null && !derivado.c1[w]) acertos += 1;
  return acertos / perms.length;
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

// GT-3 — a tabela das 25 grades no piso 10, casa a casa contra RES-T-116 secao 3
// (identica a secao 3 de bundle/.../T-116/outbox/tabelas/medicao.txt).
// [argmax, segundo, corte, admissiveis, forma, admA, segAdmA, admB, theta]
const GT25 = {
  G1:  [0.5, 1, 0.5, "0.5,1,2,3,5,7,10", "todos", true, true, true, 0.000],
  G2:  [3, 2, 2, "2,3,5,7,10", "sufixo", true, true, true, 0.270],
  G3:  [1, 2, 2, "2,3,5,7,10", "sufixo", false, true, false, 0.500],
  S1:  [2, 3, 1, "1,2,3,5,7,10", "sufixo", true, true, true, 0.155],
  S2:  [2, 3, 1, "1,2,3,5,7,10", "sufixo", true, true, true, 0.100],
  S3:  [3, 2, 1, "1,2,3,5,7,10", "sufixo", true, true, true, 0.170],
  S4:  [3, 2, 1, "1,2,3,5,7,10", "sufixo", true, true, true, 0.145],
  S5:  [3, 0.5, 1, "1,2,3,5,7,10", "sufixo", true, false, true, 0.180],
  S6:  [0.5, 3, 1, "1,2,3,5,7,10", "sufixo", false, true, false, 0.145],
  S7:  [0.5, 1, 2, "2,3,5,7,10", "sufixo", false, false, false, 0.315],
  S8:  [1, 3, 2, "2,3,5,7,10", "sufixo", false, true, false, 0.310],
  S9:  [1, 3, 2, "2,3,5,7,10", "sufixo", false, true, false, 0.280],
  S10: [1, 3, 2, "2,3,5,7,10", "sufixo", false, true, false, 0.260],
  S11: [2, 1, 3, "3,5,7,10", "sufixo", false, false, false, 0.470],
  S12: [2, 3, 3, "3,5,7,10", "sufixo", false, true, false, 0.465],
  S13: [2, 3, 3, "3,5,7,10", "sufixo", false, true, false, 0.450],
  S14: [2, 3, 3, "3,5,7,10", "sufixo", false, true, false, 0.440],
  S15: [3, 5, 5, "5,7,10", "sufixo", false, true, false, 0.620],
  S16: [2, 3, 5, "5,7,10", "sufixo", false, false, false, 0.620],
  S17: [3, 10, 5, "5,7,10", "sufixo", false, true, false, 0.585],
  S18: [3, 10, 0.5, "0.5,1,2,3,5,7,10", "todos", true, true, true, 0.000],
  S19: [3, 10, 0.5, "0.5,1,2,3,5,7,10", "todos", true, true, true, 0.000],
  S20: [10, 5, 0.5, "0.5,1,2,3,5,7,10", "todos", true, true, true, 0.000],
  S21: [0.5, 10, 0.5, "0.5,1,2,3,5,7,10", "todos", true, true, true, 0.000],
  S22: [0.5, 1, 1, "1,2,3,5,7,10", "sufixo", false, true, false, 0.140],
};

// GT-4 — os tres pontos de RC-T-116 achado 1, com os conjuntos nomeados um a um.
const GT3PT = {
  9:  ["S6", "S7", "S8", "S9", "S10", "S12", "S13", "S14", "S16"],
  10: ["G3", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"],
  11: ["G1", "G3", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"],
};

// RES-T-116 secao 5 — f_obs e delta no piso publicado.
const GT_N1 = { fObs: 0.5600, media: 0.2648, sigma: 0.2012, delta: 0.2952 };

function verificarGroundTruth1(cadeias, out) {
  const base = medirGradeBase(cadeias, GT.instantes);
  const d = derivarPiso(base, PISO_PUBLICADO);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    if (esperado === obtido) ok += 1;
    else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  out.push("## 0. GROUND TRUTH 1 — grade primaria: 68 celulas de T-114 + 14 celulas de C1");
  out.push("");
  out.push("Fonte: RES-T-106 secoes 3 e 4; RES-T-116 secao 2.1; medicao.txt secao 0.");
  out.push("A grade primaria e do conjunto DEFINIDOR e NAO conta entre as 25 (Instrucoes secao 13).");
  out.push("");
  out.push(`estados obtidos:    ${base.gargalos.join(" / ")}`);
  out.push(`estados publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  for (let i = 0; i < GT.estados.length; i += 1) cmp(`estado[${i}]`, GT.estados[i], base.gargalos[i]);
  out.push("| W (d) | n obtido | n publicado | cob.med. | pub | A obtido | pub | Q obtido | pub | m | pub | medN | pub | C1(>=10) | pub |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|:-:|");
  for (const w of GRADE_W) {
    const p = base.porW[w];
    const cov = p.covMediana === null ? null : Math.round(p.covMediana * 1000) / 1000;
    const qq = p.Q === null ? null : Math.round(p.Q * 100) / 100;
    for (let i = 0; i < GT.n[w].length; i += 1) cmp(`n[${w}][${i}]`, GT.n[w][i], p.n[i]);
    cmp(`cov[${w}]`, GT.cov[w], cov);
    cmp(`A[${w}]`, GT.A[w], p.Around);
    cmp(`Q[${w}]`, GT.Q[w], qq);
    cmp(`m[${w}]`, GT.m[w], p.m);
    cmp(`medN[${w}]`, GT.medN[w], p.medianaN);
    cmp(`C1[${w}]`, GT.c1[w], d.c1[w]);
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.Around} | ${GT.A[w]} | ${qq.toFixed(2)} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} | ${p.medianaN} | ${GT.medN[w]} | ${d.c1[w] ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); for (const x of detalhe) out.push(`- DIVERGE ${x}`); }
  out.push("");
  out.push(`admissivel por C1 na grade primaria: {${d.admissiveis.join(", ")}} | argmax = ${base.argmax} | segundo = ${base.segundo} | os dois admissiveis: ${d.argmaxAdmA && d.segundoAdmA ? "SIM" : "NAO"} (RES-T-106 secoes 3 e 4: C1 NAO muda a selecao aqui)`);
  out.push("");
  return falhas === 0;
}

function verificarGroundTruth2(out) {
  out.push("## 0.1 GROUND TRUTH 2 — as 25 grades contra o conjunto DEFINIDOR");
  out.push("");
  out.push("Fonte: medicao.txt secao 1; RES-T-114 secao 2.2 — 21 instantes definidores, colisoes NENHUMA.");
  out.push("");
  let colisoes = 0; const colididos = [];
  for (const g of GRADES) for (const i of g.instantes) if (DEFINIDOR.has(i)) { colisoes += 1; colididos.push(`${g.nome}:${i}`); }
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados: ${DEFINIDOR.size} (publicado: 21)`);
  out.push(`colisoes: ${colisoes === 0 ? "NENHUMA" : colididos.join(", ")} (publicado: NENHUMA)`);
  out.push(`G2 contido em G3: ${G2.every((i) => G3.includes(i)) ? "SIM" : "NAO"}`);
  out.push("");
  const ok = GRADES.length === 25 && DEFINIDOR.size === 21 && colisoes === 0;
  out.push(`**GT-2: ${ok ? "CONFERE" : "FALHOU"}**`);
  out.push("");
  return ok;
}

function verificarGroundTruth3(res, out) {
  out.push("## 0.2 GROUND TRUTH 3 — as 25 grades no piso 10, casa a casa contra RES-T-116 secao 3");
  out.push("");
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rot, esp, obt) => { if (esp === obt) ok += 1; else { falhas += 1; detalhe.push(`${rot}: esperado ${esp}, obtido ${obt}`); } };
  out.push("| grade | argmax | 2o | corte | admissiveis | forma | adm(a) | 2o adm(a) | adm(b) | theta | publicado theta |");
  out.push("|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|--:|");
  for (const r of res) {
    const g = GT25[r.nome];
    const d = r.porPiso.get(PISO_PUBLICADO);
    const forma = d.degenerada ? "VAZIO" : (d.saturada ? "todos" : (d.contiguo ? (d.sufixo ? "sufixo" : (d.prefixo ? "prefixo" : "contiguo")) : "NAO contiguo"));
    const th = r.theta.get(PISO_PUBLICADO);
    cmp(`${r.nome}.argmax`, g[0], r.base.argmax);
    cmp(`${r.nome}.segundo`, g[1], r.base.segundo);
    cmp(`${r.nome}.corte`, g[2], d.corte);
    cmp(`${r.nome}.admissiveis`, g[3], d.admissiveis.join(","));
    cmp(`${r.nome}.forma`, g[4], forma);
    cmp(`${r.nome}.admA`, g[5], d.argmaxAdmA);
    cmp(`${r.nome}.segAdmA`, g[6], d.segundoAdmA);
    cmp(`${r.nome}.admB`, g[7], d.argmaxAdmB);
    cmp(`${r.nome}.theta`, g[8], Math.round(th * 1000) / 1000);
    out.push(`| ${r.nome} | ${r.base.argmax}${r.base.argmax === 0.5 ? " *" : ""} | ${r.base.segundo}${r.base.segundo === 0.5 ? " *" : ""} | ${d.corte} | {${d.admissiveis.join(",")}} | ${forma} | ${d.argmaxAdmA ? "SIM" : "NAO"} | ${d.segundoAdmA ? "SIM" : "NAO"} | ${d.argmaxAdmB ? "SIM" : "NAO"} | ${th.toFixed(3)} | ${g[8].toFixed(3)} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); for (const x of detalhe) out.push(`- DIVERGE ${x}`); }
  out.push("");
  // agregados da secao 3.1 e da secao 5 de RES-T-116
  const d10 = res.map((r) => r.porPiso.get(PISO_PUBLICADO));
  const pos = res.filter((r, i) => d10[i].argmaxAdmA === false).map((r) => r.nome);
  const seg = res.filter((r, i) => d10[i].segundoAdmA === false).map((r) => r.nome);
  const posB = res.filter((r, i) => d10[i].argmaxAdmB === false).map((r) => r.nome);
  const sat = res.filter((r, i) => d10[i].saturada).map((r) => r.nome);
  const deg = res.filter((r, i) => d10[i].degenerada).map((r) => r.nome);
  const th = res.map((r) => r.theta.get(PISO_PUBLICADO));
  const media = th.reduce((a, b) => a + b, 0) / th.length;
  const sigma = Math.sqrt(th.reduce((a, b) => a + (b - media) ** 2, 0) / th.length);
  const fObs = pos.length / res.length;
  const agr = [
    ["argmax inadmissivel (a)", "14 de 25", `${pos.length} de 25`],
    ["segundo inadmissivel (a)", "4 de 25", `${seg.length} de 25`],
    ["argmax inadmissivel (b)", "14 de 25", `${posB.length} de 25`],
    ["grades degeneradas", "0", `${deg.length}`],
    ["grades saturadas", "5", `${sat.length}`],
    ["divergencia argmax cheio x arredondado", "0 de 25", `${res.filter((r) => r.base.argmax !== r.base.argmaxRound).length} de 25`],
    ["mediana de n nao-decrescente em W", "25 de 25", `${res.filter((r) => r.base.monoMedN).length} de 25`],
    ["conjunto admissivel e sufixo", "25 de 25", `${d10.filter((d) => d.sufixo).length} de 25`],
    ["theta medio", GT_N1.media.toFixed(4), media.toFixed(4)],
    ["theta sigma", GT_N1.sigma.toFixed(4), sigma.toFixed(4)],
    ["f_obs", GT_N1.fObs.toFixed(4), fObs.toFixed(4)],
    ["delta", `+${GT_N1.delta.toFixed(4)}`, `${fObs - media >= 0 ? "+" : ""}${(fObs - media).toFixed(4)}`],
  ];
  out.push("| agregado no piso 10 | publicado | obtido | |");
  out.push("|---|---|---|:-:|");
  let agrOk = true;
  for (const [rot, esp, obt] of agr) { const eq = esp === obt; if (!eq) agrOk = false; out.push(`| ${rot} | ${esp} | ${obt} | ${eq ? "=" : "DIVERGE"} |`); }
  out.push("");
  out.push(`grades positivas no piso 10: ${pos.join(", ")}`);
  out.push(`saturadas no piso 10: ${sat.join(", ")}`);
  out.push("");
  return falhas === 0 && agrOk;
}

function verificarGroundTruth4(res, out) {
  out.push("## 0.3 GROUND TRUTH 4 — os tres pontos de RC-T-116 achado 1");
  out.push("");
  out.push("Fonte: RC-T-116 achado 1, tabela `piso | grades positivas | quais`. Este e o unico");
  out.push("precedente parcial da curva, e entra como GROUND TRUTH e nao como achado desta tarefa.");
  out.push("");
  out.push("| piso | publicado | obtido | quais (obtido) | conjuntos identicos |");
  out.push("|--:|--:|--:|---|:-:|");
  let ok = true;
  for (const p of [9, 10, 11]) {
    const pos = res.filter((r) => r.porPiso.get(p).argmaxAdmA === false).map((r) => r.nome);
    const esp = GT3PT[p];
    const igual = pos.length === esp.length && pos.every((x, i) => x === esp[i]);
    if (!igual) ok = false;
    out.push(`| ${p} | ${esp.length} | ${pos.length} | ${pos.join(", ")} | ${igual ? "SIM" : "**NAO**"} |`);
  }
  out.push("");
  out.push(`**GT-4: ${ok ? "CONFERE nos tres pontos, conjunto a conjunto" : "FALHOU"}**`);
  out.push("");
  return ok;
}

/* ------------------------------ episodios ------------------------------- */
// OPERACIONALIZACAO, declarada aqui e nao depois de ver a curva (Instrucoes secao 13):
// `S1..S22` sao janelas deslizantes de G3 com 4 de 5 instantes em comum com as vizinhas.
// EPISODIO = corrida maximal de indices CONSECUTIVOS de S positivas. G1, G2 e G3 sao
// reportadas a parte, e G3 nao e episodio proprio porque CONTEM todas as S (RES-T-116 secao
// 3.3: "G3 nao e um terceiro episodio: e a grade que contem o primeiro"). No piso 10 a regra
// devolve 2 — o bloco S6..S17 e a isolada S22 —, que e o valor publicado.
function episodios(nomesPositivos) {
  const idx = nomesPositivos.filter((n) => /^S\d+$/.test(n)).map((n) => Number(n.slice(1))).sort((a, b) => a - b);
  let corridas = 0;
  for (let i = 0; i < idx.length; i += 1) if (i === 0 || idx[i] !== idx[i - 1] + 1) corridas += 1;
  return { corridas, blocos: idx };
}

/* ---------------------------------- main -------------------------------- */
function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-119 — saida bruta de varrer-piso-c1.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha}`);
  out.push("(CONFERIDO contra o valor das Instrucoes secao 1 antes de qualquer conta; aborta se divergir)");
  out.push(`eixo varrido: pisos inteiros ${PISOS[0]}..${PISOS.at(-1)} — ${PISOS.length} valores, extremos inclusos`);
  out.push(`piso publicado (RES-T-106 secao 1.4), aqui apenas um ponto do eixo: ${PISO_PUBLICADO}`);
  out.push(`SEEDS = ${SEEDS} (RES-T-116 pre-registro 1.8)`);
  out.push("");
  out.push("**O NAO-DISPARO DO CRITERIO DE MORTE JA ERA SABIDO NA MONTAGEM E NAO E RESULTADO.**");
  out.push("RC-T-116 achado 1 publica contagem(9) = 9, fora da faixa [13,15] do criterio, e 9 esta");
  out.push("dentro da faixa varrida 5..30. O antecedente do criterio e falso ANTES desta medicao.");
  out.push("Ver Instrucoes secao 2 e a secao 1 de resultado.md.");
  out.push("");

  const gt1 = verificarGroundTruth1(cadeias, out);
  if (!gt1) {
    out.push("GROUND TRUTH 1 FALHOU — nenhum resultado abaixo vale (papel, secao 3).");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }
  const gt2 = verificarGroundTruth2(out);

  /* --- PERCURSO A (governante): medir as 25 grades UMA vez --- */
  const t0 = process.hrtime.bigint();
  const res = GRADES.map((g) => {
    const base = medirGradeBase(cadeias, g.instantes);
    const perms = argmaxPermutados(base, SEEDS);
    const porPiso = new Map();
    const theta = new Map();
    for (const p of PISOS.concat([9])) {
      if (porPiso.has(p)) continue;
      const d = derivarPiso(base, p);
      porPiso.set(p, d);
      theta.set(p, thetaDe(perms, d));
    }
    return { nome: g.nome, base, perms, porPiso, theta };
  });
  const tA = Number(process.hrtime.bigint() - t0) / 1e6;

  const gt3 = verificarGroundTruth3(res, out);
  const gt4 = verificarGroundTruth4(res, out);

  out.push("## 0.4 Veredito do ground truth");
  out.push("");
  out.push(`| bloco | resultado |`);
  out.push(`|---|:-:|`);
  out.push(`| GT-1 grade primaria, 82 celulas | ${gt1 ? "CONFERE" : "FALHOU"} |`);
  out.push(`| GT-2 grades x conjunto definidor | ${gt2 ? "CONFERE" : "FALHOU"} |`);
  out.push(`| GT-3 as 25 grades no piso 10 | ${gt3 ? "CONFERE" : "FALHOU"} |`);
  out.push(`| GT-4 os tres pontos de RC-T-116 | ${gt4 ? "CONFERE" : "FALHOU"} |`);
  out.push("");
  if (!(gt1 && gt2 && gt3 && gt4)) {
    out.push("GROUND TRUTH FALHOU — nenhum resultado abaixo vale (papel, secao 3).");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }
  out.push("Os quatro blocos conferem. So agora os numeros novos.");
  out.push("");

  /* --- as 25 medianas que DETERMINAM a curva (N0, Instrucoes secao 5) --- */
  out.push("## 1. Os 25 numeros que determinam a curva inteira");
  out.push("");
  out.push("N0 dedutivo: o argmax de A nao depende do piso; ele e reprovado em p sse");
  out.push("mediana_t n(argmax) < p. Logo contagem_literal e a FUNCAO DE DISTRIBUICAO EMPIRICA");
  out.push("ACUMULADA destes 25 numeros, e a curva literal esta inteiramente determinada por eles.");
  out.push("A coluna medN(10d) e o MAXIMO de mediana_t n sobre os sete W (pela monotonia em W,");
  out.push("verificada abaixo): a grade e degenerada em p sse medN(10d) < p.");
  out.push("");
  out.push("| grade | argmax A | mediana_t n(argmax) | medN(10d) = max_W | gargalo misto | A(argmax) | min_t s | m(argmax) |");
  out.push("|---|--:|--:|--:|:-:|--:|--:|--:|");
  const medArg = [];
  const medMax = [];
  for (const r of res) {
    const pa = r.base.porW[r.base.argmax];
    const mx = r.base.porW[10].medianaN;
    medArg.push(pa.medianaN); medMax.push(mx);
    const minS = Math.min(...pa.s.filter((x) => x !== null && x > 0));
    out.push(`| ${r.nome} | ${r.base.argmax}${r.base.argmax === 0.5 ? " *" : ""} | ${pa.medianaN} | ${mx} | ${r.base.gargaloMisto ? "SIM" : "nao"} | ${Number.isFinite(pa.A) ? pa.A.toFixed(4) : "—"} | ${minS} | ${pa.m} |`);
  }
  out.push("");
  out.push(`mediana_t n(argmax) — min ${Math.min(...medArg)} | max ${Math.max(...medArg)} | distintos: ${[...new Set(medArg)].sort((a, b) => a - b).join(", ")}`);
  out.push(`medN(10d) — min ${Math.min(...medMax)} | max ${Math.max(...medMax)}`);
  out.push(`grades com mediana_t n(argmax) = 9: ${res.filter((r) => r.base.porW[r.base.argmax].medianaN === 9).map((r) => r.nome).join(", ")} (RC-T-116 achado 1: G3, S11, S15, S17, S22 — REPRODUCAO)`);
  out.push(`grades com gargalo misto: ${res.filter((r) => r.base.gargaloMisto).map((r) => r.nome).join(", ")} (RC-T-116 achado 4: 6 de 25 — REPRODUCAO)`);
  out.push(`monotonia de mediana_t n em W (verificada, nao suposta): ${res.filter((r) => r.base.monoMedN).length} de 25`);
  out.push(`monotonia de n em W instante a instante: ${res.filter((r) => r.base.monoNInstante).length} de 25`);
  const divArg = res.filter((r) => r.base.argmax !== r.base.argmaxRound).map((r) => r.nome);
  const divSeg = res.filter((r) => r.base.segundo !== r.base.segundoRound).map((r) => `${r.nome} (cheia ${r.base.segundo} x arred. ${r.base.segundoRound})`);
  out.push(`divergencia argmax cheio x arredondado (independente de p): ${divArg.length} de 25${divArg.length ? ` — ${divArg.join(", ")}` : ""}`);
  out.push(`divergencia SEGUNDO cheio x arredondado (independente de p): ${divSeg.length} de 25${divSeg.length ? ` — ${divSeg.join(", ")}` : ""}`);
  out.push("ANOMALIA (papel, secao 7) — RES-T-116 secao 7.4 afirma \"divergencia em 0 de 25 grades, no argmax");
  out.push("E NO SEGUNDO\". A saida bruta do proprio instrumento congelado a contradiz no segundo:");
  out.push("bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt, linha 626 (bloco de S21),");
  out.push("imprime `DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: **SIM**`. O agregado da");
  out.push("secao 4 daquele arquivo conta so o argmax (`r.m.argmax !== r.m.argmaxRound`), e esta certo; a");
  out.push("prosa da 7.4 e que estende o 0 ao segundo. Nao alcanca esta curva — a contagem usa o argmax, e");
  out.push("o segundo reportado aqui e sempre o de precisao cheia, GOVERNANTE (pre-registro 1.5).");
  out.push("");

  /* --------------------------- A CURVA --------------------------- */
  const curva = [];
  for (const p of PISOS) {
    const d = res.map((r) => r.porPiso.get(p));
    const pos = res.filter((r, i) => d[i].argmaxAdmA === false).map((r) => r.nome);
    const posB = res.filter((r, i) => d[i].argmaxAdmB === false).map((r) => r.nome);
    const segPos = res.filter((r, i) => d[i].segundoAdmA === false).map((r) => r.nome);
    const degN = res.filter((r, i) => d[i].degenerada).map((r) => r.nome);
    const satN = res.filter((r, i) => d[i].saturada).map((r) => r.nome);
    const naoDeg = res.filter((r, i) => !d[i].degenerada);
    const posND = naoDeg.filter((r) => r.porPiso.get(p).argmaxAdmA === false).map((r) => r.nome);
    const posBND = naoDeg.filter((r) => r.porPiso.get(p).argmaxAdmB === false).map((r) => r.nome);
    const th = naoDeg.map((r) => r.theta.get(p));
    const media = th.length ? th.reduce((a, b) => a + b, 0) / th.length : null;
    const sigma = th.length ? Math.sqrt(th.reduce((a, b) => a + (b - media) ** 2, 0) / th.length) : null;
    const fObs = naoDeg.length ? posND.length / naoDeg.length : null;
    const zeroSat = naoDeg.filter((r) => r.porPiso.get(p).saturada && r.theta.get(p) === 0).length;
    const zeroMed = naoDeg.filter((r) => !r.porPiso.get(p).saturada && r.theta.get(p) === 0).length;
    const ep = episodios(posND);
    const mistas = posND.filter((n) => res.find((r) => r.nome === n).base.gargaloMisto).length;
    const contiguas = d.filter((x) => x.contiguo).length;
    const sufixos = d.filter((x) => x.sufixo).length;
    const prefixos = d.filter((x) => x.prefixo).length;
    curva.push({
      p,
      literal: pos.length, pos,
      degeneradas: degN.length, degN,
      naoDeg: naoDeg.length, naoDegPos: posND.length, posND,
      saturadas: satN.length, satN,
      segundoInad: segPos.length,
      litB: posB.length, ndB: posBND.length,
      divergeAB: posND.length !== posBND.length || posND.some((x, i) => x !== posBND[i]),
      thetaMedia: media, thetaSigma: sigma,
      thetaMin: th.length ? Math.min(...th) : null, thetaMax: th.length ? Math.max(...th) : null,
      fObs, delta: fObs === null || media === null ? null : fObs - media,
      zeroSat, zeroMed,
      janelas: posND.length, episodios: ep.corridas,
      mistas, contiguas, sufixos, prefixos,
    });
  }

  out.push("## 2. A CURVA — contagem de grades com argmax de A inadmissivel por C1_p");
  out.push("");
  out.push("Leitura (a), C1 puro, GOVERNANTE. Tres numeros por piso, com DENOMINADOR em toda linha:");
  out.push("literal sobre as 25; degeneradas; nao-degenerada sobre as 25 - degeneradas (GOVERNA).");
  out.push("`*` de W = 0,5d nao se aplica aqui: esta tabela nao tem coluna de W.");
  out.push("");
  out.push("| piso | literal | degen. | NAO-DEGENERADA (governa) | satur. | 2o inad. | janelas | episod. | garg.misto | theta med. | sigma | min | max | f_obs | delta | zeros por satur. | zeros por medicao |");
  out.push("|--:|--:|--:|:-:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const c of curva) {
    out.push(`| ${c.p}${c.p === PISO_PUBLICADO ? " **" : ""} | ${c.literal} de 25 | ${c.degeneradas} | **${c.naoDegPos} de ${c.naoDeg}** | ${c.saturadas} | ${c.segundoInad} de 25 | ${c.janelas} | ${c.episodios} | ${c.mistas} | ${c.thetaMedia === null ? "—" : c.thetaMedia.toFixed(4)} | ${c.thetaSigma === null ? "—" : c.thetaSigma.toFixed(4)} | ${c.thetaMin === null ? "—" : c.thetaMin.toFixed(3)} | ${c.thetaMax === null ? "—" : c.thetaMax.toFixed(3)} | ${c.fObs === null ? "—" : c.fObs.toFixed(4)} | ${c.delta === null ? "—" : `${c.delta >= 0 ? "+" : ""}${c.delta.toFixed(4)}`} | ${c.zeroSat} | ${c.zeroMed} |`);
  }
  out.push("");
  out.push("`**` marca o piso 10, o valor publicado — um ponto do eixo, nao o eixo.");
  out.push("");

  out.push("### 2.1 Quais grades, piso a piso (leitura (a), nao-degeneradas)");
  out.push("");
  for (const c of curva) {
    out.push(`- piso ${c.p}: ${c.naoDegPos} de ${c.naoDeg} — ${c.posND.join(", ") || "nenhuma"}${c.degeneradas ? ` | degeneradas (${c.degeneradas}): ${c.degN.join(", ")}` : ""}${c.saturadas ? ` | saturadas (${c.saturadas}): ${c.satN.join(", ")}` : ""}`);
  }
  out.push("");

  out.push("### 2.1.1 Os SALTOS — onde a curva se move, e de quanto");
  out.push("");
  out.push("| passo p-1 -> p | contagem antes | depois | salto | grades que entram |");
  out.push("|---|--:|--:|--:|---|");
  for (let i = 1; i < curva.length; i += 1) {
    const a = curva[i - 1]; const b = curva[i];
    const entram = b.posND.filter((n) => !a.posND.includes(n));
    const saem = a.posND.filter((n) => !b.posND.includes(n));
    if (b.naoDegPos === a.naoDegPos && entram.length === 0 && saem.length === 0) continue;
    out.push(`| ${a.p} -> ${b.p} | ${a.naoDegPos} | ${b.naoDegPos} | ${b.naoDegPos - a.naoDegPos >= 0 ? "+" : ""}${b.naoDegPos - a.naoDegPos} | ${entram.join(", ")}${saem.length ? ` | SAEM: ${saem.join(", ")}` : ""} |`);
  }
  out.push("");
  const saltos = [];
  for (let i = 1; i < curva.length; i += 1) saltos.push({ de: curva[i - 1].p, a: curva[i].p, d: curva[i].naoDegPos - curva[i - 1].naoDegPos });
  const maior = saltos.reduce((m, x) => (x.d > m.d ? x : m), saltos[0]);
  const planos = saltos.filter((x) => x.d === 0).length;
  out.push(`MAIOR salto do eixo inteiro: **${maior.de} -> ${maior.a}, de ${maior.d >= 0 ? "+" : ""}${maior.d}**. Segundo maior: ${[...saltos].sort((a, b) => b.d - a.d)[1].de} -> ${[...saltos].sort((a, b) => b.d - a.d)[1].a}, de +${[...saltos].sort((a, b) => b.d - a.d)[1].d}.`);
  out.push(`passos sem movimento: ${planos} de ${saltos.length}. Maior plato: ${(() => { let melhor = 0, atual = 0, iniP = null, melhorIni = null, melhorFim = null; for (const s of saltos) { if (s.d === 0) { if (atual === 0) iniP = s.de; atual += 1; if (atual > melhor) { melhor = atual; melhorIni = iniP; melhorFim = s.a; } } else atual = 0; } return `${melhor} passos, pisos ${melhorIni}..${melhorFim}`; })()}.`);
  out.push(`contagem no primeiro piso do eixo (p=${curva[0].p}): ${curva[0].naoDegPos} de ${curva[0].naoDeg} | no ultimo (p=${curva.at(-1).p}): ${curva.at(-1).naoDegPos} de ${curva.at(-1).naoDeg} | amplitude total: ${curva.at(-1).naoDegPos - curva[0].naoDegPos}`);
  out.push("");

  out.push("### 2.2 Leitura (b) — C1_p mais a guarda m >= 3 — contra a leitura (a)");
  out.push("");
  out.push("| piso | (a) literal | (b) literal | (a) nao-deg. | (b) nao-deg. | conjuntos divergem |");
  out.push("|--:|--:|--:|--:|--:|:-:|");
  for (const c of curva) out.push(`| ${c.p} | ${c.literal} | ${c.litB} | ${c.naoDegPos} | ${c.ndB} | ${c.divergeAB ? "**SIM**" : "nao"} |`);
  out.push("");
  const divs = curva.filter((c) => c.divergeAB).map((c) => c.p);
  out.push(`pisos em que (a) e (b) divergem: ${divs.length ? divs.join(", ") : "NENHUM dos 26"}`);
  out.push("");

  out.push("### 2.3 Forma do conjunto admissivel ao longo do eixo");
  out.push("");
  out.push("| piso | contiguo | sufixo | prefixo |");
  out.push("|--:|--:|--:|--:|");
  for (const c of curva) out.push(`| ${c.p} | ${c.contiguas} de 25 | ${c.sufixos} de 25 | ${c.prefixos} de 25 |`);
  out.push("");

  /* --- N0: verificacoes dedutivas, verificadas e nao supostas --- */
  out.push("## 3. N0 — as propriedades dedutivas, VERIFICADAS no percurso");
  out.push("");
  let naoDecr = true; const quebras = [];
  for (let i = 1; i < curva.length; i += 1) if (curva[i].literal < curva[i - 1].literal) { naoDecr = false; quebras.push(`${curva[i - 1].p}->${curva[i].p}`); }
  out.push(`- curva LITERAL nao-decrescente em p: **${naoDecr ? "SIM" : `NAO (${quebras.join(", ")})`}** — predito pela montagem (Instrucoes secao 5), verificado aqui;`);
  // EDF check: contagem_literal(p) = #{grades : medN(argmax) < p}
  let edfOk = true; const edfFalhas = [];
  for (const c of curva) {
    const esperado = medArg.filter((x) => x < c.p).length;
    if (esperado !== c.literal) { edfOk = false; edfFalhas.push(`p=${c.p}: EDF ${esperado} x curva ${c.literal}`); }
  }
  out.push(`- curva literal = EDF dos 25 numeros da secao 1, por percurso INDEPENDENTE: **${edfOk ? "26 de 26 pisos identicos" : `DIVERGE — ${edfFalhas.join("; ")}`}**;`);
  let degOk = true; const degFalhas = [];
  for (const c of curva) {
    const esperado = medMax.filter((x) => x < c.p).length;
    if (esperado !== c.degeneradas) { degOk = false; degFalhas.push(`p=${c.p}: ${esperado} x ${c.degeneradas}`); }
  }
  out.push(`- degeneradas = EDF dos 25 valores medN(10d), por percurso independente: **${degOk ? "26 de 26 pisos identicos" : `DIVERGE — ${degFalhas.join("; ")}`}**;`);
  const ndSeq = curva.map((c) => c.naoDeg ? c.naoDegPos / c.naoDeg : null);
  let ndMono = true; const ndQuebras = [];
  for (let i = 1; i < ndSeq.length; i += 1) if (ndSeq[i] !== null && ndSeq[i - 1] !== null && ndSeq[i] < ndSeq[i - 1]) { ndMono = false; ndQuebras.push(`${curva[i - 1].p}->${curva[i].p}`); }
  out.push(`- fracao NAO-DEGENERADA monotona: **${ndMono ? "SIM (nao caiu em nenhum passo)" : `NAO — cai em ${ndQuebras.join(", ")}`}** — a montagem declarou que ela NAO precisa ser monotona e que uma queda e consequencia da definicao, nao fenomeno;`);
  out.push(`- monotonia de mediana_t n em W: **${res.filter((r) => r.base.monoMedN).length} de 25** (nao suposta: recomputada nesta rodada);`);
  out.push("");

  /* --- cross-check de percurso --- */
  out.push("## 4. Cross-check de percurso — A (uma medicao, 26 derivacoes) contra B (26 medicoes)");
  out.push("");
  out.push("Instrucoes secao 8: \"se voce em vez disso rodar medirGrade 26 vezes, os numeros tem de");
  out.push("ser IDENTICOS; se nao forem, ha estado compartilhado e isso e anomalia\". Rodei os DOIS.");
  out.push("");
  const t1 = process.hrtime.bigint();
  let divPercurso = 0; const divLista = [];
  for (const p of PISOS) {
    for (const g of GRADES) {
      const b = medirGradeComPiso(cadeias, g.instantes, p);
      const r = res.find((x) => x.nome === g.nome);
      const a = r.porPiso.get(p);
      const par = [
        ["argmax", r.base.argmax, b.argmax], ["segundo", r.base.segundo, b.segundo],
        ["corte", a.corte, b.corte], ["admissiveis", a.admissiveis.join(","), b.admissiveis.join(",")],
        ["degenerada", a.degenerada, b.degenerada], ["saturada", a.saturada, b.saturada],
        ["argmaxAdmA", a.argmaxAdmA, b.argmaxAdmA], ["segundoAdmA", a.segundoAdmA, b.segundoAdmA],
        ["argmaxAdmB", a.argmaxAdmB, b.argmaxAdmB],
      ];
      for (const [rot, va, vb] of par) if (va !== vb) { divPercurso += 1; if (divLista.length < 20) divLista.push(`p=${p} ${g.nome}.${rot}: A=${va} B=${vb}`); }
    }
  }
  const tB = Number(process.hrtime.bigint() - t1) / 1e6;
  out.push(`campos comparados: ${PISOS.length} pisos x ${GRADES.length} grades x 9 campos = ${PISOS.length * GRADES.length * 9}`);
  out.push(`**divergentes: ${divPercurso}**${divLista.length ? ` — ${divLista.join(" | ")}` : ""}`);
  out.push(`percurso usado no resultado: **A** (governante). Tempo A = ${tA.toFixed(0)} ms (25 medicoes + ${SEEDS} permutacoes por grade + ${PISOS.length} derivacoes); tempo B = ${tB.toFixed(0)} ms (${PISOS.length * GRADES.length} medicoes).`);
  out.push("");

  /* --- N1 detalhado --- */
  out.push("## 5. N1 — theta por grade ao longo do eixo, e o que ele nao decide");
  out.push("");
  out.push(`Permutacao identica a RES-T-116 pre-registro 1.8: dentro de cada instante os sete s(W,t)`);
  out.push(`sao embaralhados ENTRE os W; n — e portanto C1 — permanece REAL. UM passe de`);
  out.push(`25 x ${SEEDS} permutacoes; a admissibilidade do argmax permutado em cada piso e so uma`);
  out.push(`comparacao (Instrucoes secao 6). A permutacao NAO rodou 26 vezes.`);
  out.push("");
  const PISOS_AMOSTRA = [5, 8, 9, 10, 11, 14, 18, 22, 26, 30];
  out.push(`| grade | ${PISOS_AMOSTRA.map((p) => `p=${p}`).join(" | ")} |`);
  out.push(`|---|${PISOS_AMOSTRA.map(() => "--:").join("|")}|`);
  for (const r of res) out.push(`| ${r.nome} | ${PISOS_AMOSTRA.map((p) => r.theta.get(p).toFixed(3)).join(" | ")} |`);
  out.push("");
  out.push("(o eixo completo dos 26 pisos por grade esta em outbox/tabelas/theta_por_grade.csv)");
  out.push("");
  out.push("| piso | f_obs | theta medio | delta | |delta| >= 0,10 | zeros por saturacao | zeros por medicao |");
  out.push("|--:|--:|--:|--:|:-:|--:|--:|");
  for (const c of curva) {
    out.push(`| ${c.p} | ${c.fObs === null ? "—" : c.fObs.toFixed(4)} | ${c.thetaMedia === null ? "—" : c.thetaMedia.toFixed(4)} | ${c.delta === null ? "—" : `${c.delta >= 0 ? "+" : ""}${c.delta.toFixed(4)}`} | ${c.delta === null ? "—" : (Math.abs(c.delta) >= 0.10 ? "LEGIVEL" : "indist. de zero")} | ${c.zeroSat} | ${c.zeroMed} |`);
  }
  out.push("");

  /* ------------------------------ CSVs ------------------------------ */
  fs.mkdirSync(TABELAS, { recursive: true });
  const csv1 = ["piso,contagem_literal,denominador_literal,degeneradas,contagem_nao_degenerada,denominador_nao_degenerado,saturadas,segundo_inadmissivel,contagem_b_literal,contagem_b_nao_degenerada,janelas_distintas,episodios,positivas_com_gargalo_misto,theta_media,theta_sigma,theta_min,theta_max,f_obs,delta,zeros_por_saturacao,zeros_por_medicao,admissivel_contiguo,admissivel_sufixo,admissivel_prefixo,grades_positivas"];
  for (const c of curva) {
    csv1.push([c.p, c.literal, 25, c.degeneradas, c.naoDegPos, c.naoDeg, c.saturadas, c.segundoInad, c.litB, c.ndB, c.janelas, c.episodios, c.mistas,
      c.thetaMedia === null ? "" : c.thetaMedia.toFixed(6), c.thetaSigma === null ? "" : c.thetaSigma.toFixed(6),
      c.thetaMin === null ? "" : c.thetaMin.toFixed(6), c.thetaMax === null ? "" : c.thetaMax.toFixed(6),
      c.fObs === null ? "" : c.fObs.toFixed(6), c.delta === null ? "" : c.delta.toFixed(6),
      c.zeroSat, c.zeroMed, c.contiguas, c.sufixos, c.prefixos, `"${c.posND.join(" ")}"`].join(","));
  }
  fs.writeFileSync(path.join(TABELAS, "curva_piso_c1.csv"), `${csv1.join("\n")}\n`, "utf8");

  const csv2 = ["grade,n_instantes,argmax_A,mediana_t_n_argmax,medN_10d_max_sobre_W,A_argmax,min_t_s_argmax,m_argmax,segundo,gargalo_misto,gargalos"];
  for (const r of res) {
    const pa = r.base.porW[r.base.argmax];
    csv2.push([r.nome, r.base.instantes.length, r.base.argmax, pa.medianaN, r.base.porW[10].medianaN,
      Number.isFinite(pa.A) ? pa.A.toFixed(6) : "", Math.min(...pa.s.filter((x) => x !== null && x > 0)), pa.m,
      r.base.segundo, r.base.gargaloMisto ? 1 : 0, `"${r.base.gargalos.join(" ")}"`].join(","));
  }
  fs.writeFileSync(path.join(TABELAS, "grades_medianas.csv"), `${csv2.join("\n")}\n`, "utf8");

  const csv3 = [`grade,${PISOS.map((p) => `p${p}`).join(",")}`];
  for (const r of res) csv3.push([r.nome, ...PISOS.map((p) => r.theta.get(p).toFixed(6))].join(","));
  fs.writeFileSync(path.join(TABELAS, "theta_por_grade.csv"), `${csv3.join("\n")}\n`, "utf8");

  const csv4 = [`grade,piso,admissiveis,corte,forma,argmax_admissivel_a,segundo_admissivel_a,argmax_admissivel_b,degenerada,saturada,theta`];
  for (const r of res) for (const p of PISOS) {
    const d = r.porPiso.get(p);
    const forma = d.degenerada ? "vazio" : (d.saturada ? "todos" : (d.sufixo ? "sufixo" : (d.prefixo ? "prefixo" : (d.contiguo ? "contiguo" : "nao_contiguo"))));
    csv4.push([r.nome, p, `"${d.admissiveis.join(" ")}"`, d.corte === null ? "" : d.corte, forma,
      d.argmaxAdmA ? 1 : 0, d.segundoAdmA ? 1 : 0, d.argmaxAdmB ? 1 : 0, d.degenerada ? 1 : 0, d.saturada ? 1 : 0,
      r.theta.get(p).toFixed(6)].join(","));
  }
  fs.writeFileSync(path.join(TABELAS, "grade_x_piso.csv"), `${csv4.join("\n")}\n`, "utf8");

  out.push("## 6. Artefatos tabulares gravados (allowlist de bundle/outbox/MANIFESTO.md)");
  out.push("");
  out.push("- `outbox/tabelas/curva_piso_c1.csv` — 26 linhas, uma por piso, com DENOMINADOR em toda linha;");
  out.push("- `outbox/tabelas/grades_medianas.csv` — 25 linhas: os numeros que determinam a curva;");
  out.push("- `outbox/tabelas/theta_por_grade.csv` — 25 x 26 thetas;");
  out.push("- `outbox/tabelas/grade_x_piso.csv` — 650 linhas, o produto cartesiano completo.");
  out.push("");

  process.stdout.write(`${out.join("\n")}\n`);
}

main();
