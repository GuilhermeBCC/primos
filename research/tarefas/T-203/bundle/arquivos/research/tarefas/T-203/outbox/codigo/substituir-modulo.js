// research-meta
// id: research.tarefas.T-203.outbox.substituir-modulo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
//
// Pre-carga (`node --require`) que troca o FONTE de um modulo sem mover o arquivo: quando o
// carregador CommonJS for compilar `MC_ALVO`, compila o texto de `MC_SUBSTITUTO` com o mesmo
// `filename`. Assim os `require` relativos da copia corrigida resolvem como resolveriam
// instalada, e a suite viva roda contra a copia sem que nada fora da outbox seja escrito.
// Propaga para processos filhos via NODE_OPTIONS. Sem as duas variaveis, nao faz nada.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");

function instalar(alvoBruto, substitutoBruto) {
  const alvo = path.resolve(alvoBruto), substituto = path.resolve(substitutoBruto);
  const original = Module._extensions[".js"];
  const mesmo = (a, b) => (process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b);
  Module._extensions[".js"] = function carregar(module, filename) {
    if (mesmo(path.resolve(filename), alvo)) {
      module._compile(fs.readFileSync(substituto, "utf8"), filename);
      return;
    }
    return original(module, filename);
  };
}

module.exports = { instalar };

if (require.main === module) {
  process.stderr.write("uso: MC_ALVO=<fonte vivo> MC_SUBSTITUTO=<copia> node --require substituir-modulo.js <programa>\n");
  process.exitCode = 2;
} else if (process.env.MC_ALVO && process.env.MC_SUBSTITUTO) {
  // Carregado como pre-carga: instalar e o proposito do modulo.
  instalar(process.env.MC_ALVO, process.env.MC_SUBSTITUTO);
}
