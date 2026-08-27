#!/usr/bin/env node
"use strict";
// T-116 — o argmax de A cai alguma vez num W que C1 reprova, nas 25 grades de T-114?
//
// Entrada UNICA: bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, nao escreve arquivo nenhum (so stdout).
//
// `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `mulberry32`,
// `embaralhar`, `G1`, `G2`, `G3`, `S`, `GRADES` e `DEFINIDOR` sao COPIA VERBATIM de
// medir-c2-selecao.js de T-114 (sha256 1a4f5859...), congelado neste bundle; `vazaoAsOf` e por
// sua vez copia verbatim de replay.js de T-106 (sha256 dd7b0433...). O que e NOVO aqui, e so
// isto: a mediana de n por W, o criterio C1, a ordenacao por A (cheia e arredondada), a forma
// do conjunto admissivel, e o N1 sobre A.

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
    const medN = mediana(n);                        // NOVO — mediana sobre TODOS os instantes
    porW[w] = {
      w, n, cobertura, s,
      covMediana: mediana(cobertura.filter((x) => x !== null)),
      c2: mediana(cobertura.filter((x) => x !== null)) !== null && mediana(cobertura.filter((x) => x !== null)) <= 0.5,
      medianaN: medN,
      c1: medN !== null && medN >= PISO_C1,         // NOVO — o criterio sob teste
      guarda: q.m >= 3,                             // RES-T-106 sec. 1.4
      vacuo: n.some((x) => x === 0),                // OP-450
      ...a, ...q,
    };
  }

  const ordemA = ordenarPor(porW, "A");             // GOVERNANTE (pre-registro 1.5)
  const ordemAround = ordenarPor(porW, "Around");   // a forma publicada
  const admissiveis = GRADE_W.filter((w) => porW[w].c1);
  const idx = (w) => GRADE_W.indexOf(w);
  // forma do conjunto admissivel: contiguo? sufixo? prefixo?
  const indices = admissiveis.map(idx);
  const contiguo = indices.length === 0
    || indices.every((v, i) => i === 0 || v === indices[i - 1] + 1);
  const sufixo = indices.length > 0 && contiguo && indices.at(-1) === GRADE_W.length - 1;
  const prefixo = indices.length > 0 && contiguo && indices[0] === 0;
  const corte = admissiveis.length ? admissiveis[0] : null;   // MENOR admissivel
  // monotonia da mediana de n em W — verificada, nao suposta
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
    ordemA, ordemAround, admissiveis, corte, contiguo, sufixo, prefixo,
    monoMedN, monoNInstante,
    argmax: ordemA[0] ?? null, segundo: ordemA[1] ?? null,
    argmaxRound: ordemAround[0] ?? null, segundoRound: ordemAround[1] ?? null,
    degenerada: admissiveis.length === 0,
    saturada: admissiveis.length === GRADE_W.length,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c1));
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) q[GRADE_W[i]] = calcularA(perm.map((l) => l[i]));
    const ordem = ordenarPor(q, "A");
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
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
  // NOVO — as 14 celulas de C1, de RES-T-106 secao 3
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
  out.push("## 0. GROUND TRUTH — grade primaria, 68 celulas de T-114 + 14 celulas de C1");
  out.push("");
  out.push(`estados obtidos:    ${g.gargalos.join(" / ")}`);
  out.push(`estados publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  for (let i = 0; i < GT.estados.length; i += 1) cmp(`estado[${i}]`, GT.estados[i], g.gargalos[i]);
  out.push("| W (d) | n obtido | n publicado | cob.med. | pub | A obtido | pub | Q obtido | pub | m | pub | **medN** | **pub** | **C1** | **pub** |");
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
    out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${cov.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.Around} | ${GT.A[w]} | ${qq.toFixed(2)} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} | **${p.medianaN}** | **${GT.medN[w]}** | ${p.c1 ? "ok" : "ABAIXO"} | ${GT.c1[w] ? "ok" : "ABAIXO"} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); for (const d of detalhe) out.push(`- DIVERGE ${d}`); }
  out.push("");
  out.push(`admissivel por C1 na grade primaria: {${GRADE_W.filter((w) => g.porW[w].c1).join(", ")}} | contiguo: ${g.contiguo ? "SIM" : "NAO"} | sufixo: ${g.sufixo ? "SIM" : "NAO"} | prefixo: ${g.prefixo ? "SIM" : "NAO"}`);
  out.push(`argmax de A (cheia) = ${g.argmax} | segundo = ${g.segundo} | os dois admissiveis por C1: ${g.porW[g.argmax].c1 && g.porW[g.segundo].c1 ? "SIM" : "NAO"}`);
  out.push("");
  return falhas === 0;
}

/* ---------------------------------- main -------------------------------- */
function main() {
  const out = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push("# T-116 — saida bruta de medir-c1-selecao.js");
  out.push("");
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");

  const gtOk = verificarGroundTruth(cadeias, out);
  if (!gtOk) {
    out.push("GROUND TRUTH FALHOU — nenhum resultado abaixo vale (papel, secao 3).");
    process.stdout.write(`${out.join("\n")}\n`);
    process.exit(1);
  }

  // 1. conferencia das grades contra o conjunto definidor
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  let colisoes = 0;
  const colididos = [];
  for (const g of GRADES) for (const i of g.instantes) if (DEFINIDOR.has(i)) { colisoes += 1; colididos.push(`${g.nome}:${i}`); }
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados: ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes === 0 ? "NENHUMA" : colididos.join(", ")}`);
  out.push(`G2 contido em G3: ${G2.every((i) => G3.includes(i)) ? "SIM" : "NAO"} (declarado nas Instrucoes)`);
  out.push("");

  // 2. por grade
  out.push("## 2. Por grade");
  out.push("");
  const res = [];
  for (const g of GRADES) {
    const m = medirGrade(cadeias, g.instantes);
    const theta = n1(m, SEEDS);
    res.push({ nome: g.nome, m, theta });
    out.push(`### ${g.nome} — ${g.instantes.length} instantes: ${g.instantes[0]} .. ${g.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${m.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | mediana n | C1 (>=10) | s = media_recente_horas | m | guarda m>=3 | A cheia | A arred. | descartadas |");
    out.push("|--:|---|--:|:-:|---|--:|:-:|--:|--:|--:|");
    for (const w of GRADE_W) {
      const p = m.porW[w];
      const sTxt = p.s.map((x) => (x === null ? "—" : x)).join("/");
      const aTxt = p.A === null ? "—" : (Number.isFinite(p.A) ? p.A.toFixed(4) : "inf");
      out.push(`| ${w}${w === 0.5 ? " *" : ""} | ${p.n.join("/")} | ${p.medianaN} | ${p.c1 ? "ok" : "**reprova**"}${p.vacuo ? " [vacuo]" : ""} | ${sTxt} | ${p.m} | ${p.guarda ? "ok" : "reprova"} | ${aTxt} | ${p.Around === null ? "—" : p.Around} | ${p.descartadas} |`);
    }
    const pa = m.porW[m.argmax], ps = m.porW[m.segundo];
    out.push("");
    out.push(`ordem de A cheia (desc, empate: W menor): ${m.ordemA.join(" > ")}`);
    out.push(`ordem de A arredondada:                  ${m.ordemAround.join(" > ")}`);
    out.push(`argmax(cheia) = ${m.argmax} (indice ${GRADE_W.indexOf(m.argmax) + 1}/7) | segundo = ${m.segundo} | argmax(arred.) = ${m.argmaxRound} | segundo(arred.) = ${m.segundoRound}`);
    out.push(`DIVERGENCIA cheia x arredondada no argmax: ${m.argmax === m.argmaxRound ? "nao" : "**SIM**"} | no segundo: ${m.segundo === m.segundoRound ? "nao" : "**SIM**"}`);
    out.push(`admissiveis por C1: {${m.admissiveis.join(", ") || "VAZIO"}} | corte (menor admissivel) = ${m.corte === null ? "—" : m.corte} | contiguo: ${m.contiguo ? "SIM" : "**NAO**"} | sufixo: ${m.sufixo ? "SIM" : "NAO"} | prefixo: ${m.prefixo ? "SIM" : "NAO"}`);
    out.push(`argmax admissivel por C1 (a) PURO: ${pa ? (pa.c1 ? "SIM" : "**NAO**") : "—"} | segundo admissivel: ${ps ? (ps.c1 ? "SIM" : "**NAO**") : "—"}`);
    out.push(`argmax admissivel por C1+guarda (b): ${pa ? ((pa.c1 && pa.guarda) ? "SIM" : "**NAO**") : "—"}`);
    out.push(`N0 — mediana de n nao-decrescente em W: ${m.monoMedN ? "SIM" : "**NAO**"} | n nao-decrescente em W por instante: ${m.monoNInstante ? "SIM" : "**NAO**"} | corte a ESQUERDA do argmax: ${m.corte === null ? "—" : (GRADE_W.indexOf(m.corte) <= GRADE_W.indexOf(m.argmax) ? "SIM" : "NAO")}`);
    out.push(`grade degenerada (C1 reprova todos): ${m.degenerada ? "SIM" : "nao"} | saturada (C1 admite todos): ${m.saturada ? "SIM" : "nao"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }

  // 3. sintese
  out.push("## 3. Sintese das 25 grades");
  out.push("");
  out.push("| grade | argmax A | 2o | corte C1 | admiss. | forma | argmax adm.(a) | 2o adm.(a) | argmax adm.(b) | theta |");
  out.push("|---|--:|--:|--:|---|---|:-:|:-:|:-:|--:|");
  for (const r of res) {
    const m = r.m, pa = m.porW[m.argmax], ps = m.porW[m.segundo];
    const forma = m.degenerada ? "VAZIO" : (m.saturada ? "todos" : (m.contiguo ? (m.sufixo ? "sufixo" : (m.prefixo ? "prefixo" : "contiguo")) : "**NAO contiguo**"));
    out.push(`| ${r.nome} | ${m.argmax}${m.argmax === 0.5 ? " *" : ""} | ${m.segundo}${m.segundo === 0.5 ? " *" : ""} | ${m.corte === null ? "—" : m.corte} | {${m.admissiveis.join(",") || "-"}} | ${forma} | ${pa && pa.c1 ? "SIM" : "**NAO**"} | ${ps && ps.c1 ? "SIM" : "**NAO**"} | ${pa && pa.c1 && pa.guarda ? "SIM" : "**NAO**"} | ${r.theta.toFixed(3)} |`);
  }
  out.push("");

  const naoDeg = res.filter((r) => !r.m.degenerada);
  const argInad = naoDeg.filter((r) => !r.m.porW[r.m.argmax].c1);
  const segInad = naoDeg.filter((r) => !r.m.porW[r.m.segundo].c1);
  const argInadB = naoDeg.filter((r) => { const p = r.m.porW[r.m.argmax]; return !(p.c1 && p.guarda); });
  const litArgInad = res.filter((r) => !r.m.porW[r.m.argmax].c1);
  const thetas = naoDeg.map((r) => r.theta);
  const media = thetas.reduce((a, b) => a + b, 0) / thetas.length;
  const sigma = Math.sqrt(thetas.reduce((a, b) => a + (b - media) ** 2, 0) / thetas.length);
  const fObs = argInad.length / naoDeg.length;
  const delta = fObs - media;
  const pNenhuma = thetas.reduce((a, t) => a * (1 - t), 1);

  out.push("## 4. N0 — controle de estrutura, dedutivo");
  out.push("");
  out.push("| medida | resultado |");
  out.push("|---|---|");
  out.push(`| conjunto admissivel por C1 e CONTIGUO | **${res.filter((r) => r.m.contiguo).length} de ${res.length}** |`);
  out.push(`| conjunto admissivel por C1 e SUFIXO | **${res.filter((r) => r.m.sufixo).length} de ${res.length}** |`);
  out.push(`| conjunto admissivel por C1 e PREFIXO | **${res.filter((r) => r.m.prefixo).length} de ${res.length}** |`);
  out.push(`| mediana de n nao-decrescente em W | **${res.filter((r) => r.m.monoMedN).length} de ${res.length}** |`);
  out.push(`| n nao-decrescente em W, instante a instante | **${res.filter((r) => r.m.monoNInstante).length} de ${res.length}** |`);
  out.push(`| corte de C1 a ESQUERDA do argmax (por indice) | **${res.filter((r) => r.m.corte !== null && GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmax)).length} de ${res.length}** |`);
  out.push(`| grades degeneradas (C1 nao admite nenhum W) | **${res.length - naoDeg.length}** |`);
  out.push(`| grades saturadas (C1 admite os sete W) | **${res.filter((r) => r.m.saturada).length}** |`);
  out.push(`| divergencia argmax cheia x arredondada | **${res.filter((r) => r.m.argmax !== r.m.argmaxRound).length} de ${res.length}** |`);
  out.push("");

  out.push("## 5. Veredito do criterio de morte, e o delta que discrimina");
  out.push("");
  out.push(`argmax inadmissivel por C1 (a), nao-degeneradas: **${argInad.length} de ${naoDeg.length}** — ${argInad.map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`segundo inadmissivel por C1 (a), nao-degeneradas: **${segInad.length} de ${naoDeg.length}** — ${segInad.map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`argmax inadmissivel sob (b) C1+guarda: **${argInadB.length} de ${naoDeg.length}** — ${argInadB.map((r) => r.nome).join(", ") || "nenhuma"}`);
  out.push(`veredito LITERAL (25 grades, argmax inadmissivel em ${litArgInad.length}): ${litArgInad.length === 0 && res.every((r) => r.m.porW[r.m.segundo].c1) ? "DISPARA" : "NAO DISPARA"}`);
  out.push(`veredito NAO-DEGENERADO (GOVERNANTE): ${argInad.length === 0 && segInad.length === 0 ? "DISPARA" : "NAO DISPARA"}`);
  out.push("");
  out.push(`N1 — theta medio = ${media.toFixed(4)} | sigma = ${sigma.toFixed(4)} | min = ${Math.min(...thetas).toFixed(3)} (${naoDeg[thetas.indexOf(Math.min(...thetas))].nome}) | max = ${Math.max(...thetas).toFixed(3)} (${naoDeg[thetas.indexOf(Math.max(...thetas))].nome})`);
  out.push(`f_obs = ${argInad.length}/${naoDeg.length} = ${fObs.toFixed(4)}`);
  out.push(`**delta = f_obs - <theta> = ${delta.toFixed(4)}** | limiar de legibilidade pre-registrado: |delta| >= 0,10 -> ${Math.abs(delta) >= 0.10 ? "LEGIVEL" : "INDISTINGUIVEL DE ZERO"}`);
  out.push(`P(nenhuma grade inadmissivel | N1, independencia SUPOSTA e falsa) = ${pNenhuma.toExponential(4)}`);
  out.push(`P(pelo menos uma | N1, idem) = ${(1 - pNenhuma).toFixed(6)} — o criterio de sucesso e satisfeito por acaso nessa fracao das realizacoes`);
  out.push("");

  /* ------------------------------------------------------------------ *
   * 6. POST-HOC — NAO pre-registrado. Escrito DEPOIS de ver a secao 5.
   * Nenhum numero aqui e re-medicao: sao re-agregacoes das mesmas celulas
   * ja produzidas acima, e cada uma responde a uma pergunta que o
   * pre-registro nao fez. Marcado como post-hoc para que ninguem o leia
   * como confirmacao pre-registrada (papel, secao 7 e secao 10).
   * ------------------------------------------------------------------ */
  out.push("## 6. POST-HOC — re-agregacoes escritas DEPOIS de ver a secao 5");
  out.push("");

  // 6.a delta sem as grades saturadas, onde theta e zero POR CONSTRUCAO
  const naoSat = naoDeg.filter((r) => !r.m.saturada);
  const thetasNS = naoSat.map((r) => r.theta);
  const mediaNS = thetasNS.reduce((a, b) => a + b, 0) / thetasNS.length;
  const fObsNS = naoSat.filter((r) => !r.m.porW[r.m.argmax].c1).length / naoSat.length;
  out.push(`6.a — sem as ${naoDeg.length - naoSat.length} grades SATURADAS (theta = 0 por construcao: nao ha W reprovado onde o argmax pudesse cair):`);
  out.push(`      grades = ${naoSat.length} | <theta> = ${mediaNS.toFixed(4)} | f_obs = ${fObsNS.toFixed(4)} | delta = ${(fObsNS - mediaNS).toFixed(4)}`);
  out.push("");

  // 6.b vacuidade: C1 admite W com n = 0 em algum instante (analogo de OP-450, que mede C2)
  let vacuos = 0; const vacuosLista = [];
  for (const r of res) for (const w of GRADE_W) {
    const p = r.m.porW[w];
    if (p.c1 && p.vacuo) { vacuos += 1; vacuosLista.push(`${r.nome}:W=${w}(n=${p.n.join("/")})`); }
  }
  out.push(`6.b — pares (grade, W) em que C1 ADMITE um W com n = 0 em algum instante: **${vacuos}**`);
  out.push(`      grades afetadas: ${new Set(vacuosLista.map((x) => x.split(":")[0])).size} de ${res.length}`);
  out.push(`      lista: ${vacuosLista.join(" | ")}`);
  out.push("");

  // 6.c celulas exatamente no piso
  const noPiso = [];
  for (const r of res) for (const w of GRADE_W) if (r.m.porW[w].medianaN === PISO_C1) noPiso.push(`${r.nome}:W=${w}`);
  out.push(`6.c — pares (grade, W) com mediana de n EXATAMENTE no piso 10: **${noPiso.length}** — ${noPiso.join(", ") || "nenhum"}`);
  out.push("");

  // 6.d sobreposicao com o resultado de C2 publicado em RES-T-114 secao 3.1
  const C2_POSITIVAS = ["S19", "S20"];   // RES-T-114 secao 3.1, argmax de Q inadmissivel por C2
  const c1Pos = argInad.map((r) => r.nome);
  const inter = C2_POSITIVAS.filter((x) => c1Pos.includes(x));
  out.push(`6.d — grades em que o argmax e inadmissivel por C2 (RES-T-114 sec. 3.1): ${C2_POSITIVAS.join(", ")}`);
  out.push(`      grades em que o argmax e inadmissivel por C1 (aqui): ${c1Pos.join(", ")}`);
  out.push(`      **intersecao: ${inter.join(", ") || "VAZIA"}**`);
  out.push(`      estado de S19/S20 sob C1: ${C2_POSITIVAS.map((n) => `${n}=${res.find((r) => r.nome === n).m.saturada ? "SATURADA" : "nao saturada"}`).join(", ")}`);
  out.push("");

  process.stdout.write(`${out.join("\n")}\n`);
}

main();
