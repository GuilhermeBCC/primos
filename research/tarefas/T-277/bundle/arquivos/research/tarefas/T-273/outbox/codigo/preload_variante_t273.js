// research-meta
// id: research.tarefas.t-273.preload-variante
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// Roda a suite EXISTENTE contra uma variante de tarefas.js sem tocar o disco: intercepta o
// carregamento de research/ferramentas/tarefas.js e compila o texto transformado.
// Uso: T273_FONTE=<arquivo candidato> ou T273_VARIANTE=R1b NODE_OPTIONS="--require <este arquivo>" node --test research/testes/operacao.test.js
// (NODE_OPTIONS e herdado pelos subprocessos que os testes disparam.)
const Module = require("node:module");
const fs = require("node:fs");
const path = require("node:path");
const { PATCHES } = require("./variantes_t273.js");
const nome = process.env.T273_VARIANTE;
const fonte = process.env.T273_FONTE; // arquivo candidato que substitui o TEXTO de tarefas.js, sem tocar o disco do repo
if (!fonte && !PATCHES[nome]) throw new Error(`T273_VARIANTE invalida: ${nome}`);
const alvo = path.join("research", "ferramentas", "tarefas.js");
const original = Module._extensions[".js"];
Module._extensions[".js"] = function (modulo, arquivo) {
  if (arquivo.endsWith(alvo)) return modulo._compile(fonte ? fs.readFileSync(fonte, "utf8") : PATCHES[nome](fs.readFileSync(arquivo, "utf8")), arquivo);
  return original(modulo, arquivo);
};
module.exports = { nome, fonte };
if (require.main === module) process.stderr.write("preload: use com NODE_OPTIONS=--require; ver cabecalho ");
