// research-meta
// id: research.tarefas.t-206.precarga
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
//
// Pre-carga para rodar a suite inteira com a copia corrigida de planejar.js SEM instala-la:
//   NODE_OPTIONS="--require <abs>/research/tarefas/T-206/outbox/codigo/precarga-t206.js" npm test
// Quando qualquer processo compila research/ferramentas/planejar.js, o conteudo e trocado pelo
// da outbox. Imprime uma linha em stderr na primeira troca por processo, para que o log mostre
// que a copia corrigida foi de fato a exercitada.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");

const TAREFA = path.resolve(__dirname, "..", "..");
const DESTINO = path.resolve(TAREFA, "..", "..", "ferramentas", "planejar.js");
const COPIA = path.join(TAREFA, "outbox", "codigo", "planejar.js");
const original = Module.prototype._compile;
let avisado = false;
Module.prototype._compile = function (content, filename) {
  if (path.resolve(filename).toLowerCase() === DESTINO.toLowerCase()) {
    content = fs.readFileSync(COPIA, "utf8").replace(/^#!.*\n/, "");
    if (!avisado) { avisado = true; process.stderr.write(`[precarga-t206] planejar.js <- ${COPIA}\n`); }
  }
  return original.call(this, content, filename);
};

module.exports = { COPIA, DESTINO };

if (require.main === module) {
  process.stdout.write(`${DESTINO} <- ${COPIA}\n`);
}
