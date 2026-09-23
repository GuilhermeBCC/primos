#!/usr/bin/env node
"use strict";
// T-125 — quantos pares (grade, W) tem medianaN no piso 10 de C1, a quantas UNIDADES de
// contagem cada celula esta de inverter o proprio veredito de C1, e quantos vereditos de POS_A e
// POS_Q mudam quando UMA unica celula cruza o piso.
//
// Este programa SO CONTA. Todo o nucleo (cadeia congelada, vazaoAsOf, mediana, A, Q, ordenarPor,
// C1, as 25 grades, o ground truth de 82 celulas) vem de `require` da copia VERBATIM de
// medir-empates-desempate.js de T-123 (sha256 b949f640...8cd8b4), conferida aqui antes de
// qualquer numero. Nenhuma funcao do nucleo e reescrita (RES-T-118 sec. 2.1).
//
// O que e novo e esta escrito aqui: (i) kappa por formula fechada sobre estatisticas de ordem;
// (ii) kappa por forca bruta, que usa a `mediana` do instrumento; (iii) o contrafactual de uma
// celula; (iv) C1 recomputado FORA do instrumento a partir de medianaN, com a mesma comparacao
// `>=`, para os pisos 9 e 11 do cross-check (PISO_C1 e const e nao e editado).
//
// Entrada unica: a cadeia congelada do bundle. Saida: stdout e outbox/tabelas/pares.csv.
// Pre-registro: outbox/tabelas/pre-registro.txt, sha256 LF abaixo, congelado antes de rodar.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ARQ_INSTRUMENTO = path.join(__dirname, "medir-empates-desempate.js");
const SHA_INSTRUMENTO = "b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4";
const ARQ_PRE = path.resolve(__dirname, "..", "tabelas", "pre-registro.txt");
const SHA_PRE = "7cb226ca562198495051ca33002f1af9ba9229bc26df5e326e237f565da414b4";
const ARQ_CSV = path.resolve(__dirname, "..", "tabelas", "pares.csv");

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const shaInstr = sha(fs.readFileSync(ARQ_INSTRUMENTO));
if (shaInstr !== SHA_INSTRUMENTO) throw new Error(`copia do instrumento diverge: ${shaInstr}`);
const shaPre = sha(Buffer.from(fs.readFileSync(ARQ_PRE, "utf8").replace(/\r\n/g, "\n"), "utf8"));
if (shaPre !== SHA_PRE) throw new Error(`pre-registro diverge do congelado: ${shaPre}`);

const I = require(ARQ_INSTRUMENTO);
const P = 10; // o piso publicado; e o mesmo I.PISO_C1, conferido abaixo
if (I.PISO_C1 !== P) throw new Error(`PISO_C1 do instrumento = ${I.PISO_C1}, esperado 10`);

/* ------------------------------ kappa, rota (i) ------------------------------ */
// Numero minimo de unidades (norma L1 da mudanca em n, n' >= 0 inteiro) para C1 da celula
// inverter. mediana e monotona em cada coordenada, entao para CAIR so se abaixa e para SUBIR so
// se levanta; o custo e a soma das mudancas nas estatisticas de ordem.
function kappaFormula(n, p) {
  const s = [...n].sort((a, b) => a - b);
  const k = s.length; const m = Math.floor(k / 2);
  const adm = I.mediana(n) >= p;
  let best = Infinity;
  if (k % 2 === 1) {
    let c = 0;
    if (adm) for (let i = 0; i <= m; i += 1) c += Math.max(0, s[i] - (p - 1)); // s'[m] <= p-1
    else for (let i = m; i < k; i += 1) c += Math.max(0, p - s[i]);           // s'[m] >= p
    return c;
  }
  if (adm) {
    // precisa s'[m-1] + s'[m] <= 2p-1: s'[0..m-1] <= x e s'[m] <= y = 2p-1-x, x <= p-1
    for (let x = 0; x <= p - 1; x += 1) {
      const y = 2 * p - 1 - x; let c = 0;
      for (let i = 0; i < m; i += 1) c += Math.max(0, s[i] - x);
      c += Math.max(0, s[m] - y);
      best = Math.min(best, c);
    }
  } else {
    // precisa s'[m-1] + s'[m] >= 2p: s'[m-1] >= x = 2p-y e s'[m..] >= y, p <= y <= 2p
    for (let y = p; y <= 2 * p; y += 1) {
      const x = 2 * p - y;
      let c = Math.max(0, x - s[m - 1]);
      for (let i = m; i < k; i += 1) c += Math.max(0, y - s[i]);
      best = Math.min(best, c);
    }
  }
  return best;
}

/* ------------------------------ kappa, rota (ii) ----------------------------- */
// Forca bruta com a `mediana` do instrumento: toda mudanca de 1 unidade e todo par de mudancas
// de 1 unidade (mesmo instante duas vezes incluido). Devolve 1, 2 ou 3 (= "mais de 2").
function unidades(n) {
  const out = [];
  for (let t = 0; t < n.length; t += 1) {
    out.push([t, +1]);
    if (n[t] >= 1) out.push([t, -1]);
  }
  return out;
}
function aplica(n, mud) { const v = [...n]; for (const [t, d] of mud) v[t] += d; return v; }
function kappaForcaBruta(n, p) {
  const adm = I.mediana(n) >= p;
  const vira = (v) => v.every((x) => x >= 0) && ((I.mediana(v) >= p) !== adm);
  const u = unidades(n);
  for (const a of u) if (vira(aplica(n, [a]))) return 1;
  for (const a of u) for (const b of u) if (vira(aplica(n, [a, b]))) return 2;
  return 3;
}

// delta+ / delta- : maior subida / queda de medianaN com UMA unidade; alcance de UM valor.
function degrau(n) {
  const med = I.mediana(n);
  let mais = 0; let menos = 0;
  for (let t = 0; t < n.length; t += 1) {
    mais = Math.max(mais, I.mediana(aplica(n, [[t, +1]])) - med);
    if (n[t] >= 1) menos = Math.max(menos, med - I.mediana(aplica(n, [[t, -1]])));
  }
  const alto = Math.max(...n) + 1;
  let min1 = Infinity; let max1 = -Infinity;
  for (let t = 0; t < n.length; t += 1) {
    const a = [...n]; a[t] = 0; min1 = Math.min(min1, I.mediana(a));
    const b = [...n]; b[t] = alto; max1 = Math.max(max1, I.mediana(b));
  }
  return { mais, menos, min1, max1 };
}

/* ------------------------------ vereditos ------------------------------------ */
// POS por estatistica, com C1 fornecido de fora (c1Of) para o contrafactual e os pisos 9/11.
// leitura: "literal" (como nomesPOS do instrumento), "naoDegenerada" (governa), "guarda" (b).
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
const inter = (a, b) => a.filter((x) => b.includes(x));
const menos = (a, b) => a.filter((x) => !b.includes(x));
const lista = (a) => (a.length ? a.join(", ") : "VAZIO");
const mesmo = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const fmtW = (w) => (w === 0.5 ? "0,5" : String(w));
const fmtN = (x) => (Number.isInteger(x) ? String(x) : String(x).replace(".", ","));

function main() {
  const out = [];
  const t0 = process.hrtime.bigint();
  const { cadeias, sha: shaCadeia, bytes, linhas } = I.carregarCadeiaCongelada();
  const p1 = I.passagem(cadeias, 10, 10); // 1 casa, a resolucao publicada
  const res = p1.res;

  out.push("# MED-T-125 — celulas de C1 no piso 10, kappa por celula e o contrafactual de uma celula");
  out.push("");
  out.push("Gerado por `outbox/codigo/contar-piso-c1.js`. Entrada unica: a cadeia congelada.");
  out.push(`node ${process.version} | ${process.platform} ${process.arch}`);
  out.push("");
  out.push("## 0. GROUND TRUTH — antes de qualquer numero novo (papel sec. 3)");
  out.push("");
  out.push(`GT-1 cadeia: ${linhas} linhas, ${bytes} B, sha256 ${shaCadeia} — ${shaCadeia === "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919" ? "**CONFERE**" : "**DIVERGE**"}`);
  out.push(`GT-5 copia do instrumento: sha256 ${shaInstr} — **CONFERE** (o programa aborta se divergir)`);
  out.push(`pre-registro congelado antes do primeiro numero: sha256 LF ${shaPre} — **CONFERE**`);
  out.push("");
  const gtOut = [];
  const gtOk = I.verificarGroundTruth(cadeias, gtOut);
  out.push("GT-2 — `verificarGroundTruth` do instrumento, saida integral:");
  out.push("");
  for (const l of gtOut) out.push(l);

  // C1 recomputado fora do instrumento tem de bater com o c1 do instrumento nas 175 celulas
  const c1Piso = (p) => (nome, w) => { const md = p1.porNome.get(nome).porW[w].medianaN; return md !== null && md >= p; };
  const c1Real = (nome, w) => p1.porNome.get(nome).porW[w].c1;
  let c1Iguais = 0;
  for (const r of res) for (const w of I.GRADE_W) if (c1Piso(P)(r.nome, w) === r.m.porW[w].c1) c1Iguais += 1;

  const POS_Q_PUB = ["G3", "S1", "S5", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const INTER_PUB = ["G3", "S6", "S7", "S8", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S22"];
  const PISO9_PUB = ["S6", "S7", "S8", "S9", "S10", "S12", "S13", "S14", "S16"];
  const PISO11_PUB = ["G1", ...I.POS_A_PUBLICADO];

  const posA = posCom(res, "argmaxA", c1Real, "naoDegenerada");
  const posQ = posCom(res, "argmaxQ", c1Real, "naoDegenerada");
  const interAQ = inter(posA, posQ);
  const posAlit = posCom(res, "argmaxA", c1Real, "literal");
  const posQlit = posCom(res, "argmaxQ", c1Real, "literal");
  const a9 = posCom(res, "argmaxA", c1Piso(9), "naoDegenerada");
  const a10 = posCom(res, "argmaxA", c1Piso(10), "naoDegenerada");
  const a11 = posCom(res, "argmaxA", c1Piso(11), "naoDegenerada");
  const checks = [
    ["GT-3 POS_A = 14 por nome (RES-T-116 3.1)", mesmo(posA, I.POS_A_PUBLICADO), `${posA.length}: ${lista(posA)}`],
    ["GT-3 POS_Q = 14 por nome (RES-T-118 3)", mesmo(posQ, POS_Q_PUB), `${posQ.length}: ${lista(posQ)}`],
    ["GT-3 intersecao = 12 por nome (RES-T-118 3)", mesmo(interAQ, INTER_PUB), `${interAQ.length}: ${lista(interAQ)}`],
    ["GT-3 leitura literal = nao-degenerada (A e Q)", mesmo(posA, posAlit) && mesmo(posQ, posQlit), `literal A ${posAlit.length}, Q ${posQlit.length}`],
    ["GT-4 C1 recomputado fora do instrumento = c1 do instrumento", c1Iguais === 175, `${c1Iguais} de 175 celulas`],
    ["GT-4 piso 9: POS_A = 9 por nome (T-119 0.3)", mesmo(a9, PISO9_PUB), `${a9.length}: ${lista(a9)}`],
    ["GT-4 piso 10: POS_A = 14 por nome", mesmo(a10, I.POS_A_PUBLICADO), `${a10.length}: ${lista(a10)}`],
    ["GT-4 piso 11: POS_A = 15 por nome (T-119 0.3)", mesmo(a11, PISO11_PUB), `${a11.length}: ${lista(a11)}`],
  ];
  out.push("GT-3 e GT-4 — conjuntos por nome e o cross-check do piso (leitura de controle, nao curva):");
  out.push("");
  out.push("| conferencia | resultado | obtido |");
  out.push("|---|:-:|---|");
  for (const [rot, ok, obt] of checks) out.push(`| ${rot} | ${ok ? "CONFERE" : "**DIVERGE**"} | ${obt} |`);
  out.push("");
  const tudoOk = gtOk && checks.every((c) => c[1]);
  out.push(`**Veredito do ground truth: ${tudoOk ? "CONFERE em todos os blocos" : "FALHOU — nenhum numero abaixo vale"}.**`);
  out.push("O ancoramento confere A, Q e C1 como estavam. NAO confere a definicao de degrau (kappa)");
  out.push("nem o contrafactual (OP-447): para kappa a conferencia e a concordancia entre as duas rotas.");
  out.push("");
  if (!tudoOk) { process.stdout.write(`${out.join("\n")}\n`); process.exitCode = 1; return; }

  /* ------------------------------ Q1 e Q1b ------------------------------ */
  const celulas = [];
  for (const r of res) {
    for (const w of I.GRADE_W) {
      const c = r.m.porW[w];
      const kf = kappaFormula(c.n, P);
      const kb = kappaForcaBruta(c.n, P);
      const d = degrau(c.n);
      celulas.push({
        nome: r.nome, w, k: c.n.length, n: c.n, medianaN: c.medianaN, c1: c.c1,
        kappa: kf, kappaBF: kb, dir: c.c1 ? "cai" : "sobe", ...d,
        umValor: c.c1 ? d.min1 < P : d.max1 >= P,
        argA: r.m.argmaxA === w, argQ: r.m.argmaxQ === w,
      });
    }
  }
  const rotasOk = celulas.every((c) => Math.min(c.kappa, 3) === c.kappaBF);
  const divergRotas = celulas.filter((c) => Math.min(c.kappa, 3) !== c.kappaBF);

  out.push("## 1. Q1 — replicacao: pares com medianaN EXATAMENTE 10");
  out.push("");
  const no10 = celulas.filter((c) => c.medianaN === P);
  out.push(`pares varridos: ${celulas.length} (25 grades x 7 W)`);
  out.push(`pares com medianaN === 10: **${no10.length}** — ${no10.map((c) => `${c.nome}:W=${fmtW(c.w)}d (n = ${c.n.join("/")}, k = ${c.k})`).join(" | ") || "NENHUM"}`);
  out.push(`publicado (T-116 medicao.txt linha 726, RES-T-116 7.3): 2 — G1:W=0.5, S6:W=1 — ${mesmo(no10.map((c) => `${c.nome}:${c.w}`), ["G1:0.5", "S6:1"]) ? "**REPLICA, por nome**" : "**DIVERGE**"}`);
  const argA10 = res.filter((r) => r.m.porW[r.m.argmaxA].medianaN === P).map((r) => r.nome);
  const argQ10 = res.filter((r) => r.m.argmaxQ !== null && r.m.porW[r.m.argmaxQ].medianaN === P).map((r) => r.nome);
  out.push(`grades com medianaN do argmax de A === 10: ${argA10.length} (${lista(argA10)}) | do argmax de Q === 10: ${argQ10.length} (${lista(argQ10)})`);
  out.push("");
  out.push("**Criterio de morte, literal:** dispara se nenhum par tiver medianaN exatamente 10.");
  out.push(`medido: ${no10.length} pares — **${no10.length === 0 ? "MORTE DISPARA" : "morte NAO dispara"}**.`);
  out.push("");

  out.push("## 2. Q1b — as 175 celulas: medianaN, k, degrau, kappa, veredito de C1");
  out.push("");
  out.push(`Rotas de kappa (formula fechada x forca bruta ate 2 unidades): ${rotasOk ? "**CONCORDAM nas 175 celulas**" : `**DIVERGEM em ${divergRotas.length}** — kappa invalido`}`);
  if (!rotasOk) for (const c of divergRotas) out.push(`- DIVERGE ${c.nome}:W=${c.w} formula ${c.kappa} forca bruta ${c.kappaBF}`);
  out.push("");
  const hist = new Map();
  for (const c of celulas) { const key = c.kappa >= 6 ? ">=6" : String(c.kappa); hist.set(key, (hist.get(key) || 0) + 1); }
  out.push("distribuicao de kappa (unidades de contagem para C1 inverter):");
  out.push("");
  out.push("| kappa | celulas | das quais admitidas (cai) | reprovadas (sobe) |");
  out.push("|--:|--:|--:|--:|");
  for (const key of ["1", "2", "3", "4", "5", ">=6"]) {
    const cs = celulas.filter((c) => (c.kappa >= 6 ? ">=6" : String(c.kappa)) === key);
    out.push(`| ${key} | ${cs.length} | ${cs.filter((c) => c.c1).length} | ${cs.filter((c) => !c.c1).length} |`);
  }
  out.push("");
  const pares = { k: new Map() };
  for (const c of celulas) pares.k.set(c.k, (pares.k.get(c.k) || 0) + 1);
  out.push(`celulas por numero de instantes k: ${[...pares.k.entries()].map(([k, v]) => `k=${k}: ${v}`).join(" | ")}`);
  const semMeio = celulas.filter((c) => c.k % 2 === 0 && !Number.isInteger(c.medianaN));
  out.push(`celulas com medianaN meio-inteira (k par): ${semMeio.length} — ${semMeio.map((c) => `${c.nome}:W=${fmtW(c.w)}d=${fmtN(c.medianaN)}`).join(", ") || "NENHUMA"}`);
  const bloqueio = celulas.filter((c) => (c.c1 ? c.menos === 0 : c.mais === 0));
  out.push(`celulas em que UMA unidade nao move medianaN na direcao que inverteria C1 (empate no centro): ${bloqueio.length} de 175`);
  const semUmValor = celulas.filter((c) => !c.umValor);
  out.push(`celulas que NAO cruzam o piso mudando UM unico n_t para qualquer valor: ${semUmValor.length} de 175`);
  out.push("");
  out.push("Vizinhanca do piso — as celulas com kappa <= 3 (a tabela inteira das 175 esta em `outbox/tabelas/pares.csv`):");
  out.push("");
  out.push("| grade | W (d) | k | n por instante | medianaN | C1 | direcao | kappa | delta+ | delta- | alcance de 1 valor | argmax de |");
  out.push("|---|--:|--:|---|--:|:-:|:-:|--:|--:|--:|---|---|");
  for (const c of celulas.filter((x) => x.kappa <= 3)) {
    const arg = [c.argA ? "A" : "", c.argQ ? "Q" : ""].filter(Boolean).join("+") || "-";
    out.push(`| ${c.nome} | ${fmtW(c.w)}${c.w === 0.5 ? " *" : ""} | ${c.k} | ${c.n.join("/")} | ${fmtN(c.medianaN)} | ${c.c1 ? "ok" : "ABAIXO"} | ${c.dir} | **${c.kappa}** | ${fmtN(c.mais)} | ${fmtN(c.menos)} | [${fmtN(c.min1)}, ${fmtN(c.max1)}] | ${arg} |`);
  }
  out.push("");
  const k1 = celulas.filter((c) => c.kappa === 1);
  const m10 = celulas.filter((c) => c.medianaN === P);
  out.push("P5 — o predicado do criterio de morte (medianaN === 10) contra {kappa = 1}:");
  out.push(`- kappa = 1: ${k1.length} celulas — ${k1.map((c) => `${c.nome}:W=${fmtW(c.w)}d(medN ${fmtN(c.medianaN)}, ${c.dir})`).join(", ") || "NENHUMA"}`);
  out.push(`- medianaN = 10 e kappa > 1 (predicado sem fragilidade): ${m10.filter((c) => c.kappa > 1).map((c) => `${c.nome}:W=${fmtW(c.w)}d(kappa ${c.kappa})`).join(", ") || "NENHUMA"}`);
  out.push(`- kappa = 1 e medianaN != 10 (fragilidade fora do predicado): ${k1.filter((c) => c.medianaN !== P).map((c) => `${c.nome}:W=${fmtW(c.w)}d(medN ${fmtN(c.medianaN)})`).join(", ") || "NENHUMA"}`);
  const p5 = !mesmo(k1.map((c) => `${c.nome}:${c.w}`), m10.map((c) => `${c.nome}:${c.w}`));
  out.push(`- **P5 ${p5 ? "CERTA" : "FALSEADA"}**: os dois conjuntos ${p5 ? "diferem" : "coincidem"}.`);
  out.push("");

  /* ------------------------------ Q2 ------------------------------ */
  out.push("## 3. Q2 — o contrafactual de UMA celula: vire so o c1 dela, recompute POS_A, POS_Q, intersecao");
  out.push("");
  out.push("A, Q, s e o argmax ficam fixos (Instrucoes 3.2). Leitura governante: C1 puro, nao-degenerada.");
  out.push("Leitura literal e leitura (b) com a guarda reportadas por celula.");
  out.push("");
  const efeitos = [];
  for (const c of k1) {
    const c1Of = (nome, w) => ((nome === c.nome && w === c.w) ? !c.c1 : c1Real(nome, w));
    const leit = {};
    for (const l of ["naoDegenerada", "literal", "guarda"]) {
      const A = posCom(res, "argmaxA", c1Of, l);
      const Q = posCom(res, "argmaxQ", c1Of, l);
      const baseA = posCom(res, "argmaxA", c1Real, l);
      const baseQ = posCom(res, "argmaxQ", c1Real, l);
      leit[l] = {
        A, Q, X: inter(A, Q),
        dA: [...menos(A, baseA).map((x) => `+${x}`), ...menos(baseA, A).map((x) => `-${x}`)],
        dQ: [...menos(Q, baseQ).map((x) => `+${x}`), ...menos(baseQ, Q).map((x) => `-${x}`)],
        dX: [...menos(inter(A, Q), inter(baseA, baseQ)).map((x) => `+${x}`), ...menos(inter(baseA, baseQ), inter(A, Q)).map((x) => `-${x}`)],
      };
    }
    const g = p1.porNome.get(c.nome);
    const degenAntes = I.GRADE_W.every((x) => !c1Real(c.nome, x));
    const degenDepois = I.GRADE_W.every((x) => !c1Of(c.nome, x));
    const via = [];
    if (g.argmaxA === c.w) via.push("V1-A");
    if (g.argmaxQ === c.w) via.push("V1-Q");
    if (degenAntes !== degenDepois) via.push("V2");
    efeitos.push({ c, leit, via });
  }
  for (const dir of ["cai", "sobe"]) {
    const rot = dir === "cai" ? "DIRECAO 1 — celula ADMITIDA cai abaixo do piso (medianaN >= 10 -> < 10)" : "DIRECAO 2 — celula REPROVADA sobe ao piso (medianaN < 10 -> >= 10)";
    out.push(`### ${rot}`);
    out.push("");
    out.push("| celula | medN | via | muda POS_A | muda POS_Q | muda intersecao | POS_A/POS_Q/inter depois | literal igual? | (b) guarda: POS_A / POS_Q |");
    out.push("|---|--:|---|---|---|---|---|:-:|---|");
    const doLado = efeitos.filter((e) => e.c.dir === dir);
    for (const e of doLado) {
      const L = e.leit.naoDegenerada; const Lit = e.leit.literal; const B = e.leit.guarda;
      const igual = mesmo(L.A, Lit.A) && mesmo(L.Q, Lit.Q);
      out.push(`| ${e.c.nome}:W=${fmtW(e.c.w)}d | ${fmtN(e.c.medianaN)} | ${e.via.join(", ") || "nenhuma"} | ${lista(L.dA).replace("VAZIO", "-")} | ${lista(L.dQ).replace("VAZIO", "-")} | ${lista(L.dX).replace("VAZIO", "-")} | ${L.A.length}/${L.Q.length}/${L.X.length} | ${igual ? "sim" : "**NAO**"} | ${lista(B.dA).replace("VAZIO", "-")} / ${lista(B.dQ).replace("VAZIO", "-")} |`);
    }
    if (!doLado.length) out.push("| — | — | — | — | — | — | — | — | — |");
    const nA = doLado.filter((e) => e.leit.naoDegenerada.dA.length).length;
    const nQ = doLado.filter((e) => e.leit.naoDegenerada.dQ.length).length;
    const nX = doLado.filter((e) => e.leit.naoDegenerada.dX.length).length;
    out.push("");
    out.push(`${rot.split(" — ")[0]}: ${doLado.length} celulas com kappa = 1; mudam POS_A ${nA}, POS_Q ${nQ}, intersecao ${nX}.`);
    out.push("");
  }
  const semVia = efeitos.filter((e) => !e.via.length && (e.leit.naoDegenerada.dA.length || e.leit.naoDegenerada.dQ.length));
  out.push(`P2 — veredito mudado por celula que NAO e argmax nem torna a grade degenerada: ${semVia.length} — **P2 ${semVia.length === 0 ? "CERTA" : "FALSEADA"}**`);
  const viaV2 = efeitos.filter((e) => e.via.includes("V2"));
  out.push(`via V2 (degenerar a grade) exercida por alguma celula de kappa = 1: ${viaV2.length}`);
  out.push("");

  /* ------------------------------ por veredito: kappa do argmax ------------------------------ */
  out.push("## 4. De quantas unidades cada veredito esta — kappa da celula-argmax, grade a grade");
  out.push("");
  out.push("Via V1 e a unica que muda um veredito com uma celula (secao 3). Entao a distancia de cada");
  out.push("veredito ao lado oposto, em unidades de contagem de UMA celula, e o kappa do seu argmax.");
  out.push("Via V2 (degenerar) custa a soma dos kappa de todas as celulas admitidas da grade.");
  out.push("");
  out.push("| grade | k | argmax A | medN | kappa A | POS_A | argmax Q | medN | kappa Q | POS_Q | custo V2 (degenerar) |");
  out.push("|---|--:|--:|--:|--:|:-:|--:|--:|--:|:-:|--:|");
  const porGrade = [];
  for (const r of res) {
    const cel = (w) => celulas.find((c) => c.nome === r.nome && c.w === w);
    const ca = cel(r.m.argmaxA); const cq = r.m.argmaxQ === null ? null : cel(r.m.argmaxQ);
    const v2 = celulas.filter((c) => c.nome === r.nome && c.c1).reduce((s, c) => s + c.kappa, 0);
    porGrade.push({ nome: r.nome, ca, cq, v2 });
    out.push(`| ${r.nome} | ${ca.k} | ${fmtW(ca.w)} | ${fmtN(ca.medianaN)} | **${ca.kappa}** | ${ca.c1 ? "neg" : "POS"} | ${cq ? fmtW(cq.w) : "-"} | ${cq ? fmtN(cq.medianaN) : "-"} | **${cq ? cq.kappa : "-"}** | ${cq ? (cq.c1 ? "neg" : "POS") : "-"} | ${v2} |`);
  }
  out.push("");
  const kA = (v) => porGrade.filter((g) => g.ca.kappa === v).map((g) => g.nome);
  const kQ = (v) => porGrade.filter((g) => g.cq && g.cq.kappa === v).map((g) => g.nome);
  out.push(`vereditos de A a 1 unidade: ${kA(1).length} (${lista(kA(1))}) | a 2: ${kA(2).length} (${lista(kA(2))}) | a 3: ${kA(3).length} (${lista(kA(3))})`);
  out.push(`vereditos de Q a 1 unidade: ${kQ(1).length} (${lista(kQ(1))}) | a 2: ${kQ(2).length} (${lista(kQ(2))}) | a 3: ${kQ(3).length} (${lista(kQ(3))})`);
  out.push(`menor custo V2 entre as 25 grades: ${Math.min(...porGrade.map((g) => g.v2))} unidades`);
  const g3 = porGrade.find((g) => g.nome === "G3");
  out.push(`P3 — kappa do argmax de A em G3 = ${g3.ca.kappa} (medN ${fmtN(g3.ca.medianaN)}, k = ${g3.ca.k}, n = ${g3.ca.n.join("/")}) — **P3 ${g3.ca.kappa >= 2 ? "CERTA" : "FALSEADA"}**`);
  out.push("");

  /* ------------------------------ Q3 ------------------------------ */
  out.push("## 5. Q3 — o conjunto fragil contra as 5 de margem 9 e contra {G3}");
  out.push("");
  const fragilA = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dA.length).map((e) => e.c.nome))];
  const fragilQ = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dQ.length).map((e) => e.c.nome))];
  const fragilX = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dX.length).map((e) => e.c.nome))];
  const M9 = ["G3", "S11", "S15", "S17", "S22"];
  const G3s = ["G3"];
  const med9A = res.filter((r) => r.m.porW[r.m.argmaxA].medianaN === 9).map((r) => r.nome);
  const med9Q = res.filter((r) => r.m.argmaxQ !== null && r.m.porW[r.m.argmaxQ].medianaN === 9).map((r) => r.nome);
  out.push(`(b) recomputado: grades com medianaN do argmax de A = 9: ${lista(med9A)} — ${mesmo(med9A, M9) ? "REPLICA RC-T-116 achado 1" : "**DIVERGE de RC-T-116**"}; do argmax de Q = 9: ${lista(med9Q)}`);
  out.push("");
  out.push("| conjunto fragil (veredito vira com 1 celula de kappa = 1) | quais | contra {G3,S11,S15,S17,S22}: intersecao | so no fragil | so nas 5 | contra {G3}: intersecao | so no fragil | so em {G3} |");
  out.push("|---|---|---|---|---|---|---|---|");
  for (const [rot, F] of [["A (POS_A)", fragilA], ["Q (POS_Q)", fragilQ], ["intersecao", fragilX]]) {
    out.push(`| ${rot} | ${lista(F)} | ${lista(inter(F, M9))} | ${lista(menos(F, M9))} | ${lista(menos(M9, F))} | ${lista(inter(F, G3s))} | ${lista(menos(F, G3s))} | ${lista(menos(G3s, F))} |`);
  }
  out.push("");
  const fragilAsai = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dA.some((x) => x.startsWith("-"))).map((e) => e.c.nome))];
  const fragilAentra = [...new Set(efeitos.filter((e) => e.leit.naoDegenerada.dA.some((x) => x.startsWith("+"))).map((e) => e.c.nome))];
  out.push(`P4 — A: entram em POS_A com 1 celula: ${lista(fragilAentra)}; saem: ${lista(fragilAsai)}. Predito: entra {G1}, saem subconjunto de {S11,S15,S17,S22}, sem G3 — **P4 ${mesmo(fragilAentra, ["G1"]) && fragilAsai.every((x) => ["S11", "S15", "S17", "S22"].includes(x)) && !fragilAsai.includes("G3") ? "CERTA" : "FALSEADA"}**`);
  out.push("");
  out.push("Sem nulo: a sobreposicao nao e interpretada como nao-casual (pre-registro sec. 3). As duas");
  out.push("definicoes leem a mesma medianaN da mesma celula-argmax; a sobreposicao e estrutural.");
  out.push("");

  /* ------------------------------ placar ------------------------------ */
  out.push("## 6. Placar das predicoes pre-registradas");
  out.push("");
  out.push("| predicao | resultado |");
  out.push("|---|:-:|");
  out.push(`| P1 (contaminada) Q1 = 2, G1:0,5 e S6:1 | ${mesmo(no10.map((c) => `${c.nome}:${c.w}`), ["G1:0.5", "S6:1"]) ? "CERTA (vale ~0)" : "FALSEADA"} |`);
  out.push(`| P2 so V1 muda veredito | ${semVia.length === 0 ? "CERTA" : "FALSEADA"} |`);
  out.push(`| P3 G3 sob A tem kappa >= 2 | ${g3.ca.kappa >= 2 ? "CERTA" : "FALSEADA"} (kappa ${g3.ca.kappa}) |`);
  out.push(`| P4 A: entra {G1}, saem subconjunto de {S11,S15,S17,S22} sem G3 | ${mesmo(fragilAentra, ["G1"]) && fragilAsai.every((x) => ["S11", "S15", "S17", "S22"].includes(x)) && !fragilAsai.includes("G3") ? "CERTA" : "FALSEADA"} |`);
  out.push(`| P5 {kappa=1} != {medianaN=10} | ${p5 ? "CERTA" : "FALSEADA"} |`);
  const suc = efeitos.some((e) => e.leit.naoDegenerada.dA.length || e.leit.naoDegenerada.dQ.length);
  out.push(`| criterio de sucesso: >= 1 veredito muda com 1 celula de kappa = 1 | ${suc ? "SATISFEITO" : "NAO satisfeito"} |`);
  out.push(`| criterio de morte literal: 0 pares com medianaN = 10 | ${no10.length === 0 ? "DISPARA" : "NAO dispara"} (${no10.length} pares) |`);
  out.push("");
  const t1 = process.hrtime.bigint();
  const cpu = process.cpuUsage();
  const parede = Number(t1 - t0) / 1e9;
  out.push(`tempo de parede ${parede.toFixed(2)} s | cpu (user+sys) ${((cpu.user + cpu.system) / 1e6).toFixed(2)} s | razao cpu/parede ${(((cpu.user + cpu.system) / 1e6) / parede).toFixed(2)} (informativo)`);

  /* ------------------------------ CSV ------------------------------ */
  const cab = "grade,W,k,n_por_instante,medianaN,c1,direcao,kappa,kappa_forca_bruta,delta_mais,delta_menos,alcance1_min,alcance1_max,cruza_com_um_valor,argmax_A,argmax_Q";
  const linhasCsv = celulas.map((c) => [c.nome, c.w, c.k, c.n.join("/"), c.medianaN, c.c1, c.dir, c.kappa, c.kappaBF === 3 ? ">2" : c.kappaBF, c.mais, c.menos, c.min1, c.max1, c.umValor, c.argA, c.argQ].join(","));
  fs.writeFileSync(ARQ_CSV, `${[cab, ...linhasCsv].join("\n")}\n`);
  out.push(`tabela integral: outbox/tabelas/pares.csv, ${linhasCsv.length} linhas + cabecalho, sha256 LF ${sha(Buffer.from(`${[cab, ...linhasCsv].join("\n")}\n`, "utf8"))}`);
  process.stdout.write(`${out.join("\n")}\n`);
}

// Interface reutilizavel (OP-482): o `require` nao roda `main()` nem escreve `pares.csv`.
module.exports = { kappaFormula, kappaForcaBruta, degrau, posCom, main, PISO: P };

if (require.main === module) main();
