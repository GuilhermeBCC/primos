// research-meta
// id: research.testes.oportunidades-faixa-falhou-cancelada
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
"use strict";

// T-311 (OP-670). Regressao da faixa `falhou`/`cancelada` de `DEC-006` secao 6b.
//
// ANTES de T-311, `oportunidades.js sem-desfecho` recusava qualquer tarefa que nao fosse `concluida`
// ("so trata 'concluida'"), e quatro OPs ficaram em `em_tarefa` com a tarefa terminal (OP-1020,
// OP-681, OP-598, OP-694). A regra escrita (`FLUXO.md` secao 7) decide por caso:
//
//   cancelada                      -> sem_desfecho
//   falhou com --oportunidade      -> sem_desfecho
//   falhou por criterio de morte   -> sem_desfecho SE o criterio que disparou difere do da OP;
//                                     se coincide, a OP foi respondida e o rotulo e `encerrada`
//                                     (por `encerrar`), entao este comando recusa e aponta.
//
// O teste e a PRIMEIRA linha de defesa contra a volta da recusa antiga: rodado contra o
// `oportunidades.js` do commit 9527a087 ele reprova (a saida esta no resultado de T-311). O modulo sob
// teste pode ser trocado por `OPORTUNIDADES_JS_SOB_TESTE` (caminho de um .js que viva em
// research/ferramentas/, porque os `require("./...")` dele sao relativos); sem a variavel, vale o vivo.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const RAIZ_DO_PROJETO = path.resolve(__dirname, "..", "..");
const sob = process.env.OPORTUNIDADES_JS_SOB_TESTE;
const { marcarSemDesfecho } = require(sob ? path.resolve(sob) : "../ferramentas/oportunidades.js");
const { createTask, transitionTask, readTask } = require("../ferramentas/tarefas.js");
const { createHistory } = require("../ferramentas/historico.js");
const { validateResearch } = require("../ferramentas/validar.js");

function sha256(buffer) { return crypto.createHash("sha256").update(buffer).digest("hex"); }

function raizTemporaria(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t311-faixa-"));
  t.after(() => { assert.ok(path.resolve(raiz).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(raiz, { recursive: true, force: true }); });
  fs.mkdirSync(path.join(raiz, "research", "tarefas"), { recursive: true });
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  return raiz;
}

function escreverOp(raiz, id, estado = "em_tarefa") {
  const arquivo = path.join(raiz, "research", "oportunidades", `${id}-fixture.md`);
  fs.writeFileSync(arquivo, [
    "---", `id: ${id}`, "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", `estado: ${estado}`, "origem: fixture de T-311",
    "criado_em: 2026-11-28", "atualizado_em: 2026-11-28", "---", "", `# ${id} — fixture`, "",
    "## Critério de morte", "", "Morre se nenhum enunciado tocar a afirmacao.", "",
  ].join("\n"));
  createHistory(arquivo, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "oportunidades-faixa-falhou-cancelada.test.js", data: "2026-11-28", root: raiz });
  return arquivo;
}

function escreverParecer(raiz, alvo) {
  const destino = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\n---\n\n# Parecer de teste\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
}

// Leva a tarefa de `criada` a `em_revisao` com bundle que passa nas portas do fluxo (mesmo caminho
// de `entregar` em operacao.test.js, que nao e exportado).
async function ateEmRevisao(root, id, ator) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: `fixture ${id}`, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n\n# Prova\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator });
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: "critico-t311" });
}

const estadoDe = (arquivo) => /^estado: (.+)$/m.exec(fs.readFileSync(arquivo, "utf8"))[1];
const historiaDe = (arquivo) => fs.readFileSync(`${arquivo.slice(0, -3)}.log.md`, "utf8");

test("T-311/OP-670: cancelada leva a OP a sem_desfecho, e o campo `oportunidade` do bloqueio e causa, nao origem", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const origem = escreverOp(raiz, "OP-9101");
  const causa = escreverOp(raiz, "OP-9190"); // a OP que bloqueou a tarefa: nao e a origem

  // Caso real de T-150 e T-179: bloqueada por uma OP-causa e cancelada pelo diretor. O evento terminal
  // NAO carrega `oportunidade`; ela vive no evento de bloqueio anterior.
  await createTask(root, { morte: "falha se a regra confundir causa com origem", id: "T-9101", title: "cancelada depois de bloqueada", role: "agente-cientifico", objective: "x", instructions: "x" });
  await transitionTask(root, "T-9101", "contexto_pendente");
  await transitionTask(root, "T-9101", "montando_contexto", { ator: "montador-9101" });
  await transitionTask(root, "T-9101", "bloqueada", { ator: "montador-9101", reason: "causa medida", oportunidade: "OP-9190" });
  await transitionTask(root, "T-9101", "cancelada", { ator: "diretor-9101", reason: "decomposta: as filhas a substituem" });
  assert.equal(readTask(root, "T-9101").events.at(-1).payload.oportunidade, undefined, "o evento terminal de cancelada nao traz `oportunidade`");

  // A OP-causa nao pode ser movida como se fosse a origem: o campo do evento nomeia a CAUSA.
  const antesCausa = sha256(fs.readFileSync(causa));
  assert.throws(
    () => marcarSemDesfecho("OP-9190", { motivo: "tentativa de mover a causa como se fosse a origem", tarefa: "T-9101", papel: "revisor-integrador", raiz }),
    /CAUSA do bloqueio|nao a origem|nao e a origem/,
  );
  assert.equal(sha256(fs.readFileSync(causa)), antesCausa, "a recusa nao pode escrever na OP-causa");

  const r = marcarSemDesfecho("OP-9101", { motivo: "T-9101 foi decomposta e cancelada; nada respondeu a pergunta desta OP", tarefa: "T-9101", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.equal(r.estado_tarefa, "cancelada");
  assert.equal(estadoDe(origem), "sem_desfecho");
  const historia = historiaDe(origem);
  assert.match(historia, /sem-desfecho/);
  assert.match(historia, /T-9101 chegou a 'cancelada'/);
  assert.match(historia, /OP-9190 e a causa do bloqueio, nao a origem/);
  assert.equal(estadoDe(causa), "em_tarefa", "a OP-causa continua como estava");

  // O ato escreve o rastro que o validador cobra: nenhuma queixa de `sem_desfecho` sem rastro.
  const queixas = validateResearch(raiz).issues.filter((i) => /OP-9101/.test(i) && /exige o rastro do ato|estado de oportunidade invalido/.test(i));
  assert.deepEqual(queixas, []);
});

test("T-311/OP-670: cancelada direto de criada e tarefa viva — viva e recusada, terminal passa", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const op = escreverOp(raiz, "OP-9102");
  await createTask(root, { morte: "falha se a regra mover OP com tarefa viva", id: "T-9102", title: "viva", role: "agente-cientifico", objective: "x", instructions: "x" });
  const antes = sha256(fs.readFileSync(op));
  assert.throws(
    () => marcarSemDesfecho("OP-9102", { motivo: "a tarefa ainda esta criada, entao nao ha desfecho", tarefa: "T-9102", raiz }),
    /so trata tarefa terminal/,
    "sem_desfecho afirma que nao ha tarefa a caminho: com a tarefa viva a frase seria falsa",
  );
  assert.equal(sha256(fs.readFileSync(op)), antes);
  await transitionTask(root, "T-9102", "cancelada", { ator: "diretor-9102", reason: "cancelada antes de montar contexto" });
  const r = marcarSemDesfecho("OP-9102", { motivo: "T-9102 cancelada antes de qualquer trabalho; nada foi respondido", tarefa: "T-9102", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.match(historiaDe(op), /T-9102 chegou a 'cancelada'/);
});

test("T-311/OP-670: falhou com --oportunidade leva a OP a sem_desfecho e nomeia o achado que voltou para a fila", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const origem = escreverOp(raiz, "OP-9103");
  const achado = escreverOp(raiz, "OP-9193", "aberta"); // o achado novo, registrado ao falhar
  await ateEmRevisao(root, "T-9103", "executor-9103");
  await transitionTask(root, "T-9103", "falhou", { reason: "o gatilho declarado nao dispara; o achado voltou para a fila", ator: "critico-t311", oportunidade: "OP-9193" });
  const evento = readTask(root, "T-9103").events.at(-1);
  assert.equal(evento.payload.oportunidade, "OP-9193");
  assert.equal(evento.payload.por_criterio_de_morte, undefined, "este e o caso (ii): sem criterio de morte");

  // O achado novo nao e a origem.
  assert.throws(
    () => marcarSemDesfecho("OP-9193", { motivo: "tentativa de mover o achado novo como se fosse a origem", tarefa: "T-9103", raiz }),
    /CAUSA do bloqueio|achado novo|nao e a origem|nao a origem/,
  );
  assert.equal(estadoDe(achado), "aberta");

  const r = marcarSemDesfecho("OP-9103", { motivo: "T-9103 falhou porque mediu a coluna errada; a pergunta desta OP segue aberta", tarefa: "T-9103", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.equal(r.estado_tarefa, "falhou");
  assert.equal(estadoDe(origem), "sem_desfecho");
  assert.match(historiaDe(origem), /T-9103 chegou a 'falhou' \(com a oportunidade OP-9193/);
});

test("T-311/OP-670: falhou por criterio de morte exige declarar se o criterio e o da OP; coincide manda para encerrar, difere vai a sem_desfecho", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const coincide = escreverOp(raiz, "OP-9104"); // caso OP-1020: a pergunta da tarefa e a da OP
  const difere = escreverOp(raiz, "OP-9105");   // caso OP-681: a tarefa morreu por outro gatilho
  for (const id of ["T-9104", "T-9105"]) {
    await ateEmRevisao(root, id, `executor-${id}`);
    escreverParecer(raiz, id);
    await transitionTask(root, id, "falhou", { reason: "o criterio de morte pre-registrado dispara", ator: "critico-t311", porCriterioDeMorte: true });
    assert.equal(readTask(root, id).events.at(-1).payload.por_criterio_de_morte, "sim");
  }

  // Sem declarar: recusa e explica o que falta.
  const antes = sha256(fs.readFileSync(coincide));
  assert.throws(
    () => marcarSemDesfecho("OP-9104", { motivo: "T-9104 falhou por criterio de morte, sem declaracao", tarefa: "T-9104", raiz }),
    /--criterio-da-op coincide\|difere/,
  );
  // Valor invalido tambem recusa.
  assert.throws(
    () => marcarSemDesfecho("OP-9104", { motivo: "T-9104 falhou por criterio de morte, valor invalido", tarefa: "T-9104", criterioDaOp: "talvez", raiz }),
    /--criterio-da-op coincide\|difere/,
  );
  // Coincide: a OP foi respondida; `sem_desfecho` afirmaria que nada a resolveu. Recusa e aponta `encerrar`.
  assert.throws(
    () => marcarSemDesfecho("OP-9104", { motivo: "T-9104 respondeu a pergunta da propria OP", tarefa: "T-9104", criterioDaOp: "coincide", raiz }),
    /encerrada[\s\S]*oportunidades\.js encerrar[\s\S]*revisor-integrador/,
  );
  assert.equal(sha256(fs.readFileSync(coincide)), antes, "nenhuma recusa pode escrever na OP");
  assert.equal(estadoDe(coincide), "em_tarefa");

  // Difere: a tarefa morreu, mas nao pelo criterio da OP; nada resolveu a OP.
  const r = marcarSemDesfecho("OP-9105", { motivo: "T-9105 morreu por outro gatilho que nao o desta OP; a pergunta dela segue aberta", tarefa: "T-9105", criterioDaOp: "difere", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.equal(r.estado_tarefa, "falhou");
  assert.match(historiaDe(difere), /T-9105 chegou a 'falhou' \(por criterio de morte; criterio da OP: difere/);
});

test("T-311/OP-670: a faixa concluida nao mudou", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const op = escreverOp(raiz, "OP-9106");
  await ateEmRevisao(root, "T-9106", "executor-9106");
  escreverParecer(raiz, "T-9106");
  await transitionTask(root, "T-9106", "em_conformidade", { reason: "merito julgado", ator: "critico-t311" });
  await transitionTask(root, "T-9106", "concluida", { reason: "conformidade atestada", ator: "integrador-t311" });
  const r = marcarSemDesfecho("OP-9106", { motivo: "T-9106 respondeu outra pergunta que nao a desta OP", tarefa: "T-9106", papel: "revisor-integrador", raiz });
  assert.equal(r.estado, "sem_desfecho");
  assert.match(historiaDe(op), /T-9106 chegou a 'concluida' sem resolver OP-9106/);
});

test("T-311/OP-670: a regra mora nos tres lugares de norma (DEC-013), e os dois arquivos fundidos nao existem mais", () => {
  const ler = (...partes) => fs.readFileSync(path.join(RAIZ_DO_PROJETO, ...partes), "utf8");
  const fluxo = ler("research", "governanca", "FLUXO.md");
  assert.doesNotMatch(fluxo, /faixa `falhou`\/`cancelada`: em aberto|segue sem\s+decisão/, "FLUXO.md nao pode continuar dizendo que a faixa esta sem decisao");
  assert.match(fluxo, /Faixa `falhou`\/`cancelada` — decidida pelo fluxo em 2026-11-28/);
  assert.match(fluxo, /DEC-009/, "FLUXO.md 7 aponta DEC-009 secao 4 como o ato que tirou a decisao do dono");
  assert.match(fluxo, /--criterio-da-op/);
  // T-315 (OP-1028): ate T-311 a justificativa dizia "nao tem saida por ferramenta"; a saida passou a existir
  // (`sem_desfecho -> encerrada`, so do integrador, com artefato). O que o teste guarda e que a justificativa
  // nao volte a chamar `sem_desfecho` de reversivel nem de sem saida.
  assert.match(fluxo, /tem \*\*uma\*\* saída por ferramenta/, "a justificativa de 'na duvida, difere' tem de dizer que a saida existe e e uma so");
  assert.doesNotMatch(fluxo, /não tem saída por ferramenta/, "FLUXO.md nao pode voltar a dizer que sem_desfecho nao tem saida");
  assert.doesNotMatch(fluxo, /sem_desfecho` é reversível/);
  const decisoes = ler("research", "governanca", "DECISOES.md");
  const secao = decisoes.slice(decisoes.indexOf("## DEC-006"), decisoes.indexOf("## DEC-007"));
  assert.match(secao, /Nota de 2026-11-28/, "a secao DEC-006 recebe a nota datada");
  assert.match(secao, /decidir essa subfaixa ou escalar de novo/, "o que o texto de 2026-09-07 dizia fica citado");
  const papel = ler("research", "governanca", "papeis", "revisor-integrador.md");
  assert.match(papel, /--criterio-da-op/);
  assert.match(papel, /FLUXO\.md\]\] §7/);
  assert.doesNotMatch(papel, /tarefa `falhou` ou `cancelada` — o comando recusa, e a recusa está certa/);
  // DEC-013: norma so em AGENTS.md, FLUXO.md e papeis/. Os dois arquivos que T-311 editava em voo saem.
  for (const rel of [["research", "governanca", "DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md"], ["research", "governanca", "protocolos", "oportunidades.md"]]) {
    assert.equal(fs.existsSync(path.join(RAIZ_DO_PROJETO, ...rel)), false, `${rel.join("/")} tem de ter sido fundido e apagado`);
  }
});
