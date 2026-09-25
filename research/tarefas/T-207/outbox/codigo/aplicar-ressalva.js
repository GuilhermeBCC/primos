#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-207.outbox.aplicar-ressalva
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
//
// T-207: acrescenta na secao `Evidencias` do dossie congelado de C-074 a ressalva de que o
// cabecalho de `c5_frobenius_verify.js`, na leitura registrada em OP-675, declara c5.
// Le SOMENTE o bundle. Escreve outbox/dossie/evidencia.md. Confere invariantes e roda
// mutacoes que o verificador tem de reprovar.
//
// Uso (a partir de research/tarefas/T-207): node outbox/codigo/aplicar-ressalva.js
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const TASK = path.resolve(__dirname, "..", "..");
const B = path.join(TASK, "bundle", "arquivos");
const DOSSIE = path.join(B, "research/evidencias/brain/C-074/evidencia.md");
const OP675 = path.join(B, "research/oportunidades/OP-675-c-074-enuncia-formula-de-c4-via-somas-de-jacobi-e-cita-c5-fr.md");
const REGISTRY = path.join(B, "fontes-legadas/brain/REGISTRY.md");
const SAIDA = path.join(TASK, "outbox", "dossie", "evidencia.md");
const PRE = "b5b864eb3e8602aba517ef98db09e44f757d5fdea77d19755b7e7d6f91e63b79";

const sha = (t) => crypto.createHash("sha256").update(t).digest("hex");
const lf = (t) => t.replace(/\r\n/g, "\n");
function falha(msg) { console.log(`FALHA: ${msg}`); process.exit(1); }

// ---- secoes -------------------------------------------------------------------------------
function secoes(texto) {
  const linhas = texto.split("\n");
  const fim = linhas.indexOf("---", 1); // fecha front matter
  const out = { front: linhas.slice(0, fim + 1).join("\n") };
  let atual = "__preambulo__", buf = [];
  for (const l of linhas.slice(fim + 1)) {
    if (l.startsWith("## ")) { out[atual] = buf.join("\n"); atual = l; buf = []; } else buf.push(l);
  }
  out[atual] = buf.join("\n");
  return out;
}
const EVID = "## Evidências";
const LEG = "## Evidência registrada no legado";

function montarRessalva(lidoEm, cabecalho) {
  return [
  "",
  "**Ressalva sobre o script citado (`T-207`, 2026-09-25).** Na leitura registrada em `OP-675`",
  `(feita em \`${lidoEm}\` UTC e **não reconferida por este dossiê**), o cabeçalho de`,
  "`c5_frobenius_verify.js` declara",
  `\`${cabecalho}\` — uma verificação de \`c₅\`, quantidade que`,
  "`Escopo` deixa fora deste claim; o trecho lido não menciona `c₄`. A transcrição da célula legada, em `Evidência registrada no",
  "legado`, fica como está: o que esta ressalva registra é que a perna (1) é a declaração do legado",
  "de que EPS1981 foi reproduzido, apontada para um arquivo cujo cabeçalho nomeia outra quantidade.",
  "O que o script efetivamente computa não foi medido aqui; ele não é origem declarada em",
  "`fontes-legadas/` (montagem de `T-207`) e não foi lido nem reexecutado por este dossiê. A",
  "ressalva não muda `rigor`, `estado_epistemico`, `originalidade` nem a fase, e não toca a perna",
  "(2), que é independente da (1).",
].join("\n") + "\n";
}

// ---- verificador --------------------------------------------------------------------------
function verificar(antes, depois, cabecalho, ressalva) {
  const erros = [];
  const a = secoes(antes), d = secoes(depois);
  if (a.front !== d.front) erros.push("front matter alterado");
  const chaves = new Set([...Object.keys(a), ...Object.keys(d)]);
  for (const k of chaves) {
    if (k === "front" || k === EVID) continue;
    if (a[k] !== d[k]) erros.push(`secao fora do escopo alterada: ${k}`);
  }
  if (!(LEG in d) || d[LEG] !== a[LEG]) erros.push("transcricao da celula legada alterada ou ausente");
  const ev = d[EVID] || "";
  if (!ev.includes("c5_frobenius_verify.js")) erros.push("Evidencias nao cita mais o script (transcricao da perna (1) apagada?)");
  if (!ev.includes(`\`${cabecalho}\``)) erros.push("Evidencias nao cita verbatim o cabecalho lido em OP-675");
  if (!ev.includes("o trecho lido não menciona `c₄`") || !ev.includes("uma verificação de `c₅`")) erros.push("Evidencias nao qualifica a divergencia c4/c5");
  // a transcricao da perna (1) em Evidencias continua byte a byte
  const trechoPerna1 = a[EVID].split("\n\n").find((p) => p.startsWith("**(1)"));
  if (!ev.includes(trechoPerna1)) erros.push("paragrafo (1) original alterado");
  // o resto de Evidencias e o original + so a ressalva
  if (ev.replace(ressalva, "") !== a[EVID]) erros.push("Evidencias tem mudanca alem da ressalva");
  return erros;
}

function main() {
// ---- entradas -----------------------------------------------------------------------------
const bruto = fs.readFileSync(DOSSIE);
console.log(`dossie congelado sha256 bruto = ${sha(bruto)}`);
console.log(`dossie congelado sha256 LF    = ${sha(lf(bruto.toString("utf8")))}`);
console.log(`bytes CR no congelado         = ${bruto.filter((b) => b === 13).length}`);
if (sha(bruto) !== PRE) falha("pre-condicao: sha256 do congelado diverge");
const congelado = bruto.toString("utf8");

// Cabecalho: a unica leitura no bundle e a de OP-675 (o script nao esta no bundle; ver
// manifesto de montagem). Extrai a linha citada, sem digitar o texto a mao.
const op = fs.readFileSync(OP675, "utf8");
const mData = op.match(/cabecalho, lido em `([^`]+)` UTC, declara\n`([^`]+)`\./);
if (!mData) falha("citacao do cabecalho nao encontrada em OP-675");
const [, lidoEm, cabecalho] = mData;
console.log(`OP-675: lido em ${lidoEm} UTC; cabecalho citado = ${JSON.stringify(cabecalho)}`);
console.log(`cabecalho declara c5? ${/^c₅:/.test(cabecalho)} (prefixo "c₅:")`);
if (!/^c₅:/.test(cabecalho)) falha("premissa cai: a leitura de OP-675 nao declara c5");

const reg = fs.readFileSync(REGISTRY, "utf8").split("\n");
const linhaReg = reg.findIndex((l) => l.startsWith("| C-074 |"));
console.log(`REGISTRY L${linhaReg + 1}: ${reg[linhaReg]}`);

// ---- conserto -----------------------------------------------------------------------------
const ancora = "reexecutado por este dossiê, e os 147 primos não foram reconferidos aqui.\n";
const nAncora = congelado.split(ancora).length - 1;
console.log(`ocorrencias da ancora = ${nAncora}`);
if (nAncora !== 1) falha("ancora nao unica");

const ressalva = montarRessalva(lidoEm, cabecalho);
const proposto = congelado.replace(ancora, ancora + ressalva);

const erros = verificar(congelado, proposto, cabecalho, ressalva);
console.log(`verificacao do proposto: ${erros.length === 0 ? "PASSOU" : "FALHOU " + JSON.stringify(erros)}`);
if (erros.length) process.exit(1);

// ---- mutacoes (o verificador tem de reprovar todas) ---------------------------------------
const mutacoes = {
  "troca 1 caractere da transcricao legada (147 -> 148 em L64)": proposto.replace("Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos\n\n## Evidências", "Evans+1981 reproduzido, `c5_frobenius_verify.js`, 148 primos\n\n## Evidências"),
  "remove a ressalva (Evidencias volta ao congelado)": congelado,
  "ressalva sem o cabecalho verbatim": proposto.replace(`\`${cabecalho}\``, "`c₅: VERIFY T₅`"),
  "altera front matter (rigor)": proposto.replace(/^rigor: .*$/m, (m) => m + "x"),
  "altera Limitacoes": proposto.replace("**o script `c5_frobenius_verify.js` e os 147 primos", "**o script `c5_frobenius_verify.js` e os 148 primos"),
};
let reprovadas = 0;
for (const [nome, texto] of Object.entries(mutacoes)) {
  const alterou = texto !== proposto;
  const e = verificar(congelado, texto, cabecalho, ressalva);
  const ok = alterou && e.length > 0;
  if (ok) reprovadas++;
  console.log(`mutacao "${nome}": texto_alterado=${alterou} reprovada=${e.length > 0} ${JSON.stringify(e)}`);
}
console.log(`mutacoes reprovadas = ${reprovadas} de ${Object.keys(mutacoes).length}`);
if (reprovadas !== Object.keys(mutacoes).length) falha("verificador nao discrimina");

// ---- saida --------------------------------------------------------------------------------
fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
fs.writeFileSync(SAIDA, proposto);
console.log(`proposto sha256 bruto = ${sha(Buffer.from(proposto))} (sem CR: LF = bruto)`);

// diff linha a linha (so insercao esperada)
const la = congelado.split("\n"), lb = proposto.split("\n");
let i = 0; while (i < la.length && la[i] === lb[i]) i++;
let ja = la.length - 1, jb = lb.length - 1; while (ja >= i && la[ja] === lb[jb]) { ja--; jb--; }
console.log(`diff: congelado L${i + 1}..L${ja + 1} (${ja - i + 1} linhas removidas) -> proposto L${i + 1}..L${jb + 1} (${jb - i + 1} linhas inseridas)`);
for (let k = i; k <= jb; k++) console.log(`+ L${k + 1}: ${lb[k]}`);
console.log(`c5_frobenius_verify.js no proposto: ${lb.map((l, n) => l.includes("c5_frobenius_verify.js") ? "L" + (n + 1) : null).filter(Boolean).join(", ")}`);
}

module.exports = { secoes, montarRessalva, verificar, main, PRE };

if (require.main === module) main();
