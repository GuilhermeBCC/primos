#!/usr/bin/env node
"use strict";
// T-117 — onde a inadmissibilidade do argmax de S19 atravessa 0,50?
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, e escreve so em stdout.
//
// NUCLEO DE MEDICAO COPIADO VERBATIM de DUAS fontes congeladas:
//   (1) `COD-T-114` = bundle/arquivos/research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js
//       sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452
//       -> HORA, DIA, TERMINAIS, horas, mediana, GRADE_W, vazaoAsOf, quantil7, calcularQ,
//          ordenar, iso, G1, G2, G3, S, GRADES, DEFINIDOR, mulberry32, embaralhar, medirGrade,
//          n1, GT, verificarGroundTruth
//   (2) `COD-T-115` = bundle/arquivos/research/tarefas/T-115/outbox/codigo/perturbar-argmax.js
//       sha256 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f
//       -> perturbar, fracao, estat, medirBlocos, carregarCadeiaCongelada, saidaNaoPerturbada,
//          extrairDeclaracao, conferirVerbatim, NOMES_VERBATIM, SEEDS_POR_BLOCO, BLOCOS
//
// A verbatimidade NAO e afirmada, e CONFERIDA contra as DUAS fontes: `conferirVerbatim` (de
// COD-T-115, ela mesma verbatim) confere as 19 declaracoes de COD-T-114, e `conferirVerbatim115`
// (NOVA) confere as 6 de COD-T-115 que o extrator consegue fechar. As demais sao escalares de
// uma linha ou tem parenteses dentro de literal de string, e o extrator nao as fecha: o
// programa MEDE e imprime esse fato em vez de afirma-lo.
//
// O que e NOVO em T-117, e so isto: ESCADA, ESCADA_T115, QUANTUM, DESLOC_CSEED, BISSECCOES,
// medirBlocosDesloc, limiteIntervalo, guardiaForcado, diagnosticoPorW, refinar, lerMedicaoT115
// e a secao de relatorio.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const ARQ = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox");
const ARQ115 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-115", "outbox");
const CADEIA_CSV = path.join(ARQ, "tabelas", "cadeia_congelada.csv");
const MEDICAO_TXT = path.join(ARQ, "tabelas", "medicao.txt");
const COD_T114 = path.join(ARQ, "codigo", "medir-c2-selecao.js");
const COD_T115 = path.join(ARQ115, "codigo", "perturbar-argmax.js");
const MED_T115 = path.join(ARQ115, "tabelas", "medicao.txt");

const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const SHA_MEDICAO = "22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964";
const SHA_COD = "1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452";
const SHA_COD115 = "3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f";
const SHA_MED115 = "43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2";

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM (1) — de COD-T-114, que por sua vez o traz verbatim de
 * replay.js de T-106 (sha256 dd7b0433... declarado la)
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

function ordenar(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}

const iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");

const G1 = [
  "2026-08-25T06:00:00Z", "2026-08-25T12:00:00Z", "2026-08-25T18:00:00Z",
  "2026-08-26T00:00:00Z", "2026-08-26T06:00:00Z", "2026-08-26T12:00:00Z",
];
const G2 = ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T15:00:00Z`);
const G3 = (() => {
  const out = [];
  for (let t = Date.parse("2026-08-20T03:00:00Z"); t <= Date.parse("2026-08-26T09:00:00Z"); t += 6 * HORA) {
    out.push(iso(t));
  }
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

function medirGrade(cadeias, instantes) {
  const saidas = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  const gargalos = saidas.map((x) => x.gargalo);
  const porW = {};
  for (const w of GRADE_W) {
    const cel = gargalos.map((g) => (g ? g.janela[w] : { n: 0, cobertura: null, media_recente_horas: null }));
    const n = cel.map((c) => c.n);
    const cobertura = cel.map((c) => c.cobertura);
    const s = cel.map((c) => c.media_recente_horas);
    const covMed = mediana(cobertura.filter((x) => x !== null));
    const q = calcularQ(s);
    const validos = s.filter((x) => x !== null && x > 0);
    porW[w] = {
      w, n, cobertura, s, covMediana: covMed,
      c2: covMed !== null && covMed <= 0.5,
      guarda: q.m >= 3,             // RES-T-106 sec. 1.4: m < 3 => W inadmissivel
      vacuo: n.some((x) => x === 0), // OP-450: admitido com n = 0 em algum instante
      A: validos.length ? Math.round((Math.max(...validos) / Math.min(...validos)) * 10) / 10 : null,
      ...q,
    };
  }
  const ordem = ordenar(porW);
  const admissiveis = GRADE_W.filter((w) => porW[w].c2);
  const corte = admissiveis.length ? admissiveis[admissiveis.length - 1] : null;
  // N0: prefixo? monotonia da cobertura em W, por instante e na mediana.
  const prefixo = admissiveis.length === 0
    || GRADE_W.slice(0, admissiveis.length).every((w, i) => w === admissiveis[i]);
  let monoInstante = true;
  for (let t = 0; t < instantes.length; t += 1) {
    for (let i = 1; i < GRADE_W.length; i += 1) {
      const a = porW[GRADE_W[i - 1]].cobertura[t];
      const b = porW[GRADE_W[i]].cobertura[t];
      if (a !== null && b !== null && b < a) monoInstante = false;
    }
  }
  let monoMediana = true;
  for (let i = 1; i < GRADE_W.length; i += 1) {
    const a = porW[GRADE_W[i - 1]].covMediana;
    const b = porW[GRADE_W[i]].covMediana;
    if (a !== null && b !== null && b < a) monoMediana = false;
  }
  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW, ordem,
    admissiveis, corte, prefixo, monoInstante, monoMediana,
    argmax: ordem[0] ?? null,
    segundo: ordem[1] ?? null,
    degenerada: admissiveis.length === 0,
  };
}

function n1(grade, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  // matriz [instante][indice de W] dos s, nulos inclusive (preserva a marginal por instante)
  const M = instantes.map((_, t) => GRADE_W.map((w) => porW[w].s[t]));
  let acertos = 0;
  for (let seed = 1; seed <= seeds; seed += 1) {
    const rnd = mulberry32(seed);
    const perm = M.map((linha) => embaralhar(linha, rnd));
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(perm.map((linha) => linha[i]));
    }
    const ordem = ordenar(q);
    if (ordem.length && reprovados.has(ordem[0])) acertos += 1;
  }
  return acertos / seeds;
}

const GT = {
  instantes: ["20", "21", "22", "23", "24"].map((d) => `2026-08-${d}T12:00:00Z`),
  estados: ["criada", "criada", "criada", "contexto_pendente", "contexto_pendente"],
  n: { 0.5: [6, 6, 0, 0, 0], 1: [9, 14, 6, 0, 0], 2: [18, 23, 20, 6, 0], 3: [28, 32, 29, 21, 6], 5: [36, 47, 48, 44, 36], 7: [56, 69, 56, 54, 50], 10: [77, 91, 88, 77, 76] },
  cov: { 0.5: 0.000, 1: 0.059, 2: 0.198, 3: 0.287, 5: 0.450, 7: 0.554, 10: 0.871 },
  A: { 0.5: 3.2, 1: 2.7, 2: 8.2, 3: 9.1, 5: 1.8, 7: 2.0, 10: 2.5 },
  Q: { 0.5: 1.71, 1: 1.74, 2: 3.75, 3: 3.13, 5: 1.07, 7: 1.60, 10: 2.15 },
  m: { 0.5: 2, 1: 3, 2: 4, 3: 5, 5: 5, 7: 5, 10: 5 },
};

function verificarGroundTruth(cadeias, out) {
  const g = medirGrade(cadeias, GT.instantes);
  let ok = 0; let falhas = 0; const detalhe = [];
  const cmp = (rotulo, esperado, obtido) => {
    const bate = esperado === obtido;
    if (bate) ok += 1; else { falhas += 1; detalhe.push(`${rotulo}: esperado ${esperado}, obtido ${obtido}`); }
  };
  GT.estados.forEach((e, i) => cmp(`estado[${i}]`, e, g.gargalos[i]));
  for (const w of GRADE_W) {
    GT.n[w].forEach((e, i) => cmp(`n(${w})[${i}]`, e, g.porW[w].n[i]));
    cmp(`cov(${w})`, GT.cov[w].toFixed(3), g.porW[w].covMediana === null ? "-" : g.porW[w].covMediana.toFixed(3));
    cmp(`A(${w})`, GT.A[w], g.porW[w].A);
    cmp(`Q(${w})`, GT.Q[w].toFixed(2), Number.isFinite(g.porW[w].Q) ? g.porW[w].Q.toFixed(2) : String(g.porW[w].Q));
    cmp(`m(${w})`, GT.m[w], g.porW[w].m);
  }
  out.push("## 0. GROUND TRUTH — grade primaria ja publicada, celula a celula");
  out.push("");
  out.push(`estados por instante obtidos: ${g.gargalos.join(" / ")}`);
  out.push(`estados por instante publicados: ${GT.estados.join(" / ")}`);
  out.push("");
  out.push("| W (d) | n por instante (obtido) | n publicado | cob. med. obtida | publicada | A obtido | publicado | Q obtido | publicado | m obtido | publicado |");
  out.push("|--:|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const p = g.porW[w];
    out.push(`| ${w} | ${p.n.join("/")} | ${GT.n[w].join("/")} | ${p.covMediana.toFixed(3)} | ${GT.cov[w].toFixed(3)} | ${p.A} | ${GT.A[w]} | ${Number.isFinite(p.Q) ? p.Q.toFixed(2) : p.Q} | ${GT.Q[w].toFixed(2)} | ${p.m} | ${GT.m[w]} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: ${ok + falhas} | iguais: ${ok} | divergentes: ${falhas}**`);
  if (falhas) { out.push(""); out.push("DIVERGENCIAS:"); for (const d of detalhe) out.push(`- ${d}`); }
  out.push("");
  return falhas === 0;
}
/* ------------------------- fim do bloco verbatim (1) ------------------------- */

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM (2) — de COD-T-115
 * ------------------------------------------------------------------ */
function carregarCadeiaCongelada() {
  const corpo = fs.readFileSync(CADEIA_CSV, "utf8");
  const sha = crypto.createHash("sha256").update(corpo).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 da cadeia diverge: ${sha}`);
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) {
    const [id, at, destino] = l.split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return { cadeias: [...porId.values()], sha, bytes: Buffer.byteLength(corpo), linhas: corpo.trim().split("\n").length };
}

function extrairDeclaracao(fonte, nome) {
  const padroes = [
    new RegExp(`^function ${nome}\\(`, "m"),
    new RegExp(`^const ${nome} = `, "m"),
    new RegExp(`^const ${nome} =$`, "m"),
  ];
  let inicio = -1;
  for (const p of padroes) { const m = fonte.match(p); if (m) { inicio = m.index; break; } }
  if (inicio < 0) return null;
  // Fecha no primeiro ponto em que chaves, parenteses e colchetes voltam a zero e a linha
  // termina — suficiente porque nenhuma das declaracoes copiadas tem string com chave solta.
  let ch = 0, pa = 0, co = 0, i = inicio, viuAbertura = false;
  for (; i < fonte.length; i += 1) {
    const c = fonte[i];
    if (c === "{") { ch += 1; viuAbertura = true; }
    else if (c === "}") ch -= 1;
    else if (c === "(") { pa += 1; viuAbertura = true; }
    else if (c === ")") pa -= 1;
    else if (c === "[") { co += 1; viuAbertura = true; }
    else if (c === "]") co -= 1;
    else if (c === "\n" && viuAbertura && ch === 0 && pa === 0 && co === 0) break;
  }
  return fonte.slice(inicio, i);
}

const NOMES_VERBATIM = [
  "horas", "mediana", "GRADE_W", "vazaoAsOf", "quantil7", "calcularQ", "ordenar", "iso",
  "G1", "G2", "G3", "GRADES", "DEFINIDOR", "mulberry32", "embaralhar", "medirGrade", "n1",
  "GT", "verificarGroundTruth",
];

function conferirVerbatim(out) {
  const deles = fs.readFileSync(COD_T114, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1. VERBATIMIDADE — o nucleo copiado e igual ao de COD-T-114, medido e nao afirmado");
  out.push("");
  out.push(`COD-T-114: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD}: ${shaDeles === SHA_COD ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_VERBATIM) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Constantes escalares (HORA, DIA, TERMINAIS, S) nao entram na conferencia automatica:");
  out.push("sao uma linha cada e estao no bloco verbatim, conferiveis a vista.");
  out.push("");
  return shaDeles === SHA_COD && diferentes.length === 0;
}

const AMPLITUDES = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20];
const AMPL_GOVERNANTE = 0.05;
const AMPL_SAT = 1000;
const SEEDS_POR_BLOCO = 200;
const BLOCOS = 20;

// Sorteia a matriz perturbada [instante][indice de W].
// modelo "M1": um sorteio independente por celula com s != null.
// modelo "M2": dentro de cada instante, os W com o mesmo n >= 1 compartilham um sorteio.
// Celulas com s === null nao sao perturbadas e NAO consomem sorteio, nos dois modelos.
function perturbar(porW, nInstantes, amplitude, modelo, rnd) {
  const M = [];
  for (let t = 0; t < nInstantes; t += 1) {
    const linha = [];
    const porN = new Map();
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const w = GRADE_W[i];
      const s = porW[w].s[t];
      if (s === null || s === undefined) { linha.push(null); continue; }
      let u;
      if (modelo === "M2") {
        const chave = porW[w].n[t];
        if (porN.has(chave)) u = porN.get(chave);
        else { u = (rnd() - 0.5) * 2 * amplitude; porN.set(chave, u); }
      } else {
        u = (rnd() - 0.5) * 2 * amplitude;
      }
      linha.push(s + u);
    }
    M.push(linha);
  }
  return M;
}

// Uma passada de `seeds` sorteios. Devolve as contagens que a secao 1.3 item 7 pre-registra.
function fracao(grade, amplitude, modelo, seedInicial, seeds) {
  const { instantes, porW } = grade;
  const reprovados = new Set(GRADE_W.filter((w) => !porW[w].c2));
  let inadmissivel = 0, igual10 = 0, p25neg = 0, p25zero = 0;
  const argmaxHist = new Map();
  const q10 = [];
  for (let k = 0; k < seeds; k += 1) {
    const seed = seedInicial + k;
    const rnd = mulberry32(seed);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    const q = {};
    for (let i = 0; i < GRADE_W.length; i += 1) {
      q[GRADE_W[i]] = calcularQ(M.map((linha) => linha[i]));
      if (q[GRADE_W[i]].p25 !== null && q[GRADE_W[i]].p25 < 0) p25neg += 1;
      if (q[GRADE_W[i]].p25 === 0) p25zero += 1;
    }
    if (Number.isFinite(q[10].Q)) q10.push(q[10].Q);
    const ordem = ordenar(q);
    const arg = ordem.length ? ordem[0] : null;
    argmaxHist.set(arg, (argmaxHist.get(arg) || 0) + 1);
    if (arg !== null && reprovados.has(arg)) inadmissivel += 1;
    if (arg === 10) igual10 += 1;
  }
  return { seeds, inadmissivel, igual10, p25neg, p25zero, argmaxHist, q10 };
}

function estat(v) {
  if (!v.length) return { media: null, sigma: null, min: null, max: null };
  const media = v.reduce((a, b) => a + b, 0) / v.length;
  const sigma = Math.sqrt(v.reduce((a, b) => a + (b - media) ** 2, 0) / v.length);
  return { media, sigma, min: Math.min(...v), max: Math.max(...v) };
}

// Roda os 20 blocos de 200 e agrega. `<theta> +/- sigma`, min e max sao sobre os BLOCOS, que e
// a unidade que o papel secao 4 pede para dado simulado.
function medirBlocos(grade, amplitude, modelo) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map(); const q10 = [];
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO);
    porBloco.push(r.inadmissivel / r.seeds);
    inadTotal += r.inadmissivel; dezTotal += r.igual10; n += r.seeds;
    p25neg += r.p25neg; p25zero += r.p25zero;
    for (const [k, v] of r.argmaxHist) hist.set(k, (hist.get(k) || 0) + v);
    for (const x of r.q10) q10.push(x);
  }
  return {
    amplitude, modelo, n,
    fracaoInadmissivel: inadTotal / n,
    fracaoArgmax10: dezTotal / n,
    blocos: estat(porBloco), porBloco,
    p25neg, p25zero, hist, q10: estat(q10),
  };
}

// Ground truth de nivel 3: reproduz a saida integral de COD-T-114 e compara com MED-T-114.
function saidaNaoPerturbada(cadeias) {
  const out = [];
  out.push("# T-114 — saida bruta de medir-c2-selecao.js");
  out.push("");
  out.push(`cadeia congelada: 1296 linhas, 57505 B, ${cadeias.length} tarefas, sha256 ${SHA_CADEIA} (CONFERIDO contra o valor das Instrucoes)`);
  out.push("");
  verificarGroundTruth(cadeias, out);
  const colisoes = [];
  for (const gr of GRADES) for (const t of gr.instantes) if (DEFINIDOR.has(t)) colisoes.push(`${gr.nome}:${t}`);
  out.push("## 1. Conferencia das grades contra o conjunto definidor");
  out.push("");
  out.push(`grades: ${GRADES.length} | G1 ${G1.length} | G2 ${G2.length} | G3 ${G3.length} | S1..S${S.length} de 5 cada`);
  out.push(`instantes definidores testados (grade primaria + secundaria): ${DEFINIDOR.size}`);
  out.push(`colisoes: ${colisoes.length ? colisoes.join(", ") : "NENHUMA"}`);
  out.push(`G2 contido em G3: ${G2.every((t) => G3.includes(t)) ? "SIM (declarado nas Instrucoes)" : "NAO"}`);
  out.push("");
  const SEEDS = 200;
  out.push("## 2. Por grade");
  out.push("");
  const medidas = new Map();
  for (const gr of GRADES) {
    const g = medirGrade(cadeias, gr.instantes);
    medidas.set(gr.nome, g);
    const theta = n1(g, SEEDS);
    const iArg = GRADE_W.indexOf(g.argmax);
    const iCorte = g.corte === null ? -1 : GRADE_W.indexOf(g.corte);
    out.push(`### ${gr.nome} — ${gr.instantes.length} instantes: ${gr.instantes[0]} .. ${gr.instantes.at(-1)}`);
    out.push("");
    out.push(`gargalo por instante: ${g.gargalos.join(" / ")}`);
    out.push("");
    out.push("| W (d) | n por instante | s = media_recente_horas | m | cob. mediana | C2 | guarda m>=3 | Q | A |");
    out.push("|--:|---|---|--:|--:|:-:|:-:|--:|--:|");
    for (const w of GRADE_W) {
      const p = g.porW[w];
      const marca = w === 0.5 ? " *" : "";
      const vac = p.vacuo && p.c2 ? " [vacuo]" : "";
      out.push(`| ${w}${marca} | ${p.n.join("/")} | ${p.s.map((x) => (x === null ? "—" : x)).join("/")} | ${p.m} | ${p.covMediana === null ? "—" : p.covMediana.toFixed(3)} | ${p.c2 ? "ok" : "reprova"}${vac} | ${p.guarda ? "ok" : "reprova"} | ${p.Q === null ? "—" : (Number.isFinite(p.Q) ? p.Q.toFixed(2) : "INF")} | ${p.A === null ? "—" : p.A} |`);
    }
    out.push("");
    out.push(`ordem de Q (desc, empate: W menor): ${g.ordem.join(" > ")}`);
    out.push(`argmax = ${g.argmax} (indice ${iArg + 1}/7) | segundo = ${g.segundo} | corte de C2 = ${g.corte === null ? "NENHUM (degenerada)" : `${g.corte} (indice ${iCorte + 1}/7)`}`);
    out.push(`argmax admissivel por C2 (a): ${g.argmax === null ? "—" : (g.porW[g.argmax].c2 ? "SIM" : "NAO")} | segundo admissivel: ${g.segundo === null ? "—" : (g.porW[g.segundo].c2 ? "SIM" : "NAO")}`);
    out.push(`argmax admissivel por C2+guarda (b): ${g.argmax === null ? "—" : ((g.porW[g.argmax].c2 && g.porW[g.argmax].guarda) ? "SIM" : "NAO")}`);
    out.push(`N0 — admissivel e prefixo: ${g.prefixo ? "SIM" : "NAO"} | cobertura monotona em W por instante: ${g.monoInstante ? "SIM" : "NAO"} | na mediana: ${g.monoMediana ? "SIM" : "NAO"} | corte a direita do argmax: ${iCorte >= iArg ? "SIM" : "NAO"}`);
    out.push(`N1 — theta (${SEEDS} seeds) = ${theta.toFixed(3)}`);
    out.push("");
  }
  return { linhas: out, medidas };
}
/* ------------------------- fim do bloco verbatim (2) ------------------------- */

/* ------------------------------ NOVO em T-117 --------------------------- */
const ESCADA = [20, 40, 80, 160, 320, 640, 1280];   // A_k = 20 * 2^k, k = 0..6 — FECHADA
const ESCADA_T115 = AMPLITUDES;                      // os nove degraus ja publicados
const QUANTUM = 0.1;                                 // horas() = Math.round(ms/HORA*10)/10
const DESLOC_CSEED = 4000;                           // C-seed usa as seeds 4001..8000
const BISSECCOES = 4;                                // refinamento geometrico, fechado
const LIMIAR = 0.5;

const NOMES_VERBATIM_115 = [
  "perturbar", "fracao", "estat", "medirBlocos", "carregarCadeiaCongelada", "saidaNaoPerturbada",
];
// Copiadas verbatim mas NAO auditaveis pelo extrator: escalares de uma linha (o extrator nunca
// ve abertura e corre ate o fim do arquivo) e declaracoes com parentese dentro de literal de
// string (o contador de balanceamento nao sabe distinguir codigo de texto). O programa MEDE o
// que o extrator devolve para cada uma, em vez de afirmar que sao verbatim.
const NOMES_NAO_AUDITAVEIS = [
  "SEEDS_POR_BLOCO", "BLOCOS", "AMPLITUDES", "AMPL_GOVERNANTE", "AMPL_SAT",
  "extrairDeclaracao", "conferirVerbatim", "NOMES_VERBATIM",
];

function conferirVerbatim115(out) {
  const deles = fs.readFileSync(COD_T115, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1b. VERBATIMIDADE — contra COD-T-115, a segunda fonte");
  out.push("");
  out.push(`COD-T-115: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD115}: ${shaDeles === SHA_COD115 ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_VERBATIM_115) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM_115.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Copiadas verbatim e NAO auditaveis pelo extrator — o que ele devolve, medido:");
  for (const nome of NOMES_NAO_AUDITAVEIS) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    const la = a === null ? "null" : `${a.length} B`;
    const lb = b === null ? "null" : `${b.length} B`;
    out.push(`  ${nome}: fonte ${la} | copia ${lb} | iguais: ${a === b ? "sim" : "nao (o extrator nao fecha a declaracao — ver comentario no codigo)"}`);
  }
  out.push("");
  return shaDeles === SHA_COD115 && diferentes.length === 0;
}

// Identica a medirBlocos, exceto pelo deslocamento da seed inicial. Com desloc = 0 ela TEM de
// devolver exatamente o que medirBlocos devolve, e o programa confere isso (secao 7).
function medirBlocosDesloc(grade, amplitude, modelo, desloc) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map();
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, desloc + (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO);
    porBloco.push(r.inadmissivel / r.seeds);
    inadTotal += r.inadmissivel; dezTotal += r.igual10; n += r.seeds;
    p25neg += r.p25neg; p25zero += r.p25zero;
    for (const [k, v] of r.argmaxHist) hist.set(k, (hist.get(k) || 0) + v);
  }
  return {
    amplitude, modelo, n, desloc,
    fracaoInadmissivel: inadTotal / n,
    fracaoArgmax10: dezTotal / n,
    blocos: estat(porBloco), p25neg, p25zero, hist,
  };
}

// LIMITE DE ARITMETICA DE INTERVALO (RC-T-115 achado 1, reimplementado aqui).
// Sob perturbacao de amplitude A, cada s(W,t) nao nulo vive em [s-A, s+A]. Como quantil7 e
// monotono nao decrescente em cada valor da amostra:
//   P25 minimo possivel = P25(s) - A     P25 maximo possivel = P25(s) + A
//   P75 minimo possivel = P75(s) - A     P75 maximo possivel = P75(s) + A
// Logo, para Q = P75/P25 com o denominador ainda positivo:
//   Q minimo possivel = (P75 - A) / (P25 + A)
//   Q maximo possivel = (P75 + A) / (P25 - A), e +Infinity se P25 - A <= 0.
// Nao e cota de amostragem: e cota sobre TODAS as realizacoes possiveis do ruido.
function limiteIntervalo(porW, A) {
  const lim = {};
  for (const w of GRADE_W) {
    const p = porW[w];
    if (p.p25 === null || p.p75 === null) { lim[w] = { qMin: null, qMax: null }; continue; }
    const denMin = p.p25 - A;
    const qMin = (p.p75 - A) / (p.p25 + A);
    const qMax = denMin > 0 ? (p.p75 + A) / denMin : Infinity;
    lim[w] = { qMin, qMax, p25: p.p25, p75: p.p75 };
  }
  return lim;
}

// O argmax nao perturbado esta FORCADO em amplitude A se o Q minimo possivel dele exceder o Q
// maximo possivel de todo rival. Devolve tambem qual e o melhor rival, para bater com a tabela
// do achado 1 de RC-T-115.
function guardiaForcado(grade, A) {
  const alvo = grade.argmax;
  const lim = limiteIntervalo(grade.porW, A);
  let melhorRival = null; let qMaxRival = -Infinity;
  for (const w of GRADE_W) {
    if (w === alvo || lim[w].qMax === null) continue;
    if (lim[w].qMax > qMaxRival) { qMaxRival = lim[w].qMax; melhorRival = w; }
  }
  return { alvo, qMinAlvo: lim[alvo].qMin, melhorRival, qMaxRival, forcado: lim[alvo].qMin > qMaxRival };
}

// Diagnostico por W: quantas das `seeds` seeds poem cada W em cada um dos quatro regimes de
// calcularQ deduzidos na secao 1.4 do pre-registro. Usa exatamente as mesmas seeds da escada.
function diagnosticoPorW(grade, amplitude, modelo, desloc = 0) {
  const { instantes, porW } = grade;
  const reg = {};
  for (const w of GRADE_W) reg[w] = { pos: 0, meio: 0, neg: 0, zero: 0, nulo: 0 };
  const total = BLOCOS * SEEDS_POR_BLOCO;
  for (let k = 0; k < total; k += 1) {
    const rnd = mulberry32(desloc + k + 1);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    for (let i = 0; i < GRADE_W.length; i += 1) {
      const w = GRADE_W[i];
      const q = calcularQ(M.map((linha) => linha[i]));
      if (q.p25 === null) reg[w].nulo += 1;
      else if (q.p25 === 0) reg[w].zero += 1;
      else if (q.p25 > 0) reg[w].pos += 1;
      else if (q.p75 < 0) reg[w].meio += 1;   // p25 < p75 < 0  =>  Q em (0; 1]
      else reg[w].neg += 1;                    // p25 < 0 <= p75 =>  Q <= 0
    }
  }
  return { reg, total };
}

// Refinamento geometrico fechado: BISSECCOES passos dentro de [lo, hi].
function refinar(grade, lo, hi, modelo) {
  const passos = [];
  let a = lo, b = hi;
  for (let k = 1; k <= BISSECCOES; k += 1) {
    const meio = Math.sqrt(a * b);
    const r = medirBlocos(grade, meio, modelo);
    const abaixo = r.fracaoInadmissivel < LIMIAR;
    passos.push({ k, a, b, meio, f: r.fracaoInadmissivel, f10: r.fracaoArgmax10, abaixo, p25neg: r.p25neg });
    if (abaixo) b = meio; else a = meio;
  }
  return { passos, lo: a, hi: b };
}

// Le da saida bruta congelada de T-115 os numeros que o ground truth de nivel 5 tem de bater.
function lerMedicaoT115() {
  const bruto = fs.readFileSync(MED_T115, "utf8");
  const sha = crypto.createHash("sha256").update(bruto).digest("hex");
  const escada = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^\| (0\.05|0\.1|0\.2|0\.5|1|2|5|10|20) \| [\d.]+ \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| (\d+) \|$/);
    if (m) escada.set(Number(m[1]), { f19: m[2], f19_10: m[3], f20: m[4], f20_10: m[5], p25neg19: Number(m[6]) });
  }
  const csat = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^(S19|S20) amplitude 1000 h: inadmissivel ([\d.]+) .* \| argmax==10d ([\d.]+) \| P25<0 em (\d+) de (\d+) celulas-seed \| P25=0 em (\d+)/);
    if (m) csat.set(m[1], { f: m[2], f10: m[3], p25neg: Number(m[4]), den: Number(m[5]), p25zero: Number(m[6]) });
  }
  const czero = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^(S19|S20) (M1|M2) amplitude 0: inadmissivel ([\d.]+) \| argmax==10d ([\d.]+) \| n = (\d+)/);
    if (m) czero.set(`${m[1]}:${m[2]}`, { f: m[3], f10: m[4], n: Number(m[5]) });
  }
  return { sha, bytes: Buffer.byteLength(bruto), escada, csat, czero };
}

/* --------------------------------- main --------------------------------- */
function main() {
  const rel = [];
  const t0 = Date.now();
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  rel.push("# T-117 — saida bruta de medir-travessia.js");
  rel.push("");
  rel.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  rel.push("");

  const verbatimOk = conferirVerbatim(rel);
  const verbatim115Ok = conferirVerbatim115(rel);

  // ---------- ground truth nivel 4a: linha a linha contra MED-T-114 ----------
  const { linhas: reproduzido, medidas } = saidaNaoPerturbada(cadeias);
  const medicao = fs.readFileSync(MEDICAO_TXT, "utf8");
  const shaMed = crypto.createHash("sha256").update(medicao).digest("hex");
  const esperadas = medicao.replace(/\n$/, "").split("\n");
  const fim = esperadas.indexOf("## 3. Sintese");
  const alvo = fim >= 0 ? esperadas.slice(0, fim) : esperadas;
  const meu = reproduzido.slice();
  while (meu.length && meu[meu.length - 1] === "") meu.pop();
  const alvoT = alvo.slice(); while (alvoT.length && alvoT[alvoT.length - 1] === "") alvoT.pop();
  const divergentes = [];
  const maxL = Math.max(meu.length, alvoT.length);
  for (let i = 0; i < maxL; i += 1) {
    if (meu[i] !== alvoT[i]) divergentes.push(`linha ${i + 1}: obtido ${JSON.stringify(meu[i] ?? null)} | publicado ${JSON.stringify(alvoT[i] ?? null)}`);
  }
  rel.push("## 2. GROUND TRUTH NIVEL 4a — igualdade linha a linha contra MED-T-114");
  rel.push("");
  rel.push(`MED-T-114: ${Buffer.byteLength(medicao)} B, sha256 ${shaMed} (esperado ${SHA_MEDICAO}: ${shaMed === SHA_MEDICAO ? "CONFERE" : "DIVERGE"})`);
  rel.push(`linhas comparadas: ${maxL} (secoes 0, 1 e 2 de MED-T-114; a secao 3 "Sintese" nao e reproduzida)`);
  rel.push(`linhas divergentes: ${divergentes.length}`);
  if (divergentes.length) { rel.push(""); for (const d of divergentes.slice(0, 60)) rel.push(`- ${d}`); }
  rel.push("");
  const gt4aOk = divergentes.length === 0;

  // ---------- ground truth nivel 4b: S19 e S20 celula a celula ----------
  const ALVO = ["S19", "S20"];
  const GT2 = {
    S19: { argmax: 10, segundo: 7, corte: 5, Q: [1.82, 1.52, 1.50, 1.16, 1.12, 1.07, 1.07], cov10: 0.688, cov7: 0.504 },
    S20: { argmax: 10, segundo: 7, corte: 5, Q: [1.40, 1.32, 1.31, 1.12, 1.06, 1.06, 1.00], cov10: 0.688, cov7: 0.542 },
  };
  rel.push("## 3. GROUND TRUTH NIVEL 4b — S19 e S20 contra RES-T-114 secao 3.2");
  rel.push("");
  let gt4bOk = true;
  for (const nome of ALVO) {
    const g = medidas.get(nome);
    const e = GT2[nome];
    const qOrd = g.ordem.map((w) => Number(g.porW[w].Q.toFixed(2)));
    const bate = g.argmax === e.argmax && g.segundo === e.segundo && g.corte === e.corte
      && JSON.stringify(qOrd) === JSON.stringify(e.Q)
      && Number(g.porW[10].covMediana.toFixed(3)) === e.cov10
      && Number(g.porW[7].covMediana.toFixed(3)) === e.cov7;
    if (!bate) gt4bOk = false;
    rel.push(`${nome}: argmax ${g.argmax} (esp. ${e.argmax}) | segundo ${g.segundo} (esp. ${e.segundo}) | corte ${g.corte} (esp. ${e.corte}) | Q em ordem ${qOrd.map((x) => x.toFixed(2)).join(" / ")} (esp. ${e.Q.map((x) => x.toFixed(2)).join(" / ")}) | cob(10d) ${g.porW[10].covMediana.toFixed(3)} | cob(7d) ${g.porW[7].covMediana.toFixed(3)} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  const s20 = medidas.get("S20");
  const empate = s20.porW[1].Q === s20.porW[2].Q;
  rel.push(`S20 — empate EXATO de ponto flutuante entre W=1 e W=2: ${empate ? "SIM" : "NAO"} (Q(1) = ${s20.porW[1].Q}, Q(2) = ${s20.porW[2].Q})`);
  if (!empate) gt4bOk = false;
  rel.push("");
  rel.push("Quantis nao perturbados de S19 e S20, que alimentam o limite de intervalo da secao 5:");
  for (const nome of ALVO) {
    const g = medidas.get(nome);
    rel.push(`  ${nome}: ` + GRADE_W.map((w) => `W=${w} m=${g.porW[w].m} P25=${g.porW[w].p25} P75=${g.porW[w].p75}`).join(" | "));
  }
  rel.push("");

  // ---------- ground truth nivel 5: a escada publicada de T-115 ----------
  const pub = lerMedicaoT115();
  rel.push("## 4. GROUND TRUTH NIVEL 5 — a escada, C-zero e C-sat publicados em MED-T-115");
  rel.push("");
  rel.push(`MED-T-115: ${pub.bytes} B, sha256 ${pub.sha} (esperado ${SHA_MED115}: ${pub.sha === SHA_MED115 ? "CONFERE" : "DIVERGE"})`);
  rel.push(`degraus lidos da fonte: ${pub.escada.size} | linhas de C-zero: ${pub.czero.size} | linhas de C-sat: ${pub.csat.size}`);
  rel.push("");
  rel.push("| A (h) | S19 inadm. obtida/publicada | S19 argmax10 | S20 inadm. | S20 argmax10 | S19 P25<0 obtido/publicado | bate |");
  rel.push("|--:|---|---|---|---|---|:-:|");
  let gt5Ok = pub.sha === SHA_MED115 && pub.escada.size === 9 && pub.czero.size === 4 && pub.csat.size === 2;
  for (const A of ESCADA_T115) {
    const e = pub.escada.get(A);
    const r19 = medirBlocos(medidas.get("S19"), A, "M1");
    const r20 = medirBlocos(medidas.get("S20"), A, "M1");
    const o = {
      f19: r19.fracaoInadmissivel.toFixed(4), f19_10: r19.fracaoArgmax10.toFixed(4),
      f20: r20.fracaoInadmissivel.toFixed(4), f20_10: r20.fracaoArgmax10.toFixed(4),
      p25neg19: r19.p25neg,
    };
    const bate = e && o.f19 === e.f19 && o.f19_10 === e.f19_10 && o.f20 === e.f20
      && o.f20_10 === e.f20_10 && o.p25neg19 === e.p25neg19;
    if (!bate) gt5Ok = false;
    rel.push(`| ${A} | ${o.f19}/${e ? e.f19 : "—"} | ${o.f19_10}/${e ? e.f19_10 : "—"} | ${o.f20}/${e ? e.f20 : "—"} | ${o.f20_10}/${e ? e.f20_10 : "—"} | ${o.p25neg19}/${e ? e.p25neg19 : "—"} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const e = pub.czero.get(`${nome}:${modelo}`);
      const r = medirBlocos(medidas.get(nome), 0, modelo);
      const bate = e && r.fracaoInadmissivel.toFixed(6) === e.f && r.fracaoArgmax10.toFixed(6) === e.f10 && r.n === e.n;
      if (!bate) gt5Ok = false;
      rel.push(`C-zero ${nome} ${modelo}: inadmissivel ${r.fracaoInadmissivel.toFixed(6)}/${e ? e.f : "—"} | argmax10 ${r.fracaoArgmax10.toFixed(6)}/${e ? e.f10 : "—"} | n ${r.n}/${e ? e.n : "—"} => ${bate ? "BATE" : "DIVERGE"}`);
    }
  }
  const csatMedido = {};
  for (const nome of ALVO) {
    const e = pub.csat.get(nome);
    const r = medirBlocos(medidas.get(nome), AMPL_SAT, "M1");
    csatMedido[nome] = r;
    const bate = e && r.fracaoInadmissivel.toFixed(4) === e.f && r.fracaoArgmax10.toFixed(4) === e.f10
      && r.p25neg === e.p25neg && r.p25zero === e.p25zero && r.n * 7 === e.den;
    if (!bate) gt5Ok = false;
    const h = [...r.hist.entries()].sort((a, b) => Number(a[0]) - Number(b[0])).map(([w, c]) => `${w}:${(c / r.n).toFixed(3)}`).join(" ");
    rel.push(`C-sat ${nome} @1000h: inadmissivel ${r.fracaoInadmissivel.toFixed(4)}/${e ? e.f : "—"} | argmax10 ${r.fracaoArgmax10.toFixed(4)}/${e ? e.f10 : "—"} | P25<0 ${r.p25neg}/${e ? e.p25neg : "—"} de ${r.n * 7} | P25=0 ${r.p25zero}/${e ? e.p25zero : "—"} => ${bate ? "BATE" : "DIVERGE"}`);
    rel.push(`C-sat ${nome} — distribuicao do argmax: ${h}`);
  }
  rel.push("");

  // ---------- reproducao da tabela do achado 1 de RC-T-115 ----------
  rel.push("## 5. LIMITE DE ARITMETICA DE INTERVALO — reproducao da tabela de RC-T-115 achado 1");
  rel.push("");
  rel.push("Cota sobre TODAS as realizacoes do ruido, nao sobre amostra. Qmin(argmax) = (P75-A)/(P25+A);");
  rel.push("Qmax(rival) = (P75+A)/(P25-A), +Inf se P25-A <= 0. Reproduz a tabela do parecer, que foi");
  rel.push("obtida por implementacao independente (avaliacao em `vm` com main() neutralizado).");
  rel.push("");
  const RC115 = [
    { A: 0.05, g: "S19", qMin: "1.8145", qMax: "1.5255", forcado: true },
    { A: 0.05, g: "S20", qMin: "1.3978", qMax: "1.3280", forcado: true },
    { A: 0.1, g: "S19", qMin: "1.8043", qMax: "1.5323", forcado: true },
    { A: 0.1, g: "S20", qMin: "1.3911", qMax: "1.3333", forcado: true },
    { A: 0.2, g: "S19", qMin: "1.7842", qMax: "1.5459", forcado: true },
    { A: 0.2, g: "S20", qMin: "1.3778", qMax: "1.3440", forcado: true },
    { A: 0.5, g: "S19", qMin: "1.7254", qMax: "1.5879", forcado: true },
    { A: 0.5, g: "S20", qMin: "1.3388", qMax: "1.3767", forcado: false },
  ];
  rel.push("| A (h) | grade | Qmin(10d) obtido/publicado | Qmax(rival) obtido/publicado | rival | forcado obtido/publicado | bate |");
  rel.push("|--:|---|---|---|--:|---|:-:|");
  let rcOk = true;
  for (const linha of RC115) {
    const g = guardiaForcado(medidas.get(linha.g), linha.A);
    const bate = g.qMinAlvo.toFixed(4) === linha.qMin && g.qMaxRival.toFixed(4) === linha.qMax && g.forcado === linha.forcado;
    if (!bate) rcOk = false;
    rel.push(`| ${linha.A} | ${linha.g} | ${g.qMinAlvo.toFixed(4)}/${linha.qMin} | ${g.qMaxRival.toFixed(4)}/${linha.qMax} | ${g.melhorRival} | ${g.forcado ? "SIM" : "nao"}/${linha.forcado ? "SIM" : "nao"} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");
  rel.push(`reproducao do achado 1 de RC-T-115: ${rcOk ? "as 8 linhas batem" : "DIVERGE"}`);
  rel.push("");

  if (!(verbatimOk && verbatim115Ok && gt4aOk && gt4bOk && gt5Ok)) {
    rel.push("GROUND TRUTH FALHOU — nenhum resultado deste programa vale (papel, secao 3).");
    rel.push(`verbatim114 ${verbatimOk} | verbatim115 ${verbatim115Ok} | GT4a ${gt4aOk} | GT4b ${gt4bOk} | GT5 ${gt5Ok}`);
    rel.push("Abortando antes de qualquer degrau novo.");
    process.stdout.write(`${rel.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  // ---------- a escada de T-117 ----------
  rel.push("## 6. A ESCADA DE T-117 — sete degraus, razao 2, M1, 4.000 seeds cada");
  rel.push("");
  rel.push(`${BLOCOS} blocos de ${SEEDS_POR_BLOCO} seeds = ${BLOCOS * SEEDS_POR_BLOCO} por degrau e por grade; bloco b usa seeds (b-1)*${SEEDS_POR_BLOCO}+1 .. b*${SEEDS_POR_BLOCO}. Conjunto IDENTICO em todos os degraus (numeros aleatorios comuns).`);
  rel.push("");
  rel.push("| A (h) | x quantum | S19 inadm. | sigma bloco | min | max | S19 argmax10 | S20 inadm. | S20 argmax10 | S19 P25<0 /28000 | S19 P25=0 | forcado? |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|");
  const escada = [];
  for (const A of ESCADA) {
    const r19 = medirBlocos(medidas.get("S19"), A, "M1");
    const r20 = medirBlocos(medidas.get("S20"), A, "M1");
    const forc = guardiaForcado(medidas.get("S19"), A);
    escada.push({ A, r19, r20, forc });
    rel.push(`| ${A} | ${(A / QUANTUM).toFixed(0)} | ${r19.fracaoInadmissivel.toFixed(4)} | ${r19.blocos.sigma.toFixed(4)} | ${r19.blocos.min.toFixed(3)} | ${r19.blocos.max.toFixed(3)} | ${r19.fracaoArgmax10.toFixed(4)} | ${r20.fracaoInadmissivel.toFixed(4)} | ${r20.fracaoArgmax10.toFixed(4)} | ${r19.p25neg} | ${r19.p25zero} | ${forc.forcado ? "SIM" : "nao"} |`);
  }
  rel.push("");
  rel.push("Limite de intervalo em cada degrau (S19), que sustenta a coluna `forcado?`:");
  for (const A of ESCADA) {
    const g = guardiaForcado(medidas.get("S19"), A);
    rel.push(`  A=${A} h: Qmin(10d) = ${g.qMinAlvo.toFixed(4)} | Qmax(melhor rival, W=${g.melhorRival}) = ${g.qMaxRival === Infinity ? "+Inf" : g.qMaxRival.toFixed(4)} | forcado: ${g.forcado ? "SIM" : "NAO"}`);
  }
  rel.push("");
  rel.push("Distribuicao do argmax por degrau (S19), fracao sobre 4.000 seeds:");
  for (const e of escada) {
    const h = GRADE_W.map((w) => `${w}:${((e.r19.hist.get(w) || 0) / e.r19.n).toFixed(3)}`).join(" ");
    const nulo = e.r19.hist.get(null) || 0;
    rel.push(`  A=${e.A} h: ${h}${nulo ? ` | argmax nulo: ${nulo}` : ""}`);
  }
  rel.push("");

  // ---------- veredito sobre a escada ----------
  const abaixo = escada.filter((e) => e.r19.fracaoInadmissivel < LIMIAR);
  const primeiro = abaixo.length ? abaixo[0] : null;
  let naoCrescente = true; const subidas = [];
  for (let i = 1; i < escada.length; i += 1) {
    if (escada[i].r19.fracaoInadmissivel > escada[i - 1].r19.fracaoInadmissivel) {
      naoCrescente = false;
      subidas.push(`${escada[i - 1].A}h ${escada[i - 1].r19.fracaoInadmissivel.toFixed(4)} -> ${escada[i].A}h ${escada[i].r19.fracaoInadmissivel.toFixed(4)}`);
    }
  }
  let voltaAcima = null;
  if (primeiro) {
    const depois = escada.filter((e) => e.A > primeiro.A && e.r19.fracaoInadmissivel >= LIMIAR);
    voltaAcima = depois.length ? depois.map((e) => `${e.A}h ${e.r19.fracaoInadmissivel.toFixed(4)}`).join(", ") : null;
  }
  rel.push("## 7. A RESPOSTA — regra de leitura pre-registrada (secao 1.3 item 7 de RES-T-117)");
  rel.push("");
  rel.push(`degraus com f19 < 0,50: ${abaixo.length ? abaixo.map((e) => `${e.A}h (${e.r19.fracaoInadmissivel.toFixed(4)})`).join(", ") : "NENHUM"}`);
  rel.push(`A* (menor degrau abaixo de 0,50): ${primeiro ? `${primeiro.A} h` : "NAO EXISTE — o criterio de morte DISPARA"}`);
  if (primeiro) {
    rel.push(`intervalo que encerra a travessia: [${primeiro.A / 2}; ${primeiro.A}] h = [${(primeiro.A / 2 / QUANTUM).toFixed(0)}x; ${(primeiro.A / QUANTUM).toFixed(0)}x] o quantum de ${QUANTUM} h`);
    rel.push(`f19 nos extremos do intervalo: ${escada.find((e) => e.A === primeiro.A / 2) ? escada.find((e) => e.A === primeiro.A / 2).r19.fracaoInadmissivel.toFixed(4) : "(abaixo da escada)"} -> ${primeiro.r19.fracaoInadmissivel.toFixed(4)}`);
  }
  rel.push(`f19 nao crescente nos sete degraus: ${naoCrescente ? "SIM" : `NAO — subidas: ${subidas.join(" ; ")}`}`);
  rel.push(`f19 volta acima de 0,50 depois de A*: ${voltaAcima ? `SIM — ${voltaAcima}` : "nao"}`);
  rel.push("");

  // ---------- refinamento ----------
  let ref = null;
  if (primeiro) {
    rel.push("## 8. REFINAMENTO — 4 bisseccoes geometricas, secundario, nunca veredito");
    rel.push("");
    ref = refinar(medidas.get("S19"), primeiro.A / 2, primeiro.A, "M1");
    rel.push("| passo | [lo; hi] antes | ponto medido | f19 | argmax10 | abaixo de 0,50? | P25<0 |");
    rel.push("|--:|---|--:|--:|--:|:-:|--:|");
    for (const p of ref.passos) {
      rel.push(`| ${p.k} | [${p.a.toFixed(3)}; ${p.b.toFixed(3)}] | ${p.meio.toFixed(3)} | ${p.f.toFixed(4)} | ${p.f10.toFixed(4)} | ${p.abaixo ? "sim" : "nao"} | ${p.p25neg} |`);
    }
    const largura = ref.hi / ref.lo;
    rel.push("");
    rel.push(`intervalo refinado: [${ref.lo.toFixed(3)}; ${ref.hi.toFixed(3)}] h = [${(ref.lo / QUANTUM).toFixed(1)}x; ${(ref.hi / QUANTUM).toFixed(1)}x] o quantum | largura ${largura.toFixed(4)} (${((largura - 1) * 100).toFixed(2)}%)`);
    const erroBin = Math.sqrt(0.25 / (BLOCOS * SEEDS_POR_BLOCO));
    rel.push(`erro binomial com ${BLOCOS * SEEDS_POR_BLOCO} sorteios em p=0,5: ${erroBin.toFixed(4)}`);
    const abaixoDoRuido = ref.passos.filter((p, i) => i > 0 && Math.abs(p.f - ref.passos[i - 1].f) < erroBin);
    rel.push(`passos em que |delta f19| ficou abaixo do erro binomial: ${abaixoDoRuido.length ? abaixoDoRuido.map((p) => p.k).join(", ") : "nenhum"}`);
    rel.push("");
  }

  // ---------- C-seed ----------
  rel.push("## 9. C-seed — a escada inteira sobre um conjunto de seeds DISJUNTO (4.001..8.000)");
  rel.push("");
  const identidade = medirBlocosDesloc(medidas.get("S19"), 20, "M1", 0);
  const referencia = escada[0].r19;
  const identidadeOk = identidade.fracaoInadmissivel === referencia.fracaoInadmissivel
    && identidade.fracaoArgmax10 === referencia.fracaoArgmax10 && identidade.p25neg === referencia.p25neg;
  rel.push(`conferencia de identidade (medirBlocosDesloc com desloc=0 vs medirBlocos, A=20 h): ${identidadeOk ? "IDENTICO" : "DIVERGE"} (${identidade.fracaoInadmissivel.toFixed(6)} vs ${referencia.fracaoInadmissivel.toFixed(6)})`);
  rel.push("");
  rel.push("| A (h) | f19 seeds 1..4000 | f19 seeds 4001..8000 | delta | abaixo de 0,50 (bloco 2)? |");
  rel.push("|--:|--:|--:|--:|:-:|");
  const escadaC = [];
  for (const e of escada) {
    const r = medirBlocosDesloc(medidas.get("S19"), e.A, "M1", DESLOC_CSEED);
    escadaC.push({ A: e.A, f: r.fracaoInadmissivel });
    rel.push(`| ${e.A} | ${e.r19.fracaoInadmissivel.toFixed(4)} | ${r.fracaoInadmissivel.toFixed(4)} | ${(r.fracaoInadmissivel - e.r19.fracaoInadmissivel >= 0 ? "+" : "") + (r.fracaoInadmissivel - e.r19.fracaoInadmissivel).toFixed(4)} | ${r.fracaoInadmissivel < LIMIAR ? "sim" : "nao"} |`);
  }
  const abaixoC = escadaC.filter((e) => e.f < LIMIAR);
  const primeiroC = abaixoC.length ? abaixoC[0] : null;
  const cseedOk = identidadeOk && ((primeiro === null && primeiroC === null) || (primeiro && primeiroC && primeiro.A === primeiroC.A));
  rel.push("");
  rel.push(`A* no conjunto disjunto: ${primeiroC ? `${primeiroC.A} h` : "NAO EXISTE"} | A* no conjunto principal: ${primeiro ? `${primeiro.A} h` : "NAO EXISTE"} => ${cseedOk ? "MESMO DEGRAU" : "DEGRAUS DIFERENTES — a discordancia e a resolucao real"}`);
  const maxDelta = Math.max(...escadaC.map((e, i) => Math.abs(e.f - escada[i].r19.fracaoInadmissivel)));
  rel.push(`maior |delta| entre os dois conjuntos, sobre os sete degraus: ${maxDelta.toFixed(4)} (erro binomial esperado ~${Math.sqrt(0.25 / (BLOCOS * SEEDS_POR_BLOCO)).toFixed(4)})`);
  rel.push("");

  // ---------- diagnostico por W ----------
  rel.push("## 10. DIAGNOSTICO — os quatro regimes de calcularQ por W e por degrau (S19)");
  rel.push("");
  rel.push("pos = P25>0 (Q>=1, topo) | meio = P25<P75<0 (Q em (0;1]) | neg = P25<0<=P75 (Q<=0, fim) | zero = P25==0 (Q=Inf, primeiro) | nulo = serie vazia");
  rel.push("Contagens sobre 4.000 seeds por celula. `RC-T-115` achado 2 mede que RES-T-115 descartou esta informacao.");
  rel.push("");
  for (const A of ESCADA) {
    const d = diagnosticoPorW(medidas.get("S19"), A, "M1", 0);
    rel.push(`A = ${A} h (${(A / QUANTUM).toFixed(0)}x o quantum):`);
    rel.push("| W | pos | meio | neg | zero | nulo |");
    rel.push("|--:|--:|--:|--:|--:|--:|");
    for (const w of GRADE_W) {
      const r = d.reg[w];
      rel.push(`| ${w} | ${r.pos} | ${r.meio} | ${r.neg} | ${r.zero} | ${r.nulo} |`);
    }
    rel.push("");
  }

  // ---------- veredito ----------
  rel.push("## 11. VEREDITO CONTRA O CRITERIO DE MORTE");
  rel.push("");
  rel.push(`estatistica governante: S19, M1, fracao de argmax INADMISSIVEL por C2, ${BLOCOS * SEEDS_POR_BLOCO} seeds por degrau`);
  rel.push(`limiar pre-registrado: < 0,50 em algum degrau ate 1.280 h`);
  rel.push(`CRITERIO DE MORTE: ${primeiro ? "nao dispara" : "DISPARA"}`);
  if (primeiro) {
    rel.push(`A* = ${primeiro.A} h = ${(primeiro.A / QUANTUM).toFixed(0)}x o quantum de ${QUANTUM} h; intervalo [${primeiro.A / 2}; ${primeiro.A}] h = [${(primeiro.A / 2 / QUANTUM).toFixed(0)}x; ${(primeiro.A / QUANTUM).toFixed(0)}x]`);
    if (ref) rel.push(`intervalo refinado: [${ref.lo.toFixed(3)}; ${ref.hi.toFixed(3)}] h = [${(ref.lo / QUANTUM).toFixed(1)}x; ${(ref.hi / QUANTUM).toFixed(1)}x] o quantum`);
  }
  rel.push(`controles: verbatim114 ${verbatimOk ? "OK" : "FALHOU"} | verbatim115 ${verbatim115Ok ? "OK" : "FALHOU"} | GT4a ${gt4aOk ? "OK" : "FALHOU"} | GT4b ${gt4bOk ? "OK" : "FALHOU"} | GT5 ${gt5Ok ? "OK" : "FALHOU"} | RC-T-115 achado 1 ${rcOk ? "REPRODUZIDO" : "DIVERGE"} | C-seed ${cseedOk ? "OK" : "DISCORDA"}`);
  rel.push(`tempo total: ${((Date.now() - t0) / 1000).toFixed(1)} s | node ${process.version} | ${process.platform}/${process.arch}`);
  rel.push("");
  rel.push("* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3, herdado).");

  process.stdout.write(`${rel.join("\n")}\n`);
}

main();
