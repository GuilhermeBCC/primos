#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-281.codigo.isolada
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
"use strict";
function main() {
// Uso: node isolada.js <dirFerramentas> <snapshotRoot> [lote]
// Sem "lote": UMA chamada pareceresEm(T-279) em processo novo (Q1). Com "lote": K=20 chamadas T-260..T-279 (Q2).
// Imprime JSON {ms, saidaSha256, n}. ms = process.hrtime ao redor das chamadas, depois do require.
const path = require("node:path");
const crypto = require("node:crypto");
const [dirFerr, snap, modo] = process.argv.slice(2);
const { pareceresEm } = require(path.resolve(dirFerr, "revisao-critica.js"));
const raiz = path.join(snap, "research");
const alvos = modo === "lote" ? Array.from({ length: 20 }, (_, i) => `T-${260 + i}`) : ["T-279"];
const saidas = [];
const t0 = process.hrtime.bigint();
for (const a of alvos) saidas.push(JSON.stringify(pareceresEm(raiz, a, snap)));
const ms = Number(process.hrtime.bigint() - t0) / 1e6;
const sha = crypto.createHash("sha256").update(saidas.join("\n")).digest("hex");
console.log(JSON.stringify({ ms, saidaSha256: sha, n: saidas.reduce((s, x) => s + JSON.parse(x).length, 0) }));
if (process.env.T281_DUMP) require("node:fs").writeFileSync(process.env.T281_DUMP, saidas.join("\n"));
}

if (require.main === module) main();
module.exports = { main };
