#!/usr/bin/env node
// research-meta
// id: research.ferramentas.migrar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-08-11
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { agoraLocal, dataLocal, parseMarkdownFile } = require("./metadata");
const { parseOwnershipFile, ownershipByEntity, sha256File, validateOwnership } = require("./propriedade");
const { caminhoLegado, relativoLegado } = require("../../lib/legado");
const { createHistory } = require("./historico");
const { STATEMENT_TYPES, SUPPORT_MODES } = require("./validar");

const EPISTEMIC = { CONFIRMED: "confirmado_no_escopo", PARTIAL: "apoiado_parcialmente", RETRACTED: "retratado" };
const ORIGINALITY = new Set(["nao_avaliada", "conhecida", "reconstrucao_independente", "adjacente", "candidata_original", "originalidade_aprovada"]);
const RIGOR = new Set(["R0", "R1", "R2", "R3", "R4"]);

function migrationError(code, message) { const error = new Error(message); error.code = code; return error; }
function hashText(text) { return crypto.createHash("sha256").update(text, "utf8").digest("hex"); }
function atomicWrite(file, content) { const temporary = `${file}.tmp-${crypto.randomUUID()}`; fs.writeFileSync(temporary, content, { encoding: "utf8", flag: "wx", mode: 0o600 }); fs.renameSync(temporary, file); }

// `registryRel` entra por parametro, e nao por constante, porque o dossie GRAVA o caminho:
// ele vira texto no ledger e no wikilink, e um literal aqui congela a raiz do legado dentro
// de todo dossie preparado depois de um rename. Foi assim que `obsidian/` sobreviveu ao
// commit 425706c em tres ferramentas (`OP-317`).
function renderDossier(claim, options, registryHash, registryRel) {
  const assertionId = `A-BRAIN-${claim.id}`;
  const modes = options.supportModes.map((mode) => `  - ${mode}`).join("\n");
  return [
    "---",
    `id: EVD-${assertionId}`,
    "tipo_documento: evidencia.dossie",
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${options.at || dataLocal()}`,
    `atualizado_em: ${options.at || dataLocal()}`,
    `alvo: "[[research/evidencias/brain/${claim.id}/evidencia.md#^${assertionId}]]"`,
    `tipo_enunciado: ${options.statementType}`,
    `estado_epistemico: ${EPISTEMIC[claim.status]}`,
    `rigor: ${options.rigor}`,
    `originalidade: ${options.originality}`,
    "modo_sustentacao:", modes,
    `legado_id: ${claim.id}`,
    `legado_status: ${claim.status}`,
    `legado_claim_sha256: ${hashText(claim.claim)}`,
    `legado_evidencia_sha256: ${hashText(claim.evidence)}`,
    `legado_registry_sha256: ${registryHash}`,
    "relacoes:",
    "  cita:",
    `    - '[[${registryRel}]]'`,
    "---", "", `# Dossiê preparado — ${claim.id}`, "",
    `> [!afirmacao] ${assertionId} — ${options.statementType}`,
    `> ${claim.claim}`,
    `> Evidência: [[research/evidencias/brain/${claim.id}/evidencia.md]]`,
    `^${assertionId}`, "",
    "## Estado legado", "", `- Status: ${claim.status}`, `- Escopo: ${claim.scope}`, `- Data: ${claim.date}`, "",
    "## Evidência registrada no legado", "", claim.evidence, "",
    "## Limitações", "", "Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.", "",
    "## Proveniência e reprodução", "", `Fonte: [[${registryRel}]]. SHA-256 do arquivo: \`${registryHash}\`.`, "",
  ].join("\n");
}

function insertOwnershipRecord(content, row) {
  const marker = "\n## Regras da tabela";
  const index = content.indexOf(marker);
  if (index < 0) throw migrationError("INVALID_OWNERSHIP", "Secao de regras ausente no manifesto de propriedade.");
  return `${content.slice(0, index).trimEnd()}\n${row}\n${content.slice(index)}`;
}

function prepareClaim(options) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const claimId = String(options.claimId || "");
  if (!/^C-\d{3,}$/.test(claimId)) throw migrationError("INVALID_CLAIM", "claimId invalido.");
  if (!STATEMENT_TYPES.has(options.statementType)) throw migrationError("INVALID_CLASSIFICATION", "tipo_enunciado deve ser fornecido e ser canonico.");
  if (!RIGOR.has(options.rigor) || !ORIGINALITY.has(options.originality)) throw migrationError("INVALID_CLASSIFICATION", "rigor/originalidade invalidos.");
  const supportModes = Array.isArray(options.supportModes) ? options.supportModes : [];
  if (!supportModes.length || supportModes.some((mode) => !SUPPORT_MODES.has(mode))) throw migrationError("INVALID_CLASSIFICATION", "modo_sustentacao deve usar valores canonicos.");
  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md"), registry = parseRegistryFile(registryPath);
  const registryRel = relativoLegado(projectRoot, "brain", "REGISTRY.md");
  const claim = registry.claims.find((item) => item.id === claimId);
  if (!claim) throw migrationError("CLAIM_NOT_FOUND", `${claimId} nao existe no REGISTRY.`);
  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md"), manifest = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot);
  if (ownershipByEntity(manifest).has(claimId)) throw migrationError("OWNERSHIP_EXISTS", `${claimId} ja consta no manifesto.`);
  const relative = `research/evidencias/brain/${claimId}/evidencia.md`, destination = path.join(projectRoot, ...relative.split("/"));
  if (fs.existsSync(destination)) throw migrationError("DESTINATION_EXISTS", `${relative} ja existe.`);
  const registryHash = sha256File(registryPath), dossier = renderDossier(claim, { ...options, supportModes }, registryHash, registryRel);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  try {
    fs.writeFileSync(destination, dossier, { encoding: "utf8", flag: "wx", mode: 0o600 });
    // Gerador tem de produzir artefato conforme: documento sem historico companheiro
    // reprova na validacao, e a norma nao pode valer para todos menos para a ferramenta.
    createHistory(destination, {
      motivo: `dossie preparado a partir do claim legado ${claimId}, com classificacao explicita nos eixos canonicos`,
      papel: "revisor-integrador",
      origem: `migracao/prepare-claim ${claimId}`,
      data: dataLocal(),
      root: projectRoot,
    });
    const row = `| ${claimId} | obsidian | ${relative} | preparada | ${registryRel} | ${registryHash} | ${agoraLocal()} |`;
    atomicWrite(ownershipPath, insertOwnershipRecord(fs.readFileSync(ownershipPath, "utf8"), row));
  } catch (error) {
    fs.rmSync(destination, { force: true });
    try { fs.rmdirSync(path.dirname(destination)); } catch {}
    throw error;
  }
  return comparePreparedClaim({ projectRoot, claimId });
}

// Retratacao e um claim: "X e falso" e afirmacao sobre o mundo, com autoria, data,
// evidencia e a possibilidade de estar errada. O projeto ja foi mordido duas vezes por
// retratacao mal fundamentada, e por isso a classe e binaria e o artefato e exigido em
// codigo, nao por disciplina.
const RETRACTION_CLASSES = new Set(["confirmada", "pendente"]);
const RETRACTION_EPISTEMIC = { confirmada: "confirmado_no_escopo", pendente: "apoiado_parcialmente" };

function renderRetraction(retraction, options, alvos, registryHash, registryRel) {
  const modes = options.supportModes.map((mode) => `  - ${mode}`).join("\n");
  const relacoes = alvos.length
    ? ["relacoes:", "  retrata:", ...alvos.map((id) => `    - '[[${registryRel}]] ${id}'`)]
    : [];
  return [
    "---",
    `id: RET-${retraction.id}`,
    "tipo_documento: avaliacao.retratacao",
    "estado_documental: em_revisao",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${options.at}`,
    `atualizado_em: ${options.at}`,
    "tipo_enunciado: retratacao",
    `estado_epistemico: ${RETRACTION_EPISTEMIC[options.classe]}`,
    `rigor: ${options.rigor}`,
    "originalidade: nao_avaliada",
    "modo_sustentacao:", modes,
    `legado_id: ${retraction.id}`,
    `legado_classe: ${options.classe}`,
    `legado_claim_sha256: ${hashText(retraction.claim)}`,
    `legado_motivo_sha256: ${hashText(retraction.reason)}`,
    `legado_evidencia_sha256: ${hashText(retraction.evidence)}`,
    `legado_registry_sha256: ${registryHash}`,
    ...relacoes,
    "---",
    "",
    `# Retratação preparada — ${retraction.id}`,
    "",
    `> **Classe: ${options.classe.toUpperCase()}.** Confirmada derruba o claim para retratado;`,
    "> pendente apenas o **suspende** como contestado. Retratação fraca não derruba resultado —",
    "> foi por isso que uma retratação de 1 seed derrubou um resultado válido em 2026-05-11.",
    "",
    "## Enunciado retratado",
    "",
    retraction.claim,
    "",
    "## Motivo declarado no legado",
    "",
    retraction.reason || "*(o registro não declara motivo)*",
    "",
    "## Evidência declarada no legado",
    "",
    retraction.evidence && retraction.evidence !== "—" ? retraction.evidence : "*(o registro não declara evidência)*",
    "",
    "## Artefato que sustenta a classe",
    "",
    options.artefato || "*(classe pendente: não há artefato regenerável)*",
    "",
    "## Claims atingidos",
    "",
    alvos.length ? alvos.map((id) => `- ${id}`).join("\n") : "*(nenhum claim do registro aponta para esta retratação)*",
    "",
    `> Data declarada no legado: ${retraction.date || "não declarada"}.`,
    "",
  ].join("\n");
}

function prepareRetraction(options) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const retractionId = String(options.retractionId || "");
  if (!/^R-\d{2,}$/.test(retractionId)) throw migrationError("INVALID_RETRACTION", "retractionId invalido.");
  if (!RETRACTION_CLASSES.has(options.classe)) throw migrationError("INVALID_CLASSIFICATION", "classe deve ser confirmada ou pendente.");
  if (!RIGOR.has(options.rigor)) throw migrationError("INVALID_CLASSIFICATION", "rigor invalido.");
  const supportModes = Array.isArray(options.supportModes) ? options.supportModes : [];
  if (!supportModes.length || supportModes.some((mode) => !SUPPORT_MODES.has(mode))) {
    throw migrationError("INVALID_CLASSIFICATION", "modo_sustentacao deve usar valores canonicos.");
  }
  // Piso do Artigo 46.2, em codigo: confirmada exige artefato regeneravel, prova formal
  // completa ou fonte publicada. Sem isso a classe correta e pendente.
  if (options.classe === "confirmada" && !String(options.artefato || "").trim()) {
    throw migrationError("RETRACTION_FLOOR", "classe confirmada exige --artefato: script+comando+saida, prova completa ou fonte publicada.");
  }

  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md");
  const registryRel = relativoLegado(projectRoot, "brain", "REGISTRY.md");
  const registry = parseRegistryFile(registryPath);
  const retraction = (registry.retractions || []).find((item) => item.id === retractionId);
  if (!retraction) throw migrationError("RETRACTION_NOT_FOUND", `${retractionId} nao existe no REGISTRY.`);
  // A ligacao retratacao -> claim vem do proprio registro, nao do operador.
  const alvos = registry.claims.filter((c) => c.retraction === retractionId).map((c) => c.id);

  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md");
  const manifest = validateOwnership(parseOwnershipFile(ownershipPath), projectRoot);
  if (ownershipByEntity(manifest).has(retractionId)) throw migrationError("OWNERSHIP_EXISTS", `${retractionId} ja consta no manifesto.`);

  const relative = `research/evidencias/brain/${retractionId}/retratacao.md`;
  const destination = path.join(projectRoot, ...relative.split("/"));
  if (fs.existsSync(destination)) throw migrationError("DESTINATION_EXISTS", `${relative} ja existe.`);

  const registryHash = sha256File(registryPath);
  const at = options.at || dataLocal();
  const conteudo = renderRetraction(retraction, { ...options, supportModes, at }, alvos, registryHash, registryRel);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  try {
    fs.writeFileSync(destination, conteudo, { encoding: "utf8", flag: "wx", mode: 0o600 });
    createHistory(destination, {
      motivo: `retratacao ${retractionId} preparada com classe ${options.classe} declarada pelo revisor e artefato conferido`,
      papel: "revisor-integrador",
      origem: `migracao/prepare-retraction ${retractionId}`,
      data: at,
      root: projectRoot,
    });
    const row = `| ${retractionId} | obsidian | ${relative} | preparada | ${registryRel} | ${registryHash} | ${agoraLocal()} |`;
    atomicWrite(ownershipPath, insertOwnershipRecord(fs.readFileSync(ownershipPath, "utf8"), row));
  } catch (error) {
    fs.rmSync(destination, { force: true });
    try { fs.rmdirSync(path.dirname(destination)); } catch { /* diretorio nao vazio */ }
    throw error;
  }
  return { ok: true, retractionId, classe: options.classe, phase: "preparada", destination: relative, claimsAtingidos: alvos };
}

function comparePreparedClaim(options) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", "..")), claimId = String(options.claimId || "");
  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md"), registry = parseRegistryFile(registryPath), claim = registry.claims.find((item) => item.id === claimId);
  if (!claim) throw migrationError("CLAIM_NOT_FOUND", `${claimId} nao existe no REGISTRY.`);
  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md"), manifest = parseOwnershipFile(ownershipPath), record = ownershipByEntity(manifest).get(claimId);
  if (!record) throw migrationError("OWNERSHIP_MISSING", `${claimId} nao consta no manifesto.`);
  const destination = path.join(projectRoot, ...String(record.destino).split("/")), metadata = parseMarkdownFile(destination).metadata || {}, issues = [];
  if (record.fase !== "preparada" && record.fase !== "validada") issues.push(`fase ${record.fase} nao e comparavel como equivalente em shadow read`);
  if (metadata.legado_id !== claim.id) issues.push("ID legado diverge");
  if (metadata.legado_status !== claim.status) issues.push("status legado diverge");
  if (metadata.legado_claim_sha256 !== hashText(claim.claim)) issues.push("enunciado legado diverge");
  if (metadata.legado_evidencia_sha256 !== hashText(claim.evidence)) issues.push("evidencia legada diverge");
  if (metadata.legado_registry_sha256 !== sha256File(registryPath)) issues.push("arquivo REGISTRY mudou desde a preparacao");
  return { ok: issues.length === 0, claimId, phase: record.fase, destination: record.destino, issues };
}

function flags(argv) { const [command, ...rest] = argv, values = {}; for (let index = 0; index < rest.length; index += 2) { if (!rest[index]?.startsWith("--") || rest[index + 1] === undefined) throw migrationError("INVALID_ARGUMENT", "Flags invalidas."); values[rest[index].slice(2)] = rest[index + 1]; } return { command, values }; }
function main(argv = process.argv.slice(2)) { const { command, values } = flags(argv); let result; if (command === "prepare-claim") result = prepareClaim({ projectRoot: values.root, claimId: values.claim, statementType: values["tipo-enunciado"], rigor: values.rigor, originality: values.originalidade, supportModes: String(values.modos || "").split(",").filter(Boolean) }); else if (command === "prepare-retraction") result = prepareRetraction({ projectRoot: values.root, retractionId: values.retratacao, classe: values.classe, rigor: values.rigor, artefato: values.artefato, at: values.data, supportModes: String(values.modos || "").split(",").filter(Boolean) }); else if (command === "compare-claim") result = comparePreparedClaim({ projectRoot: values.root, claimId: values.claim }); else throw migrationError("INVALID_ARGUMENT", "Uso: migrar.js prepare-claim|prepare-retraction|compare-claim."); process.stdout.write(`${JSON.stringify(result, null, 2)}\n`); }

module.exports = { comparePreparedClaim, prepareClaim, prepareRetraction };
if (require.main === module) { try { main(); } catch (error) { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; } }
