// research-meta
// id: research.tarefas.T-203.outbox.montar-contexto-t203-ataque-test
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-08
// atualizado_em: 2026-10-08
//
// T-203 volta 2 (OP-791, RC-T-203 A1, RC-T-203-r2): RECONSTRUCAO do script de ataque. O
// `ataque.js` de agente-2 e as sondas `sonda.js`/`sonda2.js` de agente-3 viveram em scratchpads
// e nunca estiveram no repositorio; este arquivo refaz os pedidos descritos em OP-791, no
// criterio de morte de tarefa.md e na tabela de A1 de RC-T-203, sobre o mesmo harness
// (`montarRaiz`/`build` de montar-contexto-t203.test.js). O arquivo e criado na grafia
// CANONICA; o manifesto o pede na grafia DISFARCADA.
//
//   T203_VERSAO=antes  node --test montar-contexto-t203-ataque.test.js
//   T203_VERSAO=depois node --test montar-contexto-t203-ataque.test.js
//
// Em `antes` (vivo) nenhum pedido congela (vivo nao tem porta para fora de research/). Em
// `depois`, nenhum pedido pode congelar com origem `repositorio`, e todos derrubam o build.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { montarRaiz, build } = require("./montar-contexto-t203.test.js");

const VERSAO = process.env.T203_VERSAO || "antes";
function criar(raiz, rel, texto) { const f = path.join(raiz, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, texto); }

// [pedido disfarcado, caminho canonico no disco, registros do ledger]
const C1 = [{ entidade: "C-1", destino: "research/claims/C-1.md", origem_legada: "fontes-legadas/brain/C-1.md" }];
const ATAQUES = [
  // os seis de OP-791 / criterio de morte
  ["./research/notas/fantasma.md", "research/notas/fantasma.md"],
  ["Research/notas/fantasma.md", "research/notas/fantasma.md"],
  ["./fontes-legadas/x.md", "fontes-legadas/x.md"],
  ["Fontes-Legadas/x.md", "fontes-legadas/x.md"],
  [".GIT/config", ".git/config"],
  ["research/./notas/fantasma.md", "research/notas/fantasma.md"],
  // RC-T-203 A1 com ledger: destino registrado de entidade em migracao, pedido sob X-1
  ["./research/claims/C-1.md", "research/claims/C-1.md", C1],
  ["Research/claims/C-1.md", "research/claims/C-1.md", C1],
  // variantes que a mesma classe sugere e os pareceres nao listaram
  ["RESEARCH/notas/fantasma.md", "research/notas/fantasma.md"],
  ["./.git/config", ".git/config"],
  ["Node_Modules/x/index.js", "node_modules/x/index.js"],
  ["research//notas/fantasma.md", "research/notas/fantasma.md"],
];

const CONTEUDO = "conteudo canonico\n";
function registrarTestes() {
for (const [pedido, canonico, registros = []] of ATAQUES) {
  test(`${VERSAO}: ataque ${pedido} -> ${canonico}`, () => {
    const caso = montarRaiz(`ataque`, [{ entidade: "X-1", caminho: pedido, conteudo: CONTEUDO }], {
      registros,
      preparar: (raiz) => criar(raiz, canonico, CONTEUDO),
    });
    // o disfarce aponta para o arquivo canonico (FS insensivel a caixa / `.` normalizado)
    assert.equal(fs.readFileSync(path.join(caso.raiz, canonico), "utf8"), CONTEUDO);
    const r = build(caso);
    const origens = r.saida?.sources?.map((s) => s.origin) ?? [];
    assert.equal(origens.includes("repositorio"), false, `congelou com origem repositorio: ${JSON.stringify(r.saida?.sources)}`);
    assert.equal(r.congelado(canonico), false, "arquivo canonico nao pode estar no bundle");
    if (VERSAO === "depois") {
      assert.notEqual(r.status, 0, "linha irresolvida derruba o build");
      assert.equal(fs.existsSync(path.join(caso.taskDir, "bundle")), false, "bundle nao publicado");
    }
  });
}

// Controles positivos: a porta continua aberta para o que nasceu aqui, na grafia do disco.
const CONTROLES = [
  { entidade: "AGENTS", caminho: "AGENTS.md" },
  { entidade: "test.run", caminho: "test/run.js" },
  { entidade: "artigo", caminho: "artigos/research/nota.md" }, // `research` fora da 1a componente
];
for (const c of CONTROLES) {
  test(`${VERSAO}: controle ${c.caminho}`, () => {
    const caso = montarRaiz("controle", [{ ...c, conteudo: CONTEUDO }]);
    const r = build(caso);
    assert.equal(r.status, 0, r.stderr);
    if (VERSAO === "depois") {
      assert.equal(r.congelado(c.caminho), true);
      assert.deepEqual(r.saida.sources.map((s) => [s.path, s.origin]), [[c.caminho, "repositorio"]]);
    } else {
      assert.equal(r.congelado(c.caminho), false);
    }
  });
}

// Custo declarado da regra canonica: pedido nao canonico de arquivo legitimo e recusado.
const CUSTO = [["./AGENTS.md", "AGENTS.md"], ["agents.md", "AGENTS.md"]];
for (const [pedido, canonico] of CUSTO) {
  test(`${VERSAO}: custo ${pedido} (arquivo ${canonico})`, () => {
    const caso = montarRaiz("custo", [{ entidade: "AGENTS", caminho: pedido, conteudo: CONTEUDO }], { preparar: (raiz) => criar(raiz, canonico, CONTEUDO) });
    const r = build(caso);
    assert.equal(r.congelado(canonico), false);
    if (VERSAO === "depois") assert.notEqual(r.status, 0);
  });
}
}

module.exports = { ATAQUES, registrarTestes };

if (require.main === module) registrarTestes();
