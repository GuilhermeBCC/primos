// research-meta
// id: research.tarefas.t238.rodar-em-copia
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";
// Monta uma arvore temporaria com o layout pos-instalacao (so o minimo que a ferramenta e o teste
// exigem), copia os documentos dos casos reais e roda `node --test`. NAO toca o repositorio vivo.
// uso: node rodar-em-copia.js [--manter]
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

function main(argv = process.argv.slice(2)) {
  const viva = path.resolve(__dirname, "..", "..", "..", "..", "..");
  const saida = path.resolve(__dirname, "..");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "t238-copia-"));
  const copiar = (de, para) => { fs.mkdirSync(path.dirname(path.join(tmp, para)), { recursive: true }); fs.copyFileSync(de, path.join(tmp, para)); };
  for (const f of ["metadata.js", "historico.js"]) copiar(path.join(viva, "research/ferramentas", f), `research/ferramentas/${f}`);
  copiar(path.join(__dirname, "sobrepor-nota.js"), "research/ferramentas/sobrepor-nota.js");
  copiar(path.join(__dirname, "sobrepor-nota.test.js"), "research/testes/sobrepor-nota.test.js");
  copiar(path.join(viva, "research/migracao/propriedade.md"), "research/migracao/propriedade.md");
  for (const rel of [
    "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md", "research/linhagens/psq/PSQ-teoria-rh-resumo.md",
    "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md", "research/evidencias/brain/C-020/evidencia.md",
  ]) copiar(path.join(viva, rel), rel);
  const r = spawnSync(process.execPath, ["--test", "research/testes/sobrepor-nota.test.js"], { cwd: tmp, encoding: "utf8" });
  process.stdout.write(r.stdout || ""); process.stderr.write(r.stderr || "");
  console.log(`# copia em ${tmp} ; exit=${r.status}`);
  if (!argv.includes("--manter")) fs.rmSync(tmp, { recursive: true, force: true });
  return r.status === 0 ? 0 : 1;
}
if (require.main === module) process.exitCode = main();
module.exports = { main };
