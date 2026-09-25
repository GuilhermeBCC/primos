// research-meta
// id: research.tarefas.T-200.outbox.codigo.usar-copia
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-24
// atualizado_em: 2026-09-24
//
// Hook de ensaio: executa testes existentes com a copia da outbox no lugar do modulo vivo.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const alvo = path.resolve(__dirname, "../../../../../research/ferramentas/tarefas.js");
const copia = path.join(__dirname, "tarefas.js");
const teste = path.resolve(__dirname, "../../../../../research/testes/operacao.test.js");
const testeCopia = path.join(__dirname, "operacao.test.js");
const original = Module._extensions[".js"];
function instalar() {
Module._extensions[".js"] = function carregar(module, filename) {
  const resolved = path.resolve(filename);
  if (resolved === alvo || resolved === teste) {
    module._compile(fs.readFileSync(resolved === alvo ? copia : testeCopia, "utf8"), filename);
  } else {
    original(module, filename);
  }
};
}
module.exports = { instalar };
if (require.main === module || process.env.T200_USE_COPY === "1") instalar();
