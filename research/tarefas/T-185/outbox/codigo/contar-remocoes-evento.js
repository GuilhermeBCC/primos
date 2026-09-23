#!/usr/bin/env node
"use strict";
// research-meta
// id: T-185.codigo.contar-remocoes-evento
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-23
//
// T-185 — sobre as 25 grades e a cadeia congelada de T-114, remove UMA linha de cada vez, refaz o
// replay completo com o instrumento de T-123 e conta quantas das remocoes invertem algum dos 50
// vereditos (25 grades x POS_A, POS_Q), quais, e por qual caminho.
//
// Este programa SO REMOVE LINHA E CONTA. Todo o nucleo (cadeia, vazaoAsOf, mediana, A, Q,
// ordenarPor, C1, GRADES, ground truth) vem de `require` da copia VERBATIM de
// medir-empates-desempate.js de T-123 (sha256 b949f640...8cd8b4), conferida antes de qualquer
// numero. `posCom` abaixo e copia verbatim de contar-piso-c1.js de T-125, conferida no output por
// extrair-declaracao-js.js do bundle.
//
// Entrada unica: a cadeia congelada do bundle. Saidas: stdout, outbox/tabelas/remocoes.csv,
// outbox/tabelas/inversoes.csv. Pre-registro congelado: outbox/tabelas/pre-registro.txt.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ARQ_INSTRUMENTO = path.join(__dirname, "medir-empates-desempate.js");
const SHA_INSTRUMENTO = "b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4";
const ARQ_PRE = path.resolve(__dirname, "..", "tabelas", "pre-registro.txt");
const SHA_PRE = "aa0df99915459e8e93de6f8c198b13fc308f23e2749c08782f1f8be77a788a47";
const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const ARQ_T125 = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-125", "outbox", "codigo", "contar-piso-c1.js");
const ARQ_EXTRATOR = path.join(BUNDLE, "arquivos", "research", "ferramentas", "extrair-declaracao-js.js");
const ARQ_REM = path.resolve(__dirname, "..", "tabelas", "remocoes.csv");
const ARQ_INV = path.resolve(__dirname, "..", "tabelas", "inversoes.csv");

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const shaInstr = sha(fs.readFileSync(ARQ_INSTRUMENTO));
if (shaInstr !== SHA_INSTRUMENTO) throw new Error(`copia do instrumento diverge: ${shaInstr}`);
const shaPre = sha(Buffer.from(fs.readFileSync(ARQ_PRE, "utf8").replace(/\r\n/g, "\n"), "utf8"));
if (shaPre !== SHA_PRE) throw new Error(`pre-registro diverge do congelado: ${shaPre}`);

const I = require(ARQ_INSTRUMENTO);

/* ---------------- verbatim de contar-piso-c1.js (T-125), linhas 116-126 ---------------- */
function posCom(res, campoArgmax, c1Of, leitura) {
  return res.filter((r) => {
    const w = r.m[campoArgmax];
    if (w === null || w === undefined) return false;
    if (leitura === "naoDegenerada" && I.GRADE_W.every((x) => !c1Of(r.nome, x))) return false;
    const c = c1Of(r.nome, w);
    if (leitura === "guarda") return !(c && r.m.porW[w].guarda);
    return !c;
  }).map((r) => r.nome);
}
/* ----------------------------------- fim ----------------------------------------------- */

const inter = (a, b) => a.filter((x) => b.includes(x));
const menos = (a, b) => a.filter((x) => !b.includes(x));
const lista = (a) => (a.length ? a.join(", ") : "VAZIO");
const mesmo = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const fmtW = (w) => (w === 0.5 ? "0,5" : String(w));
const eqNum = (a, b) => a === b || (Number.isNaN(a) && Number.isNaN(b));
const eqArr = (a, b) => a.length === b.length && a.every((x, i) => eqNum(x, b[i]));

const LEITURAS = ["naoDegenerada", "literal", "guarda"];
const ESTS = [{ est: "A", campo: "argmaxA" }, { est: "Q", campo: "argmaxQ" }];
const K1 = ["G1", "S11", "S15", "S17", "S22"]; // RES-T-125 secoes 3.2-3.4 (dado de entrada)
const POS_Q_PUB = ["G3", "S1", "S5", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"]; // RES-T-118 sec. 3
const INTER_PUB = ["G3", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];

// Reconstroi `cadeias` com UMA linha removida, a partir das cadeias devolvidas pelo instrumento.
// skip = null reconstroi sem remover (controle C-4). Tarefa que fica sem evento sai da lista
// (vazaoAsOf ja a ignoraria: `if (!ev.length) continue`).
function semLinha(cadeias, skip) {
  const out = [];
  for (let c = 0; c < cadeias.length; c += 1) {
    const evs = cadeias[c].eventos;
    if (skip && skip.cadeia === c) {
      const ev = evs.filter((_, i) => i !== skip.pos);
      if (ev.length) out.push({ id: cadeias[c].id, eventos: ev });
    } else {
      out.push({ id: cadeias[c].id, eventos: evs.slice() });
    }
  }
  return out;
}

function vereditos(p) {
  const c1Of = (nome, w) => p.porNome.get(nome).porW[w].c1;
  const v = {};
  for (const { est, campo } of ESTS) for (const l of LEITURAS) v[`${est}:${l}`] = posCom(p.res, campo, c1Of, l);
  return v;
}

function main() {
  const out = [];
  const t0 = process.hrtime.bigint();
  const cpu0 = process.cpuUsage();
  const { cadeias, sha: shaCadeia, bytes, linhas } = I.carregarCadeiaCongelada();

  // mapa linha -> (cadeia, posicao): carregarCadeiaCongelada agrupa por id na ordem das linhas
  const bruto = fs.readFileSync(path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv"), "utf8").trim().split("\n");
  const idxCadeia = new Map(cadeias.map((c, i) => [c.id, i]));
  const contPos = new Map();
  const LINHAS = bruto.map((l, k) => {
    const [id, at, destino] = l.trim().split(",");
    const c = idxCadeia.get(id);
    const pos = contPos.get(id) || 0; contPos.set(id, pos + 1);
    const tot = cadeias[c].eventos.length;
    const classe = tot === 1 ? "unica" : pos === 0 ? "primeira" : pos === tot - 1 ? "ultima" : "meio";
    if (cadeias[c].eventos[pos].at !== Date.parse(at)) throw new Error(`mapa linha ${k + 1} diverge`);
    return { k: k + 1, id, at, atMs: Date.parse(at), destino: destino || "", cadeia: c, pos, classe };
  });

  const base = I.passagem(cadeias, 10, 10);
  const vBase = vereditos(base);
  const maxT = Math.max(...I.GRADES.flatMap((g) => g.instantes.map((s) => Date.parse(s))));

  out.push("# MED-T-185 — remocao de um unico evento da cadeia congelada, replay completo, 50 vereditos");
  out.push("");
  out.push("Gerado por `outbox/codigo/contar-remocoes-evento.js`. Entrada unica: a cadeia congelada.");
  out.push(`node ${process.version} | ${process.platform} ${process.arch}`);
  out.push("");
  out.push("## 0. GROUND TRUTH E CONTROLES — antes de qualquer numero de remocao");
  out.push("");
  const c1ok = shaCadeia === "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919" && linhas === 1296 && LINHAS.length === 1296;
  out.push(`C-1 cadeia: ${linhas} linhas (mapa: ${LINHAS.length}), ${bytes} B, sha256 ${shaCadeia} — ${c1ok ? "**CONFERE**" : "**DIVERGE**"}`);
  out.push(`copia do instrumento: sha256 ${shaInstr} — **CONFERE** (aborta se divergir)`);
  out.push(`pre-registro congelado antes do primeiro numero: sha256 LF ${shaPre} — **CONFERE** (aborta se divergir)`);
  const { extrairDeclaracaoJs } = require(ARQ_EXTRATOR);
  const posT125 = extrairDeclaracaoJs(fs.readFileSync(ARQ_T125, "utf8"), "posCom");
  const posAqui = extrairDeclaracaoJs(fs.readFileSync(__filename, "utf8"), "posCom");
  const txt = (x) => (typeof x === "string" ? x : (x && (x.texto || x.codigo || x.trecho)) || JSON.stringify(x));
  const posIgual = typeof posT125 === "string" && posT125.length > 0 && txt(posT125) === txt(posAqui);
  out.push(`posCom verbatim de T-125 (extrair-declaracao-js.js): ${posIgual ? "**IDENTICO**" : "**DIVERGE**"} (${Buffer.byteLength(txt(posAqui))} B)`);
  out.push("");
  const gtOut = [];
  I.passagem(cadeias, 10, 10);
  const gtOk = I.verificarGroundTruth(cadeias, gtOut);
  out.push("C-2 — `verificarGroundTruth` do instrumento sobre a cadeia INTEIRA, saida integral:");
  out.push("");
  for (const l of gtOut) out.push(l);
  out.push("O ancoramento cobre a leitura antiga (papel sec. 3, OP-447): as 82 celulas conferem n, cobertura,");
  out.push("A, Q, m, medN e C1 sobre a cadeia inteira; NAO conferem a semantica da remocao (pre-registro 6.1),");
  out.push("que e conferida so por C-4 (identidade sem remocao) e C-5 (efeito nulo).");
  out.push("");
  const posA = vBase["A:naoDegenerada"]; const posQ = vBase["Q:naoDegenerada"];
  const c3ok = mesmo(posA, I.POS_A_PUBLICADO) && mesmo(posQ, POS_Q_PUB) && mesmo(inter(posA, posQ), INTER_PUB)
    && mesmo(vBase["A:literal"], posA) && mesmo(vBase["Q:literal"], posQ);
  out.push(`C-3 base (leitura governante, nao-degenerada): POS_A = ${posA.length} {${lista(posA)}}; POS_Q = ${posQ.length} {${lista(posQ)}}; intersecao = ${inter(posA, posQ).length}`);
  out.push(`    publicadas: POS_A ${I.POS_A_PUBLICADO.length} (RES-T-116 3.1), POS_Q ${POS_Q_PUB.length} e intersecao ${INTER_PUB.length} (RES-T-118 sec. 3); literal = governante na base — ${c3ok ? "**CONFERE**" : "**DIVERGE**"}`);
  for (const k of Object.keys(vBase)) out.push(`    base ${k}: ${vBase[k].length} {${lista(vBase[k])}}`);

  // C-4: reconstrucao sem remocao pelo MESMO caminho do laco
  const p0 = I.passagem(semLinha(cadeias, null), 10, 10);
  let c4cel = 0; let c4dif = 0;
  for (const r of base.res) {
    const m0 = p0.porNome.get(r.nome);
    if (!eqArr(r.m.gargalos, m0.gargalos)) c4dif += 1;
    for (const w of I.GRADE_W) {
      c4cel += 1;
      if (!eqArr(r.m.porW[w].n, m0.porW[w].n) || !eqArr(r.m.porW[w].s, m0.porW[w].s)) c4dif += 1;
    }
  }
  const c4ok = c4dif === 0 && c4cel === 175;
  out.push(`C-4 cadeia reconstruida sem remocao (semLinha(null)): ${c4cel} pares (grade, W) com n e s por instante + gargalos das 25 grades; divergentes: ${c4dif} — ${c4ok ? "**CONFERE**" : "**DIVERGE**"}`);
  out.push("");

  /* ------------------------------ o laco ------------------------------ */
  const REM = []; const INV = [];
  const direcoes = {}; // classe -> { fixo: {+,-,0}, troca: {+,-} }
  let op726 = 0; const op726Ex = [];
  let c5n = 0; let c5dif = 0;
  for (const L of LINHAS) {
    const cad = semLinha(cadeias, { cadeia: L.cadeia, pos: L.pos });
    const p = I.passagem(cad, 10, 10);
    const v = vereditos(p);
    let celN = 0; let gargTroca = 0; let multiW = false;
    const porGrade = new Map();
    for (const r of base.res) {
      const m0 = r.m; const m1 = p.porNome.get(r.nome);
      const mud = [];
      const gTroca = m0.gargalos.map((g, t) => g !== m1.gargalos[t]);
      gargTroca += gTroca.filter(Boolean).length;
      for (let t = 0; t < m0.instantes.length; t += 1) {
        let wsN = 0;
        for (const w of I.GRADE_W) {
          const n0 = m0.porW[w].n[t]; const n1 = m1.porW[w].n[t];
          const s0 = m0.porW[w].s[t]; const s1 = m1.porW[w].s[t];
          if (n0 !== n1) {
            wsN += 1; celN += 1;
            const d = direcoes[L.classe] || (direcoes[L.classe] = { fixoMais: 0, fixoMenos: 0, trocaMais: 0, trocaMenos: 0 });
            if (gTroca[t]) d[n1 > n0 ? "trocaMais" : "trocaMenos"] += 1; else d[n1 > n0 ? "fixoMais" : "fixoMenos"] += 1;
          }
          if (n0 !== n1 || !eqNum(s0, s1)) mud.push(`${fmtW(w)}@${t}:n${n0}>${n1};s${s0}>${s1}${gTroca[t] ? ";g" : ""}`);
        }
        if (wsN > 1) multiW = true;
      }
      porGrade.set(r.nome, { m0, m1, mud, gTroca });
    }
    if (multiW) { op726 += 1; if (op726Ex.length < 5) op726Ex.push(L.k); }
    const inv = {};
    for (const key of Object.keys(v)) {
      const a = vBase[key]; const b = v[key];
      inv[key] = [...menos(a, b).map((g) => `${g}-`), ...menos(b, a).map((g) => `${g}+`)];
    }
    const nInvGov = inv["A:naoDegenerada"].length + inv["Q:naoDegenerada"].length;
    const nada = celN === 0 && gargTroca === 0 && base.res.every((r) => {
      const m1 = p.porNome.get(r.nome);
      return I.GRADE_W.every((w) => eqArr(r.m.porW[w].s, m1.porW[w].s)) && r.m.argmaxA === m1.argmaxA && r.m.argmaxQ === m1.argmaxQ;
    }) && Object.keys(v).every((key) => mesmo(v[key], vBase[key]));
    if (L.atMs > maxT) { c5n += 1; if (!nada) c5dif += 1; }
    REM.push({ L, celN, gargTroca, nada, multiW, inv, nInvGov });

    for (const { est, campo } of ESTS) {
      for (const l of LEITURAS) {
        for (const tag of inv[`${est}:${l}`]) {
          const nome = tag.slice(0, -1);
          const { m0, m1, mud, gTroca } = porGrade.get(nome);
          const a0 = m0[campo]; const a1 = m1[campo];
          const c1a0 = a0 === null ? null : m0.porW[a0].c1;
          const c1a1base = a1 === null ? null : m0.porW[a1].c1;
          const c1a1 = a1 === null ? null : m1.porW[a1].c1;
          const flags = {
            argmax: a0 !== a1,
            c1argmax: a1 !== null && c1a1 !== c1a1base,
            gargalo: gTroca.some(Boolean),
            degenerada: m0.degenerada !== m1.degenerada,
            saturada: m0.saturada !== m1.saturada,
            infNulo: !eqArr(m0.infinitos, m1.infinitos) || !eqArr(m0.nulos, m1.nulos),
            admissiveis: !eqArr(m0.admissiveis, m1.admissiveis),
          };
          const mec = flags.argmax ? "troca de argmax" : flags.c1argmax ? "C1 do argmax" : flags.degenerada ? "degeneracao" : "outro";
          INV.push({ L, est, leitura: l, grade: nome, dir: tag.at(-1), a0, a1, c1a0, c1a1, flags, mec, mud,
            adm0: m0.admissiveis, adm1: m1.admissiveis });
        }
      }
    }
  }
  const c5ok = c5n > 0 && c5dif === 0;
  out.push(`C-5 efeito nulo: remocoes de linha com at > maior instante das grades (${new Date(maxT).toISOString()}): ${c5n}; com saida diferente da base: ${c5dif} — ${c5ok ? "**CONFERE**" : "**DIVERGE**"}`);
  const todosOk = c1ok && gtOk && c3ok && c4ok && c5ok && posIgual;
  out.push("");
  out.push(`**CONTROLES: ${todosOk ? "TODOS CONFEREM" : "FALHA — NENHUM NUMERO ABAIXO VALE"}**`);
  out.push("");

  /* ------------------------------ resultado ------------------------------ */
  const gov = INV.filter((x) => x.leitura === "naoDegenerada");
  const remInv = REM.filter((r) => r.nInvGov > 0);
  out.push("## 1. CRITERIO DE MORTE — leitura governante (nao-degenerada)");
  out.push("");
  out.push(`remocoes rodadas por replay completo: ${REM.length} de ${LINHAS.length} (zero puladas)`);
  out.push(`remocoes que invertem >= 1 dos 50 vereditos: **${remInv.length}**`);
  out.push(`pares (remocao, veredito) invertidos: ${gov.length} (A: ${gov.filter((x) => x.est === "A").length}, Q: ${gov.filter((x) => x.est === "Q").length})`);
  out.push(`criterio de morte (nenhuma remocao inverte nenhum veredito): **${remInv.length === 0 ? "DISPARA" : "NAO DISPARA"}**`);
  out.push("");
  out.push("remocoes por leitura (quantas remocoes invertem >= 1 veredito de A ou Q):");
  for (const l of LEITURAS) {
    const n = REM.filter((r) => r.inv[`A:${l}`].length + r.inv[`Q:${l}`].length > 0).length;
    const nA = REM.filter((r) => r.inv[`A:${l}`].length > 0).length;
    const nQ = REM.filter((r) => r.inv[`Q:${l}`].length > 0).length;
    out.push(`  ${l.padEnd(14)} A ou Q: ${n} | A: ${nA} | Q: ${nQ}`);
  }
  const interInv = REM.filter((r) => {
    const a0 = inter(vBase["A:naoDegenerada"], vBase["Q:naoDegenerada"]);
    const vA = menos(vBase["A:naoDegenerada"], r.inv["A:naoDegenerada"].filter((t) => t.endsWith("-")).map((t) => t.slice(0, -1)))
      .concat(r.inv["A:naoDegenerada"].filter((t) => t.endsWith("+")).map((t) => t.slice(0, -1)));
    const vQ = menos(vBase["Q:naoDegenerada"], r.inv["Q:naoDegenerada"].filter((t) => t.endsWith("-")).map((t) => t.slice(0, -1)))
      .concat(r.inv["Q:naoDegenerada"].filter((t) => t.endsWith("+")).map((t) => t.slice(0, -1)));
    return !mesmo(a0, inter(vA, vQ));
  }).length;
  out.push(`intersecao POS_A e POS_Q (FORA dos 50): remocoes que a mudam = ${interInv}`);
  out.push("");

  out.push("## 2. QUAIS — por grade e estatistica (governante)");
  out.push("");
  out.push("| grade | est | base | direcao | remocoes que invertem | linhas (k) |");
  out.push("|---|---|:-:|:-:|--:|---|");
  const chave = new Map();
  for (const x of gov) { const c = `${x.grade}|${x.est}|${x.dir}`; if (!chave.has(c)) chave.set(c, []); chave.get(c).push(x.L.k); }
  const ordemG = I.GRADES.map((g) => g.nome);
  const INV_A = []; const INV_Q = [];
  for (const [c, ks] of [...chave.entries()].sort((a, b) => ordemG.indexOf(a[0].split("|")[0]) - ordemG.indexOf(b[0].split("|")[0]) || a[0].localeCompare(b[0]))) {
    const [g, est, dir] = c.split("|");
    (est === "A" ? INV_A : INV_Q).includes(g) || (est === "A" ? INV_A : INV_Q).push(g);
    out.push(`| ${g} | ${est} | ${vBase[`${est}:naoDegenerada`].includes(g) ? "POS" : "neg"} | ${dir === "-" ? "sai" : "entra"} | ${ks.length} | ${ks.join(" ")} |`);
  }
  out.push("");

  out.push("## 3. POR CLASSE DE POSICAO (pre-registro 6.1)");
  out.push("");
  out.push("| classe | remocoes | at > maxT | sem efeito algum | com n mudado | que invertem (gov.) |");
  out.push("|---|--:|--:|--:|--:|--:|");
  for (const cl of ["unica", "primeira", "meio", "ultima"]) {
    const rs = REM.filter((r) => r.L.classe === cl);
    out.push(`| ${cl} | ${rs.length} | ${rs.filter((r) => r.L.atMs > maxT).length} | ${rs.filter((r) => r.nada).length} | ${rs.filter((r) => r.celN > 0).length} | ${rs.filter((r) => r.nInvGov > 0).length} |`);
  }
  out.push("");
  out.push("sinais de delta-n observados em celulas (grade, W, t), separados por gargalo fixo x gargalo trocado no instante:");
  out.push("| classe | fixo + | fixo - | troca + | troca - |");
  out.push("|---|--:|--:|--:|--:|");
  for (const cl of ["unica", "primeira", "meio", "ultima"]) {
    const d = direcoes[cl] || { fixoMais: 0, fixoMenos: 0, trocaMais: 0, trocaMenos: 0 };
    out.push(`| ${cl} | ${d.fixoMais} | ${d.fixoMenos} | ${d.trocaMais} | ${d.trocaMenos} |`);
  }
  out.push("(celulas das grades S sao fatias de G3: a mesma celula de G3 e contada tambem em cada S que a contem)");
  out.push("");

  out.push("## 4. CAMINHOS — flags independentes por (remocao, grade, estatistica) invertida, governante");
  out.push("");
  const fl = ["argmax", "c1argmax", "gargalo", "degenerada", "saturada", "infNulo", "admissiveis"];
  out.push(`| est | pares | ${fl.join(" | ")} | mecanismo imediato |`);
  out.push(`|---|--:|${fl.map(() => "--:").join("|")}|---|`);
  for (const est of ["A", "Q"]) {
    const xs = gov.filter((x) => x.est === est);
    const mecs = {}; for (const x of xs) mecs[x.mec] = (mecs[x.mec] || 0) + 1;
    out.push(`| ${est} | ${xs.length} | ${fl.map((f) => xs.filter((x) => x.flags[f]).length).join(" | ")} | ${Object.entries(mecs).map(([k, n]) => `${k} ${n}`).join("; ")} |`);
  }
  out.push("");

  out.push("## 5. OP-726 — aninhamento em W");
  out.push("");
  out.push(`remocoes (das ${REM.length}) que mudam n em mais de um W da mesma grade no mesmo instante: **${op726}** (primeiras linhas: ${op726Ex.join(" ")})`);
  out.push(`criterio de morte de OP-726 (nenhuma remocao assim): **${op726 === 0 ? "DISPARA" : "NAO DISPARA"}** — o destino da OP nao e decidido aqui.`);
  out.push("");

  out.push("## 6. COMPARACAO COM RES-T-125 (kappa = 1), por nome (pre-registro 6.6)");
  out.push("");
  for (const [est, INVx] of [["A", INV_A], ["Q", INV_Q]]) {
    out.push(`${est}: INV_${est} = {${lista(INVx)}} (${INVx.length}); K1 = {${lista(K1)}}`);
    out.push(`   INV inter K1 = {${lista(inter(INVx, K1))}} | INV - K1 = {${lista(menos(INVx, K1))}} | K1 - INV = {${lista(menos(K1, INVx))}}`);
  }
  out.push("");

  out.push("## 7. DETALHE DAS REMOCOES QUE INVERTEM (governante)");
  out.push("");
  for (const r of remInv) {
    const xs = gov.filter((x) => x.L.k === r.L.k);
    out.push(`### linha ${r.L.k}: ${r.L.id} ${r.L.at} destino=${r.L.destino || "(criacao)"} classe=${r.L.classe} pos=${r.L.pos}`);
    for (const x of xs) {
      out.push(`- ${x.grade} ${x.est} ${x.dir === "-" ? "SAI" : "ENTRA"}: argmax ${x.a0 === null ? "null" : fmtW(x.a0)} -> ${x.a1 === null ? "null" : fmtW(x.a1)}; C1(argmax) ${x.c1a0} -> ${x.c1a1}; admissiveis {${x.adm0.map(fmtW).join(",")}} -> {${x.adm1.map(fmtW).join(",")}}; flags: ${fl.filter((f) => x.flags[f]).join(",") || "nenhuma"}; mecanismo: ${x.mec}`);
      out.push(`  celulas (W@t:n;s;g=gargalo trocado) mudadas nesta grade: ${x.mud.length ? x.mud.join(" | ") : "nenhuma"}`);
    }
    out.push("");
  }

  const t1 = process.hrtime.bigint(); const cpu = process.cpuUsage(cpu0);
  const parede = Number(t1 - t0) / 1e9; const cpuS = (cpu.user + cpu.system) / 1e6;
  out.push("## 8. BENCHMARK (informativo, nao portao)");
  out.push("");
  out.push(`parede ${parede.toFixed(1)} s | CPU somada ${cpuS.toFixed(1)} s | CPU/parede ${(cpuS / parede).toFixed(3)} | processo unico, sem threads`);

  fs.writeFileSync(ARQ_REM, ["linha,id,at,destino,classe,pos,at_apos_maxT,sem_efeito,celulas_n_mudadas,gargalos_trocados,multiW_op726,inv_A_gov,inv_Q_gov,inv_A_literal,inv_Q_literal,inv_A_guarda,inv_Q_guarda",
    ...REM.map((r) => [r.L.k, r.L.id, r.L.at, r.L.destino, r.L.classe, r.L.pos, r.L.atMs > maxT ? 1 : 0, r.nada ? 1 : 0, r.celN, r.gargTroca, r.multiW ? 1 : 0,
      ...["A:naoDegenerada", "Q:naoDegenerada", "A:literal", "Q:literal", "A:guarda", "Q:guarda"].map((k) => r.inv[k].join(" "))].join(","))].join("\n") + "\n");
  fs.writeFileSync(ARQ_INV, ["linha,id,classe,est,leitura,grade,direcao,argmax_base,argmax_novo,c1_argmax_base,c1_argmax_novo,mecanismo,flags,celulas_mudadas",
    ...INV.map((x) => [x.L.k, x.L.id, x.L.classe, x.est, x.leitura, x.grade, x.dir === "-" ? "sai" : "entra", x.a0, x.a1, x.c1a0, x.c1a1, x.mec,
      fl.filter((f) => x.flags[f]).join(" "), `"${x.mud.join(" | ")}"`].join(","))].join("\n") + "\n");

  process.stdout.write(out.join("\n") + "\n");
  if (!todosOk) process.exitCode = 1;
}

module.exports = { semLinha, vereditos, posCom, main };

if (require.main === module) main();
