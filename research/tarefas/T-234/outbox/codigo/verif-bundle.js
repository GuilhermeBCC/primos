#!/usr/bin/env node
// research-meta
// id: T-234.codigo.verif-bundle
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
// Aceite de T-234: recalcula o sha256 de cada copia em bundle/arquivos/ e compara com a coluna
// frozen_sha256 de bundle/prova-contexto.md ("Fontes incorporadas").
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

function main() {
  const bundle = path.resolve(__dirname, "..", "..", "bundle");
  const prova = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8").split(/\r?\n/);
  const ini = prova.indexOf("## Fontes incorporadas");
  const cab = prova[ini + 2].split("|").map((c) => c.trim());
  const iPath = cab.indexOf("path"), iFrozen = cab.indexOf("frozen_sha256");
  let total = 0, ok = 0;
  const saida = [];
  for (let i = ini + 4; i < prova.length && prova[i].startsWith("|"); i++) {
    const cel = prova[i].split("|").map((c) => c.trim());
    const rel = cel[iPath], esperado = cel[iFrozen];
    const arq = path.join(bundle, "arquivos", rel);
    total++;
    let obtido = "AUSENTE";
    if (fs.existsSync(arq)) obtido = crypto.createHash("sha256").update(fs.readFileSync(arq)).digest("hex");
    const igual = obtido === esperado;
    if (igual) ok++;
    saida.push(`${igual ? "OK " : "DIF"} ${rel} ${obtido}`);
  }
  saida.push(`${total} linhas; conferem ${ok}; divergem/ausentes ${total - ok}`);
  process.stdout.write(saida.join("\n") + "\n");
  return total > 0 && ok === total ? 0 : 1;
}

module.exports = { main };
if (require.main === module) process.exitCode = main();
