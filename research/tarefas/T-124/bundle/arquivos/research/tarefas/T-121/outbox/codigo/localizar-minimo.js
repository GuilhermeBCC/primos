#!/usr/bin/env node
"use strict";
// T-121 — onde esta o minimo de f19 entre 40 e 160 h, e o mergulho e da serie ou de `ordenar`?
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// cujo sha256 e conferido aqui dentro antes de qualquer conta. Nao le o repositorio vivo, nao
// usa rede, e escreve so em stdout.
//
// ESTE ARQUIVO E COPIA DE `COD-T-117` = medir-travessia.js de T-117
//   sha256 ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997, 51913 B,
// que por sua vez traz verbatim o nucleo de COD-T-114 e COD-T-115. As tres conferencias de
// verbatimidade (secoes 1, 1b e 1c da saida) MEDEM isso em vez de o afirmarem.
//
// O que MUDA em relacao a COD-T-117, e so isto:
//   (a) ESCADA passa a ser A_k = 40 * 2 ** (k/2), k = 0..4 — cinco degraus, FECHADA.
//       Escrita nesta forma, e nao como 40 * Math.SQRT2 ** k, porque a segunda devolve
//       80.00000000000001 e 160.00000000000003 e destruiria a igualdade exata do ground
//       truth de nivel 5 nos tres degraus herdados;
//   (b) ordenarV2 — o mesmo `ordenar`, mais o filtro Q > 0 (descarte do regime P25<0<=P75,
//       que e exatamente Q <= 0). `ordenar` continua VERBATIM e nao foi tocada;
//   (c) fracao, medirBlocos e medirBlocosDesloc ganham um ULTIMO parametro opcional
//       `ord = ordenar`. Com o default, o caminho e identico ao de T-117 — e a prova disso
//       nao e o codigo, e a reproducao exata de 0,4005 / 0,2025 / 0,2090 na secao 5;
//   (d) lerMedicaoT117 e o ground truth de nivel 5 desta tarefa;
//   (e) a secao de relatorio.
//
// NAO mudam: C2, Q, C3, quantil7, calcularQ, perturbar, o desempate por W menor,
// SEEDS_POR_BLOCO, BLOCOS, o conjunto de seeds, e nenhum piso foi imposto em P25.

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
const ARQ117 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-117", "outbox");
const COD_T117 = path.join(ARQ117, "codigo", "medir-travessia.js");
const MED_T117 = path.join(ARQ117, "tabelas", "medicao.txt");

const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const SHA_MEDICAO = "22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964";
const SHA_COD = "1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452";
const SHA_COD115 = "3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f";
const SHA_MED115 = "43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2";
const SHA_COD117 = "ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997";
const SHA_MED117 = "1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c";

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

// ===================== NOVO em T-121 =====================
// A variante da tarefa: descarta os candidatos com Q <= 0 em vez de os mandar para o fim.
// Pelos rotulos de RES-T-117 secao 1.4, Q <= 0 e EXATAMENTE o regime P25 < 0 <= P75 (a coluna
// "fim" da tabela da secao 5). NAO e o mesmo que P25 <= 0, que tambem apanharia P25<P75<0,
// cujo Q e positivo e esta em (0;1] — essa e a V1 que RC-T-117 ja publicou, e nao esta aqui.
// Q === Infinity (o caso P25 === 0) PASSA o filtro Q > 0 e continua no topo.
// Q === null (o caso m = 0) continua descartado, como em V0.
function ordenarV2(qPorW) {
  return GRADE_W
    .filter((w) => qPorW[w].Q !== null && qPorW[w].Q > 0)
    .sort((a, b) => (qPorW[b].Q - qPorW[a].Q) || (a - b));
}
// =========================================================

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
function fracao(grade, amplitude, modelo, seedInicial, seeds, ord = ordenar) {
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
    const ordem = ord(q);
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
function medirBlocos(grade, amplitude, modelo, ord = ordenar) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map(); const q10 = [];
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO, ord);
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
const ESCADA_T117 = [20, 40, 80, 160, 320, 640, 1280];  // a de T-117, razao 2 — so referencia
// A escada DESTA tarefa: razao raiz de 2 entre 40 e 160 h. FECHADA em 5 degraus.
// 40 * 2**(k/2) e nao 40 * Math.SQRT2**k: a segunda devolve 80.00000000000001 em k=2 e
// 160.00000000000003 em k=4, e quebraria a igualdade EXATA do ground truth de nivel 5.
const ESCADA = [0, 1, 2, 3, 4].map((k) => 40 * 2 ** (k / 2));
const HERDADOS = new Map([[40, "0.4005"], [80, "0.2025"], [160, "0.2090"]]);
const MIN_PUBLICADO = 0.2025;      // RES-T-117 secao 3, o minimo da escada de razao 2
const INCERTEZA_SEED = 0.0178;     // RES-T-117 secao 4.3 / OP-499, maior |delta| entre conjuntos
const ERRO_BINOMIAL = 0.0079;      // 4.000 sorteios em p = 0,5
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
function medirBlocosDesloc(grade, amplitude, modelo, desloc, ord = ordenar) {
  const porBloco = [];
  let inadTotal = 0, dezTotal = 0, p25neg = 0, p25zero = 0, n = 0;
  const hist = new Map();
  for (let b = 1; b <= BLOCOS; b += 1) {
    const r = fracao(grade, amplitude, modelo, desloc + (b - 1) * SEEDS_POR_BLOCO + 1, SEEDS_POR_BLOCO, ord);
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

/* ------------------------------ NOVO em T-121 ---------------------------- */

// As declaracoes que ESTE arquivo copia verbatim de COD-T-117 (e nao de T-114/T-115).
const NOMES_VERBATIM_117 = [
  "limiteIntervalo", "guardiaForcado", "diagnosticoPorW", "refinar", "lerMedicaoT115",
  "conferirVerbatim115", "medirGrade", "saidaNaoPerturbada", "verificarGroundTruth",
];
// As declaracoes que T-121 MODIFICA de proposito. O programa mostra o tamanho das duas versoes
// e as linhas que diferem, em vez de afirmar que a mudanca e pequena.
const NOMES_MODIFICADOS = ["fracao", "medirBlocos", "medirBlocosDesloc"];
// Quantas linhas cada modificada PODE diferir. Pre-registrado: a assinatura e a chamada.
const LINHAS_DIFF_ESPERADAS = 2;

// `extrairDeclaracao` (herdada verbatim de COD-T-115) fecha a declaracao quando chaves,
// parenteses E colchetes voltam a zero. Isso a impede de fechar qualquer declaracao que tenha
// parentese ou colchete solto dentro de comentario ou de literal de string — e `diagnosticoPorW`
// tem exatamente isso, no comentario `// p25 < p75 < 0  =>  Q em (0; 1]`, que abre um parentese
// e fecha um colchete. Quando isso acontece o extrator corre ate o fim do arquivo e devolve
// milhares de bytes, que e o que a fonte e a copia exibem com tamanhos diferentes.
// Esta funcao e o extrator de recurso: conta SO chaves. Nao substitui o herdado (que continua
// verbatim e continua sendo o usado nas secoes 1 e 1b); e usada apenas onde aquele nao fecha,
// e o programa DIZ onde a usou em vez de trocar em silencio.
function extrairPorChaves(fonte, nome) {
  const padroes = [
    new RegExp(`^function ${nome}\\(`, "m"),
    new RegExp(`^const ${nome} = `, "m"),
    new RegExp(`^const ${nome} =$`, "m"),
  ];
  let inicio = -1;
  for (const p of padroes) { const m = fonte.match(p); if (m) { inicio = m.index; break; } }
  if (inicio < 0) return null;
  let ch = 0, i = inicio, viu = false;
  for (; i < fonte.length; i += 1) {
    const c = fonte[i];
    if (c === "{") { ch += 1; viu = true; }
    else if (c === "}") ch -= 1;
    else if (c === "\n" && viu && ch === 0) break;
  }
  return fonte.slice(inicio, i);
}

// Um extrator "fechou" se o que devolveu nao corre ate o fim do arquivo. Limiar generoso:
// nenhuma declaracao copiada passa de 3.000 B.
const fechou = (t) => t !== null && t.length <= 3000;

function linhasQueDiferem(a, b) {
  const la = a.split("\n"), lb = b.split("\n");
  const out = [];
  for (let i = 0; i < Math.max(la.length, lb.length); i += 1) {
    if (la[i] !== lb[i]) out.push({ i: i + 1, fonte: la[i] ?? null, copia: lb[i] ?? null });
  }
  return out;
}

function conferirVerbatim117(out) {
  const deles = fs.readFileSync(COD_T117, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1c. VERBATIMIDADE — contra COD-T-117, a fonte de onde ESTE programa foi copiado");
  out.push("");
  out.push(`COD-T-117: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD117}: ${shaDeles === SHA_COD117 ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = []; const porChaves = [];
  for (const nome of NOMES_VERBATIM_117) {
    let a = extrairDeclaracao(deles, nome);
    let b = extrairDeclaracao(meu, nome);
    if (!fechou(a) || !fechou(b)) {
      // O extrator herdado nao fechou esta declaracao (parentese ou colchete solto dentro de
      // comentario). Cai para o extrator de chaves, e DIZ que caiu.
      a = extrairPorChaves(deles, nome);
      b = extrairPorChaves(meu, nome);
      porChaves.push(nome);
    }
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes que devem ser identicas: ${NOMES_VERBATIM_117.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (porChaves.length) {
    out.push(`conferidas pelo extrator de CHAVES porque o herdado nao fecha nelas: ${porChaves.join(", ")}`);
    out.push("(causa: parentese ou colchete solto dentro de comentario — ver comentario de extrairPorChaves)");
  }
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Declaracoes MODIFICADAS de proposito — o diff, linha a linha, medido e nao descrito:");
  out.push("");
  let modOk = true;
  for (const nome of NOMES_MODIFICADOS) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a === null || b === null) { modOk = false; out.push(`  ${nome}: NAO EXTRAIDA (fonte ${a === null ? "null" : "ok"}, copia ${b === null ? "null" : "ok"})`); continue; }
    const d = linhasQueDiferem(a, b);
    out.push(`  ${nome}: fonte ${a.length} B, copia ${b.length} B, linhas diferentes: ${d.length}`);
    for (const x of d) {
      out.push(`    L${x.i} fonte: ${JSON.stringify(x.fonte)}`);
      out.push(`    L${x.i} copia: ${JSON.stringify(x.copia)}`);
    }
    if (d.length !== LINHAS_DIFF_ESPERADAS) modOk = false;
  }
  out.push("");
  out.push('`ordenar` NAO esta nesta lista: ela nao foi tocada, e a secao 1 ja a confere byte a byte');
  out.push("contra COD-T-114. `ordenarV2` e declaracao NOVA e nao tem contraparte para conferir.");
  out.push("");
  return shaDeles === SHA_COD117 && diferentes.length === 0 && modOk;
}

// A secao 1b usa `conferirVerbatim115`, que e HERDADA VERBATIM e por isso nao sabe que esta
// tarefa modifica `fracao` e `medirBlocos` de proposito: ela as reporta como "diferentes" e
// devolve `false`. Isso esta certo do ponto de vista dela e seria ERRADO ler como defeito.
// Esta funcao concilia: recomputa a mesma comparacao e exige que o conjunto de declaracoes
// diferentes seja EXATAMENTE o conjunto declarado como modificado. Uma divergencia a mais, ou
// a menos, reprova.
function conciliarVerbatim115(out) {
  const deles = fs.readFileSync(COD_T115, "utf8");
  const meu = fs.readFileSync(__filename, "utf8");
  const diferentes = [];
  for (const nome of NOMES_VERBATIM_115) {
    let a = extrairDeclaracao(deles, nome);
    let b = extrairDeclaracao(meu, nome);
    if (!fechou(a) || !fechou(b)) { a = extrairPorChaves(deles, nome); b = extrairPorChaves(meu, nome); }
    if (!(a !== null && b !== null && a === b)) diferentes.push(nome);
  }
  const esperado = NOMES_MODIFICADOS.filter((n) => NOMES_VERBATIM_115.includes(n));
  const ok = JSON.stringify([...diferentes].sort()) === JSON.stringify([...esperado].sort());
  out.push("## 1d. CONCILIACAO — a secao 1b devolve `false`, e por que isso NAO e defeito");
  out.push("");
  out.push("`conferirVerbatim115` e herdada verbatim e nao sabe que esta tarefa modifica declaracoes");
  out.push("de proposito. Ela acusa toda diferenca, e esta certa em acusar. O que esta conciliacao");
  out.push("exige e que o conjunto acusado seja EXATAMENTE o conjunto declarado — nem mais, nem menos.");
  out.push("");
  out.push(`declaracoes de COD-T-115 que diferem: ${diferentes.length ? diferentes.join(", ") : "nenhuma"}`);
  out.push(`declaracoes declaradas como modificadas nesta lista: ${esperado.join(", ")}`);
  out.push(`conjuntos identicos: ${ok ? "SIM — a copia esta integra e a unica mudanca e a declarada" : "NAO — HA divergencia nao declarada"}`);
  out.push("");
  return ok;
}

// Ground truth de nivel 5b: os tres degraus que a escada de T-121 compartilha com a de T-117.
// Le da saida bruta congelada de T-117, e nao da tabela da entrega (OP-483).
function lerMedicaoT117() {
  const bruto = fs.readFileSync(MED_T117, "utf8");
  const sha = crypto.createHash("sha256").update(bruto).digest("hex");
  const escada = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^\| (\d+) \| \d+ \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| (\d+) \| (\d+) \| (sim|nao) \|$/);
    if (m) {
      escada.set(Number(m[1]), {
        f19: m[2], sigma: m[3], min: m[4], max: m[5], f19_10: m[6],
        f20: m[7], f20_10: m[8], p25neg19: Number(m[9]), p25zero19: Number(m[10]), forcado: m[11],
      });
    }
  }
  const cseed = new Map();
  for (const l of bruto.split("\n")) {
    const m = l.match(/^\| (\d+) \| ([\d.]+) \| ([\d.]+) \| ([+-][\d.]+) \| (sim|nao) \|$/);
    if (m) cseed.set(Number(m[1]), { principal: m[2], disjunto: m[3], delta: m[4] });
  }
  return { sha, bytes: Buffer.byteLength(bruto), escada, cseed };
}

const fmt = (x, n = 4) => (x === null || x === undefined ? "—" : Number(x).toFixed(n));
const hA = (A) => (Number.isInteger(A) ? String(A) : A.toFixed(3));

/* --------------------------------- main --------------------------------- */
function main() {
  const rel = [];
  const t0 = Date.now();
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  rel.push("# T-121 — saida bruta de localizar-minimo.js");
  rel.push("");
  rel.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  rel.push("");

  const verbatimOk = conferirVerbatim(rel);
  const verbatim115Ok = conferirVerbatim115(rel);
  const verbatim117Ok = conferirVerbatim117(rel);
  const concilia115Ok = conciliarVerbatim115(rel);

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
  rel.push(`linhas comparadas: ${maxL} | linhas divergentes: ${divergentes.length}`);
  if (divergentes.length) { rel.push(""); for (const d of divergentes.slice(0, 60)) rel.push(`- ${d}`); }
  rel.push("");
  const gt4aOk = divergentes.length === 0;

  // ---------- ground truth nivel 4b ----------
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
    rel.push(`${nome}: argmax ${g.argmax} (esp. ${e.argmax}) | segundo ${g.segundo} | corte ${g.corte} | Q em ordem ${qOrd.map((x) => x.toFixed(2)).join(" / ")} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  rel.push("");
  rel.push("Quantis nao perturbados de S19, que alimentam o limite de intervalo da secao 8:");
  rel.push("  S19: " + GRADE_W.map((w) => `W=${w} m=${medidas.get("S19").porW[w].m} P25=${medidas.get("S19").porW[w].p25} P75=${medidas.get("S19").porW[w].p75}`).join(" | "));
  rel.push("");

  // ---------- ground truth nivel 5a: a escada de T-115 ----------
  const pub = lerMedicaoT115();
  rel.push("## 4. GROUND TRUTH NIVEL 5a — a escada, C-zero e C-sat publicados em MED-T-115");
  rel.push("");
  rel.push(`MED-T-115: ${pub.bytes} B, sha256 ${pub.sha} (esperado ${SHA_MED115}: ${pub.sha === SHA_MED115 ? "CONFERE" : "DIVERGE"})`);
  rel.push(`degraus lidos: ${pub.escada.size} | C-zero: ${pub.czero.size} | C-sat: ${pub.csat.size}`);
  rel.push("");
  rel.push("| A (h) | S19 obtida/publicada | S19 argmax10 | S20 | S20 argmax10 | S19 P25<0 | bate |");
  rel.push("|--:|---|---|---|---|---|:-:|");
  let gt5aOk = pub.sha === SHA_MED115 && pub.escada.size === 9;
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
    if (!bate) gt5aOk = false;
    rel.push(`| ${A} | ${o.f19}/${e ? e.f19 : "—"} | ${o.f19_10}/${e ? e.f19_10 : "—"} | ${o.f20}/${e ? e.f20 : "—"} | ${o.f20_10}/${e ? e.f20_10 : "—"} | ${o.p25neg19}/${e ? e.p25neg19 : "—"} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");

  // C-zero e C-sat
  rel.push("C-zero (amplitude 0) e C-sat (amplitude 1.000 h), contra MED-T-115:");
  let controlesOk = true;
  for (const nome of ALVO) {
    for (const modelo of ["M1", "M2"]) {
      const e = pub.czero.get(`${nome}:${modelo}`);
      const r = medirBlocos(medidas.get(nome), 0, modelo);
      const bate = e && r.fracaoInadmissivel.toFixed(6) === e.f && r.fracaoArgmax10.toFixed(6) === e.f10 && r.n === e.n;
      if (!bate) controlesOk = false;
      rel.push(`  C-zero ${nome} ${modelo}: inadmissivel ${r.fracaoInadmissivel.toFixed(6)}/${e ? e.f : "—"} | argmax==10d ${r.fracaoArgmax10.toFixed(6)}/${e ? e.f10 : "—"} | n ${r.n} => ${bate ? "BATE" : "DIVERGE"}`);
    }
  }
  for (const nome of ALVO) {
    const e = pub.csat.get(nome);
    const r = medirBlocos(medidas.get(nome), AMPL_SAT, "M1");
    const bate = e && r.fracaoInadmissivel.toFixed(4) === e.f && r.fracaoArgmax10.toFixed(4) === e.f10 && r.p25neg === e.p25neg && r.p25zero === e.p25zero;
    if (!bate) controlesOk = false;
    rel.push(`  C-sat ${nome} 1000 h: inadmissivel ${r.fracaoInadmissivel.toFixed(4)}/${e ? e.f : "—"} | argmax==10d ${r.fracaoArgmax10.toFixed(4)}/${e ? e.f10 : "—"} | P25<0 ${r.p25neg}/${e ? e.p25neg : "—"} | P25=0 ${r.p25zero}/${e ? e.p25zero : "—"} => ${bate ? "BATE" : "DIVERGE"}`);
  }
  rel.push("");

  // ---------- ground truth nivel 5b: os TRES degraus herdados de T-117 ----------
  const pub7 = lerMedicaoT117();
  rel.push("## 5. GROUND TRUTH NIVEL 5b — os tres degraus que T-121 compartilha com a escada de T-117");
  rel.push("");
  rel.push(`MED-T-117: ${pub7.bytes} B, sha256 ${pub7.sha} (esperado ${SHA_MED117}: ${pub7.sha === SHA_MED117 ? "CONFERE" : "DIVERGE"})`);
  rel.push(`degraus lidos da escada de razao 2: ${pub7.escada.size} | linhas de C-seed lidas: ${pub7.cseed.size}`);
  rel.push("");
  rel.push("Este e o teste mais forte desta execucao: k = 0, 2, 4 da escada de razao raiz de 2 SAO");
  rel.push("40, 80 e 160 h exatos, com as mesmas seeds, o mesmo M1 e o mesmo instrumento. Divergir");
  rel.push("aqui e defeito da copia e invalida tudo (papel, secao 3).");
  rel.push("");
  rel.push("| k | A (h) | igual ao inteiro? | f19 (V0) obtida | publicada em MED-T-117 | bate |");
  rel.push("|--:|--:|:-:|---|---|:-:|");
  const escadaV0 = ESCADA.map((A) => medirBlocos(medidas.get("S19"), A, "M1", ordenar));
  let gt5bOk = pub7.sha === SHA_MED117 && pub7.escada.size === 7;
  ESCADA.forEach((A, k) => {
    const herdado = HERDADOS.get(A);
    if (!herdado) return;
    const exato = Number.isInteger(A);
    const obt = escadaV0[k].fracaoInadmissivel.toFixed(4);
    const e = pub7.escada.get(A);
    const bate = exato && e && obt === herdado && obt === e.f19;
    if (!bate) gt5bOk = false;
    rel.push(`| ${k} | ${hA(A)} | ${exato ? "SIM" : "NAO"} | ${obt} | ${e ? e.f19 : "—"} | ${bate ? "SIM" : "NAO"} |`);
  });
  rel.push("");
  rel.push(`os dois degraus NOVOS (k = 1 e k = 3) nao tem contraparte publicada: ${hA(ESCADA[1])} h e ${hA(ESCADA[3])} h`);
  rel.push("");

  // ---------- a escada de T-121, nas duas ordenacoes ----------
  const escadaV2 = ESCADA.map((A) => medirBlocos(medidas.get("S19"), A, "M1", ordenarV2));
  rel.push("## 6. A ESCADA DE T-121 — cinco degraus, razao raiz de 2, M1, 4.000 seeds, nas DUAS ordenacoes");
  rel.push("");
  rel.push("20 blocos de 200 seeds; bloco b usa (b-1)*200+1 .. b*200. Conjunto IDENTICO em todos os");
  rel.push("degraus e nas duas ordenacoes (numeros aleatorios comuns).");
  rel.push("V0 = ordenar congelado. V2 = descarte de Q <= 0 (o regime P25<0<=P75).");
  rel.push("");
  rel.push("| k | A (h) | x quantum | f19 V0 | sigma bloco V0 | min | max | f19 V2 | delta V2-V0 | argmax==10d V0 | P25<0 /28000 | P25=0 |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  ESCADA.forEach((A, k) => {
    const a = escadaV0[k], b = escadaV2[k];
    const d = b.fracaoInadmissivel - a.fracaoInadmissivel;
    rel.push(`| ${k} | ${hA(A)} | ${(A / QUANTUM).toFixed(1)} | ${fmt(a.fracaoInadmissivel)} | ${fmt(a.blocos.sigma)} | ${fmt(a.blocos.min, 3)} | ${fmt(a.blocos.max, 3)} | ${fmt(b.fracaoInadmissivel)} | ${d >= 0 ? "+" : ""}${d.toFixed(4)} | ${fmt(a.fracaoArgmax10)} | ${a.p25neg} | ${a.p25zero} |`);
  });
  rel.push("");
  rel.push("refinar() esta presente (herdada verbatim, conferida na secao 1c) e NAO foi chamada:");
  rel.push("a escada esta FECHADA em cinco degraus, e refinar seria acrescentar ponto depois de ver");
  rel.push("numero — exatamente o que T-117 recusou fazer e que criou esta tarefa.");
  rel.push("");

  // ---------- poder da variante ----------
  rel.push("## 7. PODER DA VARIANTE — em quantas seeds V0 e V2 PODEM divergir (OP-118)");
  rel.push("");
  rel.push("V2 so pode mudar o argmax numa seed em que TODOS os sete W caiam em Q <= 0 ou Q === null,");
  rel.push("porque quem tem Q <= 0 ja fica atras de quem tem Q > 0 na ordenacao decrescente. Essa");
  rel.push("contagem e a chave `null` de argmaxHist sob V2, e ela e o PODER do contraste. Onde ela e");
  rel.push("zero, 'o mergulho sobreviveu' nao carrega informacao nenhuma.");
  rel.push("");
  rel.push("| k | A (h) | seeds com argmax nulo sob V2 (poder) | de | f19 V2 (denominador 4.000) | f19 V2 (so argmax definido) | seeds com argmax nulo sob V0 |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  const poder = [];
  ESCADA.forEach((A, k) => {
    const nulos2 = escadaV2[k].hist.get(null) || 0;
    const nulos0 = escadaV0[k].hist.get(null) || 0;
    poder.push(nulos2);
    const n = escadaV2[k].n;
    const inad2 = escadaV2[k].fracaoInadmissivel * n;
    const alt = n - nulos2 > 0 ? inad2 / (n - nulos2) : null;
    rel.push(`| ${k} | ${hA(A)} | ${nulos2} | ${n} | ${fmt(escadaV2[k].fracaoInadmissivel)} | ${fmt(alt)} | ${nulos0} |`);
  });
  rel.push("");
  rel.push("Os quatro regimes de calcularQ por W e por degrau (S19), mesmas seeds:");
  rel.push("pos = P25>0 (Q>=1) | meio = P25<P75<0 (Q em (0;1]) | neg = P25<0<=P75 (Q<=0, o descartado) | zero = P25==0 | nulo = serie vazia");
  rel.push("");
  ESCADA.forEach((A) => {
    const { reg, total } = diagnosticoPorW(medidas.get("S19"), A, "M1");
    rel.push(`A = ${hA(A)} h (${total} seeds por celula):`);
    for (const w of GRADE_W) {
      const r = reg[w];
      rel.push(`  W=${w}: pos ${r.pos} | meio ${r.meio} | neg ${r.neg} | zero ${r.zero} | nulo ${r.nulo}`);
    }
    const semNeg = GRADE_W.filter((w) => reg[w].neg === 0);
    rel.push(`  W com ZERO seeds no regime neg (tornam o poder impossivel neste degrau): ${semNeg.length ? semNeg.join(", ") : "nenhum"}`);
  });
  rel.push("");

  // ---------- limite de aritmetica de intervalo ----------
  rel.push("## 8. LIMITE DE ARITMETICA DE INTERVALO nos cinco degraus (RC-T-115 achado 1)");
  rel.push("");
  rel.push("Se o argmax nao perturbado estiver FORCADO por aritmetica num degrau, a fracao daquele");
  rel.push("degrau nao carrega evidencia amostral. RES-T-117 secao 2.3 mediu a cota inerte nos sete");
  rel.push("degraus de razao 2; aqui ela e remedida nos cinco desta escada.");
  rel.push("");
  let algumForcado = false;
  ESCADA.forEach((A) => {
    const g = guardiaForcado(medidas.get("S19"), A);
    if (g.forcado) algumForcado = true;
    rel.push(`  A=${hA(A)} h: Qmin(${g.alvo}d) = ${g.qMinAlvo.toFixed(4)} | Qmax(melhor rival, W=${g.melhorRival}) = ${g.qMaxRival === Infinity ? "+Inf" : g.qMaxRival.toFixed(4)} | forcado: ${g.forcado ? "SIM" : "NAO"}`);
  });
  rel.push("");

  // ---------- C-seed nos dois degraus novos ----------
  rel.push("## 9. C-seed — os degraus NOVOS sobre um conjunto de seeds DISJUNTO (4.001..8.000)");
  rel.push("");
  const ident = medirBlocosDesloc(medidas.get("S19"), ESCADA[0], "M1", 0, ordenar);
  const identOk = ident.fracaoInadmissivel.toFixed(6) === escadaV0[0].fracaoInadmissivel.toFixed(6);
  rel.push(`conferencia de identidade (medirBlocosDesloc desloc=0 vs medirBlocos, A=${hA(ESCADA[0])} h): ${identOk ? "IDENTICO" : "DIVERGE"} (${ident.fracaoInadmissivel.toFixed(6)} vs ${escadaV0[0].fracaoInadmissivel.toFixed(6)})`);
  rel.push("");
  rel.push("O criterio de morte compara degraus contra 0,0178, que e a maior divergencia entre");
  rel.push("conjuntos de seeds medida por RES-T-117 secao 4.3 sobre a escada de razao 2. Usar aquele");
  rel.push("desvio nos degraus NOVOS sem o medir seria tomar a incerteza de outro ponto como se fosse");
  rel.push("deste. Aqui os cinco sao remedidos.");
  rel.push("");
  rel.push("| k | A (h) | V0 seeds 1..4000 | V0 seeds 4001..8000 | delta | V2 seeds 4001..8000 | poder V2 no disjunto |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  const cseed = [];
  ESCADA.forEach((A, k) => {
    const d0 = medirBlocosDesloc(medidas.get("S19"), A, "M1", DESLOC_CSEED, ordenar);
    const d2 = medirBlocosDesloc(medidas.get("S19"), A, "M1", DESLOC_CSEED, ordenarV2);
    const delta = d0.fracaoInadmissivel - escadaV0[k].fracaoInadmissivel;
    cseed.push({ A, k, principal: escadaV0[k].fracaoInadmissivel, disjunto: d0.fracaoInadmissivel, delta, v2: d2.fracaoInadmissivel });
    rel.push(`| ${k} | ${hA(A)} | ${fmt(escadaV0[k].fracaoInadmissivel)} | ${fmt(d0.fracaoInadmissivel)} | ${delta >= 0 ? "+" : ""}${delta.toFixed(4)} | ${fmt(d2.fracaoInadmissivel)} | ${d2.hist.get(null) || 0} |`);
  });
  const maiorDelta = Math.max(...cseed.map((c) => Math.abs(c.delta)));
  rel.push("");
  rel.push(`maior |delta| entre os dois conjuntos, sobre os cinco degraus: ${maiorDelta.toFixed(4)} (erro binomial ~${ERRO_BINOMIAL}; incerteza de conjunto de seeds medida por T-117: ${INCERTEZA_SEED})`);
  const minDisj = cseed.reduce((a, c) => (c.disjunto < a.disjunto ? c : a));
  rel.push(`degrau de minimo no conjunto disjunto: k = ${minDisj.k} (A = ${hA(minDisj.A)} h, f19 = ${fmt(minDisj.disjunto)})`);
  rel.push("");

  // ---------- veredito ----------
  rel.push("## 10. VEREDITO CONTRA O CRITERIO DE MORTE");
  rel.push("");
  rel.push("Regra de leitura fixada no item 7 das Instrucoes do bundle, ANTES de qualquer numero.");
  rel.push("Duas condicoes CONJUNTIVAS: a tarefa falha se as duas valerem.");
  rel.push("");
  const minV0 = escadaV0.reduce((a, r, i) => (r.fracaoInadmissivel < a.f ? { f: r.fracaoInadmissivel, k: i } : a), { f: Infinity, k: -1 });
  const minV2 = escadaV2.reduce((a, r, i) => (r.fracaoInadmissivel < a.f ? { f: r.fracaoInadmissivel, k: i } : a), { f: Infinity, k: -1 });
  const condA = Math.abs(minV2.f - MIN_PUBLICADO) <= INCERTEZA_SEED;
  const piso = MIN_PUBLICADO - INCERTEZA_SEED;
  const abaixo = escadaV0.map((r, i) => ({ i, f: r.fracaoInadmissivel })).filter((x) => x.f < piso);
  const condB = abaixo.length === 0;
  rel.push(`minimo sob V0: k = ${minV0.k} (A = ${hA(ESCADA[minV0.k])} h), f19 = ${fmt(minV0.f)}`);
  rel.push(`minimo sob V2: k = ${minV2.k} (A = ${hA(ESCADA[minV2.k])} h), f19 = ${fmt(minV2.f)}`);
  rel.push("");
  rel.push(`CONDICAO A (literal, governante): |minV2 - ${MIN_PUBLICADO}| = |${fmt(minV2.f)} - ${MIN_PUBLICADO}| = ${Math.abs(minV2.f - MIN_PUBLICADO).toFixed(4)} <= ${INCERTEZA_SEED} ? ${condA ? "SIM — o mergulho SOBREVIVE na variante" : "NAO"}`);
  rel.push(`CONDICAO A (secundaria, contra o minimo da PROPRIA escada sob V0): |${fmt(minV2.f)} - ${fmt(minV0.f)}| = ${Math.abs(minV2.f - minV0.f).toFixed(4)} <= ${INCERTEZA_SEED} ? ${Math.abs(minV2.f - minV0.f) <= INCERTEZA_SEED ? "SIM" : "NAO"}`);
  rel.push(`CONDICAO B (julgada sobre V0): algum degrau com f19 < ${MIN_PUBLICADO} - ${INCERTEZA_SEED} = ${piso.toFixed(4)} ? ${abaixo.length ? `SIM (${abaixo.map((x) => `k=${x.i} f=${x.f.toFixed(4)}`).join(", ")}) — a condicao B NAO vale` : "NAO — a condicao B VALE"}`);
  rel.push(`CONDICAO B (secundaria, sobre V2): ${escadaV2.map((r, i) => (r.fracaoInadmissivel < piso ? `k=${i}` : null)).filter(Boolean).join(", ") || "nenhum degrau abaixo do piso"}`);
  rel.push("");
  const morte = condA && condB;
  rel.push(`CRITERIO DE MORTE: A = ${condA} E B = ${condB} => ${morte ? "DISPARA — a tarefa FALHA no sentido pre-registrado" : "NAO DISPARA"}`);
  rel.push("");
  rel.push(`poder do contraste V0 x V2 por degrau (seeds em que podiam divergir): ${poder.join(", ")}`);
  rel.push(`poder TOTAL sobre os cinco degraus: ${poder.reduce((a, b) => a + b, 0)} de ${5 * escadaV0[0].n} celulas-seed`);
  rel.push("");

  // ---------- sintese ----------
  rel.push("## 11. SINTESE DE VERIFICACAO");
  rel.push("");
  const tudo = [
    ["verbatimidade contra COD-T-114", verbatimOk],
    ["verbatimidade contra COD-T-115 (conciliada: so as modificadas declaradas diferem)", concilia115Ok],
    ["verbatimidade contra COD-T-117 (e o diff das 3 modificadas)", verbatim117Ok],
    ["ground truth 4a (MED-T-114 linha a linha)", gt4aOk],
    ["ground truth 4b (S19/S20 contra RES-T-114 3.2)", gt4bOk],
    ["ground truth 5a (escada de 9 degraus de MED-T-115)", gt5aOk],
    ["ground truth 5b (os 3 degraus herdados de MED-T-117)", gt5bOk],
    ["C-zero e C-sat", controlesOk],
    ["identidade medirBlocosDesloc(desloc=0) x medirBlocos", identOk],
    ["nenhum degrau forcado por aritmetica de intervalo", !algumForcado],
  ];
  for (const [nome, ok] of tudo) rel.push(`  ${ok ? "PASSOU" : "FALHOU"} — ${nome}`);
  const todosOk = tudo.every(([, ok]) => ok);
  rel.push("");
  rel.push(`VEREDITO DE VERIFICACAO: ${todosOk ? "todos os niveis passaram; os numeros acima valem" : "ALGUM NIVEL FALHOU — NENHUM numero deste programa vale (papel, secao 3)"}`);
  rel.push("");
  rel.push(`tempo de relogio de parede: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.stdout.write(rel.join("\n") + "\n");
}

main();
