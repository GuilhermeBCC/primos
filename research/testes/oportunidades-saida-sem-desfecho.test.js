// research-meta
// id: research.testes.oportunidades-saida-sem-desfecho
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29
"use strict";

// T-315 (OP-1028). `sem_desfecho` nao tinha comando de saida: `ORIGENS_QUE_ENCERRAM` era `aberta`,
// `aceita`, `em_tarefa`, e `encerrar` recusava `sem_desfecho` mesmo com o papel certo (o caso
// estava TRAVADO como recusa em `operacao.test.js`, teste de T-307). A regra escrita agora
// (`FLUXO.md` secao 7) e UMA aresta nova, `sem_desfecho -> encerrada`, ato exclusivo do
// `revisor-integrador`, com `--artefato` (min 3) e `--motivo` (min 20), e rastro no historico.
//
// O que este teste trava:
//   (1) a aresta existe e escreve estado + historico com o marcador da saida;
//   (2) ela recusa sem papel, com outro papel, sem artefato e sem motivo, sem tocar a OP;
//   (3) NENHUMA aresta de sem_desfecho para aberta ou aceita (reabriria o laco de recriacao da
//       secao 7): `aceitar` e `marcarSemDesfecho` continuam recusando a partir dela;
//   (4) `recusada` continua sem aresta para `encerrada`, e `encerrada` nao tem saida.
//
// O modulo sob teste pode ser trocado por `OPORTUNIDADES_JS_SOB_TESTE` (um .js que viva em
// research/ferramentas/, porque os `require("./...")` dele sao relativos); sem a variavel, vale o vivo.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const sob = process.env.OPORTUNIDADES_JS_SOB_TESTE;
const { encerrarOportunidade, aceitarOportunidade, marcarSemDesfecho } = require(sob ? path.resolve(sob) : "../ferramentas/oportunidades.js");
const { validateResearch } = require("../ferramentas/validar.js");

const MOTIVO = "T-315: o artefato resolveu a oportunidade e o criterio foi reconferido pelo integrador";
const ARTEFATO = "research/tarefas/T-315/outbox/resultado.md";

function fixture(t, estado) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t315-saida-"));
  t.after(() => { assert.ok(path.resolve(raiz).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(raiz, { recursive: true, force: true }); });
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const arquivo = path.join(ops, "OP-960-fixture.md");
  fs.writeFileSync(arquivo, `---\nid: OP-960\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ntipo: defeito\nestado: ${estado}\norigem: fixture sem tarefa\ncriado_em: 2026-11-29\natualizado_em: 2026-11-29\n---\n\n# OP-960 fixture\n`);
  const log = arquivo.replace(/\.md$/, ".log.md");
  fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
  return { raiz, arquivo, log };
}

const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
function intacta(f, estado, rotulo) {
  assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
  assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js (encerrar|aceitar)/, `${rotulo}: recusa nao grava historico`);
}

test("T-315/OP-1028: sem_desfecho -> encerrada passa com revisor-integrador, artefato e motivo, e deixa rastro com marcador", (t) => {
  const f = fixture(t, "sem_desfecho");
  const feito = encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: f.raiz });
  assert.equal(feito.id, "OP-960");
  assert.equal(estadoDe(f.arquivo), "encerrada", "sem_desfecho -> encerrada tem de passar com o papel certo");
  const historia = fs.readFileSync(f.log, "utf8");
  assert.match(historia, /revisor-integrador \| oportunidades\.js encerrar/, "o ato grava o papel e a origem");
  assert.match(historia, /artefato: research\/tarefas\/T-315\/outbox\/resultado\.md/, "o artefato vai para a mesma linha");
  assert.match(historia, /saida de sem_desfecho/, "o historico diz de onde a OP saiu: sem o marcador a saida e indistinguivel de encerrar a partir de aberta");
  const queixas = validateResearch(f.raiz).issues.filter((i) => /OP-960/.test(i) && /encerrada|sem_desfecho/.test(i));
  assert.deepEqual(queixas, [], "o validador aceita a OP encerrada com o rastro do ato");
});

test("T-315/OP-1028: a saida de sem_desfecho recusa papel errado, ausencia de papel, artefato e motivo fracos, sem tocar a OP", (t) => {
  for (const papel of [undefined, "", "planejador", "agente-cientifico", "revisor-critico", "sistema"]) {
    const f = fixture(t, "sem_desfecho");
    assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel, raiz: f.raiz }), /--papel revisor-integrador/, `papel ${JSON.stringify(papel)}`);
    intacta(f, "sem_desfecho", `papel ${JSON.stringify(papel)}`);
  }
  for (const artefato of [undefined, "", "ab", "true", true, "   "]) {
    const f = fixture(t, "sem_desfecho");
    assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato, papel: "revisor-integrador", raiz: f.raiz }), /--artefato obrigatorio/, `artefato ${JSON.stringify(artefato)}`);
    intacta(f, "sem_desfecho", `artefato ${JSON.stringify(artefato)}`);
  }
  for (const motivo of [undefined, "", "curto demais", "x".repeat(19)]) {
    const f = fixture(t, "sem_desfecho");
    assert.throws(() => encerrarOportunidade("OP-960", { motivo, artefato: ARTEFATO, papel: "revisor-integrador", raiz: f.raiz }), /--motivo obrigatorio/, `motivo ${JSON.stringify(motivo)}`);
    intacta(f, "sem_desfecho", `motivo ${JSON.stringify(motivo)}`);
  }
});

test("T-315/OP-1028: nenhuma aresta nova de sem_desfecho para aberta ou aceita, e as saidas de recusada e encerrada seguem fechadas", (t) => {
  // (a) `aceitar` so sai de `aberta`: sem_desfecho -> aceita nao existe, nem com o papel certo.
  const a = fixture(t, "sem_desfecho");
  assert.throws(() => aceitarOportunidade("OP-960", { motivo: "tentativa de reabrir uma OP sem desfecho pelo caminho de aceitar", papel: "planejador", raiz: a.raiz }), /aresta sem_desfecho -> aceita nao existe/);
  intacta(a, "sem_desfecho", "aceitar");
  // (b) `marcarSemDesfecho` so sai de em_tarefa: nao ha volta nem repeticao a partir de sem_desfecho.
  const b = fixture(t, "sem_desfecho");
  assert.throws(() => marcarSemDesfecho("OP-960", { motivo: "tentativa de repetir o ato sobre OP que ja esta sem desfecho", tarefa: "T-9999", papel: "revisor-integrador", raiz: b.raiz }), /unica aresta para 'sem_desfecho' sai de 'em_tarefa'|tarefa/);
  assert.equal(estadoDe(b.arquivo), "sem_desfecho");
  // (c) depois de encerrada a OP nao volta: nem para si mesma, nem para outro estado.
  const c = fixture(t, "sem_desfecho");
  encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: c.raiz });
  assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: c.raiz }), /ja esta encerrada/);
  assert.throws(() => aceitarOportunidade("OP-960", { motivo: "tentativa de reabrir uma OP encerrada pelo caminho de aceitar", papel: "planejador", raiz: c.raiz }), /aresta encerrada -> aceita nao existe/);
  assert.equal(estadoDe(c.arquivo), "encerrada");
  // (d) recusada continua sem aresta para encerrada.
  const d = fixture(t, "recusada");
  assert.throws(() => encerrarOportunidade("OP-960", { motivo: MOTIVO, artefato: ARTEFATO, papel: "revisor-integrador", raiz: d.raiz }), (e) => e.message.includes("aresta recusada -> encerrada") && /FLUXO\.md secao 7/.test(e.message));
  intacta(d, "recusada", "recusada");
});
