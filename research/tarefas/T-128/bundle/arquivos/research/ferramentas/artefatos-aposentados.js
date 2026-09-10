// research-meta
// id: research.ferramentas.artefatos-aposentados
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-08-04
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const RETIRED_DATABASE = /^brain\.db(?:[.-].*)?$/i;
const SKIP_DIRECTORIES = new Set([".git", "node_modules"]);

function findRetiredDatabaseArtifacts(projectRoot) {
  const root = path.resolve(projectRoot);
  const found = [];
  function visit(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isSymbolicLink()) continue;
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRECTORIES.has(entry.name)) visit(absolute);
      } else if (entry.isFile() && RETIRED_DATABASE.test(entry.name)) {
        found.push(path.relative(root, absolute).replace(/\\/g, "/"));
      }
    }
  }
  visit(root);
  return found.sort();
}

function assertNoRetiredDatabaseArtifacts(projectRoot) {
  const found = findRetiredDatabaseArtifacts(projectRoot);
  if (found.length) {
    const error = new Error(`Artefatos brain.db aposentados reapareceram: ${found.join(", ")}`);
    error.code = "RETIRED_BRAIN_DATABASE_PRESENT";
    error.artifacts = found;
    throw error;
  }
  return true;
}

module.exports = { RETIRED_DATABASE, assertNoRetiredDatabaseArtifacts, findRetiredDatabaseArtifacts };
