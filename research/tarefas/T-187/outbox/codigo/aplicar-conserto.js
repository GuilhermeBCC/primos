#!/usr/bin/env node
// T-187 — aplica o conserto de RC-T-126 achados 5 e 6 sobre a copia CONGELADA do dossie de
// C-074 e confere, na saida, tudo que o conserto nao pode ter tocado.
//
// Le somente o bundle. Escreve somente outbox/dossie/evidencia.md.
// Uso: node outbox/codigo/aplicar-conserto.js   (a partir de research/tarefas/T-187)
// Autoria intelectual: Guilherme Farias Lima.

"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const CONGELADO = path.join(RAIZ, "bundle", "arquivos", "research", "evidencias", "brain", "C-074", "evidencia.md");
const RES_T095 = path.join(RAIZ, "bundle", "arquivos", "research", "tarefas", "T-095", "outbox", "resultado.md");
const SAIDA = path.join(RAIZ, "outbox", "dossie", "evidencia.md");
const PIN_CONGELADO = "78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa";

const sha = (s) => crypto.createHash("sha256").update(s, "utf8").digest("hex");
const lf = (s) => s.replace(/\r\n/g, "\n");

// --- trechos exatos: antes -> depois --------------------------------------------------
const ANTES_5 = [
  "zero em 39/39 primos, e coincide termo a termo com a esperada. O harness, recebendo o estado da",
  "arte como corpus e este claim como destino, devolveu `plan_found` em 3 passos sem passo",
  "conjectural.",
].join("\n");
const DEPOIS_5 = [
  "zero em 39/39 primos, e coincide termo a termo com a esperada. A corrida do harness de",
  "2026-08-31 não entra aqui como obtenção: ela está registrada em `Controles e ground truth`, e o",
  "veredito dela não depende da fórmula (ver `Limitações`).",
].join("\n");

const ANTES_6 = [
  "referência à demonstração publicada. O rigor `R3` do front matter se apoia nessas duas pernas",
  "juntas, não em nenhuma delas sozinha.",
].join("\n");
const DEPOIS_6 = [
  "referência à demonstração publicada. O `R3` do front matter não foi reconferido por este",
  "dossiê. As duas pernas aqui reunidas são uma referência não reexecutada — a célula legada, que",
  "declara EPS1981 reproduzido por `c5_frobenius_verify.js` em 147 primos, sem que o script tenha",
  "sido reexecutado aqui nem o artigo de 1981 esteja entre as fontes deste dossiê — e uma medição",
  "própria R2 (`T-095`, 39 primos).",
].join("\n");

function secoes(texto) {
  // front matter + mapa titulo -> corpo (titulos "## ")
  const m = texto.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = m ? m[0] : "";
  const corpo = texto.slice(fm.length);
  const out = { __fm: fm };
  let atual = "__preambulo";
  out[atual] = "";
  for (const linha of corpo.split("\n")) {
    if (linha.startsWith("## ")) { atual = linha.slice(3).trim(); out[atual] = ""; continue; }
    out[atual] += linha + "\n";
  }
  return out;
}

function conferir(congelado, proposto) {
  const falhas = [];
  const a = secoes(congelado), b = secoes(proposto);
  if (a.__fm !== b.__fm) falhas.push("front matter difere");
  for (const campo of ["rigor: R3", "estado_epistemico: confirmado_no_escopo", "originalidade: conhecida"]) {
    if (!b.__fm.includes("\n" + campo + "\n")) falhas.push(`front matter sem '${campo}'`);
  }
  const intocadas = Object.keys(a).filter((k) => k !== "__fm" && k !== "Resultado esperado e obtido");
  for (const k of intocadas) if (a[k] !== b[k]) falhas.push(`secao '${k}' difere`);
  if (Object.keys(a).length !== Object.keys(b).length) falhas.push("numero de secoes difere");
  const rea = b["Resultado esperado e obtido"] || "";
  if (/devolveu `plan_found`/.test(rea)) falhas.push("Resultado ainda le plan_found como obtido");
  if (/se apoia nessas duas pernas/.test(rea)) falhas.push("Resultado ainda apoia R3 nas duas pernas");
  if (!rea.includes("recuperada por ajuste exato")) falhas.push("perna (2) sumiu de Obtido");
  if (!rea.includes("medição\nprópria R2") && !rea.includes("medição própria R2")) falhas.push("frase de R3 nao diz medicao propria R2");
  if (!rea.includes("referência não reexecutada")) falhas.push("frase de R3 nao diz referencia nao reexecutada");
  return falhas;
}

function main() {
  const bruto = fs.readFileSync(CONGELADO, "utf8");
  const linhas = [];
  const log = (s = "") => linhas.push(s);

  const pinBruto = sha(bruto);
  log(`congelado: sha256 bruto ${pinBruto} (pino da montagem ${PIN_CONGELADO}: ${pinBruto === PIN_CONGELADO ? "confere" : "DIVERGE"})`);
  const congelado = lf(bruto);
  log(`congelado: sha256 LF ${sha(congelado)}; CRLF presentes: ${(bruto.match(/\r\n/g) || []).length}`);
  if (pinBruto !== PIN_CONGELADO) { console.log(linhas.join("\n")); process.exit(2); }

  // (1) medicao: receita lexical sobre o arquivo inteiro
  const receita = /plan_found|\bR3\b|\brigor\b|\bR2\b/;
  log("");
  log(`## medicao 1 — receita ${receita} sobre todas as linhas do congelado`);
  const secaoDe = [];
  let sec = "front matter";
  congelado.split("\n").forEach((l, i) => {
    if (l.startsWith("## ")) sec = l.slice(3);
    else if (l.startsWith("# ")) sec = "(titulo)";
    if (receita.test(l)) log(`L${i + 1} [${sec}] ${l}`);
    secaoDe.push(sec);
  });

  // fontes do dossie: relacoes.cita
  const cita = (congelado.match(/^relacoes:\n  cita:\n((?:    - .*\n)+)/m) || [, ""])[1].trim().split("\n").filter(Boolean);
  log("");
  log(`relacoes.cita do front matter: ${cita.length} entrada(s): ${cita.map((s) => s.trim()).join(" ; ")}`);
  log(`'Evans' ou '1981' em relacoes.cita: ${cita.some((s) => /Evans|1981/.test(s)) ? "sim" : "nao"}`);

  // rigor declarado por T-095
  const t095 = fs.readFileSync(RES_T095, "utf8");
  const rig = t095.split("\n").map((l, i) => [i + 1, l]).filter(([, l]) => /Rigor alcan/.test(l));
  log(`RES-T-095 'Rigor alcan*': ${rig.map(([n, l]) => `L${n} ${l.trim()}`).join(" | ")}`);

  // (2) conserto
  const n5 = congelado.split(ANTES_5).length - 1;
  const n6 = congelado.split(ANTES_6).length - 1;
  log("");
  log(`## conserto — ocorrencias do trecho do achado 5: ${n5}; do achado 6: ${n6} (cada uma tem de ser 1)`);
  if (n5 !== 1 || n6 !== 1) { console.log(linhas.join("\n")); process.exit(3); }
  const proposto = congelado.replace(ANTES_5, DEPOIS_5).replace(ANTES_6, DEPOIS_6);

  // (3) diff linha a linha (os dois trechos sao contiguos e o resto e identico)
  const A = congelado.split("\n"), B = proposto.split("\n");
  let ini = 0; while (ini < A.length && A[ini] === B[ini]) ini++;
  let fa = A.length - 1, fb = B.length - 1; while (fa >= ini && fb >= ini && A[fa] === B[fb]) { fa--; fb--; }
  log("");
  log(`## diff — congelado L${ini + 1}-L${fa + 1} (${fa - ini + 1} linhas) -> proposto L${ini + 1}-L${fb + 1} (${fb - ini + 1} linhas); total ${A.length} -> ${B.length}`);
  for (let i = ini; i <= fa; i++) log(`- L${i + 1} ${A[i]}`);
  for (let i = ini; i <= fb; i++) log(`+ L${i + 1} ${B[i]}`);

  // (4) conferencias
  const falhas = conferir(congelado, proposto);
  log("");
  log(`## conferencias sobre o proposto: ${falhas.length === 0 ? "OK" : "FALHA: " + falhas.join("; ")}`);

  // (5) mutacoes: o conferidor tem de reprovar cada uma
  const mut = [
    ["rigor R3 -> R2 no front matter", proposto.replace("\nrigor: R3\n", "\nrigor: R2\n")],
    ["1 caractere em Proveniencia", proposto.replace("gitignorada por ser", "gitignorada por sar")],
    ["1 caractere em Controles", proposto.replace("acerta os dois", "acerta os dos")],
    ["frase do achado 5 restaurada", proposto.replace(DEPOIS_5, ANTES_5)],
    ["frase do achado 6 restaurada", proposto.replace(DEPOIS_6, ANTES_6)],
    ["perna R2 apagada da frase nova", proposto.replace("própria R2 (`T-095`", "própria (`T-095`")],
    ["1 caractere em Limitacoes", proposto.replace("cita errado;", "cita errada;")],
  ];
  log("");
  log("## mutacoes (cada uma tem de FALHAR)");
  let escaparam = 0;
  for (const [nome, texto] of mut) {
    const mudou = texto !== proposto;
    const f = conferir(congelado, texto);
    if (!mudou || f.length === 0) escaparam++;
    log(`${nome}: ${!mudou ? "MUTACAO NAO APLICADA" : f.length ? "FALHA (" + f[0] + ")" : "PASSOU — conferidor cego"}`);
  }
  log(`mutacoes que escaparam: ${escaparam} de ${mut.length}`);

  fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
  fs.writeFileSync(SAIDA, proposto, "utf8");
  const escrito = fs.readFileSync(SAIDA, "utf8");
  log("");
  log(`proposto: sha256 LF ${sha(escrito)}; CRLF: ${(escrito.match(/\r\n/g) || []).length}; bytes ${Buffer.byteLength(escrito, "utf8")}`);
  console.log(linhas.join("\n"));
  process.exit(falhas.length || escaparam ? 1 : 0);
}

module.exports = { conferir, secoes, main, ANTES_5, DEPOIS_5, ANTES_6, DEPOIS_6 };

if (require.main === module) main();
