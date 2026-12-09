// valida a arvore real com o validar.js do patch, com PATH vazio; imprime issues e o PATH visto.
const path = require("path");

function main() {
  const raiz = path.resolve(process.argv[3]); process.chdir(raiz);
  const r = require(path.resolve(process.argv[2])).validateResearch(raiz);
  console.log(JSON.stringify({ PATH_visto: JSON.stringify(process.env.PATH || process.env.Path || ""), ok: r.ok, issues: r.issues.length, avisos: r.warnings.length, files: r.files }));
}

if (require.main === module) main();

module.exports = { main };
