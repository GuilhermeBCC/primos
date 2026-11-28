// research-meta
// id: research.tarefas.t-309.codigo.sonda-planejar-via-create
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
//
// Sonda do item (4) da tarefa: e so "trocar a chamada" fazer planejar.criar passar por createTask
// com --oportunidade? Altera planejar.js na copia (passa `oportunidade: op.id, ator` a createTask e
// apaga a chamada de marcarEmTarefa), roda planejar.test.js e restaura. Uso: node sonda-planejar-via-create.js <copia>
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

function sondar(copiaArg) {
  const copia = path.resolve(copiaArg);
  const alvo = path.join(copia, "research", "ferramentas", "planejar.js");
  const original = fs.readFileSync(alvo, "utf8");
  const de1 = "  const r = await createTask(root, {\n    title: tituloDeTarefa(op.titulo),";
  const para1 = "  const r = await createTask(root, {\n    oportunidade: op.id, ator,\n    title: tituloDeTarefa(op.titulo),";
  const de2 = "  marcarEmTarefa(op, r.state?.id || r.id, ator);\n";
  if (!original.includes(de1) || !original.includes(de2)) throw new Error("ancoras nao achadas");
  fs.writeFileSync(alvo, original.replace(de1, () => para1).replace(de2, () => ""));
  let saida;
  try {
    const r = spawnSync("node", ["--test", "research/testes/planejar.test.js"], { cwd: copia, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    const linhas = r.stdout.split("\n");
    saida = {
      resumo: linhas.filter((l) => /^(✔|✖|ℹ (tests|pass|fail))/.test(l)),
      erros: linhas.filter((l) => /code:|Error|OPORTUNIDADE/.test(l)).slice(0, 6),
    };
  } finally {
    fs.writeFileSync(alvo, original);
  }
  return { ...saida, restaurado: fs.readFileSync(alvo, "utf8") === original };
}

if (require.main === module) {
  const r = sondar(process.argv[2]);
  console.log(r.resumo.join("\n"));
  console.log(r.erros.join("\n"));
  console.log("restaurado:", r.restaurado);
}

module.exports = { sondar };
