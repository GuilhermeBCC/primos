#!/usr/bin/env node
"use strict";
// T-168 — a deriva de `m25(W)` em `A` e afim, com inclinacao prevista por `E[U_(j)]` da
// maquinaria de quantil (RES-T-124 sec. 11.2), sobre as 25 grades de T-114 e nao so `S19`?
//
// Entrada UNICA: `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`,
// sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919, conferido aqui dentro
// antes de qualquer conta. Nao le o repositorio vivo, nao usa rede, escreve so em stdout.
//
// O BLOCO ABAIXO, entre @HERDADO-INICIO e @HERDADO-FIM, e COPIA VERBATIM de
// `bundle/arquivos/research/tarefas/T-124/outbox/codigo/medir-p25.js`
//   sha256 b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347, 95332 B,
// que por sua vez traz o nucleo herdado de T-114/T-115/T-117/T-121. Nao reimplementa
// `quantil7`, `calcularQ`, `medirGrade`, `mulberry32`, `perturbar`, `amostraP25`, `quatro`,
// nem as 25 grades (`GRADES`). A secao 1 da saida MEDE a igualdade linha a linha do trecho
// contra a fonte, em vez de a afirmar.
//
// O QUE E NOVO nesta tarefa, e fica DEPOIS do bloco herdado: `regressaoLinear` (inclinacao,
// intercepto, R2 de `m25(W)` contra `A` sobre os 5 pontos da escada), o laco sobre as 25
// grades, a classificacao por `m` em {4,5}, o teste de separacao e o desvio mediano contra a
// constante prevista (`main`).

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const ARQ114 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox");
const CADEIA_CSV = path.join(ARQ114, "tabelas", "cadeia_congelada.csv");
const COD_T124 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-124", "outbox", "codigo", "medir-p25.js");

const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const SHA_COD124 = "b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347";

/* @HERDADO-INICIO de medir-p25.js (T-124) */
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
      guarda: q.m >= 3,
      vacuo: n.some((x) => x === 0),
      A: validos.length ? Math.round((Math.max(...validos) / Math.min(...validos)) * 10) / 10 : null,
      ...q,
    };
  }
  const ordem = ordenar(porW);
  const admissiveis = GRADE_W.filter((w) => porW[w].c2);
  return {
    instantes, gargalos: gargalos.map((g) => (g ? g.estado : null)), porW, ordem,
    admissiveis,
    argmax: ordem[0] ?? null,
    segundo: ordem[1] ?? null,
    degenerada: admissiveis.length === 0,
  };
}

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

const ESCADA = [0, 1, 2, 3, 4].map((k) => 40 * 2 ** (k / 2));
const SEEDS_POR_BLOCO = 200;
const BLOCOS = 20;
const NSEEDS = BLOCOS * SEEDS_POR_BLOCO;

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
  return { porW, den };
}
/* @HERDADO-FIM de medir-p25.js (T-124) */

// ---------------------------------------------------------------------------
// NOVO em T-168
// ---------------------------------------------------------------------------

// Verbatimidade do bloco herdado, MEDIDA contra a fonte, nao afirmada. Confere as 21
// declaracoes nomeadas acima, extraidas do arquivo congelado de T-124, byte a byte.
function extrairDeclaracao(fonte, nome) {
  const padroes = [
    new RegExp(`^function ${nome}\\(`, "m"),
    new RegExp(`^const ${nome} = `, "m"),
    new RegExp(`^const ${nome} =$`, "m"),
  ];
  let inicio = -1;
  for (const p of padroes) { const m = fonte.match(p); if (m) { inicio = m.index; break; } }
  if (inicio < 0) return null;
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

const NOMES_HERDADOS_VERBATIM = [
  "horas", "mediana", "GRADE_W", "vazaoAsOf", "quantil7", "calcularQ", "ordenar", "iso",
  "G1", "G2", "G3", "GRADES", "mulberry32", "embaralhar",
  "carregarCadeiaCongelada", "ESCADA", "perturbar", "amostraP25",
];
// Estas duas foram DELIBERADAMENTE cortadas em relacao a medir-p25.js: `medirGrade` perdeu os
// campos `corte/prefixo/monoInstante/monoMediana` (usados so pela leitura de admissibilidade de
// T-114/T-117/T-121, que esta tarefa nao faz) e `quatro` perdeu `fneg2n/fneg2` (a conjunta sobre
// W=7/W=10, que esta tarefa tambem nao usa). `quantil7`, `calcularQ`, `perturbar` e `amostraP25`
// — as funcoes de que `m25` de fato depende — NAO foram tocadas, e estao na lista verbatim
// acima. O corte e medido linha a linha abaixo, nao so declarado.
const NOMES_MODIFICADOS = ["medirGrade", "quatro"];

function linhasQueDiferem(a, b) {
  const la = a.split("\n"), lb = b.split("\n");
  const out = [];
  for (let i = 0; i < Math.max(la.length, lb.length); i += 1) {
    if (la[i] !== lb[i]) out.push({ i: i + 1, fonte: la[i] ?? null, copia: lb[i] ?? null });
  }
  return out;
}

function conferirVerbatim(out) {
  const deles = fs.readFileSync(COD_T124, "utf8");
  const shaDeles = crypto.createHash("sha256").update(deles).digest("hex");
  const meu = fs.readFileSync(__filename, "utf8");
  out.push("## 1. VERBATIMIDADE — contra medir-p25.js (T-124), medida e nao afirmada");
  out.push("");
  out.push(`medir-p25.js (T-124): ${Buffer.byteLength(deles)} B, sha256 ${shaDeles} (esperado ${SHA_COD124}: ${shaDeles === SHA_COD124 ? "CONFERE" : "DIVERGE"})`);
  out.push("");
  let iguais = 0; const diferentes = [];
  for (const nome of NOMES_HERDADOS_VERBATIM) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    if (a !== null && b !== null && a === b) iguais += 1;
    else diferentes.push(`${nome} (${a === null ? "ausente na fonte" : b === null ? "ausente na copia" : `difere: ${a.length} B x ${b.length} B`})`);
  }
  out.push(`declaracoes que devem ser identicas: ${NOMES_HERDADOS_VERBATIM.length} | identicas byte a byte: ${iguais} | diferentes: ${diferentes.length}`);
  if (diferentes.length) { out.push(""); for (const d of diferentes) out.push(`- ${d}`); }
  out.push("");
  out.push("Declaracoes CORTADAS de proposito (ver comentario no codigo) — o diff, medido:");
  out.push("");
  for (const nome of NOMES_MODIFICADOS) {
    const a = extrairDeclaracao(deles, nome);
    const b = extrairDeclaracao(meu, nome);
    const d = a !== null && b !== null ? linhasQueDiferem(a, b) : null;
    out.push(`  ${nome}: fonte ${a === null ? "null" : a.length + " B"} | copia ${b === null ? "null" : b.length + " B"} | linhas diferentes: ${d === null ? "—" : d.length}`);
  }
  out.push("");
  return shaDeles === SHA_COD124 && diferentes.length === 0;
}

// Regressao linear simples (minimos quadrados) de y contra x. Devolve inclinacao, intercepto
// e R2 (1 - SSres/SStot). Com x constante ou n < 2, devolve nulos.
function regressaoLinear(xs, ys) {
  const n = xs.length;
  if (n < 2) return { slope: null, intercept: null, r2: null, n };
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - mx, dy = ys[i] - my;
    sxy += dx * dy; sxx += dx * dx; syy += dy * dy;
  }
  if (sxx === 0) return { slope: null, intercept: null, r2: null, n };
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  let ssres = 0;
  for (let i = 0; i < n; i += 1) {
    const pred = intercept + slope * xs[i];
    ssres += (ys[i] - pred) ** 2;
  }
  const r2 = syy === 0 ? (ssres === 0 ? 1 : 0) : 1 - ssres / syy;
  return { slope, intercept, r2, n };
}

// Previsao fechada de RES-T-124 sec. 11.2: E[U_(j)] de m uniformes em (-1,1), interpolado no
// h = (m-1)/4 que quantil7(.,0.25) usa. E[U_(j)] = 2j/(n+1) - 1 em indice 1-based; aqui usamos
// a forma continua em h (0-based): j_continuo = h+1, previsto = 2*(h+1)/(m+1) - 1.
function inclinacaoPrevista(m) {
  const h = (m - 1) / 4;
  return (2 * (h + 1)) / (m + 1) - 1;
}

// m25(W) nos 5 pontos da escada, para uma grade ja medida (porW de medirGrade).
function m25PorEscada(instantes, porW, w) {
  const ys = [];
  for (const A of ESCADA) {
    const P = amostraP25(instantes, porW, A, "M1", 0, NSEEDS);
    const q = quatro(P);
    ys.push(q.porW[w].m25);
  }
  return ys;
}

// Ground truth: reproduz a tabela de RES-T-124 sec. 11.2 (grade S19, sete W) antes de medir
// qualquer outra grade. Publicado com 4 casas decimais, como a fonte.
const GT_S19 = {
  0.5: { m: 4, inclinacao: -0.3022, r2: 1.0 },
  1: { m: 4, inclinacao: -0.2841, r2: 1.0 },
  2: { m: 4, inclinacao: -0.3048, r2: 1.0 },
  3: { m: 5, inclinacao: -0.3346, r2: 0.999958 },
  5: { m: 5, inclinacao: -0.3224, r2: 0.999988 },
  7: { m: 5, inclinacao: -0.3402, r2: 0.999999 },
  10: { m: 5, inclinacao: -0.3262, r2: 0.999998 },
};

function main() {
  const out = [];
  out.push("# T-168 — saida bruta de medir-m25-25-grades.js");
  out.push("");
  const { cadeias, sha, bytes, linhas } = carregarCadeiaCongelada();
  out.push(`cadeia congelada: ${linhas} linhas, ${bytes} B, ${cadeias.length} tarefas, sha256 ${sha} (CONFERIDO)`);
  out.push("");
  const okVerb = conferirVerbatim(out);

  out.push("## 0. GROUND TRUTH — reproduzir S19 (RES-T-124 sec. 11.2) antes de medir as outras 24");
  out.push("");
  const s19 = GRADES.find((g) => g.nome === "S19");
  const gS19 = medirGrade(cadeias, s19.instantes);
  let gtOk = 0, gtFalhas = 0;
  out.push("| W | m medido | m publicado | inclinacao medida | inclinacao publicada | diff | R2 medido | R2 publicado |");
  out.push("|--:|--:|--:|--:|--:|--:|--:|--:|");
  const detalhesGT = [];
  for (const w of GRADE_W) {
    const ys = m25PorEscada(s19.instantes, gS19.porW, w);
    const reg = regressaoLinear(ESCADA, ys);
    const pub = GT_S19[w];
    const mMedido = gS19.porW[w].m;
    const incBate = Math.abs(reg.slope - pub.inclinacao) < 0.00005;
    const mBate = mMedido === pub.m;
    const r2Bate = Math.abs(reg.r2 - pub.r2) < 0.000002;
    if (incBate && mBate && r2Bate) gtOk += 1; else gtFalhas += 1;
    detalhesGT.push({ w, mMedido, ...pub, inclinacaoMedida: reg.slope, r2Medido: reg.r2, incBate, mBate, r2Bate });
    out.push(`| ${w} | ${mMedido} | ${pub.m} | ${reg.slope.toFixed(4)} | ${pub.inclinacao.toFixed(4)} | ${(reg.slope - pub.inclinacao).toFixed(4)} | ${reg.r2.toFixed(6)} | ${pub.r2.toFixed(6)} |`);
  }
  out.push("");
  out.push(`**celulas conferidas: 7 | bateram nos tres (m, inclinacao, R2): ${gtOk} | divergiram: ${gtFalhas}**`);
  out.push("");
  const groundTruthOk = gtFalhas === 0 && okVerb;
  if (!groundTruthOk) {
    out.push("GROUND TRUTH FALHOU. Nenhum resultado abaixo vale. Abortando antes de medir as outras 24 grades.");
    process.stdout.write(out.join("\n") + "\n");
    process.exitCode = 1;
    return;
  }
  out.push("Ground truth CONFERE nas 7 celulas de S19. Prosseguindo para as 25 grades.");
  out.push("");

  out.push("## 1. As 25 grades — m25(W) nos 5 degraus, inclinacao, R2, m, previsao fechada");
  out.push("");
  out.push(`grades: ${GRADES.length} | escada A (h): ${ESCADA.map((a) => a.toFixed(3)).join(" / ")}`);
  out.push("");
  out.push("| grade | instantes | W | m | inclinacao medida | previsto | diff | abs(diff) | R2 |");
  out.push("|---|--:|--:|--:|--:|--:|--:|--:|--:|");

  const linhasCompletas = [];
  for (const grade of GRADES) {
    const g = medirGrade(cadeias, grade.instantes);
    for (const w of GRADE_W) {
      const m = g.porW[w].m;
      const ys = m25PorEscada(grade.instantes, g.porW, w);
      const reg = regressaoLinear(ESCADA, ys);
      const previsto = (m === 4 || m === 5) ? inclinacaoPrevista(m) : null;
      const diff = previsto !== null ? reg.slope - previsto : null;
      linhasCompletas.push({ grade: grade.nome, nInstantes: grade.instantes.length, w, m, slope: reg.slope, r2: reg.r2, previsto, diff });
      out.push(`| ${grade.nome} | ${grade.instantes.length} | ${w} | ${m} | ${reg.slope === null ? "—" : reg.slope.toFixed(4)} | ${previsto === null ? "—" : previsto.toFixed(4)} | ${diff === null ? "—" : diff.toFixed(4)} | ${diff === null ? "—" : Math.abs(diff).toFixed(4)} | ${reg.r2 === null ? "—" : reg.r2.toFixed(6)} |`);
    }
  }
  out.push("");

  out.push("## 2. Classificacao por m — somente m=4 e m=5 entram no teste de separacao");
  out.push("");
  const porM = new Map();
  for (const l of linhasCompletas) {
    if (!porM.has(l.m)) porM.set(l.m, []);
    porM.get(l.m).push(l);
  }
  const contagemPorM = [...porM.entries()].sort((a, b) => a[0] - b[0]).map(([m, ls]) => `m=${m}: ${ls.length}`).join(" | ");
  out.push(`distribuicao de (grade,W) por m: ${contagemPorM}`);
  out.push("");
  const foraDoTeste = linhasCompletas.filter((l) => l.m !== 4 && l.m !== 5);
  out.push(`(grade,W) com m fora de {4,5}, EXCLUIDOS do teste de separacao e do desvio mediano: ${foraDoTeste.length}`);
  if (foraDoTeste.length) {
    out.push("");
    for (const l of foraDoTeste) out.push(`- ${l.grade} W=${l.w}: m=${l.m}, inclinacao medida ${l.slope === null ? "—" : l.slope.toFixed(4)}`);
  }
  out.push("");

  const grupoM4 = linhasCompletas.filter((l) => l.m === 4 && l.slope !== null);
  const grupoM5 = linhasCompletas.filter((l) => l.m === 5 && l.slope !== null);
  const min4 = Math.min(...grupoM4.map((l) => l.slope));
  const max4 = Math.max(...grupoM4.map((l) => l.slope));
  const min5 = Math.min(...grupoM5.map((l) => l.slope));
  const max5 = Math.max(...grupoM5.map((l) => l.slope));
  out.push(`grupo m=4: n=${grupoM4.length}, intervalo [${min4.toFixed(4)}; ${max4.toFixed(4)}], previsto ${inclinacaoPrevista(4).toFixed(4)}`);
  out.push(`grupo m=5: n=${grupoM5.length}, intervalo [${min5.toFixed(4)}; ${max5.toFixed(4)}], previsto ${inclinacaoPrevista(5).toFixed(4)}`);
  out.push("");
  const separado = max4 < min5 || max5 < min4;
  out.push(`SEPARACAO — os dois intervalos ${separado ? "NAO se tocam (separados)" : "SE SOBREPOEM"}: ${separado ? "[" + min4.toFixed(4) + ";" + max4.toFixed(4) + "] e [" + min5.toFixed(4) + ";" + max5.toFixed(4) + "] nao tem intersecao" : "ha intersecao entre [" + min4.toFixed(4) + ";" + max4.toFixed(4) + "] e [" + min5.toFixed(4) + ";" + max5.toFixed(4) + "]"}`);
  out.push("");

  const todosDesvios = [...grupoM4, ...grupoM5].map((l) => Math.abs(l.diff)).sort((a, b) => a - b);
  const medianaDesvio = mediana(todosDesvios);
  out.push(`## 3. Desvio absoluto mediano contra a constante prevista, sobre os ${todosDesvios.length} (grade,W) com m em {4,5}`);
  out.push("");
  out.push(`mediana(|inclinacao_medida - inclinacao_prevista|) = ${medianaDesvio.toFixed(4)}`);
  out.push(`min = ${todosDesvios[0].toFixed(4)} | max = ${todosDesvios[todosDesvios.length - 1].toFixed(4)}`);
  out.push("");

  out.push("## 4. CRITERIO DE MORTE — veredito");
  out.push("");
  const disparaSeparacao = !separado;
  const disparaMediana = medianaDesvio > 0.02;
  out.push(`teste 1 (sobreposicao dos intervalos m=4 x m=5): ${disparaSeparacao ? "DISPARA (sobrepoem)" : "nao dispara (separados)"}`);
  out.push(`teste 2 (mediana do desvio absoluto > 0,02): ${disparaMediana ? `DISPARA (${medianaDesvio.toFixed(4)} > 0,02)` : `nao dispara (${medianaDesvio.toFixed(4)} <= 0,02)`}`);
  out.push(`VEREDITO: ${disparaSeparacao || disparaMediana ? "FALHOU" : "PASSOU"}`);
  out.push("");

  process.stdout.write(out.join("\n") + "\n");
}

module.exports = {
  quantil7, calcularQ, medirGrade, mulberry32, perturbar, amostraP25, quatro,
  regressaoLinear, inclinacaoPrevista, m25PorEscada, carregarCadeiaCongelada, GRADES, GRADE_W, ESCADA, main,
};

if (require.main === module) { main(); }
