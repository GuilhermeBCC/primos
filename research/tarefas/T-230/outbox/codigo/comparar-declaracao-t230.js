#!/usr/bin/env node
// research-meta
// id: T-230-comparar-declaracao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-10
// atualizado_em: 2026-10-10
//
// Prova, com o extrator canonico (research/ferramentas/extrair-declaracao-js.js, copia do bundle),
// que o corpo de `normalizarSemComparador` do candidato e byte a byte o corpo de `normalizar`
// da versao congelada (so o nome difere).
//   node comparar-declaracao-t230.js <extrator.js> <congelado.js> <candidato.js>
"use strict";
const fs = require("node:fs");
const path = require("node:path");

function corpo(extrator, arquivo, nome) {
  const { extrairDeclaracaoJs } = require(path.resolve(extrator));
  const r = extrairDeclaracaoJs(fs.readFileSync(arquivo, "utf8"), nome);
  const texto = typeof r === "string" ? r : (r && (r.texto || r.codigo || r.trecho || r.source));
  if (!texto) throw new Error(`declaracao ${nome} nao extraida de ${arquivo}: ${JSON.stringify(r)}`);
  return texto.slice(texto.indexOf("("));
}

function comparar(extrator, congelado, candidato) {
  const a = corpo(extrator, congelado, "normalizar"), b = corpo(extrator, candidato, "normalizarSemComparador");
  return { identico: a === b, bytes_congelado: Buffer.byteLength(a), bytes_candidato: Buffer.byteLength(b) };
}

if (require.main === module) {
  const [extrator, congelado, candidato] = process.argv.slice(2);
  process.stdout.write(`${JSON.stringify(comparar(extrator, congelado, candidato))}\n`);
}

module.exports = { comparar, corpo };
