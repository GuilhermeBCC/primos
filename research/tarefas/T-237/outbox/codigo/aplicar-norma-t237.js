#!/usr/bin/env node
// research-meta
// id: research.tarefas.t237.aplicar-norma
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-12
//
// T-237 (reentrega): aplica, numa raiz, (1) a alteracao de FONTES-E-ESCRITA.md e do seu .log.md,
// (2) a criacao de research/objetivos/OBJETIVOS.md + OBJETIVOS.log.md como copia verbatim da
// secao de objetivos de fontes-t225/git/brain-README.md, com a nota A1 de T-228.
// Confere sha256 de TODOS os insumos antes de escrever qualquer byte; divergiu, para sem escrever.
// papel e data da entrada de historico sao do INTEGRADOR (nao vem preenchidos na outbox):
//   node aplicar-norma-t237.js --raiz . --papel <papel-do-integrador> --data AAAA-MM-DD
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const curto = (b) => sha(b).slice(0, 12);

const ANTES = {
  "research/governanca/FONTES-E-ESCRITA.md": "0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473",
  "research/governanca/FONTES-E-ESCRITA.log.md": "0b5292054d7c361dbcd6fc54e506736269cf9935504d5cf98532f611340f372b",
  "fontes-t225/git/brain-README.md": "1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139",
};
const MODELOS = {
  "norma/FONTES-E-ESCRITA.md": "894a6ad01fc6165e3e73fc9e655bcc9dbae861bb5fe3d0f7b8f373a3baa0d773",
  "norma/FONTES-E-ESCRITA.log.md": "af9622c1ed4f6083f699d76f848379f4fd75ebefe22a7fed6fdb52cc728ffa95",
  "tabelas/nota-a1-t228.txt": "9f511a890ff29ce6e5680f2d5da21c91d3f059577f11469c57ecd4e355da390f",
};
const INICIO = "## Estado Atual dos Objetivos de Pesquisa";
const FIM_ANTES_DE = "## \u{1F3C6} Benchmarks e Recordes Computacionais";

function trechoVerbatim(texto) {
  const linhas = texto.split("\n");
  const i = linhas.findIndex((l) => l === INICIO);
  const j = linhas.findIndex((l) => l === FIM_ANTES_DE);
  if (i < 0 || j < 0 || j <= i) throw new Error("TRECHO_NAO_ENCONTRADO: marcadores de inicio/fim ausentes na copia");
  let fim = j;
  while (fim > i && (linhas[fim - 1] === "" || linhas[fim - 1] === "---")) fim -= 1;
  return { corpo: linhas.slice(i, fim).join("\n"), de: i + 1, ate: fim };
}

function tabelaHistorico(id, alvo, data, linhas) {
  return ["---", `id: ${id}`, "tipo_documento: operacao.historico_arquivo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, `criado_em: ${data}`, `atualizado_em: ${data}`, "---", "",
    `# Historico - ${path.basename(alvo)}`, "",
    "Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|", ...linhas, ""].join("\n");
}

function montar(raiz, outbox, papel, data) {
  const erros = [];
  for (const [rel, esperado] of Object.entries(ANTES)) {
    const atual = sha(fs.readFileSync(path.join(raiz, rel)));
    if (atual !== esperado) erros.push(`ALVO_DIVERGE ${rel}: ${atual} != ${esperado}`);
  }
  const modelos = {};
  for (const [rel, esperado] of Object.entries(MODELOS)) {
    const buf = fs.readFileSync(path.join(outbox, rel));
    if (sha(buf) !== esperado) erros.push(`MODELO_DIVERGE ${rel}: ${sha(buf)} != ${esperado}`);
    modelos[rel] = buf.toString("utf8");
  }
  const dirObj = path.join(raiz, "research", "objetivos");
  for (const n of ["OBJETIVOS.md", "OBJETIVOS.log.md"]) if (fs.existsSync(path.join(dirObj, n))) erros.push(`DESTINO_EXISTE research/objetivos/${n}`);
  if (erros.length) throw new Error(`${erros.join("\n")}\nnada foi escrito`);

  // 1. norma + historico (papel e data do integrador)
  const md = modelos["norma/FONTES-E-ESCRITA.md"].replace(/@@DATA@@/g, data);
  const log = modelos["norma/FONTES-E-ESCRITA.log.md"].replace(/@@DATA@@/g, data).replace(/@@PAPEL@@/g, papel).replace(/@@DIGEST12@@/g, curto(Buffer.from(md, "utf8")));

  // 2. OBJETIVOS.md: bloco do dono (verbatim) + notas
  const fonte = fs.readFileSync(path.join(raiz, "fontes-t225/git/brain-README.md"), "utf8");
  const { corpo, de, ate } = trechoVerbatim(fonte);
  const cab = ["---", "id: research.objetivos.v1", "tipo_documento: investigacao.objetivo", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", `criado_em: ${data}`, `atualizado_em: ${data}`, "---", ""].join("\n");
  const intro = ["", "# Objetivos de pesquisa", "",
    "> Superficie viva do texto dos objetivos (`research/governanca/FONTES-E-ESCRITA.md` secao 9). O bloco entre os marcadores e de",
    "> autoria exclusiva do Guilherme: so ele altera texto e status. Agentes so acrescentam notas datadas em `## Notas datadas`.",
    `> Inicializado como copia verbatim das linhas ${de} a ${ate} de \`fontes-t225/git/brain-README.md\` (sha256 do arquivo ${ANTES["fontes-t225/git/brain-README.md"]}).`,
    "", "<!-- inicio-texto-do-dono -->", corpo, "<!-- fim-texto-do-dono -->", "", "## Notas datadas", ""].join("\n");
  const semNota = cab + intro + "\n";
  const nota = modelos["tabelas/nota-a1-t228.txt"].replace(/\s+$/, "");
  const comNota = semNota + nota + "\n";
  const logObj = tabelaHistorico("research.historico.objetivos-objetivos", "research/objetivos/OBJETIVOS.md", data, [
    `| 1 | ${data} | ${papel} | T-237 (OP-889) | criacao | o texto dos seis objetivos nao tinha documento vivo em research/ onde o dono pudesse alterar texto e status e onde agentes pudessem acrescentar nota; inicializado como copia verbatim das linhas ${de} a ${ate} de fontes-t225/git/brain-README.md (sha256 do bloco ${sha(Buffer.from(corpo, "utf8")).slice(0, 16)}), sem nota | ${curto(Buffer.from(semNota, "utf8"))} |`,
    `| 2 | ${data} | ${papel} | T-228 / OP-878 (nota), T-237 (aplicacao) | extensao | nota datada 1: o Objetivo 6 afirma exclusao de Falso Zero como framework condicional e o release openai/math declara incondicional a faixa sigma > 7/8; a nota registra isso sem alterar o bloco do dono | ${curto(Buffer.from(comNota, "utf8"))} |`,
  ]);

  // 3. escrita (so depois de tudo montado e conferido)
  fs.mkdirSync(dirObj, { recursive: true });
  fs.writeFileSync(path.join(dirObj, "OBJETIVOS.md"), comNota, { flag: "wx" });
  fs.writeFileSync(path.join(dirObj, "OBJETIVOS.log.md"), logObj, { flag: "wx" });
  fs.writeFileSync(path.join(raiz, "research/governanca/FONTES-E-ESCRITA.md"), md);
  fs.writeFileSync(path.join(raiz, "research/governanca/FONTES-E-ESCRITA.log.md"), log);
  const r = {};
  for (const rel of ["research/governanca/FONTES-E-ESCRITA.md", "research/governanca/FONTES-E-ESCRITA.log.md", "research/objetivos/OBJETIVOS.md", "research/objetivos/OBJETIVOS.log.md"]) r[rel] = sha(fs.readFileSync(path.join(raiz, rel)));
  return { linhas_copiadas: [de, ate], sha256: r, bloco_do_dono_sha256: sha(Buffer.from(corpo, "utf8")) };
}

function main(argv = process.argv.slice(2)) {
  const f = {};
  for (let i = 0; i < argv.length; i += 2) f[argv[i].replace(/^--/, "")] = argv[i + 1];
  if (!f.raiz || !f.papel || !/^\d{4}-\d{2}-\d{2}$/.test(f.data || "")) throw new Error("uso: --raiz <raiz> --papel <papel> --data AAAA-MM-DD [--outbox <dir>]");
  const raiz = path.resolve(f.raiz);
  const outbox = path.resolve(f.outbox || path.join(raiz, "research", "tarefas", "T-237", "outbox"));
  process.stdout.write(`${JSON.stringify(montar(raiz, outbox, f.papel, f.data), null, 2)}\n`);
}

module.exports = { main, montar, ANTES, MODELOS };
if (require.main === module) { try { main(); } catch (e) { process.stderr.write(`${e.message}\n`); process.exitCode = 1; } }
