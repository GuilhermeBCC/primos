#!/usr/bin/env node
// research-meta
// id: research.testes.retrospectiva-vinculo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// CANDIDATO (T-221, agente-1). Testa o sentido OP -> tarefa em `medirNaoAplicado`: o carimbo na
// `## Decisão` da oportunidade vence a citacao em `tarefa.md`; o `.log.md` e a prosa fora da
// secao nao contam; sem carimbo, a citacao continua valendo. Instalado em research/testes/ com
// `retrospectiva.js` candidato e `vinculo-oportunidade-tarefa.js` em research/ferramentas/.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function carregar() { return require(path.join(__dirname, "..", "ferramentas", "retrospectiva.js")); }

function raiz(t) {
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "t221-"));
  t.after(() => fs.rmSync(r, { recursive: true, force: true }));
  return r;
}

function registrar() {
test("retrospectiva: 'nao aplicado' le o carimbo da ## Decisão antes da citacao em tarefa.md", (t) => {
  const { medirNaoAplicado } = carregar();
  const r = raiz(t);
  const tarefas = path.join(r, "tarefas");
  const ops = path.join(r, "ops");
  fs.mkdirSync(ops, { recursive: true });
  const criarTarefa = (id, corpo) => {
    fs.mkdirSync(path.join(tarefas, id), { recursive: true });
    fs.writeFileSync(path.join(tarefas, id, "tarefa.md"), corpo, "utf8");
  };
  const criarOP = (id, corpo, log) => {
    const f = path.join(ops, `${id}-x.md`);
    fs.writeFileSync(f, corpo, "utf8");
    if (log) fs.writeFileSync(f.replace(/\.md$/, ".log.md"), log, "utf8");
    return f;
  };
  // T-100 cita OP-001 por acaso (terminal); o carimbo da OP-001 nomeia T-200 (viva).
  criarTarefa("T-100", "# T-100\n\nVer tambem OP-001.\n");
  criarTarefa("T-200", "# T-200\n\nsem citacao\n");
  criarTarefa("T-300", "# T-300\n\nOportunidade de origem: OP-003.\n");
  const lista = [{ id: "T-100", status: "falhou" }, { id: "T-200", status: "executando" }, { id: "T-300", status: "concluida" }];
  const f1 = criarOP("OP-001", "# OP-001\n\n## Oportunidade\n\nTarefa derivada: `T-100` (exemplo)\n\n## Decisão\n\nEncaminhada para `T-050`; depois **Encaminhada para `T-200`**.\n");
  // OP-002: carimbo so no log e na prosa — nao conta; nenhuma tarefa cita: "nenhuma tarefa a cita".
  const f2 = criarOP("OP-002", "# OP-002\n\n## Oportunidade\n\nEncaminhada para T-100\n\n## Decisão\n\n<!-- vazio -->\n", "| 1 | Encaminhada para `T-100` |\n");
  // OP-003: sem carimbo, a citacao de T-300 continua valendo.
  const f3 = criarOP("OP-003", "# OP-003\n\n## Decisão\n\naceita\n");
  // OP-004: carimbo para tarefa sem pasta.
  const f4 = criarOP("OP-004", "# OP-004\n\n## Decisao\n\nEncaminhada para `T-999`\n");
  const agora = Date.parse("2026-08-25T00:00:00Z");
  const marcadas = [
    { id: "OP-001", estado: "em_tarefa", origem: "retrospectiva:a (2026-08-12)", arquivo: f1 },
    { id: "OP-002", estado: "em_tarefa", origem: "retrospectiva:b (2026-08-13)", arquivo: f2 },
    { id: "OP-003", estado: "em_tarefa", origem: "retrospectiva:c (2026-08-14)", arquivo: f3 },
    { id: "OP-004", estado: "em_tarefa", origem: "retrospectiva:d (2026-08-15)", arquivo: f4 },
  ];

  const res = medirNaoAplicado(marcadas, tarefas, lista, agora);
  const por = Object.fromEntries(res.itens.map((i) => [i.id, i]));

  assert.match(por["OP-001"].situacao, /T-200 viva/, "o ultimo carimbo da ## Decisão vence a citacao de T-100 e o carimbo anterior");
  assert.equal(por["OP-001"].vinculo, "carimbo");
  assert.match(por["OP-002"].situacao, /nenhuma tarefa a cita/, "log e prosa fora da secao nao sao carimbo");
  assert.equal(por["OP-002"].vinculo, null);
  assert.match(por["OP-003"].situacao, /T-300 ja e `concluida`/, "sem carimbo, a citacao em tarefa.md continua sendo o segundo sinal");
  assert.equal(por["OP-003"].vinculo, "citacao");
  assert.match(por["OP-004"].situacao, /carimbada para T-999, que nao tem pasta/, "carimbo para tarefa sem pasta nao cai para a citacao");
});
}

if (require.main === module) registrar();
module.exports = { registrar, carregar, raiz };
