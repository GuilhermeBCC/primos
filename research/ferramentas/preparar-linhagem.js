#!/usr/bin/env node
// research-meta
// id: research.ferramentas.preparar-linhagem
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-11
"use strict";

// Prepara uma linhagem legada para a fase `preparada`, conforme
// research/governanca/protocolos/migracao-entidade.md.
//
// Invariantes que esta ferramenta existe para garantir — e que a mao humana erra:
//   1. o corpo do destino e o original VERBATIM; nada e reescrito;
//   2. nenhum campo epistemologico e atribuido no front matter;
//   3. o que o legado declara sobre si e TRANSCRITO como citacao literal;
//   4. origem, digest e data ficam registrados no proprio documento.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal } = require("./metadata");
const { createHistory } = require("./historico");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OWNERSHIP = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");

// Linhas que declaram estado no legado. Casam o rotulo; o valor vai verbatim.
const PADROES_DECLARACAO = [
  /^\s*[*_>#\s-]*\**\s*status\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*n[íi]vel de rigor\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*rigor\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*validade\s*\**\s*[:：]/i,
  /^\s*[*_>#\s-]*\**\s*classe de refuta[cç][aã]o\s*\**\s*[:：]/i,
];

const sha256 = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const rel = (abs) => path.relative(PROJECT_ROOT, abs).replace(/\\/g, "/");

// Transcricao: cita literalmente o que o original declara. Nao interpreta.
function transcrever(conteudo) {
  const achados = [];
  for (const linha of conteudo.split(/\r?\n/).slice(0, 80)) {
    if (PADROES_DECLARACAO.some((p) => p.test(linha))) {
      const limpa = linha.replace(/^[\s*_>#-]+/, "").replace(/\s+$/, "");
      if (limpa && !achados.includes(limpa)) achados.push(limpa);
    }
    if (achados.length >= 4) break;
  }
  return achados;
}

const slugificar = (texto, tamanho) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, tamanho);

// O ID preserva o ID local quando existe (a norma exige: IDs locais recebem apenas
// namespace qualificador). Quando nao existe, deriva do basename — que NAO e unico:
// quatro `RESUMO.md` em frentes diferentes colidem. Por isso `idsUnicos` abaixo
// reprocessa os colididos a partir do caminho, antes de qualquer escrita.
function idPara(prefixo, caminhoRel) {
  const base = path.basename(caminhoRel, ".md");
  const local = base.match(/^((?:[A-Z]{1,3}-)?(?:N|B|PP|P|exp)[-_]?\d+[a-z]?)/i);
  if (local) return `${prefixo}-${local[1].replace(/_/g, "-")}`;
  return `${prefixo}-${slugificar(base, 50)}`;
}

// Desambigua pelo caminho relativo a raiz comum da linhagem, e falha se ainda colidir —
// nunca grava com ID duplicado, e nunca grava nada se algum ID for irresoluvel.
function idsUnicos(prefixo, caminhos) {
  const segmentos = caminhos.map((c) => c.split("/").slice(0, -1));
  let comum = 0;
  while (segmentos.every((s) => s[comum] && s[comum] === segmentos[0][comum])) comum += 1;

  const ids = new Map();
  const contagem = {};
  for (const c of caminhos) {
    const id = idPara(prefixo, c);
    contagem[id] = (contagem[id] || 0) + 1;
    ids.set(c, id);
  }
  for (const [c, id] of ids) {
    if (contagem[id] === 1) continue;
    const rel = c.split("/").slice(comum).join("/").replace(/\.md$/, "");
    ids.set(c, `${prefixo}-${slugificar(rel, 70)}`);
  }
  const vistos = new Map();
  for (const [c, id] of ids) {
    if (vistos.has(id)) throw new Error(`ID duplicado irresoluvel '${id}': ${vistos.get(id)} e ${c}`);
    vistos.set(id, c);
  }
  return ids;
}

function prepararUm(prefixo, origemRel, tipoDocumento, destDir, data, idResolvido) {
  const origemAbs = path.join(PROJECT_ROOT, origemRel);
  const conteudo = fs.readFileSync(origemAbs, "utf8");
  const digest = sha256(origemAbs);
  const id = idResolvido || idPara(prefixo, origemRel);
  const destAbs = path.join(destDir, `${id}.md`);
  const declaracoes = transcrever(conteudo);

  const cabecalho = [
    "---",
    `id: ${id}`,
    `tipo_documento: ${tipoDocumento}`,
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    "> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase",
    "> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou",
    "> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,",
    "> não atribui (`research/governanca/protocolos/migracao-entidade.md`).",
    ">",
    `> - **origem legada:** \`${origemRel}\``,
    `> - **digest da origem:** \`${digest.slice(0, 16)}…\``,
    declaracoes.length
      ? `> - **o original declara:** ${declaracoes.map((d) => `*"${d}"*`).join(" · ")}`
      : "> - **o original declara:** nada sobre status ou rigor",
    "",
    "---",
    "",
  ].join("\n");

  fs.writeFileSync(destAbs, cabecalho + conteudo, "utf8");
  if (!fs.readFileSync(destAbs, "utf8").endsWith(conteudo)) {
    throw new Error(`corpo nao preservado verbatim em ${id}`);
  }
  createHistory(destAbs, {
    motivo: `migrado do legado na fase preparada; corpo verbatim, sem atribuir rigor nem estado epistemologico`,
    papel: "arquiteto",
    origem: `preparacao da linhagem ${prefixo}`,
    data,
    root: PROJECT_ROOT,
  });
  return { id, entidade: `${prefixo}-${id.slice(prefixo.length + 1)}`.toUpperCase(), origemRel, destRel: rel(destAbs), digest, declaracoes };
}

function registrarPropriedade(registros, data) {
  const conteudo = fs.readFileSync(OWNERSHIP, "utf8");
  const linhas = conteudo.split(/\r?\n/);
  let ultima = -1;
  for (let i = 0; i < linhas.length; i += 1) {
    if (/^\|\s*[A-Z]/.test(linhas[i]) && linhas[i].split("|").length === 9) ultima = i;
  }
  if (ultima === -1) throw new Error("tabela de propriedade nao localizada");
  const novas = registros.map((r) =>
    `| ${r.entidade} | obsidian | ${r.destRel} | preparada | ${r.origemRel} | ${r.digest} | ${data}T00:00:00-03:00 |`);
  linhas.splice(ultima + 1, 0, ...novas);
  fs.writeFileSync(OWNERSHIP, linhas.join("\n"), "utf8");
}

function main(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) opts[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  if (!opts.prefixo || !opts.lista) {
    console.log("uso: preparar-linhagem.js --prefixo IPR --lista <arquivo.jsonl> [--data 2026-08-05]");
    console.log("  a lista e JSON Lines com {caminho, tipo_documento, migrar}; so `migrar: sim` e preparado.");
    return 1;
  }
  const data = opts.data && opts.data !== "true" ? opts.data : dataLocal();
  const prefixo = opts.prefixo.toUpperCase();
  const destDir = path.join(PROJECT_ROOT, "research", "linhagens", prefixo.toLowerCase());
  fs.mkdirSync(destDir, { recursive: true });

  const itens = fs.readFileSync(path.resolve(opts.lista), "utf8").split(/\r?\n/).filter(Boolean)
    .map((l) => JSON.parse(l)).filter((o) => o.migrar === "sim");

  const mapaIds = idsUnicos(prefixo, itens.map((i) => i.caminho));
  // Falha antes de gravar qualquer coisa: uma corrida anterior deixou 4 arquivos
  // orfaos ao morrer no meio, e estado parcial e pior que nenhum.
  for (const [, id] of mapaIds) {
    if (fs.existsSync(path.join(destDir, `${id}.md`))) {
      throw new Error(`destino ja existe: ${id}.md — nada foi gravado`);
    }
  }
  const registros = [];
  for (const item of itens) registros.push(prepararUm(prefixo, item.caminho, item.tipo_documento, destDir, data, mapaIds.get(item.caminho)));
  registrarPropriedade(registros, data);

  console.log(`${registros.length} documentos preparados em research/linhagens/${prefixo.toLowerCase()}/`);
  console.log(`${registros.filter((r) => r.declaracoes.length).length} com declaracao de estado transcrita`);
  console.log(`${registros.length} entidades registradas em propriedade.md como 'preparada'`);
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { console.error(`[LINHAGEM] ${error.message}`); process.exitCode = 1; }
}

module.exports = { idPara, idsUnicos, prepararUm, transcrever };
