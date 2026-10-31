#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-281.codigo.intercalar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
"use strict";
function main() {
// Uso: node intercalar.js <dirAntiga> <dirNova|-> <snapshotRoot> <reps> <saida.json>
// Para cada modo (isolada, lote) e cada repeticao, roda antiga e nova intercaladas, em processo novo.
// Dir "-" = so antiga (medida do braco 1).
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const [antiga, nova, snap, reps, saida] = process.argv.slice(2);
const script = path.join(__dirname, "isolada.js");
const mediana = (v) => { const s = [...v].sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
const run = (dir, modo) => {
  const r = spawnSync(process.execPath, [script, dir, snap, ...(modo === "lote" ? ["lote"] : [])], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`falhou ${dir} ${modo}: ${r.stderr}`);
  return JSON.parse(r.stdout);
};
const res = { versoes: {}, node: process.version, snapshot: snap, reps: Number(reps), inicio: new Date().toISOString() };
const lados = nova === "-" ? [["antiga", antiga]] : [["antiga", antiga], ["nova", nova]];
for (const modo of ["isolada", "lote"]) {
  for (const [nome] of lados) (res.versoes[nome] ||= {})[modo] = { ms: [], sha: new Set() };
  for (let i = 0; i < Number(reps); i++) for (const [nome, dir] of lados) {
    const o = run(dir, modo);
    res.versoes[nome][modo].ms.push(o.ms); res.versoes[nome][modo].sha.add(o.saidaSha256); res.versoes[nome][modo].n = o.n;
  }
}
for (const v of Object.values(res.versoes)) for (const m of Object.values(v)) { m.mediana = mediana(m.ms); m.sha = [...m.sha]; }
if (nova !== "-") {
  res.razao_lote = res.versoes.nova.lote.mediana / res.versoes.antiga.lote.mediana;
  res.razao_isolada = res.versoes.nova.isolada.mediana / res.versoes.antiga.isolada.mediana;
  res.saida_identica = res.versoes.nova.lote.sha[0] === res.versoes.antiga.lote.sha[0] && res.versoes.nova.isolada.sha[0] === res.versoes.antiga.isolada.sha[0];
}
res.fim = new Date().toISOString();
const dest = path.resolve(saida);
if (!dest.includes(`${path.sep}T-281${path.sep}outbox${path.sep}`)) throw new Error("grava so na outbox de T-281");
fs.writeFileSync(dest, JSON.stringify(res, null, 2) + "\n");
console.log(JSON.stringify(res, null, 1));
}

if (require.main === module) main();
module.exports = { main };
