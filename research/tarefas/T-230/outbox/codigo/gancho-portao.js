// research-meta
// id: T-230-gancho-portao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// Gancho de resolucao para testar uma versao de portao-precedencia.js SEM tocar a viva.
// Uso: T230_PORTAO_ALVO=<caminho absoluto da versao> node --require <este arquivo> <teste.js>
// Todo require cujo pedido termine em `ferramentas/portao-precedencia.js` (ou .js omitido)
// resolve para o alvo. Imprime em stderr o alvo e seu sha256, para o log provar qual versao rodou.
"use strict";
const Module = require("node:module");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const alvo = process.env.T230_PORTAO_ALVO;
const PEDIDO = /(^|[\\/])ferramentas[\\/]portao-precedencia(\.js)?$/;

function instalar(caminho) {
  if (!caminho) throw new Error("T230_PORTAO_ALVO ausente");
  const abs = path.resolve(caminho);
  const sha = crypto.createHash("sha256").update(fs.readFileSync(abs)).digest("hex");
  process.stderr.write(`[gancho-portao] alvo=${abs} sha256=${sha}\n`);
  const original = Module._resolveFilename;
  Module._resolveFilename = function resolver(request, parent, ...resto) {
    if (PEDIDO.test(request)) return abs;
    return original.call(this, request, parent, ...resto);
  };
  return { alvo: abs, sha256: sha };
}

if (alvo) instalar(alvo);

module.exports = { instalar, PEDIDO };
