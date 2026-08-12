#!/usr/bin/env node
// research-meta
// id: research.ferramentas.projetar-espinha
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-11
// atualizado_em: 2026-08-11
"use strict";

// Projeta fronteiras e objetivos A PARTIR DA ESPINHA MIGRADA — nada e lido de
// `obsidian/`. E o ponto do exercicio: se a projecao gerada so daqui diverge do documento
// de navegacao legado, a divergencia e um ACHADO, nao um erro de conversao.
//
// A projecao nao classifica e nao promove: reexpoe o que os dossies ja transcrevem.
// Onde a espinha nao tem o dado, a projecao DIZ que nao tem, em vez de completar pelo
// legado — completar apagaria justamente o que se quer medir.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile } = require("./propriedade");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const ESPINHA = path.join(PROJECT_ROOT, "research", "evidencias", "brain");
const SAIDA = path.join(PROJECT_ROOT, "research", "projecoes");
const FASES_NA_CAMADA = new Set(["preparada", "validada", "migrada"]);

function fasePorDestino() {
  const manifesto = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");
  const mapa = new Map();
  if (!fs.existsSync(manifesto)) return mapa;
  for (const record of parseOwnershipFile(manifesto).records) {
    if (!record.destino) continue;
    mapa.set(record.destino.replace(/`/g, "").split(path.sep).join("/").trim(), record.fase);
  }
  return mapa;
}

function lerEspinha() {
  const fases = fasePorDestino();
  const claims = [];
  const retratacoes = [];
  for (const entrada of fs.readdirSync(ESPINHA).sort()) {
    for (const [nome, destino] of [["evidencia.md", claims], ["retratacao.md", retratacoes]]) {
      const absoluto = path.join(ESPINHA, entrada, nome);
      if (!fs.existsSync(absoluto)) continue;
      const relativo = path.relative(PROJECT_ROOT, absoluto).split(path.sep).join("/");
      const fase = fases.get(relativo);
      if (!FASES_NA_CAMADA.has(fase)) continue;
      const { metadata, body } = parseMarkdownFile(absoluto);
      destino.push({ metadata: metadata || {}, body, relativo, fase });
    }
  }
  return { claims, retratacoes };
}

// O escopo vive no corpo do dossie, na secao `Estado legado` escrita por `prepare-claim`.
// Falha alto se faltar: um escopo silenciosamente ausente sairia da projecao sem deixar
// rastro, e uma fronteira que perde claim sem aviso e pior que uma projecao que nao roda.
function escopoDe(dossie) {
  const achado = dossie.body.match(/^-\s*Escopo:\s*(\S+)\s*$/m);
  if (!achado) throw new Error(`${dossie.relativo}: dossie sem 'Escopo' na secao Estado legado`);
  return achado[1];
}

function agrupar(claims, prefixo) {
  const grupos = new Map();
  for (const dossie of claims) {
    const escopo = escopoDe(dossie);
    if (!escopo.startsWith(prefixo)) continue;
    if (!grupos.has(escopo)) grupos.set(escopo, []);
    grupos.get(escopo).push({
      id: dossie.metadata.legado_id,
      statusLegado: dossie.metadata.legado_status || "—",
      epistemico: dossie.metadata.estado_epistemico || "—",
      rigor: dossie.metadata.rigor || "—",
      enunciado: dossie.metadata.tipo_enunciado || "—",
      fase: dossie.fase,
      caminho: dossie.relativo,
    });
  }
  for (const lista of grupos.values()) lista.sort((a, b) => a.id.localeCompare(b.id));
  return new Map([...grupos].sort((a, b) => a[0].localeCompare(b[0])));
}

function digest(dossies) {
  const hash = crypto.createHash("sha256");
  for (const dossie of [...dossies].sort((a, b) => a.relativo.localeCompare(b.relativo))) {
    hash.update(dossie.relativo).update("\0").update(fs.readFileSync(path.join(PROJECT_ROOT, dossie.relativo))).update("\0");
  }
  return hash.digest("hex");
}

function renderizar({ titulo, id, prefixo, grupos, total, fonteDigest, naoDerivavel }) {
  const linhas = [
    "---",
    `id: ${id}`,
    "tipo_documento: operacao.estado",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "---",
    "",
    `# ${titulo}`,
    "",
    "> GERADO AUTOMATICAMENTE por `research/ferramentas/projetar-espinha.js`. Nao editar.",
    "> Projetado **somente** da espinha em `research/evidencias/brain/`; nada foi lido de",
    "> `obsidian/`. Nao e fonte cientifica e nao classifica nada: reexpoe o que os dossies",
    "> ja transcrevem do legado.",
    "",
    `- escopos \`${prefixo}\` presentes na espinha: **${grupos.size}**`,
    `- claims projetados: **${total}**`,
    `- digest da fonte: \`${fonteDigest}\``,
    "",
  ];
  if (naoDerivavel) linhas.push(naoDerivavel, "");
  for (const [escopo, itens] of grupos) {
    linhas.push(`## ${escopo} — ${itens.length} claim(s)`, "");
    linhas.push("| claim | status legado | estado epistemico | rigor | tipo de enunciado | fase |");
    linhas.push("|---|---|---|---|---|---|");
    for (const item of itens) {
      linhas.push(`| \`${item.id}\` | ${item.statusLegado} | ${item.epistemico} | ${item.rigor} | ${item.enunciado} | ${item.fase} |`);
    }
    linhas.push("");
  }
  return linhas.join("\n");
}

function projetar() {
  const { claims, retratacoes } = lerEspinha();
  const fonteDigest = digest([...claims, ...retratacoes]);
  const fronteiras = agrupar(claims, "F-");
  const objetivos = agrupar(claims, "O-");

  const arquivos = [
    [path.join(SAIDA, "fronteiras.md"), renderizar({
      titulo: "Projecao de fronteiras — a partir da espinha migrada",
      id: "PROJ-FRONTEIRAS-ESPINHA", prefixo: "F-", grupos: fronteiras,
      total: [...fronteiras.values()].reduce((n, l) => n + l.length, 0), fonteDigest,
    })],
    [path.join(SAIDA, "objetivos.md"), renderizar({
      titulo: "Projecao de objetivos — a partir da espinha migrada",
      id: "PROJ-OBJETIVOS-ESPINHA", prefixo: "O-", grupos: objetivos,
      total: [...objetivos.values()].reduce((n, l) => n + l.length, 0), fonteDigest,
      // O dossie carrega um unico `Escopo`; a relacao objetivo->fronteira so existe no
      // documento legado. Declarar a lacuna e mais honesto que ir busca-la em `obsidian/`.
      naoDerivavel: "> **Nao derivavel da espinha:** a relacao objetivo -> fronteira. O dossie de claim\n"
        + "> carrega um unico `Escopo`, entao um objetivo so aparece aqui se algum claim apontar\n"
        + "> diretamente para ele. Objetivo sem claim direto nao e objetivo vazio — e objetivo\n"
        + "> cuja ligacao nao migrou.",
    })],
  ];
  fs.mkdirSync(SAIDA, { recursive: true });
  for (const [arquivo, conteudo] of arquivos) fs.writeFileSync(arquivo, conteudo, "utf8");
  return { claims: claims.length, retratacoes: retratacoes.length, fronteiras, objetivos, fonteDigest, arquivos: arquivos.map(([a]) => path.relative(PROJECT_ROOT, a).split(path.sep).join("/")) };
}

if (require.main === module) {
  try {
    const resultado = projetar();
    console.log(`espinha: ${resultado.claims} claims, ${resultado.retratacoes} retratacoes`);
    console.log(`fronteiras: ${resultado.fronteiras.size}  objetivos: ${resultado.objetivos.size}`);
    resultado.arquivos.forEach((a) => console.log(`gerado: ${a}`));
  } catch (error) { console.error(`[PROJECAO] ${error.message}`); process.exitCode = 1; }
}

module.exports = { escopoDe, lerEspinha, projetar };
