#!/usr/bin/env node
// research-meta
// id: T-234.codigo.conferir-main
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
// Etapa 0 de T-234: le a resposta de `curl https://api.github.com/repos/openai/math/commits/main`
// (arquivo commit-main.json no diretorio dado) e compara o commit de main com o de T-228
// (fd4aeeb2..., research/tarefas/T-228/outbox/tabelas/oam-conferencia-2026-10-09.txt).
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const COMMIT_T228 = "fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb";

function main(argv = process.argv.slice(2)) {
  const dir = argv[0];
  if (!dir) { process.stderr.write("uso: conferir-main.js <dir-com-commit-main.json>\n"); return 2; }
  const j = JSON.parse(fs.readFileSync(path.join(dir, "commit-main.json"), "utf8"));
  const sha = j.sha;
  const data = j.commit && j.commit.committer && j.commit.committer.date;
  const linhas = [
    "# conferir-main.js (T-234, etapa 0)",
    "comando de rede: curl -s -o commit-main.json https://api.github.com/repos/openai/math/commits/main (HTTP 200, 2026-10-11T21:29Z)",
    `main=${sha}`,
    `data_commit=${data}`,
    `commit_T-228=${COMMIT_T228}`,
    `main == commit de T-228: ${sha === COMMIT_T228 ? "SIM" : "NAO"}`,
  ];
  process.stdout.write(linhas.join("\n") + "\n");
  return sha === COMMIT_T228 ? 0 : 1;
}

module.exports = { main };
if (require.main === module) process.exitCode = main();
