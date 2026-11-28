"use strict";
// Sonda do item (4) da tarefa: e so "trocar a chamada" fazer planejar.criar passar por createTask
// com --oportunidade? Altera planejar.js na copia, roda planejar.test.js e restaura.
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const copia = process.argv[2];
const alvo = path.join(copia, "research", "ferramentas", "planejar.js");
const original = fs.readFileSync(alvo, "utf8");
const de1 = "  const r = await createTask(root, {\n    title: tituloDeTarefa(op.titulo),";
const para1 = "  const r = await createTask(root, {\n    oportunidade: op.id, ator,\n    title: tituloDeTarefa(op.titulo),";
const de2 = "  marcarEmTarefa(op, r.state?.id || r.id, ator);\n";
if (!original.includes(de1) || !original.includes(de2)) throw new Error("ancoras nao achadas");
fs.writeFileSync(alvo, original.replace(de1, () => para1).replace(de2, () => ""));
try {
  const r = spawnSync("node", ["--test", "research/testes/planejar.test.js"], { cwd: copia, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const linhas = r.stdout.split("\n").filter((l) => /^(✔|✖|ℹ (tests|pass|fail))/.test(l));
  console.log(linhas.join("\n"));
  const erro = r.stdout.split("\n").filter((l) => /code:|Error|OPORTUNIDADE/.test(l)).slice(0, 6);
  console.log(erro.join("\n"));
} finally {
  fs.writeFileSync(alvo, original);
}
console.log("restaurado:", fs.readFileSync(alvo, "utf8") === original);
