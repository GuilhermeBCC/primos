// research-meta
// id: research.ferramentas.projetar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-08-04
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseRegistryFile } = require("../../lib/registry-parser");
const { parseMarkdownFile } = require("./metadata");
const { ownershipByEntity, parseOwnershipFile, validateOwnership } = require("./propriedade");

const STATUS_MAP = {
  CONFIRMED: "confirmed",
  PARTIAL: "partial",
  RETRACTED: "retracted",
};

const EPISTEMIC_STATUS_MAP = {
  confirmado_no_escopo: "confirmed",
  apoiado: "partial",
  apoiado_parcialmente: "partial",
  em_teste: "partial",
  nao_testado: "partial",
  inconclusivo: "partial",
  contestado: "partial",
  refutado: "retracted",
  retratado: "retracted",
  superado: "partial",
};

function humanize(value) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function parseFrontiers(registryContent, claims) {
  const definitions = new Map();
  for (const line of registryContent.split(/\r?\n/)) {
    const match = line.match(/^###\s+(?:Fronteira\s+)?(F-\d+):\s*(.+)$/);
    if (match && !definitions.has(match[1])) definitions.set(match[1], match[2].trim());
  }
  const scopeIds = [...new Set(claims.map((claim) => claim.frontier || claim.scope).filter((scope) => /^F-/.test(scope)))];
  return scopeIds.map((id, index) => ({
    id,
    title: definitions.get(id) || id,
    status: "ativa",
    color: ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"][index % 6],
    icon: "F",
    claims: claims.filter((claim) => (claim.frontier || claim.scope) === id && claim.status !== "retracted").map((claim) => claim.id),
    retracted: claims.filter((claim) => (claim.frontier || claim.scope) === id && claim.status === "retracted").map((claim) => claim.id),
  }));
}

function parseObjectives(stateContent, claims) {
  const objectives = new Map();
  for (const line of stateContent.split(/\r?\n/)) {
    const match = line.match(/^(O-\d+)\s+(.+?)(?:\s{2,}|\s+[✅🔍🟢])/u);
    if (match) objectives.set(match[1], humanize(match[2].trim()));
  }
  for (const claim of claims) {
    const scope = claim.frontier || claim.scope;
    if (/^O-/.test(scope) && !objectives.has(scope)) objectives.set(scope, scope);
  }
  return [...objectives].map(([id, title]) => ({ id, title, status: "ativa", icon: "O", color: "#10b981", frontiers: [] }));
}

function applyResearchOwnership(claims, manifest, projectRoot) {
  const byEntity = ownershipByEntity(manifest);
  return claims.map((claim) => {
    const ownership = byEntity.get(claim.id);
    if (!ownership || !new Set(["migrada", "legado_projetado", "encerrada"]).has(ownership.fase)) return claim;
    const destination = path.resolve(projectRoot, ownership.destino.replace(/`/g, ""));
    const metadata = parseMarkdownFile(destination).metadata || {};
    return {
      ...claim,
      status: EPISTEMIC_STATUS_MAP[metadata.estado_epistemico] || claim.status,
      detail: metadata.resumo || claim.detail,
      evidence_dossier: ownership.destino.replace(/`/g, ""),
      source: "research",
      rigor: metadata.rigor || null,
      statement_type: metadata.tipo_enunciado || null,
    };
  });
}

function projectionSourceDigest(projectRoot, manifest, fixedPaths) {
  const migrated = manifest.records
    .filter((record) => new Set(["migrada", "legado_projetado", "encerrada"]).has(record.fase))
    .map((record) => record.destino.replace(/`/g, ""));
  const files = [...new Set([...fixedPaths, ...migrated])].sort();
  const hash = crypto.createHash("sha256");
  for (const relative of files) {
    const absolute = path.resolve(projectRoot, relative);
    hash.update(relative).update("\0").update(fs.readFileSync(absolute)).update("\0");
  }
  return hash.digest("hex");
}

function validateRetractionLedger(registryRetractions, content, source = "RETRACTIONS.md") {
  const ids = [];
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^(R-\d+)\s*\|/);
    if (match) ids.push(match[1]);
  }
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  const registryIds = registryRetractions.map((item) => item.id);
  const missing = registryIds.filter((id) => !ids.includes(id)), extra = ids.filter((id) => !registryIds.includes(id));
  if (duplicates.length || missing.length || extra.length) {
    const error = new Error(`${source} diverge do REGISTRY (duplicadas: ${[...new Set(duplicates)].join(", ") || "nenhuma"}; ausentes: ${missing.join(", ") || "nenhuma"}; extras: ${extra.join(", ") || "nenhuma"})`);
    error.code = "RETRACTION_LEDGER_DIVERGED";
    throw error;
  }
  return ids;
}

function buildGraph(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const registryPath = path.join(projectRoot, "obsidian", "brain", "REGISTRY.md");
  const statePath = path.join(projectRoot, "obsidian", "brain", ".research", "STATE.md");
  const retractionsPath = path.join(projectRoot, "obsidian", "brain", ".research", "RETRACTIONS.md");
  const ownershipPath = path.join(projectRoot, "research", "migracao", "propriedade.md");
  const registry = parseRegistryFile(registryPath);
  if (fs.existsSync(retractionsPath)) validateRetractionLedger(registry.retractions, fs.readFileSync(retractionsPath, "utf8"), retractionsPath);
  const manifest = fs.existsSync(ownershipPath)
    ? validateOwnership(parseOwnershipFile(ownershipPath), projectRoot)
    : { records: [] };
  const fixedSources = [
    "obsidian/brain/REGISTRY.md",
    "obsidian/brain/.research/STATE.md",
    "obsidian/brain/.research/RETRACTIONS.md",
    "research/migracao/propriedade.md",
  ].filter((relative) => fs.existsSync(path.resolve(projectRoot, relative)));

  let claims = registry.claims.map((claim) => ({
    id: claim.id,
    text: claim.claim,
    status: STATUS_MAP[claim.status],
    frontier: claim.scope,
    date: claim.date,
    detail: claim.evidence,
    evidence: claim.evidence,
    retraction: claim.retraction,
    source: "obsidian",
  }));
  claims = applyResearchOwnership(claims, manifest, projectRoot);
  const frontiers = parseFrontiers(registry.content, claims);
  const stateContent = fs.existsSync(statePath) ? fs.readFileSync(statePath, "utf8") : "";
  const retractions = registry.retractions.map((item) => {
    const linkedClaim = registry.claims.find((claim) => claim.retraction === item.id);
    return {
      id: item.id,
      claim: item.claim,
      reason: item.reason,
      date: item.date,
      evidence: item.evidence,
      claimId: linkedClaim?.id || null,
    };
  });
  return {
    meta: {
      title: "Segundo Cerebro — projecao dos arquivos do projeto",
      author: "Guilherme Farias Lima",
      source_digest: projectionSourceDigest(projectRoot, manifest, fixedSources),
      stats: {
        objectives: parseObjectives(stateContent, claims).length,
        frontiers: frontiers.length,
        claims_confirmed: claims.filter((claim) => claim.status === "confirmed").length,
        claims_partial: claims.filter((claim) => claim.status === "partial").length,
        claims_retracted: claims.filter((claim) => claim.status === "retracted").length,
        retractions_total: retractions.length,
      },
      projection: true,
      canonical_sources: [
        "obsidian/brain/REGISTRY.md",
        "obsidian/brain/.research/STATE.md",
        "research/migracao/propriedade.md",
        "research/evidencias/**",
      ],
    },
    objectives: parseObjectives(stateContent, claims),
    frontiers,
    claims,
    retractions,
    connections: [],
    next_steps: [],
    completed: [],
    articles: [],
  };
}

function renderIndex(graph) {
  return [
    "---",
    "id: PROJ-INDEX-PESQUISA",
    "tipo_documento: operacao.estado",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "---",
    "",
    "# Projecao do estado de pesquisa",
    "",
    "> GERADO AUTOMATICAMENTE. Nao editar; nao e fonte cientifica.",
    "",
    `- Claims: ${graph.claims.length}`,
    `- Confirmados: ${graph.meta.stats.claims_confirmed}`,
    `- Parciais: ${graph.meta.stats.claims_partial}`,
    `- Retratados: ${graph.meta.stats.claims_retracted}`,
    `- Retratacoes registradas: ${graph.retractions.length}`,
    "",
    ...graph.frontiers.flatMap((frontier) => [
      `## ${frontier.id} — ${frontier.title}`,
      "",
      ...graph.claims.filter((claim) => claim.frontier === frontier.id).map((claim) => `- ${claim.id}: ${claim.text} (${claim.status})`),
      "",
    ]),
  ].join("\n");
}

function renderHtml(graph) {
  const rows = graph.claims.map((claim) => `<tr><td>${claim.id}</td><td>${claim.status}</td><td>${claim.text.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c])}</td><td>${claim.source}</td></tr>`).join("\n");
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Projecao da pesquisa</title><body><h1>Projecao da pesquisa</h1><p><strong>Gerado automaticamente; nao e fonte cientifica.</strong></p><table border="1"><thead><tr><th>ID</th><th>Estado</th><th>Enunciado</th><th>Fonte</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}

function writeProjections(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || path.join(__dirname, "..", ".."));
  const output = path.join(projectRoot, "research", "projecoes");
  const graph = buildGraph({ projectRoot });
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, "graph.json"), `${JSON.stringify(graph, null, 2)}\n`, "utf8");
  fs.writeFileSync(path.join(output, "index.md"), `${renderIndex(graph)}\n`, "utf8");
  fs.writeFileSync(path.join(output, "index.html"), renderHtml(graph), "utf8");
  return graph;
}

if (require.main === module) {
  const graph = writeProjections();
  console.log(`[PROJECAO] PASSOU: ${graph.claims.length} claims, ${graph.retractions.length} retratacoes`);
}

module.exports = { buildGraph, renderHtml, renderIndex, validateRetractionLedger, writeProjections };
