// hashes-repetidos.js — T-136, anomalia da secao 7.2: 547 origens distintas e 537 hash_legado
// distintos. Lista os grupos de origens DIFERENTES que declaram o MESMO digest.
// Le so o bundle congelado. Uso (de dentro de research/tarefas/T-136/bundle):
//   node ../outbox/codigo/hashes-repetidos.js
"use strict";
const path = require("node:path");
const B = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
const limpa = (s) => String(s || "").replace(/`/g, "");

// Recebe os registros de parseOwnership; devolve [[hash, [origens...]], ...] so dos grupos com
// mais de uma origem distinta.
function gruposRepetidos(records) {
  const porHash = new Map();
  for (const r of records) {
    if (!r.hash_legado) continue;
    if (!porHash.has(r.hash_legado)) porHash.set(r.hash_legado, new Set());
    porHash.get(r.hash_legado).add(limpa(r.origem_legada));
  }
  return [...porHash.entries()].filter(([, s]) => s.size > 1).map(([h, s]) => [h, [...s].sort()]);
}

module.exports = { gruposRepetidos };

if (require.main === module) {
  const { parseOwnershipFile } = require(path.join(B, "research", "ferramentas", "propriedade.js"));
  const { records } = parseOwnershipFile(path.join(B, "research", "migracao", "propriedade.md"));
  const grupos = gruposRepetidos(records);
  let excesso = 0;
  for (const [h, origens] of grupos) {
    excesso += origens.length - 1;
    console.log(`${h.slice(0, 16)}… (${origens.length} origens)`);
    for (const o of origens) console.log(`  ${o}`);
  }
  console.log(`grupos: ${grupos.length}; origens alem da primeira de cada grupo: ${excesso}`);
}
