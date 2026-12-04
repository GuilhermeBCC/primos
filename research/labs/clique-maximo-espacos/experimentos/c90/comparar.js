// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c90.comparar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// §90: lê j90.txt (de juntar.js) e conta, nos 88 grafos, quantas vezes a v2 do corte automático custa menos, igual ou
// mais que cada c fixo ("tempo" e "> 2e10" contam como infinito; dois infinitos contam como empate).
// Uso, da pasta experimentos/c90: node comparar.js
const fs = require("fs"), L = fs.readFileSync(__dirname + "/j90.txt", "utf8").split("\n").map(l => l.split(" | ")).filter(c => c.length === 14 && c[0] !== "grafo");
const val = s => /^\d+$/.test(s) ? +s : Infinity, col = { "c=0": 2, "c=1": 3, "c=2": 4, "auto v1": 5 };
console.log(`grafos ${L.length}`);
for (const [nome, i] of Object.entries(col)) { let menos = 0, igual = 0, mais = 0;
  for (const c of L) { const a = val(c[8]), b = val(c[i]); if (a < b) menos++; else if (a === b) igual++; else mais++; }
  console.log(`v2 contra ${nome}: menos ${menos}, igual ${igual}, mais ${mais}`); }
