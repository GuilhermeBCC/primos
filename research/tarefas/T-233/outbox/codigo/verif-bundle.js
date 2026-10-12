// research-meta
// id: T-233.verif-bundle
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T233-s1)
// criado_em: 2026-10-11
// finalidade: aceite da etapa 1 (papel §1). Para cada linha de "Fontes incorporadas" de
//   bundle/prova-contexto.md, recalcula o sha256 da copia congelada em bundle/arquivos/<path> e
//   compara com a coluna frozen_sha256. Sai com codigo 1 se alguma divergir ou faltar.
// uso: node research/tarefas/T-233/outbox/codigo/verif-bundle.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {

const B = path.join(__dirname, "..", "..", "bundle");
const prova = fs.readFileSync(path.join(B, "prova-contexto.md"), "utf8").split(/\r?\n/);
const ini = prova.findIndex((l) => l.startsWith("| entidade | path |"));
const cab = prova[ini].split("|").map((s) => s.trim());
const iPath = cab.indexOf("path"), iFrozen = cab.indexOf("frozen_sha256");
let ok = 0, ruins = [];
for (let i = ini + 2; i < prova.length && prova[i].startsWith("|"); i++) {
  const c = prova[i].split("|").map((s) => s.trim());
  const f = path.join(B, "arquivos", c[iPath]);
  if (!fs.existsSync(f)) { ruins.push(`AUSENTE ${c[iPath]}`); continue; }
  const h = crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
  if (h === c[iFrozen]) ok++; else ruins.push(`DIVERGE ${c[iPath]} ${h} != ${c[iFrozen]}`);
}
const bid = (fs.readFileSync(path.join(B, "manifesto.md"), "utf8").match(/^bundle_id: (.+)$/m) || [])[1];
console.log(`bundle ${bid}: ${ok + ruins.length} linhas; conferem ${ok}; divergem/ausentes ${ruins.length}`);
for (const r of ruins) console.log(r);
process.exit(ruins.length ? 1 : 0);
}

module.exports = { main };

if (require.main === module) main();
