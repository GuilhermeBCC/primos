#!/usr/bin/env node
"use strict";
// T-115 — o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do
// arredondamento de `horas()`?
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, e escreve so em stdout.
//
// NUCLEO DE MEDICAO COPIADO VERBATIM de `COD-T-114`
// (`bundle/arquivos/research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js`,
// sha256 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452), como as Instrucoes
// ponto 3 mandam: `HORA`, `DIA`, `TERMINAIS`, `horas`, `mediana`, `GRADE_W`, `vazaoAsOf`,
// `quantil7`, `calcularQ`, `ordenar`, `iso`, `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`,
// `mulberry32`, `embaralhar`, `medirGrade`, `GT`, `verificarGroundTruth` e o corpo de `main`.
// Reimplementar do zero confundiria "a perturbacao mudou o argmax" com "a minha implementacao
// difere da dele".
//
// A verbatimidade NAO e afirmada, e CONFERIDA: `conferirVerbatim()` extrai cada declaracao
// nomeada dos dois arquivos e compara string a string, e imprime o resultado no output.
//
// O que e NOVO nesta tarefa, e so isto: `perturbar`, `fracao`, `estatBloco`, `AMPLITUDES`,
// `SEEDS_POR_BLOCO`, `BLOCOS` e a secao de relatorio.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const ARQ = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox");
const CADEIA_CSV = path.join(ARQ, "tabelas", "cadeia_congelada.csv");
const MEDICAO_TXT = path.join(ARQ, "tabelas", "medicao.txt");
const COD_T114 = path.join(ARQ, "codigo", "medir-c2-selecao.js");

const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const SHA_MEDICAO = "22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964";
const SHA_COD = "1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452";

/* ------------------------------------------------------------------ *
 * BLOCO VERBATIM — de COD-T-114, que por sua vez o traz verbatim de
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
/* ------------------------- fim do bloco verbatim ------------------------- */

/* ------------------------- entrada congelada ---------------------------- */
// Troca declarada em relacao a COD-T-114: la a cadeia sai do bloco ```csv de
// `bundle/instrucoes.md` de T-114; aqui sai do `.csv` da outbox de T-114, congelado neste
// bundle. Os dois tem o MESMO sha256, e por isso a troca nao muda o objeto.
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

/* --------------------- conferencia de verbatimidade --------------------- */
// Extrai o texto de uma declaracao de topo pelo nome, dos dois arquivos, e compara. Nao afirma
// que a copia e verbatim: mede.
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

/* ------------------------------ NOVO em T-115 --------------------------- */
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

/* --------------------------------- main --------------------------------- */
function main() {
  const rel = [];
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  rel.push("# T-115 — saida bruta de perturbar-argmax.js");
  rel.push("");
  rel.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  rel.push("");

  const verbatimOk = conferirVerbatim(rel);

  // ---------- ground truth niveis 1 e 3 ----------
  const { linhas: reproduzido, medidas } = saidaNaoPerturbada(cadeias);
  const medicao = fs.readFileSync(MEDICAO_TXT, "utf8");
  const shaMed = crypto.createHash("sha256").update(medicao).digest("hex");
  const esperadas = medicao.replace(/\n$/, "").split("\n");
  // MED-T-114 tem, depois da secao "## 2. Por grade", a secao "## 3. Sintese", que este programa
  // nao reproduz (nao acrescenta nada a T-115). A comparacao vai ate onde a reproducao termina.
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
  rel.push("## 2. GROUND TRUTH NIVEL 3 — igualdade linha a linha contra MED-T-114");
  rel.push("");
  rel.push(`MED-T-114: ${Buffer.byteLength(medicao)} B, sha256 ${shaMed} (esperado ${SHA_MEDICAO}: ${shaMed === SHA_MEDICAO ? "CONFERE" : "DIVERGE"})`);
  rel.push(`linhas comparadas: ${maxL} (secoes 0, 1 e 2 de MED-T-114; a secao 3 "Sintese" nao e reproduzida)`);
  rel.push(`linhas divergentes: ${divergentes.length}`);
  if (divergentes.length) { rel.push(""); for (const d of divergentes.slice(0, 60)) rel.push(`- ${d}`); }
  rel.push("");
  const gt3Ok = divergentes.length === 0;

  // ---------- ground truth nivel 2: S19 e S20 celula a celula ----------
  const ALVO = ["S19", "S20"];
  const GT2 = {
    S19: { argmax: 10, segundo: 7, corte: 5, Q: [1.82, 1.52, 1.50, 1.16, 1.12, 1.07, 1.07], cov10: 0.688, cov7: 0.504 },
    S20: { argmax: 10, segundo: 7, corte: 5, Q: [1.40, 1.32, 1.31, 1.12, 1.06, 1.06, 1.00], cov10: 0.688, cov7: 0.542 },
  };
  rel.push("## 3. GROUND TRUTH NIVEL 2 — S19 e S20 contra RES-T-114 secao 3.2");
  rel.push("");
  let gt2Ok = true;
  for (const nome of ALVO) {
    const g = medidas.get(nome);
    const e = GT2[nome];
    const qOrd = g.ordem.map((w) => Number(g.porW[w].Q.toFixed(2)));
    const bate = g.argmax === e.argmax && g.segundo === e.segundo && g.corte === e.corte
      && JSON.stringify(qOrd) === JSON.stringify(e.Q)
      && Number(g.porW[10].covMediana.toFixed(3)) === e.cov10
      && Number(g.porW[7].covMediana.toFixed(3)) === e.cov7;
    if (!bate) gt2Ok = false;
    rel.push(`${nome}: argmax ${g.argmax} (esp. ${e.argmax}) | segundo ${g.segundo} (esp. ${e.segundo}) | corte ${g.corte} (esp. ${e.corte}) | Q em ordem ${qOrd.map((x) => x.toFixed(2)).join(" / ")} (esp. ${e.Q.map((x) => x.toFixed(2)).join(" / ")}) | cob(10d) ${g.porW[10].covMediana.toFixed(3)} | cob(7d) ${g.porW[7].covMediana.toFixed(3)} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  // o empate exato de S20 entre W=1 e W=2, que RC-T-114 reproduziu numa terceira implementacao
  const s20 = medidas.get("S20");
  const empate = s20.porW[1].Q === s20.porW[2].Q;
  rel.push(`S20 — empate EXATO de ponto flutuante entre W=1 e W=2: ${empate ? "SIM" : "NAO"} (Q(1) = ${s20.porW[1].Q}, Q(2) = ${s20.porW[2].Q})`);
  if (!empate) gt2Ok = false;
  rel.push("");

  // ---------- encaixe das janelas, premissa dedutiva de M2 ----------
  rel.push("## 4. ENCAIXE — n(W,t) nao-decrescente em W, conferido e nao suposto (premissa de M2)");
  rel.push("");
  let celulas = 0, quebras = 0; const detalheQuebra = [];
  const grupos = { S19: [], S20: [] };
  for (const gr of GRADES) {
    const g = medidas.get(gr.nome);
    for (let t = 0; t < gr.instantes.length; t += 1) {
      for (let i = 1; i < GRADE_W.length; i += 1) {
        celulas += 1;
        if (g.porW[GRADE_W[i]].n[t] < g.porW[GRADE_W[i - 1]].n[t]) {
          quebras += 1;
          detalheQuebra.push(`${gr.nome} t=${t} W=${GRADE_W[i - 1]}->${GRADE_W[i]}: ${g.porW[GRADE_W[i - 1]].n[t]} -> ${g.porW[GRADE_W[i]].n[t]}`);
        }
      }
    }
    if (grupos[gr.nome]) {
      for (let t = 0; t < gr.instantes.length; t += 1) {
        const porN = new Map();
        for (const w of GRADE_W) {
          if (g.porW[w].s[t] === null) continue;
          const k = g.porW[w].n[t];
          if (!porN.has(k)) porN.set(k, []);
          porN.get(k).push(w);
        }
        grupos[gr.nome].push([...porN.entries()].map(([k, ws]) => `n=${k}:{${ws.join(",")}}`).join(" "));
      }
    }
  }
  rel.push(`celulas conferidas (25 grades x instantes x 6 pares de W adjacentes): ${celulas} | quebras de monotonia: ${quebras}`);
  if (quebras) { rel.push(""); for (const d of detalheQuebra.slice(0, 30)) rel.push(`- ${d}`); }
  rel.push("");
  rel.push("Grupos de `n` identico por instante (celulas com s != null) — o que M2 agrupa:");
  for (const nome of ALVO) grupos[nome].forEach((g, t) => rel.push(`  ${nome} t=${t}: ${g}`));
  rel.push("");
  const encaixeOk = quebras === 0;

  // ---------- C-zero ----------
  rel.push("## 5. C-zero — identidade a ruido nulo (condicao: fracao EXATAMENTE 1,000)");
  rel.push("");
  let czeroOk = true;
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const r = medirBlocos(medidas.get(nome), 0, modelo);
      const ok = r.fracaoInadmissivel === 1 && r.fracaoArgmax10 === 1;
      if (!ok) czeroOk = false;
      rel.push(`${nome} ${modelo} amplitude 0: inadmissivel ${r.fracaoInadmissivel.toFixed(6)} | argmax==10d ${r.fracaoArgmax10.toFixed(6)} | n = ${r.n} => ${ok ? "OK" : "FALHOU"}`);
    }
  }
  rel.push("");

  if (!(verbatimOk && gt3Ok && gt2Ok && encaixeOk && czeroOk)) {
    rel.push("GROUND TRUTH OU CONTROLE C-zero FALHOU — nenhum resultado deste programa vale");
    rel.push("(papel, secao 3). Abortando antes de qualquer medicao perturbada.");
    process.stdout.write(`${rel.join("\n")}\n`);
    process.exitCode = 1;
    return;
  }

  // ---------- medicao principal ----------
  rel.push("## 6. MEDICAO PRINCIPAL — M1 e M2, amplitude 0,05 h (governante)");
  rel.push("");
  rel.push(`${BLOCOS} blocos de ${SEEDS_POR_BLOCO} seeds = ${BLOCOS * SEEDS_POR_BLOCO} seeds por (modelo, grade). Bloco b usa seeds (b-1)*${SEEDS_POR_BLOCO}+1 .. b*${SEEDS_POR_BLOCO}.`);
  rel.push("");
  rel.push("| grade | modelo | fracao inadmissivel (governante) | fracao argmax==10d | <theta> por bloco | sigma | min | max | P25<0 | P25=0 |");
  rel.push("|---|---|--:|--:|--:|--:|--:|--:|--:|--:|");
  const principal = {};
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const r = medirBlocos(medidas.get(nome), AMPL_GOVERNANTE, modelo);
      principal[`${nome}:${modelo}`] = r;
      rel.push(`| ${nome} | ${modelo} | ${r.fracaoInadmissivel.toFixed(4)} | ${r.fracaoArgmax10.toFixed(4)} | ${r.blocos.media.toFixed(4)} | ${r.blocos.sigma.toFixed(4)} | ${r.blocos.min.toFixed(3)} | ${r.blocos.max.toFixed(3)} | ${r.p25neg} | ${r.p25zero} |`);
    }
  }
  rel.push("");
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const r = principal[`${nome}:${modelo}`];
      const h = [...r.hist.entries()].sort((a, b) => b[1] - a[1]).map(([w, c]) => `${w}:${c}`).join(" ");
      rel.push(`${nome} ${modelo} — distribuicao do argmax sobre ${r.n} seeds: ${h}`);
      rel.push(`${nome} ${modelo} — Q(10d) sob perturbacao: media ${r.q10.media.toFixed(5)} | sigma ${r.q10.sigma.toFixed(5)} | min ${r.q10.min.toFixed(4)} | max ${r.q10.max.toFixed(4)}`);
    }
  }
  rel.push("");

  // ---------- escada de amplitude ----------
  rel.push("## 7. ESCADA DE AMPLITUDE — M1, secundaria, nunca veredito");
  rel.push("");
  rel.push("| amplitude (h) | x quantum (0,1 h) | S19 inadmissivel | S19 argmax==10d | S20 inadmissivel | S20 argmax==10d | S19 P25<0 |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  const escada = [];
  for (const A of AMPLITUDES) {
    const r19 = medirBlocos(medidas.get("S19"), A, "M1");
    const r20 = medirBlocos(medidas.get("S20"), A, "M1");
    escada.push({ A, f19: r19.fracaoInadmissivel, f20: r20.fracaoInadmissivel });
    rel.push(`| ${A} | ${(A / 0.1).toFixed(1)} | ${r19.fracaoInadmissivel.toFixed(4)} | ${r19.fracaoArgmax10.toFixed(4)} | ${r20.fracaoInadmissivel.toFixed(4)} | ${r20.fracaoArgmax10.toFixed(4)} | ${r19.p25neg} |`);
  }
  const virada = escada.find((x) => x.f19 < 0.5);
  rel.push("");
  rel.push(`menor amplitude da escada em que S19 cai abaixo de 0,50: ${virada ? `${virada.A} h (${(virada.A / 0.1).toFixed(0)}x o quantum), fracao ${virada.f19.toFixed(4)}` : "NENHUMA da escada"}`);
  rel.push("");

  // ---------- C-sat ----------
  rel.push("## 8. C-sat — saturacao (condicao: fracao ESTRITAMENTE menor que 1,000)");
  rel.push("");
  let csatOk = true;
  for (const nome of ALVO) {
    const r = medirBlocos(medidas.get(nome), AMPL_SAT, "M1");
    const ok = r.fracaoInadmissivel < 1;
    if (!ok) csatOk = false;
    const h = [...r.hist.entries()].sort((a, b) => Number(a[0]) - Number(b[0])).map(([w, c]) => `${w}:${(c / r.n).toFixed(3)}`).join(" ");
    rel.push(`${nome} amplitude ${AMPL_SAT} h: inadmissivel ${r.fracaoInadmissivel.toFixed(4)} (estimativa pre-registrada 2/7 = ${(2 / 7).toFixed(4)}) | argmax==10d ${r.fracaoArgmax10.toFixed(4)} | P25<0 em ${r.p25neg} de ${r.n * 7} celulas-seed | P25=0 em ${r.p25zero} => ${ok ? "OK" : "FALHOU"}`);
    rel.push(`${nome} — distribuicao do argmax: ${h}`);
  }
  rel.push("");

  // ---------- veredito ----------
  const gov = principal["S19:M1"].fracaoInadmissivel;
  rel.push("## 9. VEREDITO CONTRA O CRITERIO DE MORTE");
  rel.push("");
  rel.push(`estatistica governante: S19, M1, amplitude 0,05 h, ${principal["S19:M1"].n} seeds = ${gov.toFixed(4)}`);
  rel.push(`limiar pre-registrado: >= 0,50`);
  rel.push(`CRITERIO DE MORTE: ${gov < 0.5 ? "DISPARA" : "nao dispara"}`);
  rel.push(`controles: verbatim ${verbatimOk ? "OK" : "FALHOU"} | GT nivel 3 ${gt3Ok ? "OK" : "FALHOU"} | GT nivel 2 ${gt2Ok ? "OK" : "FALHOU"} | encaixe ${encaixeOk ? "OK" : "FALHOU"} | C-zero ${czeroOk ? "OK" : "FALHOU"} | C-sat ${csatOk ? "OK" : "FALHOU"}`);
  rel.push("");
  rel.push("* W = 0,5d marcado em toda tabela em que aparece (RC-T-106 achado 3, herdado).");

  process.stdout.write(`${rel.join("\n")}\n`);
}

main();
