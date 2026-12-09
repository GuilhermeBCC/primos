"use strict";
// T-326: compara a saida de validateResearch do validar.js ORIGINAL com a do validar.js COM O PATCH, sobre a MESMA
// arvore (leitura apenas), na ordem original -> patch -> original, para que a deriva causada por outros agentes que
// escrevem na arvore apareca (original1 != original2) em vez de ser confundida com efeito do patch.
//
//   node antes-depois-validar.js <validar-original.js> <validar-com-patch.js> <raiz-da-arvore-a-ler>
//
// Cada validar.js e carregado do SEU diretorio (require("./catraca-normativa") resolve la). A raiz lida e a
// terceira; o cwd vira essa raiz porque validateMetadata rotula arquivos por path.relative(process.cwd()).
const path = require("node:path");

function main() {

  const [original, patch, raiz] = process.argv.slice(2).map((p) => path.resolve(p));
  if (!original || !patch || !raiz) { console.error("uso: antes-depois-validar.js <original> <patch> <raiz>"); process.exit(2); }
  process.chdir(raiz);

  const rodar = (arquivo) => {
    const inicio = Date.now();
    const r = require(arquivo).validateResearch(raiz);
    return { ok: r.ok, issues: r.issues, warnings: r.warnings, files: r.files, ids: r.ids, externos: r.externos, ms: Date.now() - inicio };
  };
  const a1 = rodar(original);
  const b = rodar(patch);
  const a2 = rodar(original);

  const diff = (x, y) => ({ so_em_x: x.filter((i) => !y.includes(i)), so_em_y: y.filter((i) => !x.includes(i)) });
  const resumo = (r) => ({ ok: r.ok, issues: r.issues.length, avisos: r.warnings.length, files: r.files, ids: r.ids, externos: r.externos, ms: r.ms });
  const dIssues = diff(a1.issues, b.issues);
  const dAvisos = diff(a1.warnings, b.warnings);
  const deriva = diff(a1.issues, a2.issues);
  console.log(JSON.stringify({
    raiz, original_1: resumo(a1), patch: resumo(b), original_2: resumo(a2),
    issues_so_no_original: dIssues.so_em_x, issues_so_no_patch: dIssues.so_em_y,
    avisos_so_no_original: dAvisos.so_em_x, avisos_so_no_patch: dAvisos.so_em_y,
    deriva_entre_as_duas_corridas_do_original: { issues: deriva.so_em_x.length + deriva.so_em_y.length, files: a1.files - a2.files },
    diferenca_nula: dIssues.so_em_x.length === 0 && dIssues.so_em_y.length === 0 && dAvisos.so_em_x.length === 0 && dAvisos.so_em_y.length === 0 && a1.files === b.files && a1.ids === b.ids,
  }, null, 2));
}

if (require.main === module) main();

module.exports = { main };
