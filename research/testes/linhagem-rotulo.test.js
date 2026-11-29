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

// T-313 (OP-1030): `rotuloDe` normaliza acento como `linhagemDe`, e o filtro de nome de papel
// tambem recusa `sub-<papel>`. A chave de linhagem continua sendo o rotulo completo.
test("T-313 (d): `Crítico` com acento vai para nomeDePapel e nao conta", (t) => {
  const proj = raizComEventos(t, "T-974", TRES("sub-orq-a", "Crítico", "critico-m"));
  const r = linhagensDaTarefa(proj, "T-974", { comPapel: true });
  assert.deepEqual(r.linhagens, ["critico-m", "sub-orq-a"], JSON.stringify(r));
  assert.deepEqual(r.nomeDePapel, ["Crítico"], JSON.stringify(r));
});

test("T-313 (e): sub-critico vai para nomeDePapel e nao conta", (t) => {
  const proj = raizComEventos(t, "T-975", TRES("sub-orq-a", "sub-critico", "sub-diretor"));
  const r = linhagensDaTarefa(proj, "T-975", { comPapel: true });
  assert.deepEqual(r.linhagens, ["sub-orq-a"], JSON.stringify(r));
  assert.deepEqual(r.nomeDePapel, ["sub-critico", "sub-diretor"], JSON.stringify(r));
});

test("T-313 (f): sub-orq-a e orq-a contam 2 linhagens distintas", (t) => {
  const proj = raizComEventos(t, "T-976", TRES("sub-orq-a", "orq-a", "critico-T311-s1"));
  const r = linhagensDaTarefa(proj, "T-976", { comPapel: true });
  assert.deepEqual(r.linhagens, ["critico-t311-s1", "orq-a", "sub-orq-a"], JSON.stringify(r));
  assert.deepEqual(r.nomeDePapel, []);
});

test("T-313 (g): o mesmo rotulo com e sem acento conta 1", (t) => {
  const proj = raizComEventos(t, "T-977", TRES("Orq-á", "orq-a", "ORQ-A"));
  const r = linhagensDaTarefa(proj, "T-977", { comPapel: true });
  assert.deepEqual(r.linhagens, ["orq-a"], JSON.stringify(r));
  assert.deepEqual(r.nomeDePapel, []);
});

// T-314 (OP-1031): o filtro de nome de papel tira TODAS as repeticoes de `sub-` iniciais, e o resto vazio
// (`sub-`, `sub-sub-`) nao e subagente com rotulo proprio. A chave de linhagem segue o rotulo completo.
test("T-314 (h): sub-sub-critico e sub- vao para nomeDePapel e nao contam; sub-sub-orq-a conta como linhagem propria", (t) => {
  const proj = raizComEventos(t, "T-978", TRES("sub-orq-a", "sub-sub-critico", "sub-"));
  const r = linhagensDaTarefa(proj, "T-978", { comPapel: true });
  assert.deepEqual(r.linhagens, ["sub-orq-a"], JSON.stringify(r));
  assert.deepEqual(r.nomeDePapel, ["sub-", "sub-sub-critico"], JSON.stringify(r));
  const proj2 = raizComEventos(t, "T-979", TRES("sub-orq-a", "sub-sub-orq-a", "orq-a"));
  const r2 = linhagensDaTarefa(proj2, "T-979", { comPapel: true });
  assert.deepEqual(r2.linhagens, ["orq-a", "sub-orq-a", "sub-sub-orq-a"], JSON.stringify(r2));
  assert.deepEqual(r2.nomeDePapel, [], JSON.stringify(r2));
});
