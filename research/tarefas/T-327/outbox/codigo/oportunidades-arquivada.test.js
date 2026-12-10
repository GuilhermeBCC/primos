// research-meta
// id: research.testes.oportunidades-arquivada
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-09
// atualizado_em: 2026-12-09
"use strict";

// T-327 (`DEC-016`; OP-827; ordem do dono de 2026-12-09: "crie um estado arquivado e passe as
// obsoletas para la"). `arquivada` e o setimo estado de oportunidade: a OP `aceita` cujo alvo ou
// premissa deixou de existir, sem que nada a resolvesse e sem que ninguem a recusasse. A aresta e
// uma so, `aceita -> arquivada`, ato do `planejador`, e o estado e terminal.
//
// ESTE ARQUIVO REPROVA NA ARVORE SEM O CONSERTO, e a prova e reproduzivel: copiar a arvore, NAO
// aplicar o patch, rodar `node --test` neste arquivo. Cada teste abre por uma asercao de
// COMPORTAMENTO que cai antes do conserto (estado ausente da lista, aresta inexistente, validador
// que rejeita o estado, despertar que trata a causa como viva, retrospectiva que conta a OP como
// parada), e nao por TypeError de simbolo ausente: onde a funcao nova nao existe, a primeira
// asercao diz isso por escrito.
//
// O que este teste trava:
//   (1) a aresta `aceita -> arquivada` escreve estado, `atualizado_em`, a secao `## Decisao` e a
//       entrada do historico no mesmo ato, e PRESERVA o texto que ja estava na secao;
//   (2) as seis origens que nao sao `aceita` (incluindo a propria `arquivada`) recusam nomeando a
//       aresta e a secao, sem tocar um byte da OP nem do historico;
//   (3) `--papel` diferente de `planejador` e `--motivo` com menos de 20 caracteres recusam;
//   (4) pela CLI de uma raiz temporaria: `arquivar`, a secao `Arquivadas` da fila e
//       `listar --estado arquivada`;
//   (5) `validar.js` aceita `arquivada` com motivo escrito em `## Decisao`, reprova sem ele (e o
//       comentario HTML do template NAO conta), e o enum do schema, `OPPORTUNITY_STATES` e `STATES`
//       andam juntos;
//   (6) o despertar nao trata `arquivada` como causa viva de bloqueio: a tarefa presa a ela sai
//       como bloqueio caido, e a presa a `aceita` continua presa;
//   (7) a retrospectiva trata `arquivada` como terminal nos tres pontos que ja o faziam para
//       `encerrada` e `recusada`: nao aprovado, defeito vivo por classe e deduplicacao de `emitir`.
//
// O que NAO trava, de proposito: o painel (`ORDEM_OPORTUNIDADE`, `FAIXA`) esta fora do escopo de
// T-327 e e fixado por outros dois testes; `arquivada` aparece la como coluna desconhecida.

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const oportunidades = require("../ferramentas/oportunidades.js");
const { STATES, arquivarOportunidade } = oportunidades;
const { validateResearch } = require("../ferramentas/validar.js");
const { createTask, transitionTask } = require("../ferramentas/tarefas.js");
const { despertar } = require("../ferramentas/despertar.js");
const { emitir, medirNaoAplicado } = require("../ferramentas/retrospectiva.js");
const { createHistory } = require("../ferramentas/historico.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const FERRAMENTAS = path.join(PROJECT_ROOT, "research", "ferramentas");
const MOTIVO = "o alvo (research/ferramentas/x.js) foi removido; comando que prova: git log --diff-filter=D -- research/ferramentas/x.js";
const PLACEHOLDER = "<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->";

function raizTemporaria(t, prefixo = "research-t327-") {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), prefixo));
  t.after(() => { assert.ok(path.resolve(raiz).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(raiz, { recursive: true, force: true }); });
  return raiz;
}

// Documento no molde de `createOpportunity`: o corpo traz a secao `## Decisao` com o comentario do
// template, que e exatamente o que uma OP `aceita` por `oportunidades.js aceitar` ainda tem.
function documento({ id = "OP-960", estado, decisao = PLACEHOLDER, depois = "", sufixoAtualizado = "2026-11-01", tipo = "defeito" }) {
  return [
    "---", `id: ${id}`, "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", `tipo: ${tipo}`, ...(tipo === "defeito" ? ["classe_defeito: regressao"] : []),
    `estado: ${estado}`, "origem: fixture de T-327", "criado_em: 2026-11-01", `atualizado_em: ${sufixoAtualizado}`, "---", "",
    `# ${id} — fixture`, "",
    "## Oportunidade", "", "Enunciado de teste.", "",
    "## Critério de morte", "", "Criterio de teste.", "",
    ...(decisao === null ? [] : ["## Decisão", "", decisao, ""]),
    ...(depois ? [depois, ""] : []),
  ].join("\n");
}

function fixture(raiz, estado, opcoes = {}) {
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const arquivo = path.join(ops, `${opcoes.id || "OP-960"}-fixture.md`);
  fs.writeFileSync(arquivo, documento({ estado, ...opcoes }));
  // Historico real, criado depois do documento: o digest da entrada 1 confere com os bytes.
  const log = createHistory(arquivo, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "oportunidades-arquivada.test.js", data: "2026-11-01", root: raiz });
  return { raiz, arquivo, log, texto: fs.readFileSync(arquivo, "utf8"), historico: fs.readFileSync(log, "utf8") };
}

const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
function intacta(f, estado, rotulo) {
  assert.equal(fs.readFileSync(f.arquivo, "utf8"), f.texto, `${rotulo}: a OP nao pode mudar um byte`);
  assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
  assert.equal(fs.readFileSync(f.log, "utf8"), f.historico, `${rotulo}: a recusa nao grava historico`);
}
function exigirFuncao() {
  assert.equal(typeof arquivarOportunidade, "function", "oportunidades.js tem de exportar arquivarOportunidade (aresta aceita -> arquivada, DEC-016)");
}

test("T-327: arquivada e estado canonico de oportunidade", () => {
  assert.ok(STATES.has("arquivada"), "STATES de oportunidades.js tem de ter 'arquivada'");
  // Os outros seis seguem la: acrescentar um estado nao pode custar nenhum dos existentes.
  for (const antigo of ["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]) assert.ok(STATES.has(antigo), antigo);
  assert.equal(STATES.size, 7);
});

test("T-327: aceita -> arquivada grava estado, atualizado_em, ## Decisao e historico no mesmo ato", (t) => {
  exigirFuncao();
  const f = fixture(raizTemporaria(t), "aceita");
  const feito = arquivarOportunidade("OP-960", { motivo: MOTIVO, papel: "planejador", raiz: f.raiz });
  assert.equal(feito.id, "OP-960");
  assert.equal(feito.estado_anterior, "aceita");
  assert.equal(feito.estado, "arquivada");
  assert.equal(estadoDe(f.arquivo), "arquivada");

  const corpo = fs.readFileSync(f.arquivo, "utf8");
  assert.doesNotMatch(corpo, /^atualizado_em: 2026-11-01$/m, "atualizado_em tem de avancar no mesmo ato");
  assert.match(corpo, /^## Decisão\s*$/m);
  assert.match(corpo, /\*\*Arquivada pelo planejador em \d{4}-\d{2}-\d{2}\.\*\* o alvo \(research\/ferramentas\/x\.js\) foi removido/, "a secao ## Decisao recebe o paragrafo com o motivo");
  assert.ok(corpo.includes(MOTIVO), "o --motivo inteiro vai para a secao");
  assert.ok(!corpo.includes(PLACEHOLDER), "o comentario-placeholder do template sai: a secao passa a ter texto de verdade");
  assert.match(corpo, /^## Critério de morte$/m, "as outras secoes continuam");

  const historico = fs.readFileSync(f.log, "utf8");
  assert.match(historico, /planejador \| oportunidades\.js arquivar \| reclassificacao \|/, "o ato grava papel, origem e tipo");
  assert.ok(historico.includes(MOTIVO), "o --motivo vai para a linha do historico");

  // O validador aceita o documento que o ato produziu: estado, secao e historico andam juntos.
  const queixas = validateResearch(f.raiz).issues.filter((i) => /OP-960/.test(i) && /arquivada|estado de oportunidade invalido|historico|digest/.test(i));
  assert.deepEqual(queixas, [], `o validador aceita a OP que o ato produziu: ${JSON.stringify(queixas)}`);
});

test("T-327: arquivar preserva o texto que ja estava em ## Decisao e as secoes seguintes, e cria a secao se faltar", (t) => {
  exigirFuncao();
  // Texto real na secao (marca de `marcar-em-tarefa.js`, nota do planejador) e secao posterior.
  const anterior = "**Aceita pelo planejador em 2026-11-01.** Criterio: o lab e o alvo mais proximo da fronteira.";
  const comSecaoDepois = fixture(raizTemporaria(t), "aceita", { decisao: anterior, depois: "## Notas\n\nTexto que nao pode sumir." });
  arquivarOportunidade("OP-960", { motivo: MOTIVO, papel: "planejador", raiz: comSecaoDepois.raiz });
  const corpo = fs.readFileSync(comSecaoDepois.arquivo, "utf8");
  assert.ok(corpo.includes(anterior), "o texto que ja estava em ## Decisao tem de ficar");
  const iAnterior = corpo.indexOf(anterior), iNovo = corpo.indexOf("**Arquivada pelo planejador"), iNotas = corpo.indexOf("## Notas");
  assert.ok(iAnterior >= 0 && iNovo > iAnterior && iNotas > iNovo, "ordem: texto antigo, paragrafo novo, secao seguinte");
  assert.ok(corpo.includes("Texto que nao pode sumir."), "a secao posterior fica intacta");

  // OP sem a secao: o ato a acrescenta, porque o validador a exige.
  const semSecao = fixture(raizTemporaria(t), "aceita", { decisao: null });
  assert.doesNotMatch(semSecao.texto, /## Decis/);
  arquivarOportunidade("OP-960", { motivo: MOTIVO, papel: "planejador", raiz: semSecao.raiz });
  assert.match(fs.readFileSync(semSecao.arquivo, "utf8"), /## Decisão\s+\*\*Arquivada pelo planejador/);
  const queixas = validateResearch(semSecao.raiz).issues.filter((i) => /OP-960/.test(i) && /arquivada|estado de oportunidade invalido/.test(i));
  assert.deepEqual(queixas, []);
});

test("T-327: arquivar em documento com fim de linha CRLF nao mistura LF e CRLF", (t) => {
  exigirFuncao();
  const f = fixture(raizTemporaria(t), "aceita", { decisao: "**Aceita pelo planejador em 2026-11-01.** Criterio escrito.", depois: "## Notas\n\nTexto seguinte." });
  fs.writeFileSync(f.arquivo, f.texto.replace(/\r?\n/g, "\r\n"));
  arquivarOportunidade("OP-960", { motivo: MOTIVO, papel: "planejador", raiz: f.raiz });
  const corpo = fs.readFileSync(f.arquivo, "utf8");
  assert.match(corpo, /^estado: arquivada\r$/m, "a linha de estado troca e mantem o CRLF");
  assert.ok(corpo.includes("**Arquivada pelo planejador"), "o paragrafo entra");
  assert.equal(corpo.replace(/\r\n/g, "").includes("\n"), false, "nenhum LF solto: o ato respeita o fim de linha do documento");
  assert.ok(corpo.indexOf("Criterio escrito.") < corpo.indexOf("**Arquivada pelo planejador") && corpo.indexOf("**Arquivada pelo planejador") < corpo.indexOf("## Notas"));
});

test("T-327: so aceita vira arquivada; as outras seis origens recusam nomeando a aresta e a secao, sem tocar a OP", (t) => {
  exigirFuncao();
  for (const estado of ["aberta", "em_tarefa", "sem_desfecho", "encerrada", "recusada", "arquivada"]) {
    const f = fixture(raizTemporaria(t), estado);
    assert.throws(
      () => arquivarOportunidade("OP-960", { motivo: MOTIVO, papel: "planejador", raiz: f.raiz }),
      (e) => e.message.includes(`${estado} -> arquivada`) && /FLUXO\.md secao 7/.test(e.message) && /so sai de aceita/.test(e.message),
      `${estado} -> arquivada tem de ser recusada, ate com o papel e o motivo certos`,
    );
    intacta(f, estado, estado);
  }
  const f = fixture(raizTemporaria(t), "aceita");
  assert.throws(() => arquivarOportunidade("960", { motivo: MOTIVO, papel: "planejador", raiz: f.raiz }), /--id obrigatorio/);
  assert.throws(() => arquivarOportunidade("OP-961", { motivo: MOTIVO, papel: "planejador", raiz: f.raiz }), /nao encontrada/);
  intacta(f, "aceita", "id invalido ou inexistente");
});

test("T-327: arquivar exige --papel planejador e --motivo de pelo menos 20 caracteres", (t) => {
  exigirFuncao();
  for (const papel of [undefined, null, "", "revisor-integrador", "agente-cientifico", "revisor-critico", "diretor", "Planejador", "sistema"]) {
    const f = fixture(raizTemporaria(t), "aceita");
    assert.throws(
      () => arquivarOportunidade("OP-960", { motivo: MOTIVO, papel, raiz: f.raiz }),
      (e) => /--papel planejador/.test(e.message) && (papel ? e.message.includes(`'${papel}'`) : /ausente/.test(e.message)),
      `papel ${JSON.stringify(papel)}`,
    );
    intacta(f, "aceita", `papel ${JSON.stringify(papel)}`);
  }
  for (const motivo of [undefined, null, "", "curto", "true", "a".repeat(19), `   ${"a".repeat(19)}   `]) {
    const f = fixture(raizTemporaria(t), "aceita");
    assert.throws(() => arquivarOportunidade("OP-960", { motivo, papel: "planejador", raiz: f.raiz }), /--motivo obrigatorio, minimo 20 caracteres/, `motivo ${JSON.stringify(motivo)}`);
    intacta(f, "aceita", `motivo ${JSON.stringify(motivo)}`);
  }
  // A fronteira: 20 caracteres passam, 19 nao.
  const f = fixture(raizTemporaria(t), "aceita");
  arquivarOportunidade("OP-960", { motivo: "a".repeat(20), papel: "planejador", raiz: f.raiz });
  assert.equal(estadoDe(f.arquivo), "arquivada");
});

test("T-327: arquivada e terminal: nenhum ato existente tira a OP dela", (t) => {
  exigirFuncao();
  const { aceitarOportunidade, encerrarOportunidade } = oportunidades;
  const motivo = "T-327: o estado e terminal, nenhuma aresta sai dele";
  const f = fixture(raizTemporaria(t), "arquivada");
  assert.throws(() => aceitarOportunidade("OP-960", { motivo, papel: "planejador", raiz: f.raiz }), /arquivada -> aceita nao existe/);
  assert.throws(() => encerrarOportunidade("OP-960", { motivo, artefato: "research/tarefas/T-327/outbox/resultado.md", papel: "revisor-integrador", raiz: f.raiz }), /arquivada -> encerrada nao existe/);
  intacta(f, "arquivada", "terminal");
  // E a triagem do planejador nao a devolve a fila: `triar` so serve `aberta` e `aceita` (planejar.js),
  // entao `arquivada` cai em "nao e candidato" por omissao, e o laco de recriacao de DEC-006 §2 segue fechado.
  const { triar } = require("../ferramentas/planejar.js");
  const candidata = { id: "OP-960", estado: "arquivada", oportunidade: "enunciado", morte: "criterio", tipo: "defeito" };
  assert.ok(triar(candidata, []).some((m) => /nao e candidato/.test(m)), "arquivada nao pode voltar a fila do planejador");
});

// A CLI roda a copia das ferramentas numa RAIZ TEMPORARIA: `projectRoot()` de oportunidades.js e o
// pai de `research/ferramentas`, entao `fila` escreve em `<raiz>/research/projecoes/` e nao na fila real.
function projetoTemporario(t) {
  const raiz = raizTemporaria(t, "research-t327-cli-");
  fs.mkdirSync(path.join(raiz, "research"), { recursive: true });
  fs.cpSync(FERRAMENTAS, path.join(raiz, "research", "ferramentas"), { recursive: true });
  return raiz;
}
const cli = (raiz, script, args) => spawnSync(process.execPath, [path.join(raiz, "research", "ferramentas", script), ...args], { cwd: raiz, encoding: "utf8" });

test("T-327: pela CLI, arquivar grava o ato, a fila ganha a secao Arquivadas e listar --estado arquivada acha a OP", (t) => {
  const raiz = projetoTemporario(t);
  const f = fixture(raiz, "aceita");
  fixture(raiz, "aceita", { id: "OP-961" });

  const r = cli(raiz, "oportunidades.js", ["arquivar", "--id", "OP-960", "--motivo", MOTIVO, "--papel", "planejador"]);
  assert.equal(r.status, 0, `arquivar saiu ${r.status}: ${r.stderr}${r.stdout}`);
  assert.match(r.stdout, /OP-960: aceita -> arquivada/);
  assert.equal(estadoDe(f.arquivo), "arquivada");
  assert.match(fs.readFileSync(f.log, "utf8"), /planejador \| oportunidades\.js arquivar \| reclassificacao \|/);

  // recusas pela CLI: papel ausente, motivo curto, origem errada. Saem 1 e nao tocam a OP.
  const outra = path.join(raiz, "research", "oportunidades", "OP-961-fixture.md");
  const antes = fs.readFileSync(outra, "utf8");
  for (const args of [
    ["arquivar", "--id", "OP-961", "--motivo", MOTIVO],
    ["arquivar", "--id", "OP-961", "--motivo", MOTIVO, "--papel", "revisor-integrador"],
    ["arquivar", "--id", "OP-961", "--motivo", "curto", "--papel", "planejador"],
    ["arquivar", "--id", "OP-960", "--motivo", MOTIVO, "--papel", "planejador"],
  ]) {
    const x = cli(raiz, "oportunidades.js", args);
    assert.equal(x.status, 1, `${args.join(" ")} tinha de sair 1, saiu ${x.status}: ${x.stdout}`);
    assert.match(x.stderr, /^\[OPORTUNIDADES\] /, "a recusa vem como mensagem da ferramenta e nao como uso");
    assert.equal(fs.readFileSync(outra, "utf8"), antes, `${args.join(" ")}: OP-961 nao pode mudar`);
  }

  const fila = cli(raiz, "oportunidades.js", ["fila"]);
  assert.equal(fila.status, 0, fila.stderr);
  const projecao = fs.readFileSync(path.join(raiz, "research", "projecoes", "fila-oportunidades.md"), "utf8");
  const iSecao = projecao.indexOf("## Arquivadas");
  assert.ok(iSecao >= 0, "a fila tem de ter a secao Arquivadas, senao a projecao engole o estado");
  const trecho = projecao.slice(iSecao, projecao.indexOf("## Encerradas"));
  assert.match(trecho, /\| OP-960 \| `defeito` \| arquivada \|/);
  assert.doesNotMatch(trecho, /OP-961/, "a OP que continua aceita nao entra em Arquivadas");
  assert.match(projecao.slice(projecao.indexOf("## Aceitas"), iSecao), /\| OP-961 \|/, "a OP aceita continua em Aceitas");

  const lista = cli(raiz, "oportunidades.js", ["listar", "--estado", "arquivada"]);
  assert.equal(lista.status, 0, lista.stderr);
  assert.match(lista.stdout, /OP-960 \[defeito\/arquivada\]/);
  assert.match(lista.stdout, /1 oportunidade\(s\) \(estado=arquivada\)/);
  assert.doesNotMatch(lista.stdout, /OP-961/);

  // O texto de uso nomeia o comando e o estado: quem erra o comando le onde ele esta.
  const uso = cli(raiz, "oportunidades.js", []);
  assert.match(uso.stdout, /arquivar/);
  assert.match(uso.stdout, /arquivada/);
});

test("T-327: validar.js aceita arquivada com motivo escrito em ## Decisao e reprova sem ele", (t) => {
  const problemas = (decisao, estado = "arquivada") => {
    const f = fixture(raizTemporaria(t), estado, { decisao });
    return validateResearch(f.raiz).issues.filter((i) => /OP-960/.test(i) && /arquivada|estado de oportunidade invalido|Decisao/.test(i));
  };
  // A frase real do ato: estado valido, secao com motivo.
  assert.deepEqual(
    problemas("**Arquivada pelo planejador em 2026-12-09.** o alvo foi removido; comando: git log --diff-filter=D"),
    [],
    "arquivada com motivo escrito tem de passar no validador",
  );
  // As tres formas de nao ter motivo escrito.
  for (const [rotulo, decisao] of [
    ["secao ausente", null],
    ["secao vazia", ""],
    ["so o comentario do template", PLACEHOLDER],
    ["19 caracteres", "a".repeat(19)],
    ["so comentario HTML longo", `<!-- ${"a".repeat(80)} -->`],
  ]) {
    const queixas = problemas(decisao);
    assert.ok(queixas.some((i) => /estado 'arquivada' exige motivo escrito em '## Decisao'/.test(i)), `${rotulo}: o validador tem de reprovar (queixas: ${JSON.stringify(queixas)})`);
  }
  assert.deepEqual(problemas("a".repeat(20)), [], "20 caracteres de texto real passam");
  // Controle: o guarda novo nao dispara em OP que nao esta arquivada.
  assert.deepEqual(problemas(PLACEHOLDER, "aceita"), [], "aceita com a secao do template continua passando");
});

test("T-327: o enum do schema, OPPORTUNITY_STATES e STATES andam juntos com arquivada (Par 6 de validar.js)", (t) => {
  const schema = fs.readFileSync(path.join(PROJECT_ROOT, "research", "schemas", "oportunidade.schema.md"), "utf8");
  const enumEstado = (schema.match(/^estado: <([^>]+)>/m) || [])[1] || "";
  assert.ok(enumEstado.split("|").includes("arquivada"), `o enum de estado do schema tem de listar arquivada: ${enumEstado}`);
  const raiz = raizTemporaria(t);
  fs.mkdirSync(path.join(raiz, "research", "schemas"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "schemas", "oportunidade.schema.md"), schema);
  const divergencias = validateResearch(raiz).issues.filter((i) => /^estado de oportunidade '/.test(i));
  assert.deepEqual(divergencias, [], "nenhum estado pode faltar em um dos tres lugares");
  // Controle negativo: tirar `arquivada` so do schema reabre a divergencia que o Par 6 existe para pegar.
  fs.writeFileSync(path.join(raiz, "research", "schemas", "oportunidade.schema.md"), schema.replace("|arquivada", ""));
  const pegou = validateResearch(raiz).issues.filter((i) => /^estado de oportunidade 'arquivada' ausente de: schema/.test(i));
  assert.equal(pegou.length, 1, "o Par 6 tem de acusar arquivada ausente do schema");
});

// Fixture de bloqueio no molde de `bloquearParaTeste` de operacao.test.js (OP-564).
async function bloquear(root, id, ator, oportunidade, at) {
  await createTask(root, { id, title: `Bloqueada por ${oportunidade}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o degrau das bloqueadas tratar arquivada como causa viva" });
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  await transitionTask(root, id, "bloqueada", { ator, reason: "causa medida", oportunidade, at });
}
function escreverOportunidadeMinima(dir, id, estado) {
  fs.writeFileSync(path.join(dir, `${id}-causa.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: ${estado}\n---\n`);
}

test("T-327: OP arquivada nao e causa viva de bloqueio no despertar; OP aceita continua sendo", async (t) => {
  const raiz = raizTemporaria(t), root = path.join(raiz, "research", "tarefas");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  escreverOportunidadeMinima(ops, "OP-9611", "aceita");
  escreverOportunidadeMinima(ops, "OP-9612", "arquivada");
  // A presa a OP aceita e a MAIS ANTIGA: sem o conserto a ordem a serve primeiro, e como viva.
  await bloquear(root, "T-961", "montador-961a", "OP-9611", "2026-12-01T10:00:00.000Z");
  await bloquear(root, "T-962", "montador-961b", "OP-9612", "2026-12-01T11:00:00.000Z");

  const r = await despertar({ root, ator: "diretor-961" });
  assert.equal(r.ordem.tarefa, "T-962", "a causa caida vem antes da viva, mesmo sendo a mais nova");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_da_oportunidade, "arquivada");
  assert.equal(r.ordem.bloqueio_caiu, true, "arquivada derruba a causa do bloqueio, como recusada e encerrada");
  assert.match(r.ordem.porque, /OP-9612 esta arquivada: o bloqueio caiu/);
  assert.doesNotMatch(r.ordem.porque, /tem tarefa a caminho|nao foi localizada|NADA a resolveu/, "a frase nao pode ser a de uma causa viva");

  // Quem produziu o bloqueio de T-962 nao decide o proprio reescopo: recebe a proxima, e essa tem causa viva.
  const s = await despertar({ root, ator: "montador-961b" });
  assert.equal(s.ordem.tarefa, "T-961");
  assert.equal(s.ordem.estado_da_oportunidade, "aceita");
  assert.equal(s.ordem.bloqueio_caiu, false, "OP aceita segue prendendo a tarefa");
});

test("T-327: retrospectiva trata arquivada como terminal: nao aplicado, defeito vivo por classe e deduplicacao de emitir", (t) => {
  // (a) `medirNaoAplicado`: OP nascida de retrospectiva, arquivada, nao e achado parado.
  const raiz = raizTemporaria(t);
  const ops = [
    { id: "OP-001", estado: "arquivada", origem: "retrospectiva:ja-arquivada (2026-08-12)" },
    { id: "OP-002", estado: "recusada", origem: "retrospectiva:ja-recusada (2026-08-12)" },
    { id: "OP-003", estado: "aberta", origem: "retrospectiva:ainda-aberta (2026-08-20)" },
  ];
  const r = medirNaoAplicado(ops, raiz, [], Date.parse("2026-12-09T00:00:00Z"));
  assert.deepEqual(r.itens.map((i) => i.id), ["OP-003"], "arquivada sai de 'nao aplicado' como recusada: a decisao ja foi tomada");
  assert.equal(r.total_marcadas, 3);

  // (b) `emitir`: a deduplicacao so olha OP viva; arquivada nao impede o achado novo com a mesma chave.
  const achado = { chave: "chave-de-teste", tipo: "defeito", severidade: "alta", papel_alvo: "revisor-critico", dono: "quem fecha", texto: "Fixture de T-327. Segunda frase." };
  const criar = (lista) => { const chamadas = []; const deps = { criar: (a) => { chamadas.push(a); return { id: "OP-990" }; }, listar: () => lista }; return { chamadas, resultado: emitir([achado], "2026-12-09", deps) }; };
  const doc = (estado) => [{ metadata: { id: "OP-100", estado, origem: "retrospectiva:chave-de-teste (2026-11-01)" } }];
  assert.equal(criar(doc("aberta")).chamadas.length, 0, "controle: com OP viva da mesma chave, nao emite");
  assert.equal(criar(doc("recusada")).chamadas.length, 1, "controle: recusada nao impede");
  assert.equal(criar(doc("arquivada")).chamadas.length, 1, "arquivada e decisao tomada e nao impede a emissao do achado novo");

  // (c) defeito vivo por classe, em `medir`, que le a arvore do PROJETO: roda a CLI numa raiz temporaria.
  const projeto = projetoTemporario(t);
  fs.mkdirSync(path.join(projeto, "research", "tarefas"), { recursive: true });
  fixture(projeto, "arquivada", { id: "OP-970" });
  fixture(projeto, "aberta", { id: "OP-971" });
  const x = cli(projeto, "retrospectiva.js", ["--json", "true", "--root", "research/tarefas"]);
  assert.equal(x.status, 0, `retrospectiva saiu ${x.status}: ${x.stderr}`);
  const medido = JSON.parse(x.stdout);
  assert.equal(medido.oportunidades.total, 2);
  assert.deepEqual(medido.oportunidades.por_classe, [{ classe: "regressao", n: 1 }], "so a OP aberta e defeito vivo; a arquivada sai da contagem por classe");
});

// O portao de entrega de outbox/codigo (tarefas.js) exige interface exportada e main sob `require.main === module`.
// Os testes se registram ao carregar o arquivo; o export e so para o portao e para reuso das fixtures.
if (require.main === module) { /* os testes registram-se ao carregar */ }

module.exports = { documento, fixture };
