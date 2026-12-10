// T-327: o guarda de `recusada` em validar.js passa com a secao ## Decisao intocada (so o comentario do template)?
// Uso (de dentro da arvore enxuta): node medir-recusada-placeholder.js
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { validateResearch } = require(path.resolve("research/ferramentas/validar.js"));
const { createHistory } = require(path.resolve("research/ferramentas/historico.js"));

const PLACEHOLDER = "<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->";
function main() {
for (const estado of ["recusada", "arquivada"]) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t327-medir-"));
  try {
    const ops = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-960-fixture.md");
    fs.writeFileSync(arquivo, ["---", "id: OP-960", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo", "autoria: Guilherme Farias Lima", "tipo: registro", `estado: ${estado}`, "origem: fixture", "criado_em: 2026-12-09", "atualizado_em: 2026-12-09", "---", "", "# OP-960 fixture", "", "## Decisão", "", PLACEHOLDER, ""].join("\n"));
    createHistory(arquivo, { motivo: "fixture de medicao", papel: "arquiteto", origem: "medir-recusada-placeholder.js", data: "2026-12-09", root: raiz });
    const queixas = validateResearch(raiz).issues.filter((i) => /OP-960/.test(i) && /exige motivo escrito|estado de oportunidade invalido/.test(i));
    console.log(`${estado} com a secao ## Decisao so com o comentario do template: ${queixas.length ? "REPROVA -> " + queixas[0].replace(raiz, "<raiz>") : "PASSA (nenhuma queixa de motivo)"}`);
  } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
}
}

if (require.main === module) main();

module.exports = { main };
