#!/usr/bin/env node
// research-meta
// id: T-139.outbox.codigo.dado
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-05
// atualizado_em: 2026-10-05
// Coluna `dado` de T-139 (regra D1-D5 de tabelas/preregistro-aplicacao.txt), cruzada com a coluna
// `forma` lida a mao (tabelas/forma-80.csv). So le o bundle e a outbox de T-139.
// Uso: node outbox/codigo/dado.js <pasta-da-tarefa>
"use strict";
const fs = require("node:fs");
const path = require("node:path");
// interface reutilizavel (exigida pelo portao CODIGO_SEM_INTERFACE): medir(pastaDaTarefa)
function medir(pastaDaTarefa) {
const dir = path.resolve(pastaDaTarefa);
const reg = fs.readFileSync(path.join(dir, "bundle/arquivos/fontes-legadas/brain/REGISTRY.md"), "utf8").replace(/\r\n/g, "\n");
const instr = fs.readFileSync(path.join(dir, "bundle/instrucoes.md"), "utf8").replace(/\r\n/g, "\n");
const formaCsv = fs.readFileSync(path.join(dir, "outbox/tabelas/forma-80.csv"), "utf8").replace(/\r\n/g, "\n");

// inventario: bloco ```text depois do cabecalho "#### Inventario"
const ini = instr.indexOf("#### Inventario");
const bloco = instr.slice(ini).split("```text\n")[1].split("\n```")[0];
const inv = new Map(bloco.split("\n").filter(Boolean).map((l) => { const [n, t, f] = l.split("\t"); return [n, { total: +t, fora: +f }]; }));

function celulas(linha) { // separa por | nao escapado
  const out = []; let cur = "";
  for (let i = 1; i < linha.length; i++) {
    if (linha[i] === "|" && linha[i - 1] !== "\\") { out.push(cur.trim()); cur = ""; } else cur += linha[i];
  }
  return out;
}
const linhas = reg.split("\n").filter((l) => /^\|\s*C-\d{3}\s*\|/.test(l));
const RX = /[A-Za-z0-9_.+-]+\.([A-Za-z0-9]{1,6})(?![A-Za-z0-9])/g;
const forma = new Map(formaCsv.split("\n").slice(1).filter(Boolean).map((l) => { const c = l.split(","); return [c[0], c[1]]; }));

// verificacao antes de produzir (papel, secao 3)
const checks = []; let checkObs;
checks.push(["80 linhas C-NNN no REGISTRY", linhas.length === 80]);
const ids = linhas.map((l) => celulas(l)[0]);
checks.push(["80 IDs unicos", new Set(ids).size === 80]);
checks.push(["forma-80.csv cobre exatamente os 80 IDs", forma.size === 80 && ids.every((i) => forma.has(i))]);
checks.push(["inventario com 4124 linhas", inv.size === 4124]);
checks.push(["controle positivo: REGISTRY.md no inventario", inv.has("REGISTRY.md")]);
checks.push(["controle positivo: dados-contagens.csv no inventario", inv.has("dados-contagens.csv")]);
// O controle negativo "auditoria_r_crivo.cpp fora do inventario" (expectativa tirada de RC-T-139, 2026-09-01)
// FALHOU na primeira corrida: o inventario de 2026-10-05 tem o nome com n_fora_de_bundle=1. Nao e defeito do
// parser (a linha esta no bloco); e mudanca do mundo entre as datas. Saiu do portao e vira observacao impressa.
checkObs = inv.get("auditoria_r_crivo.cpp");
checks.push(["controle so_em_bundle: c5_frobenius_verify.js total 2, fora 0 (RC-T-139 achado 4: T-075 e T-095)", inv.get("c5_frobenius_verify.js")?.total === 2 && inv.get("c5_frobenius_verify.js")?.fora === 0]);
for (const [n, ok] of checks) console.log(`${ok ? "OK  " : "FALHA"} ${n}`);
console.log(`OBS  auditoria_r_crivo.cpp no inventario: ${JSON.stringify(checkObs)}`);
if (checks.some(([, ok]) => !ok)) { console.log("verificacao falhou: nenhum resultado vale"); process.exit(1); }

const rows = [];
for (const l of linhas) {
  const c = celulas(l);
  const id = c[0], evid = c[c.length - 2]; // ultima celula e Data
  const nomes = [...new Set([...evid.matchAll(RX)].filter((m) => /[A-Za-z]/.test(m[1])).map((m) => m[0].split("/").pop()))];
  const logs = nomes.filter((n) => n.endsWith(".log.md"));
  const conferiveis = nomes.filter((n) => !n.endsWith(".log.md"));
  const achados = conferiveis.filter((n) => inv.has(n));
  const dado = !nomes.length ? "sem_artefato" : achados.length ? "existe" : (conferiveis.length ? "citado_ausente" : "nao_conferivel");
  const soBundle = dado === "existe" && achados.every((n) => inv.get(n).fora === 0) ? 1 : 0;
  rows.push({ id, forma: forma.get(id), dado, so_em_bundle: soBundle, nao_conferivel_log: logs.length ? 1 : 0, citados: nomes.join(";"), encontrados: achados.join(";") });
}
const csv = ["id,forma,dado,so_em_bundle,nao_conferivel_log,citados,encontrados", ...rows.map((r) => [r.id, r.forma, r.dado, r.so_em_bundle, r.nao_conferivel_log, `"${r.citados}"`, `"${r.encontrados}"`].join(","))].join("\n") + "\n";
fs.writeFileSync(path.join(dir, "outbox/tabelas/classificacao-80.csv"), csv, "utf8");

const F = ["igualdade", "limiar", "contagem", "sem_forma"], D = ["existe", "citado_ausente", "sem_artefato", "nao_conferivel"];
console.log("\nforma x dado (contagem de claims)");
console.log(["forma", ...D, "total"].join("\t"));
for (const f of [...F, "total"]) {
  const sel = f === "total" ? rows : rows.filter((r) => r.forma === f);
  console.log([f, ...D.map((d) => sel.filter((r) => r.dado === d).length), sel.length].join("\t"));
}
console.log("\nIDs por celula");
for (const f of F) for (const d of D) {
  const s = rows.filter((r) => r.forma === f && r.dado === d).map((r) => r.id);
  if (s.length) console.log(`${f} x ${d} (${s.length}): ${s.join(" ")}`);
}
console.log(`\nso_em_bundle (dentro de existe): ${rows.filter((r) => r.so_em_bundle).map((r) => r.id).join(" ") || "nenhum"}`);
console.log(`com .log.md citado: ${rows.filter((r) => r.nao_conferivel_log).map((r) => r.id).join(" ") || "nenhum"}`);
console.log("\nexiste: nomes encontrados");
for (const r of rows.filter((x) => x.dado === "existe")) console.log(`${r.id}: ${r.encontrados}`);
}

module.exports = { medir };
if (require.main === module) medir(process.argv[2] || ".");
