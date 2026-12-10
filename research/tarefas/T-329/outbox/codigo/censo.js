// T-329: censo de tarefas vivas e das OPs citadas em tarefa.md ou eventos/ de tarefa nao terminal.
// Uso: node censo.js <research/tarefas> <OP-1,OP-2,...> [all]
// Cada numero sai de uma contagem sobre os arquivos lidos: estado vem de `estado_operacional:` do tarefa.md,
// citacao vem da regex OP-\d+ sobre tarefa.md e todos os eventos/*.md.
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);

function censo(root, candidatas) {
  const contagem = {};
  const vivas = [];
  const citacoes = {};
  const dirs = fs.readdirSync(root).filter((d) => /^T-\d+$/.test(d));
  for (const d of dirs) {
    const tp = path.join(root, d, "tarefa.md");
    if (!fs.existsSync(tp)) { contagem["(sem tarefa.md)"] = (contagem["(sem tarefa.md)"] || 0) + 1; continue; }
    const t = fs.readFileSync(tp, "utf8");
    const m = t.match(/^estado_operacional:\s*(\S+)/m);
    const estado = m ? m[1] : "?";
    contagem[estado] = (contagem[estado] || 0) + 1;
    if (TERMINAIS.has(estado)) continue;
    vivas.push(`${d}:${estado}`);
    let texto = t;
    const ed = path.join(root, d, "eventos");
    if (fs.existsSync(ed)) for (const f of fs.readdirSync(ed)) texto += "\n" + fs.readFileSync(path.join(ed, f), "utf8");
    for (const op of new Set(texto.match(/OP-\d+/g) || [])) (citacoes[op] = citacoes[op] || []).push(`${d}:${estado}`);
  }
  return { contagem, vivas, citacoes, candidatas: candidatas.map((c) => [c, citacoes[c] || []]) };
}

module.exports = { TERMINAIS, censo };

if (require.main === module) {
  const root = process.argv[2];
  const cand = (process.argv[3] || "").split(",").filter(Boolean);
  const r = censo(root, cand);
  console.log("estados:", JSON.stringify(r.contagem));
  console.log(`vivas (${r.vivas.length}):`, r.vivas.join(" "));
  console.log("--- candidatas citadas por tarefa viva (tarefa.md ou eventos/):");
  for (const [c, v] of r.candidatas) console.log(c, v.join(" ") || "-");
  if (process.argv[4] === "all") {
    console.log("--- todas OPs citadas por viva:");
    for (const k of Object.keys(r.citacoes).sort()) console.log(k, r.citacoes[k].join(" "));
  }
}
