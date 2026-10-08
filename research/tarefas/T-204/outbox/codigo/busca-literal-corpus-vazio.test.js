// research-meta
// id: research.tarefas.T-204.busca-literal-corpus-vazio-test
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-08
// atualizado_em: 2026-10-08
"use strict";

// T-204 / OP-770. Roda com `node --test research/tarefas/T-204/outbox/codigo/busca-literal-corpus-vazio.test.js`.
//
// [defeito] o caso de mensagem roda contra a CORRIGIDA (outbox) e contra a ORIGINAL (copia
// congelada no bundle de T-204, mesmos bytes da viva no instante da montagem) e exige que a
// original REPROVE — sem isso o teste nao mede o defeito.
// [contrato] corpus realmente vazio continua lancando CORPUS_VAZIO nas duas; caminho relativo
// a raiz continua achando nas duas.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const corrigida = require("./busca-literal.js");
const original = require(path.resolve(__dirname, "..", "..", "bundle", "arquivos", "research", "ferramentas", "busca-literal.js"));

function corpo() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t204-test-"));
  fs.mkdirSync(path.join(raiz, "sub"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "sub", "alvo.md"), "Teorema de Perron\n");
  return raiz;
}

function nomeiaRaiz(impl, raiz) {
  try { impl.buscar({ termos: ["Perron"], arquivos: ["nao-existe.md"], motor: "node", projectRoot: raiz }); }
  catch (e) { return e.code === "CORPUS_VAZIO" && e.message.includes(JSON.stringify(path.resolve(raiz))) && e.raiz === path.resolve(raiz); }
  return false;
}

function registrar() {
  test("[defeito] CORPUS_VAZIO nomeia a raiz de resolucao (OP-770)", () => {
    const raiz = corpo();
    try {
      assert.equal(nomeiaRaiz(corrigida, raiz), true, "corrigida deve nomear a raiz");
      assert.equal(nomeiaRaiz(original, raiz), false, "a original tem de reprovar, senao o teste nao mede o defeito");
    } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
  });

  test("[defeito] CORPUS_VAZIO aponta o caminho que existe relativo ao cwd e nao a raiz", () => {
    const raiz = corpo(), antes = process.cwd();
    const dentro = path.join(raiz, "sub");
    try {
      process.chdir(raiz);
      // `sub/alvo.md` existe no cwd (`raiz`), mas a resolucao e contra `dentro`.
      const chamada = (impl) => { try { impl.buscar({ termos: ["Perron"], arquivos: ["sub/alvo.md"], motor: "node", projectRoot: dentro }); return null; } catch (e) { return e; } };
      const ec = chamada(corrigida), eo = chamada(original);
      assert.equal(ec?.code, "CORPUS_VAZIO");
      assert.deepEqual(ec.existem_no_cwd, ["sub/alvo.md"]);
      assert.match(ec.message, /existe\(m\) relativo ao cwd/);
      assert.equal(eo?.code, "CORPUS_VAZIO");
      assert.doesNotMatch(eo.message, /relativo ao cwd/, "a original nao diz isso; se disser, o caso nao mede defeito");
    } finally { process.chdir(antes); fs.rmSync(raiz, { recursive: true, force: true }); }
  });

  test("[contrato] corpus realmente vazio continua recusado, por --arquivo e por --em", () => {
    const raiz = corpo();
    try {
      for (const impl of [corrigida, original]) {
        assert.throws(() => impl.buscar({ termos: ["Perron"], arquivos: ["nao-existe.md"], motor: "node", projectRoot: raiz }), { code: "CORPUS_VAZIO" });
        assert.throws(() => impl.buscar({ termos: ["Perron"], raizes: ["nao-existe"], motor: "node", projectRoot: raiz }), { code: "CORPUS_VAZIO" });
      }
    } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
  });

  test("[contrato] caminho relativo a raiz continua achando", () => {
    const raiz = corpo();
    try {
      for (const impl of [corrigida, original]) {
        const r = impl.buscar({ termos: ["Perron"], arquivos: ["sub/alvo.md"], motor: "node", projectRoot: raiz });
        assert.equal(r.total_hits ?? r.hits.length, 1);
      }
    } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
  });
}

module.exports = { corpo, nomeiaRaiz, registrar };

// `node --test <arquivo>` roda cada arquivo como modulo principal num subprocesso.
if (require.main === module) registrar();
