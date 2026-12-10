#!/usr/bin/env node
// research-meta
// id: research.t328.plano-antes-depois
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
"use strict";

// T-328, criterio de morte 5 (lado "nao recusa fonte valida"): roda `planContext` (montar-contexto.js) da PROPRIA arvore sobre
// a pasta de tarefa T-328 dessa arvore, com `overwrite`, e grava a tabela `## Arquivos` (entidade, caminho, finalidade) em JSON.
// `comparar` mostra a diferenca entre as duas arvores (antes x depois do movimento e do patch): o caminho que `plan` emite para
// as entidades do ledger (nucleo SRC-BRAIN-*) tem de ser IDENTICO (OP-363: o manifesto repete a origem declarada do ledger).
//   node plano-antes-depois.js plano <raiz-da-arvore> <saida.json>
//   node plano-antes-depois.js comparar <antes.json> <depois.json>

const fs = require("node:fs");
const path = require("node:path");

function plano(raiz, saida) {
  const { planContext } = require(path.join(path.resolve(raiz), "research", "ferramentas", "montar-contexto.js"));
  const taskDir = path.join(path.resolve(raiz), "research", "tarefas", "T-328");
  const r = planContext({ taskDir, projectRoot: path.resolve(raiz), outbox: ["resultado.md"], overwrite: true, allowUnresolved: true });
  const texto = fs.readFileSync(r.output, "utf8");
  const tabela = texto.split("## Arquivos")[1].split("## Exclusoes")[0].split("\n").filter((l) => l.startsWith("|") && !/^\|\s*(entidade|---)/.test(l))
    .map((l) => l.split("|").map((c) => c.trim()).slice(1, -1)).map(([entidade, caminho, sha256, finalidade]) => ({ entidade, caminho, sha256, finalidade }));
  const exclusoes = (texto.split("## Exclusoes")[1] || "").split("## Referencias")[0].split("\n").filter((l) => l.startsWith("|") && !/^\|\s*(caminho|---)/.test(l)).length;
  fs.writeFileSync(saida, JSON.stringify({ arquivos: tabela, exclusoes }, null, 2));
  console.log(JSON.stringify({ raiz, linhas_de_arquivos: tabela.length, exclusoes, nucleo: tabela.filter((l) => /^SRC-BRAIN-/.test(l.entidade)).map((l) => [l.entidade, l.caminho]) }, null, 2));
  return 0;
}

function comparar(a, b) {
  const A = JSON.parse(fs.readFileSync(a, "utf8")), B = JSON.parse(fs.readFileSync(b, "utf8"));
  const chave = (l) => `${l.entidade}\t${l.caminho}`;
  const ka = new Set(A.arquivos.map(chave)), kb = new Set(B.arquivos.map(chave));
  const soAntes = [...ka].filter((k) => !kb.has(k)), soDepois = [...kb].filter((k) => !ka.has(k));
  const shaIguais = A.arquivos.filter((l) => kb.has(chave(l)) && B.arquivos.find((m) => chave(m) === chave(l)).sha256 === l.sha256).length;
  const r = { linhas_antes: A.arquivos.length, linhas_depois: B.arquivos.length, mesmas_entidade_e_caminho: A.arquivos.length - soAntes.length, so_antes: soAntes, so_depois: soDepois, com_mesmo_sha256: shaIguais, exclusoes_antes: A.exclusoes, exclusoes_depois: B.exclusoes };
  console.log(JSON.stringify(r, null, 2));
  return soAntes.length || soDepois.length ? 1 : 0;
}

function main(argv) {
  const [cmd, a, b] = argv;
  if (cmd === "plano" && a && b) return plano(a, b);
  if (cmd === "comparar" && a && b) return comparar(a, b);
  console.error("uso: plano-antes-depois.js plano <raiz> <saida.json> | comparar <antes.json> <depois.json>");
  return 2;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { plano, comparar, main };
