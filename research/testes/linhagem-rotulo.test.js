// research-meta
// id: research.testes.linhagem-rotulo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
//
// T-312 (DEC-014, OP-1029) — no quorum de nivel 3, cada rotulo de subagente distinto conta como
// UMA linhagem, e nome de papel puro (`critico`, `diretor`) continua nao contando. Antes de
// T-312 `linhagensDaTarefa` colapsava `sub-orq-a|b|c` em `orq` e dava 1 linhagem.
// A raiz e sintetica: so eventos de transicao, como `linhagensDaTarefa` os le do disco.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { linhagensDaTarefa } = require("../ferramentas/catraca-normativa");

function raizComEventos(t, id, transicoes) {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "t312-linhagem-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const dir = path.join(proj, "research", "tarefas", id, "eventos");
  fs.mkdirSync(dir, { recursive: true });
  transicoes.forEach(([ator, anterior, destino], i) => {
    const n = String(i + 1).padStart(6, "0");
    fs.writeFileSync(path.join(dir, `${n}-tarefa-transicao.md`), `---\ntipo_evento: tarefa.transicao\nator: ${ator}\nestado_anterior: ${anterior}\nestado_destino: ${destino}\n---\n`);
  });
  return proj;
}

const TRES = (a, b, c) => [[a, "contexto_pronto", "executando"], [b, "em_revisao", "em_conformidade"], [c, "em_conformidade", "concluida"]];

test("DEC-014 (a): tres rotulos de subagente distintos nas tres transicoes com papel dao 3 linhagens", (t) => {
  const proj = raizComEventos(t, "T-971", TRES("sub-orq-a", "sub-orq-b", "critico-T311-s1"));
  const r = linhagensDaTarefa(proj, "T-971", { comPapel: true });
  assert.equal(r.linhagens.length, 3, JSON.stringify(r));
  assert.deepEqual(r.nomeDePapel, []);
  assert.deepEqual(Object.fromEntries(Object.entries(r.papeis).map(([k, v]) => [k, v.length])), { executor: 1, critico: 1, integrador: 1 });
});

test("DEC-014 (b): o mesmo rotulo em tres transicoes conta 1", (t) => {
  const proj = raizComEventos(t, "T-972", TRES("sub-orq-a", "sub-orq-a", "sub-orq-a"));
  assert.equal(linhagensDaTarefa(proj, "T-972", { comPapel: true }).linhagens.length, 1);
});

test("DEC-014 (c): nome de papel puro nao conta e aparece em nomeDePapel", (t) => {
  const proj = raizComEventos(t, "T-973", TRES("sub-orq-a", "critico", "diretor"));
  const r = linhagensDaTarefa(proj, "T-973", { comPapel: true });
  assert.deepEqual(r.linhagens, ["sub-orq-a"]);
  assert.deepEqual(r.nomeDePapel, ["critico", "diretor"]);
});
