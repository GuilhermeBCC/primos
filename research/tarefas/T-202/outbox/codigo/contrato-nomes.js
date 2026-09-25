#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-202.outbox.codigo.contrato-nomes
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const alvo = path.resolve(__dirname, "../../../../../research/ferramentas/despertar.js");
const codigo = path.join(__dirname, "despertar.js");
function carregar() {
  const m = new Module(alvo, module);
  m.filename = alvo;
  m.paths = Module._nodeModulePaths(path.dirname(alvo));
  m._compile(fs.readFileSync(codigo, "utf8"), alvo);
  return m.exports;
}
function verificar() {
  const d = carregar(), root = "research/tarefas/nao-existe";
  const pais = ["agente-1", "codex-ator-d", "PLANEJADOR-G1", "agente_1", "agente.1", "agente 1", "sub", "SUB", "Sub", "sub-agente-1-a", "SUB-agente-1-a", "1", "a-", "a/b", ""];
  const itens = pais.map(pai => { const gerado = d.nomearSubator(root, pai); return { pai, gerado, aceito: gerado ? d.ehNomeDeSubator(gerado) : null }; });
  const atorComum = ["codex-ator-d", "agente-1", "planejador-g1"].map(ator => ({ ator, aceito: d.ehNomeDeSubator(ator) }));
  const ok = itens.every(x => !x.gerado || x.aceito === true) && atorComum.every(x => !x.aceito)
    && itens.find(x => x.pai === "codex-ator-d").gerado === "sub-codex-ator-d-a"
    && itens.find(x => x.pai === "agente_1").gerado === null
    && ["sub", "SUB", "Sub"].every(pai => itens.find(x => x.pai === pai).gerado === null);
  return { itens, atorComum, passou: ok };
}
module.exports = { verificar };
if (require.main === module) { const r = verificar(); console.log(JSON.stringify(r, null, 2)); if (!r.passou) process.exitCode = 1; }
