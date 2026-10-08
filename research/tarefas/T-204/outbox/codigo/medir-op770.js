#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-204.medir-op770
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-08
// atualizado_em: 2026-10-08
"use strict";

// Medicao antes/depois de OP-770 (T-204). Uso, da raiz do repositorio:
//   node research/tarefas/T-204/outbox/codigo/medir-op770.js
//
// Casos:
//   A. comando LITERAL de OP-770, da raiz do repositorio, contra a copia congelada em T-188
//      (nao muda: bundle de tarefa concluida e imutavel) — o "antes" no caso real;
//   B. a mesma forma de comando numa posicao de bundle SIMULADA num diretorio temporario
//      (`<tmp>/bundle/arquivos/research/ferramentas/busca-literal.js`), rodada de `<tmp>`,
//      com a copia ORIGINAL (bytes do bundle de T-204) e com a CORRIGIDA (outbox);
//   C. a mesma copia, rodada da raiz dela (`<tmp>/bundle/arquivos`), com o caminho relativo
//      a ela: tem de continuar achando (exit 0);
//   D. corpus REALMENTE vazio (arquivo inexistente em qualquer raiz): tem de continuar
//      saindo com CORPUS_VAZIO e exit diferente de zero, nas duas versoes.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = process.cwd();
const T204 = path.resolve(__dirname, "..", "..");
const ORIGINAL = path.join(T204, "bundle", "arquivos", "research", "ferramentas", "busca-literal.js");
const CORRIGIDA = path.join(__dirname, "busca-literal.js");
const EVIDENCIA = path.join(T204, "bundle", "arquivos", "research", "tarefas", "T-188", "bundle", "arquivos", "research", "evidencias", "brain", "C-074", "evidencia.md");
const TERMO = "v001-9d1da09bef44";
const REL_EVID = "research/evidencias/brain/C-074/evidencia.md";

function rodar(rotulo, cwd, script, args) {
  const r = spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8" });
  const linhaErro = (r.stderr || "").trim().split(/\r?\n/)[0] || "";
  let hits = null;
  if (r.status === 0) { try { hits = JSON.parse(r.stdout).total_hits ?? JSON.parse(r.stdout).hits?.length ?? null; } catch { hits = "stdout nao-JSON"; } }
  const linha = { caso: rotulo, cwd: path.relative(RAIZ, cwd).split(path.sep).join("/") || ".", status: r.status, total_hits: hits, stderr: linhaErro };
  console.log(JSON.stringify(linha));
  return linha;
}

function simular(origem) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "t204-"));
  const ferr = path.join(tmp, "bundle", "arquivos", "research", "ferramentas");
  const evid = path.join(tmp, "bundle", "arquivos", ...REL_EVID.split("/"));
  fs.mkdirSync(ferr, { recursive: true }); fs.mkdirSync(path.dirname(evid), { recursive: true });
  fs.copyFileSync(origem, path.join(ferr, "busca-literal.js"));
  fs.copyFileSync(EVIDENCIA, evid);
  return { tmp, script: path.join(ferr, "busca-literal.js") };
}

function medir() {
  const saida = [];
  const t188 = "research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js";
  const evid188 = "research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md";
  if (fs.existsSync(path.join(RAIZ, t188))) saida.push(rodar("A-literal-OP770-copia-T188", RAIZ, t188, ["buscar", "--termo", TERMO, "--arquivo", evid188]));
  else console.log(JSON.stringify({ caso: "A-literal-OP770-copia-T188", pulado: "rode da raiz do repositorio" }));

  for (const [nome, origem] of [["original", ORIGINAL], ["corrigida", CORRIGIDA]]) {
    const { tmp, script } = simular(origem);
    try {
      saida.push(rodar(`B-${nome}-de-fora-da-raiz-da-copia`, tmp, script, ["buscar", "--termo", TERMO, "--arquivo", `bundle/arquivos/${REL_EVID}`]));
      saida.push(rodar(`C-${nome}-da-raiz-da-copia`, path.join(tmp, "bundle", "arquivos"), script, ["buscar", "--termo", TERMO, "--arquivo", REL_EVID]));
      saida.push(rodar(`D-${nome}-corpus-realmente-vazio`, path.join(tmp, "bundle", "arquivos"), script, ["buscar", "--termo", TERMO, "--arquivo", "nao/existe/em/lugar/nenhum.md"]));
      saida.push(rodar(`D2-${nome}-em-raiz-inexistente`, tmp, script, ["buscar", "--termo", TERMO, "--em", "nao-existe"]));
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  }
  const falhas = [];
  const por = Object.fromEntries(saida.map((l) => [l.caso, l]));
  const b = por["B-corrigida-de-fora-da-raiz-da-copia"];
  if (!(b && b.status !== 0 && /CORPUS_VAZIO/.test(b.stderr) && /resolvidos contra a raiz/.test(b.stderr))) falhas.push("B corrigida nao nomeia a raiz");
  for (const v of ["original", "corrigida"]) {
    if (por[`C-${v}-da-raiz-da-copia`]?.status !== 0) falhas.push(`C ${v} regrediu`);
    for (const d of ["D", "D2"]) { const l = por[`${d}-${v}-${d === "D" ? "corpus-realmente-vazio" : "em-raiz-inexistente"}`]; if (!(l && l.status !== 0 && /CORPUS_VAZIO/.test(l.stderr))) falhas.push(`${d} ${v} deixou de recusar`); }
  }
  console.log(JSON.stringify({ criterio_de_morte_disparou: falhas.length > 0, falhas }));
  return { saida, falhas };
}

module.exports = { medir, rodar, simular };

if (require.main === module) {
  const { falhas } = medir();
  process.exitCode = falhas.length ? 1 : 0;
}
