// research-meta
// id: research.tarefas.T-202.outbox.codigo.usar-copia
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const alvo = path.resolve(__dirname, "../../../../../research/ferramentas/despertar.js");
const copia = path.join(__dirname, "despertar.js");
const original = Module._extensions[".js"];
function instalar() {
  Module._extensions[".js"] = function carregar(mod, arquivo) {
    if (path.resolve(arquivo) === alvo) mod._compile(fs.readFileSync(copia, "utf8"), arquivo);
    else original(mod, arquivo);
  };
}
module.exports = { instalar };
if (require.main === module || process.env.T202_USE_COPY === "1") instalar();
