#!/usr/bin/env node
// research-meta
// id: research.testes.vinculo-oportunidade-tarefa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// CANDIDATO (T-191, agente-4). Teste do modulo vinculo-oportunidade-tarefa.js. Roda ao lado do
// modulo (outbox/codigo/) ou instalado em research/testes/ com o modulo em research/ferramentas/:
//   node --test vinculo-oportunidade-tarefa.test.js

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function carregarModulo() {
  for (const c of [path.join(__dirname, "vinculo-oportunidade-tarefa.js"), path.join(__dirname, "..", "ferramentas", "vinculo-oportunidade-tarefa.js")]) {
    if (fs.existsSync(c)) return require(c);
  }
  throw new Error("vinculo-oportunidade-tarefa.js nao encontrado ao lado do teste nem em ../ferramentas");
}

// Fonte de RE_B2 como T-167 e T-172 a publicaram. Se o modulo mudar a regex, este teste cai, e
// e de proposito: a regex so muda com medicao nova sobre o acervo.
const RE_B2_FONTE = "(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\\s*[*_`\\s]{0,6}(T-\\d{3,})";

function registrar() {
  const test = require("node:test");
  const assert = require("node:assert/strict");
  const v = carregarModulo();

  test("vinculo: RE_B2 e a mesma de T-167/T-172 (fonte e flags)", () => {
    assert.equal(v.RE_B2.source, RE_B2_FONTE);
    assert.equal(v.RE_B2.flags, "g");
  });

  test("vinculo: secaoDecisao recorta da linha '## Decisão' ate o proximo '## '", () => {
    const texto = "# OP-1\n\n## Oportunidade\n\nantes\n\n## Decisão\n\nlinha A\n### sub\nlinha B\n\n## Depois\n\nfora\n";
    const s = v.secaoDecisao(texto);
    assert.match(s, /linha A/);
    assert.match(s, /### sub/, "subtitulo de nivel 3 continua dentro da secao");
    assert.match(s, /linha B/);
    assert.doesNotMatch(s, /antes|fora/);
    assert.match(v.secaoDecisao("## Decisao\n\nsem acento\n"), /sem acento/, "aceita a grafia sem acento");
    assert.match(v.secaoDecisao("## Decisão\n\nNFD\n"), /NFD/, "aceita o titulo em NFD");
    assert.match(v.secaoDecisao("## Decisão\r\n\r\nCRLF\r\n## Outra\r\nfora\r\n"), /CRLF/);
    assert.equal(v.secaoDecisao("## Oportunidade\n\nnada\n"), "", "sem secao Decisao devolve vazio");
  });

  test("vinculo: controle negativo de OP-752 — exemplo fora da Decisao nao vira vinculo", () => {
    const op = {
      texto: "## Oportunidade\n\nUma redacao futura como \"Tarefa derivada: `T-050`\" passaria.\n\n## Decisão\n\n**Recusada pelo planejador.**\n",
      log: "",
    };
    assert.deepEqual(v.vinculosDaOportunidade(op), [], "modo padrao e 'decisao'");
    assert.deepEqual(v.vinculosDaOportunidade(op, { modo: "texto" }), ["T-050"], "o modo 'texto' reproduz o defeito, e e por isso que nao e o padrao");
  });

  test("vinculo: controles positivos — grifo, crase e 'Tarefa derivada' na Decisao; carimbo no .log.md", () => {
    const negrito = { texto: "## Decisão\n\nAceita. Encaminhada para **`T-012`**.\n", log: "" };
    const crase = { texto: "## Decisão\n\nEncaminhada para `T-008`.\n", log: "" };
    const derivada = { texto: "## Decisao\n\nTarefa derivada: T-052\n", log: "" };
    const doLog = { texto: "## Oportunidade\n\nx\n", log: "| 2 | 2026-09-01 | planejador | planejar.js | reclassificacao | aceita e encaminhada para T-077 | abc |\n" };
    assert.deepEqual(v.vinculosDaOportunidade(negrito), ["T-012"]);
    assert.deepEqual(v.vinculosDaOportunidade(crase), ["T-008"]);
    assert.deepEqual(v.vinculosDaOportunidade(derivada), ["T-052"]);
    assert.deepEqual(v.vinculosDaOportunidade(doLog), ["T-077"]);
  });

  test("vinculo: modo invalido e recusado", () => {
    assert.throws(() => v.vinculosDaOportunidade({ texto: "", log: "" }, { modo: "tudo" }), /modo invalido/);
  });

  test("vinculo: vinculosDoAcervo le a raiz, separa T-NNN sem pasta e ignora .log.md como OP", (t) => {
    const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "vinculo-op-"));
    t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
    const dirOps = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(dirOps, { recursive: true });
    fs.mkdirSync(path.join(raiz, "research", "tarefas", "T-100"), { recursive: true });
    const op = (n, corpo) => fs.writeFileSync(path.join(dirOps, `OP-${n}-x.md`), `---\nid: OP-${n}\nestado: em_tarefa\n---\n\n${corpo}`, "utf8");
    op(1, "## Decisão\n\nEncaminhada para `T-100`.\n");
    op(2, "## Decisão\n\nEncaminhada para `T-999`.\n");
    op(3, "## Oportunidade\n\nTarefa derivada: `T-100` (exemplo)\n");
    fs.writeFileSync(path.join(dirOps, "OP-1-x.log.md"), "| 1 | encaminhada para T-100 |\n", "utf8");
    const { vinculos, inexistentes } = v.vinculosDoAcervo(raiz);
    assert.deepEqual(Object.fromEntries(vinculos), { "OP-1": ["T-100"], "OP-2": ["T-999"] });
    assert.deepEqual(inexistentes, [{ id: "OP-2", tarefa: "T-999" }]);
    const texto = v.vinculosDoAcervo(raiz, { modo: "texto" });
    assert.deepEqual(texto.vinculos.get("OP-3"), ["T-100"], "so o modo texto le o exemplo de OP-3");
  });
}

if (require.main === module) registrar();
module.exports = { registrar, carregarModulo, RE_B2_FONTE };
