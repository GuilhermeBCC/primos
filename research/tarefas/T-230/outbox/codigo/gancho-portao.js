// research-meta
// id: T-230-gancho-portao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// Gancho de resolucao para testar uma versao de portao-precedencia.js SEM tocar a viva.
// Uso: node --test-reporter=tap gancho-portao.js <versao/portao-precedencia.js> <arquivo-de-teste.js>
// (instala o redirecionamento e carrega o arquivo de teste no mesmo processo; node:test o executa;
// se o arquivo exportar `registrar`, registra os testes guardados por `require.main`).
// Todo require cujo pedido termine em `ferramentas/portao-precedencia.js` (ou .js omitido)
// resolve para o alvo. Imprime em stderr o alvo e seu sha256, para o log provar qual versao rodou.
"use strict";
const Module = require("node:module");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PEDIDO = /(^|[\\/])ferramentas[\\/]portao-precedencia(\.js)?$/;

function instalar(caminho) {
  if (!caminho) throw new Error("versao alvo ausente");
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

function main(argv = process.argv.slice(2)) {
  const [versao, teste] = argv;
  if (!versao || !teste) throw new Error("uso: gancho-portao.js <versao> <arquivo-de-teste.js>");
  instalar(versao);
  const carregado = require(path.resolve(teste));
  if (carregado && typeof carregado.registrar === "function") carregado.registrar();
}

module.exports = { instalar, main, PEDIDO };

if (require.main === module) main();
