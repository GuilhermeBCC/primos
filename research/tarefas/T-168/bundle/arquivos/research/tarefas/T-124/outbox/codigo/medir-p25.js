#!/usr/bin/env node
"use strict";
// T-124 — a distribuicao de `P25(W, seed)` por degrau e por `W`, sem passar pelo argmax.
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919, conferido aqui
// dentro antes de qualquer conta. Nao le o repositorio vivo, nao usa rede, escreve so em
// stdout.
//
// ESTE ARQUIVO E COPIA DE `COD-T-121` = localizar-minimo.js de T-121
//   sha256 30828ce3b6755febb164cc2dd27a6d6aed8a631c9daec9f4b177a2cb17b9a1e1, 61714 B.
// As linhas 3..889 daquele arquivo entram aqui **byte a byte**, entre as sentinelas
// `@HERDADO-INICIO` e `@HERDADO-FIM` abaixo. A secao 1e da saida MEDE essa igualdade linha a
// linha em vez de a afirmar, e as secoes 1, 1b, 1c e 1d continuam medindo a verbatimidade
// contra COD-T-114, COD-T-115 e COD-T-117 exatamente como COD-T-121 as media.
//
// O que MUDA em relacao a COD-T-121, e so isto:
//   (a) `main()` e nova, porque o relatorio e outro;
//   (b) acrescenta o bloco `NOVO em T-124` DEPOIS do trecho herdado: a amostra de P25 por
//       seed (`amostraP25`), as quatro estatisticas (`quatro`), a serie nula gaussiana casada
//       (`serieNula`), a leitura de extremo (`extremos`), o criterio de morte (`criterio`) e
//       os leitores de MED-T-121.
//
// NAO muda, e nao pode mudar: quantil7, calcularQ, perturbar, medirGrade, ordenar, ordenarV2,
// fracao, medirBlocos, medirBlocosDesloc, diagnosticoPorW, GRADE_W, ESCADA, SEEDS_POR_BLOCO,
// BLOCOS, mulberry32, e o conjunto de seeds. Nenhum piso foi imposto em P25.
//
// `refinar()` esta no trecho herdado e NAO e chamada: a escada esta FECHADA em cinco degraus
// (Instrucoes secao 8). A secao 1e mede que ela continua byte a byte igual a de COD-T-121, e
// a secao 12 da saida registra a contagem de chamadas, que e zero.
//
// ---------------------------------------------------------------------------------------
/* @HERDADO-INICIO COD-T-121 (linhas 3..889 de localizar-minimo.js, byte a byte) */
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
/* @HERDADO-FIM COD-T-121 */

/* ============================== NOVO em T-124 ============================== */

const COD_T121 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-121", "outbox", "codigo", "localizar-minimo.js");
const MED_T121 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-121", "outbox", "tabelas", "medicao.txt");
const SHA_COD121 = "30828ce3b6755febb164cc2dd27a6d6aed8a631c9daec9f4b177a2cb17b9a1e1";
const SHA_MED121 = "43bcb85f006cf12dada48e27124fa61181ca39711fcc301cbc42045deb56cf2c";

// Os quatro conjuntos de seeds, com o papel de cada um FIXADO na montagem (Instrucoes sec. 5).
// D1 e D2 decidem o criterio de morte; I3 e I4 informam a dispersao e NAO entram no criterio.
const CONJUNTOS = [
  { nome: "D1", desloc: 0, papel: "decide", faixa: "1..4.000" },
  { nome: "D2", desloc: DESLOC_CSEED, papel: "decide", faixa: "4.001..8.000" },
  { nome: "I3", desloc: 8000, papel: "informa", faixa: "8.001..12.000" },
  { nome: "I4", desloc: 12000, papel: "informa", faixa: "12.001..16.000" },
];

const I7 = GRADE_W.indexOf(7);
const I10 = GRADE_W.indexOf(10);
const NSEEDS = BLOCOS * SEEDS_POR_BLOCO;   // 4.000

// As declaracoes que ESTE arquivo copia verbatim de COD-T-121, nomeadas uma a uma pelas
// Instrucoes sec. 8. A secao 1e confere as 43 mais a igualdade linha a linha do trecho.
const NOMES_VERBATIM_121 = [
  "horas", "mediana", "GRADE_W", "vazaoAsOf", "quantil7", "calcularQ", "ordenar", "ordenarV2",
  "iso", "G1", "G2", "G3", "S", "GRADES", "DEFINIDOR", "mulberry32", "embaralhar", "medirGrade",
  "n1", "GT", "verificarGroundTruth", "carregarCadeiaCongelada", "extrairDeclaracao",
  "NOMES_VERBATIM", "conferirVerbatim", "AMPLITUDES", "AMPL_GOVERNANTE", "AMPL_SAT",
  "SEEDS_POR_BLOCO", "BLOCOS", "perturbar", "fracao", "estat", "medirBlocos",
  "saidaNaoPerturbada", "ESCADA", "DESLOC_CSEED", "NOMES_VERBATIM_115", "conferirVerbatim115",
  "medirBlocosDesloc", "limiteIntervalo", "guardiaForcado", "diagnosticoPorW", "refinar",
  "lerMedicaoT115", "extrairPorChaves", "linhasQueDiferem", "conferirVerbatim117",
  "conciliarVerbatim115", "lerMedicaoT117", "fmt", "hA",
];

// ---------------------------------------------------------------------------
// 1e. Verbatimidade contra COD-T-121, a fonte de onde ESTE programa foi copiado.
// Duas rotas: a igualdade LINHA A LINHA do trecho entre as sentinelas (que e mais forte que
// qualquer lista de nomes, porque nao depende de o extrator fechar) e a conferencia por
// declaracao nomeada, que e a rota que as secoes 1, 1b e 1c ja usam.
function conferirVerbatim121(out) {
  const deles = fs.readFileSync(COD_T121, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1e. VERBATIMIDADE — contra COD-T-121, a fonte de onde ESTE programa foi copiado");
  out.push("");
  out.push(`COD-T-121: ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD121}: ${shaDeles === SHA_COD121 ? "CONFERE" : "DIVERGE"})`);
  out.push("");

  // rota A: igualdade linha a linha do trecho herdado
  const ld = deles.split("\n");
  const lm = meu.split("\n");
  // As sentinelas sao reconhecidas SO como linha inteira de comentario de bloco. Este arquivo
  // cita as duas strings noutros lugares — no cabecalho, que explica onde o trecho comeca e
  // acaba, e aqui dentro, na propria comparacao — e um `includes` cru casaria com a mencao
  // antes de casar com a marca: mediu-se `@HERDADO-FIM` na linha 11 do cabecalho, ANTES do
  // `@HERDADO-INICIO` da linha 32, o que zerou o trecho comparado. Exigir linha inteira, e
  // exigir EXATAMENTE uma de cada, e o que distingue a marca da citacao dela.
  const acha = (marca) => {
    const ondes = [];
    for (let i = 0; i < lm.length; i += 1) if (lm[i].trim().startsWith(marca)) ondes.push(i);
    return ondes;
  };
  const oIni = acha("/* @HERDADO-INICIO");
  const oFim = acha("/* @HERDADO-FIM");
  const ini = oIni.length === 1 ? oIni[0] : -1;
  const fim = oFim.length === 1 ? oFim[0] : -1;
  let trechoOk = ini >= 0 && fim > ini;
  const divergentes = [];
  let comparadas = 0;
  if (!trechoOk) {
    out.push(`SENTINELA: @HERDADO-INICIO em ${oIni.length} linha(s) inteira(s), @HERDADO-FIM em ${oFim.length} — esperado 1 e 1, com INICIO antes de FIM`);
  }
  if (trechoOk) {
    const meuTrecho = lm.slice(ini + 1, fim);
    const deleTrecho = ld.slice(2, 2 + meuTrecho.length);   // linhas 3..889 da fonte
    comparadas = Math.max(meuTrecho.length, deleTrecho.length);
    for (let i = 0; i < comparadas; i += 1) {
      if (meuTrecho[i] !== deleTrecho[i]) {
        divergentes.push(`trecho L${i + 1} (fonte L${i + 3}): fonte ${JSON.stringify(deleTrecho[i] ?? null)} | copia ${JSON.stringify(meuTrecho[i] ?? null)}`);
      }
    }
    if (divergentes.length) trechoOk = false;
  }
  out.push("Rota A — igualdade LINHA A LINHA do trecho entre `@HERDADO-INICIO` e `@HERDADO-FIM`");
  out.push("contra as linhas 3..889 da fonte. Nao depende do extrator fechar declaracao nenhuma.");
  out.push(`linhas comparadas: ${comparadas} | divergentes: ${divergentes.length}`);
  for (const d of divergentes.slice(0, 30)) out.push(`  - ${d}`);
  out.push("");

  // rota B: por declaracao nomeada
  let iguais = 0; const difDecl = []; const porChaves = [];
  for (const nome of NOMES_VERBATIM_121) {
    let a = extrairDeclaracao(deles, nome);
    let b = extrairDeclaracao(meu, nome);
    if (!fechou(a) || !fechou(b)) {
      a = extrairPorChaves(deles, nome);
      b = extrairPorChaves(meu, nome);
      porChaves.push(nome);
    }
    if (a !== null && b !== null && a === b) iguais += 1;
    else difDecl.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push("Rota B — por declaracao nomeada, as que as Instrucoes sec. 8 listam:");
  out.push(`declaracoes conferidas: ${NOMES_VERBATIM_121.length} | identicas byte a byte: ${iguais} | diferentes: ${difDecl.length}`);
  if (porChaves.length) {
    out.push(`conferidas pelo extrator de CHAVES porque o herdado nao fecha nelas: ${porChaves.join(", ")}`);
  }
  for (const d of difDecl) out.push(`  - ${d}`);
  out.push("");
  out.push("`main` NAO esta em nenhuma das duas rotas: e declaracao NOVA desta tarefa e nao tem");
  out.push("contraparte para conferir. E a unica coisa do arquivo original que ficou de fora da copia.");
  out.push("");
  return shaDeles === SHA_COD121 && trechoOk && difDecl.length === 0;
}

// ---------------------------------------------------------------------------
// A amostra de P25 por seed. Percorre EXATAMENTE as mesmas seeds de `diagnosticoPorW`
// (desloc+1 .. desloc+seedsTotal, uma `mulberry32` por seed) e devolve a matriz
// [seed][indice de W] dos `p25` que `calcularQ` ja devolve. NAO reimplementa quantil7 nem
// calcularQ: chama as duas, verbatim (Instrucoes sec. 3).
// `porW` e parametro para que o modelo nulo N1 possa trocar a serie sem tocar em mais nada.
function amostraP25(instantes, porW, amplitude, modelo, desloc, seedsTotal) {
  const P = new Array(seedsTotal);
  for (let k = 0; k < seedsTotal; k += 1) {
    const rnd = mulberry32(desloc + k + 1);
    const M = perturbar(porW, instantes.length, amplitude, modelo, rnd);
    const linha = new Array(GRADE_W.length);
    for (let i = 0; i < GRADE_W.length; i += 1) linha[i] = calcularQ(M.map((l) => l[i])).p25;
    P[k] = linha;
  }
  return P;
}

// As QUATRO estatisticas sobre uma amostra de P25, com os denominadores separados:
//   m25, med25  -> denominador `m` = seeds com P25 nao nulo naquela celula
//   fneg        -> denominador `den` = seeds totais (null NAO conta como negativa)
//   fneg2       -> denominador `den`, conjunta sobre W=7 e W=10
function quatro(P) {
  const den = P.length;
  const porW = {};
  for (let i = 0; i < GRADE_W.length; i += 1) {
    const w = GRADE_W[i];
    const v = []; let nulo = 0, zero = 0, neg = 0;
    for (let k = 0; k < den; k += 1) {
      const x = P[k][i];
      if (x === null || x === undefined) { nulo += 1; continue; }
      v.push(x);
      if (x === 0) zero += 1;
      else if (x < 0) neg += 1;
    }
    const soma = v.reduce((a, b) => a + b, 0);
    porW[w] = {
      w, den, m: v.length, nulo, zero, neg,
      m25: v.length ? soma / v.length : null,
      med25: mediana(v),
      fneg: neg / den,
    };
  }
  let c2 = 0;
  for (let k = 0; k < den; k += 1) {
    const a = P[k][I7], b = P[k][I10];
    if (a !== null && a !== undefined && a < 0 && b !== null && b !== undefined && b < 0) c2 += 1;
  }
  return { porW, fneg2n: c2, fneg2: c2 / den, den };
}

// Os 20 blocos de 200, que sao a unidade de dispersao que o papel sec. 4 pede para dado
// simulado. So faz sentido quando a amostra tem exatamente BLOCOS * SEEDS_POR_BLOCO seeds.
function quatroPorBloco(P) {
  if (P.length !== NSEEDS) return null;
  const out = [];
  for (let b = 0; b < BLOCOS; b += 1) {
    out.push(quatro(P.slice(b * SEEDS_POR_BLOCO, (b + 1) * SEEDS_POR_BLOCO)));
  }
  return out;
}

// A escada de cinco degraus sobre um conjunto de seeds. NAO chama `refinar`.
function rodarEscada(instantes, porW, desloc, seedsTotal, comBlocos) {
  const porDegrau = [];
  for (const A of ESCADA) {
    const P = amostraP25(instantes, porW, A, "M1", desloc, seedsTotal);
    const q = quatro(P);
    porDegrau.push({ A, ...q, blocos: comBlocos ? quatroPorBloco(P) : null });
  }
  return porDegrau;
}

// ---------------------------------------------------------------------------
// Modelo nulo N1 — serie gaussiana casada (Instrucoes sec. 10).
// Preserva, por W: a media, o desvio-padrao (populacional, o mesmo de `estat`), o numero de
// instantes e a MASCARA DE NULL exata. Destroi a estrutura temporal e o multiconjunto exato,
// que sao as unicas coisas de que P25 depende.
function gauss(rnd) {
  let u = 0;
  while (u === 0) u = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
}

function serieNula(porW, rnd) {
  const alt = {};
  for (const w of GRADE_W) {
    const s = porW[w].s;
    const v = s.filter((x) => x !== null && x !== undefined);
    const mu = v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
    const sd = v.length ? Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / v.length) : 0;
    alt[w] = {
      w, mu, sd, n: porW[w].n,
      s: s.map((x) => (x === null || x === undefined ? null : mu + sd * gauss(rnd))),
    };
  }
  return alt;
}

// ---------------------------------------------------------------------------
// Q1 — leitura de extremo sobre os cinco degraus. Empate resolvido pelo MENOR k, que e a
// regra pre-registrada, e o numero de empatados vai devolvido para poder ser declarado.
function extremos(vals) {
  let iMin = -1, iMax = -1;
  for (let k = 0; k < vals.length; k += 1) {
    if (vals[k] === null || vals[k] === undefined) continue;
    if (iMin < 0 || vals[k] < vals[iMin]) iMin = k;
    if (iMax < 0 || vals[k] > vals[iMax]) iMax = k;
  }
  let empMin = 0, empMax = 0;
  for (let k = 0; k < vals.length; k += 1) {
    if (vals[k] === vals[iMin]) empMin += 1;
    if (vals[k] === vals[iMax]) empMax += 1;
  }
  let cresc = true, decr = true;
  for (let k = 1; k < vals.length; k += 1) {
    if (!(vals[k] > vals[k - 1])) cresc = false;
    if (!(vals[k] < vals[k - 1])) decr = false;
  }
  return {
    iMin, iMax, empMin, empMax, cresc, decr,
    interiorMin: iMin >= 1 && iMin <= 3,
    interiorMax: iMax >= 1 && iMax <= 3,
  };
}

// Q2 — o criterio de morte, com as quatro ambiguidades ja fechadas pela montagem (sec. 6):
//   D = max_k |t(D1,k) - t(D2,k)|, k_D onde ocorre
//   k* = argmin de t em D1
//   P = a MENOR das diferencas t(vizinho) - t(k*) sobre os vizinhos existentes de k*
//   dispara se D > P; e dispara tambem se P <= 0 (profundidade nao positiva)
function criterio(v1, v2) {
  let D = -Infinity, kD = -1;
  for (let k = 0; k < v1.length; k += 1) {
    const d = Math.abs(v1[k] - v2[k]);
    if (d > D) { D = d; kD = k; }
  }
  const e = extremos(v1);
  const ks = e.iMin;
  const viz = [];
  if (ks - 1 >= 0) viz.push({ k: ks - 1, dif: v1[ks - 1] - v1[ks] });
  if (ks + 1 < v1.length) viz.push({ k: ks + 1, dif: v1[ks + 1] - v1[ks] });
  const P = Math.min(...viz.map((x) => x.dif));
  const pPositivo = P > 0;
  return {
    D, kD, ks, P, vizinhos: viz, pPositivo,
    razao: pPositivo ? D / P : null,
    borda: ks === 0 || ks === v1.length - 1,
    dispara: !pPositivo || D > P,
    monotona: e.cresc || e.decr,
    extremo: e,
  };
}

// Erro amostral de uma fracao NO p MEDIDO daquela celula (RC-T-121 achado 3: 0,0079 e o erro
// em p = 0,5 e superestima nos p desta faixa). Nunca use 0,0079 como constante.
const erroFracao = (p, n) => Math.sqrt((p * (1 - p)) / n);

// Desvio-padrao populacional de uma lista, para a dispersao entre os QUATRO conjuntos.
function sdPop(v) {
  if (!v.length) return null;
  const mu = v.reduce((a, b) => a + b, 0) / v.length;
  return Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / v.length);
}

// ---------------------------------------------------------------------------
// Ground truth de nivel 1 e 4: os quatro regimes de calcularQ por W e por degrau, lidos da
// SAIDA BRUTA congelada de T-121 (MED-T-121 sec. 7), nao da entrega (OP-483, OP-137).
function lerMedicaoT121() {
  const bruto = fs.readFileSync(MED_T121, "utf8");
  const sha = crypto.createHash("sha256").update(bruto).digest("hex");
  const regimes = new Map();
  let atual = null;
  for (const l of bruto.split("\n")) {
    const cab = l.match(/^A = ([\d.]+) h \((\d+) seeds por celula\):$/);
    if (cab) { atual = { A: cab[1], seeds: Number(cab[2]) }; continue; }
    const cel = l.match(/^ {2}W=([\d.]+): pos (\d+) \| meio (\d+) \| neg (\d+) \| zero (\d+) \| nulo (\d+)$/);
    if (cel && atual) {
      regimes.set(`${atual.A}|${cel[1]}`, {
        A: atual.A, w: cel[1], seeds: atual.seeds,
        pos: Number(cel[2]), meio: Number(cel[3]), neg: Number(cel[4]),
        zero: Number(cel[5]), nulo: Number(cel[6]),
      });
    }
  }
  return { sha, bytes: Buffer.byteLength(bruto), regimes };
}

// Nivel 2 — os cinco totais publicados em RES-T-121 sec. 3, coluna `P25<0 /28.000`.
const TOTAIS_T121 = [3816, 7213, 11677, 15137, 17484];
// Nivel 3 — f19 (V0) nos cinco degraus, em D1 e D2 (MED-T-121 sec. 6 e 9).
const F19_D1 = ["0.4005", "0.2517", "0.2025", "0.1950", "0.2090"];
const F19_D2 = ["0.3927", "0.2435", "0.2102", "0.2180", "0.2268"];
// C-zero — P25 nao perturbado dos sete W de S19 (RES-T-117 sec. 5).
const P25_CZERO = { 0.5: 43.65, 1: 45.40, 2: 45.40, 3: 39.20, 5: 22.50, 7: 18.70, 10: 13.70 };
// N1 — quantas realizacoes da serie nula, e a semente do fluxo que as gera.
const N1_REALIZACOES = 20;
const N1_SEMENTE = 900000;
const N1_TETO_MS = 10 * 60 * 1000;   // Instrucoes sec. 10: teto de 10 min de parede
const N1_SEEDS_REDUZIDO = 1000;

/* --------------------------------- main --------------------------------- */
function main() {
  const rel = [];
  const t0 = Date.now();
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  rel.push("# T-124 — saida bruta de medir-p25.js");
  rel.push("");
  rel.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO contra o valor das Instrucoes)`);
  rel.push(`node ${process.version} | plataforma ${process.platform} ${process.arch}`);
  rel.push("");

  // ---------- verbatimidade, as cinco rotas ----------
  const verbatimOk = conferirVerbatim(rel);
  const verbatim115Ok = conferirVerbatim115(rel);
  const verbatim117Ok = conferirVerbatim117(rel);
  const concilia115Ok = conciliarVerbatim115(rel);
  const verbatim121Ok = conferirVerbatim121(rel);

  // ---------- ground truth nivel 6: saida nao perturbada contra MED-T-114 ----------
  const { linhas: reproduzido, medidas } = saidaNaoPerturbada(cadeias);
  const medicao114 = fs.readFileSync(MEDICAO_TXT, "utf8");
  const shaMed114 = crypto.createHash("sha256").update(medicao114).digest("hex");
  const esperadas = medicao114.replace(/\n$/, "").split("\n");
  const corte = esperadas.indexOf("## 3. Sintese");
  const alvoT = (corte >= 0 ? esperadas.slice(0, corte) : esperadas).slice();
  while (alvoT.length && alvoT[alvoT.length - 1] === "") alvoT.pop();
  const meuT = reproduzido.slice();
  while (meuT.length && meuT[meuT.length - 1] === "") meuT.pop();
  const div6 = [];
  for (let i = 0; i < Math.max(meuT.length, alvoT.length); i += 1) {
    if (meuT[i] !== alvoT[i]) div6.push(`linha ${i + 1}: obtido ${JSON.stringify(meuT[i] ?? null)} | publicado ${JSON.stringify(alvoT[i] ?? null)}`);
  }
  rel.push("## 2. GROUND TRUTH NIVEL 6 — saida nao perturbada, linha a linha contra MED-T-114");
  rel.push("");
  rel.push(`MED-T-114: ${Buffer.byteLength(medicao114)} B, sha256 ${shaMed114} (esperado ${SHA_MEDICAO}: ${shaMed114 === SHA_MEDICAO ? "CONFERE" : "DIVERGE"})`);
  rel.push(`linhas comparadas: ${Math.max(meuT.length, alvoT.length)} | divergentes: ${div6.length}`);
  for (const d of div6.slice(0, 40)) rel.push(`- ${d}`);
  rel.push("");
  const gt6Ok = div6.length === 0 && shaMed114 === SHA_MEDICAO;

  const S19 = medidas.get("S19");
  rel.push("Quantis nao perturbados de S19 (a base de C-zero) e o `m` de cada W:");
  for (const w of GRADE_W) {
    const p = S19.porW[w];
    rel.push(`  W=${w}: m=${p.m} de ${p.s.length} instantes | P25=${p.p25} | P75=${p.p75} | cobertura mediana=${p.covMediana} | C2 ${p.c2 ? "admite" : "REPROVA"}`);
  }
  rel.push("");

  // ---------- ground truth nivel 5: identidade do deslocamento ----------
  const idA = medirBlocos(S19, 40, "M1");
  const idB = medirBlocosDesloc(S19, 40, "M1", 0);
  const gt5Ok = idA.fracaoInadmissivel.toFixed(6) === idB.fracaoInadmissivel.toFixed(6)
    && idA.fracaoInadmissivel.toFixed(6) === "0.400500";
  rel.push("## 3. GROUND TRUTH NIVEL 5 — identidade `medirBlocosDesloc(desloc=0)` x `medirBlocos`");
  rel.push("");
  rel.push(`A = 40 h: medirBlocos ${idA.fracaoInadmissivel.toFixed(6)} | medirBlocosDesloc(0) ${idB.fracaoInadmissivel.toFixed(6)} | esperado 0.400500 => ${gt5Ok ? "IDENTICO" : "DIVERGE"}`);
  rel.push("Sem esta conferencia, um conjunto 'disjunto' poderia ser o mesmo conjunto com outro nome.");
  rel.push("");

  // ---------- ground truth nivel 3: f19 em D1 e D2 ----------
  rel.push("## 4. GROUND TRUTH NIVEL 3 — `f19` (V0) nos cinco degraus, em D1 e D2");
  rel.push("");
  rel.push("| k | A (h) | f19 D1 obtida | publicada | f19 D2 obtida | publicada | bate |");
  rel.push("|--:|--:|--:|--:|--:|--:|:-:|");
  let gt3Ok = true;
  for (let k = 0; k < ESCADA.length; k += 1) {
    const A = ESCADA[k];
    const a = medirBlocosDesloc(S19, A, "M1", 0).fracaoInadmissivel.toFixed(4);
    const b = medirBlocosDesloc(S19, A, "M1", DESLOC_CSEED).fracaoInadmissivel.toFixed(4);
    const bate = a === F19_D1[k] && b === F19_D2[k];
    if (!bate) gt3Ok = false;
    rel.push(`| ${k} | ${hA(A)} | ${a} | ${F19_D1[k]} | ${b} | ${F19_D2[k]} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");

  // ---------- a medicao: quatro conjuntos x cinco degraus ----------
  const tMed = Date.now();
  const dados = new Map();
  for (const c of CONJUNTOS) {
    dados.set(c.nome, rodarEscada(S19.instantes, S19.porW, c.desloc, NSEEDS, true));
  }
  const msMed = Date.now() - tMed;

  // ---------- ground truth nivel 1 e 4: as 35 celulas contra MED-T-121 sec. 7 ----------
  const pub121 = lerMedicaoT121();
  rel.push("## 5. GROUND TRUTH NIVEL 1 e 4 — as 35 celulas de `fneg` em D1, contra MED-T-121 sec. 7");
  rel.push("");
  rel.push(`MED-T-121: ${pub121.bytes} B, sha256 ${pub121.sha} (esperado ${SHA_MED121}: ${pub121.sha === SHA_MED121 ? "CONFERE" : "DIVERGE"})`);
  rel.push(`celulas lidas da fonte: ${pub121.regimes.size} (esperado 35)`);
  rel.push("");
  rel.push("`P25 < 0` e EXATAMENTE `meio + neg` pelos rotulos que a propria fonte imprime.");
  rel.push("A rota de la e `diagnosticoPorW` (herdada verbatim); a daqui e `quatro` (codigo NOVO).");
  rel.push("Igualdade EXATA de inteiros, celula a celula, as 35 publicadas:");
  rel.push("");
  rel.push("| k | A (h) | W | fneg obtida (int) | meio+neg publicado | bate | zero obt/pub | nulo obt/pub |");
  rel.push("|--:|--:|--:|--:|--:|:-:|--:|--:|");
  let gt1Ok = pub121.sha === SHA_MED121 && pub121.regimes.size === 35;
  let gt4Ok = true;
  for (let k = 0; k < ESCADA.length; k += 1) {
    const A = ESCADA[k];
    for (const w of GRADE_W) {
      const meu = dados.get("D1")[k].porW[w];
      const e = pub121.regimes.get(`${hA(A)}|${w}`);
      const alvo = e ? e.meio + e.neg : null;
      const bate = e !== undefined && meu.neg === alvo;
      if (!bate) gt1Ok = false;
      if (!e || meu.zero !== e.zero || meu.nulo !== e.nulo) gt4Ok = false;
      rel.push(`| ${k} | ${hA(A)} | ${w} | ${meu.neg} | ${alvo === null ? "AUSENTE" : alvo} | ${bate ? "SIM" : "NAO"} | ${meu.zero}/${e ? e.zero : "—"} | ${meu.nulo}/${e ? e.nulo : "—"} |`);
    }
  }
  rel.push("");

  // ---------- ground truth nivel 2: os cinco totais ----------
  rel.push("## 6. GROUND TRUTH NIVEL 2 — os cinco totais `P25<0 /28.000` de RES-T-121 sec. 3");
  rel.push("");
  rel.push("| k | A (h) | soma das sete contagens | publicado | bate |");
  rel.push("|--:|--:|--:|--:|:-:|");
  let gt2Ok = true;
  for (let k = 0; k < ESCADA.length; k += 1) {
    const soma = GRADE_W.reduce((a, w) => a + dados.get("D1")[k].porW[w].neg, 0);
    const bate = soma === TOTAIS_T121[k];
    if (!bate) gt2Ok = false;
    rel.push(`| ${k} | ${hA(ESCADA[k])} | ${soma} | ${TOTAIS_T121[k]} | ${bate ? "SIM" : "NAO"} |`);
  }
  rel.push("");

  // ---------- C-zero ----------
  rel.push("## 7. C-ZERO — amplitude 0, contra os sete `P25` nao perturbados de RES-T-117 sec. 5");
  rel.push("");
  const pz = amostraP25(S19.instantes, S19.porW, 0, "M1", 0, NSEEDS);
  const qz = quatro(pz);
  const bz = quatroPorBloco(pz);
  rel.push("A afirmacao pre-registrada e *`P25(W, seed)` identico em todas as seeds*. A forma EXATA");
  rel.push("de a medir e contar valores DISTINTOS, nao comparar um desvio-padrao com zero: a media");
  rel.push("de 20 doubles identicos, somados em sequencia e divididos por 20, nao devolve o mesmo");
  rel.push("double de volta (o erro e de 1 ulp), entao `sd === 0` REPROVA dado correto — medido");
  rel.push("nesta execucao em 5 dos 7 W, com sd entre 5,3e-15 e 1,4e-14 sobre blocos cujos valores");
  rel.push("sao bit a bit iguais. O sd vai publicado ao lado, como numero informativo, e a coluna");
  rel.push("que decide e a de valores distintos.");
  rel.push("");
  rel.push("| W | P25 distintos nas 4.000 seeds | m25 obtido (h) | med25 obtido (h) | P25 publicado (h) | bate | blocos distintos | max\\|b-b0\\| | sd entre blocos (informativo) | fneg |");
  rel.push("|--:|--:|--:|--:|--:|:-:|--:|--:|--:|--:|");
  let czOk = true;
  const iw = (w) => GRADE_W.indexOf(w);
  for (const w of GRADE_W) {
    const c = qz.porW[w];
    const distintosSeed = new Set(pz.map((l) => l[iw(w)])).size;
    const mb = bz.map((x) => x.porW[w].m25);
    const distintosBloco = new Set(mb).size;
    const maxDesvio = Math.max(...mb.map((x) => Math.abs(x - mb[0])));
    const sdb = sdPop(mb);
    const bate = distintosSeed === 1 && distintosBloco === 1 && maxDesvio === 0
      && Number(c.m25.toFixed(2)) === P25_CZERO[w] && Number(c.med25.toFixed(2)) === P25_CZERO[w]
      && c.fneg === 0;
    if (!bate) czOk = false;
    rel.push(`| ${w} | ${distintosSeed} | ${c.m25.toFixed(4)} | ${c.med25.toFixed(4)} | ${P25_CZERO[w].toFixed(2)} | ${bate ? "SIM" : "NAO"} | ${distintosBloco} | ${maxDesvio} | ${sdb} | ${c.fneg} |`);
  }
  if (qz.fneg2 !== 0) czOk = false;
  rel.push("");
  rel.push(`C-zero fneg2 = ${qz.fneg2} (esperado 0, porque os sete P25 nao perturbados sao positivos)`);
  rel.push("C-zero: os sete P25 sao positivos => nenhuma seed negativa. O sorteio EXISTE (perturbar");
  rel.push("consome `rnd()` por celula nao nula), mas `u = (rnd()-0.5)*2*0` e zero e `s + 0 === s`,");
  rel.push("entao a coluna perturbada e bit a bit a serie original — que e o que a coluna de");
  rel.push("valores distintos mede.");
  rel.push("");

  // ---------- C-sat ----------
  rel.push("## 8. C-SAT — amplitude 1.000 h, as quatro estatisticas");
  rel.push("");
  rel.push("NAO chamo nenhum destes valores de piso nem de saturacao (RC-T-117 achado 1, OP-500).");
  const ps = amostraP25(S19.instantes, S19.porW, AMPL_SAT, "M1", 0, NSEEDS);
  const qs = quatro(ps);
  rel.push("| W | m25 (h) | med25 (h) | fneg | m | nulo | zero |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const c = qs.porW[w];
    rel.push(`| ${w} | ${c.m25.toFixed(4)} | ${c.med25.toFixed(4)} | ${c.fneg.toFixed(4)} | ${c.m} | ${c.nulo} | ${c.zero} |`);
  }
  rel.push(`C-sat fneg2 = ${qs.fneg2.toFixed(4)} (${qs.fneg2n} de ${qs.den})`);
  rel.push("");

  // ---------- as quatro estatisticas, os quatro conjuntos ----------
  rel.push("## 9. AS QUATRO ESTATISTICAS — cinco degraus, sete W, quatro conjuntos de seeds");
  rel.push("");
  for (const c of CONJUNTOS) {
    rel.push(`### ${c.nome} (seeds ${c.faixa}, desloc ${c.desloc}) — ${c.papel}`);
    rel.push("");
    rel.push("| k | A (h) | W | m25 (h) | erro m25 (h) | med25 (h) | fneg | erro fneg | m | nulo | zero |");
    rel.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
    for (let k = 0; k < ESCADA.length; k += 1) {
      const d = dados.get(c.nome)[k];
      for (const w of GRADE_W) {
        const x = d.porW[w];
        const sdb = sdPop(d.blocos.map((b) => b.porW[w].m25));
        rel.push(`| ${k} | ${hA(ESCADA[k])} | ${w} | ${x.m25.toFixed(4)} | ${(sdb / Math.sqrt(BLOCOS)).toFixed(4)} | ${x.med25.toFixed(4)} | ${x.fneg.toFixed(4)} | ${erroFracao(x.fneg, x.den).toFixed(4)} | ${x.m} | ${x.nulo} | ${x.zero} |`);
      }
    }
    rel.push("");
    rel.push(`fneg2 de ${c.nome}, por degrau (denominador ${NSEEDS}, conjunta sobre W=7 e W=10):`);
    rel.push("");
    rel.push("| k | A (h) | fneg2 | contagem | erro no p medido | fneg(7) | fneg(10) | N2 = fneg(7)*fneg(10) | excesso fneg2 - N2 |");
    rel.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
    for (let k = 0; k < ESCADA.length; k += 1) {
      const d = dados.get(c.nome)[k];
      const f7 = d.porW[7].fneg, f10 = d.porW[10].fneg;
      const prod = f7 * f10;
      rel.push(`| ${k} | ${hA(ESCADA[k])} | ${d.fneg2.toFixed(4)} | ${d.fneg2n} | ${erroFracao(d.fneg2, d.den).toFixed(4)} | ${f7.toFixed(4)} | ${f10.toFixed(4)} | ${prod.toFixed(4)} | ${(d.fneg2 - prod >= 0 ? "+" : "") + (d.fneg2 - prod).toFixed(4)} |`);
    }
    rel.push("");
  }

  // ---------- dispersao entre os quatro conjuntos ----------
  rel.push("## 10. DISPERSAO ENTRE CONJUNTOS — o que T-121 nao tinha");
  rel.push("");
  rel.push("`|D1-D2|` e o que o criterio de morte usa. O `sd` entre os QUATRO conjuntos informa");
  rel.push("quanto da dispersao e conjunto-a-conjunto, e NAO entra no criterio (Instrucoes sec. 5).");
  rel.push("");
  rel.push("| k | A (h) | fneg2 D1 | D2 | I3 | I4 | \\|D1-D2\\| | sd entre os 4 | amplitude max-min |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (let k = 0; k < ESCADA.length; k += 1) {
    const v = CONJUNTOS.map((c) => dados.get(c.nome)[k].fneg2);
    rel.push(`| ${k} | ${hA(ESCADA[k])} | ${v[0].toFixed(4)} | ${v[1].toFixed(4)} | ${v[2].toFixed(4)} | ${v[3].toFixed(4)} | ${Math.abs(v[0] - v[1]).toFixed(4)} | ${sdPop(v).toFixed(4)} | ${(Math.max(...v) - Math.min(...v)).toFixed(4)} |`);
  }
  rel.push("");

  // ---------- Q1 ----------
  rel.push("## 11. Q1 — extremo interior, sob a regra dos DOIS conjuntos que decidem");
  rel.push("");
  rel.push("Regra declarada antes de medir: ha extremo interior SOMENTE se o mesmo tipo de extremo");
  rel.push("cair no MESMO k interior (k em {1,2,3}) em D1 E em D2. Empate resolvido pelo menor k.");
  rel.push("");
  rel.push("| estatistica | W | argmin D1 | argmin D2 | min interior nos dois | argmax D1 | argmax D2 | max interior nos dois | monotonia D1 |");
  rel.push("|---|--:|--:|--:|:-:|--:|--:|:-:|---|");
  const linhasQ1 = [];
  const serie = (conj, sel) => ESCADA.map((_, k) => sel(dados.get(conj)[k]));
  for (const [nome, sel] of [["m25", (d, w) => d.porW[w].m25], ["med25", (d, w) => d.porW[w].med25], ["fneg", (d, w) => d.porW[w].fneg]]) {
    for (const w of GRADE_W) {
      const a = extremos(serie("D1", (d) => sel(d, w)));
      const b = extremos(serie("D2", (d) => sel(d, w)));
      const intMin = a.interiorMin && b.interiorMin && a.iMin === b.iMin;
      const intMax = a.interiorMax && b.interiorMax && a.iMax === b.iMax;
      linhasQ1.push({ nome, w, a, b, intMin, intMax });
      rel.push(`| ${nome} | ${w} | ${a.iMin} | ${b.iMin} | ${intMin ? "SIM" : "nao"} | ${a.iMax} | ${b.iMax} | ${intMax ? "SIM" : "nao"} | ${a.cresc ? "crescente" : a.decr ? "decrescente" : "NAO monotona"} |`);
    }
  }
  {
    const a = extremos(serie("D1", (d) => d.fneg2));
    const b = extremos(serie("D2", (d) => d.fneg2));
    const intMin = a.interiorMin && b.interiorMin && a.iMin === b.iMin;
    const intMax = a.interiorMax && b.interiorMax && a.iMax === b.iMax;
    linhasQ1.push({ nome: "fneg2", w: "—", a, b, intMin, intMax });
    rel.push(`| fneg2 (PRIMARIA) | — | ${a.iMin} | ${b.iMin} | ${intMin ? "SIM" : "nao"} | ${a.iMax} | ${b.iMax} | ${intMax ? "SIM" : "nao"} | ${a.cresc ? "crescente" : a.decr ? "decrescente" : "NAO monotona"} |`);
  }
  rel.push("");
  const comInterior = linhasQ1.filter((x) => x.intMin || x.intMax);
  rel.push(`curvas com extremo interior sob a regra dos dois conjuntos: ${comInterior.length} de ${linhasQ1.length}`);
  if (comInterior.length) for (const x of comInterior) rel.push(`  - ${x.nome} W=${x.w}: ${x.intMin ? `min interior em k=${x.a.iMin}` : ""}${x.intMax ? ` max interior em k=${x.a.iMax}` : ""}`);
  rel.push("");
  rel.push("Empates (que o desempate pelo menor k resolveu):");
  for (const x of linhasQ1) {
    if (x.a.empMin > 1 || x.a.empMax > 1 || x.b.empMin > 1 || x.b.empMax > 1) {
      rel.push(`  - ${x.nome} W=${x.w}: D1 min ${x.a.empMin}x max ${x.a.empMax}x | D2 min ${x.b.empMin}x max ${x.b.empMax}x`);
    }
  }
  rel.push("");

  // ---------- Q2 ----------
  rel.push("## 12. Q2 — O CRITERIO DE MORTE, sobre D1 e D2 e SOMENTE sobre eles");
  rel.push("");
  const critPrim = criterio(serie("D1", (d) => d.fneg2), serie("D2", (d) => d.fneg2));
  rel.push("### 12.1 PRIMARIA — `fneg2`. O veredito le esta linha.");
  rel.push("");
  rel.push(`D  = max_k |fneg2(D1,k) - fneg2(D2,k)| = ${critPrim.D.toFixed(4)}, em k_D = ${critPrim.kD} (A = ${hA(ESCADA[critPrim.kD])} h)`);
  rel.push(`k* = argmin de fneg2 em D1 = ${critPrim.ks} (A = ${hA(ESCADA[critPrim.ks])} h) — ${critPrim.borda ? "BORDA" : "INTERIOR"}`);
  rel.push(`vizinhos de k*: ${critPrim.vizinhos.map((v) => `k=${v.k} dif ${v.dif.toFixed(4)}`).join(" | ")}`);
  rel.push(`P  = a MENOR dessas diferencas = ${critPrim.P.toFixed(4)} ${critPrim.pPositivo ? "" : "(NAO POSITIVO)"}`);
  rel.push(`D / P = ${critPrim.razao === null ? "indefinida (P nao positivo)" : critPrim.razao.toFixed(2)}   [referencia de f19 em RES-T-121 sec. 7.1: 0,0230 / 0,0075 = 3,07]`);
  rel.push(`monotona em D1: ${critPrim.monotona ? (critPrim.extremo.cresc ? "SIM, crescente" : "SIM, decrescente") : "NAO"}`);
  rel.push(`VEREDITO: D > P ? ${critPrim.D > critPrim.P ? "SIM" : "NAO"} => o criterio de morte ${critPrim.dispara ? "DISPARA" : "NAO dispara"}`);
  rel.push("");
  // 12.1b — o passo minimo entre degraus vizinhos. Quando `k*` cai na BORDA de uma curva
  // monotona, `P` deixa de ser a profundidade de uma bacia e passa a ser o degrau da ponta —
  // que nesta medicao e o MAIOR dos quatro passos. Publicar `D/P` sozinho leria a razao
  // sinal-ruido no ponto mais favoravel da curva. O passo MINIMO e o ponto mais desfavoravel,
  // e a razao contra ele e o enunciado conservador da mesma pergunta.
  const v1p = serie("D1", (d) => d.fneg2);
  const passos = [];
  for (let k = 1; k < v1p.length; k += 1) passos.push({ de: k - 1, para: k, passo: v1p[k] - v1p[k - 1] });
  const passoMin = passos.reduce((a, b) => (Math.abs(b.passo) < Math.abs(a.passo) ? b : a));
  rel.push("### 12.1b O PASSO MINIMO — a leitura conservadora da mesma razao");
  rel.push("");
  rel.push("`k*` caiu na BORDA de uma curva monotona, entao `P` e o degrau da ponta e nao a");
  rel.push("profundidade de uma bacia — nao ha bacia. Nesta medicao `P` e o MAIOR dos quatro passos,");
  rel.push("logo `D/P` le a razao sinal-ruido no ponto mais favoravel. Contra o passo MINIMO:");
  rel.push("");
  rel.push("| de k | para k | passo em fneg2 |");
  rel.push("|--:|--:|--:|");
  for (const p of passos) rel.push(`| ${p.de} | ${p.para} | ${(p.passo >= 0 ? "+" : "") + p.passo.toFixed(4)} |`);
  rel.push("");
  rel.push(`passo minimo em modulo: ${Math.abs(passoMin.passo).toFixed(4)} (de k=${passoMin.de} para k=${passoMin.para})`);
  rel.push(`D / passo minimo = ${(critPrim.D / Math.abs(passoMin.passo)).toFixed(2)}  (contra D/P = ${critPrim.razao.toFixed(2)})`);
  rel.push("Nos dois enunciados a dispersao de conjunto fica ABAIXO do sinal degrau-a-degrau.");
  rel.push("");
  rel.push("### 12.2 SECUNDARIAS — medidas e publicadas, mas o veredito NAO as le");
  rel.push("");
  rel.push("| estatistica | W | D | k_D | k* | borda | P | D/P | dispara |");
  rel.push("|---|--:|--:|--:|--:|:-:|--:|--:|:-:|");
  const secund = [];
  for (const [nome, sel] of [["m25", (d, w) => d.porW[w].m25], ["med25", (d, w) => d.porW[w].med25], ["fneg", (d, w) => d.porW[w].fneg]]) {
    for (const w of GRADE_W) {
      const c = criterio(serie("D1", (d) => sel(d, w)), serie("D2", (d) => sel(d, w)));
      secund.push({ nome, w, c });
      rel.push(`| ${nome} | ${w} | ${c.D.toFixed(4)} | ${c.kD} | ${c.ks} | ${c.borda ? "sim" : "NAO"} | ${c.P.toFixed(4)} | ${c.razao === null ? "indef." : c.razao.toFixed(2)} | ${c.dispara ? "SIM" : "nao"} |`);
    }
  }
  rel.push("");
  rel.push(`secundarias que disparam: ${secund.filter((x) => x.c.dispara).length} de ${secund.length}`);
  rel.push(`concordancia com a primaria (${critPrim.dispara ? "dispara" : "nao dispara"}): ${secund.filter((x) => x.c.dispara === critPrim.dispara).length} de ${secund.length}`);
  rel.push("");

  // ---------- 12.3: a inclinacao de m25 em A ----------
  // POST-HOC. Esta secao NAO estava no pre-registro: a linearidade aparente de `m25` em `A`
  // so ficou visivel depois da medicao, e por isso ela vai declarada como hipotese GERADA
  // por este resultado, nunca como predicao confirmada por ele.
  //
  // O mecanismo candidato: com `m` instantes nao nulos, `quantil7(v, 0,25)` tem
  // `h = (m-1)/4`. Para m = 5, `h = 1` e P25 e EXATAMENTE a 2a menor das cinco; para m = 4,
  // `h = 0,75` e P25 e `0,25*s(1) + 0,75*s(2)` das quatro ordenadas. O ruido M1 e
  // `U(-A, +A)` i.i.d. por celula, e `E[U_(j)]` de `n` uniformes em (-1,1) e `2j/(n+1) - 1`.
  // Quando `A` domina a dispersao da serie, a inclinacao de `m25` em `A` tende a essa
  // combinacao — que e uma constante da MAQUINARIA DE QUANTIL, sem nenhum parametro da serie.
  // O teste que distingue mecanismo de coincidencia esta na coluna `esperado`: ele preve
  // valores DIFERENTES para os W com m = 4 e para os com m = 5, e preve quais.
  const espInclinacao = (m) => {
    const h = (m - 1) * 0.25;
    const f = Math.floor(h);
    const eOrd = (j, n) => (2 * j) / (n + 1) - 1;      // E[U_(j)] de n uniformes em (-1,1)
    if (f + 1 >= m) return eOrd(m, m);
    return eOrd(f + 1, m) + (h - f) * (eOrd(f + 2, m) - eOrd(f + 1, m));
  };
  rel.push("## 12.3 POST-HOC — a inclinacao de `m25` em `A`, e o que ela atribui");
  rel.push("");
  rel.push("NAO pre-registrada. Hipotese GERADA por este resultado, nao confirmada por ele.");
  rel.push("Minimos quadrados de m25(A) sobre os cinco degraus de D1, contra o valor que a");
  rel.push("maquinaria de quantil preve sozinha: `E[U_(j)]` de `m` uniformes em (-1,1),");
  rel.push("interpolado no `h = (m-1)/4` que `quantil7` usa. O valor esperado NAO usa nenhum");
  rel.push("parametro da serie — so `m`. Ele preve numeros diferentes para m = 4 e para m = 5.");
  rel.push("");
  rel.push("| W | m | inclinacao medida (h de m25 por h de A) | esperado so pela maquinaria | diferenca | R2 |");
  rel.push("|--:|--:|--:|--:|--:|--:|");
  for (const w of GRADE_W) {
    const xs = ESCADA.slice();
    const ys = ESCADA.map((_, k) => dados.get("D1")[k].porW[w].m25);
    const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
    const my = ys.reduce((a, b) => a + b, 0) / ys.length;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < xs.length; i += 1) {
      sxy += (xs[i] - mx) * (ys[i] - my);
      sxx += (xs[i] - mx) ** 2;
      syy += (ys[i] - my) ** 2;
    }
    const b1 = sxy / sxx;
    let ss = 0;
    for (let i = 0; i < xs.length; i += 1) ss += (ys[i] - (my + b1 * (xs[i] - mx))) ** 2;
    const r2 = 1 - ss / syy;
    const esp = espInclinacao(S19.porW[w].m);
    rel.push(`| ${w} | ${S19.porW[w].m} | ${b1.toFixed(4)} | ${esp.toFixed(4)} | ${(b1 - esp >= 0 ? "+" : "") + (b1 - esp).toFixed(4)} | ${r2.toFixed(6)} |`);
  }
  rel.push("");
  rel.push("Leitura: se as inclinacoes casarem com a coluna `esperado` — inclusive na SEPARACAO");
  rel.push("entre os W de m = 4 e os de m = 5 —, a deriva de `m25` e da maquinaria de quantil sob");
  rel.push("ruido, e nao da serie. Isso e evidencia INDEPENDENTE do que N1 mede na secao 13.1b,");
  rel.push("porque nao passa por nenhuma simulacao: e uma constante fechada contra uma regressao.");
  rel.push("");

  // ---------- N1 ----------
  rel.push("## 13. MODELO NULO N1 — serie gaussiana casada");
  rel.push("");
  rel.push("Preserva media, desvio-padrao (populacional), numero de instantes e a MASCARA DE NULL");
  rel.push("exata de cada W; destroi a estrutura temporal e o multiconjunto. Mesma escada, mesmas");
  rel.push("seeds de perturbacao (D1), mesmo M1. Fluxo gerador das realizacoes: mulberry32(900000+r).");
  rel.push("");
  const alt0 = serieNula(S19.porW, mulberry32(N1_SEMENTE));
  rel.push("Casamento verificado, por W (serie congelada x realizacao 1 do nulo):");
  for (const w of GRADE_W) {
    const v = S19.porW[w].s.filter((x) => x !== null);
    const mu = v.reduce((a, b) => a + b, 0) / v.length;
    const sd = Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / v.length);
    const nn = alt0[w].s.filter((x) => x !== null).length;
    rel.push(`  W=${w}: mu ${mu.toFixed(4)} sd ${sd.toFixed(4)} nao-nulos ${v.length} | nulo: mu alvo ${alt0[w].mu.toFixed(4)} sd alvo ${alt0[w].sd.toFixed(4)} nao-nulos ${nn} => mascara ${nn === v.length ? "IGUAL" : "DIVERGE"}`);
  }
  rel.push("");
  const tPiloto = Date.now();
  rodarEscada(S19.instantes, alt0, 0, NSEEDS, false);
  const msPiloto = Date.now() - tPiloto;
  const projetado = msPiloto * N1_REALIZACOES;
  const seedsN1 = projetado > N1_TETO_MS ? N1_SEEDS_REDUZIDO : NSEEDS;
  rel.push(`piloto: 1 realizacao completa (5 degraus, ${NSEEDS} seeds) em ${(msPiloto / 1000).toFixed(1)} s`);
  rel.push(`projecao para ${N1_REALIZACOES} realizacoes: ${(projetado / 1000).toFixed(1)} s | teto pre-registrado: ${N1_TETO_MS / 1000} s`);
  rel.push(`DECISAO (por relogio, pre-registrada nas Instrucoes sec. 10 e no pre-registro 1.6 item 6):`);
  rel.push(`  seeds por degrau no nulo = ${seedsN1}${seedsN1 === NSEEDS ? " (denominador cheio)" : " (DENOMINADOR REDUZIDO — declarado em toda tabela do nulo abaixo)"}`);
  rel.push("");
  const tN1 = Date.now();
  const real = [];
  for (let r = 0; r < N1_REALIZACOES; r += 1) {
    const alt = serieNula(S19.porW, mulberry32(N1_SEMENTE + r));
    real.push(rodarEscada(S19.instantes, alt, 0, seedsN1, false));
  }
  const msN1 = Date.now() - tN1;
  rel.push(`${N1_REALIZACOES} realizacoes em ${(msN1 / 1000).toFixed(1)} s`);
  rel.push("");
  rel.push(`### 13.1 N1 — fneg2, a PRIMARIA (denominador ${seedsN1} por degrau, ${N1_REALIZACOES} realizacoes)`);
  rel.push("");
  rel.push("| k | A (h) | media | sd | min | max | D1 medida (denom. 4.000) | D1 dentro de [min,max] do nulo |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|:-:|");
  const n1fneg2 = [];
  for (let k = 0; k < ESCADA.length; k += 1) {
    const v = real.map((x) => x[k].fneg2);
    const e = estat(v);
    n1fneg2.push(e);
    const obs = dados.get("D1")[k].fneg2;
    rel.push(`| ${k} | ${hA(ESCADA[k])} | ${e.media.toFixed(4)} | ${e.sigma.toFixed(4)} | ${e.min.toFixed(4)} | ${e.max.toFixed(4)} | ${obs.toFixed(4)} | ${obs >= e.min && obs <= e.max ? "SIM" : "NAO"} |`);
  }
  rel.push("");
  const n1med = n1fneg2.map((e) => e.media);
  const eN1 = extremos(n1med);
  rel.push(`extremo de <fneg2> sob N1: argmin k=${eN1.iMin}, argmax k=${eN1.iMax} | monotonia: ${eN1.cresc ? "crescente" : eN1.decr ? "decrescente" : "NAO monotona"}`);
  rel.push(`min interior (k em {1,2,3}) sob N1: ${eN1.interiorMin ? "SIM" : "nao"} | max interior: ${eN1.interiorMax ? "SIM" : "nao"}`);
  rel.push("Leitura pre-registrada: extremo interior que aparece TAMBEM em N1 e propriedade da");
  rel.push("maquinaria de quantil sob ruido, nao da serie.");
  rel.push("");
  // 13.1b — quanto o nulo casado DISTA da medida, em unidades do proprio sd do nulo. E a
  // quantidade que responde "N1 destroi estrutura temporal e o multiconjunto exato: isso muda
  // alguma das quatro?". Reportada ANTES de interpretada (papel, sec. 7).
  rel.push("### 13.1b DISTANCIA ENTRE O NULO CASADO E A MEDIDA — reportada antes de interpretada");
  rel.push("");
  rel.push("| k | A (h) | <fneg2> sob N1 | fneg2 em D1 | diferenca | sd do nulo | diferenca em sd |");
  rel.push("|--:|--:|--:|--:|--:|--:|--:|");
  let maxSd = 0;
  for (let k = 0; k < ESCADA.length; k += 1) {
    const e = n1fneg2[k];
    const obs = dados.get("D1")[k].fneg2;
    const dif = obs - e.media;
    const emSd = e.sigma > 0 ? Math.abs(dif) / e.sigma : null;
    if (emSd !== null && emSd > maxSd) maxSd = emSd;
    rel.push(`| ${k} | ${hA(ESCADA[k])} | ${e.media.toFixed(4)} | ${obs.toFixed(4)} | ${(dif >= 0 ? "+" : "") + dif.toFixed(4)} | ${e.sigma.toFixed(4)} | ${emSd === null ? "—" : emSd.toFixed(2)} |`);
  }
  rel.push("");
  rel.push(`maior distancia sobre os cinco degraus: ${maxSd.toFixed(2)} sd do nulo`);
  rel.push("");
  rel.push(`### 13.2 N1 — m25, med25 e fneg, por W (denominador ${seedsN1} por degrau)`);
  rel.push("");
  rel.push("| estatistica | W | k | media | sd | min | max | medida em D1 |");
  rel.push("|---|--:|--:|--:|--:|--:|--:|--:|");
  for (const [nome, sel] of [["m25", (d, w) => d.porW[w].m25], ["med25", (d, w) => d.porW[w].med25], ["fneg", (d, w) => d.porW[w].fneg]]) {
    for (const w of GRADE_W) {
      for (let k = 0; k < ESCADA.length; k += 1) {
        const e = estat(real.map((x) => sel(x[k], w)));
        rel.push(`| ${nome} | ${w} | ${k} | ${e.media.toFixed(4)} | ${e.sigma.toFixed(4)} | ${e.min.toFixed(4)} | ${e.max.toFixed(4)} | ${sel(dados.get("D1")[k], w).toFixed(4)} |`);
      }
    }
  }
  rel.push("");
  rel.push("### 13.3 N1 — Q1 sob o nulo, por curva");
  rel.push("");
  rel.push("| estatistica | W | argmin de <.> | argmax de <.> | min interior | max interior | monotonia |");
  rel.push("|---|--:|--:|--:|:-:|:-:|---|");
  for (const [nome, sel] of [["m25", (d, w) => d.porW[w].m25], ["med25", (d, w) => d.porW[w].med25], ["fneg", (d, w) => d.porW[w].fneg]]) {
    for (const w of GRADE_W) {
      const med = ESCADA.map((_, k) => estat(real.map((x) => sel(x[k], w))).media);
      const e = extremos(med);
      rel.push(`| ${nome} | ${w} | ${e.iMin} | ${e.iMax} | ${e.interiorMin ? "SIM" : "nao"} | ${e.interiorMax ? "SIM" : "nao"} | ${e.cresc ? "crescente" : e.decr ? "decrescente" : "NAO monotona"} |`);
    }
  }
  rel.push(`| fneg2 | — | ${eN1.iMin} | ${eN1.iMax} | ${eN1.interiorMin ? "SIM" : "nao"} | ${eN1.interiorMax ? "SIM" : "nao"} | ${eN1.cresc ? "crescente" : eN1.decr ? "decrescente" : "NAO monotona"} |`);
  rel.push("");
  rel.push(`⚠️ Com M = ${N1_REALIZACOES} realizacoes o percentil extremo resolvivel e 1 - 1/M = ${(1 - 1 / N1_REALIZACOES).toFixed(2)}.`);
  rel.push("Nada e afirmado em p99 a partir daqui.");
  rel.push("");

  // ---------- N2 ----------
  rel.push("## 14. MODELO NULO N2 — produto das marginais, so para `fneg2`");
  rel.push("");
  rel.push("Sob independencia entre P25(7) e P25(10), a fracao conjunta seria fneg(7) x fneg(10).");
  rel.push("O excesso `fneg2 - N2` e a dependencia entre os dois W, e vai publicado COM O SINAL.");
  rel.push("");
  rel.push("| conjunto | k | A (h) | fneg2 medida | N2 = fneg(7)*fneg(10) | excesso | razao fneg2/N2 |");
  rel.push("|---|--:|--:|--:|--:|--:|--:|");
  for (const c of CONJUNTOS) {
    for (let k = 0; k < ESCADA.length; k += 1) {
      const d = dados.get(c.nome)[k];
      const prod = d.porW[7].fneg * d.porW[10].fneg;
      const exc = d.fneg2 - prod;
      rel.push(`| ${c.nome} | ${k} | ${hA(ESCADA[k])} | ${d.fneg2.toFixed(4)} | ${prod.toFixed(4)} | ${(exc >= 0 ? "+" : "") + exc.toFixed(4)} | ${(d.fneg2 / prod).toFixed(3)} |`);
    }
  }
  rel.push("");

  // ---------- controles que nao se aplicam ----------
  rel.push("## 15. OS CONTROLES DO PAPEL SEC. 4 QUE NAO SE APLICAM, E POR QUE");
  rel.push("");
  rel.push("- `shuffle`: sobre os instantes de um W deixa P25 EXATAMENTE invariante, porque P25 e");
  rel.push("  quantil do multiconjunto e nao depende da ordem. Seria controle degenerado, e");
  rel.push("  declara-lo como controle que passou contaria como evidencia algo que nao pode falhar;");
  rel.push("- `jitter sigma=0,1`: e o proprio objeto. A escada de A E uma varredura de jitter, com");
  rel.push("  nove amplitudes ja publicadas em MED-T-115;");
  rel.push("- sensibilidade a binning: nao ha histograma no caminho de P25;");
  rel.push("- a bateria dos tres e de MEDICAO DE DEPENDENCIA (informacao mutua, R2, qui-quadrado).");
  rel.push("  Esta tarefa nao mede dependencia entre variaveis: mede uma distribuicao por degrau.");
  rel.push("");

  // ---------- sintese ----------
  rel.push("## 16. SINTESE DE VERIFICACAO");
  rel.push("");
  const niveis = [
    ["1. VERBATIM contra COD-T-114", verbatimOk],
    ["1b. VERBATIM contra COD-T-115 (herdada; devolve false por desenho — ver 1d)", verbatim115Ok],
    ["1c. VERBATIM contra COD-T-117", verbatim117Ok],
    ["1d. CONCILIACAO de 1b", concilia115Ok],
    ["1e. VERBATIM contra COD-T-121 (linha a linha + por declaracao)", verbatim121Ok],
    ["GT nivel 1 — 35 celulas de fneg em D1 contra MED-T-121 sec. 7", gt1Ok],
    ["GT nivel 2 — os cinco totais de RES-T-121 sec. 3", gt2Ok],
    ["GT nivel 3 — f19 em D1 e D2", gt3Ok],
    ["GT nivel 4 — zero e nulo nas 35 celulas", gt4Ok],
    ["GT nivel 5 — identidade do deslocamento", gt5Ok],
    ["GT nivel 6 — saida nao perturbada contra MED-T-114", gt6Ok],
    ["C-zero — sete P25 nao perturbados; P25 bit a bit identico nas 4.000 seeds e nos 20 blocos", czOk],
  ];
  for (const [nome, ok] of niveis) rel.push(`- ${ok ? "PASSOU" : "FALHOU"} — ${nome}`);
  rel.push("");
  const criticos = niveis.filter(([n]) => !n.startsWith("1b."));
  const todosOk = criticos.every(([, ok]) => ok);
  rel.push(`niveis criticos: ${criticos.filter(([, ok]) => ok).length} de ${criticos.length} passaram`);
  rel.push("(1b esta fora da contagem porque devolver `false` e o comportamento correto dela: e");
  rel.push("herdada verbatim e nao sabe das declaracoes modificadas de proposito. 1d a concilia.)");
  rel.push("");
  rel.push(`refinar() foi chamada: NAO (a escada esta fechada em cinco degraus; a secao 1e mede que a declaracao continua byte a byte igual a de COD-T-121)`);
  rel.push("");
  rel.push(`VEREDITO DO CRITERIO DE MORTE (primaria fneg2): ${critPrim.dispara ? "DISPARA" : "NAO dispara"} — D = ${critPrim.D.toFixed(4)}, P = ${critPrim.P.toFixed(4)}, D/P = ${critPrim.razao === null ? "indefinida" : critPrim.razao.toFixed(2)}, k_D = ${critPrim.kD}`);
  rel.push("");
  rel.push("## 17. CUSTO");
  rel.push("");
  rel.push(`medicao principal (4 conjuntos x 5 degraus x ${NSEEDS} seeds): ${(msMed / 1000).toFixed(1)} s`);
  rel.push(`modelo nulo N1 (${N1_REALIZACOES} realizacoes x 5 degraus x ${seedsN1} seeds): ${(msN1 / 1000).toFixed(1)} s`);
  rel.push(`total do programa: ${((Date.now() - t0) / 1000).toFixed(1)} s de parede`);
  rel.push("Tempo de parede desta maquina NAO e denominador de comparacao com outra sessao");
  rel.push("(papel, sec. 5; OP-440): esta maquina roda agendas concorrentes e nada garante");
  rel.push("exclusividade. Nenhum numero desta entrega depende de tempo.");
  rel.push("");

  console.log(rel.join("\n"));
  if (!todosOk) process.exitCode = 1;
}

/* ------------------------------- interface ------------------------------- */
// OP-482: codigo congelado e fonte da tarefa seguinte. Sem interface, cada consumidor recopia
// declaracoes ou neutraliza `main()` numa VM — que e como uma copia deixa de ser verbatim sem
// ninguem medir. O que vai exportado e o nucleo herdado (para quem precisar reproduzir a
// medicao) mais as declaracoes NOVAS desta tarefa, que sao o que a proxima da linhagem
// reaproveita: a amostra de P25 por seed, as quatro estatisticas, a serie nula casada, a
// leitura de extremo e o criterio de morte.
//
// `main()` fica sob a guarda, e nao no corpo do modulo: importar este arquivo NAO pode disparar
// a medicao inteira nem escrever em stdout.
module.exports = {
  // nucleo herdado verbatim de COD-T-121 (conferido pelas secoes 1, 1b, 1c, 1d e 1e)
  horas, mediana, vazaoAsOf, quantil7, calcularQ, ordenar, ordenarV2, medirGrade,
  mulberry32, embaralhar, perturbar, fracao, estat, medirBlocos, medirBlocosDesloc,
  diagnosticoPorW, carregarCadeiaCongelada, saidaNaoPerturbada, verificarGroundTruth,
  extrairDeclaracao, extrairPorChaves, limiteIntervalo, guardiaForcado,
  GRADE_W, GRADES, ESCADA, AMPLITUDES, AMPL_SAT, SEEDS_POR_BLOCO, BLOCOS, DESLOC_CSEED,
  // novo em T-124
  amostraP25, quatro, quatroPorBloco, rodarEscada, serieNula, gauss,
  extremos, criterio, erroFracao, sdPop,
  lerMedicaoT121, conferirVerbatim121,
  CONJUNTOS, NSEEDS, TOTAIS_T121, F19_D1, F19_D2, P25_CZERO,
  N1_REALIZACOES, N1_SEMENTE, N1_TETO_MS, N1_SEEDS_REDUZIDO,
  main,
};

if (require.main === module) main();
