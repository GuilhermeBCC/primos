#!/usr/bin/env node
/* research-meta
id: research.tarefas.T-188.codigo.conserto-t188
tipo_documento: operacao.script
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
*/
// T-188: gera o dossie proposto a partir do congelado no bundle e verifica o conserto.
// Le SOMENTE bundle/ e outbox/ da propria tarefa. Uso, a partir de research/tarefas/T-188:
//   node outbox/codigo/conserto-t188.js gerar      -> escreve outbox/dossie/evidencia.md
//   node outbox/codigo/conserto-t188.js verificar  -> checagens + mutacoes, JSON em stdout
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const TASK = path.resolve(__dirname, "..", "..");
const CONGELADO = path.join(TASK, "bundle/arquivos/research/evidencias/brain/C-074/evidencia.md");
const PROPOSTO = path.join(TASK, "outbox/dossie/evidencia.md");
const ABERTURA_ANTIGA = "**Como regenerar a corrida do harness.**";

const NOVO = [
  "**A corrida do harness: o que foi feito, e por que não se regenera mais.** A corrida aconteceu",
  "em 2026-08-31, para este dossiê (`T-126`), no motor `research/ferramentas/harness/motor.py`,",
  "versão `v001-9d1da09bef44`, com o comando",
  "`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`, uma vez para o caso e",
  "uma para o controle (`T-126`, `outbox/resultado.md` §2.1 e §4); os vereditos estão na tabela de",
  "`Controles e ground truth`. Ela **não é mais regenerável**, por duas razões independentes. (1) O",
  "motor, a versão `v001-9d1da09bef44` e `PROVENIENCIA.md` saíram do repositório em 2026-09-10 com",
  "todo `research/ferramentas/harness/` (`T-181`, `outbox/resultado.md` §3, que registra a remoção",
  "arquivo a arquivo; commit `535525b4`), junto com a regra do `.gitignore` sobre",
  "`research/execucoes/**/relatorio.json`. (2) Antes disso a entrada já não estava completa no",
  "repositório: o `caso.json` transcrito em `T-126` (`outbox/resultado.md` §2.1) tem os `pre`",
  "elididos e não tem o campo `rotulo` que o motor exigia, e não rodou como está (`RC-T-126`,",
  "achado 3; histórico do parecer, entrada 3, em 2026-09-04); o `controle.json` só é descrito em",
  "prosa, e a `outbox/` de `T-126` não guarda nenhum dos dois como arquivo. O que resta da corrida é",
  "este registro — data, versão, comando e os vereditos transcritos —, não uma reprodução.",
];

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const shaLF = (txt) => sha(Buffer.from(txt.replace(/\r\n/g, "\n"), "utf8"));

// Limites do paragrafo antigo: da linha que abre com ABERTURA_ANTIGA ate a linha anterior a
// primeira linha vazia seguinte.
function limites(linhas, abertura) {
  const ini = linhas.findIndex((l) => l.startsWith(abertura));
  if (ini < 0) throw new Error(`abertura nao encontrada: ${abertura}`);
  let fim = ini;
  while (fim + 1 < linhas.length && linhas[fim + 1].trim() !== "") fim += 1;
  return { ini, fim };
}

function gerar() {
  const txt = fs.readFileSync(CONGELADO, "utf8");
  const linhas = txt.split("\n");
  const { ini, fim } = limites(linhas, ABERTURA_ANTIGA);
  const out = [...linhas.slice(0, ini), ...NOVO, ...linhas.slice(fim + 1)].join("\n");
  fs.mkdirSync(path.dirname(PROPOSTO), { recursive: true });
  fs.writeFileSync(PROPOSTO, out, "utf8");
  return { antigo: { linha_ini: ini + 1, linha_fim: fim + 1 }, novo_linhas: NOVO.length };
}

// Checagens sobre um par (congelado, proposto) em texto.
function checar(congTxt, propTxt) {
  const c = congTxt.split("\n");
  const p = propTxt.split("\n");
  const falhas = [];
  const { ini, fim } = limites(c, ABERTURA_ANTIGA);
  const aberturaNova = NOVO[0].slice(0, NOVO[0].indexOf("**", 2) + 2);
  let pi;
  try { pi = limites(p, aberturaNova); } catch (e) { falhas.push("paragrafo novo ausente"); return { falhas }; }
  // (a) tudo antes e depois do paragrafo identico, linha a linha
  const antesC = c.slice(0, ini), antesP = p.slice(0, pi.ini);
  const depoisC = c.slice(fim + 1), depoisP = p.slice(pi.fim + 1);
  if (antesC.join("\n") !== antesP.join("\n")) falhas.push("texto antes do paragrafo difere");
  if (depoisC.join("\n") !== depoisP.join("\n")) falhas.push("texto depois do paragrafo difere");
  // (b) front matter identico byte a byte
  const fmIdx = (a) => { const j = a.indexOf("---", 1); return a.slice(0, j + 1).join("\n"); };
  if (fmIdx(c) !== fmIdx(p)) falhas.push("front matter difere");
  // (c) paragrafo antigo so existia dentro de Proveniencia e reproducao
  const secao = (a, i) => { for (let k = i; k >= 0; k -= 1) if (a[k].startsWith("## ")) return a[k]; return null; };
  if (secao(c, ini) !== "## Proveniência e reprodução") falhas.push("paragrafo antigo fora de Proveniencia");
  if (secao(p, pi.ini) !== "## Proveniência e reprodução") falhas.push("paragrafo novo fora de Proveniencia");
  // (d) criterio de morte: data, versao e comando no paragrafo novo
  const par = p.slice(pi.ini, pi.fim + 1).join("\n");
  const exigidos = {
    data: "2026-08-31",
    versao: "v001-9d1da09bef44",
    comando: "python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>",
  };
  const criterio = {};
  for (const [k, v] of Object.entries(exigidos)) { criterio[k] = par.includes(v); if (!criterio[k]) falhas.push(`criterio de morte: falta ${k}`); }
  // (e) o paragrafo novo nao afirma mais transcricao regeneravel
  if (/estão transcritos na/.test(par)) falhas.push("paragrafo novo ainda afirma transcricao");
  return { falhas, criterio, antigo: { ini: ini + 1, fim: fim + 1 }, novo: { ini: pi.ini + 1, fim: pi.fim + 1 } };
}

function diffLinhas(a, b) {
  // diff simples por LCS, suficiente para 214 linhas
  const n = a.length, m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { i += 1; j += 1; }
    else if (L[i + 1][j] >= L[i][j + 1]) { out.push(`-L${i + 1}: ${a[i]}`); i += 1; }
    else { out.push(`+L${j + 1}: ${b[j]}`); j += 1; }
  }
  while (i < n) { out.push(`-L${i + 1}: ${a[i]}`); i += 1; }
  while (j < m) { out.push(`+L${j + 1}: ${b[j]}`); j += 1; }
  return out;
}

function verificar() {
  const congBuf = fs.readFileSync(CONGELADO);
  const propBuf = fs.readFileSync(PROPOSTO);
  const cong = congBuf.toString("utf8"), prop = propBuf.toString("utf8");
  const real = checar(cong, prop);
  const pAl = prop.split("\n");
  const mutacoes = {
    // a versao aparece duas vezes no paragrafo; a mutacao a retira das duas, e so dele
    sem_versao: (() => { const r = checar(cong, prop).novo; return pAl.map((l, k) => (k + 1 >= r.ini && k + 1 <= r.fim ? l.split("`v001-9d1da09bef44`").join("`?`") : l)).join("\n"); })(),
    sem_versao_uma_ocorrencia: prop.replace(/versão `v001-9d1da09bef44`, com o comando/, "com o comando"),
    sem_data: prop.replace("em 2026-08-31, para este", "para este"),
    sem_comando: prop.replace("`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`, uma vez", "uma vez"),
    toca_front_matter: prop.replace("atualizado_em: 2026-08-31", "atualizado_em: 2026-09-24"),
    toca_limitacoes: prop.replace("(`T-181`). Quem ler", "(`T-181`).  Quem ler"),
    toca_controles: prop.replace("**Harness de descoberta, rodado em 2026-08-31 para este dossiê.**", "**Harness de descoberta.**"),
  };
  const resMut = {};
  for (const [k, v] of Object.entries(mutacoes)) {
    if (v === prop) { resMut[k] = "MUTACAO_NAO_APLICADA"; continue; }
    resMut[k] = checar(cong, v).falhas.length ? "REPROVA" : "APROVA";
  }
  return {
    congelado: { sha256_bruto: sha(congBuf), sha256_lf: shaLF(cong), cr: (cong.match(/\r/g) || []).length, linhas: cong.split("\n").length },
    proposto: { sha256_bruto: sha(propBuf), sha256_lf: shaLF(prop), cr: (prop.match(/\r/g) || []).length, linhas: pAl.length },
    checagem_real: real,
    mutacoes: resMut,
    diff: diffLinhas(cong.split("\n"), pAl),
  };
}

module.exports = { NOVO, ABERTURA_ANTIGA, limites, gerar, checar, diffLinhas, verificar };

if (require.main === module) {
  const cmd = process.argv[2];
  if (cmd === "gerar") process.stdout.write(`${JSON.stringify(gerar(), null, 2)}\n`);
  else if (cmd === "verificar") { const r = verificar(); process.stdout.write(`${JSON.stringify(r, null, 2)}\n`); if (r.checagem_real.falhas.length) process.exitCode = 1; }
  else { process.stderr.write("uso: conserto-t188.js gerar|verificar\n"); process.exitCode = 2; }
}
