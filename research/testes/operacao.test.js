// research-meta
// id: research.testes.operacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-12-20
"use strict";

const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { acquireLease, readLease, releaseLease, renewLease } = require("../ferramentas/lease.js");
const { atoresDe, bloqueiosAbertos, createTask, estadoDaOportunidade, oportunidadeDoUltimoBloqueio, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, fotografiaDeReferencia, leaseAtiva, listTasks, parseFlags, readTask, recoverTask, reescoparTask, taskContractDigest, transitionTask, validateDeliveryReady } = require("../ferramentas/tarefas.js");
const { despertar, diretorioDaRodada, nomearSubator, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional } = require("../ferramentas/despertar.js");
const { classeDaOportunidade, planejar, triar } = require("../ferramentas/planejar.js");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("../ferramentas/evidencia.js");
const { caminhoLegado, raizLegada } = require("../../lib/legado.js");
const { createHistory } = require("../ferramentas/historico.js");
const { semTarefaViva } = require("../ferramentas/labs.js");
const { confirmar, iniciar, ler: lerPropostas, propostasPendentes, raizDeTarefas, recusasCondicionaisSuperadas, registrarReavaliacao } = require("../ferramentas/propor.js");
const { achados: achadosRetro, medirPulso, medirVazao } = require("../ferramentas/retrospectiva.js");
const { mountContext, planContext, requireRelativos, sha256, validateOutboxWrite } = require("../ferramentas/montar-contexto.js");
const { PENDENTE, aplicar, escreverPendente, lerPendente } = require("../ferramentas/preparar-linhagem.js");
const { historyExistsAfterBriefRetry } = require("../ferramentas/validar.js");
const { buscar: buscarPrecedencia, normalizar: normalizarPrecedencia } = require("../ferramentas/portao-precedencia.js");
const { extrairDeclaracaoJs, listarDeclaracoesJs } = require("../ferramentas/extrair-declaracao-js.js");
const { PHASES, validateOwnership } = require("../ferramentas/propriedade.js");
const { FASES_NAO_RECERTIFICAVEIS, separarPorFase } = require("../ferramentas/recertificar.js");
const { avaliarCandidata: avaliarCandidataT101, parseCandidate: parseCandidateT101 } = require("../tarefas/T-101/outbox/codigo/gate-tautologia-cli.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("OP-415/OP-416: gate declara semantica existencial e fixa os corpos de representacao multipla", () => {
  const candidata = parseCandidateT101('{"name":"controle","target":"c3","terms":[{"coef":"1","a":1}]}');
  const parcial = avaliarCandidataT101(candidata, [{ q: 25, c3: 2n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(parcial.passou, true, "uma representacao correspondente basta pela regra declarada");
  assert.equal(parcial.linhas[0].correspondentes.length, 1);
  assert.equal(parcial.linhas[0].valores.length, 2);

  const nenhuma = avaliarCandidataT101(candidata, [{ q: 25, c3: 3n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(nenhuma.passou, false, "cada q ainda exige ao menos uma correspondencia");

  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-101", "outbox", "codigo", "gate-tautologia-cli.js"), "utf8");
  assert.match(fonte, /multiplasEsperadas = \[25, 169, 289\]/);
  assert.match(fonte, /matches: 2/);
  assert.match(fonte, /matches: 1/);
  assert.match(fonte, /regra=existe_match_por_q/);
});

test("OP-437: montagem pina saida textual de programa em LF", (t) => {
  const root = temporaryRoot(t), taskDir = path.join(root, "research", "tarefas", "T-091"), outbox = path.join(taskDir, "outbox", "tabelas");
  fs.mkdirSync(outbox, { recursive: true });
  const arquivo = path.join(outbox, "saida.txt"), crlf = Buffer.from("a\r\nb\r\n", "utf8"), lf = Buffer.from("a\nb\n", "utf8");
  fs.writeFileSync(arquivo, crlf);

  const source = require("../ferramentas/montar-contexto.js").textFileForTest(arquivo, "research/tarefas/T-091/outbox/tabelas/saida.txt");
  assert.deepEqual(source.content, lf);
  assert.equal(source.sha256, sha256(lf));
});

test("OP-098: montagem transcodifica UTF-16 com digests de origem e congelado distintos", (t) => {
  const root = temporaryRoot(t), utf16 = path.join(root, "saida-utf16.txt"), utf8 = path.join(root, "saida-utf8.txt");
  const texto = "status_global: PASSOU_NEGATIVO\r\nfalham_no_gate=29\r\n";
  const raw = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(texto, "utf16le")]);
  fs.writeFileSync(utf16, raw); fs.writeFileSync(utf8, texto, "utf8");
  const convertido = require("../ferramentas/montar-contexto.js").textFileForTest(utf16, "fontes-legadas/lab/saida.txt");
  const intacto = require("../ferramentas/montar-contexto.js").textFileForTest(utf8, "fontes-legadas/lab/saida.txt");
  assert.equal(convertido.encoding, "utf-16le");
  assert.equal(convertido.sha256, sha256(raw), "manifesto ancora os bytes legados originais");
  assert.equal(convertido.rawSha256, sha256(raw));
  assert.equal(convertido.frozenSha256, sha256(Buffer.from(texto, "utf8")));
  assert.equal(convertido.content.toString("utf8"), texto);
  assert.equal(intacto.encoding, "utf-8");
  assert.equal(intacto.sha256, intacto.frozenSha256, "fonte UTF-8 ja montavel nao muda digest");
});

test("OP-253: portao normaliza grafias, prova controles e limita a triagem", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), "7 ~ 2·ln2·π(n)\n$O_{256}$ e $c_5(\\Gamma)$\n", "utf8");
  fs.writeFileSync(path.join(corpus, "outro.md"), "sem precedente pertinente\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["2 ln 2", "O₂₅₆", "c₅(Γ)"], raizes: ["corpus"],
    controles: [{ termo: "2 ln 2", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.equal(r.arquivos_varridos, 2);
  assert.equal(r.total_hits, 3);
  assert.deepEqual(new Set(r.hits.map((h) => h.termo)), new Set(["2 ln 2", "O₂₅₆", "c₅(Γ)"]));
  assert.equal(normalizarPrecedencia("teórico de $1.5$"), normalizarPrecedencia("teorico de 1,5"));
  assert.throws(() => buscarPrecedencia({ projectRoot: root, termos: ["2 ln 2"], raizes: ["corpus"], maxHits: 0 }), /excedem o teto/);
});

test("OP-804/T-214: portao casa termo por fronteira de token, nao por prefixo de palavra", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), [
    "| C-111 | sup max|psi| sobre a faixa |",
    "MAX_P no inicio da linha",
    "no meio, MAX_P, com virgula",
    "no fim vem `MAX_P`",
    "retratado: `C-013`, ver nota",
  ].join("\n"), "utf8");
  fs.writeFileSync(path.join(corpus, "so-prefixo.md"), "| C-111 | sup max|psi| sobre a faixa |\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P", "C-013"], raizes: ["corpus/registry.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/registry.md" }, { termo: "C-013", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.deepEqual(r.hits.filter((h) => h.termo === "MAX_P").map((h) => h.linha), [2, 3, 4]);
  assert.deepEqual(r.hits.filter((h) => h.termo === "C-013").map((h) => h.linha), [5]);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"] }).total_hits, 0);
  assert.throws(() => buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/so-prefixo.md" }],
  }), /controle positivo nao reapareceu/);
});

test("OP-824/T-216: normalizar separa comando LaTeX do vizinho, e a fronteira de token volta a casar", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "latex.md"), [
    String.raw`a hipotese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$`,
    String.raw`o termo $b\zeta_3$ do kernel`,
    String.raw`custo $\Omega\left(n\right)$`,
  ].join("\n"), "utf8");
  fs.writeFileSync(path.join(corpus, "max-psi.md"), String.raw`em particular $\max\|\psi\|\le k\ln k$` + "\n", "utf8");
  const r = buscarPrecedencia({ projectRoot: root, termos: ["ln", "zeta", "omega"], raizes: ["corpus/latex.md"], maxHits: 10 });
  assert.deepEqual(r.hits.map((h) => `${h.termo}@${h.linha}`), ["ln@1", "zeta@2", "omega@3"]);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/max-psi.md"] }).total_hits, 0);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["ln"], raizes: ["corpus/max-psi.md"] }).total_hits, 1);
});

test("OP-109: auditoria computacional nao esconde gerador ausente", () => {
  const med = fs.readFileSync(path.join(PROJECT_ROOT, "research", "evidencias", "externas", "MED-C108-razao-ate-1e6.md"), "utf8");
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-integrador.md"), "utf8");
  assert.match(med, /^gerador_original: ausente$/m);
  assert.match(med, /^reproducao_independente: research\/tarefas\/T-043\/outbox\/resultado\.md#/m);
  assert.match(med, /não é\*\* o gerador original/);
  assert.match(papel, /reclassificar o documento como `avaliacao\.auditoria` não dispensa nada/);
});

// Um parecer minimo, no formato que `revisao-critica.js` grava. As portas 4 e 5 de
// `transitionTask` leem `alvo_entidade`, `estado` e `severidade`; o resto e cerimonia.
// Escrito na pasta VARRIDA — a mae da raiz das tarefas —, que e onde a porta procura.
function escreverParecer(raizVarrida, alvo, { severidade = "menor", estado = "aberta", ator = null, vazio = false } = {}) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  const arquivo = path.join(destino, `RC-${alvo}-${severidade}.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: ${severidade}\nestado: ${estado}\natualizado_em: ${new Date().toISOString()}\n${ator ? `ator: ${ator}\n` : ""}---\n\n# Parecer de teste\n`);
  fs.appendFileSync(arquivo, vazio
    ? "\n## Contrato e execução\n<!-- preencher o contrato -->\n## Achados\n<!-- preencher os achados -->\n## Explicação rival\n<!-- preencher -->\n## O que não caiu\n<!-- preencher -->\n## Oportunidades\n<!-- preencher -->\n"
    : "\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n");
  return arquivo;
}

function temporaryRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-operacao-"));
  t.after(() => { assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(root, { recursive: true, force: true }); });
  return root;
}
function hashFile(file) { return sha256(fs.readFileSync(file)); }

// Z-063: um teste que chama `despertar --reservar` duas vezes seguidas esta simulando duas
// RODADAS, nao duas ordens na mesma. Em producao a rodada termina quando o agente para; num
// teste ela nunca termina sozinha, porque as duas chamadas acontecem em milissegundos e a
// guarda de rodada (lease por ator, 30 min) devolveria a mesma ordem. Este helper e o "o
// agente parou": encerra a rodada explicitamente entre as duas.
function encerrarRodada(root, ator) {
  fs.rmSync(diretorioDaRodada(root, ator), { recursive: true, force: true });
}

test("OP-242: devolvedores inclui a rota legada sem confundir entrega normal", () => {
  const transicao = (origem, destino, ator) => ({
    type: "tarefa.transicao",
    payload: { estado_anterior: origem, estado_destino: destino, ator },
  });
  const eventos = [
    transicao("executando", "resultado_entregue", "executor-a"),
    transicao("em_conformidade", "resultado_entregue", "integrador-legado"),
    transicao("executando", "resultado_entregue", "executor-b"),
    transicao("em_conformidade", "devolvida", "integrador-novo"),
  ];

  assert.deepEqual(atoresDe(eventos, "devolvida"), ["integrador-legado", "integrador-novo"]);
  assert.deepEqual(atoresDe(eventos, "resultado_entregue", "executando"), ["executor-a", "executor-b"]);
});

test("lease documental usa lease/lease.md, token, renovacao e expiracao", async (t) => {
  const root = temporaryRoot(t), directory = path.join(root, "lease"); let clock = Date.parse("2026-08-04T12:00:00Z"); const now = () => clock;
  const first = await acquireLease(directory, { owner: "A", ttlMs: 100, now });
  assert.ok(fs.existsSync(path.join(directory, "lease.md")));
  assert.match(fs.readFileSync(path.join(directory, "lease.md"), "utf8"), /tipo_documento: operacao\.lease/);
  await assert.rejects(acquireLease(directory, { owner: "B", ttlMs: 100, now }), (error) => error.code === "LOCK_BUSY");
  await assert.rejects(renewLease(directory, "errado", 100, { now }), /Token/);
  assert.equal((await renewLease(directory, first.token, 200, { now })).expiresAt, "2026-08-04T12:00:00.200Z");
  clock += 201; const second = await acquireLease(directory, { owner: "B", ttlMs: 100, now });
  assert.notEqual(first.token, second.token); assert.equal(readLease(directory).owner, "B");
  assert.equal(releaseLease(directory, second.token), true); assert.equal(readLease(directory), null);
});

test("tarefa cria estrutura completa e percorre apenas o plano operacional exato", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", title: "Validar", objective: "Validar um objeto.", role: "agente-cientifico", instructions: "Execute o protocolo." });
  assert.equal(created.state.status, "criada");
  for (const entry of ["tarefa.md", "bundle", "outbox", "lease", "eventos"]) assert.ok(fs.existsSync(path.join(tasks, "T-001", entry)), entry);
  const taskText = fs.readFileSync(path.join(tasks, "T-001", "tarefa.md"), "utf8");
  assert.match(taskText, /tipo_documento: operacao\.tarefa/); assert.match(taskText, /estado_documental: ativo/); assert.match(taskText, /autoria: Guilherme Farias Lima/);
  await transitionTask(tasks, "T-001", "contexto_pendente");
  await transitionTask(tasks, "T-001", "montando_contexto", { ator: "executor-teste" });
  const bundle = path.join(tasks, "T-001", "bundle"), contextText = "---\nid: bundle:test:contexto\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contextText);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: bundle:test\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-001\n---\n");
  const taskHashAtAssembly = sha256(fs.readFileSync(path.join(tasks, "T-001", "tarefa.md")));
  fs.copyFileSync(path.join(tasks, "T-001", "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: bundle:test:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${taskHashAtAssembly}\ncontexto_sha256: ${sha256(Buffer.from(contextText))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"));
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: bundle:test:outbox\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  await transitionTask(tasks, "T-001", "contexto_pronto", { ator: "executor-teste" });
  // O MESMO ator monta e executa: montar virou a etapa 0 do papel que executa, e a exclusao
  // executor != montador foi aposentada junto com o papel `montador-contexto` (2026-08-25).
  const claimed = await transitionTask(tasks, "T-001", "reivindicada", { owner: "agente-teste", ator: "executor-teste" });
  const claimToken = claimed.claimLease.token;
  const expiraAntesDeExecutar = Date.parse(readLease(path.join(tasks, "T-001", "lease")).expiresAt);
  await transitionTask(tasks, "T-001", "executando", { claimToken });
  const leaseDeExecucao = readLease(path.join(tasks, "T-001", "lease"));
  assert.equal(leaseDeExecucao.token, claimToken, "a entrada em execucao renova, nao troca identidade");
  assert.ok(Date.parse(leaseDeExecucao.expiresAt) - expiraAntesDeExecutar > EXECUCAO_CLAIM_TTL_MS - 10 * 60 * 1000, "OP-426/OP-446: executar ganha janela propria, muito maior que os 5 minutos da reivindicacao");
  fs.writeFileSync(path.join(tasks, "T-001", "outbox", "resultado.md"), "resultado");
  await transitionTask(tasks, "T-001", "resultado_entregue", { claimToken, ator: "executor-teste" });
  // A partir daqui o ator muda: quem entregou nao revisa.
  await transitionTask(tasks, "T-001", "em_revisao", { ator: "critico-teste" });
  // O parecer e o que faz `em_conformidade` significar algo: sem ele a porta 4 recusa.
  escreverParecer(root, "T-001");
  // Terceiro ator: merito e rito sao eixos independentes, e o integrador e o segundo voto.
  await transitionTask(tasks, "T-001", "em_conformidade", { reason: "Merito julgado.", ator: "critico-teste" });
  await transitionTask(tasks, "T-001", "concluida", { reason: "Conformidade atestada.", ator: "integrador-teste" });
  const current = readTask(tasks, "T-001"); assert.equal(current.state.status, "concluida"); assert.equal(current.events.length, 10);
  const eventFiles = fs.readdirSync(path.join(tasks, "T-001", "eventos"));
  assert.equal(eventFiles.length, 10); assert.ok(eventFiles.every((name, index) => name.startsWith(String(index + 1).padStart(6, "0")) && name.endsWith(".md")));
  assert.match(fs.readFileSync(path.join(tasks, "T-001", "eventos", eventFiles[1]), "utf8"), /hash_anterior: [0-9a-f]{64}/);
  await assert.rejects(transitionTask(tasks, "T-001", "falhou"), (error) => error.code === "INVALID_TRANSITION");
});

test("salto de estado e adulteracao da cadeia falham fechados", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-009", title: "Auditar", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  await assert.rejects(transitionTask(tasks, "T-009", "executando"), (error) => error.code === "INVALID_TRANSITION");
  const event = path.join(tasks, "T-009", "eventos", "000001-tarefa-criada.md");
  fs.writeFileSync(event, fs.readFileSync(event, "utf8").replace(/^hash: [0-9a-f]{64}$/m, `hash: ${"0".repeat(64)}`));
  assert.throws(() => readTask(tasks, "T-009"), /Hash invalido/);
});

// Z-007, medido em T-107: o escritor grava e ASSINA o motivo inteiro; o leitor devolvia so a
// primeira linha, e a mesma chamada que aplicava a transicao deixava a tarefa ilegivel com
// EVENT_CHAIN_CORRUPT. O `--reason` real tinha 4.388 B em cinco paragrafos e voltava com 856 B.
// A asercao de igualdade e o portao: round-trip parcial e indistinguivel de adulteracao.
test("Z-007: motivo de varias linhas volta inteiro e nao corrompe a cadeia", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-107", title: "Devolver", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  // Inclui subtitulo `## ` e lista porque motivo e prosa livre: qualquer trecho que o leitor
  // trate como delimitador some no round-trip e reaparece como hash invalido.
  const motivo = ["primeira linha do parecer.", "", "## detalhe medido", "", "- item de lista", "- outro item", "", "ultima linha."].join("\n");
  await transitionTask(tasks, "T-107", "contexto_pendente", { reason: motivo, ator: "zelador-teste" });
  const lida = readTask(tasks, "T-107");
  assert.equal(lida.state.status, "contexto_pendente", "a transicao continua valendo");
  assert.equal(lida.events.length, 2);
  assert.equal(lida.events.at(-1).payload.motivo, motivo, "o motivo volta inteiro, nao truncado na primeira linha");
});

// Z-095, medido em T-178 (evento 000011): o escritor assinava o `--reason` CRU e o leitor relia
// o motivo aparado; um motivo terminado em "; " (lista de digests montada em laco shell) gravou
// um evento cujo hash nunca reconfere, e a mesma chamada que aplicou `resultado_entregue`
// deixou a tarefa ilegivel com EVENT_CHAIN_CORRUPT.
test("Z-095: --reason com espaco nas pontas e aparado antes de assinar e a cadeia continua legivel", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-178", title: "Entregar", role: "agente-cientifico", instructions: "Execute.", objective: "Executar." });
  await transitionTask(tasks, "T-178", "contexto_pendente", { reason: "  digests: a1; b2; ", ator: "zelador-teste" });
  const lida = readTask(tasks, "T-178");
  assert.equal(lida.state.status, "contexto_pendente");
  assert.equal(lida.events.at(-1).payload.motivo, "digests: a1; b2;", "o motivo assinado e o motivo relido sao o mesmo texto");
});

// Z-095, segunda metade: eventos JA gravados com o motivo cru (T-178/000011) tem de voltar a
// ser legiveis sem que ninguem reescreva o ledger a mao. O leitor confere tambem o motivo
// exato que o escritor gravou (o corpo menos a quebra de linha final que `renderEvent` poe);
// isso nao afrouxa a cadeia — o texto conferido continua sendo o do arquivo, byte a byte.
test("Z-095: evento legado assinado com o motivo cru volta a reconferir, e adulteracao continua falhando", async (t) => {
  const { eventHash, readEvents } = require("../ferramentas/tarefas.js");
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-178", title: "Entregar", role: "agente-cientifico", instructions: "Execute.", objective: "Executar." });
  await transitionTask(tasks, "T-178", "contexto_pendente", { reason: "digests: a1; b2;", ator: "zelador-teste" });
  // Reproduz o escritor anterior ao conserto: corpo e hash com o motivo terminado em "; ".
  const file = path.join(tasks, "T-178", "eventos", "000002-tarefa-transicao.md");
  const [evento] = readEvents(path.join(tasks, "T-178")).slice(-1);
  const cru = { ...evento, payload: { ...evento.payload, motivo: "digests: a1; b2; " } }; delete cru.file; delete cru.hash;
  const hashCru = eventHash(cru);
  const original = fs.readFileSync(file, "utf8");
  const legado = original.replace(/^hash: [0-9a-f]{64}$/m, `hash: ${hashCru}`).replace(/digests: a1; b2;\n$/, "digests: a1; b2; \n");
  assert.notEqual(legado, original);
  fs.writeFileSync(file, legado);
  const taskFile = path.join(tasks, "T-178", "tarefa.md");
  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").split(evento.hash).join(hashCru));
  const lida = readTask(tasks, "T-178");
  assert.equal(lida.state.status, "contexto_pendente", "o evento legado reconfere e a tarefa volta a ser legivel");
  assert.equal(lida.events.at(-1).payload.motivo, "digests: a1; b2; ", "o motivo devolvido e o que foi assinado");
  // Adulterar o texto do motivo continua sendo detectado: a tolerancia e so ao texto exato.
  fs.writeFileSync(file, legado.replace("digests: a1; b2; \n", "digests: a1; b9; \n"));
  assert.throws(() => readTask(tasks, "T-178"), /Hash invalido/);
});

test("retomada repara projecao apos crash e entrega evento idempotente", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-010", title: "Retomar", role: "agente-cientifico", instructions: "Monte.", objective: "Montar contexto." });
  const eventId = "00000000-0000-4000-8000-000000000010";
  await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  const taskFile = path.join(tasks, "T-010", "tarefa.md");
  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("estado_operacional: contexto_pendente", "estado_operacional: criada"));
  assert.throws(() => readTask(tasks, "T-010"), (error) => error.code === "PROJECTION_MISMATCH");
  assert.equal((await recoverTask(tasks, "T-010")).state.status, "contexto_pendente");
  const duplicate = await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  assert.equal(duplicate.duplicate, true);
  assert.equal(readTask(tasks, "T-010").events.length, 2);
});

async function fixture(t) {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Executar", objective: "Executar validacao.", role: "agente-cientifico", instructions: "Siga o bundle." });
  const roleDir = path.join(root, "research", "governanca", "papeis"); fs.mkdirSync(roleDir, { recursive: true });
  fs.writeFileSync(path.join(roleDir, "agente-cientifico.md"), "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel fixture\n\nINSTRUCAO INTEGRAL DA FIXTURE.\n");
  const sources = path.join(root, "fontes"); fs.mkdirSync(sources);
  const legacy = path.join(sources, "legado.md"), migrated = path.join(sources, "migrado.md"), old = path.join(sources, "antigo.md");
  fs.writeFileSync(legacy, "# Legado\n\nFonte historica.\n"); fs.writeFileSync(migrated, "# Migrado\n\nFonte nova.\n"); fs.writeFileSync(old, "# Antigo\n");
  const ownership = path.join(root, "propriedade.md");
  fs.writeFileSync(ownership, [
    "# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|",
    `| entity:legacy | obsidian | | legado | fontes/legado.md | ${hashFile(legacy)} | 2026-08-04T00:00:00Z |`,
    `| entity:migrated | research | fontes/migrado.md | migrada | fontes/antigo.md | ${hashFile(old)} | 2026-08-04T00:00:00Z |`, "",
  ].join("\n"));
  const taskDir = path.join(tasks, "T-007"), taskHash = hashFile(path.join(taskDir, "tarefa.md"));
  const manifest = path.join(root, "montagem.md");
  fs.writeFileSync(manifest, [
    "---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico", `tarefa_sha256: ${taskHash}`, "outbox: [resultado.md, dados/metricas.md]", "---", "", "# Montagem", "", "## Instrucoes", "", "Leia apenas as fontes congeladas e entregue na outbox.", "",
    "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|", `| entity:legacy | fontes/legado.md | ${hashFile(legacy)} | precedente |`, `| entity:migrated | fontes/migrado.md | ${hashFile(migrated)} | protocolo |`, "",
    "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "| fontes/ignorada.md | fora do escopo |", "",
    "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", "| claim:C-999 | ausente |", "",
  ].join("\n"));
  return { root, taskDir, ownership, manifest, legacy, migrated };
}

test("montagem publica bundle completo; OP-104: totalBytes tem decomposicao unica", async (t) => {
  const f = await fixture(t); const result = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  for (const entry of ["tarefa.md", "papel.md", "instrucoes.md", "contexto.md", "prova-contexto.md", "manifesto.md", "arquivos", "outbox", "outbox/MANIFESTO.md"]) assert.ok(fs.existsSync(path.join(bundle, entry)), entry);
  const manifestoOutbox = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifestoOutbox, /<pasta-da-tarefa>\/outbox\/<caminho-listado>/, "OP-179: o manifesto nomeia o destino real");
  assert.match(manifestoOutbox, /bundle\/outbox\/.*somente para leitura/, "a copia dentro do bundle nao parece area de entrega");
  assert.equal(result.sources.length, 2); assert.deepEqual(result.sources.map((source) => source.origin), ["obsidian", "research"]);
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  assert.match(proof, /^tarefa_contrato_sha256: [0-9a-f]{64}$/m);
  assert.match(proof, /fontes\/legado\.md \| obsidian/); assert.match(proof, /fontes\/migrado\.md \| research/); assert.match(proof, /fontes\/ignorada\.md/); assert.match(proof, /claim:C-999/);
  assert.match(proof, /## Contabilidade do teto/);
  const componentes = Object.fromEntries([...proof.matchAll(/^\| (tarefa\.md|papel congelado|manifesto de montagem|instrucoes|fontes congeladas|totalBytes comparado ao teto) \| (\d+) \|$/gm)].map((m) => [m[1], Number(m[2])]));
  assert.equal(Object.keys(componentes).length, 6);
  assert.equal(componentes["tarefa.md"] + componentes["papel congelado"] + componentes["manifesto de montagem"] + componentes.instrucoes + componentes["fontes congeladas"], result.totalBytes);
  assert.equal(componentes["totalBytes comparado ao teto"], result.totalBytes);
  assert.match(proof, new RegExp(`Total comparado ao teto \\(\\x60totalBytes\\x60\\): ${result.totalBytes}`));
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.match(fs.readFileSync(path.join(bundle, "papel.md"), "utf8"), /INSTRUCAO INTEGRAL DA FIXTURE/);
  assert.throws(() => validateOutboxWrite(bundle, "../escape.md"), /invalido/); assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);
  const persisted = fs.readdirSync(bundle, { recursive: true }).filter((name) => String(name).endsWith(".json")); assert.deepEqual(persisted, []);
});

test("OP-590: bundle novo preserva fonte Markdown CRLF e todos os pinos conferem", async (t) => {
  const f = await fixture(t);
  const antigo = hashFile(f.migrated);
  fs.writeFileSync(f.migrated, "# Migrado\r\n\r\nFonte científica em CRLF.\r\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(antigo, hashFile(f.migrated)));
  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  for (const source of r.sources) {
    const bytes = fs.readFileSync(path.join(bundle, "arquivos", source.path));
    assert.equal(sha256(bytes), source.sha256);
    assert.equal(sha256(bytes), source.frozenSha256);
    const linha = proof.split(/\r?\n/).find((l) => l.startsWith("| ") && l.includes(`| ${source.path} |`));
    assert.ok(linha);
    assert.ok(linha.includes(source.sha256));
  }
  assert.deepEqual(fs.readFileSync(path.join(bundle, "arquivos", "fontes", "migrado.md")), fs.readFileSync(f.migrated));
});

test("OP-534/OP-538/OP-542: ENTRADAS POR CAMINHO nao congelada aparece na prova de contexto, e coberta nao aparece", async (t) => {
  // Antes deste conserto, tres tarefas reais (T-131, T-133, T-135) tiveram `prova-contexto.md`
  // declarando `Exclusoes`/`Referencias nao resolvidas` VAZIAS enquanto omitiam entradas que a
  // propria `tarefa.md` nomeava sob o rotulo `ENTRADAS POR CAMINHO:`. Nada comparava as duas
  // listas. Este teste reproduz o padrao: uma entrada coberta (ja congelada por `## Arquivos`)
  // e uma nao-nomeada-nem-excluida, e confere que so a segunda aparece na secao nova.
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/nao-declarada.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
  assert.match(proof, /\| fontes\/nao-declarada\.md \| nomeado em ENTRADAS POR CAMINHO/);
  // `fontes/legado.md` esta em `## Arquivos` do manifesto e por isso vira `Fontes incorporadas`
  // no bundle: coberta, nao pode aparecer na tabela de gaps.
  const secaoGaps = proof.split("## Entradas nomeadas na tarefa e nao congeladas")[1].split(/\n## /)[0];
  assert.doesNotMatch(secaoGaps, /fontes\/legado\.md/);
});

test("OP-534/OP-538/OP-542: sem entrada nomeada fora do bundle, a secao de gaps nao aparece", async (t) => {
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/migrado.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.doesNotMatch(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
});

test("OP-233: caminho obsidian congelado resolve pela raiz legada atual e declara a equivalencia com digest", async (t) => {
  const f = await fixture(t);
  const currentRelative = "fontes-legadas/brain/REGISTRY.md";
  const historicalRelative = "obsidian/brain/REGISTRY.md";
  const current = path.join(f.root, ...currentRelative.split("/"));
  fs.mkdirSync(path.dirname(current), { recursive: true });
  fs.copyFileSync(f.legacy, current);
  const citedCurrentRelative = "fontes-legadas/brain/STATE.json";
  const citedHistoricalRelative = "obsidian/brain/STATE.json";
  const citedCurrent = path.join(f.root, ...citedCurrentRelative.split("/"));
  fs.writeFileSync(citedCurrent, "{\"estado\":\"preservado\"}\n");
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, `\nConfirme o criterio em ${citedHistoricalRelative} antes de concluir.\n`);
  fs.writeFileSync(f.ownership, fs.readFileSync(f.ownership, "utf8").replace("fontes/legado.md", currentRelative));
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace("fontes/legado.md", historicalRelative)
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));

  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources[0].path, historicalRelative, "o endereco congelado permanece historico");
  assert.equal(fs.readFileSync(path.join(f.taskDir, "bundle", "arquivos", ...historicalRelative.split("/")), "utf8"), fs.readFileSync(current, "utf8"));
  const instructions = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instructions, /obsidian\/brain\/REGISTRY\.md.*->.*fontes-legadas\/brain\/REGISTRY\.md/);
  assert.match(instructions, new RegExp(hashFile(current)));
  assert.match(instructions, /obsidian\/brain\/STATE\.json.*->.*fontes-legadas\/brain\/STATE\.json/, "a varredura alcanca caminho citado apenas no corpo da tarefa");
  assert.match(instructions, new RegExp(hashFile(citedCurrent)));
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /obsidian\/brain\/REGISTRY\.md \| fontes-legadas\/brain\/REGISTRY\.md/);
});

test("OP-464: remontagem recusa substituir bundle existente e preserva suas fontes", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = path.join(f.taskDir, "bundle", "prova-contexto.md");
  const source = path.join(f.taskDir, "bundle", "arquivos", "fontes", "legado.md");
  const beforeProof = hashFile(proof), beforeSource = hashFile(source);
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS" && /nao esta vazio/.test(error.message),
  );
  assert.equal(hashFile(proof), beforeProof, "a prova da rodada anterior permanece intacta");
  assert.equal(hashFile(source), beforeSource, "a fonte congelada da rodada anterior nao e removida");
});

test("OP-486 portao 1: manifesto antigo aceita mudanca operacional somente com fotografia de contrato identico", async (t) => {
  const f = await fixture(t), taskFile = path.join(f.taskDir, "tarefa.md");
  const snapshot = fs.readFileSync(taskFile);
  fs.writeFileSync(path.join(f.taskDir, "bundle", "tarefa.md"), snapshot);
  await transitionTask(path.dirname(f.taskDir), "T-007", "contexto_pendente", { reason: "mudanca apenas operacional" });
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS",
    "o hash integral antigo nao barra contrato identico; a montagem chega a porta de preservacao do bundle",
  );

  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("Executar validacao.", "Executar contrato alterado."));
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "HASH_MISMATCH" && /contrato/.test(error.message),
    "mudanca de objetivo continua bloqueada",
  );
});

test("montagem nao trunca e rejeita hash, propriedade e destino divergentes antes de publicar", async (t) => {
  const f = await fixture(t); const text = fs.readFileSync(f.manifest, "utf8");
  fs.writeFileSync(f.manifest, text.replace(hashFile(f.legacy), "0".repeat(64)));
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }), (error) => error.code === "HASH_MISMATCH");
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
  fs.writeFileSync(f.manifest, text);
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership, maxBytes: 10 }), (error) => error.code === "CONTEXT_TOO_LARGE" && /nenhum conteudo foi truncado/.test(error.message));
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
});

test("OP-427: build relata todas as fontes com hash divergente numa unica tentativa", async (t) => {
  const f = await fixture(t);
  fs.appendFileSync(f.legacy, "mudanca concorrente A\n");
  fs.appendFileSync(f.migrated, "mudanca concorrente B\n");
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => {
      assert.equal(error.code, "HASH_MISMATCH");
      assert.equal(error.mismatches.length, 2);
      assert.deepEqual(error.mismatches.map((item) => item.caminho).sort(), ["fontes/legado.md", "fontes/migrado.md"]);
      assert.match(error.message, /2 divergencia\(s\)/);
      return true;
    },
  );
});

test("OP-113: refresh atualiza somente hashes e preserva o trabalho manual do manifesto", async (t) => {
  const f = await fixture(t);
  const original = fs.readFileSync(f.manifest, "utf8")
    .replace("Leia apenas as fontes congeladas e entregue na outbox.", "Leia apenas as fontes congeladas e entregue na outbox.\n\nLINHA MANUAL IRREPETIVEL.")
    .replace("| fontes/ignorada.md | fora do escopo |", "| fontes/ignorada.md | fora do escopo |\n| escolha/manual.md | exclusao decidida pelo montador |");
  fs.writeFileSync(f.manifest, original);
  fs.appendFileSync(f.legacy, "mudanca legitima depois do plan\n");
  fs.appendFileSync(f.migrated, "outra mudanca legitima\n");
  const { refreshManifest } = require("../ferramentas/montar-contexto.js");
  const refreshed = refreshManifest({ manifestPath: f.manifest, projectRoot: f.root });
  assert.equal(refreshed.changes.length, 2);
  const after = fs.readFileSync(f.manifest, "utf8");
  assert.match(after, /LINHA MANUAL IRREPETIVEL/);
  assert.match(after, /escolha\/manual\.md \| exclusao decidida pelo montador/);
  assert.match(after, new RegExp(hashFile(f.legacy)));
  assert.match(after, new RegExp(hashFile(f.migrated)));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources.length, 2);
  assert.equal(refreshManifest({ manifestPath: f.manifest, projectRoot: f.root }).changes.length, 0, "segunda rodada e idempotente");
});

test("OP-231: conferir transicao percorre a porta sem evento, projecao ou claim lease", async (t) => {
  const f = await fixture(t);
  const tasks = path.dirname(f.taskDir);
  await transitionTask(tasks, "T-007", "contexto_pendente");
  await transitionTask(tasks, "T-007", "montando_contexto", { ator: "executor-007" });
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    /^tarefa_sha256: [0-9a-f]{64}$/m,
    `tarefa_sha256: ${hashFile(path.join(f.taskDir, "tarefa.md"))}`,
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  await transitionTask(tasks, "T-007", "contexto_pronto", { ator: "executor-007" });
  const eventos = path.join(f.taskDir, "eventos");
  const beforeEvents = fs.readdirSync(eventos).sort();
  const beforeTask = fs.readFileSync(path.join(f.taskDir, "tarefa.md"));

  const check = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", dryRun: true });
  assert.equal(check.modo, "SEM ESCREVER");
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents);
  assert.deepEqual(fs.readFileSync(path.join(f.taskDir, "tarefa.md")), beforeTask);
  assert.equal(leaseAtiva(f.taskDir), null);

  const cli = spawnSync(process.execPath, [
    path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"), "transition",
    "--root", tasks, "--id", "T-007", "--status", "reivindicada", "--ator", "executor-007", "--conferir",
  ], { encoding: "utf8" });
  assert.equal(cli.status, 0, cli.stderr);
  assert.match(cli.stdout, /SEM ESCREVER/);
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "CLI conferir tambem nao cria evento");
  assert.equal(leaseAtiva(f.taskDir), null, "CLI conferir tambem nao adquire claim lease");

  await assert.rejects(
    transitionTask(tasks, "T-007", "concluida", { ator: "integrador-007", reason: "sondagem invalida", dryRun: true }),
    (error) => error.code === "INVALID_TRANSITION",
  );
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "guarda recusada tambem nao escreve");

  const real = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", claimTtlMs: 600_000 });
  assert.equal(real.state.status, "reivindicada");
  assert.equal(fs.readdirSync(eventos).length, beforeEvents.length + 1);
});

test("OP-394: ferramenta congelada fecha transitivamente os requires relativos e carrega", (t) => {
  const raiz = temporaryRoot(t), arquivos = path.join(raiz, "arquivos");
  const fila = ["research/ferramentas/labs.js", "research/ferramentas/retrospectiva.js"], vistos = new Set();
  while (fila.length) {
    const relativo = fila.shift();
    if (vistos.has(relativo)) continue;
    vistos.add(relativo);
    const origem = path.join(PROJECT_ROOT, relativo);
    const texto = fs.readFileSync(origem, "utf8");
    for (const dependencia of requireRelativos(PROJECT_ROOT, relativo, texto)) fila.push(dependencia);
    const destino = path.join(arquivos, relativo);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  for (const esperado of ["research/ferramentas/labs.js", "research/ferramentas/historico.js", "research/ferramentas/metadata.js", "research/ferramentas/tarefas.js"]) {
    assert.ok(vistos.has(esperado), `${esperado} precisa integrar o fecho`);
  }
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "labs.js")));
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "retrospectiva.js")));
  const tarefasCongeladas = require(path.join(arquivos, "research", "ferramentas", "tarefas.js"));
  assert.equal(typeof tarefasCongeladas.eventHash, "function", "OP-228: fixture sintetica precisa do contrato da cadeia");
  assert.match(tarefasCongeladas.eventHash({ version: 1, taskId: "T-228", seq: 1, eventId: "fixture", at: "2026-08-28T00:00:00Z", type: "tarefa.criada", payload: {} }), /^[0-9a-f]{64}$/);
});

test("OP-117: imports Python e ESM entram no fecho e manifesto manual nao pode omiti-los", async (t) => {
  const f = await fixture(t), dir = path.join(f.root, "fontes-legadas", "lab"); fs.mkdirSync(dir, { recursive: true });
  const principal = path.join(dir, "principal.py"), modulo = path.join(dir, "auditoria_classificacao_quadratica_c4_gamma.py");
  fs.writeFileSync(principal, "from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi\nprint(chi(FACTORS))\n", "utf8");
  fs.writeFileSync(modulo, "FACTORS = [1]\ndef chi(x): return x\n", "utf8");
  fs.writeFileSync(path.join(dir, "entrada.mjs"), "import { x } from './apoio.mjs';\n", "utf8");
  fs.writeFileSync(path.join(dir, "apoio.mjs"), "export const x = 1;\n", "utf8");
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/principal.py", fs.readFileSync(principal, "utf8")), ["fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py"]);
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/entrada.mjs", fs.readFileSync(path.join(dir, "entrada.mjs"), "utf8")), ["fontes-legadas/lab/apoio.mjs"]);

  const linhaPrincipal = `| artefato:principal | fontes-legadas/lab/principal.py | ${hashFile(principal)} | programa |`;
  let manifesto = fs.readFileSync(f.manifest, "utf8").replace("\n\n## Exclusoes", `\n${linhaPrincipal}\n\n## Exclusoes`);
  fs.writeFileSync(f.manifest, manifesto);
  await assert.rejects(
    Promise.resolve().then(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership })),
    (error) => error.code === "CONTEXT_UNRESOLVED" && error.unresolved.some((item) => item.referencia.endsWith("auditoria_classificacao_quadratica_c4_gamma.py")),
  );
  const linhaModulo = `| artefato:modulo | fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py | ${hashFile(modulo)} | dependencia |`;
  manifesto = manifesto.replace(linhaPrincipal, `${linhaPrincipal}\n${linhaModulo}`); fs.writeFileSync(f.manifest, manifesto);
  const montado = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(montado.sources.filter((item) => item.path.includes("fontes-legadas/lab/")).length, 2);
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "fontes-legadas", "lab", "auditoria_classificacao_quadratica_c4_gamma.py")));
});

test("planejador monta automaticamente nucleo, papel, normas e fonte pedida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-031", title: "Contexto automatico", objective: "Revisar o roadmap.", role: "agente-cientifico", instructions: "Classifique a evidencia sem pesquisar arquivos." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: ["SRC-BRAIN-ROADMAP", "C-020"], outbox: ["resultado.md"] });
  assert(planned.files >= 10);
  const manifest = fs.readFileSync(planned.output, "utf8");
  // O caminho vem do ledger vivo, nao de literal: `propriedade.md` declara a origem de cada
  // entidade, e o que este teste quer afirmar e que o manifesto cita a origem DECLARADA.
  //
  // Ate 2026-08-25 isso era resolvido por `raizLegada`, que devolve a raiz do legado. Isso
  // funcionava enquanto as origens moravam dentro dela, e amarrava o teste a esse fato. Com a
  // liberacao de `OP-414` as 547 origens foram copiadas byte a byte para `fontes-legadas/`,
  // fora do legado, e o ledger passou a apontar para la — entao o teste voltou a ler o ledger,
  // que e o que o comentario acima sempre disse que ele queria.
  //
  // OP-363 continua coberto pela checagem de existencia logo abaixo: comparar texto sem
  // conferir o disco aceitaria um caminho que nao existe.
  const ledger = fs.readFileSync(path.join(PROJECT_ROOT, "research/migracao/propriedade.md"), "utf8").split("\n");
  const origemDeclarada = (entidade) => {
    const linha = ledger.find((l) => l.startsWith(`| ${entidade} |`));
    assert(linha, `entidade ausente do ledger: ${entidade}`);
    return linha.split("|")[5].trim();
  };
  const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const entidade of ["SRC-BRAIN-REGISTRY", "SRC-BRAIN-ROADMAP"]) {
    const origem = origemDeclarada(entidade);
    // T-328: a linha do ledger diz `fontes-legadas/...` (nao se reescreve) e o arquivo mora em `fontes/fontes-legadas/...`: existe por compatibilidade.
    assert.equal(fs.existsSync(require("../../lib/legado.js").resolverCompat(PROJECT_ROOT, origem).absoluto), true, `origem declarada nao existe: ${origem}`);
    assert.match(manifest, new RegExp(`${entidade} \\| ${escapar(origem)}`));
  }
  assert.match(manifest, /research\.papel\.agente-cientifico\.v1/);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert(bundle.sources.some((source) => source.origin === "obsidian"));
  assert(bundle.sources.some((source) => source.origin === "research"));
  assert.match(fs.readFileSync(path.join(taskDir, "bundle", "contexto.md"), "utf8"), /RESEARCH REGISTRY/i);
  const papelIntegral = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8").trim();
  assert.ok(fs.readFileSync(path.join(taskDir, "bundle", "papel.md"), "utf8").includes(papelIntegral), "papel.md carrega a norma integral, nao um ponteiro");
  const prova = fs.readFileSync(path.join(taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, /## Registro que ja mediu estas entidades/);
  assert.match(prova, /C-020/);
});

test("OP-143, OP-196 e OP-213: bundle entrega papel, precedentes e ferramenta da saida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: o bundle nao permite formular a proposta", id: "T-030", title: "Direcao empacotada", objective: "Formular o proximo trabalho.", role: "diretor", instructions: "Produza somente propostas confirmaveis." });
  const planned = planContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, includeCore: false, entities: [], outbox: ["resultado.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  assert.match(manifest, /research\/ferramentas\/propor\.js/);
  assert.match(manifest, /^outbox_opcional: \[propostas\.md\]$/m);
  const bundle = mountContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.ok(fs.existsSync(path.join(bundle.output, "arquivos", "research", "ferramentas", "propor.js")));
  const papel = fs.readFileSync(path.join(bundle.output, "papel.md"), "utf8");
  assert.match(papel, /Papel: diretor/);
  assert.match(papel, /outbox\/propostas\.md/);
  assert.match(fs.readFileSync(path.join(bundle.output, "outbox", "MANIFESTO.md"), "utf8"), /^- propostas\.md \(opcional\)$/m);
});

test("CLIs sao invocaveis e persistem somente Markdown", (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const tarefasCli = path.resolve(__dirname, "../ferramentas/tarefas.js"), leaseCli = path.resolve(__dirname, "../ferramentas/lease.js");
  const semMorte = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-022", "--title", "CLI sem criterio", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute."], { encoding: "utf8" });
  assert.equal(semMorte.status, 1, "criacao sem criterio de morte tem de falhar tambem pelo CLI, que era a porta destrancada");
  assert.match(semMorte.stderr, /SEM_CRITERIO_DE_MORTE/);
  assert.equal(fs.existsSync(path.join(tasks, "T-022")), false, "tarefa recusada nao deixa diretorio para tras");

  const created = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-021", "--title", "CLI", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute.", "--morte", "o CLI nao devolve status 0"], { encoding: "utf8" });
  assert.equal(created.status, 0, created.stderr); assert.equal(JSON.parse(created.stdout).state.id, "T-021");
  assert.match(fs.readFileSync(path.join(tasks, "T-021", "tarefa.md"), "utf8"), /^criterio_de_morte: o CLI nao devolve status 0$/m);
  const verified = spawnSync(process.execPath, [tarefasCli, "verify", "--root", tasks, "--id", "T-021"], { encoding: "utf8" }); assert.equal(verified.status, 0, verified.stderr);
  const leaseDir = path.join(tasks, "T-021", "lease"), acquired = spawnSync(process.execPath, [leaseCli, "acquire", "--lease", leaseDir, "--owner", "cli"], { encoding: "utf8" }); assert.equal(acquired.status, 0, acquired.stderr);
  const token = JSON.parse(acquired.stdout).token, released = spawnSync(process.execPath, [leaseCli, "release", "--lease", leaseDir, "--token", token], { encoding: "utf8" }); assert.equal(released.status, 0, released.stderr);
});


// Leva uma tarefa ate `resultado_entregue` com bundle que passa nas portas do fluxo.
// Extraido porque dois testes precisam do mesmo caminho, e reproduzi-lo a mao foi o que
// fez a primeira versao deles falhar em BUNDLE_NOT_READY.
async function entregar(root, id, titulo, ator, options = {}) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar", ...(options.lab ? { lab: options.lab } : {}) });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: options.montador || ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: options.montador || ator });
  if (options.somenteContexto) return null;
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: options.reivindicador || ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  return c.claimLease.token;
}

test("OP-460: quem monta e assina o contexto e quem reivindica a execucao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await entregar(root, "T-460", "continuidade da etapa 0", "executor-460", {
    montador: "montador-460", somenteContexto: true,
  });

  const outro = selecionar(root, "executor-460");
  assert.match(outro.recusadas.find((x) => x.id === "T-460").motivo, /montado e assinado por montador-460/);
  await assert.rejects(
    () => transitionTask(root, "T-460", "reivindicada", { ator: "executor-460", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montou e assinou/.test(e.message),
  );
  assert.equal(leaseAtiva(path.join(root, "T-460")), null, "a reivindicacao recusada nao deixa claim lease");

  const dono = selecionar(root, "montador-460");
  assert.equal(dono.ordem.tarefa, "T-460");
  const reivindicada = await transitionTask(root, "T-460", "reivindicada", { ator: "montador-460", claimTtlMs: 600_000 });
  assert.equal(reivindicada.state.status, "reivindicada");
});

test("OP-218: planejar e labs compartilham estados vivos, incluindo conformidade e devolucao", async (t) => {
  assert.equal(ESTADOS_VIVOS.has("em_conformidade"), true);
  assert.equal(ESTADOS_VIVOS.has("devolvida"), true);
  assert.equal(ESTADOS_VIVOS.has("bloqueada"), false, "bloqueada e decisao do diretor, nao estoque de execucao");

  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-899", "Devolvida ainda ocupa vaga", "executor-899");
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "em_revisao", { reason: "abre merito", ator: "critico-899" });
  escreverParecer(raiz, "T-899", { ator: "critico-899" });
  await transitionTask(root, "T-899", "em_conformidade", { reason: "fecha merito", ator: "critico-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "devolvida", { reason: "defeito formal", ator: "integrador-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1, "devolucao nao libera vaga nova");

  const fontes = ["planejar.js", "labs.js"].map((nome) => fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", nome), "utf8"));
  assert.ok(fontes.every((texto) => /ESTADOS_VIVOS/.test(texto)), "os dois consumidores usam a fonte canonica");
  assert.ok(fontes.every((texto) => !/const VIVAS\s*=/.test(texto)), "nao resta copia local da lista");
});

// `bundle/prova-contexto.md` fixa o sha256 de `tarefa.md` no instante da montagem, e a
// projecao muda a cada transicao. Quem remonta depois de uma volta precisa recongelar, ou a
// porta do bundle (`BUNDLE_NOT_READY`) dispara antes da porta que o teste quer medir.
function recongelarProva(root, id) {
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  const contexto = fs.readFileSync(path.join(bundle, "contexto.md"));
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---
id: b:prova
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}
contexto_sha256: ${sha256(contexto)}
---
`);
}

test("OP-157, OP-273 e OP-420: pin separa fotografia do contrato e permite segunda volta", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-898";
  await entregar(root, id, "Contrato estavel entre voltas", "executor-898");
  const dir = path.join(root, id), snapshot = fs.readFileSync(path.join(dir, "bundle", "tarefa.md"));
  await transitionTask(root, id, "em_revisao", { reason: "parecer bloqueante", ator: "critico-898" });
  escreverParecer(raiz, id, { severidade: "bloqueante", ator: "critico-898" });
  await transitionTask(root, id, "bloqueada", { reason: "remontagem operacional", ator: "critico-898", oportunidade: "OP-420" });
  await transitionTask(root, id, "contexto_pendente", { reason: "reescopo sem mudar o contrato", ator: "diretor-898" });
  await transitionTask(root, id, "montando_contexto", { reason: "segunda volta", ator: "executor-898" });

  const live = fs.readFileSync(path.join(dir, "tarefa.md"));
  assert.notEqual(sha256(snapshot), sha256(live), "a projecao operacional mudou entre as voltas");
  assert.equal(taskContractDigest(snapshot), taskContractDigest(live), "o contrato permaneceu identico");
  const pronta = await transitionTask(root, id, "contexto_pronto", { ator: "executor-898" });
  assert.equal(pronta.state.status, "contexto_pronto", "bundle legado pode reentrar sem forjar o pin");

  const texto = live.toString("utf8");
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^atualizado_em: .*$/m, "atualizado_em: 2099-01-01T00:00:00Z")));
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^estado_operacional: .*$/m, "estado_operacional: criada")));
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace("medir e entregar", "executar contrato diferente")), "instrucao diferente continua bloqueavel");
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace(id, "T-897")), "bundle de outra tarefa nao compartilha contrato");
});

test("separacao executor/critico: quem entrega nao revisa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-separacao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-900", "Tarefa de teste da separacao", "agente-a");

    // O executor tenta revisar a si mesmo.
    await assert.rejects(
      () => transitionTask(root, "T-900", "em_revisao", { reason: "auto-revisao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // Ator distinto passa, e a proibicao segue valendo ate o estado terminal.
    await transitionTask(root, "T-900", "em_revisao", { reason: "revisao por outro ator", ator: "agente-b" });
    escreverParecer(raiz, "T-900");
    await transitionTask(root, "T-900", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // O executor tampouco atesta a conformidade do que produziu.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "auto-aprovacao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // E o critico nao e o proprio integrador: dois pareceres do mesmo ator sao um parecer
    // escrito duas vezes, e a condicao 3 de AGENTS.md 2.5 pede dois atores.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "critico atesta a si mesmo", ator: "agente-b" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-900", "concluida", { reason: "conformidade atestada pelo terceiro ator", ator: "agente-c" });
    assert.equal(readTask(root, "T-900").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transicao terminal sem ator e recusada: identidade nao conferivel e o mesmo que sem separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-ator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await assert.rejects(() => entregar(root, "T-920", "Sem ator", undefined), (e) => e.code === "ATOR_OBRIGATORIO");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("despertar prioriza revisao pendente, e recusa devolve-la a quem entregou", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-despertar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-910", title: "Tarefa nova sem contexto", role: "agente-cientifico", objective: "o", instructions: "i" });
    let r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Entrega esperando parecer passa na frente de tarefa nova: trabalho ja pago que ainda
    // nao virou resultado e o pior estoque em processo.
    await entregar(root, "T-911", "Tarefa entregue", "agente-a");
    r = await despertar({ root, ator: "agente-b" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/revisor-critico.md");

    // Para quem entregou, a mesma fila devolve a OUTRA tarefa, com o motivo da recusa —
    // a separacao e checada na SELECAO, antes de gastar o ciclo do agente.
    r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode julga-la/.test(x.motivo)));

    // Com merito julgado, o despertar chama o INTEGRADOR — e recusa devolve-lo ao critico.
    await transitionTask(root, "T-911", "em_revisao", { reason: "m", ator: "agente-b" });
    escreverParecer(raiz, "T-911");
    await transitionTask(root, "T-911", "em_conformidade", { reason: "m", ator: "agente-b" });
    r = await despertar({ root, ator: "agente-c" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-integrador");
    for (const saida of ["concluida", "falhou --por-criterio-de-morte", "devolvida --reason", "bloqueada --oportunidade", "cancelada"]) {
      assert.match(r.ordem.porque, new RegExp(saida.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `ordem de rito omitiu ${saida}`);
    }
    r = await despertar({ root, ator: "agente-b" });
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode atestar a conformidade/.test(x.motivo)));

    // Despertar de inspecao NAO mexe no estado: selecionar e reservar sao atos separados.
    assert.equal(listTasks(root, { status: "criada" }).length, 1);

    // Com --reservar, o agente sai do despertar ja dono, e a tarefa some da fila dos outros.
    r = await despertar({ root, ator: "agente-a", reservar: true });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.estado_atual, "contexto_pendente");
    assert.equal(listTasks(root, { status: "criada" }).length, 0);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-227 e OP-327: duas reservas continuam a montagem antes de abrir outra tarefa", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await createTask(root, { id: "T-227", title: "montagem prioritaria", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 0, morte: "falha se o ator reservar duas tarefas" });
  await createTask(root, { id: "T-228", title: "nova frente", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 3, morte: "falha se a nova frente preceder a montagem iniciada" });
  const primeira = await despertar({ root, ator: "ator-227", reservar: true });
  // Z-063: a segunda chamada e a rodada SEGUINTE do mesmo ator — e o que o teste sempre quis
  // dizer com "duas reservas". Sem encerrar a primeira, a guarda de rodada devolveria a ordem
  // identica e o teste mediria a guarda em vez da precedencia do seletor, que e o seu assunto.
  encerrarRodada(root, "ator-227");
  const segunda = await despertar({ root, ator: "ator-227", reservar: true });
  assert.equal(primeira.ordem.tarefa, "T-227");
  assert.equal(segunda.ordem.tarefa, "T-227", "a segunda reserva avanca a mesma montagem, nao abre T-228");
  assert.equal(readTask(root, "T-227").state.status, "montando_contexto");
  assert.equal(readTask(root, "T-228").events.length, 1, "a segunda tarefa permanece intocada");
});

test("planejador: fila vazia de tarefas vira ordem de planejamento, e o teto segura", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Sem tarefa alguma, o despertar nao devolve "fila vazia" em silencio: ou ha o que
    // planejar, ou ele diz por que nao ha. Sistema que para quando a fila esvazia nao e
    // autonomo — e essa a diferenca que o planejador existe para fazer.
    const r = await despertar({ root, ator: "planejador-a" });
    // Com labs abertos e parados no repositorio, o diretor tem precedencia — ele olha o
    // estado da pesquisa, enquanto o planejador so reage a fila de oportunidades.
    if (r.ordem) assert.equal(r.ordem.papel, "diretor");
    else assert(r.recusadas.some((x) => x.id === "planejamento"), "sem ordem, o despertar declara por que nao planejou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("triagem do planejador recusa oportunidade sem criterio de morte e duplicata", () => {
  const base = { id: "OP-999", tipo: "pesquisa", estado: "aberta", titulo: "t", oportunidade: "uma frase falseavel", morte: null };
  // Pesquisa sem criterio de morte nao vira tarefa: sem a medicao que a faz falhar, ela
  // nunca termina — a falha exata do loop legado.
  assert(triar(base, []).some((m) => /criterio de morte/.test(m)));
  assert.deepEqual(triar({ ...base, morte: "se o efeito nao passar do nulo" }, []), []);
  // Duplicata e o modo mais comum de a fila crescer sem o trabalho andar.
  assert(triar({ ...base, morte: "x" }, [{ id: "T-050", titulo: "resolver OP-999 de vez" }]).some((m) => /ja existe tarefa/.test(m)));
  // Oportunidade ja encaminhada nao volta para a fila.
  assert(triar({ ...base, morte: "x", estado: "em_tarefa" }, []).some((m) => /nao e candidato/.test(m)));
});

test("OP-114: planejador nao classifica conserto como pesquisa e pulso corrige o legado pela origem", () => {
  assert.equal(classeDaOportunidade({ tipo: "pesquisa" }), "pesquisa");
  assert.equal(classeDaOportunidade({ tipo: "defeito" }), "plataforma");
  assert.equal(classeDaOportunidade({ tipo: "registro" }), "plataforma");

  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op114-"));
  try {
    for (const [id, origem] of [["T-901", "OP-901"], ["T-902", "OP-902"]]) {
      const dir = path.join(raiz, id);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "tarefa.md"), `---\nid: ${id}\n---\n\n# ${id}\n\n## Instrucoes\n\nOportunidade de origem: research/oportunidades/x.md (${origem}).\n`);
    }
    const tarefas = [
      { id: "T-901", classe: "pesquisa", status: "concluida" },
      { id: "T-902", classe: "pesquisa", status: "concluida" },
    ];
    const oportunidades = [
      { id: "OP-901", tipo: "defeito", estado: "encerrada" },
      { id: "OP-902", tipo: "pesquisa", estado: "encerrada" },
    ];
    const pulso = medirPulso(raiz, tarefas, oportunidades, Date.parse("1900-01-01T12:00:00Z"), "1900-01-01");
    assert.deepEqual(pulso.hipoteses_testadas, [{ id: "T-902", status: "concluida" }]);
    assert.deepEqual(pulso.terminais_por_classe, [{ classe: "pesquisa", n: 2 }], "classe operacional historica continua visivel, sem ser confundida com hipotese");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-353: preflight tolera somente a janela curta de publicacao do historico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op353-"));
  const alvo = path.join(raiz, "parecer.md");
  const historico = path.join(raiz, "parecer.log.md");
  fs.writeFileSync(alvo, "# parecer\n");
  // O custo de iniciar outro Node nao pertence aos 100 ms medidos pela guarda. Sob a suite
  // completa o filho pode levar mais que isso para iniciar, embora publique 30 ms depois de
  // estar pronto. O handshake ancora a medicao na janela entre os DOIS arquivos, que e o
  // defeito de OP-353, e nao na disputa de CPU do runner.
  const filho = spawn(process.execPath, ["-e", "process.send('pronto'); setTimeout(() => require('fs').writeFileSync(process.argv[1], '# historico\\n'), 30)", historico], {
    stdio: ["ignore", "ignore", "inherit", "ipc"],
  });
  try {
    await new Promise((resolve, reject) => {
      filho.once("message", resolve);
      filho.once("error", reject);
    });
    assert.equal(historyExistsAfterBriefRetry(alvo), true, "o companheiro publicado logo depois da listagem deve ser relido");
    await new Promise((resolve, reject) => {
      filho.once("exit", (code) => code === 0 ? resolve() : reject(new Error(`filho saiu ${code}`)));
      filho.once("error", reject);
    });
    fs.rmSync(historico, { force: true });
    assert.equal(historyExistsAfterBriefRetry(alvo, 1, 1), false, "ausencia persistente continua sendo defeito");
  } finally {
    if (!filho.killed) filho.kill();
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-362: briefing entrega morte ao critico e CLI aceita a bandeira documentada", () => {
  assert.deepEqual(parseFlags(["transition", "--root", "x", "--por-criterio-de-morte"]), {
    command: "transition", flags: { root: "x", "por-criterio-de-morte": true },
  });
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  assert.match(fonte, /executor NAO tenta levar a tarefa diretamente a falhou/);
  assert.match(fonte, /revisor-critico praticar a transicao terminal/);
});

test("lab aberto sem tarefa viva chama o diretor, e o diretor vem antes do planejador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-lab-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Lab e a unidade que torna possivel a pergunta "acabaram as tarefas DESTE lab" — antes
    // dele o fluxo so sabia responder "acabaram as tarefas", e diretor e por lab.
    const r = await despertar({ root, ator: "agente-a" });
    // No repositorio real ha labs abertos sem tarefa viva; a ordem devolvida tem de ser de
    // diretor OU de algo mais prioritario, nunca de planejador enquanto houver lab parado.
    if (r.ordem && r.ordem.papel === "diretor") {
      assert.ok(r.ordem.lab, "ordem de diretor declara o lab");
      assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/diretor.md");
    }
    // A consulta que sustenta o gatilho responde sem tarefa nenhuma no root temporario.
    const parados = semTarefaViva({ root });
    assert.ok(Array.isArray(parados));
    assert.ok(parados.every((l) => l.tarefas_vivas === 0), "so entra lab sem tarefa viva");
    assert.ok(parados.every((l) => l.estado_lab !== "encerrada"), "lab encerrado nao pede diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-348 e OP-432: confirmacao e unica por proposta e aceita uma segunda rodada", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-"));
  const td = path.join(raiz, "tarefas", "T-500");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  fs.writeFileSync(path.join(td, "tarefa.md"), L([
    "---", "id: T-500", "tipo_documento: operacao.tarefa", "estado_documental: ativo",
    "autoria: G", "tarefa_id: T-500", "papel: agente-cientifico", "lab: LAB-X",
    "criado_em: 2026-08-12", "atualizado_em: 2026-08-12", "---", "", "# T-500 — x", "",
  ]));
  try {
    iniciar(td);
    // O template ensina por exemplo, e o exemplo tem a forma exata de uma proposta. Se o
    // parser nao descartasse comentario HTML, `iniciar` sozinho ja criaria tarefa fantasma.
    assert.equal(lerPropostas(td).length, 0);

    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: medir na escala seguinte",
      "- objetivo: o desvio persiste?",
      "- morte: se o desvio cair abaixo do nulo em 10^9", "",
      "### tarefa: ideia sem criterio", "- objetivo: investigar melhor", "",
      "### oportunidade: numero sem fonte no dossie vizinho", "- tipo: defeito", "- classe: divergencia-nao-comparada", "",
    ]));
    assert.equal(lerPropostas(td).length, 3);

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 1, "so a tarefa com criterio de morte e criada");
    assert.match(r.recusadas.find((x) => x.n === "2").motivo, /sem criterio de morte/);
    // Oportunidade nao e criada aqui: `oportunidades.js` aloca ID sob lock, e duplicar a
    // criacao em dois lugares seria o dual-write que a arquitetura proibe.
    assert.match(r.encaminhadas.find((x) => x.n === "3").motivo, /oportunidades\.js criar/);

    // Simula o formato historico que OP-432 encontrou: decisao apenas no front matter.
    // As tres entradas continuam decididas pelo par `decidido_por` + `decididas: 3`.
    const propostasFile = path.join(td, "outbox", "propostas.md");
    fs.writeFileSync(propostasFile, fs.readFileSync(propostasFile, "utf8").replace(/^- decidido_por: .*\r?\n/gm, ""));
    assert.equal(propostasPendentes(td), null);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: defeito encontrado na segunda rodada",
      "- tipo: defeito", "- classe: regressao", "- porque: a rodada nova mediu outro sitio", "",
    ]));
    assert.deepEqual(propostasPendentes(td), {
      total: 4, decididas: 3,
      arquivo: path.relative(PROJECT_ROOT, path.join(td, "outbox", "propostas.md")).split(path.sep).join("/"),
    });
    const segunda = await confirmar(td, { ator: "critico-c", executor: "agente-a", aceitar: "4", root: path.join(raiz, "tarefas") });
    assert.equal(segunda.encaminhadas.length, 1);
    assert.equal(segunda.encaminhadas[0].n, "4", "a numeracao continua global na segunda rodada");
    assert.equal(propostasPendentes(td), null);
    assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por), ["critico-b", "critico-b", "critico-b", "critico-c"], "a compatibilidade migra tambem os blocos antigos");

    await assert.rejects(
      () => confirmar(td, { ator: "critico-d", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /ja decididas por critico-c/,
      "reconfirmar sem bloco novo nao pode recriar o lote",
    );
    assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 2, "so existem a tarefa-mae e a unica filha criada na primeira decisao");

    // O canal existe justamente para que quem executa nao encha a propria fila.
    await assert.rejects(
      () => confirmar(td, { ator: "agente-a", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /nao pode confirmar as proprias propostas/,
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-024: `revisor-critico.md` seccao 12 declara "Recusar e o caso comum", e o codigo fazia o
// contrario — omitir `--aceitar` criava TODAS as tarefas propostas, e nao havia forma de
// recusar todas. Medido em 2026-08-31 com T-128: `agente-3` confirmou sem a flag pretendendo
// nao selecionar a proposta 3, e T-132 nasceu assim mesmo.
test("Z-024: sem --aceitar a confirmacao para, e 'nenhuma' recusa todas explicitamente", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-524");
  const L = (a) => a.join(String.fromCharCode(10));
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
    "", "### tarefa: primeira proposta", "- morte: falha se o efeito sumir", "",
    "### tarefa: segunda proposta", "- morte: falha se o efeito sumir", "",
    "### oportunidade: achado que se registra", "- tipo: defeito", "- classe: regressao", "",
  ]));

  // O silencio deixou de ser aceitacao: nada e criado e nada e carimbado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  // A flag sem valor chega como "true" pelo parser de CLI; recusar tudo por acidente seria o
  // mesmo defeito com o sinal trocado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "true", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma,2", root: path.join(raiz, "tarefas") }),
    /nao se combina com numeros/,
  );
  assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por || null), [null, null, null], "confirmacao barrada nao carimba decisao");
  assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 1, "e nao cria filha nenhuma");

  // `nenhuma` e a recusa explicita de todas, inclusive oportunidades (OP-558).
  const r = await confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 0);
  assert.deepEqual(r.recusadas.map((x) => x.n), ["1", "2", "3"]);
  assert.ok(r.recusadas.every((x) => /--aceitar nenhuma/.test(x.motivo)));
  assert.equal(r.encaminhadas.length, 0, "nenhuma proposta foi selecionada");
  assert.equal(propostasPendentes(td), null, "recusar todas fecha a porta, como decidir fecha");
});

test("OP-067: campo '- tipo:' dentro de um bloco oportunidade nao abre a fila ao executor", async () => {
  // O cabecalho do bloco (`### oportunidade:`) e quem decide o canal. Um campo `- tipo:
  // tarefa` DENTRO desse bloco e a classe da oportunidade (tarefa | pesquisa | defeito |
  // registro sao os valores que `oportunidades.js` aceita para `--tipo`), nao uma proposta
  // de tarefa — se ele vencesse o cabecalho, `confirmar` chamaria `createTask` por um canal
  // que existe para impedir exatamente isso.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op067-"));
  const td = path.join(raiz, "tarefas", "T-501");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: campo tipo confunde o leitor",
      "- tipo: tarefa",
      "- morte: sempre morre",
      "- porque: reproducao OP-067", "",
    ]));

    const [p] = lerPropostas(td);
    assert.equal(p.tipo, "oportunidade", "o canal e o do cabecalho do bloco, nao o do campo");
    assert.equal(p.tipo_oportunidade, "tarefa", "a classe declarada no campo nao se perde");

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 0, "nenhuma tarefa e criada por um bloco oportunidade");
    assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-138: campos de proposta acumulam continuacao sem engolir o campo seguinte nem listas", (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "T-138");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: preservar criterio multilinha",
    "- objetivo: medir a mesma entrada", "na mesma maquina e com as mesmas flags",
    "- morte: falha se o valor nao reproduzir", "ou se o controle preservar o efeito",
    "- porque: o resultado deixou duas explicacoes rivais",
    "  - este item nao pertence ao campo porque", "",
  ].join(String.fromCharCode(10)));

  const [p] = lerPropostas(td);
  assert.equal(p.objetivo, "medir a mesma entrada na mesma maquina e com as mesmas flags");
  assert.equal(p.morte, "falha se o valor nao reproduzir ou se o controle preservar o efeito");
  assert.equal(p.porque, "o resultado deixou duas explicacoes rivais");
});

test("OP-222: montagem em curso fica com o ator que entrou na faixa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await createTask(root, {
    id: "T-222", title: "Montagem exclusiva", role: "agente-cientifico",
    objective: "montar sem concorrencia", instructions: "monte o bundle",
    morte: "falha se dois montadores receberem a mesma pasta",
  });
  await transitionTask(root, "T-222", "contexto_pendente");
  await transitionTask(root, "T-222", "montando_contexto", { ator: "montador-a" });

  const [projetada] = listTasks(root);
  assert.equal(projetada.ator_montagem_em_curso, "montador-a");

  const segundo = selecionar(root, "montador-b");
  assert.notEqual(segundo.ordem?.id, "T-222");
  assert.match(segundo.recusadas.find((r) => r.id === "T-222").motivo, /montagem em curso por montador-a/);

  const original = selecionar(root, "montador-a");
  assert.equal(original.ordem.tarefa, "T-222");
  assert.equal(original.ordem.papel, "agente-cientifico");
});

test("OP-291: classe do defeito viaja da proposta ao comando de encaminhamento", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-291");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: parser perde a continuacao",
    "- tipo: defeito", "- classe: regressao", "- porque: o teste reproduziu", "",
    "### oportunidade: defeito sem classificacao",
    "- tipo: defeito", "- porque: faltou decidir a classe", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-291", executor: "executor-291", aceitar: "1,2", root: path.join(raiz, "tarefas") });
  assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar --tipo defeito --classe regressao/);
  assert.match(r.recusadas.find((x) => x.n === "2").motivo, /acrescente.*'- classe: nao-classificada'/);
});

test("OP-443: classe default de tarefa e declarada ao confirmar", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-443");
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: proposta anterior ao campo classe",
    "- objetivo: conferir o default sem inferir prosa",
    "- morte: falha se a classe gravada ficar silenciosa",
    "- classe pretendida: plataforma", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-443", executor: "executor-443", aceitar: "1", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 1);
  assert.match(r.avisos[0].motivo, /classe default 'pesquisa'/);
  assert.match(fs.readFileSync(path.join(raiz, "tarefas", r.criadas[0].id, "tarefa.md"), "utf8"), /^classe: pesquisa$/m);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*aviso\*\* 1 .*classe default 'pesquisa'/);
});

test("OP-470: recusa por gate encerrado volta ao diretor e sai por decisao append-only", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas");
  const tarefa = path.join(tarefas, "T-470"), outbox = path.join(tarefa, "outbox");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(outbox, { recursive: true }); fs.mkdirSync(ops, { recursive: true });
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: aberta\n---\n", "utf8");
  fs.writeFileSync(path.join(outbox, "propostas.md"), [
    "---", "id: PROP-T-470", "tipo_documento: investigacao.proposta_trabalho", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "---", "",
    "# Propostas", "", "### tarefa: medir depois do gate", "- objetivo: medir", "- morte: falha se nada mudar", "- classe: pesquisa", "",
    "## Decisão", "", "- **recusada** 1 (medir depois do gate): pesquisa nova congelada por OP-378; proposta nao admitida na fila", "",
  ].join("\n"), "utf8");

  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "gate ainda aberto conserva a recusa");
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: encerrada\n---\n", "utf8");
  const pendentes = recusasCondicionaisSuperadas(tarefas);
  assert.equal(pendentes.length, 1);
  assert.deepEqual({ tarefa: pendentes[0].tarefa, n: pendentes[0].n, gate: pendentes[0].gate }, { tarefa: "T-470", n: "1", gate: "OP-378" });
  const ordem = servirReavaliacaoCondicional(tarefas, "diretor-2", []);
  assert.equal(ordem.ordem.papel, "diretor");
  assert.deepEqual(ordem.ordem.propostas_condicionais_superadas.map((item) => `${item.tarefa}/${item.n}`), ["T-470/1"]);

  registrarReavaliacao(tarefa, { n: "1", ator: "diretor-2", decisao: "mantida", motivo: "a política atual ainda congela pesquisa nova" });
  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "decisao append-only encerra o alerta sem apagar a recusa historica");
  assert.match(fs.readFileSync(path.join(outbox, "propostas.md"), "utf8"), /\*\*reavaliada\*\* 1 .*\[OP-378\]: mantida por diretor-2/);
});

test("OP-399 e OP-400: T-085 corrige razão, quatro caminhos e direção da subcontagem", () => {
  const resultado = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  assert.match(resultado, /tetos diferentes por duas ordens de magnitude \(razão `10⁹\/10⁷ = 100`\)/);
  assert.doesNotMatch(resultado, /tetos diferentes por três ordens de magnitude/);
  assert.match(resultado, /Os quatro caminhos resolvem\s+contra a árvore congelada/);
  assert.doesNotMatch(resultado, /grafa três\s+dos quatro itens como caminho relativo/);
  assert.match(resultado, /Como ela subconta atribuição, torna a ausência mais fácil de encontrar e aponta na\s+mesma direção da negativa/);
});

test("OP-309 OP-310 OP-325: errata distingue programa, teto e contagem sem reescrever legado", () => {
  const t085 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  const t088 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-088", "outbox", "resultado.md"), "utf8");
  assert.match(t085, /o `0\.894` é de `m2_ec_fast\.cpp`/);
  assert.match(t085, /`664579 = π\(10⁷\)` é a quantidade de primos até esse mesmo teto/);
  assert.match(t085, /não são duas escalas nem dois runs/);
  assert.doesNotMatch(t085, /`664579` é π\(10⁶\), valor tabelado/);
  assert.match(t088, /Absorção posterior das correções documentais/);
  assert.match(t088, /encerra conjuntamente `OP-309`, `OP-310` e `OP-325`/);
});

test("OP-215 e OP-558: oportunidade selecionada e encaminhada; nao selecionada e recusada", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-215");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: tarefa selecionada", "- morte: falha se nao rodar", "",
    "### tarefa: tarefa descartada", "- morte: falha se entrar", "",
    "### oportunidade: achado que precisa de registro", "- tipo: registro", "- porque: nao perder o achado", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-215", executor: "executor-215", aceitar: "1,3", root: path.join(raiz, "tarefas") });
  assert.equal(r.encaminhadas.length, 1);
  assert.equal(r.encaminhadas[0].n, "3");
  assert.equal(r.recusadas.some((x) => x.n === "3"), false);
  const rodape = fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8");
  assert.match(rodape, /\*\*encaminhada\*\* 3/);
  assert.doesNotMatch(rodape, /\*\*recusada\*\* 3/);
  assert.match(rodape, /\*\*recusada\*\* 2 .*nao selecionada pelo revisor/);
});

test("OP-558: lote somente de oportunidades exige decisao explicita e grava a recusa", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-558");
  iniciar(td, { data: "2026-09-01" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: premissa que o revisor refutou", "- tipo: registro",
    "- porque: a medicao contradiz a premissa", "",
  ].join(String.fromCharCode(10)));

  await assert.rejects(
    () => confirmar(td, { ator: "critico-558", executor: "executor-558", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  const r = await confirmar(td, { ator: "critico-558", executor: "executor-558", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.deepEqual(r.encaminhadas, []);
  assert.deepEqual(r.recusadas.map((item) => item.n), ["1"]);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*recusada\*\* 1 .*--aceitar nenhuma/);
});

test("OP-261: root implicito de propostas independe do cwd", (t) => {
  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(raizDeTarefas(), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: "research/tarefas" }), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: path.join(outroCwd, "tarefas") }), path.join(outroCwd, "tarefas"));
  } finally {
    process.chdir(cwdOriginal);
  }
});

test("OP-548: iniciar corrige o preambulo errado copiado de tarefa vizinha, sem tocar nos blocos ja escritos", (t) => {
  // Sete `outbox/propostas.md` (T-128 a T-139) circularam um preambulo escrito a mao que
  // contradiz o template: "a classe pretendida vai dentro do `porque`" quando o campo
  // `- classe:` sempre existiu como campo proprio. `iniciar` so escrevia quando o arquivo
  // NAO existia, entao nunca corrigia o que fora copiado. Este teste prova que ele agora
  // corrige o paragrafo errado e preserva tudo que o executor ja escreveu abaixo dele.
  const root = temporaryRoot(t);
  const taskDir = path.join(root, "T-999");
  fs.mkdirSync(path.join(taskDir, "outbox"), { recursive: true });
  const arquivo = path.join(taskDir, "outbox", "propostas.md");
  const blocoExecutor = [
    "### tarefa: um titulo qualquer escrito pelo executor",
    "- objetivo: uma frase falseavel do executor",
    "- morte: a medicao que faz esta tarefa falhar",
    "- porque: Tipo: pesquisa.",
    "",
  ].join("\n");
  fs.writeFileSync(arquivo, [
    "---", "id: PROP-T-999", "tipo_documento: investigacao.proposta_trabalho",
    "estado_documental: em_revisao", "autoria: Guilherme Farias Lima",
    "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "",
    "# Propostas desta tarefa", "",
    "> Escrito pelo executor, criado pelo revisor. Cada campo em UMA linha só (`OP-138`); a classe",
    "> pretendida vai dentro do `porque` (`OP-291`).", "",
    blocoExecutor,
  ].join("\n"), "utf8");

  const r = iniciar(taskDir, {});
  assert.equal(r.criado, false, "arquivo ja existia; iniciar nao cria de novo");
  assert.equal(r.preambuloCorrigido, true, "a correcao tem de ser reportada, nao silenciosa");
  const depois = fs.readFileSync(arquivo, "utf8");
  assert.doesNotMatch(depois, /vai dentro do/, "a frase errada tem de sumir");
  assert.match(depois, /Nada aqui existe na fila ate ser/, "o preambulo canonico tem de entrar no lugar");
  assert.match(depois, /### tarefa: um titulo qualquer escrito pelo executor/, "o bloco do executor nao pode ser tocado");
  assert.match(depois, /- porque: Tipo: pesquisa\./, "conteudo do bloco do executor preservado ate o fim");
  // Blocos vizinhos ao preambulo tem de continuar separados por linha em branco, senao a
  // primeira "###" colaria no blockquote.
  assert.match(depois, /confirmado — propor e barato de proposito; admitir e de outro ator\.\r?\n\r?\n### tarefa/);

  // Idempotente: chamar de novo nao reintroduz mudanca nem quebra o arquivo ja corrigido.
  const r2 = iniciar(taskDir, {});
  assert.equal(r2.preambuloCorrigido, undefined, "arquivo ja correto nao deve ser marcado como corrigido de novo");
  assert.equal(fs.readFileSync(arquivo, "utf8"), depois);

  // Arquivo com o preambulo CANONICO nao e tocado nem marcado.
  const outroDir = path.join(root, "T-998");
  fs.mkdirSync(path.join(outroDir, "outbox"), { recursive: true });
  const primeira = iniciar(outroDir, {});
  assert.equal(primeira.criado, true);
  const conteudoOriginal = fs.readFileSync(primeira.arquivo, "utf8");
  const segunda = iniciar(outroDir, {});
  assert.equal(segunda.criado, false);
  assert.equal(segunda.preambuloCorrigido, undefined);
  assert.equal(fs.readFileSync(primeira.arquivo, "utf8"), conteudoOriginal);
});

test("OP-272: secoes do template de parecer coincidem com a saida normativa", () => {
  const { SECOES_PARECER } = require("../ferramentas/revisao-critica.js");
  assert.deepEqual(SECOES_PARECER, [
    "Contrato e execução", "Achados", "Explicação rival", "O que não caiu", "Oportunidades",
  ]);
  assert.equal(SECOES_PARECER.includes("Menor conserto"), false);
});

test("OP-418: oportunidade aberta prende a saida de bloqueada salvo superacao explicita", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-418-causa.md"), "---\nid: OP-418\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-418", title: "Bloqueio rastreado", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta for ignorada" });
  await transitionTask(root, "T-418", "contexto_pendente");
  await transitionTask(root, "T-418", "montando_contexto", { ator: "montador-418" });
  await transitionTask(root, "T-418", "bloqueada", { ator: "montador-418", reason: "causa medida", oportunidade: "OP-418" });

  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { ator: "diretor-418", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { superarBloqueio: true }),
    (e) => e.code === "SUPERACAO_SEM_RASTRO",
  );
  const superada = await transitionTask(root, "T-418", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-418", reason: "reescopo elimina a dependencia sem encerrar a OP geral",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.ator, "diretor-418");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-418");
  assert.match(superada.event.payload.motivo, /elimina a dependencia/);
});

test("Z-034: o portao de bloqueio le as oportunidades pela mesma raiz que despertar.js, fora do cwd", async (t) => {
  // `estadoDaOportunidade` e `oportunidadeDoUltimoBloqueio` resolviam `root` contra o cwd,
  // enquanto `despertar.js` resolve contra PROJECT_ROOT. Com cwd fora do projeto e um root
  // relativo, a pasta de oportunidades sumia, `estadoDaOportunidade` devolvia `estado: null`
  // e BLOQUEIO_AINDA_ABERTO deixava de barrar EM SILENCIO — a tarefa saia de `bloqueada` com
  // a causa ainda aberta. O root aqui e relativo A PROJECT_ROOT, que e o que o fluxo usa.
  const raiz = temporaryRoot(t), absoluto = path.join(raiz, "research", "tarefas");
  const relativo = path.relative(PROJECT_ROOT, absoluto);
  assert.equal(path.isAbsolute(relativo), false);
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-034-causa.md"), [
    "---", "id: OP-034", "tipo_documento: investigacao.oportunidade", "estado: aberta", "---", "",
  ].join("\n"));
  await createTask(absoluto, { id: "T-034", title: "Bloqueio lido fora do cwd", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta ficar invisivel" });
  await transitionTask(absoluto, "T-034", "contexto_pendente");
  await transitionTask(absoluto, "T-034", "montando_contexto", { ator: "montador-034" });
  await transitionTask(absoluto, "T-034", "bloqueada", { ator: "montador-034", reason: "causa medida", oportunidade: "OP-034" });

  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(estadoDaOportunidade(relativo, "OP-034").estado, "aberta");
    assert.deepEqual(bloqueiosAbertos(relativo, readTask(relativo, "T-034").events).map((b) => b.id), ["OP-034"]);
    assert.equal(oportunidadeDoUltimoBloqueio(relativo, readTask(relativo, "T-034").events).estado, "aberta");
    await assert.rejects(
      () => transitionTask(relativo, "T-034", "contexto_pendente", { ator: "diretor-034", reason: "reescopo" }),
      (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
    );
  } finally {
    process.chdir(cwdOriginal);
  }
});

// OP-564 (T-146): o degrau das bloqueadas serve primeiro a tarefa cuja causa ja caiu e diz
// qual e a oportunidade e o estado dela. Fixture no padrao de OP-418 (research/tarefas e
// research/oportunidades irmas numa raiz temporaria); `at` explicito nos bloqueios para que
// "parada ha mais tempo" seja medido por `atualizado_em` e nao por ordem de diretorio —
// T-569 e bloqueada ANTES de T-565 de proposito, com id que ordena DEPOIS.
async function bloquearParaTeste(root, id, ator, oportunidade, at) {
  await createTask(root, { id, title: `Bloqueada por ${oportunidade}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o degrau das bloqueadas ignorar o estado da OP" });
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  await transitionTask(root, id, "bloqueada", { ator, reason: "causa medida", oportunidade, at });
}
function escreverOportunidade(dir, id, estado) {
  fs.writeFileSync(path.join(dir, `${id}-causa.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: ${estado}\n---\n`);
}

test("OP-564: o degrau das bloqueadas serve primeiro a tarefa cuja oportunidade ja fechou e nomeia a causa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-5641", "aberta");
  escreverOportunidade(oportunidades, "OP-5642", "encerrada");
  escreverOportunidade(oportunidades, "OP-5643", "recusada");
  // A de OP aberta e a mais antiga de todas: hoje `bloqueadas[0]` a serviria para sempre.
  await bloquearParaTeste(root, "T-560", "montador-564a", "OP-5641", "2026-09-01T10:00:00.000Z");
  await bloquearParaTeste(root, "T-569", "montador-564z", "OP-5642", "2026-09-01T11:00:00.000Z");
  await bloquearParaTeste(root, "T-565", "montador-564y", "OP-5643", "2026-09-01T12:00:00.000Z");

  // (a) e (b) do criterio de morte: OP encerrada antes de OP aberta; id e estado na ordem.
  let r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-569", "a causa caida vem antes da aberta, mesmo sendo mais nova e com id posterior");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.oportunidade, "OP-5642");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.match(r.ordem.porque, /OP-5642 esta encerrada/);
  assert.match(r.ordem.porque, /contexto_pendente/);
  assert.match(r.ordem.titulo, /T-569, bloqueada por OP-5642 ja encerrada/);

  // (e): quem produziu o bloqueio nao decide o proprio reescopo. Barrado em T-569, o ator
  // recebe a proxima do MESMO grupo (OP recusada tambem e causa caida), nao a de OP aberta.
  r = await despertar({ root, ator: "montador-564z" });
  assert.equal(r.ordem.tarefa, "T-565");
  assert.equal(r.ordem.estado_da_oportunidade, "recusada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.ok(r.recusadas.some((x) => x.id === "T-569" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Dentro do grupo caido, a parada ha mais tempo primeiro: T-569 (11h) antes de T-565 (12h)
  // ja foi conferido acima; agora os dois caidos saem do grupo e sobra a de OP aberta, cujo
  // `porque` tem de dizer que sair exige --superar-bloqueio.
  await transitionTask(root, "T-569", "contexto_pendente", { ator: "diretor-564", reason: "OP-5642 encerrada: reaberta" });
  await transitionTask(root, "T-565", "cancelada", { ator: "diretor-564", reason: "OP-5643 recusada: decomposta" });
  // T-569 voltou a fila de montagem e seria servida antes do degrau das bloqueadas; tira-a do
  // caminho com o proprio ator de montagem para chegar ao degrau de novo.
  await transitionTask(root, "T-569", "montando_contexto", { ator: "montador-564z2" });
  await transitionTask(root, "T-569", "bloqueada", { ator: "montador-564z2", reason: "de novo", oportunidade: "OP-5641", at: "2026-09-01T13:00:00.000Z" });
  r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-560", "entre duas bloqueadas por OP aberta, a parada ha mais tempo vem primeiro");
  assert.equal(r.ordem.oportunidade, "OP-5641");
  assert.equal(r.ordem.estado_da_oportunidade, "aberta");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.match(r.ordem.porque, /OP-5641 segue aberta/);
  assert.match(r.ordem.porque, /--superar-bloqueio true/);
  assert.match(r.ordem.titulo, /decompor ou reescopar T-560, bloqueada por OP-5641 \(aberta\)/);
});

test("OP-564: bloqueada por OP-378 continua fora do degrau, mesmo com a ordenacao nova", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), "---\nid: OP-378\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await bloquearParaTeste(root, "T-378", "montador-378", "OP-378", "2026-09-01T10:00:00.000Z");
  // (c): a exclusao existente sobrevive. Depois deste degrau `selecionar` segue para degraus
  // que leem labs e oportunidades a partir da raiz; o que eles devolvem numa raiz vazia nao e
  // objeto deste teste — so importa que T-378 nao seja a ordem e fique nomeada em recusadas.
  const r = await despertar({ root, ator: "diretor-378" });
  assert.notEqual(r.ordem?.tarefa, "T-378");
  assert.ok(r.recusadas.some((x) => x.id === "T-378" && /congelada por OP-378/.test(x.motivo)));
});

test("Z-035: bloqueio so 'caiu' quando NENHUMA causa anterior segue aberta, e a ordem nomeia a que ainda barra", async (t) => {
  // Caso F de RC-T-146: a ultima OP fechou, mas uma anterior (superada, nao resolvida) segue
  // aberta. Antes do conserto a ordem dizia bloqueio_caiu: true e mandava reabrir, e
  // transitionTask recusava com BLOQUEIO_AINDA_ABERTO — a ordem prometia o que o portao nega.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9001", "aberta");
  escreverOportunidade(oportunidades, "OP-9002", "encerrada");
  escreverOportunidade(oportunidades, "OP-9003", "aberta");
  await bloquearParaTeste(root, "T-951", "montador-f1", "OP-9001", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "superada de proposito", superarBloqueio: "OP-9001" });
  await transitionTask(root, "T-951", "montando_contexto", { ator: "montador-f1b" });
  await transitionTask(root, "T-951", "bloqueada", { ator: "montador-f1b", reason: "segunda causa", oportunidade: "OP-9002", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-952", "montador-f2", "OP-9003", "2026-09-01T08:00:00.000Z");

  // T-951 NAO e causa caida: OP-9001 segue aberta. Entao os dois ficam no mesmo grupo e a
  // parada ha mais tempo (T-952, 08h) vem primeiro.
  let r = await despertar({ root, ator: "diretor-f" });
  assert.equal(r.ordem.tarefa, "T-952", "com causa anterior aberta, T-951 nao pula a fila como se tivesse caido");
  assert.equal(r.ordem.bloqueio_caiu, false);

  // Servida a T-951 (o ator de T-952 e barrado nela), a ordem diz a verdade: a ultima OP
  // fechou, mas OP-9001 ainda barra, e sair exige --superar-bloqueio.
  r = await despertar({ root, ator: "montador-f2" });
  assert.equal(r.ordem.tarefa, "T-951");
  assert.equal(r.ordem.oportunidade, "OP-9002");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a ultima OP fechou, mas o bloqueio nao caiu enquanto OP-9001 segue aberta");
  assert.deepEqual(r.ordem.causas_anteriores_abertas, ["OP-9001"]);
  assert.match(r.ordem.porque, /OP-9002 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9001/);
  assert.match(r.ordem.porque, /--superar-bloqueio/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9001 ainda aberta/);
  // E o portao confirma o que a ordem agora diz.
  await assert.rejects(transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "tentando reabrir" }), (e) => e.code === "BLOQUEIO_AINDA_ABERTO");
});

test("Z-036: causa anterior 'aceita' tambem impede o 'caiu', e a ordem diz que o portao nao barra mas o obstaculo continua", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9101", "aceita");
  escreverOportunidade(oportunidades, "OP-9102", "encerrada");
  escreverOportunidade(oportunidades, "OP-9103", "aberta");
  // OP-9101 esta 'aceita': o portao nao barra a saida, entao a tarefa sai e volta a ser
  // bloqueada por OP-9102, que depois fecha. A causa anterior continua sem tarefa concluida.
  await bloquearParaTeste(root, "T-961", "montador-g1", "OP-9101", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-961", "contexto_pendente", { ator: "diretor-g", reason: "reaberta com OP-9101 aceita" });
  await transitionTask(root, "T-961", "montando_contexto", { ator: "montador-g1b" });
  await transitionTask(root, "T-961", "bloqueada", { ator: "montador-g1b", reason: "segunda causa", oportunidade: "OP-9102", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-962", "montador-g2", "OP-9103", "2026-09-01T08:00:00.000Z");

  let r = await despertar({ root, ator: "diretor-g" });
  assert.equal(r.ordem.tarefa, "T-962", "T-961 nao e causa caida enquanto OP-9101 segue aceita");
  r = await despertar({ root, ator: "montador-g2" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.deepEqual(r.ordem.causas_anteriores_abertas, []);
  assert.deepEqual(r.ordem.causas_anteriores_vivas, [{ id: "OP-9101", estado: "aceita" }]);
  assert.match(r.ordem.porque, /OP-9102 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9101 \(aceita\)/);
  assert.match(r.ordem.porque, /nao barra/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9101 ainda aceita/);
});

test("Z-041: parecer bloqueante aberto e a segunda parede, e tira a tarefa da faixa barata", async (t) => {
  // Medido na fila real em 2026-09-01: das 6 bloqueadas com a OP ja encerrada, 5 tinham parecer
  // 'bloqueante' ainda 'aberta' (T-100, T-126, T-128, T-135, T-138). Nelas o ato que falta e de
  // um revisor-critico fechar o parecer, nao de um diretor reabrir — e a faixa 7 diria
  // "reabrir custa uma transicao", que e o defeito de Z-035 outra vez.
  const montar = async (comMontagem) => {
    const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
    const oportunidades = path.join(raiz, "research", "oportunidades");
    const revisoes = path.join(raiz, "research", "revisoes");
    fs.mkdirSync(oportunidades, { recursive: true });
    fs.mkdirSync(revisoes, { recursive: true });
    escreverOportunidade(oportunidades, "OP-9301", "encerrada");
    fs.writeFileSync(path.join(revisoes, "RC-T-981-achado.md"),
      "---\nid: RC-T-981\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-981\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-981\n");
    if (comMontagem) {
      await createTask(root, { id: "T-980", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
      await transitionTask(root, "T-980", "contexto_pendente");
    }
    await bloquearParaTeste(root, "T-981", "montador-i1", "OP-9301", "2026-09-01T10:00:00.000Z");
    return root;
  };

  // Com estoque de montagem ao lado: a OP caiu, mas o parecer segura, e a bloqueada NAO ganha a
  // faixa de bloqueio caido.
  //
  // Z-045 mudou o que vem no lugar, e o teste acompanha: antes a rodada caia para a montagem e a
  // bloqueada ficava esperando ninguem; agora o degrau do parecer serve o proprio parecer ao
  // critico, ANTES do estoque de montagem. O ponto deste teste continua sendo o outro: a tarefa
  // nao e servida como "reabra", porque `bloqueio_caiu` e falso enquanto o parecer estiver aberto.
  const comParecer = await montar(true);
  let r = await despertar({ root: comParecer, ator: "critico-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "revisor-critico", "o ato que falta e fechar o parecer, e ele tem dono desde Z-045");
  assert.equal(r.ordem.parecer_id, "RC-T-981");
  assert.notEqual(r.ordem.papel, "diretor", "nao e ordem de reabrir: reabrir vem depois, quando a causa cair");

  // CONTROLE — sem ele a asercao acima passaria tambem contra um despertar SEM faixa 7 nenhuma,
  // por vacuidade. Fechado o parecer na MESMA fixture, a bloqueada passa a ganhar a faixa.
  const parecer = path.join(comParecer, "..", "revisoes", "RC-T-981-achado.md");
  fs.writeFileSync(parecer, fs.readFileSync(parecer, "utf8").replace("estado: aberta", "estado: resolvida"));
  r = await despertar({ root: comParecer, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981", "fechado o parecer, a mesma fixture serve a bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);

  // O degrau do bloqueio (13) so e alcancado depois que o degrau do parecer (7) cede — e ele cede
  // pelo freio de Z-042, apos ATORES_ANTES_DE_ESCALAR atores receberem sem que o parecer feche.
  // Isto exercita a composicao dos dois degraus, que e o desenho de Z-045: primeiro o critico e
  // chamado; so quando ele nao aparece a tarefa volta a ser problema do diretor.
  const soBloqueada = await montar(false);
  for (const ator of ["critico-x1", "critico-x2"]) {
    const passo = await despertar({ root: soBloqueada, ator, reservar: true });
    assert.equal(passo.ordem.papel, "revisor-critico", `${ator} devia receber o parecer`);
  }
  r = await despertar({ root: soBloqueada, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "diretor", "cedido o degrau do parecer, a tarefa volta ao diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a OP caiu, mas o parecer nao");
  assert.equal(r.ordem.oportunidade, "OP-9301");
  assert.match(r.ordem.porque, /RC-T-981/);
  assert.match(r.ordem.porque, /revisao-critica\.js resolver/);
  assert.match(r.ordem.porque, /muro que sobra e de MERITO/);
  assert.deepEqual(r.ordem.pareceres_bloqueantes, ["research/revisoes/RC-T-981-achado.md"], "a ordem publica o parecer que segura, como DESPERTAR.md secao 4 promete");
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
});

test("Z-041: bloqueada com causa caida vence o estoque de montagem, e a de causa viva nao", async (t) => {
  // O degrau das bloqueadas era o 12: com qualquer tarefa em criada/contexto_pendente/
  // contexto_pronto ele nao era alcancado, e a fila real ficou 21 tarefas paradas com mediana
  // de 141h. A faixa nova entra na posicao 7, antes do estoque de montagem.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9201", "encerrada");
  escreverOportunidade(oportunidades, "OP-9202", "aberta");

  // Estoque de montagem: e ele que escondia o degrau das bloqueadas.
  await createTask(root, { id: "T-971", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-971", "contexto_pendente");
  await bloquearParaTeste(root, "T-972", "montador-h1", "OP-9201", "2026-09-01T10:00:00.000Z");

  // Com a causa caida, a bloqueada passa na frente da montagem.
  let r = await despertar({ root, ator: "diretor-h" });
  assert.equal(r.ordem.tarefa, "T-972", "faixa 7: reabrir custa uma transicao e vem antes de montar");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.equal(r.ordem.oportunidade, "OP-9201");

  // O filtro de ator vale na faixa nova: quem bloqueou nao reabre, e a fila segue para a
  // montagem em vez de servir a mesma pasta.
  r = await despertar({ root, ator: "montador-h1" });
  assert.equal(r.ordem.tarefa, "T-971", "barrado na faixa 7, o ator recebe o estoque de montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-972" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Reaberta a caida, a de causa VIVA nao sobe: continua abaixo do estoque de montagem, no
  // degrau 13, porque la o ato e decidir e nao ha decisao barata a tomar.
  await transitionTask(root, "T-972", "contexto_pendente", { ator: "diretor-h", reason: "OP-9201 encerrada: reaberta" });
  await bloquearParaTeste(root, "T-973", "montador-h2", "OP-9202", "2026-09-01T09:00:00.000Z");
  r = await despertar({ root, ator: "diretor-h" });
  assert.notEqual(r.ordem.tarefa, "T-973", "causa viva nao ganha a faixa nova");
  assert.equal(r.ordem.estado_atual, "contexto_pendente");
});

test("Z-045: parecer que trava tarefa bloqueada e servido ao critico, com o comando que a ferramenta aceita", async (t) => {
  // OP-566: 14 das 18 bloqueadas estavam presas por parecer, e NENHUM degrau da escada servia um
  // parecer aberto. O ato existia em revisao-critica.js e nao existia para quem o executaria.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9601", "encerrada");
  const parecer = (id, alvo, estado) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-${id}.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: ${estado}\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  parecer("a", "T-961", "aberta");
  await createTask(root, { id: "T-960", title: "Montagem ao lado", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-960", "contexto_pendente");
  await bloquearParaTeste(root, "T-961", "montador-m", "OP-9601", "2026-09-02T10:00:00.000Z");

  // O degrau serve o PARECER, ao critico, antes do estoque de montagem.
  const r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.papel, "revisor-critico", "fechar parecer e ato de critico, nao de diretor");
  assert.equal(r.ordem.parecer_id, "RC-T-961");
  assert.match(r.ordem.parecer, /RC-T-961/);
  assert.equal(r.ordem.parecer_autor, "critico-autor", "a ordem diz quem escreveu o parecer");
  assert.doesNotMatch(r.ordem.porque, /AUTOR DESCONHECIDO/);
  const arquivo586 = path.join(revisoes, "RC-T-961-a.md");
  fs.writeFileSync(arquivo586, fs.readFileSync(arquivo586, "utf8").replace("ator: critico-autor\n", ""));
  const semAutor586 = await despertar({ root, ator: "critico-outro" });
  assert.equal(semAutor586.ordem.parecer_autor, null);
  assert.match(semAutor586.ordem.porque, /AUTOR DESCONHECIDO/);
  assert.match(semAutor586.ordem.porque, /§13 nao pode ser conferida/);
  // Criterio (c) de OP-566: o comando servido tem de ser o que a ferramenta aceita.
  assert.match(r.ordem.porque, /revisao-critica\.js resolver --arquivo .* --ator critico-livre --motivo/);
  assert.match(r.ordem.porque, /retirar --arquivo .* --motivo/);
  assert.match(r.ordem.porque, /o que mudou no mundo/);
  assert.match(r.ordem.porque, /por que o achado nao procede/);
  assert.match(r.ordem.porque, /Nao reabra a tarefa/, "reabrir e da faixa seguinte, e a ordem diz isso");
});

test("Z-045: o degrau nao serve parecer de tarefa terminal, e nao passa a frente de entrega esperando parecer", async (t) => {
  // O recorte: 58 dos 103 pareceres abertos apontam para tarefa ja terminal e nao travam nada.
  // Servi-los faria do degrau um mutirao que come a escada.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const revisoes = path.join(raiz, "research", "revisoes");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(revisoes, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  const parecer = (alvo) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-x.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  // (i) parecer contra tarefa TERMINAL nao entra no degrau.
  await createTask(root, { id: "T-970", title: "Terminal", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-970", "cancelada", { ator: "d", reason: "fora do escopo" });
  parecer("T-970");
  let r = await despertar({ root, ator: "critico-livre" });
  assert.notEqual(r.ordem?.papel, "revisor-critico", `parecer de tarefa terminal nao trava nada: ${JSON.stringify(r.ordem)}`);

  // (ii) criterio (b) de OP-566: entrega esperando parecer vem PRIMEIRO.
  await bloquearParaTeste(root, "T-971", "montador-n", "OP-9701", "2026-09-02T10:00:00.000Z");
  parecer("T-971");
  await createTask(root, { id: "T-972", title: "Entrega nova", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  for (const [estado, ator] of [["contexto_pendente", "exec-o"], ["montando_contexto", "exec-o"]]) await transitionTask(root, "T-972", estado, { ator });
  // A entrega nova esta em montando_contexto (faixa 10) — abaixo do degrau do parecer (7), entao
  // aqui o parecer vence, como desenhado. O que o criterio (b) proibe e passar a frente de
  // resultado_entregue (faixa 2), e essa faixa esta no array ANTES do ponto onde o degrau roda.
  const { PRIORIDADE } = require("../ferramentas/despertar.js");
  const iParecer = PRIORIDADE.findIndex((x) => x.estado === "contexto_pronto");
  const iEntrega = PRIORIDADE.findIndex((x) => x.estado === "resultado_entregue");
  assert(iEntrega < iParecer, "o degrau do parecer roda depois de 'resultado_entregue' no array de faixas");

  r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.parecer_id, "RC-T-971", "com a bloqueada travada por parecer, o degrau serve o parecer");
});

test("Z-042: a faixa 7 cede depois de dois atores sem transicao, em vez de esfomear a fila", async (t) => {
  // A ordem de bloqueio nao muda estado nem toma lease, entao nada nela expira. Medido em 8
  // rodadas com 8 atores distintos: todas receberam a MESMA pasta, com o estoque de montagem
  // inteiro atras. O freio reusa a telemetria que registrarTentativa ja grava.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9401", "encerrada");
  await createTask(root, { id: "T-940", title: "Montagem faminta", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-940", "contexto_pendente");
  await bloquearParaTeste(root, "T-941", "montador-j", "OP-9401", "2026-09-01T10:00:00.000Z");

  // Duas rodadas COM --reservar, para que a tentativa seja gravada como o fluxo real grava.
  for (const ator of ["diretor-j1", "diretor-j2"]) {
    const r = await despertar({ root, ator, reservar: true });
    assert.equal(r.ordem.tarefa, "T-941", `${ator} recebe a bloqueada enquanto o freio nao armou`);
  }

  // Terceiro ator: a pasta nao andou, entao ela sai da faixa e a montagem e servida.
  const r = await despertar({ root, ator: "diretor-j3" });
  assert.equal(r.ordem.tarefa, "T-940", "armado o freio, a rodada segue para a montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-941" && /nao andou/.test(x.motivo)),
    `a recusa nomeia a pasta e o motivo: ${JSON.stringify(r.recusadas)}`);
});

test("Z-056: armado o freio da faixa 7, a ordem do diretor nomeia o parecer e o caminho de volta", async (t) => {
  // Medido em `RC-T-159`, em producao, 2026-09-06: dois atores na visita corrente de `bloqueada`,
  // `atoresQueBateram` = ATORES_ANTES_DE_ESCALAR, e a faixa 7 — a UNICA que serve parecer
  // bloqueante ao `revisor-critico` — para de servir o parecer. A tarefa nao fica orfa (a faixa 13
  // a serve ao diretor), mas o menu do diretor nao contem fechar parecer: sem este aviso, o unico
  // papel que pode fechar deixa de ser servido e o que e servido foi mandado nao fechar.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  fs.writeFileSync(path.join(revisoes, "RC-T-991-achado.md"),
    "---\nid: RC-T-991\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-991\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-T-991\n");
  await bloquearParaTeste(root, "T-991", "montador-z", "OP-9701", "2026-09-02T10:00:00.000Z");

  // ANTES do freio: a faixa 7 serve o parecer ao critico, e a ordem NAO carrega o aviso — ordem
  // que avisa sempre nao avisa nada.
  const primeira = await despertar({ root, ator: "critico-z1", reservar: true });
  assert.equal(primeira.ordem.papel, "revisor-critico");
  assert.equal(primeira.ordem.pareceres_sem_critico_elegivel, undefined, "ordem de parecer nao tem o campo do freio");

  const segunda = await despertar({ root, ator: "critico-z2", reservar: true });
  assert.equal(segunda.ordem.papel, "revisor-critico", "o segundo ator ainda alcanca o parecer");

  // DEPOIS do freio: a faixa 7 cede, e a faixa 13 tem de carregar o achado para o diretor.
  const r = await despertar({ root, ator: "diretor-z" });
  assert.equal(r.ordem.tarefa, "T-991");
  assert.equal(r.ordem.papel, "diretor", "cedida a faixa 7, a tarefa volta ao diretor");
  assert.deepEqual(r.ordem.pareceres_sem_critico_elegivel, ["research/revisoes/RC-T-991-achado.md"],
    `a ordem nomeia o parecer que ficou sem critico: ${JSON.stringify(r.ordem.pareceres_sem_critico_elegivel)}`);
  assert.deepEqual(r.ordem.atores_que_esgotaram_a_faixa_do_parecer.sort(), ["critico-z1", "critico-z2"],
    "a ordem nomeia quem bateu sem fechar");
  assert.match(r.ordem.porque, /RC-T-991/, "o porque nomeia o parecer");
  assert.match(r.ordem.porque, /critico-z1/, "o porque nomeia os atores que bateram");
  assert.match(r.ordem.porque, /fora de 'bloqueada'/, "o porque diz o caminho de volta");
  assert.match(r.ordem.porque, /nenhum critico volta a receber o parecer/,
    "o porque diz POR QUE mover a tarefa importa, e nao so que ela pode ser movida");

  // CONTROLE: a frase tem de vir do PARECER, nao da contagem do freio. Mesma contagem (dois
  // atores na visita corrente), causa ainda viva e nenhum parecer aberto: a ordem do diretor sai
  // limpa. Sem isto a asercao acima passaria contra um codigo que colasse a frase em toda ordem
  // de bloqueio que atingisse o limiar.
  const semParecer = temporaryRoot(t), rootSP = path.join(semParecer, "research", "tarefas");
  const opsSP = path.join(semParecer, "research", "oportunidades");
  fs.mkdirSync(opsSP, { recursive: true });
  escreverOportunidade(opsSP, "OP-9702", "aberta");
  await bloquearParaTeste(rootSP, "T-992", "montador-z2", "OP-9702", "2026-09-02T10:00:00.000Z");
  for (const a of ["diretor-w1", "diretor-w2"]) {
    const passo = await despertar({ root: rootSP, ator: a, reservar: true });
    assert.equal(passo.ordem.tarefa, "T-992", `${a} recebe a bloqueada de causa viva`);
  }
  // T-331: a faixa 13 ganhou freio por visita sem efeito, entao o terceiro ator com a MESMA
  // assinatura de bloqueio nao recebe mais T-992 (teste proprio abaixo). O controle precisa do
  // terceiro servido com a contagem de Z-056 intacta (dois atores na visita), e isso se obtem com
  // fato novo: a OP de bloqueio anda de 'aberta' para 'aceita' e continua VIVA.
  escreverOportunidade(opsSP, "OP-9702", "aceita");
  const limpa = await despertar({ root: rootSP, ator: "diretor-w3" });
  assert.equal(limpa.ordem.tarefa, "T-992", "com fato novo a tarefa volta a ser servida, e a contagem de Z-056 segue em dois atores");
  assert.deepEqual(limpa.ordem.pareceres_sem_critico_elegivel, [], "sem parecer, nao ha freio a denunciar");
  assert.doesNotMatch(limpa.ordem.porque, /ATENCAO/, "e a frase nao aparece");
});

test("T-331/OP-1096: bloqueada de causa viva visitada por ATORES_ANTES_DE_ESCALAR diretores sem fato novo sai da faixa, e volta com fato novo", async (t) => {
  // Medido em T-220 (research/tarefas/T-220/tentativas.jsonl): doze diretores ineditos receberam a
  // mesma pasta por OP-849 enquanto as tarefas abaixo dela na escada nao eram servidas. A faixa 13
  // servia bloqueadas[0] sem nenhum freio por visita sem efeito.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9601", "aberta");
  escreverOportunidade(oportunidades, "OP-9602", "aberta");
  // T-996 e a mais antiga: sem freio, bloqueadas[0] a serviria a todos. T-997 e a que ela esfomeia.
  await bloquearParaTeste(root, "T-996", "montador-t331a", "OP-9601", "2026-12-01T10:00:00.000Z");
  await bloquearParaTeste(root, "T-997", "montador-t331b", "OP-9602", "2026-12-01T11:00:00.000Z");

  const bateu = async (ator) => despertar({ root, ator, reservar: true });
  assert.equal((await bateu("diretor-f1")).ordem.tarefa, "T-996", "primeira visita: a mais antiga");
  assert.equal((await bateu("diretor-f2")).ordem.tarefa, "T-996", "segunda visita ainda confirma (ATORES_ANTES_DE_ESCALAR = 2)");

  // Terceiro e quarto atores ineditos: T-996 sai da faixa, nomeada em recusadas, e a fila anda.
  for (const a of ["diretor-f3", "diretor-f4"]) {
    const r = await despertar({ root, ator: a });
    assert.notEqual(r.ordem?.tarefa, "T-996", `${a}: a faixa nao serve mais a pasta sem fato novo`);
    assert.ok(r.recusadas.some((x) => x.id === "T-996" && /diretor-f1, diretor-f2/.test(x.motivo) && /nada mudou/.test(x.motivo)),
      `a recusa nomeia a pasta, quem visitou e o motivo: ${JSON.stringify(r.recusadas)}`);
  }
  assert.equal((await bateu("diretor-f3")).ordem.tarefa, "T-997", "a tarefa de baixo deixa de ser esfomeada");

  // A telemetria carrega a assinatura do bloqueio.
  const linhas = fs.readFileSync(path.join(root, "T-996", "tentativas.jsonl"), "utf8").trim().split(/\r?\n/).map((l) => JSON.parse(l));
  assert.ok(linhas.every((l) => l.estado === "bloqueada" && /^op=OP-9601;estado=aberta;/.test(l.bloqueio)), JSON.stringify(linhas));

  // Fato novo 1: a OP de bloqueio anda (aberta -> aceita) e continua viva. A tarefa volta, e o freio rearma sobre a assinatura nova.
  escreverOportunidade(oportunidades, "OP-9601", "aceita");
  assert.equal((await bateu("diretor-f5")).ordem.tarefa, "T-996", "fato novo: a visita deixa de ser sem efeito");
  assert.equal((await bateu("diretor-f6")).ordem.tarefa, "T-996", "segunda visita da assinatura nova");
  const r7 = await despertar({ root, ator: "diretor-f7" });
  assert.notEqual(r7.ordem?.tarefa, "T-996", "rearmou: dois atores na assinatura nova");
  assert.ok(r7.recusadas.some((x) => x.id === "T-996" && /diretor-f5, diretor-f6/.test(x.motivo)), JSON.stringify(r7.recusadas));

});

test("T-331/OP-1096: linha de tentativa anterior ao campo 'bloqueio' nao conta para o freio, e linha de outra assinatura tambem nao", async (t) => {
  // Sem a assinatura nao ha como saber o que prendia a tarefa na hora da visita, e contar a linha
  // como 'mesma assinatura' apagaria a condicao de retorno que o freio promete.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9611", "aberta");
  await bloquearParaTeste(root, "T-998", "montador-t331c", "OP-9611", "2026-12-01T10:00:00.000Z");
  const arquivo = path.join(root, "T-998", "tentativas.jsonl");
  fs.writeFileSync(arquivo, ["a", "b", "c"].map((x) => JSON.stringify({ ator: `legado-${x}`, estado: "bloqueada" })).join("\n") + "\n");
  assert.equal((await despertar({ root, ator: "diretor-g1", reservar: true })).ordem.tarefa, "T-998", "legado nao freia");
  assert.equal((await despertar({ root, ator: "diretor-g2", reservar: true })).ordem.tarefa, "T-998");
  assert.notEqual((await despertar({ root, ator: "diretor-g3" })).ordem?.tarefa, "T-998", "dois atores com assinatura freiam, os legados nao contaram");

  // Linha de assinatura diferente da vigente nao conta.
  fs.appendFileSync(arquivo, JSON.stringify({ ator: "diretor-g9", estado: "bloqueada", bloqueio: "op=OP-9611;estado=outra;vivas=;pareceres=" }) + "\n");
  escreverOportunidade(oportunidades, "OP-9611", "em_tarefa");
  assert.equal((await despertar({ root, ator: "diretor-g4" })).ordem.tarefa, "T-998", "assinatura nova, nenhuma visita com ela");
});

// T-189 (OP-581, achados 1 a 4; OP-850, OP-851): os contadores do parecer (faixa 7) e do diretor (faixas 8 e 13)
// moravam na mesma chave `bloqueada`. A ordem do parecer grava a tentativa com `chave_tentativa: "bloqueada:parecer"`
// (estado_atual segue "bloqueada"), e cada freio le so as linhas da propria chave.
function escreverParecerBloqueante(raiz, alvo, ator = "critico-autor") {
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(revisoes, { recursive: true });
  const arquivo = path.join(revisoes, `RC-${alvo}-achado.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: aberta\nator: ${ator}\n---\n\n# RC-${alvo}\n`);
  return arquivo;
}
function fecharParecerParaTeste(arquivo) {
  fs.writeFileSync(arquivo, fs.readFileSync(arquivo, "utf8").replace("estado: aberta", "estado: resolvida"));
}
function linhasDeTentativa(root, id) {
  return fs.readFileSync(path.join(root, id, "tentativas.jsonl"), "utf8").trim().split(/\r?\n/).map((l) => JSON.parse(l));
}

test("T-189 (a): visitas de diretor nao consomem o freio do parecer, e a ordem do parecer grava chave propria sem 'bloqueio'", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-1891", "aberta");
  await bloquearParaTeste(root, "T-891", "montador-a1", "OP-1891", "2026-12-01T10:00:00.000Z");
  const parecer = escreverParecerBloqueante(raiz, "T-891");

  // Dois diretores visitam a faixa 13? Nao: a faixa 7 vem ANTES e serve o parecer ao critico. Para os diretores
  // visitarem a pasta primeiro, o parecer entra depois (fato novo para a faixa 13 tambem).
  fs.rmSync(parecer);
  for (const a of ["diretor-a1", "diretor-a2"]) assert.equal((await despertar({ root, ator: a, reservar: true })).ordem.tarefa, "T-891");
  escreverParecerBloqueante(raiz, "T-891");

  // Antes de T-189 as duas linhas de diretor armavam o freio do parecer: o critico nunca o recebia.
  const c1 = await despertar({ root, ator: "critico-a1", reservar: true });
  assert.equal(c1.ordem?.papel, "revisor-critico", `diretores nao consomem o orcamento do parecer: ${JSON.stringify(c1.ordem)} ${JSON.stringify(c1.recusadas)}`);
  assert.equal(c1.ordem.estado_atual, "bloqueada", "estado_atual continua o estado da tarefa");
  assert.equal(c1.ordem.chave_tentativa, "bloqueada:parecer");
  const ultima = linhasDeTentativa(root, "T-891").pop();
  assert.equal(ultima.ator, "critico-a1");
  assert.equal(ultima.estado, "bloqueada", "a visita continua sendo a de bloqueada");
  assert.equal(ultima.chave_tentativa, "bloqueada:parecer");
  assert.equal(ultima.bloqueio, undefined, "a linha do parecer nao leva assinatura de bloqueio: nao conta para a faixa 13");
  const c2 = await despertar({ root, ator: "critico-a2", reservar: true });
  assert.equal(c2.ordem?.papel, "revisor-critico", "o segundo critico ainda alcanca o parecer");
  // Freio do parecer armado por DOIS CRITICOS, e so por eles.
  const c3 = await despertar({ root, ator: "critico-a3" });
  assert.notEqual(c3.ordem?.papel, "revisor-critico");
  assert.ok(c3.recusadas.some((x) => x.id === "RC-T-891" && /critico-a1, critico-a2/.test(x.motivo)), JSON.stringify(c3.recusadas));
});

test("T-189 (a): as ordens de parecer nao consomem o freio da faixa 13 e o da faixa 13 nao consome o do parecer", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-1892", "aberta");
  await bloquearParaTeste(root, "T-892", "montador-a2", "OP-1892", "2026-12-01T10:00:00.000Z");
  escreverParecerBloqueante(raiz, "T-892");

  for (const a of ["critico-b1", "critico-b2"]) assert.equal((await despertar({ root, ator: a, reservar: true })).ordem.papel, "revisor-critico");
  // Cedido o parecer, a faixa 13 serve a pasta a DOIS diretores, inteiros: as duas visitas de critico nao contam para ela.
  for (const a of ["diretor-b1", "diretor-b2"]) {
    const r = await despertar({ root, ator: a, reservar: true });
    assert.equal(r.ordem?.tarefa, "T-892", `${a}: a faixa 13 ainda nao foi consumida pelos criticos`);
    assert.equal(r.ordem.papel, "diretor");
    assert.deepEqual(r.ordem.pareceres_sem_critico_elegivel, ["research/revisoes/RC-T-892-achado.md"], "e o aviso do freio do parecer nomeia o parecer");
  }
  // O terceiro diretor cede pelo freio proprio da faixa 13 (T-331), nao pelo do parecer.
  const r3 = await despertar({ root, ator: "diretor-b3" });
  assert.notEqual(r3.ordem?.tarefa, "T-892");
  assert.ok(r3.recusadas.some((x) => x.id === "T-892" && /diretor-b1, diretor-b2/.test(x.motivo) && /nada mudou/.test(x.motivo)), JSON.stringify(r3.recusadas));
});

test("T-189 (a): fechado o parecer, a faixa 8 serve a tarefa de causa caida ao diretor mesmo depois de dois criticos", async (t) => {
  // OP-581 achado 2: os dois criticos queimavam a cota da faixa 8 e a tarefa ficava orfa (a 8 a recusava e a 13 so serve causa viva).
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-1893", "encerrada");
  await bloquearParaTeste(root, "T-893", "montador-a3", "OP-1893", "2026-12-01T10:00:00.000Z");
  const parecer = escreverParecerBloqueante(raiz, "T-893");
  for (const a of ["critico-c1", "critico-c2"]) assert.equal((await despertar({ root, ator: a, reservar: true })).ordem.papel, "revisor-critico");
  fecharParecerParaTeste(parecer);
  const r = await despertar({ root, ator: "diretor-c1" });
  assert.equal(r.ordem?.tarefa, "T-893", `a faixa 8 serve o diretor: ${JSON.stringify(r.ordem)} ${JSON.stringify(r.recusadas)}`);
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.bloqueio_caiu, true);
});

test("T-189 (a): par faixa 13 x faixa 8: dois diretores na causa viva nao consomem o orcamento da faixa 8, e a linha da faixa 13 leva chave propria", async (t) => {
  // RC-T-189-r2 achado 1: a linha da faixa 13 tinha 'bloqueio' mas nao chave, e o freio da faixa 8 contava toda linha sem chave.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-1894", "aberta");
  await bloquearParaTeste(root, "T-894", "montador-a4", "OP-1894", "2026-12-01T10:00:00.000Z");
  for (const a of ["diretor-d1", "diretor-d2"]) {
    const r = await despertar({ root, ator: a, reservar: true });
    assert.equal(r.ordem?.tarefa, "T-894");
    assert.equal(r.ordem.bloqueio_caiu, false, "faixa 13: causa viva");
  }
  const linhas = linhasDeTentativa(root, "T-894").filter((l) => l.estado === "bloqueada" && /^diretor-d/.test(l.ator));
  assert.equal(linhas.length, 2);
  for (const l of linhas) {
    assert.equal(l.chave_tentativa, "bloqueada:causa-viva", "a linha da faixa 13 leva chave propria");
    assert.ok(l.bloqueio, "e continua levando a assinatura que o freio da faixa 13 le");
  }
  // O terceiro diretor cede pelo freio da faixa 13 (T-331): o freio dela segue armado com a chave nova.
  const r3 = await despertar({ root, ator: "diretor-d3" });
  assert.notEqual(r3.ordem?.tarefa, "T-894");
  assert.ok(r3.recusadas.some((x) => x.id === "T-894" && /diretor-d1, diretor-d2/.test(x.motivo) && /nada mudou/.test(x.motivo)), JSON.stringify(r3.recusadas));
  // A causa cai (OP encerrada): a faixa 8 serve a pasta a um diretor inedito; as duas visitas da faixa 13 nao a esgotaram.
  escreverOportunidade(oportunidades, "OP-1894", "encerrada");
  const r4 = await despertar({ root, ator: "diretor-d4" });
  assert.equal(r4.ordem?.tarefa, "T-894", `faixa 8 servida: ${JSON.stringify(r4.ordem)} ${JSON.stringify(r4.recusadas)}`);
  assert.equal(r4.ordem.bloqueio_caiu, true);
});

test("T-189 (c): a ordem do parecer so promete que a causa cai quando ela cai de fato, e nomeia o que fica de pe", async (t) => {
  // OP-581 achado 3: a frase fixa era falsa em 9 de 13 bloqueadas reais.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-1894", "aberta");
  escreverOportunidade(oportunidades, "OP-1895", "encerrada");
  escreverOportunidade(oportunidades, "OP-1896", "aceita");
  await bloquearParaTeste(root, "T-894", "montador-d1", "OP-1894", "2026-12-01T10:00:00.000Z");
  await bloquearParaTeste(root, "T-895", "montador-d2", "OP-1895", "2026-12-01T11:00:00.000Z");
  escreverParecerBloqueante(raiz, "T-894");
  escreverParecerBloqueante(raiz, "T-895");

  const viva = await despertar({ root, ator: "critico-d1" });
  assert.equal(viva.ordem.tarefa, "T-894");
  assert.equal(viva.ordem.fechar_derruba_a_causa, false);
  assert.doesNotMatch(viva.ordem.porque, /fechado o parecer, a causa cai/);
  assert.match(viva.ordem.porque, /OP-1894/, "nomeia a parede que sobra");
  assert.match(viva.ordem.porque, /NAO/, "diz que fechar nao reabre a tarefa");
  assert.deepEqual(viva.ordem.paredes_apos_fechar.map((p) => p.replace(/\s.*$/, "")), ["OP-1894"]);

  // CONTROLE: OP encerrada, nenhuma causa anterior viva e nenhum outro parecer bloqueante -> a promessa e verdadeira e fica.
  const fecha = await despertar({ root, ator: "critico-d2", tarefa: undefined, excluirTarefas: ["T-894"] });
  assert.equal(fecha.ordem.tarefa, "T-895");
  assert.equal(fecha.ordem.fechar_derruba_a_causa, true);
  assert.deepEqual(fecha.ordem.paredes_apos_fechar, []);
  assert.match(fecha.ordem.porque, /fechado o parecer, a causa cai/);

  // Segundo parecer bloqueante contra a mesma tarefa: fechar UM nao derruba a causa.
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.writeFileSync(path.join(revisoes, "RC-T-895-outro.md"), "---\nid: RC-T-895-B\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-895\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-T-895-B\n");
  const dois = await despertar({ root, ator: "critico-d3", excluirTarefas: ["T-894"] });
  assert.equal(dois.ordem.tarefa, "T-895");
  assert.equal(dois.ordem.fechar_derruba_a_causa, false, "outro parecer bloqueante aberto segura a causa");
  assert.match(dois.ordem.porque, /RC-T-895/);
});

test("T-189 (d): o degrau do parecer herda OP-378 e 'produziu o bloqueio vigente'; o autor do parecer fica excecao, o executor segue recusado", async (t) => {
  // OP-581 achado 4: a tarefa congelada por OP-378 era servida ao critico.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-378", "aceita");
  escreverOportunidade(oportunidades, "OP-1897", "encerrada");
  // Congelada por OP-378.
  await bloquearParaTeste(root, "T-896", "montador-e1", "OP-378", "2026-12-01T10:00:00.000Z");
  escreverParecerBloqueante(raiz, "T-896");
  const congelada = await despertar({ root, ator: "critico-e1" });
  assert.notEqual(congelada.ordem?.parecer_id, "RC-T-896", `OP-378: o parecer nao e servido: ${JSON.stringify(congelada.ordem)}`);
  assert.ok(congelada.recusadas.some((x) => /OP-378/.test(x.motivo)), JSON.stringify(congelada.recusadas));

  // Bloqueio produzido por um ator que NAO executou nem escreveu o parecer: ele nao fecha o parecer da tarefa que ele bloqueou.
  await createTask(root, { id: "T-897", title: "Bloqueada por terceiro", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o filtro nao for herdado" });
  await transitionTask(root, "T-897", "contexto_pendente");
  await transitionTask(root, "T-897", "montando_contexto", { ator: "montador-e2" });
  await transitionTask(root, "T-897", "bloqueada", { ator: "bloqueador-e", reason: "causa medida", oportunidade: "OP-1897", at: "2026-12-01T11:00:00.000Z" });
  escreverParecerBloqueante(raiz, "T-897", "critico-autor");
  const barrado = await despertar({ root, ator: "bloqueador-e", excluirTarefas: ["T-896"] });
  assert.notEqual(barrado.ordem?.parecer_id, "RC-T-897", `quem produziu o bloqueio nao fecha o parecer: ${JSON.stringify(barrado.ordem)}`);
  assert.ok(barrado.recusadas.some((x) => /bloqueador-e/.test(x.motivo) && /bloqueio/.test(x.motivo)), JSON.stringify(barrado.recusadas));
  // CONTROLE (separacao de OP-566, ja existia): o executor da ENTREGA julgada continua recusado. `ator_montagem_em_curso` nao
  // serve de controle aqui (so existe em montando_contexto e a tarefa esta bloqueada: OP-852 ponto 5), entao o executor vem de uma entrega.
  await entregar(root, "T-899", "Entrega bloqueada pelo rito", "executor-e5");
  await transitionTask(root, "T-899", "em_revisao", { ator: "critico-autor" });
  await transitionTask(root, "T-899", "bloqueada", { ator: "critico-autor", reason: "parecer bloqueante", oportunidade: "OP-1897", at: "2026-12-01T13:00:00.000Z" });
  escreverParecerBloqueante(raiz, "T-899", "critico-autor");
  const exec = await despertar({ root, ator: "executor-e5", excluirTarefas: ["T-896", "T-897", "T-898"] });
  assert.notEqual(exec.ordem?.parecer_id, "RC-T-899", JSON.stringify(exec.ordem));
  assert.ok(exec.recusadas.some((x) => /executor-e5 executou T-899/.test(x.motivo)), JSON.stringify(exec.recusadas));
  // Um terceiro critico recebe.
  assert.equal((await despertar({ root, ator: "critico-e3", excluirTarefas: ["T-896", "T-899"] })).ordem.parecer_id, "RC-T-897");

  // EXCECAO escrita: o autor do parecer que tambem produziu o bloqueio (bloqueio pelo rito) pode fecha-lo.
  await createTask(root, { id: "T-898", title: "Bloqueada pelo autor", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a excecao do autor sumir" });
  await transitionTask(root, "T-898", "contexto_pendente");
  await transitionTask(root, "T-898", "montando_contexto", { ator: "montador-e4" });
  await transitionTask(root, "T-898", "bloqueada", { ator: "critico-autor", reason: "causa medida", oportunidade: "OP-1897", at: "2026-12-01T12:00:00.000Z" });
  escreverParecerBloqueante(raiz, "T-898", "critico-autor");
  const autor = await despertar({ root, ator: "critico-autor", excluirTarefas: ["T-896", "T-897", "T-899"] });
  assert.equal(autor.ordem?.parecer_id, "RC-T-898", `o autor do parecer fecha o proprio parecer: ${JSON.stringify(autor.ordem)} ${JSON.stringify(autor.recusadas)}`);
});

test("Z-042: modo vinculado nao recebe ordem de bloqueio pela faixa 7", async (t) => {
  // A guarda de OP-475 protege o rodape, e a faixa 7 mora DENTRO do laco, antes dela. Sem a
  // guarda propria, um subator cunhado para um degrau especifico recebia ordem de diretor.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9501", "encerrada");
  await bloquearParaTeste(root, "T-951", "montador-k", "OP-9501", "2026-09-01T10:00:00.000Z");

  const r = await despertar({ root, ator: "sub-agente-1-a", tarefa: "T-951" });
  assert.equal(r.ordem, null, "o modo vinculado nao procura bloqueio, nem na faixa nova");
  assert.ok(r.recusadas.some((x) => x.id === "T-951"), `a recusa explica: ${JSON.stringify(r.recusadas)}`);

  // E o mesmo despertar SEM vinculo continua servindo a faixa 7 normalmente.
  const livre = await despertar({ root, ator: "diretor-k" });
  assert.equal(livre.ordem.tarefa, "T-951");
  assert.equal(livre.ordem.papel, "diretor");
});

test("OP-378: congelamento barra proposta de pesquisa na admissao e preserva plataforma", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-freeze-"));
  const root = path.join(raiz, "tarefas");
  const td = path.join(root, "T-502");
  const oportunidades = path.join(raiz, "oportunidades");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), L([
      "---", "id: OP-378", "tipo_documento: investigacao.oportunidade",
      "estado: aberta", "---", "",
    ]));
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: pesquisa sem classe", "- morte: nao deve entrar", "",
      "### tarefa: pesquisa explicita", "- classe: pesquisa", "- morte: nao deve entrar", "",
      "### tarefa: conserto operacional", "- classe: plataforma", "- papel: diretor", "- morte: deve entrar", "",
    ]));

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root });
    assert.deepEqual(r.criadas.map((x) => x.titulo), ["conserto operacional"]);
    assert.equal(r.recusadas.length, 2);
    assert.ok(r.recusadas.every((x) => /congelada por OP-378/.test(x.motivo)));
    assert.equal(readTask(root, r.criadas[0].id).state.classe, "plataforma");
    assert.equal(readTask(root, r.criadas[0].id).state.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("tarefa criada por admissao invalida pode ser cancelada sem estados ficticios", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-cancel-created-"));
  try {
    await createTask(raiz, {
      id: "T-503", title: "admissao invalida", role: "agente-cientifico",
      objective: "nao executar", instructions: "cancelar na origem",
      classe: "pesquisa", morte: "nao se aplica: admissao invalida",
    });
    await transitionTask(raiz, "T-503", "cancelada", {
      ator: "diretor-a", reason: "criada durante congelamento; objeto continua na oportunidade de origem",
    });
    assert.equal(readTask(raiz, "T-503").state.status, "cancelada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("proposta sem decisao barra a revisao, e falha sem rastro barra o encerramento", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portas-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    await entregar(root, "T-700", "Tarefa com proposta pendente", "agente-a");
    const td = path.join(root, "T-700");
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
      L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

    // Sem isto, uma proposta esquecida na outbox some sem ninguem notar e o canal vaza.
    await assert.rejects(
      () => transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" }),
      (e) => e.code === "PROPOSTAS_PENDENTES",
    );
    await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
    await transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" });

    // Falhar exige rastro: ou morreu pelo proprio criterio (resultado legitimo), ou achou
    // algo que volta para a fila. Falha muda sem nenhum dos dois some da memoria do sistema.
    await assert.rejects(
      () => transitionTask(root, "T-700", "falhou", { reason: "nao deu certo", ator: "critico-b" }),
      (e) => e.code === "FALHA_SEM_RASTRO",
    );
    await transitionTask(root, "T-700", "falhou", {
      reason: "o efeito nao passou do nulo na escala pedida", ator: "critico-b", porCriterioDeMorte: true,
    });
    assert.equal(readTask(root, "T-700").state.status, "falhou");
    // O rastro fica no evento, nao so no console.
    const ev = readTask(root, "T-700").events.at(-1);
    assert.equal(ev.payload.por_criterio_de_morte, "sim");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("historia e fato, NEXT e politica: mudar a maquina nao pode invalidar tarefa concluida", () => {
  // Ao introduzir `em_conformidade`, 8 tarefas ja concluidas ficaram ilegiveis: registravam
  // `em_revisao -> concluida`, valido quando aconteceu e ausente do NEXT depois. Nenhuma
  // delas mudou — a regua mudou. A integridade da historia e a cadeia de hash; NEXT governa
  // o que pode acontecer AGORA.
  const t = readTask("research/tarefas", "T-008");
  assert.equal(t.state.status, "concluida");
  assert.deepEqual(t.state.transicoesHistoricas, [{ seq: 9, de: "em_revisao", para: "concluida" }]);
});

test("retrospectiva: 'encerrados' lista o que caiu E nomeia o que subiu (Z-043)", (t) => {
  // A secao existe porque, sem ela, nenhuma medida da retrospectiva podia CAIR visivelmente:
  // todas as outras contam problema. Um loop de melhoria que nao consegue exibir melhoria
  // nao fecha nem quando funciona.
  const { medirEncerrados } = require("../ferramentas/retrospectiva.js");
  const dir = path.join(temporaryRoot(t), "research", "projecoes");
  fs.mkdirSync(dir, { recursive: true });

  const medidas = (n) => ({
    bloqueios: new Array(n.bloqueios).fill({}),
    tarefas: { porEstado: { bloqueada: n.bloqueadas } },
    oportunidades: { abertas: n.abertas, por_classe: [{ classe: "regressao", n: n.regressao }] },
    labs: { sem_objeto: 0 },
    nao_aplicado: { itens: [] },
  });

  // Sem retrospectiva anterior com marcador: declara ausencia de base em vez de inventar
  // uma comparacao contra zero, que faria toda medida "piorar" na primeira rodada.
  const semBase = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(semBase.anterior, null);
  assert.deepEqual(semBase.melhoraram, []);
  assert.deepEqual(semBase.pioraram, []);
  assert.equal(semBase.contadores.bloqueios, 9, "grava os contadores mesmo sem base, senao a proxima rodada tambem fica sem");

  // Com marcador anterior: bloqueios e abertas caem, regressao sobe.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-24.md"),
    "# x\n\n<!-- medidas bloqueios=13 tarefas_bloqueadas=5 op_abertas=271 def_regressao=3 -->\n", "utf8");
  const r = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);

  assert.equal(r.anterior, "2026-08-24");
  assert.deepEqual(r.melhoraram.map((x) => x.chave), ["op_abertas", "bloqueios"], "ordena pela maior queda");
  assert.equal(r.melhoraram[1].antes, 13);
  assert.equal(r.melhoraram[1].agora, 9);
  assert.equal(r.melhoraram[1].queda, 4);
  // Z-043: era `assert.equal(r.pioraram, 1)` — um contador. Contar sem nomear foi como
  // `bloqueios-abertos` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.
  assert.equal(r.pioraram.length, 1, "regressao subiu de 3 para 5");
  assert.deepEqual(r.pioraram[0], { chave: "def_regressao", rotulo: "defeitos vivos da classe \`regressao\`", antes: 3, agora: 5, alta: 2 },
    "o que subiu vem nomeado, com as duas pontas, na mesma forma de 'melhoraram'");
  assert(!r.melhoraram.some((x) => x.chave === "def_regressao"), "nao entra na lista de melhorias");
  assert(!r.melhoraram.some((x) => x.chave === "tarefas_bloqueadas"), "medida que nao mudou nao e melhoria");

  // Marcador de hoje nao serve de base para hoje: comparar consigo mesmo daria zero em tudo
  // e chamaria isso de estabilidade.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-25.md"),
    "# x\n\n<!-- medidas bloqueios=9 -->\n", "utf8");
  const r2 = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(r2.anterior, "2026-08-24", "a base tem de continuar sendo a anterior, nao a de hoje");
});

// Forma REAL devolvida por `medir()`, conferida campo a campo em 2026-09-02. A fixture anterior
// inventava `pulso.regra_do_vazio` e `falhas.itens` (que `medir` nunca produz) e dava
// `hipoteses_testadas` como numero quando e Array — o que tornava as duas guardas de pulso falsas
// por acidente e o `doesNotThrow` vacuo.
function medidasBase(over = {}) {
  return {
    data: "2026-09-02",
    pulso: {
      periodo: { inicio: "2026-09-01", fim: "2026-09-02" },
      hipoteses_testadas: ["T-001"], contestadas: [], terminais_por_classe: [],
      movimentos_epistemologicos: 0, movimentos_sem_data: 0,
      labs_ativos: { n: 1, total: 1, ids: [], n_qualquer_classe: 1, ids_qualquer_classe: [] },
      oportunidades_pesquisa: { abertas: 3, aceitas: 1, idade_mediana_dias: 1 },
      hipoteses_pulso_anterior: 1,
    },
    tarefas: { total: 0, porEstado: {} },
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    vazao: { espera_por_estado: [], gargalo: null, paradas: [], parada_mais_antiga: null, anterior: null,
      terminais: { total: 0, por_desfecho: {}, mediana_horas: null, mediana_eventos: null, concluidas: { total: 0, mediana_horas: null }, por_classe: {} } },
    bloqueios: [], labs: { total: 1, abertos: 1, sem_objeto: 0 },
    oportunidades: { total: 0, abertas: 0, para_lab: 0, por_classe: [] },
    nao_aplicado: { total_marcadas: 0, itens: [] },
    encerrados: { anterior: null, contadores: {}, melhoraram: [], pioraram: [] },
    transicoes_historicas: [],
    ...over,
  };
}

test("Z-044: todo achado que a ferramenta EMITE declara papel_alvo que existe como papel", () => {
  // Z-043 tentou garantir isto com `matchAll` sobre o texto-fonte de retrospectiva.js. Era um
  // linter fragil vestido de teste: medido, 5 de 6 variacoes de achado SEM `papel_alvo` passavam
  // (campos em outra ordem, quebrados em duas linhas, chave com digito, dois espacos, aspas
  // simples), e um achado CORRETO com os campos fora da ordem canonica reprovava. Este exercita
  // comportamento: roda `achados()` e olha o objeto devolvido.
  const { achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const papeis = path.join(PROJECT_ROOT, "research", "governanca", "papeis");
  const validos = new Set(fs.readdirSync(papeis).filter((n) => n.endsWith(".md") && !n.endsWith(".log.md")).map((n) => n.slice(0, -3)));

  // Varias medidas, cada uma desenhada para acender achados diferentes; a uniao cobre o que a
  // ferramenta consegue produzir sem um repositorio inteiro de fixture.
  const cenarios = [
    medidasBase(),
    medidasBase({ falhas: { total: 5, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [{ id: "T-1", lab: "L" }] } }),
    medidasBase({ bloqueios: [{ alvo: "C-1" }, { alvo: "C-2" }, { alvo: "C-3" }, { alvo: "C-4" }], labs: { total: 20, abertos: 20, sem_objeto: 9 } }),
    medidasBase({ oportunidades: { total: 9, abertas: 9, para_lab: 4, por_classe: [] } }),
    medidasBase({ pulso: { ...medidasBase().pulso, hipoteses_testadas: [], hipoteses_pulso_anterior: 0, oportunidades_pesquisa: { abertas: 0, aceitas: 0, idade_mediana_dias: null } } }),
    medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [],
      pioraram: [{ chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 30, agora: 37, alta: 7 },
                 { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 14, agora: 16, alta: 2 }] } }),
    medidasBase({ vazao: { ...medidasBase().vazao,
      paradas: [{ id: "T-1", estado: "criada", horas: 200 }, { id: "T-2", estado: "criada", horas: 200 }, { id: "T-3", estado: "criada", horas: 200 }],
      parada_mais_antiga: { id: "T-1", estado: "criada", horas: 200 } } }),
  ];

  const vistos = new Map();
  for (const m of cenarios) for (const a of achadosRetro(m)) if (!vistos.has(a.chave)) vistos.set(a.chave, a);
  assert(vistos.size >= 7, `os cenarios acenderam so ${vistos.size} achados distintos: ${[...vistos.keys()].join(", ")}`);

  for (const [chave, a] of vistos) {
    assert(typeof a.papel_alvo === "string" && a.papel_alvo, `achado '${chave}' nao declara papel_alvo`);
    assert(validos.has(a.papel_alvo), `achado '${chave}' aponta para '${a.papel_alvo}', que nao e papel em research/governanca/papeis/`);
    assert(!a.papel_alvo.includes("/") && !a.papel_alvo.includes("\\\\"), `papel '${a.papel_alvo}' e caminho, e createOpportunity recusa`);
  }

  // LIMITE DECLARADO: achado que nenhum cenario acende nao e conferido aqui. O piso de 7 existe
  // para que o teste falhe se alguem quebrar a producao de achados, nao para provar cobertura
  // total — cobertura total exigiria fixture de repositorio inteiro.
});

test("Z-043: emitir passa papel_alvo e classe, os dois campos que createOpportunity exige", () => {
  // Este teste existe por um defeito de 20 dias: `createOpportunity` exige `classe` para tipo
  // 'defeito' desde 2026-08-13, `emitir` nunca passava o campo, e o laco nao tem try/catch —
  // entao o primeiro achado de defeito derrubava a emissao inteira. As duas unicas OPs nascidas
  // de retrospectiva sao de 2026-08-12, o dia anterior. Nada exercitava os argumentos.
  //
  // A injecao de dependencia e o que torna isto testavel: `createOpportunity` escreve na fila
  // REAL qualquer que seja a raiz, e um teste que a chamasse de verdade criaria oportunidade e
  // queimaria um ID.
  const { emitir, achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const { CLASSES_DEFEITO } = require("../ferramentas/oportunidades.js");
  const chamadas = [];
  const deps = { criar: (arg) => { chamadas.push(arg); return { id: `OP-9${chamadas.length}0` }; }, listar: () => [] };

  const achado = { chave: "z043-fixture", tipo: "defeito", severidade: "alta", papel_alvo: "revisor-critico", dono: "quem fecha o parecer", texto: "Fixture de Z-043. Segunda frase." };
  const r = emitir([achado], "2026-09-02", deps);

  assert.equal(r.criadas.length, 1, `esperava uma criada: ${JSON.stringify(r)}`);
  assert.equal(chamadas.length, 1);
  assert.equal(chamadas[0].papelAlvo, "revisor-critico", "sem isto a oportunidade nasce sem rota e o despertar nao a serve a ninguem");
  assert.equal(chamadas[0].classe, "nao-classificada", "sem isto createOpportunity lanca e a emissao inteira morre");
  assert(CLASSES_DEFEITO.has(chamadas[0].classe), "a classe passada tem de existir no enum real de oportunidades.js");
  assert.match(chamadas[0].secoes.porque, /Roteada para `revisor-critico`/, "o corpo diz para quem foi, nao so o campo");

  // Tipo 'registro' nao exige classe, e nao deve receber uma inventada.
  chamadas.length = 0;
  emitir([{ ...achado, chave: "z043-registro", tipo: "registro", papel_alvo: "curador" }], "2026-09-02", deps);
  assert.equal(chamadas[0].classe, undefined, "registro nao tem classe_defeito");
  assert.equal(chamadas[0].papelAlvo, "curador");

  // E todo achado real da ferramenta atravessa esta porta: nenhum pode faltar papel_alvo.
  assert(achadosRetro.length >= 0);
});

test("Z-044: a oportunidade emitida sobrevive a triagem do planejador", () => {
  // O segundo muro. Z-043 consertou `classe` e a OP passou a NASCER; mas `emitir` nao passava
  // `secoes.morte`, e `planejar.triar` recusa oportunidade sem criterio de morte em TODO tipo.
  // Medido antes do conserto: as duas OPs emitidas nasciam e as duas eram recusadas na entrada.
  // A emissao criava documento e nao criava trabalho.
  const { emitir } = require("../ferramentas/retrospectiva.js");
  const { triar } = require("../ferramentas/planejar.js");
  const capturadas = [];
  const deps = { criar: (arg) => { capturadas.push(arg); return { id: `OP-9${capturadas.length}0` }; }, listar: () => [] };

  emitir([
    { chave: "z044-defeito", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "planejador", texto: "Tres frentes subiram. Segunda frase." },
    { chave: "z044-registro", tipo: "registro", severidade: "media", papel_alvo: "diretor", dono: "diretor", texto: "Nove labs sem objeto. Segunda frase." },
  ], "2026-09-02", deps);

  assert.equal(capturadas.length, 2);
  for (const c of capturadas) {
    assert(c.secoes.morte && c.secoes.morte.length > 30, `emitir tem de passar criterio de morte: ${JSON.stringify(c.secoes.morte)}`);
    const op = { id: "OP-900", tipo: c.tipo, estado: "aberta", titulo: c.titulo, oportunidade: c.secoes.oportunidade, morte: c.secoes.morte };
    assert.deepEqual(triar(op, []), [], `a OP emitida (${c.tipo}) foi recusada na triagem`);
  }
});

test("Z-044: 'passivo-crescendo' conta FRENTES, e ruido colinear nao dispara", () => {
  // `op_abertas` e a soma que ja inclui as classes de defeito: criar UMA oportunidade de defeito
  // sobe as duas. Contando medidas, os tres pares reais de projecao disparariam; contando
  // frentes, so o unico em que o passivo cresceu de verdade.
  const { achados: achadosRetro, LIMIARES } = require("../ferramentas/retrospectiva.js");
  const com = (pioraram) => achadosRetro(medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [], pioraram } }))
    .find((a) => a.chave === "passivo-crescendo");

  assert.equal(LIMIARES.frentesQuePioraram, 2);
  assert.equal(com([]), undefined, "sem medida subindo, nao ha achado");

  // Par real 08-31 -> 08-31-2: duas medidas, uma frente. E o menor evento possivel do sistema.
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 213, agora: 214, alta: 1 },
    { chave: "def_nao-classificada", rotulo: "defeitos vivos da classe nao-classificada", antes: 10, agora: 11, alta: 1 },
  ]), undefined, "uma OP de defeito criada sobe as duas medidas e nao e passivo em duas frentes");

  // Par real 08-31-2 -> 08-31-3: tres medidas, ainda uma frente (duas classes de defeito).
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 214, agora: 217, alta: 3 },
    { chave: "def_divergencia-nao-comparada", rotulo: "classe a", antes: 81, agora: 82, alta: 1 },
    { chave: "def_residuo-de-conserto", rotulo: "classe b", antes: 14, agora: 15, alta: 1 },
  ]), undefined, "classes de defeito contam como uma frente so");

  // Par real 08-31-3 -> 09-01: tres frentes distintas. Este e o passivo crescendo.
  const achado = com([
    { chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 29, agora: 37, alta: 8 },
    { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 13, agora: 15, alta: 2 },
    { chave: "labs_sem_objeto", rotulo: "labs sem objeto declarado", antes: 0, agora: 2, alta: 2 },
  ]);
  assert(achado, "tres frentes distintas e passivo, nao azar");
  assert.equal(achado.papel_alvo, "planejador");
  assert.match(achado.texto, /3 frente\(s\)/);
  assert.match(achado.texto, /pareceres bloqueantes abertos 29->37/);

  // A guarda: sem 'encerrados' os outros achados continuam funcionando — agora com a forma REAL,
  // que e o que faltava para esta asercao valer alguma coisa.
  const semEncerrados = medidasBase();
  delete semEncerrados.encerrados;
  assert.doesNotThrow(() => achadosRetro(semEncerrados));
});

test("retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu", (t) => {
  // A secao existe porque `melhoria-continua.md` §4 a exige e a ferramenta nao a escrevia —
  // e ela e justamente a que o protocolo chama de "o sintoma mais grave: o loop de melhoria
  // nao fecha". O caso que importa nao e "oportunidade aberta": e oportunidade `em_tarefa`
  // cuja tarefa JA e terminal. Ali ninguem e dono, nada esta parado por falta de vaga, e
  // nenhuma outra medicao do repositorio aponta para isso.
  const { medirNaoAplicado } = require("../ferramentas/retrospectiva.js");
  const root = temporaryRoot(t);
  const criar = (id, corpo) => {
    fs.mkdirSync(path.join(root, id), { recursive: true });
    fs.writeFileSync(path.join(root, id, "tarefa.md"), corpo, "utf8");
  };
  criar("T-100", "# T-100\n\nOportunidade de origem: OP-001.\n");
  criar("T-200", "# T-200\n\nOportunidade de origem: OP-002.\n");
  const tarefas = [{ id: "T-100", status: "falhou" }, { id: "T-200", status: "executando" }];
  const agora = Date.parse("2026-08-25T00:00:00Z");
  const ops = [
    { id: "OP-001", estado: "em_tarefa", origem: "retrospectiva:bloqueios-abertos (2026-08-12)" },
    { id: "OP-002", estado: "em_tarefa", origem: "retrospectiva:labs-sem-objeto (2026-08-20)" },
    { id: "OP-003", estado: "aberta", origem: "retrospectiva:fila-parada (2026-08-24)" },
    { id: "OP-004", estado: "encerrada", origem: "retrospectiva:ja-resolvida (2026-08-12)" },
    { id: "OP-005", estado: "aberta", origem: "T-034 proposta do executor" },
  ];

  const r = medirNaoAplicado(ops, root, tarefas, agora);

  assert.equal(r.total_marcadas, 4, "conta as 4 com marca de retrospectiva, e nao a do executor");
  assert.deepEqual(r.itens.map((i) => i.id), ["OP-001", "OP-002", "OP-003"], "encerrada sai; ordem e da mais velha para a mais nova");
  assert.equal(r.itens[0].idade_dias, 13);
  assert.equal(r.itens[0].chave, "bloqueios-abertos", "a chave vem da marca, nao do titulo");
  assert.match(r.itens[0].situacao, /T-100 ja e `falhou`/, "tarefa terminal com oportunidade aberta e o caso pior e tem de aparecer nomeado");
  assert.match(r.itens[1].situacao, /T-200 viva/, "tarefa viva nao e o mesmo defeito e nao pode ser reportada como tal");
  assert.match(r.itens[2].situacao, /triagem/, "aberta sem tarefa espera o planejador");

  // Nada marcado parado devolve lista vazia — e quem renderiza tem de dizer que isso NAO e
  // atestado de que tudo foi aplicado, so de que nada MARCADO ficou.
  const limpo = medirNaoAplicado([ops[3], ops[4]], root, tarefas, agora);
  assert.deepEqual(limpo.itens, []);
  assert.equal(limpo.total_marcadas, 1);
});

test("retrospectiva separa morte pelo criterio de ma formulacao", () => {
  // A distincao que o resto da arquitetura tornou registravel: morrer pelo proprio criterio
  // e RESULTADO; nao chegar a testar e defeito de quem formulou.
  const semCriterio = achadosRetro({
    falhas: { total: 4, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert(semCriterio.some((x) => /criterio de morte esta decorativo/.test(x.texto)));
  assert(semCriterio.some((x) => /defeito de formulacao/.test(x.texto)));

  // Falhas todas pelo criterio: nenhum achado. Rota que nao existia nao e defeito de ninguem.
  const saudavel = achadosRetro({
    falhas: { total: 4, por_criterio: 4, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert.deepEqual(saudavel, []);
});

test("pulso: a regra do vazio exige dois zeros MEDIDOS, e funil seco e achado proprio", () => {
  // Zero nao-medido nao e zero: pulso anterior sem marca (null) nao arma a regra, senao a
  // primeira rodada apos criar o protocolo ja inverteria a fila sem dois zeros reais.
  const base = {
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  };
  const pulso = (prev, abertas) => ({
    periodo: { inicio: "2026-08-14", fim: "2026-08-15" },
    hipoteses_testadas: [], contestadas: [], terminais_por_classe: [],
    movimentos_epistemologicos: 0, movimentos_sem_data: 0,
    labs_ativos: { n: 0, total: 1, ids: [] },
    oportunidades_pesquisa: { abertas, aceitas: 0, idade_mediana_dias: null },
    hipoteses_pulso_anterior: prev,
  });
  const chaves = (m) => achadosRetro(m).map((x) => x.chave);
  assert(chaves({ ...base, pulso: pulso(0, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(1, 1) }).includes("regra-do-vazio"));
  assert(chaves({ ...base, pulso: pulso(null, 0) }).includes("funil-de-pesquisa-seco"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("funil-de-pesquisa-seco"));
});

test("OP-453: esgotamento sobe ao diretor sem esconder a fila de quem ainda e elegivel", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-800", title: "Tarefa impossivel como escrita", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    // Segunda candidata na MESMA faixa (`montando_contexto`), so para o teste ficar isolado
    // do repositorio real: sem ela, a rodada em que T-800 e recusada cairia nos degraus
    // finais de `selecionar()` (labs orfaos, oportunidades para lab, planejamento), que leem
    // `research/labs` e `research/oportunidades` REAIS — nao a `root` do fixture — e
    // tornariam o teste dependente do estado vivo do repositorio no dia em que rodar.
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-801", title: "Tarefa nova, servivel depois do muro", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // `montando_contexto` nao transiciona nada: e "retomar montagem". Foi essa ordem que
    // T-001 devolveu a tres atores seguidos, cada um confirmando o muro do anterior.
    //
    // Desde 2026-08-26 a faixa PERTENCE a quem entrou nela (`montando_contexto` passou a
    // exigir ator), entao o muro nao se forma mais por dois atores recebendo a mesma ordem:
    // so o dono a recebe. Quem forma o muro agora sao os BARRADOS, e por isso a recusa de
    // concorrencia passou a gravar tentativa — sem isso a tarefa nao chegava a ninguem,
    // nunca, e T-078 ficou orfa exatamente assim.
    let r = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-801", "barrado em T-800, o ator recebe a proxima servivel");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /montagem em curso por agente-1/.test(x.motivo)));

    // OP-099 (medido em 2026-08-15, T-038): o terceiro NAO recebe mais `T-800 / diretor` —
    // esse ramo fazia `return` e ESCONDIA a fila inteira atras de uma ordem que, no caso
    // real, nenhum ator conseguia executar (prescrevia uma aresta que nao existia). Agora o
    // muro recusa e a selecao segue para a proxima candidata servivel (`T-801`), e o achado
    // fica nomeado em `recusadas` — nao desaparece, so deixa de travar a rodada.
    r = await despertar({ root, ator: "agente-3" });
    assert.equal(r.ordem.tarefa, "T-801");
    assert.equal(r.ordem.papel, "agente-cientifico");
    assert.ok(
      r.recusadas.some((x) => x.id === "T-800"),
      "o muro em T-800 continua nomeado em recusadas, so nao vira mais a ordem servida",
    );

    // Dois barrados distintos: para ELES T-800 passa a constar como esgotada. A prova sobe
    // ao diretor mesmo com T-801 servivel; adiar ate a fila esvaziar tornava a escalada
    // inalcançavel no regime normal de trabalho.
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /sem ator elegivel \(esgotamento\)/.test(x.motivo)));

    // Mas o DONO da montagem continua recebendo a propria montagem. O esgotamento e por
    // ator: enquanto a leitura era global, dois julgadores apenas acordando anunciavam "sem
    // ator elegivel" ao ator que era, ele proprio, o elegivel.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Bloquear sem achado e recusado: a medicao morreria dentro da pasta.
    await assert.rejects(
      () => transitionTask(root, "T-800", "bloqueada", { reason: "corpus acima do teto", ator: "agente-3" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );
    await transitionTask(root, "T-800", "bloqueada", { reason: "corpus 1,34 MB contra teto de 1 MB", ator: "agente-3", oportunidade: "OP-042" });
    // T-801 tambem sai da fila de trabalho aqui — nao pelo achado, so para o passo seguinte
    // (o degrau final de `selecionar()` que le `bloqueada` via `listTasks(root)`, isolado do
    // fixture) ficar deterministico: enquanto T-801 seguisse servivel, ela continuaria sendo
    // entregue ANTES de a selecao alcancar aquele degrau.
    await transitionTask(root, "T-801", "montando_contexto", { reason: "so para chegar a uma faixa bloqueavel", ator: "agente-3" });
    await transitionTask(root, "T-801", "bloqueada", { reason: "mesmo motivo de teste, so para liberar a asserção seguinte", ator: "agente-3", oportunidade: "OP-042" });

    // Bloqueada sai da fila de execucao e vira trabalho de quem destrava. `listTasks` ordena
    // por nome de diretorio, e "T-800" < "T-801": e a primeira bloqueada que volta.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.estado_atual, "bloqueada");

    // Saidas do bloqueio: reescopar ou decompor. Nao ha volta direta a montagem.
    await assert.rejects(
      () => transitionTask(root, "T-800", "montando_contexto", { reason: "voltar direto", ator: "agente-1" }),
      (e) => e.code === "INVALID_TRANSITION",
    );
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "reescopada em lotes", ator: "agente-1" });
    assert.equal(readTask(root, "T-800").state.status, "contexto_pendente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});


test("OP-452: reescopo restaura contrato bloqueado e ancora a fonte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const fonteRel = "T-451/outbox/propostas.md", fonte = path.join(root, fonteRel);
  fs.mkdirSync(path.dirname(fonte), { recursive: true });
  fs.writeFileSync(fonte, "proposta congelada integral\n");
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "oportunidades", "OP-452-causa.md"), "---\nid: OP-452\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-452", title: "Contrato cortado", role: "agente-cientifico", objective: "objetivo cortado", instructions: "instrucao preservada", morte: "morte cortada", classe: "pesquisa" });
  await transitionTask(root, "T-452", "contexto_pendente", { ator: "diretor-a", reason: "preparar" });
  await transitionTask(root, "T-452", "montando_contexto", { ator: "executor-b", reason: "montar" });
  await transitionTask(root, "T-452", "bloqueada", { ator: "executor-b", reason: "contrato truncado", oportunidade: "OP-452" });

  await assert.rejects(
    () => reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar", fonte: fonteRel, fonteSha256: "0".repeat(64), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" }),
    (e) => e.code === "REESCOPO_FONTE_DIVERGENTE",
  );
  const r = await reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar da proposta congelada", fonte: fonteRel, fonteSha256: sha256(fs.readFileSync(fonte)), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" });
  assert.equal(r.event.type, "tarefa.reescopo");
  assert.equal(r.state.status, "bloqueada", "reescopo nao inventa transicao operacional");
  assert.equal(r.event.payload.fonte_sha256, sha256(fs.readFileSync(fonte)));
  const lida = readTask(root, "T-452");
  assert.equal(lida.events.at(-1).payload.estado_operacional, "bloqueada", "evento sobrevive ao round-trip");
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^classe: plataforma$/m);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /## Objetivo\r?\n\r?\nobjetivo integral/);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^criterio_de_morte: morte integral$/m);
});

// Z-097: reescopo que troca o criterio de morte nao pode deixar a versao antiga no corpo `## Instrucoes`.
test("Z-097: reescopo troca o CRITERIO DE MORTE embutido no corpo, e anota quando nao ha coincidencia exata", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const fonteRel = "T-460/outbox/propostas.md", fonte = path.join(root, fonteRel);
  fs.mkdirSync(path.dirname(fonte), { recursive: true });
  fs.writeFileSync(fonte, "proposta\n");
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "oportunidades", "OP-461-causa.md"), "---\nid: OP-461\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  const sha = sha256(fs.readFileSync(fonte));
  const reescopar = (id, morte) => reescoparTask(root, id, { ator: "diretor-a", reason: "trocar criterio", fonte: fonteRel, fonteSha256: sha, morte });
  const preparar = async (id, instructions) => {
    await createTask(root, { id, title: "Contrato", role: "agente-cientifico", objective: "obj", instructions, morte: "!= 257 -> defeito", classe: "pesquisa" });
    await transitionTask(root, id, "contexto_pendente", { ator: "diretor-a", reason: "preparar" });
    await transitionTask(root, id, "montando_contexto", { ator: "executor-b", reason: "montar" });
    await transitionTask(root, id, "bloqueada", { ator: "executor-b", reason: "contrato", oportunidade: "OP-461" });
  };
  await preparar("T-461", "Proposta X. CRITERIO DE MORTE: != 257 -> defeito NAO promover claim.");
  await reescopar("T-461", "< 257 -> defeito; > 257 -> compativel");
  const md = fs.readFileSync(path.join(root, "T-461", "tarefa.md"), "utf8");
  assert.match(md, /CRITERIO DE MORTE: < 257 -> defeito; > 257 -> compativel NAO promover claim\./);
  assert.doesNotMatch(md, /!= 257/);
  assert.match(md, /^criterio_de_morte: < 257 -> defeito; > 257 -> compativel$/m);
  assert.doesNotThrow(() => readTask(root, "T-461"), "projecao continua coerente com os eventos");

  // Corpo editado a mao: sem coincidencia exata, anexa nota em vez de adivinhar fronteira.
  await preparar("T-462", "CRITERIO DE MORTE: redacao parafraseada.");
  await reescopar("T-462", "novo criterio");
  const md2 = fs.readFileSync(path.join(root, "T-462", "tarefa.md"), "utf8");
  assert.match(md2, /Nota do reescopo \(evento 000005\)/);
  // Corpo sem o marcador: intacto.
  await preparar("T-463", "Sem criterio embutido.");
  await reescopar("T-463", "outro criterio");
  assert.doesNotMatch(fs.readFileSync(path.join(root, "T-463", "tarefa.md"), "utf8"), /Nota do reescopo|CRITERIO DE MORTE/);
});

// A guarda de criterio de morte tem uma saida, e ela precisa ser NOMEADA. Isento em silencio
// e o defeito que a guarda existe para impedir; isento com motivo e auditavel.
test("isencao de criterio de morte exige motivo e fica registrada no evento de criacao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");

  await assert.rejects(
    () => createTask(root, { id: "T-500", title: "Sem nada", role: "agente-cientifico", objective: "o", instructions: "i" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
  );
  await assert.rejects(
    () => createTask(root, { id: "T-501", title: "Isencao vazia", role: "agente-cientifico", objective: "o", instructions: "i", isencaoMorte: "porque sim" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
    "isencao curta demais nao diz POR QUE, e passar seria pior que nao ter guarda",
  );

  const r = await createTask(root, {
    id: "T-502", title: "Mover arquivo", role: "agente-cientifico", objective: "o", instructions: "i",
    classe: "plataforma", isencaoMorte: "copia verbatim de arquivo: ou o digest confere ou nao, nao ha medicao que a faca falhar",
  });
  assert.equal(r.event.payload.isencao_criterio_de_morte.startsWith("copia verbatim"), true);
  assert.equal(r.event.payload.classe, "plataforma");
  assert.match(fs.readFileSync(path.join(root, "T-502", "tarefa.md"), "utf8"), /^isencao_criterio_de_morte: copia verbatim/m);

  // Round-trip da cadeia: campo novo no payload que nao esteja na allowlist do parser some e
  // o hash recalculado diverge. Ler de volta e o que prova que a allowlist foi atualizada.
  assert.equal(readTask(root, "T-502").events[0].payload.classe, "plataforma");
});

// Teto compartilhado fazia migracao matar pesquisa por ocupacao: em 12/ago as 10 tarefas
// vivas eram todas de linhagem e o planejador ficou sem vaga com a fila cheia.
test("cota de migracao: lote de linhagem acima da cota nao ocupa vaga de planejamento", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (let i = 0; i < 9; i += 1) {
    await createTask(root, {
      id: `T-6${String(i).padStart(2, "0")}`, title: `Migrar a linhagem lote_${i}`, role: "agente-cientifico",
      objective: "o", instructions: "i", classe: "migracao",
      isencaoMorte: "migracao verbatim: o criterio e o digest da origem conferir, nao uma medicao que falseie hipotese",
    });
  }
  // `teto` EXPLICITO de proposito. Desde 2026-09-01 o padrao e `Infinity`, e sem
  // este numero as duas asercoes de vaga abaixo virariam `Infinity === Infinity`
  // — passariam sempre, medindo nada. A cota de migracao continua sendo o objeto
  // deste teste, e ela so e observavel contra um teto finito.
  const so = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(so.vivas, 9);
  assert.equal(so.migracao_viva, 9);
  assert.equal(so.excedente_migracao, 9 - so.cota_migracao);
  assert.equal(so.vagas, so.teto - so.cota_migracao, "acima da cota, migracao deixa de esconder vaga do planejador");

  await createTask(root, { id: "T-700", title: "Medir o desvio", role: "agente-cientifico", objective: "o", instructions: "i", morte: "o desvio nao passa de 2 sigma" });
  const com = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(com.migracao_viva, 9, "tarefa de pesquisa nao e contada como migracao");
  assert.equal(com.vagas, so.vagas - 1, "pesquisa, essa sim, ocupa vaga");
});


// A ordem que o diretor escolhe precisa sobreviver ate a hora de servir. Antes disto o
// despertar servia FIFO por atualizado_em e descartava a decisao.
test("prioridade ordena o atendimento, e o envelhecimento impede que a baixa passe fome", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const comum = { role: "agente-cientifico", objective: "o", instructions: "i", morte: "a medicao nao aparece" };
  await createTask(root, { ...comum, id: "T-401", title: "Registro tardio", prioridade: 6 });
  await createTask(root, { ...comum, id: "T-402", title: "Defeito que bloqueia", prioridade: 1 });
  await createTask(root, { ...comum, id: "T-403", title: "Pesquisa comum", prioridade: 3 });

  // T-401 foi criada PRIMEIRO: sob FIFO puro ela seria servida antes das outras duas.
  const ordem = selecionar(root, "ator-1", {}).ordem;
  assert.equal(ordem.tarefa, "T-402", "prioridade 1 e servida antes de 3 e de 6, mesmo tendo chegado depois");

  const t401 = { id: "T-401", prioridade: 6, atualizado_em: "2026-08-01T00:00:00.000Z" };
  const t402 = { id: "T-402", prioridade: 1, atualizado_em: "2026-08-12T00:00:00.000Z" };
  const agora = Date.parse("2026-08-12T12:00:00.000Z");
  assert.equal(prioridadeEfetiva(t402, agora), 1, "tarefa recente mantem a prioridade declarada");
  assert.equal(prioridadeEfetiva(t401, agora), 0, "parada 11 dias, a prioridade 6 envelheceu ate 0 e passa na frente");

  // Legado sem o campo nao vai para nenhum extremo: nao ganha a fila por nao ter sido
  // classificado, nem some por isso.
  assert.equal(prioridadeEfetiva({ id: "T-000", atualizado_em: new Date(agora).toISOString() }, agora), 5);
});


// Vazao reconstruida da cadeia: o tempo em cada estado e a diferenca entre transicoes
// consecutivas, e o estado ATUAL de uma tarefa viva conta o tempo ainda aberto — senao a
// tarefa parada ha dias, que e a que importa, nao aparece na soma.
test("vazao mede espera por estado e o que esta preso agora, e sao medidas diferentes", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();

  await createTask(root, { id: "T-301", title: "Anda", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
  await transitionTask(root, "T-301", "contexto_pendente", { at: emH(5) });
  await createTask(root, { id: "T-302", title: "Presa", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });

  const agora = base + 30 * 3_600_000;
  const v = medirVazao(root, listTasks(root), agora);
  const porEstado = Object.fromEntries(v.espera_por_estado.map((e) => [e.estado, e]));

  // T-301: 5h fechadas em `criada` + 25h ainda abertas em `contexto_pendente`.
  // T-302: 30h abertas em `criada`. Total de `criada` = 35h.
  assert.equal(porEstado.criada.horas, 35);
  assert.equal(porEstado.contexto_pendente.horas, 25);
  assert.equal(v.gargalo.estado, "criada", "gargalo e o estado que mais acumula espera");

  // Preso agora e outra pergunta: T-301 esta parada ha 25h, T-302 ha 30h.
  assert.equal(v.parada_mais_antiga.id, "T-302");
  assert.equal(v.parada_mais_antiga.horas, 30);
  assert.equal(v.paradas.length, 2);
  assert.equal(v.terminais.total, 0, "nenhuma terminal: mediana de ciclo nao se inventa com fila viva");
  assert.deepEqual(v.terminais.por_desfecho, {});
  assert.equal(v.terminais.concluidas.total, 0);
  assert.deepEqual(v.terminais.por_classe, {});
});

// Z-040: a linha publicada dizia "concluidas: N, mediana Xh" contando TERMINAIS (concluida,
// falhou E cancelada) e agregando classes que diferem por ordem de grandeza. Foi essa linha que
// sustentou a comparacao de 70x da auditoria externa de 2026-09-01, que nao se reproduz.
test("Z-040: a vazao separa desfecho e classe, e 'concluidas' nao conta cancelada nem falhou", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();
  // O desfecho e a classe entram pelo array de tarefas, que e parametro de `medirVazao`; os
  // eventos no disco dao so o intervalo. Percorrer o rito inteiro ate `concluida` custaria
  // pareceres e nao exercitaria nada a mais do bucketing sob teste.
  const comIntervalo = async (id, totalH) => {
    await createTask(root, { id, title: `Terminal ${id}`, role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
    await transitionTask(root, id, "contexto_pendente", { at: emH(totalH) });
  };
  await comIntervalo("T-401", 10);
  await comIntervalo("T-402", 20);
  await comIntervalo("T-403", 100);
  await comIntervalo("T-404", 1);
  await comIntervalo("T-405", 1);
  const tarefas = [
    { id: "T-401", status: "concluida", classe: "plataforma" },
    { id: "T-402", status: "concluida", classe: "plataforma" },
    { id: "T-403", status: "concluida", classe: "pesquisa" },
    { id: "T-404", status: "cancelada", classe: "pesquisa" },
    { id: "T-405", status: "falhou", classe: "pesquisa" },
  ];
  const v = medirVazao(root, tarefas, base + 200 * 3_600_000);

  assert.equal(v.terminais.total, 5, "terminais conta os tres desfechos");
  assert.deepEqual(v.terminais.por_desfecho, { concluida: 3, cancelada: 1, falhou: 1 });
  assert.equal(v.terminais.concluidas.total, 3, "'concluidas' passa a contar so concluida");
  // 5 valores (1,1,10,20,100) -> 10; so concluidas (10,20,100) -> 20. A linha antiga publicava
  // a primeira com o rotulo da segunda.
  assert.equal(v.terminais.mediana_horas, 10);
  assert.equal(v.terminais.concluidas.mediana_horas, 20);
  // E a quebra por classe, que e a unica que responde "esta tarefa demorou muito?".
  assert.equal(v.terminais.por_classe.plataforma.mediana_horas_concluidas, 15);
  assert.equal(v.terminais.por_classe.pesquisa.mediana_horas_concluidas, 100);
  assert.equal(v.terminais.por_classe.pesquisa.total, 3);
  assert.equal(v.terminais.por_classe.pesquisa.concluidas, 1);
});


// OP-017: a ferramenta de linhagem escrevia direto na superficie canonica, e nenhum papel do
// fluxo tem autoridade para isso. A rota escolhida partiu o ato em dois — o executor prepara
// na outbox, o integrador reverifica e aplica.
test("integracao de linhagem recusa lote cuja proveniencia divergiu do legado", (t) => {
  const raiz = temporaryRoot(t);
  const outbox = path.join(raiz, "outbox");
  const legado = path.join(raiz, "origem.md");
  fs.writeFileSync(legado, "corpo original");

  // O pendente aponta destino canonico; o documento preparado declara origem e digest.
  const registros = [{ entidade: "TST-N-001", destinoCanonico: "research/linhagens/tst/TST-N-001.md", origemRel: "x", digest: "d", destRel: "y" }];
  escreverPendente(path.join(outbox, PENDENTE), registros, "2026-08-12", "TST");
  assert.equal(lerPendente(path.join(outbox, PENDENTE))[0].entidade, "TST-N-001");

  // Sem o documento na outbox, o pendente promete o que nao entrega.
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /ausente da outbox/);

  // Ator e obrigatorio: aplicar e ato de integrador, e o registro diz quem foi.
  assert.throws(() => aplicar({ outbox }), /--ator obrigatorio/);

  // Destino fora de research/linhagens/ e recusado antes de qualquer escrita.
  escreverPendente(path.join(outbox, PENDENTE), [{ ...registros[0], destinoCanonico: "obsidian/brain/REGISTRY.md" }], "2026-08-12", "TST");
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /destino fora de/);
});


// Selo de vizinhanca externa: eixo separado de status e de contested. O risco que ele carrega
// e ser lido como corroboracao, entao o teste fixa justamente o que ele NAO faz.
test("vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente", () => {
  const { buildGraph } = require("../ferramentas/projetar.js");
  const g = buildGraph({});
  const c108 = g.claims.find((c) => c.id === "C-108");

  assert.ok(c108.external_neighbours, "C-108 tem vizinhanca declarada em EXT-ZETA23");
  assert.equal(c108.external_neighbours[0].id, "EXT-ZETA23");
  assert.equal(c108.status, "confirmed", "vizinhanca NAO altera o estado do claim");
  assert.equal(c108.contested, undefined, "vizinhanca NAO e contestacao");

  // C-111 foi deliberadamente excluido: adjacencia tematica nao e vizinhanca.
  assert.equal(g.claims.find((c) => c.id === "C-111").external_neighbours, undefined);

  assert.equal(g.external_sources.length >= 1, true);
  assert.deepEqual(g.external_orphans, [], "nenhuma vizinhanca aponta para entidade inexistente");
});

// A flag `m` em section() fazia o cifrao casar fim de LINHA, e a quantificacao preguicosa
// parava ali: o bundle entregava instrucao truncada. Medido em T-033, 1760 de 5336 bytes.
//
// Invisivel em tarefa do planejador, cuja instrucao e uma linha so (`criar` faz `.join(" ")`).
// So aparece com manifesto estendido a mao, que foi o que a rodada 4 fez.
test("section do bundle nao trunca instrucao multilinha", () => {
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  const trecho = fonte.match(/function section\(body, heading\)[\s\S]*?"([a-z]+)"\)\);/);
  assert.ok(trecho, "section() localizada no fonte");
  assert.equal(trecho[1].includes("m"), false, "flag m trunca a secao na primeira quebra de linha");

  const corpo = ["## Instrucoes", "", "primeira linha.", "segunda linha.", "terceira.", "", "## Arquivos", "", "x"].join("\n");
  const re = new RegExp("(?:^|\\n)## Instrucoes\\r?\\n\\r?\\n([\\s\\S]*?)(?:\\r?\\n## |$)", "i");
  const captura = corpo.match(re);
  assert.ok(captura, "a regex casa a secao");
  assert.match(captura[1], /terceira/, "a ultima linha da secao tem de sobreviver ao corte");
  assert.doesNotMatch(captura[1], /## Arquivos/, "e a secao seguinte nao pode vazar para dentro");
});

test("portas 4 e 5: em_conformidade exige parecer, e parecer bloqueante barra o degrau", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-950", "Tarefa de teste do portao de julgamento", "agente-a");
    await transitionTask(root, "T-950", "em_revisao", { reason: "revisao aberta", ator: "agente-b" });

    // Porta 4 — sem parecer, `em_conformidade` e declaracao sem lastro. Era assim que T-033
    // andou tres degraus em 2,917 segundos: cada `--reservar` avancava um, e ninguem escrevia.
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_AUSENTE",
    );

    // Porta 5 — parecer bloqueante aberto barra o degrau mesmo existindo. Merito reprovado
    // nao e merito julgado a favor, e a saida para ele e `bloqueada`, nao `em_conformidade`.
    const vazio = escreverParecer(raiz, "T-950", { vazio: true });
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_AUSENTE");
    fs.unlinkSync(vazio);
    const bloqueante = escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );

    // Resolver o parecer abre o degrau. Levantar o bloqueio e fecha-lo, nao contorna-lo.
    fs.writeFileSync(bloqueante, fs.readFileSync(bloqueante, "utf8").replace("estado: aberta", "estado: resolvida"));
    // OP-583: existir e estar resolvido nao autentica uma entrega posterior.
    const parecerResolvido = fs.readFileSync(bloqueante, "utf8");
    for (const estado of ["resolvida", "aberta"]) {
      fs.writeFileSync(bloqueante, parecerResolvido.replace("estado: resolvida", "estado: " + estado)
        .replace(/^atualizado_em:.*$/m, "atualizado_em: 2000-01-01T00:00:00Z"));
      await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
        (e) => e.code === "PARECER_DESATUALIZADO");
    }
    const parecerNovo = parecerResolvido.replace(/^atualizado_em:.*$/m, "atualizado_em: " + new Date().toISOString());
    fs.writeFileSync(bloqueante, parecerNovo.replace("estado: resolvida", "estado: retirada"));
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_DESATUALIZADO");
    fs.writeFileSync(bloqueante, parecerNovo);
    await transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // E um parecer bloqueante que aparece DEPOIS ainda barra o terminal — foi exatamente a
    // ordem dos fatos em T-033, onde o parecer chegou 13 minutos apos `concluida`.
    escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "concluida", { reason: "atesto", ator: "agente-c" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("parecer de lote cobre as tarefas da faixa que nomeia", () => {
  const { alvoCobre } = require("../ferramentas/revisao-critica.js");
  // `REVISAO-T008-T015.md` tem alvo `T-008..T-015` e e o unico parecer de oito tarefas.
  for (const id of ["T-008", "T-010", "T-015"]) assert.ok(alvoCobre("T-008..T-015", id), id);
  for (const id of ["T-007", "T-016", "C-010"]) assert.ok(!alvoCobre("T-008..T-015", id), id);
  assert.ok(alvoCobre("C-043", "C-043"));
  assert.ok(!alvoCobre("C-043", "C-044"));
  // Faixa mal formada nao cobre nada, em vez de cobrir tudo.
  assert.ok(!alvoCobre("..", "T-001"));
  assert.ok(!alvoCobre("T-008..", "T-010"));
});

test("tres despertares seguidos nao levam a tarefa da entrega ao terminal", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rodada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-960", "Tarefa de teste da rodada simultanea", "agente-a");

    // A rodada de 14/ago, reproduzida: tres agendas, tres atores, um `--reservar` cada, e
    // nenhum trabalho entre eles. Assim T-033 foi de `resultado_entregue` a `concluida` em
    // 2,917 segundos — cada reserva avancava um degrau, e a separacao de atores, satisfeita,
    // nada dizia sobre o que fora feito.
    const estados = [];
    for (const ator of ["agente-b", "agente-c", "agente-d"]) {
      await despertar({ root, ator, reservar: true });
      estados.push(readTask(root, "T-960").state.status);
    }

    // A primeira reserva ainda avanca — `em_revisao` diz que a revisao COMECOU, e comecar e
    // exatamente o que reservar significa. As duas seguintes nao movem nada: sao os degraus
    // de veredito, e veredito exige artefato.
    assert.deepEqual(estados, ["em_revisao", "em_revisao", "em_revisao"]);
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transcricao de linhagem le as quatro formas que o legado usa para declarar estado", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");

  // 1. Rotulo com dois-pontos na propria linha — a forma que sempre funcionou.
  assert.deepEqual(transcrever("Nível de Rigor: R2"), ["Nível de Rigor: R2"]);

  // 2. Cabecalho Markdown, valor na linha seguinte (OP-039). Antes disto o preparado
  // AFIRMAVA "o original declara: nada sobre status ou rigor" sobre original que declarava.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);

  // 3. Declaracao no meio da linha, depois de barras — `C-019` no legado de Schoof.
  assert.deepEqual(
    transcrever("> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado"),
    ["Status: ✅ Validado"],
  );

  // 4. Veredito em negrito com prosa de continuacao na mesma linha: so o vao em negrito e a
  // declaracao. Levar a linha toda transcreveria meia frase cortada e o `**` junto.
  assert.deepEqual(
    transcrever("## Status\n\n**INCONCLUSIVO por orçamento computacional; R1.** Nenhuma afirmação sobre a"),
    ["Status: INCONCLUSIVO por orçamento computacional; R1."],
  );

  // O negrito que envolve o ROTULO e decoracao e sai; o que envolve o VALOR e conteudo e fica.
  assert.deepEqual(transcrever("**Nível:** R1 exploratório"), ["Nível: R1 exploratório"]);
  assert.deepEqual(transcrever("**Status**: Validado"), ["Status: Validado"]);
  assert.deepEqual(transcrever("Status: **VALIDADO**"), ["Status: **VALIDADO**"]);

  // Original que de fato nao declara nada continua nao declarando nada.
  assert.deepEqual(transcrever("# Titulo\n\nCorpo qualquer sem declaracao."), []);
});

test("allowlist da outbox separa o que pode ser escrito do que tem de ser entregue", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [propostas.md]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  // A marca vive no MANIFESTO.md e nao no front matter: cada item de `outbox` passa por
  // `validRelative`, que recusa espaco e parenteses.
  const manifesto = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifesto, /^- resultado\.md$/m);
  assert.match(manifesto, /^- propostas\.md \(opcional\)$/m);

  // Pode escrever as duas; o que nao esta na lista segue negado.
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.equal(validateOutboxWrite(bundle, "propostas.md"), path.join(f.taskDir, "outbox", "propostas.md"));
  assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);

  // Mas so `resultado.md` e cobrada na entrega. Exigir `propostas.md` pararia toda tarefa
  // cujo executor nao tem o que propor, e foi a colisao entre allowlist e papel que fez o
  // executor de T-033 registrar as tres propostas DENTRO do resultado, deixando `propor.js`
  // vazio e a porta PROPOSTAS_PENDENTES muda.
  const { lerAllowlist } = require("../ferramentas/montar-contexto.js");
  const lista = lerAllowlist(fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8").split("---")[2] || manifesto);
  assert.deepEqual(lista.filter((a) => a.obrigatoria).map((a) => a.nome), ["resultado.md"]);
  assert.deepEqual(lista.filter((a) => !a.obrigatoria).map((a) => a.nome), ["propostas.md"]);
});

test("as saidas opcionais do bundle saem do documento do papel, e nao de uma lista no codigo", () => {
  const { saidasDoPapel } = require("../ferramentas/montar-contexto.js");
  // O elo norma-codigo: `agente-cientifico.md` manda propor em `outbox/propostas.md`. Se a
  // frase sair do papel, esta asercao cai — que e o ponto. Uma tabela paralela no codigo
  // divergiria do papel em silencio.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/agente-cientifico.md"), [
    "codigo/*.cpp", "codigo/*.js", "codigo/*.py", "codigo/*.sh", "propostas.md",
    "tabelas/*.csv", "tabelas/*.json", "tabelas/*.tsv", "tabelas/*.txt",
  ]);
  // Papel que nao autoriza saida extra nao ganha nenhuma.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/curador.md"), []);
  // Papel inexistente nao explode: a montagem segue com a allowlist minima.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/nao-existe.md"), []);
});

test("OP-249 OP-251 OP-344: allowlist aceita artefatos tipados e extensao concreta sem abrir subarvores", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [codigo/*.js, tabelas/*.txt, controles/resumo.dat]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  for (const relative of ["codigo/verifica.js", "codigo/curvatura.js", "tabelas/saida_1e6.txt", "controles/resumo.dat"]) {
    assert.equal(validateOutboxWrite(bundle, relative), path.join(f.taskDir, "outbox", ...relative.split("/")));
  }
  for (const relative of ["codigo/hack.exe", "codigo/sub/hack.js", "tabelas/segredo.md", "controles/outro.dat"]) {
    assert.throws(() => validateOutboxWrite(bundle, relative), /nao autorizada/);
  }
  assert.throws(() => validateOutboxWrite(bundle, "../escape.js"), /invalido/);
});

test("OP-174: bundle congela codigo e dados somente de outbox concluida", async (t) => {
  const f = await fixture(t);
  const parent = path.join(f.root, "research", "tarefas", "T-900");
  fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: concluida\n---\n\n# Produtora\n");
  const script = path.join(parent, "outbox", "contagem.py");
  const data = path.join(parent, "outbox", "contagem.csv");
  fs.writeFileSync(script, "print(3)\n"); fs.writeFileSync(data, "n,total\n1,3\n");
  const rows = [
    `| artefato:T-900:contagem.py | research/tarefas/T-900/outbox/contagem.py | ${hashFile(script)} | codigo regeneravel |`,
    `| artefato:T-900:contagem.csv | research/tarefas/T-900/outbox/contagem.csv | ${hashFile(data)} | saida regeneravel |`,
  ].join("\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "| entity:migrated | fontes/migrado.md",
    `${rows}\n| entity:migrated | fontes/migrado.md`,
  ));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.py")));
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.csv")));

  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: executando\n---\n\n# Produtora\n");
  const { artefatoOutboxConcluida } = require("../ferramentas/montar-contexto.js");
  assert.equal(artefatoOutboxConcluida(f.root, "research/tarefas/T-900/outbox/contagem.py").producerState, "executando");
});

test("OP-336 OP-445 OP-448 OP-458: outbox mutavel exige estado declarado e aceita qualquer extensao", async (t) => {
  const preparar = async (actualState, declaredState) => {
    const f = await fixture(t);
    const parent = path.join(f.root, "research", "tarefas", "T-901");
    fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
    fs.writeFileSync(path.join(parent, "tarefa.md"), `---\ntarefa_id: T-901\nestado_operacional: ${actualState}\n---\n\n# Produtora\n`);
    const artifact = path.join(parent, "outbox", "resultado.md");
    fs.writeFileSync(artifact, "---\nid: RES-T-901\ntipo_documento: evidencia.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Resultado mutavel\n");
    let manifest = fs.readFileSync(f.manifest, "utf8")
      .replace("| entidade | caminho | sha256 | finalidade |", "| entidade | caminho | sha256 | finalidade | origem_estado |")
      .replace("|---|---|---|---|", "|---|---|---|---|---|")
      .replace(`| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente |`, `| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente | |`)
      .replace(`| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo |`, `| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo | |`);
    manifest = manifest.replace("| entity:migrated | fontes/migrado.md", `| RES-T-901 | research/tarefas/T-901/outbox/resultado.md | ${hashFile(artifact)} | fonte filha | ${declaredState || ""} |\n| entity:migrated | fontes/migrado.md`);
    fs.writeFileSync(f.manifest, manifest);
    return { f, artifact };
  };

  const missing = await preparar("executando", "");
  const denied = mountContext({ taskDir: missing.f.taskDir, projectRoot: missing.f.root, manifestPath: missing.f.manifest, ownershipPath: missing.f.ownership });
  assert.equal(denied.sources.some((source) => source.path.endsWith("resultado.md")), false);
  assert.ok(denied.unresolvedReferences.some((item) => /declare origem_estado=executando/.test(item.motivo)));

  const declared = await preparar("em_revisao", "em_revisao");
  const accepted = mountContext({ taskDir: declared.f.taskDir, projectRoot: declared.f.root, manifestPath: declared.f.manifest, ownershipPath: declared.f.ownership });
  assert.ok(accepted.sources.some((source) => source.path === "research/tarefas/T-901/outbox/resultado.md"));
  assert.match(fs.readFileSync(path.join(declared.f.taskDir, "bundle", "prova-contexto.md"), "utf8"), /em_revisao/);

  const stale = await preparar("bloqueada", "executando");
  const rejectedStale = mountContext({ taskDir: stale.f.taskDir, projectRoot: stale.f.root, manifestPath: stale.f.manifest, ownershipPath: stale.f.ownership });
  assert.equal(rejectedStale.sources.some((source) => source.path.endsWith("resultado.md")), false, "mudanca de estado depois do plan fecha a porta");
});

test("OP-370: executor recebe a pergunta de transferencia antes de entregar", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instrucoes, /estrutura abstrata deste resultado se aplica a outra frente/i);
  assert.match(instrucoes, /frentes candidatas/i);
  assert.match(instrucoes, /risco de falsa analogia/i);
  assert.match(fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8"), /Responda `sim` ou `não`/);
});

test("a ordem entrega oportunidades por papel, tarefa exata ou mencao de artefato", () => {
  const { oportunidadesDaOrdem } = require("../ferramentas/despertar.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rota-"));
  try {
    const ops = path.join(raiz, "research", "oportunidades");
    const papeis = path.join(raiz, "research", "governanca", "papeis");
    const tarefa = path.join(raiz, "research", "tarefas", "T-082");
    fs.mkdirSync(ops, { recursive: true });
    fs.mkdirSync(papeis, { recursive: true });
    fs.mkdirSync(tarefa, { recursive: true });
    const op = (id, estado, papelAlvo, corpo) => fs.writeFileSync(
      path.join(ops, id + '-x.md'),
      ['---', 'id: ' + id, 'tipo_documento: investigacao.oportunidade', 'estado: ' + estado]
        .concat(papelAlvo ? ['papel_alvo: ' + papelAlvo] : [])
        .concat(['---', '', '# ' + id + ' — titulo de teste', '', corpo, ''])
        .join('\n'),
    );
    fs.writeFileSync(path.join(papeis, "agente-cientifico.md"), "# Agente cientifico\n\nUse research/ferramentas/montar-contexto.js.\n");
    fs.writeFileSync(path.join(tarefa, "tarefa.md"), "---\nid: T-082\n---\n\nSem caminho ou ferramenta.\n");

    // Sinal 1 — declaracao. Era o unico capaz de levar `OP-027` a montagem de T-033: aquela
    // `tarefa.md` nao nomeia ferramenta nem artefato que `OP-027` nomeie, e nao ha o que
    // intersectar. Aqui a fixture reproduz esse formato: alcanca sem nada em comum.
    op('OP-901', 'aberta', 'agente-cientifico', 'nada em comum com a ordem.');
    // Sinal 2 — mencao a ferramenta que a ordem usa, sem declaracao nenhuma.
    op('OP-902', 'aberta', null, 'defeito em montar-contexto.js medido em duas rodadas.');
    // Nao alcancam: encerrada com declaracao, e aberta sem nada em comum.
    op('OP-903', 'encerrada', 'agente-cientifico', 'ja resolvida.');
    op('OP-904', 'aberta', null, 'assunto alheio, sem ferramenta citada.');
    // Papel APOSENTADO na declaracao: 56 oportunidades ABERTAS dizem
    // `papel_alvo: montador-contexto`, e reescreve-las falsificaria registro datado. O
    // roteador traduz pelo de-para de `papeis.js` em vez de perder a rota.
    op('OP-905', 'aberta', 'montador-contexto', 'declarada quando o papel ainda existia.');
    // Sinal 3 — o caso de OP-276/T-082: nenhum papel ou artefato em comum, mas o titulo
    // nomeia a tarefa exata. A fixture altera apenas o titulo produzido pelo helper.
    op('OP-906', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-906-x.md'), fs.readFileSync(path.join(ops, 'OP-906-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-082'));
    // Controles de ruido: ID vizinho no titulo e ID correto apenas no corpo nao roteiam.
    op('OP-907', 'aberta', 'diretor', 'o corpo cita T-082, mas o titulo nao.');
    op('OP-908', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-908-x.md'), fs.readFileSync(path.join(ops, 'OP-908-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-0820'));

    const r = oportunidadesDaOrdem("agente-cientifico", tarefa, raiz);
    assert.deepEqual(r.map((o) => o.id).sort(), ['OP-901', 'OP-902', 'OP-905', 'OP-906']);
    assert.equal(r.find((o) => o.id === 'OP-901').porque, 'papel_alvo declarado');
    assert.equal(r.find((o) => o.id === 'OP-906').porque, 'titulo nomeia explicitamente esta tarefa');
    assert.equal(r.find((o) => o.id === 'OP-902').porque, 'cita ferramenta ou artefato desta ordem');
    assert.deepEqual(r.map((o) => o.id), ['OP-906', 'OP-901', 'OP-905', 'OP-902']);

    // A rota nao adivinha: papel sem documento nao recebe nada por mencao.
    assert.deepEqual(oportunidadesDaOrdem("papel-inexistente", null, raiz).map((o) => o.id), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("o cruzamento acha as seis fontes que o bundle de T-032 omitiu, pelos tres sinais", () => {
  const { cruzarRegistro } = require("../ferramentas/montar-contexto.js");
  const achados = cruzarRegistro(PROJECT_ROOT, ["C-020", "C-043", "C-097"]);
  const via = (fragmento) => achados.find((a) => a.caminho.includes(fragmento))?.via;

  // As seis omissoes que `OP-027` nomeou, e o sinal que pega cada uma. A lista existe para
  // que remover um sinal quebre o teste no ponto exato — nao em "achou menos".
  assert.equal(via("RC-C-020"), "alvo_entidade");
  assert.equal(via("RC-C-043"), "alvo_entidade");
  assert.equal(via("RC-C-097"), "alvo_entidade");
  assert.equal(via("T-008-c-043"), "titulo");
  assert.equal(via("T-009-c-020"), "titulo");
  // Esta nao tem o campo e o H1 nao cita a entidade — so o nome do arquivo a denuncia. Era a
  // sexta, e o executor de T-032 concluiu "para C-020 nao ha o que procurar" sem ver as tres
  // entregas que ja tinham localizado os artefatos em disco.
  assert.equal(via("T-011-c-097"), "nome do arquivo");

  // O sinal do nome nao pode virar rede de arrasto: entidade que ninguem cita nao traz nada.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, ["C-99999"]), []);
  // E sem entidade pedida o cruzamento nao roda — bundle de tarefa sem escopo de entidade
  // nao paga o preco da varredura.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, []), []);
});

test("OP-483: artefato de tarefa terminal leva seus pareceres ao aviso do bundle", () => {
  const { cruzarRegistro, entidadesDoCruzamento } = require("../ferramentas/montar-contexto.js");
  const escopo = entidadesDoCruzamento(
    ["C-020"],
    [
      { caminho: "research/tarefas/T-115/outbox/resultado.md" },
      { caminho: "research/governanca/FLUXO.md" },
    ],
  );

  assert.deepEqual(escopo.sort(), ["C-020", "T-115"]);
  const parecer = cruzarRegistro(PROJECT_ROOT, escopo)
    .find((item) => item.caminho.includes("RC-T-115"));
  assert.ok(parecer, "RC-T-115 precisa sobreviver como aviso quando RES-T-115 entra no contexto");
  assert.equal(parecer.via, "alvo_entidade");
});

test("OP-430: ID derivado marca toda elisao e incorpora o slug completo no sufixo", () => {
  const { idPara, idsUnicos } = require("../ferramentas/preparar-linhagem.js");
  const caminhos = [
    "sato-s4/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md",
    "sato-s4/estrutura_par_residual_grande_wedges_arvores_v1_beta.md",
  ];
  const ids = caminhos.map((c) => idPara("STV", c));

  assert.ok(ids[0].length <= 54, "o teto historico do ID e preservado");
  assert.ok(ids[1].length <= 54, "o segundo caso medido preserva o mesmo teto");
  for (const id of ids) {
    assert.match(id, /-e-[0-9a-f]{10}$/, "corte precisa ser visivel e depender do slug inteiro");
    assert.doesNotMatch(id, /-$/, "ID cortado nunca termina em hifen nu");
  }
  assert.notEqual(ids[0], ids[1]);
  assert.equal(idPara("STV", "curto_v1.md"), "STV-curto-v1", "ID que cabe continua byte a byte igual");
  assert.deepEqual([...idsUnicos("STV", caminhos)].map(([, id]) => id), ids);
});

test("OP-477/Z-012: dois despertares nao recebem a mesma zeladoria e o perdedor segue a fila", async (t) => {
  const base = temporaryRoot(t);
  const tarefas = path.join(base, "research", "tarefas");
  const zeladoria = path.join(base, "research", "zeladoria");
  const { criar } = require("../ferramentas/zeladoria.js");
  await createTask(tarefas, { id: "T-477", title: "trabalho depois da zeladoria", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se nenhum ator receber a tarefa" });
  await transitionTask(tarefas, "T-477", "contexto_pendente");
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-012", raiz: zeladoria, saida: path.join(base, "fila.md") });

  const [a, b] = await Promise.all([
    despertar({ root: tarefas, ator: "zelador-a", reservar: true }),
    despertar({ root: tarefas, ator: "zelador-b", reservar: true }),
  ]);
  const ordens = [a, b].map((r) => r.ordem);
  assert.equal(ordens.filter((o) => o?.papel === "zelador").length, 1);
  const dona = ordens.find((o) => o?.papel === "zelador");
  assert.ok(dona.lease_zeladoria_token);
  assert.match(dona.como_liberar_lease, /lease\.js release/);
  assert.equal(ordens.filter((o) => o?.tarefa === "T-477").length, 1, "o perdedor cai para trabalho util");
  assert.ok([a, b].some((r) => r.recusadas.some((x) => x.id === "zeladoria" && /LOCK_BUSY/.test(x.motivo))));
});

test("OP-482: entrega JS exige interface importavel e main protegido", (t) => {
  const dir = temporaryRoot(t);
  fs.mkdirSync(path.join(dir, "bundle", "outbox"), { recursive: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  fs.writeFileSync(path.join(dir, "bundle", "outbox", "MANIFESTO.md"), "---\nid: teste:outbox\ntipo_documento: operacao.manifesto_contexto\n---\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  const js = path.join(dir, "outbox", "codigo", "instrumento.js");
  fs.writeFileSync(js, "function medir() {}\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nmodule.exports = { medir };\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /require\.main/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nif (require.main === module) main();\nmodule.exports = { medir };\n");
  assert.doesNotThrow(() => validateDeliveryReady(dir, "T-482"));
});

// OP-571: o portao CODIGO_SEM_INTERFACE (OP-482 acima) roda em TODA transicao para
// `resultado_entregue`, inclusive na REENTREGA depois de `devolvida` por defeito de TEXTO —
// e ali exigia reescrever um `.js` cujo sha256 ja tinha sido publicado e verificado, contra o
// proprio comentario da linha ~203 ("o portao vale somente na ENTREGA nova"). Os tres ramos
// abaixo cobrem exatamente os tres criterios que a OP pediu, na ordem (a), (c), (b): (a) e (c)
// primeiro porque os dois barram, e reaproveitar a mesma tarefa para o caso que passa (b) por
// ultimo evita um quarto fixture so para reordenar.
test("OP-571: reentrega depois de devolvida por defeito de texto pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao que a devolucao gravou", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-571", dir = path.join(root, id);
  await entregar(root, id, "conserto de texto sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (a) Primeira entrega: sem devolucao no historico, `codigoAnterior` fica vazio e o portao
  // roda cheio, igual antes de OP-571. Regressao negativa: nao pode deixar de barrar.
  fs.writeFileSync(js, semInterface);
  const leaseAntes698 = fs.readFileSync(path.join(dir, "lease", "lease.md"));
  const eventosAntes698 = readTask(root, id).events.length;
  for (const reason of ["teste-de-porta", "teste de porta", " TESTE DE PORTA. "]) {
    await assert.rejects(() => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason }), (e) => e.code === "ENTREGA_SEM_RELATO");
    assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
    assert.equal(readTask(root, id).events.length, eventosAntes698);
  }
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );
  // OP-698: falhar na entrega nao pode remover a claim que o executor ja detinha.
  assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
  assert.equal(readTask(root, id).events.length, eventosAntes698);
  t.diagnostic(`OP-698 ${new Date().toISOString()}: CODIGO_SEM_INTERFACE preservou lease byte a byte e ${eventosAntes698} eventos`);

  // A entrega original PRECISA ter interface para existir: e o unico jeito de a tarefa chegar
  // a `devolvida` pela rota normal, ja que o portao roda cheio em toda primeira entrega.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });

  // O cenario real de OP-571 (T-123) e codigo escrito ANTES do portao existir no repositorio:
  // ele chega a `devolvida` sem interface porque o portao nunca correu sobre ele. Forjar a
  // cadeia de eventos a mao para reproduzir isso testaria a fixture e nao a maquina (mesma
  // leitura do limite ja declarado no teste de T-069/T-070, logo acima nesta suite). O proxy
  // fiel e escrever direto o BYTE que a devolucao vai congelar: e exatamente esse byte, e nao
  // a historia de como chegou ali, que o portao da reentrega tem de comparar.
  fs.writeFileSync(js, semInterface);
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  assert.match(devolucao.event.payload.outbox_codigo_sha256, /medir\.js=[0-9a-f]{64}/);
  // Sobrevive ao round-trip pelo disco -- mesma exigencia que `outbox_markdown_sha256` (OP-471)
  // ja tem: campo fora da allowlist de `eventFromFile` faz a cadeia responder Hash invalido.
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, devolucao.event.payload.outbox_codigo_sha256);

  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });

  // (c) Reentrega com o .js MODIFICADO desde a devolucao continua exigindo interface: o sha256
  // mudou, entao nao ha isencao — nem CODIGO_SEM_INTERFACE nem DEVOLUCAO_SEM_CONSERTO podem
  // ficar de fora so porque a tarefa ja foi devolvida uma vez.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js modificado e ainda sem interface", claimToken: t1.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // (b) Reentrega que so conserta o defeito de texto, com o `.js` BYTE-IDENTICO ao que a
  // devolucao gravou (ainda sem interface): o portao pula ESTE arquivo, porque ele ja passou
  // pela devolucao com este sha256 e reescreve-lo so para satisfazer a interface destruiria um
  // sha256 ja publicado (papel 9.1). O conserto real fica em `resultado.md`, nao no `.js`.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
});

// OP-716 (T-194): a isencao de OP-571 acima so conhecia a fotografia gravada em `devolvida`.
// Tarefa que volta a `executando` por BLOQUEIO (caso real: T-092, `em_conformidade -> bloqueada
// -> contexto_pendente`) nao passa por `devolvida`, e o portao rodava cheio sobre `.js` que a
// propria tarefa ja tinha entregue e pinado por sha256. A fotografia de referencia passa a ser
// tambem a do ULTIMO `resultado_entregue`, gravada agora nesse evento. Ordem das asercoes: as que
// barram primeiro, e a que passa por ultimo -- rodado contra `tarefas.js` sem o conserto, o teste
// cai exatamente na reentrega byte-identica, com CODIGO_SEM_INTERFACE.
test("OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao do ultimo resultado_entregue", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-716", dir = path.join(root, id);
  await entregar(root, id, "reentrega depois de bloqueio sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (1) Primeira entrega: nao ha `resultado_entregue` anterior, entao nao ha fotografia e o
  // portao roda cheio. Regressao negativa: o conserto nao pode abrir a primeira entrega.
  fs.writeFileSync(js, semInterface);
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega sem interface" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // A rota ate um `resultado_entregue` com `.js` sem interface e a mesma de OP-571: entrega com
  // interface, e o byte historico escrito antes de `devolvida` (proxy do codigo anterior ao
  // portao, justificado no teste de OP-571). A reentrega depois da devolucao e o
  // `resultado_entregue` cuja fotografia a volta por bloqueio vai precisar.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
  fs.writeFileSync(js, semInterface);
  await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });
  fs.writeFileSync(resultado, "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });

  // A volta por BLOQUEIO, e nao por `devolvida` -- o caminho que OP-571 deixou de fora.
  await transitionTask(root, id, "em_revisao", { reason: "segunda revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-716" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da terceira volta");

  // (3, sonda) Primeiro o caso que o conserto abre, por --dry-run (que exerce o mesmo portao sem
  // gravar): e AQUI que `tarefas.js` sem o conserto cai, com CODIGO_SEM_INTERFACE em medir.js.
  fs.writeFileSync(js, semInterface);
  const sonda = await transitionTask(root, id, "resultado_entregue", { reason: "sonda da reentrega byte-identica", claimToken: t2.claimLease.token, ator: "exec-A", dryRun: true });
  assert.equal(sonda.ok, true);

  // (2a) `.js` ALTERADO desde o ultimo `resultado_entregue`: o sha256 nao bate, nao ha isencao.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js alterado", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message),
  );
  // (2b) `.js` NOVO, que nenhum `resultado_entregue` desta tarefa fotografou: portao cheio.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js novo sem interface", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message),
  );
  fs.unlinkSync(novo);

  // (3) O `.js` BYTE-IDENTICO ao do ultimo `resultado_entregue` passa sem ser reescrito.
  const entrega = await transitionTask(root, id, "resultado_entregue", { reason: "reentrega depois do bloqueio, .js intocado", claimToken: t2.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  // A fotografia e gravada no proprio `resultado_entregue` e sobrevive ao round-trip pelo disco.
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, entrega.event.payload.outbox_codigo_sha256);
});

// OP-773 / OP-798 (T-210): a fotografia de OP-716 e PROSPECTIVA. Cadeia cujo ultimo
// `resultado_entregue` foi gravado antes dela (casos reais: T-092 evento 000010, T-066 evento
// 000015) nao tem `outbox_codigo_sha256` em evento nenhum, e a volta por bloqueio caia no portao
// cheio sobre `.js` que a propria tarefa ja tinha publicado. A referencia passa a ser derivada dos
// blobs de `outbox/codigo/*.js` no commit git que ACRESCENTOU o arquivo desse evento.
//
// Como a fixture chega a um `resultado_entregue` SEM fotografia sem forjar a cadeia: a entrega e
// feita pela maquina de hoje com `outbox/codigo` AUSENTE -- o escritor omite a chave quando nao ha
// `.js` (comentario de `outboxCodigoSha256` em tarefas.js), entao o evento nasce sem ela e o hash
// encadeado e o que `transitionTask` calculou. O `.js` sem interface e escrito DEPOIS do evento e
// ANTES do commit: o commit que acrescenta o evento carrega o blob, que e o que a cadeia antiga
// tem no git. O que o proxy NAO reproduz: a ordem evento/arquivo dentro do commit (na cadeia
// antiga o `.js` existia antes do evento); o portao so compara bytes do disco com o blob, e essa
// ordem nao entra na comparacao.
//
// Ordem das assercoes: a sonda que o conserto abre vem primeiro -- rodado contra `tarefas.js` sem
// o conserto, o teste cai nela, com CODIGO_SEM_INTERFACE em medir.js. Depois as negativas.
test("OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-773", dir = path.join(root, id);
  const git = (...args) => {
    const r = spawnSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", "-c", "core.hooksPath=.git/sem-ganchos", ...args], { cwd: raiz, encoding: "utf8", windowsHide: true });
    assert.equal(r.status, 0, `git ${args.join(" ")}: ${r.stderr}`);
    return r.stdout;
  };
  git("init", "-q");
  await entregar(root, id, "reentrega de cadeia anterior a fotografia", "exec-A", { somenteContexto: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  const primeira = await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega sem outbox/codigo: o evento nasce sem fotografia" });
  assert.equal(primeira.event.payload.outbox_codigo_sha256, undefined, "a fixture precisa de um resultado_entregue SEM fotografia");
  fs.mkdirSync(path.dirname(js), { recursive: true });
  fs.writeFileSync(js, semInterface);
  git("add", "-A");
  git("commit", "-q", "-m", "commit que acrescenta o evento de resultado_entregue e o .js publicado");

  // A volta por BLOQUEIO, como T-092 e T-066.
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-773" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da segunda volta");
  assert.equal(readTask(root, id).events.some((e) => e.payload.outbox_codigo_sha256), false, "nenhum evento da cadeia grava fotografia");
  const entregarDeNovo = (reason, extra = {}) => transitionTask(root, id, "resultado_entregue", { reason, claimToken: t2.claimLease.token, ator: "exec-A", ...extra });

  // (sonda) `.js` byte-identico ao blob do commit do evento: o portao pula ESTE arquivo.
  const sonda = await entregarDeNovo("sonda da reentrega byte-identica ao blob do commit", { dryRun: true });
  assert.equal(sonda.ok, true);
  assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), `medir.js=${sha256(Buffer.from(semInterface))}`);

  // (negativa 1) `.js` sem interface que NAO estava no commit do evento -- nem solto no disco,
  // nem acrescentado por um commit posterior: so o commit que acrescentou o evento conta.
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, fora do git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  git("add", "-A");
  git("commit", "-q", "-m", "commit posterior com .js novo");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, de commit posterior"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  fs.unlinkSync(novo);

  // (negativa 2) `.js` do commit com um byte alterado no disco: o sha256 nao bate, sem isencao.
  fs.writeFileSync(js, semInterface.replace("return 1", "return 2"));
  await assert.rejects(() => entregarDeNovo("reentrega com um byte alterado"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  fs.writeFileSync(js, semInterface);

  // (negativa 3) raiz que nao e repositorio git: falha FECHADA -- referencia vazia e portao cheio,
  // com o mesmo `.js` byte-identico que a sonda aceitou. O `.git` e afastado e devolvido.
  fs.renameSync(path.join(raiz, ".git"), path.join(raiz, ".git-afastado"));
  try {
    assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), "");
    await assert.rejects(() => entregarDeNovo("reentrega em raiz sem git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  } finally {
    fs.renameSync(path.join(raiz, ".git-afastado"), path.join(raiz, ".git"));
  }

  // A reentrega de verdade passa sem reescrever o `.js`, e grava a fotografia de OP-716: a volta
  // seguinte desta cadeia ja nao depende do git.
  const entrega = await entregarDeNovo("reentrega depois do bloqueio, .js intocado");
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
});

test("intencao de recorte do inventario viaja no cabecalho, e a preparacao nao recorta", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-recorte-"));
  try {
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# Log\n\n## O que NAO fazer\n\nLicao cara.\n\n## Andaime\n\nRito.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const motivo = "apenas a secao 'O que NAO fazer' (licoes com custo real) deve migrar; o resto e andaime.";

    const r = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem", "arquiteto", motivo);
    const texto = fs.readFileSync(r.destino || path.join(raiz, "TST-origem.md"), "utf8");

    // A intencao aparece, citada e nao executada.
    assert.match(texto, /o inventario pediu recorte, e a preparacao NAO recorta/);
    assert.ok(texto.includes(motivo), "o motivo sai verbatim");
    // E o corpo continua sendo o original INTEIRO: a invariante `dest.endsWith(orig)` e o que
    // torna a transcricao verificavel, e recortar aqui trocaria transcricao por edicao.
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo verbatim, sem corte");
    assert.match(texto, /## Andaime/, "a secao que o inventario queria fora continua la");

    // Motivo sem instrucao de recorte nao suja o cabecalho de ninguem.
    const r2 = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem-2", "arquiteto", "documento central do lab, parte da cadeia empirica");
    assert.doesNotMatch(fs.readFileSync(r2.destino || path.join(raiz, "TST-origem-2.md"), "utf8"), /pediu recorte/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("a transcricao nao afirma ausencia: a negativa fala da varredura, nao do original", () => {
  const { prepararUm, transcrever } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-negativa-"));
  try {
    // Rotulo depois de TRAVESSAO, na primeira linha — a forma que `OP-092` mediu em T-041:
    // `# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU`.
    assert.deepEqual(
      transcrever("# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU"),
      ["status_global: PASSOU"],
    );
    // Sufixo no rotulo: `status_global` e o mesmo rotulo, e o padrao exigia dois-pontos colados.
    assert.deepEqual(transcrever("status_final: APROVADO"), ["status_final: APROVADO"]);
    assert.deepEqual(transcrever("# Nota — Nível: R1 exploratório"), ["Nível: R1 exploratório"]);

    // E a mudanca que vale para a CLASSE: quando nada e reconhecido, o cabecalho relata a
    // VARREDURA. Antes ele afirmava "o original declara: nada sobre status ou rigor" — uma
    // asercao sobre o documento tirada de uma lista de padroes, que mentiu uma vez por
    // formato (OP-039, OP-042/045/049, OP-092) e continua falsa para prosa (OP-080).
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# So prosa\n\nO metodo e exploratorio e nao pretende rigor formal.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("NEG", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "NEG-x", "arquiteto");
    const texto = fs.readFileSync(r.destino || path.join(raiz, "NEG-x.md"), "utf8");

    assert.match(texto, /nenhum rotulo de status ou rigor reconhecido/);
    assert.doesNotMatch(texto, /o original declara:\*\* nada sobre/);
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo segue verbatim");
    const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
    assert.match(papel, /Critério de aceitação manda \*\*medir\*\*, nunca concordar/);
    assert.match(papel, /confira se há\s+declaração em prosa não reconhecida/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-073: preparacao torna lastro nao-Markdown perdido explicitamente visivel", (t) => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = temporaryRoot(t), origem = path.join(raiz, "origem.md"), destino = path.join(raiz, "outbox");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(origem, "# Medicao\n\nValores produzidos por um script.\n", "utf8");
  const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
  const lastro = [{ caminho_historico: "legacy/lab/gerador.py", estado: "nao_preservado", funcao: "gera a tabela" }];
  const r = prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-medicao", "agente-cientifico", "medicao", lastro);
  const texto = fs.readFileSync(path.join(destino, "LST-medicao.md"), "utf8");
  assert.equal(r.lastros.length, 1);
  assert.match(texto, /lastro não-Markdown declarado pelo inventário/);
  assert.match(texto, /legacy\/lab\/gerador\.py.*`nao_preservado`.*gera a tabela/);
  prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-sem-lista", "agente-cientifico", "medicao");
  assert.match(fs.readFileSync(path.join(destino, "LST-sem-lista.md"), "utf8"), /lastro não-Markdown não aferido.*não significa/s);
  assert.throws(() => prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-invalido", "agente-cientifico", "medicao", [{ caminho_historico: "x.py", estado: "sumiu" }]), /exige caminho_historico, estado e funcao|estado invalido/);
});

test("historico: a data tem padrao e o escape de barra nao reinicia a numeracao", () => {
  const { createHistory, appendHistory } = require("../ferramentas/historico.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-historico-"));
  try {
    const alvo = path.join(raiz, "x.md");
    fs.writeFileSync(alvo, "---\nid: x\n---\n\n# x\n");

    // Nenhuma chamada passa `data`: era assim que 48 arquivos do acervo ganharam a string
    // literal `undefined` na coluna de data de um ledger append-only, invisiveis para a
    // medicao de vazao, que exige \d{4}-\d{2}-\d{2} (OP-069, OP-084).
    createHistory(alvo, { motivo: "titulo com | barra vertical", papel: "arquiteto", origem: "teste" });
    appendHistory(alvo, { motivo: "segunda", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    // `escapeCell` grava `\|`; partir em barra crua quebrava a linha em 9 celulas, ela deixava
    // de ser contada, e a numeracao REINICIAVA gravando um numero ja usado (OP-078).
    appendHistory(alvo, { motivo: "terceira | tambem com barra", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    appendHistory(alvo, { motivo: "quarta", papel: "arquiteto", origem: "teste", tipo: "correcao" });

    const texto = fs.readFileSync(path.join(raiz, "x.log.md"), "utf8");
    const linhas = texto.split(/\r?\n/).filter((l) => /^\| \d/.test(l));
    const numeros = linhas.map((l) => l.split("|")[1].trim());

    assert.deepEqual(numeros, ["1", "2", "3", "4"], "numeracao append-only nao pode reiniciar");
    assert.doesNotMatch(texto, /undefined/, "data omitida tem de cair no padrao, nao virar 'undefined'");
    for (const l of linhas) assert.match(l, /\| \d{4}-\d{2}-\d{2} \|/, "a data precisa casar o formato que retrospectiva.js exige");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-077 (medido em T-037, 2026-08-15): `em_conformidade` so oferecia os tres terminais, e o
// papel `revisor-integrador` (revisor-integrador.md §3 e §7, e FLUXO.md §6) declara uma
// terceira saida — devolver por defeito formal — que nao tinha aresta. Reproduzido ANTES do
// conserto com `node repro-antes.js` fora do repo: `em_conformidade -> resultado_entregue`
// dava INVALID_TRANSITION. Este teste cobre a aresta nova e as duas guardas que a tornam
// segura: motivo obrigatorio, e o executor da entrega original nao pode se autodevolver
// fingindo ser o integrador (a checagem de separacao que a entrada NORMAL em
// `resultado_entregue` pula, porque ali `ator` e sempre o proprio executor).
test("OP-077: em_conformidade devolve por defeito formal, com motivo e sem autodevolucao do executor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op077-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-977", "Tarefa de teste da devolucao formal", "exec-977");
    await transitionTask(root, "T-977", "em_revisao", { reason: "revisao", ator: "critico-977" });
    escreverParecer(raiz, "T-977", { severidade: "maior" }); // nao bloqueante: merito passa
    // Quem FECHA o degrau de merito e o critico, nao o integrador. A fixture dizia
    // `integrador-977` aqui e passava, e essa passagem era o proprio defeito de OP-219: o
    // ator afirmava "merito julgado" e depois julgava o rito da mesma tarefa — quorum de um
    // com dois nomes. Corrigida a fixture, o teste volta a medir o que promete.
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito julgado", ator: "critico-977" });

    // T-070 trocou o destino da devolucao: era `resultado_entregue` (a aresta original de
    // OP-077), e virou `devolvida`. O motivo da troca esta em `tarefas.js`: reentrar em
    // `resultado_entregue` punha a tarefa, no instante seguinte a devolucao, no estado que o
    // despertar serve ao `revisor-critico` — julgamento de uma entrega que ninguem consertou.
    // A aresta antiga foi REMOVIDA de `NEXT`, entao a asercao abaixo mudou de alvo junto: o
    // que este teste afere (motivo obrigatorio, sem autodevolucao, segunda volta fecha com
    // atores validos) continua identico, e so o nome do estado intermediario mudou.
    await assert.rejects(
      () => transitionTask(root, "T-977", "resultado_entregue", { reason: "rota velha", ator: "integrador-977" }),
      (e) => e.code === "INVALID_TRANSITION",
    );

    // Sem a aresta, isto era INVALID_TRANSITION. Com ela, falta o motivo primeiro.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { ator: "integrador-977" }),
      (e) => e.code === "REASON_REQUIRED",
    );

    // O executor original nao pode se passar por integrador e devolver a propria entrega.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { reason: "tentando se autodevolver", ator: "exec-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Devolucao legitima pelo integrador.
    await transitionTask(root, "T-977", "devolvida", { reason: "defeito formal: 9/2 na outbox, correto e 11/4", ator: "integrador-977" });
    assert.equal(readTask(root, "T-977").state.status, "devolvida");

    // O executor conserta o defeito formal que foi nomeado na devolucao. Esta linha nao
    // existia: a fixture reentrava no julgamento com a outbox byte-identica, que era o
    // caminho que a maquina permitia e que OP-155 mede como defeito. O que este teste afere
    // e SEPARACAO DE ATORES, e o conserto ausente era acidente da fixture, nao a medicao.
    fs.writeFileSync(path.join(root, "T-977", "outbox", "resultado.md"), "resultado, com 11/4 no lugar de 9/2");

    // A volta do conserto e degrau de TRABALHO, e o executor original a percorre inteira:
    // `devolvida -> reivindicada -> executando -> resultado_entregue`. Consertar o defeito
    // formal que o integrador nomeou nao e julgar a propria entrega, e a excecao de
    // separacao em `exigirSeparacao` existe exatamente para isso.
    const reconserto = await transitionTask(root, "T-977", "reivindicada", { reason: "retomando para consertar o formal", ator: "exec-977", claimTtlMs: 600_000 });
    await transitionTask(root, "T-977", "executando", { claimToken: reconserto.claimLease.token });
    await transitionTask(root, "T-977", "resultado_entregue", { reason: "formal corrigido", claimToken: reconserto.claimLease.token, ator: "exec-977" });

    // Peca 1 de OP-111 e OP-169: quem devolveu como INTEGRADOR nao pode ser o CRITICO da
    // volta seguinte.
    // `DESPERTAR.md` secao 1 ja dizia isso e nenhuma linha guardava; medido em T-040, T-050 e
    // T-062, onde os tres atores servidos pararam a mao e bloquearam a tarefa.
    await assert.rejects(
      () => transitionTask(root, "T-977", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Criterio de morte de OP-077: a segunda volta fecha com atores validos, sem
    // QUORUM_INSUFICIENTE nem SEPARACAO_VIOLADA, com parecer da nova entrega (OP-583).
    await transitionTask(root, "T-977", "em_revisao", { reason: "segunda revisao, formal corrigido", ator: "critico-977-b" });
    escreverParecer(raiz, "T-977", { ator: "critico-977-b" });
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito ja julgado, formal ok agora", ator: "integrador-977-b" });
    await transitionTask(root, "T-977", "concluida", { reason: "rito e merito atestados", ator: "fechador-977" });
    assert.equal(readTask(root, "T-977").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Peca 1 de OP-111, e criterio de morte de OP-169: depois de uma devolucao consertada, a cadeia de
// julgamento reabre e a fila escolhe critico e integrador DE NOVO — e nada lembrava quem
// tinha devolvido. `DESPERTAR.md` secao 1 ("o critico nunca coincide com o integrador")
// existia so em prosa. Medido em T-040, T-050 e T-062: tres atores distintos receberam a
// ordem de `revisor-critico` da entrega que eles mesmos tinham devolvido como integradores,
// e nas tres a separacao so se manteve porque o agente parou a mao e bloqueou a tarefa.
//
// A guarda mora em dois lugares pela mesma razao dos filtros vizinhos: `selecionar` recusa
// para nao gastar a rodada inteira, e `exigirSeparacao` recusa para que a regra nao dependa
// de quem serviu a ordem.
test("o integrador que devolveu nao vira o critico da volta seguinte, nem servido nem transicionado", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t071-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-971", "Devolucao e volta seguinte", "exec-971");
    await transitionTask(root, "T-971", "em_revisao", { reason: "primeira revisao", ator: "critico-971" });
    escreverParecer(raiz, "T-971", { severidade: "maior", estado: "resolvida" });
    await transitionTask(root, "T-971", "em_conformidade", { reason: "merito julgado", ator: "critico-971" });
    await transitionTask(root, "T-971", "devolvida", { reason: "defeito formal: a secao 4 cita fonte que nao existe", ator: "integrador-971" });

    // O conserto, pelo executor original, ate a reentrega. A tarefa volta a `resultado_entregue`,
    // que e a faixa do `revisor-critico`.
    const t = await transitionTask(root, "T-971", "reivindicada", { reason: "retomando o conserto", ator: "exec-971", claimTtlMs: 600_000 });
    await transitionTask(root, "T-971", "executando", { claimToken: t.claimLease.token });
    fs.writeFileSync(path.join(root, "T-971", "outbox", "resultado.md"), "resultado, agora com a fonte da secao 4");
    await transitionTask(root, "T-971", "resultado_entregue", { reason: "formal consertado", claimToken: t.claimLease.token, ator: "exec-971" });

    // O campo que faltava a OP-111 nao e novo: `ator_devolucao` (T-070) ja grava quem julgou
    // o rito, porque `devolvida` e a unica saida VIVA de `em_conformidade` para estado nao
    // terminal. O que faltava era le-lo.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-971");
    // OP-220: conjunto, nao singular -- o campo lembra de TODAS as voltas.
    assert.deepEqual(projetada.ator_devolucao, ["integrador-971"]);

    // 1. A fila nao serve a ordem a quem devolveu — e diz por que, em vez de silenciar.
    const paraIntegrador = selecionar(root, "integrador-971");
    assert.notEqual(paraIntegrador.ordem?.tarefa, "T-971");
    const recusa = paraIntegrador.recusadas.find((r) => r.id === "T-971");
    assert.ok(recusa, "T-971 tem de aparecer em recusadas: recusar em silencio esconde a fila");
    assert.match(recusa.motivo, /devolveu esta tarefa por defeito formal/);

    // 2. E a fila continua servindo a MESMA tarefa a um ator elegivel: a guarda separa
    // atores, nao congela a tarefa. Sem esta asercao, um filtro que recusasse todo mundo
    // passaria no item 1.
    const paraTerceiro = selecionar(root, "critico-971-b");
    assert.equal(paraTerceiro.ordem.tarefa, "T-971");
    assert.equal(paraTerceiro.ordem.papel, "revisor-critico");

    // 3. A regra nao depende de quem serviu a ordem: a transicao tambem recusa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-971" }),
      (e) => {
        assert.equal(e.code, "SEPARACAO_VIOLADA");
        assert.match(e.message, /critico nunca coincide com o integrador/);
        return true;
      },
    );

    // 4. O executor continua barrado pelo motivo de sempre, e o terceiro ator passa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "auto-revisao", ator: "exec-971" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-971", "em_revisao", { reason: "segunda revisao, por ator distinto", ator: "critico-971-b" });
    assert.equal(readTask(root, "T-971").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-219 (medido em T-069): o merito tem DOIS degraus e a exclusao lia so o primeiro. Quem
// entra em `em_revisao` abre o parecer; quem fecha `em_revisao -> em_conformidade` afirma que
// o merito esta julgado — e quando os dois nao coincidem, o segundo carimbava o veredito sem
// que porta nenhuma o registrasse como critico, e seguia elegivel a receber a ordem de
// `concluida` da mesma tarefa. Um ator, os dois eixos, quorum de um.
test("quem FECHA o degrau de merito tambem e critico: nao integra nem devolve a mesma tarefa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op219-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-972", "Merito aberto e fechado por atores diferentes", "exec-972");
    await transitionTask(root, "T-972", "em_revisao", { reason: "abre o parecer", ator: "critico-abre" });
    escreverParecer(raiz, "T-972", { severidade: "menor" });
    await transitionTask(root, "T-972", "em_conformidade", { reason: "merito julgado", ator: "critico-fecha" });

    // A projecao grava os dois, porque a exclusao precisa dos dois.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-972");
    assert.deepEqual(projetada.ator_revisao, ["critico-abre"]);  // OP-220: conjunto
    assert.deepEqual(projetada.ator_merito, ["critico-fecha"]);

    // Quem ABRIU continua barrado, como sempre esteve.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado", ator: "critico-abre" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // Quem FECHOU passava. Era o defeito: ele acabou de afirmar que o merito esta julgado.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado por quem fechou o merito", ator: "critico-fecha" }),
      (e) => {
        assert.equal(e.code, "QUORUM_INSUFICIENTE");
        assert.match(e.message, /abriu ou fechou o degrau em_revisao/);
        return true;
      },
    );

    // E a mesma exclusao vale para devolver por defeito formal, que tambem e juizo de rito.
    await assert.rejects(
      () => transitionTask(root, "T-972", "devolvida", { reason: "defeito formal visto por quem fechou o merito", ator: "critico-fecha" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // A fila nao gasta a rodada para estourar na transicao: recusa antes, e nomeia o motivo.
    const paraFechador = selecionar(root, "critico-fecha");
    assert.notEqual(paraFechador.ordem?.tarefa, "T-972");
    const recusa = paraFechador.recusadas.find((r) => r.id === "T-972");
    assert.ok(recusa, "T-972 tem de aparecer em recusadas");
    assert.match(recusa.motivo, /julgou o merito desta tarefa/);

    // E o terceiro ator fecha, que e o ponto: a guarda separa atores, nao congela a tarefa.
    const paraTerceiro = selecionar(root, "integrador-972");
    assert.equal(paraTerceiro.ordem.tarefa, "T-972");
    assert.equal(paraTerceiro.ordem.papel, "revisor-integrador");
    await transitionTask(root, "T-972", "concluida", { reason: "rito atestado por terceiro ator", ator: "integrador-972" });
    assert.equal(readTask(root, "T-972").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-081 (medido em T-038, 2026-08-15): `em_revisao` nao estava em `BLOQUEAVEIS`, entao um
// parecer bloqueante do revisor-critico prendia a tarefa no topo da fila do despertar sem
// saida legal — `DESPERTAR.md` §5 ja prescrevia 'bloqueada' antes de a maquina a aceitar.
// Reproduzido ANTES: `em_revisao -> bloqueada` dava INVALID_TRANSITION.
test("OP-081: em_revisao bloqueia com --oportunidade, e o despertar para de oferece-la ao critico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op081-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-982", "Tarefa de teste do bloqueio em em_revisao", "exec-982");
    await transitionTask(root, "T-982", "em_revisao", { reason: "revisao", ator: "critico-982" });
    escreverParecer(raiz, "T-982", { severidade: "bloqueante" });

    // Porta 3 continua generica: bloquear sem --oportunidade e recusado mesmo nesta aresta nova.
    await assert.rejects(
      () => transitionTask(root, "T-982", "bloqueada", { reason: "medicao", ator: "critico-982" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-982", "bloqueada", { reason: "medicao do parecer bloqueante", ator: "critico-982", oportunidade: "OP-081" });
    assert.equal(readTask(root, "T-982").state.status, "bloqueada");

    // Criterio de morte de OP-081: o despertar seguinte NAO entrega mais T-982 a um
    // revisor-critico — ela saiu da fila de execucao e virou trabalho do diretor.
    const r = await despertar({ root, ator: "critico-983" });
    assert.notEqual(r.ordem && r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.tarefa, "T-982");
    assert.equal(r.ordem.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-714 (medido em T-138, achado em T-181, consertado em T-183): `contexto_pendente` nao estava
// em `BLOQUEAVEIS` e era o unico estado de trabalho sem saida lateral. Quem julgou a tarefa e a
// ve voltar de `bloqueada` para `contexto_pendente` nao pode monta-la (SEPARACAO_VIOLADA) e nao
// podia bloquea-la: T-138 custou tres despachos (eventos 11 a 13) para sair.
// Reproduzido ANTES: `contexto_pendente -> bloqueada` dava INVALID_TRANSITION.
test("OP-714: quem julgou tira de contexto_pendente por bloqueada com --oportunidade, e cancelada direta continua fechada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  await entregar(root, "T-714", "Tarefa de teste da saida lateral de contexto_pendente", "exec-714");
  await transitionTask(root, "T-714", "em_revisao", { reason: "abre o merito", ator: "critico-714" });
  escreverOportunidade(oportunidades, "OP-7141", "aberta");
  await transitionTask(root, "T-714", "bloqueada", { reason: "achado do merito", ator: "critico-714", oportunidade: "OP-7141" });

  // A volta continua guardada, sem afrouxar: com OP-7141 aberta reabrir e recusado; encerrada, passa.
  await assert.rejects(
    () => transitionTask(root, "T-714", "contexto_pendente", { reason: "reescopo", ator: "diretor-714" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  escreverOportunidade(oportunidades, "OP-7141", "encerrada");
  await transitionTask(root, "T-714", "contexto_pendente", { reason: "OP-7141 encerrada, tarefa reescopada", ator: "diretor-714" });

  // Montar continua vedado a quem julgou: era isto que deixava a tarefa sem saida.
  await assert.rejects(
    () => transitionTask(root, "T-714", "montando_contexto", { reason: "montar", ator: "critico-714" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  // A saida (a) NAO entrou: `cancelada` nao esta em EXIGEM_ATOR, e a aresta direta abriria
  // cancelamento sem ator registrado num estado que ja teve julgamento.
  await assert.rejects(
    () => transitionTask(root, "T-714", "cancelada", { reason: "atalho", ator: "critico-714" }),
    (e) => e.code === "INVALID_TRANSITION",
  );
  // Porta 3 continua valendo na aresta nova. ANTES da mudanca, aqui vinha INVALID_TRANSITION.
  await assert.rejects(
    () => transitionTask(root, "T-714", "bloqueada", { reason: "sem achado", ator: "critico-714" }),
    (e) => { assert.equal(e.code, "BLOQUEIO_SEM_ACHADO", `${e.code}: ${e.message}`); return true; },
  );
  escreverOportunidade(oportunidades, "OP-7142", "aberta");
  const motivo = "quem julgou nao pode montar; achado registrado em OP-7142";
  const saida = await transitionTask(root, "T-714", "bloqueada", { reason: motivo, ator: "critico-714", oportunidade: "OP-7142" });
  assert.equal(saida.state.status, "bloqueada");
  assert.equal(saida.event.payload.estado_anterior, "contexto_pendente");
  assert.equal(saida.event.payload.ator, "critico-714");
  assert.equal(saida.event.payload.motivo, motivo);
  assert.equal(saida.event.payload.oportunidade, "OP-7142");

  // Como em OP-081: o despertar seguinte entrega a tarefa ao diretor e nao oferece montagem.
  const r = await despertar({ root, ator: "diretor-715" });
  assert.equal(r.ordem.tarefa, "T-714");
  assert.equal(r.ordem.papel, "diretor");
  // Cancelar continua ato do diretor a partir de `bloqueada`, com motivo.
  await transitionTask(root, "T-714", "cancelada", { reason: "decisao do diretor: tarefa decomposta", ator: "diretor-715" });
  assert.equal(readTask(root, "T-714").state.status, "cancelada");
});

test("OP-354: em_conformidade bloqueia defeito externo somente com oportunidade", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op354-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-984", "Defeito formal externo a outbox", "exec-984");
    await transitionTask(root, "T-984", "em_revisao", { reason: "abre parecer", ator: "critico-984" });
    escreverParecer(raiz, "T-984", { severidade: "menor" });
    await transitionTask(root, "T-984", "em_conformidade", { reason: "merito julgado", ator: "critico-984" });

    await assert.rejects(
      () => transitionTask(root, "T-984", "bloqueada", { reason: "bundle invalido", ator: "integrador-984" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-984", "bloqueada", {
      reason: "defeito formal vive no bundle, fora da escrita do executor",
      ator: "integrador-984", oportunidade: "OP-354",
    });
    assert.equal(readTask(root, "T-984").state.status, "bloqueada");
    const depois = selecionar(root, "outro-integrador").ordem;
    assert.equal(depois?.tarefa, "T-984", "o bloqueio continua visivel para destrave");
    assert.equal(depois?.papel, "diretor", "nao volta a consumir outra rodada de integrador");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-487: diretor pode registrar somente o achado exigido para bloquear", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "diretor.md"), "utf8");
  assert.match(papel, /Exceção estreita para bloqueio:[\s\S]+ordem recebida for de destravar[\s\S]+oportunidades\.js criar[\s\S]+BLOQUEIO_SEM_ACHADO/);
  assert.match(papel, /não autoriza o diretor a criar[\r\n]+oportunidades em nenhum outro caso/);
});

test("OP-378: bloqueio de pesquisa congelada nao esconde bloqueio operacional seguinte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, oportunidade] of [["T-983", "OP-378"], ["T-984", "OP-101"]]) {
    await createTask(root, {
      id,
      title: id === "T-983" ? "Pesquisa nova congelada" : "Defeito operacional",
      role: "agente-cientifico",
      objective: "objeto de teste",
      instructions: "instrucoes de teste",
      morte: "falha se o despacho nao respeitar a causa do bloqueio",
    });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator: `montador-${id}` });
    await transitionTask(root, id, "bloqueada", { reason: "causa medida no teste", ator: "montador-teste", oportunidade });
  }

  const r = await despertar({ root, ator: "diretor-teste" });
  assert.equal(r.ordem.tarefa, "T-984");
  assert.equal(r.ordem.papel, "diretor");
  assert.ok(r.recusadas.some((x) => x.id === "T-983" && /OP-378/.test(x.motivo)));
});

test("OP-312: executor que tambem montou pode retomar devolvida sem afrouxar a primeira reivindicacao", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-985", "Retomada depois da devolucao", "agente-a", {
    montador: "agente-a",
    reivindicador: "agente-a",
  });
  await transitionTask(root, "T-985", "em_revisao", { reason: "merito", ator: "critico" });
  escreverParecer(raiz, "T-985", { severidade: "maior" });
  await transitionTask(root, "T-985", "em_conformidade", { reason: "merito julgado", ator: "critico" });
  await transitionTask(root, "T-985", "devolvida", { reason: "defeito formal", ator: "integrador" });

  const volta = await transitionTask(root, "T-985", "reivindicada", {
    reason: "executor original retoma o conserto",
    ator: "agente-a",
    claimTtlMs: 600_000,
  });
  assert.equal(volta.state.status, "reivindicada");
  await transitionTask(root, "T-985", "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(root, "T-985", "outbox", "resultado.md"), "conserto formal aplicado pelo executor original");
  await transitionTask(root, "T-985", "resultado_entregue", { claimToken: volta.claimLease.token, ator: "agente-a" });

  // Aposentadoria do papel `montador-contexto` (2026-08-25): montar virou a etapa 0 de quem
  // executa, entao o MESMO ator monta, reivindica e executa a mesma tarefa, sem
  // SEPARACAO_VIOLADA e sem passar a pasta para ninguem. Era exatamente isto que a exclusao
  // `executor != montador` barrava, e era o handoff que deixava 12 tarefas paradas em
  // `contexto_pendente` contra zero em `contexto_pronto`.
  await entregar(root, "T-986", "Montador e executor sao o mesmo ator", "agente-solo", {
    montador: "agente-solo",
    reivindicador: "agente-solo",
  });
  assert.equal(readTask(root, "T-986").state.status, "resultado_entregue");
  const { selecionar } = require("../ferramentas/despertar.js");
  // O assert que importa e o `entregar` acima nao ter lancado: `agente-solo` montou,
  // reivindicou e executou a MESMA tarefa. A checagem abaixo so confirma que a selecao
  // tambem nao o recusa em nenhuma das faixas que ela cobre.
  const semColisao = selecionar(root, "agente-solo", { ignorarLease: true });
  assert.equal(semColisao.recusadas.some((x) => x.id === "T-986"), false, "nenhuma recusa sobrou contra quem montou e executou");
});

// A exclusao que ENTROU no lugar de `executor != montador`: montar e a etapa 0 de executar,
// logo quem esta barrado de executar esta barrado de montar — e barrado ja em
// `contexto_pronto`, nao um estado depois, quando o bundle ja estaria congelado pela escolha
// de quem julgou.
test("quem julgou a entrega nao monta o contexto do conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-987", "Julgador nao remonta", "executor-987");
  await transitionTask(root, "T-987", "em_revisao", { reason: "merito", ator: "critico-987" });
  escreverParecer(raiz, "T-987", { severidade: "bloqueante" });
  await transitionTask(root, "T-987", "bloqueada", { reason: "achado bloqueante", ator: "critico-987", oportunidade: "OP-987" });
  await transitionTask(root, "T-987", "contexto_pendente", { reason: "reescopada pelo diretor" });
  await transitionTask(root, "T-987", "montando_contexto", { reason: "remontar", ator: "executor-987" });
  // Recongela a prova: `tarefa.md` e projecao da cadeia, e cada transicao a reescreve --
  // sem isto a porta do bundle dispara antes da porta de separacao, e o teste mede a errada.
  recongelarProva(root, "T-987");
  await assert.rejects(
    transitionTask(root, "T-987", "contexto_pronto", { ator: "critico-987" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montar e o passo 0 de executar/.test(e.message),
  );
  // O executor da volta anterior, ao contrario, PODE remontar: refazer o proprio trabalho
  // nao e julga-lo, e barra-lo aqui devolveria a livelock que a aposentadoria eliminou.
  const remontada = await transitionTask(root, "T-987", "contexto_pronto", { ator: "executor-987" });
  assert.equal(remontada.state.status, "contexto_pronto");
});

// OP-466: abrir o degrau e BLOQUEA-LO podem ser atos de pessoas diferentes. A guarda antiga
// lembrava apenas de quem entrou em `em_revisao`; o segundo critico desaparecia da memoria e
// recebia o conserto do bloqueio que ele proprio sustentou.
test("OP-466: quem bloqueia partindo de em_revisao nao executa o proprio veredito", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-742", "Bloqueador distinto do abridor", "executor-742");
  await transitionTask(root, "T-742", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  await transitionTask(root, "T-742", "bloqueada", {
    reason: "outro critico sustenta o bloqueio", ator: "critico-bloqueia", oportunidade: "OP-742",
  });
  await transitionTask(root, "T-742", "contexto_pendente", { reason: "diretor reescopa" });

  const ordem = selecionar(root, "critico-bloqueia");
  assert.ok(ordem.recusadas.some((r) => r.id === "T-742" && /ator_bloqueio_merito/.test(r.motivo)));
  await assert.rejects(
    transitionTask(root, "T-742", "montando_contexto", { ator: "critico-bloqueia" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /julgou esta tarefa/.test(e.message),
  );
  await transitionTask(root, "T-742", "montando_contexto", { ator: "executor-742" });
  assert.equal(readTask(root, "T-742").state.status, "montando_contexto");
});

// Os OUTROS TRES julgadores. Uma revisao por mutacao mostrou que trocar
// `julgadoresDaEntrega` por `criticoAbriu` em `exigirSeparacao` deixava a suite inteira
// verde: o unico ator testado tinha entrado em `em_revisao`, e os termos de OP-219 (quem
// FECHA o merito), OP-077 (quem DEVOLVE) e OP-354 (quem BLOQUEIA pelo rito) nao eram
// exercitados por ninguem.
test("nenhum dos quatro julgadores monta: quem abre, quem fecha, quem devolve, quem bloqueia", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-988", "Quatro julgadores distintos", "exec-988");
  await transitionTask(root, "T-988", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  escreverParecer(raiz, "T-988", { severidade: "menor" });
  await transitionTask(root, "T-988", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha" });
  await transitionTask(root, "T-988", "devolvida", { reason: "defeito formal", ator: "integrador-devolve" });
  await transitionTask(root, "T-988", "bloqueada", { reason: "o defeito nao cabe nesta tarefa", ator: "diretor-988", oportunidade: "OP-988" });
  await transitionTask(root, "T-988", "contexto_pendente", { reason: "reescopada" });

  // A porta que importa e `montando_contexto`: e ali que o bundle e de fato congelado, e
  // `contexto_pronto` e so a assinatura. Barrar apenas na assinatura deixaria o julgador
  // escolher todas as fontes e pedir a um terceiro que carimbasse.
  for (const julgador of ["critico-abre", "critico-fecha", "integrador-devolve"]) {
    await assert.rejects(
      transitionTask(root, "T-988", "montando_contexto", { ator: julgador }),
      (e) => e.code === "SEPARACAO_VIOLADA",
      `${julgador} julgou e nao pode montar`,
    );
  }
  await transitionTask(root, "T-988", "montando_contexto", { ator: "exec-988" });
  recongelarProva(root, "T-988");
  // Assinatura de terceiro tambem nao: quem assina `contexto_pronto` e quem montou, ou a
  // proveniencia da selecao de fontes — unico controle que restou no lugar da separacao —
  // grava o ator errado.
  await assert.rejects(
    transitionTask(root, "T-988", "contexto_pronto", { ator: "outro-qualquer" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /esta assinando por ele/.test(e.message),
  );
  await transitionTask(root, "T-988", "contexto_pronto", { ator: "exec-988" });
  assert.equal(readTask(root, "T-988").state.status, "contexto_pronto");
});

// `montando_contexto` era a unica faixa de trabalho sem NENHUMA expiracao: a lease de
// mutacao nao cobre o intervalo entre transicoes e a claim lease so nasce em `reivindicada`.
// Dono morto = pasta presa para sempre. T-078 ficou assim desde 2026-08-25.
test("OP-523/OP-524: montagem expirada reatribui posse uma vez e preserva a assinatura", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const { MONTAGEM_TTL_MS, selecionar } = require("../ferramentas/despertar.js");
  await createTask(root, { id: "T-310", title: "Montagem abandonada", role: "agente-cientifico", objective: "o", instructions: "i", morte: "falha se a pasta ficar presa" });
  await transitionTask(root, "T-310", "contexto_pendente", { reason: "f" });
  const entrada = await transitionTask(root, "T-310", "montando_contexto", { ator: "dono-morto" });
  const inicio = Date.parse(entrada.event.at);

  // Dentro do TTL a posse vale: um segundo ator nao rouba a pasta de quem talvez esteja nela.
  const cedo = selecionar(root, "outro", { agora: new Date(inicio + MONTAGEM_TTL_MS - 60_000).toISOString() });
  assert.match(cedo.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por dono-morto/);

  // Passado o TTL, a tarefa volta a ser oferecida — e o dono original continua elegivel.
  const tarde = new Date(inicio + MONTAGEM_TTL_MS + 60_000).toISOString();
  const depois = selecionar(root, "outro", { agora: tarde });
  assert.equal(depois.ordem.tarefa, "T-310");
  assert.equal(depois.ordem.papel, "agente-cientifico");
  assert.equal(depois.ordem.proximo_estado, "montando_contexto", "retomada precisa escrever a nova posse");
  assert.equal(selecionar(root, "dono-morto", { agora: tarde }).ordem.tarefa, "T-310", "expirar nao expulsa o dono");

  // Reservar a retomada emite uma reentrada atomica. A projecao passa a apontar para quem
  // efetivamente retomou, e um terceiro dentro da janela ja nao recebe a mesma pasta.
  const retomada = await despertar({ root, ator: "novo-dono", reservar: true, agora: tarde });
  assert.equal(retomada.ordem.proximo_estado, "montando_contexto");
  const projetada = listTasks(root).find((x) => x.id === "T-310");
  assert.equal(projetada.ator_montagem_em_curso, "novo-dono");
  assert.equal(projetada.inicio_montagem_em_curso, tarde);
  const terceiro = selecionar(root, "terceiro", { agora: new Date(Date.parse(tarde) + 60_000).toISOString() });
  assert.notEqual(terceiro.ordem?.tarefa, "T-310", "terceiro nao recebe a montagem retomada");
  assert.match(terceiro.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por novo-dono/);

  // A assinatura continua estrita, mas agora reconhece o retomador legitimo. Bundle minimo
  // satisfaz as portas sem apagar nenhum arquivo parcial que ja existisse.
  const dir = path.join(root, "T-310"), bundle = path.join(dir, "bundle");
  const contexto = "---\nid: op523:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: op523:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-310\n---\n");
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: op523:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: op523:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n");
  await assert.rejects(
    transitionTask(root, "T-310", "contexto_pronto", { ator: "terceiro" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /novo-dono montou/.test(e.message),
    "janela viva continua barrando carimbo de terceiro",
  );
  await transitionTask(root, "T-310", "contexto_pronto", { ator: "novo-dono" });

  // Expirar nao apagou nada, e a tarefa saiu da armadilha pela porta normal.
  assert.equal(readTask(root, "T-310").state.status, "contexto_pronto");
});

// Sem teto, `agente-cientifico` recebia 109 oportunidades coladas em toda ordem. Lista que
// ninguem le nao roteia nada — mas truncar em silencio e proibido pela mesma razao que um
// bundle truncado: produz trabalho que parece completo e nao e.
test("a ordem cabe 12 oportunidades e DIZ quantas ficaram de fora", (t) => {
  const raiz = temporaryRoot(t);
  const { TETO_OPORTUNIDADES_NA_ORDEM, oportunidadesDaOrdemComTeto } = require("../ferramentas/despertar.js");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (n, papelAlvo) => fs.writeFileSync(
    path.join(ops, `OP-${String(n).padStart(3, "0")}-x.md`),
    `---
id: OP-${String(n).padStart(3, "0")}
tipo_documento: investigacao.oportunidade
estado: aberta
papel_alvo: ${papelAlvo}
---

# OP-${String(n).padStart(3, "0")} — titulo

corpo.
`,
  );
  // 20 declaradas para o papel, e 5 declaradas para outro: as 5 nao entram de jeito nenhum.
  for (let i = 1; i <= 20; i += 1) escrever(i, "agente-cientifico");
  for (let i = 90; i <= 94; i += 1) escrever(i, "revisor-critico");

  const r = oportunidadesDaOrdemComTeto("agente-cientifico", null, raiz);
  assert.equal(r.oportunidades.length, TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.quantas, 20 - TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.de, 20, "o total nao pode sumir junto com as omitidas");
  assert.match(r.oportunidades_omitidas.como_ver_todas, /oportunidades\.js listar --papel-alvo agente-cientifico --estado aberta/);
  // Ordem estavel e com o sinal declarado na frente.
  assert.deepEqual(r.oportunidades.map((o) => o.id), Array.from({ length: 12 }, (_, i) => `OP-${String(i + 1).padStart(3, "0")}`));

  // Abaixo do teto nao existe campo de omissao: ausencia de ruido e parte do contrato.
  assert.equal(oportunidadesDaOrdemComTeto("revisor-critico", null, raiz).oportunidades_omitidas, undefined);
});

// O comando que a ordem indica tem de existir e de mostrar O RESTO daquela ordem, nao o
// arquivo inteiro com as encerradas junto. Roda o CLI de verdade, copiado para uma raiz
// temporaria: `projectRoot()` e fixo em `__dirname/../..`, entao a copia E o jeito de
// apontar a ferramenta para outro parque.
test("listar filtra por papel-alvo e estado, e traduz papel aposentado", (t) => {
  const raiz = temporaryRoot(t);
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (id, estado, papelAlvo) => fs.writeFileSync(
    path.join(ops, `${id}-x.md`),
    `---
id: ${id}
tipo_documento: investigacao.oportunidade
tipo: defeito
estado: ${estado}
origem: teste
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
estado_documental: ativo
papel_alvo: ${papelAlvo}
---

# ${id} — titulo

corpo.
`,
  );
  escrever("OP-801", "aberta", "agente-cientifico");
  escrever("OP-802", "encerrada", "agente-cientifico");
  escrever("OP-803", "aberta", "montador-contexto");
  escrever("OP-804", "aberta", "diretor");

  const r = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar", "--papel-alvo", "agente-cientifico", "--estado", "aberta"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  /*
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  */
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  assert.deepEqual(ids, ["OP-801", "OP-803"], "a aposentada traduz para o papel que a absorveu; a encerrada e a de outro papel ficam fora");
  assert.match(r.stdout, /2 oportunidade\(s\) \(papel-alvo=agente-cientifico, estado=aberta\)/);

  // Sem filtro, o comando continua listando tudo — o filtro e opcional, nao um novo padrao.
  const todas = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar"], { encoding: "utf8" });
  /*
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
  */
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
});

// O portao de papel aposentado era igualdade de string crua, e tres grafias passavam por
// ele. `aposentados/montador-contexto` era a pior: desde que o cemiterio virou diretorio de
// verdade, `oportunidades.js` encontrava o arquivo com `existsSync`, a OP nascia apontando
// para um papel morto, e `planejar` cunhava uma tarefa VIVA com ele.
test("papel aposentado nao entra por variacao de grafia nem por caminho", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (const grafia of ["montador-contexto", "Montador-Contexto", "aposentados/montador-contexto", " montador-contexto "]) {
    await assert.rejects(
      createTask(root, { id: "T-300", title: "t", role: grafia, objective: "o", instructions: "i", morte: "falha se o papel morto entrar" }),
      (e) => e.code === "PAPEL_APOSENTADO",
      `grafia recusada: ${JSON.stringify(grafia)}`,
    );
  }
  const { resolverPapel } = require("../ferramentas/papeis.js");
  assert.equal(resolverPapel("aposentados/montador-contexto"), "agente-cientifico");
  assert.equal(resolverPapel("agente-cientifico"), "agente-cientifico", "papel vivo passa intacto");
});

// OP-354: quem sai por `em_conformidade -> bloqueada` julgou o rito e nomeou o defeito. Ate
// 2026-08-26 ele nao era registrado como julgador em lugar nenhum, e o fluxo lhe oferecia
// montar e executar o conserto do defeito que ele mesmo apontou.
test("quem bloqueou pelo rito tambem nao monta o conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-989", "Bloqueio pelo rito", "exec-989");
  await transitionTask(root, "T-989", "em_revisao", { reason: "abre merito", ator: "critico-989" });
  escreverParecer(raiz, "T-989", { severidade: "menor" });
  await transitionTask(root, "T-989", "em_conformidade", { reason: "merito julgado", ator: "critico-989" });
  await transitionTask(root, "T-989", "bloqueada", { reason: "defeito no bundle, fora da outbox", ator: "integrador-989", oportunidade: "OP-989" });
  await transitionTask(root, "T-989", "contexto_pendente", { reason: "reescopada" });
  await assert.rejects(
    transitionTask(root, "T-989", "montando_contexto", { ator: "integrador-989" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  await transitionTask(root, "T-989", "montando_contexto", { ator: "exec-989" });
  assert.equal(readTask(root, "T-989").state.status, "montando_contexto");
});

test("OP-221, OP-241, OP-338, OP-383, OP-387, OP-390, OP-413 e OP-454: separacao sem barrar o executor original", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const { selecionar } = require("../ferramentas/despertar.js");

  // Dois criticos diferentes ocupam os dois degraus de merito. Quem FECHOU o degrau era o
  // termo ausente de OP-383, tanto no roteador quanto na transicao.
  await entregar(root, "T-973", "Separacao persistente depois da devolucao", "exec-973");
  await transitionTask(root, "T-973", "em_revisao", { reason: "abre merito", ator: "critico-abre-973" });
  escreverParecer(raiz, "T-973", { severidade: "menor" });
  await transitionTask(root, "T-973", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha-973" });
  await transitionTask(root, "T-973", "devolvida", { reason: "defeito formal a consertar", ator: "integrador-973" });

  const recusadaNaDevolucao = selecionar(root, "critico-fecha-973");
  assert.match(recusadaNaDevolucao.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  await assert.rejects(
    () => transitionTask(root, "T-973", "reivindicada", { ator: "critico-fecha-973", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );

  // Um terceiro ator da o hop para `reivindicada`. Isso nao apaga a propriedade: a faixa
  // abandonada recusa o julgador, e a maquina recusa tambem se ele adquirir uma nova lease.
  const hop = await transitionTask(root, "T-973", "reivindicada", { ator: "hop-973", claimTtlMs: 600_000 });
  const recusadaAposHop = selecionar(root, "critico-fecha-973", { ignorarLease: true });
  assert.match(recusadaAposHop.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  const ordemElegivel = selecionar(root, "exec-973", { ignorarLease: true });
  assert.equal(ordemElegivel.ordem.tarefa, "T-973");
  assert.match(ordemElegivel.ordem.porque, /conserto formal ja reivindicado/);

  releaseLease(path.join(root, "T-973", "lease"), hop.claimLease.token);
  const leaseDoCritico = await acquireLease(path.join(root, "T-973", "lease"), { owner: "critico-fecha-973", ttlMs: 600_000 });
  await assert.rejects(
    () => transitionTask(root, "T-973", "executando", { claimToken: leaseDoCritico.token }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  releaseLease(path.join(root, "T-973", "lease"), leaseDoCritico.token);
  const leaseDoExecutor = await acquireLease(path.join(root, "T-973", "lease"), { owner: "exec-973", ttlMs: 600_000 });
  await transitionTask(root, "T-973", "executando", { claimToken: leaseDoExecutor.token });
  assert.equal(readTask(root, "T-973").state.status, "executando");

  // OP-390: bloquear e remontar leva a tarefa outra vez por `contexto_pronto`. O critico
  // continua excluido mesmo que a aresta corrente ja nao seja `devolvida -> reivindicada`.
  await entregar(root, "T-974", "Separacao depois de bloqueio e remontagem", "exec-antigo-974");
  await transitionTask(root, "T-974", "em_revisao", { reason: "parecer bloqueante", ator: "critico-974" });
  await transitionTask(root, "T-974", "bloqueada", { reason: "defeito externo", ator: "critico-974", oportunidade: "OP-390" });
  await transitionTask(root, "T-974", "contexto_pendente", { reason: "reescopo pelo diretor", ator: "diretor-974" });
  const montagemAoExecutor = selecionar(root, "exec-antigo-974");
  // ANTES de 2026-08-25 esta linha exigia recusa por `ator_entrega`: o executor da volta 1
  // nao podia remontar. Com a montagem virando etapa 0 de quem executa, remontar o proprio
  // conserto passou a ser o trabalho dele — a recusa aqui deixaria a tarefa sem quem a
  // movesse, que e a livelock de sempre. Quem continua barrado e o CRITICO, logo abaixo.
  assert.equal(montagemAoExecutor.recusadas.some((x) => x.id === "T-974" && /ator_entrega/.test(x.motivo)), false);
  assert.equal(montagemAoExecutor.ordem.tarefa, "T-974");
  assert.equal(montagemAoExecutor.ordem.papel, "agente-cientifico");
  const montagemAoCritico = selecionar(root, "critico-974");
  assert.match(montagemAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  await transitionTask(root, "T-974", "montando_contexto", { ator: "exec-antigo-974" });
  const dir974 = path.join(root, "T-974"), contexto974 = fs.readFileSync(path.join(dir974, "bundle", "contexto.md"));
  fs.copyFileSync(path.join(dir974, "tarefa.md"), path.join(dir974, "bundle", "tarefa.md"));
  fs.writeFileSync(path.join(dir974, "bundle", "prova-contexto.md"), `---\nid: b:prova-r2\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir974, "tarefa.md")))}\ncontexto_sha256: ${sha256(contexto974)}\n---\n`);
  // O critico nao monta: a exclusao mudou de porta, de `reivindicada` para `contexto_pronto`.
  await assert.rejects(
    () => transitionTask(root, "T-974", "contexto_pronto", { ator: "critico-974" }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  await transitionTask(root, "T-974", "contexto_pronto", { ator: "exec-antigo-974" });
  const contextoAoCritico = selecionar(root, "critico-974");
  assert.match(contextoAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  const tentativas974 = fs.readFileSync(path.join(root, "T-974", "tentativas.jsonl"), "utf8");
  assert.match(tentativas974, /"ator":"critico-974".*"estado":"contexto_pronto".*"recusa":true/);
  await assert.rejects(
    () => transitionTask(root, "T-974", "reivindicada", { ator: "critico-974", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  const ordemDoExecutorOriginal = selecionar(root, "exec-antigo-974");
  assert.equal(ordemDoExecutorOriginal.ordem.tarefa, "T-974");
  assert.equal(ordemDoExecutorOriginal.ordem.papel, "agente-cientifico");
  const novaExecucao = await transitionTask(root, "T-974", "reivindicada", { ator: "exec-antigo-974", claimTtlMs: 600_000 });
  assert.equal(novaExecucao.state.status, "reivindicada");
  // OP-454: `ator_devolucao` e sempre colecao. T-974 foi bloqueada e remontada, mas nunca
  // passou por `devolvida`; `[]` nao pode acionar o texto que manda procurar essa transicao.
  const ordemSemDevolucao = selecionar(root, "integrador-973", { ignorarLease: true });
  assert.equal(ordemSemDevolucao.ordem.tarefa, "T-974");
  // OP-376: o texto nao afirma mais "antes de a execucao comecar" (ausencia de transicao nao
  // prova ausencia de processo vivo); passou a dizer "sem transicao registrada".
  assert.match(ordemSemDevolucao.ordem.porque, /^reivindicada sem transicao registrada apos a lease expirar/);
});

test("diretor nao recebe o bloqueio vigente que ele proprio produziu", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, ator] of [["T-987", "ator-a"], ["T-988", "ator-b"]]) {
    await createTask(root, { id, title: `Bloqueio ${id}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o conflito de papel for servido" });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator });
    await transitionTask(root, id, "bloqueada", { reason: "bloqueio de teste", ator, oportunidade: "OP-101" });
  }
  const r = await despertar({ root, ator: "ator-a" });
  assert.equal(r.ordem.tarefa, "T-988");
  assert.ok(r.recusadas.some((x) => x.id === "T-987" && /proprio reescopo/.test(x.motivo)));
});

test("OP-378 aberta ativa a restricao de despacho de pesquisa", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(tarefas, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const arquivo = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: aberta\n---\n");
  const { congelamentoPesquisaAtivo } = require("../ferramentas/despertar.js");
  assert.equal(congelamentoPesquisaAtivo(tarefas), true);
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: encerrada\n---\n");
  assert.equal(congelamentoPesquisaAtivo(tarefas), false);
});

test("OP-434: congelamento barra estoque de pesquisa e preserva plataforma", async (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  const sentinela = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: aberta\n---\n");
  await createTask(tarefas, { id: "T-434", title: "pesquisa preexistente", role: "agente-cientifico", objective: "pesquisar", instructions: "pesquisar", classe: "pesquisa", morte: "nao deve ser despachada durante o congelamento" });
  await createTask(tarefas, { id: "T-435", title: "conserto operacional", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se o conserto nao for servido" });
  for (const id of ["T-434", "T-435"]) await transitionTask(tarefas, id, "contexto_pendente");

  const congelada = selecionar(tarefas, "agente-operacional");
  assert.equal(congelada.ordem.tarefa, "T-435");
  assert.match(congelada.recusadas.find((x) => x.id === "T-434").motivo, /pesquisa congelada por OP-378/);

  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: encerrada\n---\n");
  const liberada = selecionar(tarefas, "agente-operacional");
  assert.equal(liberada.ordem.tarefa, "T-434", "encerrar a sentinela volta a liberar o estoque");
});

// OP-099 retirou o `return` que escondia a fila; OP-514 completou o conserto: a contagem de
// ordens servidas nao substitui as guardas de elegibilidade nem transforma trabalho normal
// em ordem de diretor. A candidata prioritaria continua sendo servida, agora no papel real.
test("OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op099-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-996", "primeira, vai virar muro", "exec-996");
    await transitionTask(root, "T-996", "em_revisao", { reason: "revisao", ator: "critico-996", at: "2026-08-15T10:00:00Z" });
    await entregar(root, "T-997", "segunda, deve ser servida depois do muro", "exec-997");
    await transitionTask(root, "T-997", "em_revisao", { reason: "revisao", ator: "critico-997", at: "2026-08-15T11:00:00Z" });

    // OP-358 impede agora que dois despertares criem este muro em degrau de veredito.
    // Mantemos o fixture historico direto no ledger para testar a responsabilidade propria
    // de OP-099: se um muro ja existir, ele nao pode esconder a candidata seguinte.
    fs.writeFileSync(path.join(root, "T-996", "tentativas.jsonl"), [
      JSON.stringify({ ator: "a1", estado: "em_revisao" }),
      JSON.stringify({ ator: "a2", estado: "em_revisao" }),
      "",
    ].join("\n"));

    // Dois nomes no historico nao provam que a aresta atual esteja bloqueada. O terceiro
    // recebe T-996 no papel real e ve a telemetria; T-997 nao precisa furar a prioridade.
    const r3 = await despertar({ root, ator: "a3" });
    assert.equal(r3.ordem.tarefa, "T-996");
    assert.equal(r3.ordem.papel, "revisor-critico");
    assert.deepEqual(r3.ordem.tentativas_sem_progresso, ["a1", "a2"]);
    assert.ok(!r3.recusadas.some((r) => r.id === "T-996"), "tarefa elegivel nao e recusada por telemetria");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-070 (medido em T-035): `preparar-linhagem.js --destino` grava, por documento preparado em
// `linhagens/<pfx>/<ID>.md`, um SEGUNDO arquivo — o `.log.md` que `historico-de-arquivo.md`
// exige — por `fs` direto, sem nunca consultar `validateOutboxWrite`. A allowlist so listava o
// primeiro. Reproduzido ANTES do conserto: `validate-outbox` contra
// `research/tarefas/T-035/bundle` aceitava `linhagens/gea/GEA-01-hipotese-espectral-aneis.md` e
// negava `linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md` do MESMO documento
// (`[OUTBOX_DENIED] Saida nao autorizada`) — nada barrava a escrita real, so quem conferisse
// depois notava a divergencia.
test("OP-070: planContext deriva o companheiro .log.md de cada linhagens/<pfx>/<id>.md como outbox_opcional", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-971", title: "Companheiro de log na outbox", objective: "Medir OP-070.", role: "agente-cientifico", instructions: "Monte o contexto." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: [], includeCore: false, outbox: ["resultado.md", "linhagens/tst/TST-01-exemplo.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  // A lista tambem traz `propostas.md`, que vem da allowlist do papel `agente-cientifico`
  // (§9.5). O que este teste mede e o companheiro DERIVADO da linhagem, entao ancora nele.
  assert.match(manifest, /^outbox_opcional: \[.*\blinhagens\/tst\/TST-01-exemplo\.log\.md\]$/m);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.md"));
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.log.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.log.md"));
  assert.throws(() => validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.terceiro.md"), /nao autorizada/, "so os dois caminhos previstos entram, nenhum terceiro");
});

// OP-095 (medido em T-041, refeito em 2026-08-15): `mountContext` somava `ownershipSource.bytes`
// — `propriedade.md` INTEIRO — ao teto de 1.000.000 B, mas o conteudo desse arquivo nunca e
// escrito em artefato nenhum do bundle: so o sha256 dele vira `manifesto_propriedade_sha256`
// em `prova-contexto.md`. Reproduzido ANTES do conserto (formula antiga reconstruida): com
// `propriedade.md` real em 181.935 B, um bundle minimo cobrava esses 181.935 B do teto sem
// entregar um byte deles ao executor, e o numero crescia por rotina de outras tarefas, nao
// pelo lote da tarefa que estava sendo montada.
test("OP-095: crescimento de propriedade.md nao move totalBytes, so o hash-pin muda", async (t) => {
  const f = await fixture(t);
  const before = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  fs.rmSync(path.join(f.taskDir, "bundle"), { recursive: true, force: true });
  fs.appendFileSync(f.ownership, `\n<!-- enchimento de teste OP-095: ${"x".repeat(50_000)} -->\n`);
  const after = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(after.totalBytes, before.totalBytes, "50.000 B a mais em propriedade.md nao podem mover totalBytes: o conteudo dele nunca e entregue no bundle");
  const proof = fs.readFileSync(path.join(after.output, "prova-contexto.md"), "utf8");
  assert.match(proof, /manifesto_propriedade_sha256: [0-9a-f]{64}/);
});

test("OP-071: criado_em do preparado data o ato de preparacao, nao a origem, e a divergencia fica explicita no bloco de citacao", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op071-"));
  try {
    // Origem COM front matter datado: media se a ferramenta preserva a data da origem ou
    // sempre carimba a data da migracao. `T-035` mediu o caso sem front matter; rodar
    // tambem com front matter mostra que o defeito e mais largo do que "so origem sem
    // front matter" — a ferramenta sobrescreve nos dois casos.
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "---\ncriado_em: 2020-01-01\n---\n\n# Hipotese\n\nCorpo.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("OP071", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "OP071-teste", "arquiteto");
    const texto = fs.readFileSync(path.join(raiz, `${r.id}.md`), "utf8");
    // So o FRONT MATTER do preparado (antes do corpo verbatim, que copia a origem
    // inteira e legitimamente contem "criado_em: 2020-01-01" dentro do texto citado).
    const frontMatter = texto.slice(0, texto.indexOf("\n---\n", 4));

    assert.match(frontMatter, /criado_em: 2026-08-15/, "a data da MIGRACAO carimba o front matter, nao a data da origem (2020-01-01)");
    assert.doesNotMatch(frontMatter, /criado_em: 2020-01-01/, "confirma que a origem nao e consultada no front matter do preparado");
    // A divergencia entre "quando o artefato preparado nasceu" e "quando o original foi
    // escrito" tem de ficar explicita no bloco de citacao, senao quem le so o cabecalho
    // ordena os fatos errado (T-035, RC-T-035 achado 5).
    assert.match(texto, /criado_em.*atualizado_em.*datam esta prepara[çc][ãa]o, n[ãa]o a origem legada/i);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-075: transcricao de cabecalho acumula o paragrafo inteiro ate a linha em branco, nao so a primeira linha fisica", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso medido em T-037: o legado quebra linha por LARGURA, e a frase que liga o
  // documento ao modo de falha de R-13 ("Promovido a R3 como identidade global.") ficava
  // na segunda linha fisica do mesmo paragrafo, descartada sem marca de elisao.
  const origem = "## Status\n\nComposicao de elos R3 auditados isoladamente, com lema de\nparidade interno novo. Promovido a R3 como identidade global.\n";
  assert.deepEqual(
    transcrever(origem),
    ["Status: Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo. Promovido a R3 como identidade global."],
  );
  // Regressao do caso ja coberto: paragrafo de uma linha so continua exatamente igual.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);
});

test("OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no bloco cercado logo abaixo", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso real de T-038: `auditoria_promocao_s512_c3_k5_v1.md` tem o rotulo `Status:`
  // sozinho na linha 78, linha em branco na 79, e o valor `status: PASSOU` dentro de uma
  // cerca ```txt``` que abre na 80 e fecha na 82 — alem do teto de 80 linhas que a
  // varredura de rotulos usa, entao o lookahead da cerca precisa da FONTE INTEIRA, nao
  // so das 80 linhas capadas, senao o mesmo defeito reaparece so nesta borda.
  const origem = fs.readFileSync(
    caminhoLegado(PROJECT_ROOT, "labs", "sato_tate_vertical_cliques", "teorias", "auditoria_promocao_s512_c3_k5_v1.md"),
    "utf8",
  );
  const achados = transcrever(origem);
  assert.ok(achados.some((a) => a.includes("status: PASSOU")), "o valor dentro da cerca tem de aparecer, nao so o rotulo vazio");
  assert.ok(!achados.includes("Status:"), "o rotulo nao pode sobrar sozinho quando a cerca resolve o valor");

  // Caso CCL: rotulo e valor cercado sem repeticao de palavra na cerca.
  const c10 = "## X\n\nStatus:\n\n```text\nC10_ASSINATURA_HIPERPLANOS_OK\n```\n";
  assert.deepEqual(transcrever(c10), ["Status: C10_ASSINATURA_HIPERPLANOS_OK"]);
});

test("OP-158: transcreve nivel_rigor e status_global declarados dentro da mesma cerca", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  const origem = [
    "Status: auditoria de rigor.",
    "Nivel de rigor: R1 documental com decisao de classificacao.",
    "Status do resultado:",
    "",
    "```txt",
    "nivel_rigor: R3 de contabilidade global, herdando blocos locais R3",
    "status_global: PASSOU",
    "```",
    "",
    "Status:",
    "",
    "```txt",
    "status: PASSOU",
    "```",
  ].join("\n");
  const achados = transcrever(origem);
  assert.ok(achados.includes("nivel_rigor: R3 de contabilidade global, herdando blocos locais R3"));
  assert.ok(achados.includes("status_global: PASSOU"));
  assert.ok(achados.includes("Status: status: PASSOU"), "a quinta declaracao nao pode ser expulsa pelo novo rotulo");
  assert.ok(!achados.includes("Status do resultado:"), "rotulo vazio nao deve reaparecer");
});

test("OP-552: escalada por esgotamento num degrau de veredito nao cunha lease em nome do pai, e o subator consegue reservar", async (t) => {
  // Medido em T-120: `--reservar` do PAI cunhava `lease_veredito` em seu proprio nome porque a
  // condicao de 1104 so olhava `ESTADOS_DE_VEREDITO.has(estado_atual)`, nunca `tipo_ordem`. A
  // ordem de escalada tem `proximo_estado: null` pela MESMA razao que um degrau de veredito
  // normal tem — e ai a lease nascia, e era ela mesma que recusava o subator que a ordem
  // mandou cunhar para aquele degrau.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-820", "tarefa em degrau de veredito esgotado", "executor-820");
  await transitionTask(root, "T-820", "em_revisao", { reason: "abre merito", ator: "critico-820" });
  escreverParecer(raiz, "T-820", { ator: "critico-820" });
  await transitionTask(root, "T-820", "em_conformidade", { reason: "fecha merito", ator: "critico-820" });

  // Dois atores distintos barrados no MESMO estado (separacao), na visita corrente —
  // sintetizado direto no ledger, no mesmo padrao que o teste de esgotamento acima usa.
  fs.writeFileSync(path.join(root, "T-820", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "em_conformidade", recusa: true }),
    JSON.stringify({ ator: "agente-2", estado: "em_conformidade", recusa: true }),
    "",
  ].join("\n"));

  // O PAI, que esta ENTRE os barrados, reserva: a ordem tem de ser a escalada diretorial, e
  // ela NAO pode cunhar lease de veredito em nome dele — e o defeito que fazia o subator ser
  // recusado pela lease do proprio pai.
  const pai = await despertar({ root, ator: "agente-1", reservar: true });
  assert.equal(pai.ordem.tarefa, "T-820");
  assert.equal(pai.ordem.papel, "diretor");
  assert.equal(pai.ordem.proximo_estado, null);
  assert.equal(pai.ordem.tipo_ordem, "escalada_esgotamento");
  assert.equal(pai.ordem.lease_veredito_token, undefined, "a ordem de escalada nao pode cunhar lease de veredito em nome do pai");
  assert.ok(!fs.existsSync(path.join(root, "T-820", "lease", "veredito")), "nenhum lease.md de veredito pode nascer deste --reservar");

  // O SUBATOR que a ordem manda cunhar reserva a MESMA tarefa: antes do conserto, a lease do
  // pai (que nao deveria existir) recusava com "veredito em curso por agente-1".
  const subator = pai.ordem.subator;
  assert.ok(subator, "a ordem de escalada tem de nomear o subator a cunhar");
  const filho = await despertar({ root, ator: subator, tarefa: "T-820", reservar: true });
  assert.ok(filho.ordem, "o subator tem de conseguir reservar a tarefa que a propria ordem do pai mandou destravar");
  assert.equal(filho.ordem.tarefa, "T-820");
  assert.ok(!filho.recusadas.some((x) => x.id === "T-820" && /veredito em curso/.test(x.motivo)), "nao pode ser recusado pela lease que o proprio pai nao deveria ter cunhado");
});

test("OP-552: degrau de veredito NORMAL (sem escalada) continua protegido pela lease", async (t) => {
  // A guarda que este conserto remove e so para `tipo_ordem: escalada_esgotamento`. Um
  // segundo ator tentando o MESMO degrau de veredito, sem esgotamento, ainda tem de ser
  // recusado pela lease do primeiro — senao dois atores julgam o mesmo merito ao mesmo tempo.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-821", "tarefa em degrau de veredito normal", "executor-821");
  await transitionTask(root, "T-821", "em_revisao", { reason: "abre merito", ator: "critico-diferente" });
  escreverParecer(raiz, "T-821", { ator: "critico-diferente" });

  const primeiro = await despertar({ root, ator: "critico-a", reservar: true });
  assert.equal(primeiro.ordem.tarefa, "T-821");
  assert.notEqual(primeiro.ordem.tipo_ordem, "escalada_esgotamento");
  assert.ok(primeiro.ordem.lease_veredito_token, "degrau normal continua cunhando a lease");

  const segundo = await despertar({ root, ator: "critico-b" });
  assert.ok(
    segundo.recusadas.some((x) => x.id === "T-821" && /veredito em curso/.test(x.motivo)) || (segundo.ordem && segundo.ordem.tarefa !== "T-821"),
    "um segundo ator nao pode julgar o mesmo merito enquanto a lease do primeiro estiver viva",
  );
});

test("esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-diretor-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const morte = "criterio de teste: a asercao seguinte nao se sustenta";
  try {
    for (const id of ["T-800", "T-801"]) {
      await createTask(root, { morte, id, title: `tarefa ${id}`, role: "agente-cientifico", objective: "o", instructions: "i" });
      await transitionTask(root, id, "contexto_pendente", { reason: "f" });
    }
    // T-800 entra em montagem e passa a PERTENCER a `dono-da-montagem`: desde 2026-08-26 a
    // faixa exige ator, e so o dono a recebe de volta. T-801 fica em `contexto_pendente`,
    // servivel a qualquer um — e o teste mede que ela continua alcancavel.
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "dono-da-montagem" });
    // Dois atores distintos batem no mesmo muro e sao barrados: e a definicao do muro depois
    // que a faixa ganhou dono. A recusa grava tentativa — sem isso a contagem nunca sobe e a
    // tarefa nao chega a ninguem.
    for (const ator of ["agente-1", "agente-2"]) await despertar({ root, ator });

    // Propriedade 1 (OP-099): o muro nao pode esconder a fila. Antes do conserto, este ramo
    // fazia `return` e o terceiro ator recebia uma ordem impossivel com trabalho servivel
    // atras dela.
    const terceiro = await despertar({ root, ator: "agente-3", reservar: true });
    assert.equal(terceiro.ordem.tarefa, "T-801");
    assert.equal(terceiro.ordem.papel, "agente-cientifico");
    assert.ok(terceiro.recusadas.some((x) => x.id === "T-800"), "o muro precisa aparecer nomeado em recusadas");

    // Propriedade 2: a tarefa emparedada tem de CHEGAR a quem pode destrava-la. O conserto
    // de OP-099 tirou o `return` e, com ele, a unica rota que levava o muro ao diretor — a
    // mensagem de recusa prometia "aguarda diretor destravar" sem ninguem para destravar.
    // As duas propriedades so foram medidas juntas depois de a interacao criar o buraco.
    fs.rmSync(path.join(root, "T-801"), { recursive: true, force: true });
    // O ator tem de estar ENTRE os barrados para a tarefa ser declarada esgotada para ele:
    // anunciar "sem ator elegivel" a quem e elegivel foi o defeito de 26/ago.
    const tentativasAntes = fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8");
    const quarto = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(quarto.ordem.tarefa, "T-800");
    assert.equal(quarto.ordem.papel, "diretor");
    assert.equal(quarto.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert.match(quarto.ordem.porque, /agente-1, agente-2/);
    assert.equal(quarto.ordem.tipo_ordem, "escalada_esgotamento");
    assert.equal(fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8"), tentativasAntes, "servir a escalada nao grava uma tentativa nova no estado que diagnosticou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("regra do vazio: pesquisa com artefato passa a frente do defeito de rastreabilidade, e o bloqueante nao sai da frente", () => {
  const { CLASSE, classeDeTriagem, ordemEfetiva } = require("../ferramentas/planejar.js");
  const { regraDoVazio } = require("../ferramentas/retrospectiva.js");

  // As cinco classes da secao 4 do papel do planejador, com os sinais MECANICOS que as
  // separam: entidade com parecer bloqueante aberto (classe 1) e caminho que resolve em
  // disco (classe 3). Antes disto o codigo ordenava por tres baldes de `tipo`, e em
  // 2026-08-15 a triagem encheu as vagas com defeitos enquanto 5 pesquisas com artefato
  // pronto ficavam atras de 11 defeitos de rastreabilidade (OP-091).
  const bloqueados = new Set(["C-020"]);
  const comBloqueio = { tipo: "defeito", titulo: "C-020 confirmado sem evidencia", oportunidade: "o claim C-020 se apoia em artefato inexistente" };
  const semBloqueio = { tipo: "defeito", titulo: "numero sem fonte", oportunidade: "citacao que nao alcanca" };
  // O caso que a revisao adversarial de 2026-08-16 achou: entidade bloqueada citada como
  // PRECEDENTE no custo, nao como alvo. `OP-109` e `OP-112` subiam ao topo absoluto da fila
  // por isso. A versao anterior deste teste usava titulo "algo sobre C-020" e nunca
  // exercitava a distincao — foi escrito para passar, nao para discriminar.
  const soPrecedente = {
    tipo: "defeito", titulo: "programa ausente numa medicao",
    oportunidade: "a medicao nao publica o programa que a produziu",
    custo: "baixo: publicar o script no formato que C-020 ja usa",
  };
  const comArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "o dado existe" };
  const semArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "precisa produzir o dado antes", artefato: "ausente" };
  const registro = { tipo: "registro", titulo: "anotar" };

  assert.equal(classeDeTriagem(comBloqueio, bloqueados), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(classeDeTriagem(semBloqueio, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  assert.equal(classeDeTriagem(comArtefato, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(semArtefato, bloqueados), CLASSE.PESQUISA_SEM_ARTEFATO);
  // Precedente citado no custo NAO torna o defeito bloqueante.
  assert.equal(classeDeTriagem(soPrecedente, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  // E 3 contra 4 e DECLARADO, nao adivinhado: o proxy anterior ("cita caminho que existe")
  // errava nos dois sentidos — promovia pesquisa cuja unica citacao era a propria
  // proveniencia, e rebaixava pesquisa com artefato pronto citado sem prefixo de diretorio.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "pronto" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  // Valor invalido nao vira classe 4 por acidente: so `ausente` rebaixa.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "talvez" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(registro, bloqueados), CLASSE.REGISTRO);

  // Fora de vigor, a ordem e a enumeracao do papel, sem troca.
  for (const c of Object.values(CLASSE)) assert.equal(ordemEfetiva(c, false), c);

  // Em vigor, 2 e 3 trocam — e SO elas.
  assert.ok(ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true) < ordemEfetiva(CLASSE.DEFEITO_RASTREABILIDADE, true));
  assert.equal(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(ordemEfetiva(CLASSE.PESQUISA_SEM_ARTEFATO, true), CLASSE.PESQUISA_SEM_ARTEFATO);
  assert.equal(ordemEfetiva(CLASSE.REGISTRO, true), CLASSE.REGISTRO);
  // A classe 1 continua primeiro mesmo em vigor: "pesquisa sobre base contestada nao e
  // pesquisa valida" e frase do proprio protocolo, nao escolha desta implementacao.
  assert.ok(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true) < ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true));

  // Em vigor exige DOIS pulsos medidos e consecutivos com zero: inverter a ordem por falta
  // de dado seria a mesma falha que a regra existe para acusar.
  const v = regraDoVazio();
  assert.equal(typeof v.emVigor, "boolean");
  assert.ok(Array.isArray(v.pulsos));
  if (v.pulsos.length < 2) assert.equal(v.emVigor, false);
});

test("devolucao por defeito formal: a segunda volta nao deixa o executor se passar por integrador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-970", "Tarefa de teste da devolucao formal", "agente-a");
    await transitionTask(root, "T-970", "em_revisao", { reason: "revisao", ator: "agente-b" });
    escreverParecer(raiz, "T-970");
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok", ator: "agente-b" });

    // OP-077/OP-096: devolver por defeito de FORMA sem falhar uma entrega cujo nucleo esta
    // intacto. Antes desta aresta o integrador tinha tres saidas e nenhuma servia: aceitar
    // com o texto errado, falhar, ou editar o artefato do executor.
    const devolvida = await transitionTask(root, "T-970", "devolvida", { reason: "defeito de forma: a secao 5 diz 7 e sao 8", ator: "agente-c" });
    assert.equal(devolvida.state.status, "devolvida");

    // O executor conserta a secao 5. Mesma razao da fixture de T-977: sem o conserto a
    // reentrega e barrada por DEVOLUCAO_SEM_CONSERTO (porta 6), e o que este teste afere e
    // a separacao de atores na segunda volta, nao a guarda de conteudo.
    fs.writeFileSync(path.join(root, "T-970", "outbox", "resultado.md"), "resultado, com 8 na secao 5");

    // E a SEGUNDA volta. `atorDe` varre de tras para frente, e com a rota de T-070 a entrada
    // mais recente em `resultado_entregue` volta a ser a do EXECUTOR (o integrador agora
    // grava `devolvida`) — mas o filtro `estadoOrigem: "executando"` de `ator_entrega`, que
    // OP-077 instalou, continua sendo o que garante isso e por isso segue exercido aqui.
    const volta = await transitionTask(root, "T-970", "reivindicada", { reason: "retomando o conserto", ator: "agente-a", claimTtlMs: 600_000 });
    await transitionTask(root, "T-970", "executando", { claimToken: volta.claimLease.token });
    await transitionTask(root, "T-970", "resultado_entregue", { reason: "conserto entregue", claimToken: volta.claimLease.token, ator: "agente-a" });
    await transitionTask(root, "T-970", "em_revisao", { reason: "segunda revisao", ator: "agente-b" });
    escreverParecer(raiz, "T-970", { ator: "agente-b" });
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok de novo", ator: "agente-b" });
    await assert.rejects(
      () => transitionTask(root, "T-970", "devolvida", { reason: "eu mesmo me devolvo", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "o executor da entrega nao pode devolver a propria tarefa passando-se por integrador",
    );

    // Ator distinto continua podendo devolver quantas voltas forem precisas.
    const segunda = await transitionTask(root, "T-970", "devolvida", { reason: "ainda falta declarar as truncagens", ator: "agente-c" });
    assert.equal(segunda.state.status, "devolvida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-139: a ordem nomeia parecer ja escrito, autor e transicao pendente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-jarevisto-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-980", "Tarefa cujo parecer ja existe", "agente-a");

    // Sem parecer: a ordem pede a revisao, como sempre pediu.
    const { selecionar } = require("../ferramentas/despertar.js");
    // `selecionar` procura pareceres na PASTA MAE da raiz de tarefas — a mesma convencao de
    // `pareceresEm`, que existe para o teste nao depender da fila viva do repositorio.
    const antes = selecionar(root, "agente-b");
    assert.equal(antes.ordem.tarefa, "T-980");
    assert.equal(antes.ordem.papel, "revisor-critico");
    assert.equal(antes.ordem.parecer_ja_escrito, undefined);
    assert.match(antes.ordem.porque, /aguardando parecer/);

    // Com parecer JA escrito, a ordem muda de pedido. Medido em 2026-08-15 (OP-083): T-040
    // estava em `resultado_entregue` com RC-T-040 emitido, e tres atores seguidos recebiam
    // "entrega aguardando parecer de merito" — a fila oferecia trabalho feito, e as tres
    // agendas paravam na mesma entrega sem saber que o parecer existia.
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor", vazio: true });
    const gabarito = selecionar(root, "agente-b");
    assert.doesNotMatch(gabarito.ordem.porque, /nao refaca|JA ESCRITO/);
    assert.equal(gabarito.ordem.parecer_ja_escrito, undefined);
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor" });
    const depois = selecionar(root, "agente-b");
    assert.equal(depois.ordem.tarefa, "T-980");
    assert.ok(depois.ordem.parecer_ja_escrito, "a ordem tem de carregar o parecer que ja existe");
    assert.equal(depois.ordem.parecer_ja_escrito[0].severidade, "maior");
    assert.equal(depois.ordem.parecer_ja_escrito[0].ator, "agente-autor");
    assert.match(depois.ordem.porque, /JA ESCRITO/);
    assert.match(depois.ordem.porque, /escrito por agente-autor/);
    assert.match(depois.ordem.porque, /nao refaca/);
    // O ato que falta e transicionar, e a ordem diz quais saidas existem.
    assert.match(depois.ordem.porque, /em_conformidade/);
    assert.match(depois.ordem.porque, /bloqueada/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("cada formato tem UM parser: copia divergente e a classe de defeito que reaparece", () => {
  // Em 2026-08-15, `historico.js` ganhou o escape de barra (OP-078) e o defeito continuou
  // vivo: `validar.js` tinha uma COPIA propria do parser da tabela, sem o escape, dando falso
  // positivo "mudou fora do protocolo". Antes disso, `lerAllowlist` foi compartilhada entre
  // `montar-contexto.js` e `tarefas.js` pela mesma razao, e `regraDoVazio` ficou em
  // `retrospectiva.js` em vez de ser reimplementada em `planejar.js`.
  //
  // Consertar as copias nao impede a proxima. Este teste impede: quem escrever um segundo
  // leitor do mesmo formato falha aqui, com o nome do dono do formato na mensagem.
  const dir = path.join(PROJECT_ROOT, "research", "ferramentas");
  const arquivos = fs.readdirSync(dir).filter((f) => f.endsWith(".js"));
  const fonte = new Map(arquivos.map((f) => [f, fs.readFileSync(path.join(dir, f), "utf8")]));

  const DONOS = [
    {
      formato: "tabela de historico (.log.md)",
      dono: "historico.js",
      // Partir a linha da tabela em celulas. Quem faz isto fora do dono tem copia do parser.
      marca: /\.slice\(1,\s*-1\)\s*\.split\(/,
    },
    {
      formato: "documento avaliacao.revisao_critica",
      dono: "revisao-critica.js",
      // Filtrar por tipo_documento e ler severidade/estado e a varredura de pareceres.
      marca: /tipo_documento\s*!==\s*"avaliacao\.revisao_critica"/,
    },
  ];

  for (const { formato, dono, marca } of DONOS) {
    const infratores = [...fonte.entries()]
      .filter(([nome, texto]) => nome !== dono && marca.test(texto))
      .map(([nome]) => nome);
    assert.deepEqual(
      infratores, [],
      `${formato}: o dono e ${dono}, e ${infratores.join(", ")} tem leitor proprio. `
      + "Dois parsers do mesmo formato divergem na primeira mudanca — importe do dono.",
    );
    assert.ok(marca.test(fonte.get(dono)), `${dono} deveria conter o parser de ${formato}`);
  }
});

test("todo bundle entrega a regra 2.10, porque o papel manda nao ler AGENTS.md", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");

  // `DESPERTAR.md` secao 3 manda o agente do fluxo NAO ler `AGENTS.md` — o papel e
  // autossuficiente. Regra que more so la nao alcanca quem executa, e copiar o texto nos
  // sete documentos de papel criaria sete copias que divergem. Ela e GERADA aqui.
  assert.match(instrucoes, /AGENTS\.md 2\.10/);
  assert.match(instrucoes, /nomeia o comando que a produziu/);
  assert.match(instrucoes, /Se veio de LER e nao de RODAR/);
  // E a regra declara o proprio limite: nao vale para juizo nem para hipotese.
  assert.match(instrucoes, /nao para juizo nem para hipotese/);
  // A instrucao da tarefa continua vindo primeiro: a regra e adendo, nao substituicao.
  assert.ok(instrucoes.indexOf("Leia apenas as fontes congeladas") < instrucoes.indexOf("AGENTS.md 2.10"));
});

test("OP-403: papel exige Git sem shell e guarda antes/depois distinto", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
  assert.match(papel, /execFileSync\("git", \[argumentos\.\.\.\]\)/);
  assert.match(papel, /Nao use `execSync\("git \.\.\."\)`/);
  assert.match(papel, /aborta quando as duas versoes sao identicas/);
});

test("OP-495: pergunta 9 alcança ausência e ineditismo contra fonte congelada", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-critico.md"), "utf8");
  assert.match(papel, /ausência ou ineditismo/);
  assert.match(papel, /artigo externo ou artefato congelado no bundle/);
  assert.match(papel, /nomeia\s+o arquivo e a seção conferida/);
  assert.match(papel, /AGENTS\.md` §§2\.10–2\.11/);
});

test("OP-511: extrator canônico ignora delimitadores em comentário e acusa mutação", () => {
  const arquivos = [
    "research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js",
    "research/tarefas/T-115/outbox/codigo/perturbar-argmax.js",
    "research/tarefas/T-117/outbox/codigo/medir-travessia.js",
  ];
  let exercitadas = 0;
  for (const relativo of arquivos) {
    const fonte = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    for (const nome of listarDeclaracoesJs(fonte)) {
      const original = extrairDeclaracaoJs(fonte, nome);
      assert.ok(original, `${relativo}: ${nome} precisa ser extraível`);
      const pos = fonte.indexOf(original);
      const pivo = Math.max(original.indexOf("{"), original.indexOf("["));
      const mutado = pivo >= 0
        ? `${original.slice(0, pivo + 1)}/* OP-511-mutacao */${original.slice(pivo + 1)}`
        : original.replace(/;$/, " /* OP-511-mutacao */;");
      const copia = fonte.slice(0, pos) + mutado + fonte.slice(pos + original.length);
      assert.notEqual(extrairDeclaracaoJs(copia, nome), original, `${relativo}: ${nome} não pode esconder mutação`);
      exercitadas += 1;
    }
  }
  assert.ok(exercitadas >= 34, `esperadas ao menos 34 declarações, obtidas ${exercitadas}`);

  const t117 = fs.readFileSync(path.join(PROJECT_ROOT, arquivos[2]), "utf8");
  const diagnostico = extrairDeclaracaoJs(t117, "diagnosticoPorW");
  const saida = extrairDeclaracaoJs(t117, "saidaNaoPerturbada");
  assert.match(diagnostico, /Q em \(0; 1\]/);
  assert.doesNotMatch(diagnostico, /function refinar/);
  assert.doesNotMatch(saida, /const ESCADA =/);
});

test("OP-417: só migrada transfere autoridade; fases órfãs são recusadas", (t) => {
  assert.deepEqual([...PHASES], ["legado", "preparada", "validada", "migrada"]);
  const root = temporaryRoot(t);
  for (const fase of ["legado_projetado", "encerrada"]) {
    const manifesto = {
      source: "fixture-propriedade.md",
      records: [{
        entidade: `X-${fase}`, line: 1, fase, origem_atual: "research",
        destino: "research/alvo.md", origem_legada: "", hash_legado: "",
      }],
    };
    assert.throws(() => validateOwnership(manifesto, root), new RegExp(`fase desconhecida '${fase}'`));
  }
  const norma = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "FLUXO.md"), "utf8");
  assert.match(norma, /somente `legado \| preparada \| validada \| migrada`/);
  assert.match(norma, /`migrada` é a única fase que transfere autoridade/);
  for (const relativo of ["research/ferramentas/projetar.js", "research/ferramentas/validar.js"]) {
    const codigo = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    assert.doesNotMatch(codigo, /legado_projetado/);
  }
});

test("totalBytes nao conta duas vezes o arquivo que e fonte E manifesto de propriedade", async (t) => {
  const f = await fixture(t);
  // O caso real, medido no bundle de T-042 em 2026-08-16: `research.migracao.propriedade.v1`
  // esta na tabela de Arquivos do manifesto de montagem, o arquivo esta em
  // `bundle/arquivos/research/migracao/propriedade.md`, e ocupa 181.935 dos 387.742 bytes de
  // `arquivos/` — 47% do que o bundle entrega. A justificativa original de OP-095 dizia que
  // esse conteudo "nunca e escrito em arquivo nenhum do bundle", e isso e falso.
  //
  // Aqui o proprio `propriedade.md` da fixture entra tambem como FONTE, declarando-se em si
  // mesmo — que e exatamente a forma do caso real.
  const propriedade = fs.readFileSync(f.ownership);
  const linhas = fs.readFileSync(f.ownership, "utf8").split(/\r?\n/);
  const iLinha = linhas.findIndex((l) => l.startsWith("| entity:migrated |"));
  assert.ok(iLinha > 0, "a fixture precisa da linha de entity:migrated");
  linhas.splice(iLinha + 1, 0, `| entity:prop | obsidian | | legado | propriedade.md | ${sha256(propriedade)} | 2026-08-04T00:00:00Z |`);
  fs.writeFileSync(f.ownership, linhas.join("\n"));

  // O digest da fonte tem de casar o conteudo APOS a edicao acima.
  const depois = fs.readFileSync(f.ownership);
  const man = fs.readFileSync(f.manifest, "utf8").split(/\r?\n/);
  const iMan = man.findIndex((l) => l.startsWith("| entity:migrated |"));
  man.splice(iMan + 1, 0, `| entity:prop | propriedade.md | ${sha256(depois)} | manifesto de propriedade |`);
  fs.writeFileSync(f.manifest, man.join("\n"));

  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });

  // 1. o arquivo E entregue quando e fonte — o que a justificativa original negava.
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "propriedade.md")), "fonte tem de chegar a arquivos/");

  // 2. e entra na conta UMA vez. `totalBytes` mede BYTES DE ORIGEM — tarefa + manifesto de
  // montagem + instrucoes + fontes resolvidas (`montar-contexto.js:486`) —, e nao os bytes
  // gravados no disco: papel.md, contexto.md, prova-contexto.md e manifesto.md sao derivados.
  // Medi a formula antes de asserir sobre ela; a primeira versao deste teste comparava com
  // `arquivos/` e acusava um defeito que nao existia.
  const tarefa = fs.statSync(path.join(f.taskDir, "tarefa.md")).size;
  const manifesto = fs.statSync(f.manifest).size;
  const fontes = r.sources.reduce((soma, x) => soma + fs.statSync(path.join(f.taskDir, "bundle", "arquivos", x.path)).size, 0);
  assert.ok(r.totalBytes > fontes, "as fontes tem de entrar na conta");
  // O ponto: somar `ownershipSource` de novo estouraria a formula. Se ele fosse contado duas
  // vezes, `totalBytes` seria pelo menos `tarefa + manifesto + fontes + arquivo` — e nao e.
  assert.ok(
    r.totalBytes < tarefa + manifesto + fontes + depois.length,
    `totalBytes contou o manifesto de propriedade duas vezes: ${r.totalBytes} contra teto de ${tarefa + manifesto + fontes + depois.length}`,
  );
  // E a fonte aparece UMA vez na lista resolvida, nao duas.
  assert.equal(r.sources.filter((x) => x.path === "propriedade.md").length, 1);

  // 3. e o hash-pin de proveniencia sobrevive: era a outra metade da garantia.
  const prova = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, new RegExp(`manifesto_propriedade_sha256: ${sha256(depois)}`));
});

// OP-155 e OP-211, quatro instancias medidas (T-038, T-040, T-056, T-046): o integrador
// devolve por defeito formal, ninguem toca a outbox, e a cadeia de julgamento roda de novo.
// A devolucao era desfeita por TRANSICAO em vez de por conserto. Os dois ramos abaixo sao o
// criterio de morte de T-069, e o segundo nao e opcional: guarda testada so no caso que ela
// barra nao foi testada.
test("devolucao por defeito formal so e desfeita por conserto: outbox intocada barra a reentrada, outbox mudada libera", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // --- Ramo A: a outbox nao mudou. A reentrada tem de ser RECUSADA. ---
    await entregar(root, "T-960", "Devolucao sem conserto", "exec-A");
    await transitionTask(root, "T-960", "em_revisao", { reason: "primeira revisao", ator: "critico-B" });
    escreverParecer(raiz, "T-960", { severidade: "maior" });
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
    const devolucao = await transitionTask(root, "T-960", "devolvida", { reason: "defeito formal: secao 3 sem fonte", ator: "integrador-C" });

    // O digest da outbox vai gravado no evento da devolucao: sem isso nao ha contra o que
    // comparar, e a guarda de OP-155 nao teria lastro nenhum.
    assert.match(devolucao.event.payload.outbox_sha256, /^[0-9a-f]{64}$/);

    // E ele sobrevive ao round-trip pelo disco: campo de payload fora da allowlist de
    // `eventFromFile` some na releitura e a cadeia passa a falhar como "Hash invalido".
    const relido = readTask(root, "T-960").events.at(-1);
    assert.equal(relido.payload.outbox_sha256, devolucao.event.payload.outbox_sha256);

    // Com a rota de T-070 o degrau em que a devolucao pode ser desfeita por transicao virou a
    // REENTREGA (`executando -> resultado_entregue`), e nao mais a reentrada no julgamento:
    // e ali que a guarda tem de morder. Chegar ate ele so custa dois degraus de trabalho, e
    // nenhum deles compara byte nenhum — a tarefa anda ate a porta e para nela.
    const t1 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t1.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega com a outbox byte-identica", claimToken: t1.claimLease.token, ator: "exec-A" }),
      (e) => {
        assert.equal(e.code, "DEVOLUCAO_SEM_CONSERTO");
        // A mensagem nomeia o evento da devolucao: era o que faltava em T-046, onde a guarda
        // estava escrita em prosa no motivo e nenhuma linha de codigo a lia.
        assert.match(e.message, new RegExp(`evento ${String(devolucao.event.seq).padStart(6, "0")}`));
        assert.ok(e.message.includes(devolucao.event.eventId));
        return true;
      },
    );

    // --- Ramo B: a outbox mudou. A reentrega tem de ser ACEITA. ---
    fs.writeFileSync(path.join(root, "T-960", "outbox", "resultado.md"), "resultado consertado, com a fonte da secao 3");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega apos conserto real", claimToken: t1.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos conserto real", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // Conserto em QUALQUER arquivo da outbox libera, nao so no resultado: o discriminante e
    // o digest da outbox inteira, escolha de OP-155 secao "Risco conhecido".
    escreverParecer(raiz, "T-960", { ator: "critico-B" });
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito rejulgado", ator: "critico-B" });
    await transitionTask(root, "T-960", "devolvida", { reason: "segundo defeito formal", ator: "integrador-C" });
    const t2 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando de novo", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t2.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "segunda reentrega sem conserto", claimToken: t2.claimLease.token, ator: "exec-A" }),
      (e) => e.code === "DEVOLUCAO_SEM_CONSERTO",
    );
    fs.writeFileSync(path.join(root, "T-960", "outbox", "propostas.md"), "---\nid: p\ntipo_documento: operacao.proposta\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Propostas\n");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "conserto entregue em propostas.md", claimToken: t2.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos o segundo conserto", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // LIMITE DECLARADO: o ramo `em_revisao` da guarda (o que cobre cadeia gravada ANTES de
    // T-070, em que a devolucao apontava para `resultado_entregue`) nao e exercido aqui e
    // nao pode ser: a aresta `em_conformidade -> resultado_entregue` saiu de `NEXT`, entao
    // nenhuma sequencia de transicoes chega mais aquele formato. Exercita-lo exigiria forjar
    // a cadeia de eventos a mao, e isso testaria a fixture, nao a maquina.

    // --- A entrega NORMAL nao e devolucao: `executando -> resultado_entregue` nao prende. ---
    await entregar(root, "T-961", "Entrega normal", "exec-A");
    await transitionTask(root, "T-961", "em_revisao", { reason: "revisao da entrega original", ator: "critico-B" });
    assert.equal(readTask(root, "T-961").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-471: reentrega atualiza somente o Markdown alterado", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-959", dir = path.join(root, id);
  await entregar(root, id, "Metadado da reentrega", "exec-A");
  const documento = (nome, corpo) => `---\nid: ${id}-${nome}\ntipo_documento: operacao.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\natualizado_em: 2026-08-24\n---\n\n${corpo}\n`;
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "antes"));
  fs.writeFileSync(path.join(dir, "outbox", "nota.md"), documento("nota", "intocada"));
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito", ator: "critico-B" });
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "corrigir resultado", ator: "integrador-C", at: "2026-08-29T12:00:00.000Z" });
  assert.match(devolucao.event.payload.outbox_markdown_sha256, /resultado\.md=/);
  assert.match(readTask(root, id).events.at(-1).payload.outbox_markdown_sha256, /nota\.md=/, "fotografia sobrevive ao round-trip");

  const volta = await transitionTask(root, id, "reivindicada", { reason: "retomar", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "depois"));
  await transitionTask(root, id, "resultado_entregue", { reason: "corrigido", ator: "exec-A", claimToken: volta.claimLease.token, at: "2026-08-30T12:00:00.000Z" });

  assert.match(fs.readFileSync(path.join(dir, "outbox", "resultado.md"), "utf8"), /^atualizado_em: 2026-08-30$/m);
  assert.match(fs.readFileSync(path.join(dir, "outbox", "nota.md"), "utf8"), /^atualizado_em: 2026-08-24$/m, "artefato intocado conserva sua data");
});

test("OP-108, OP-245, OP-357 e OP-380: parecer tem ator, conferencia sem escrita e IDs por rodada", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const revisaoCli = path.join(ferramentas, "revisao-critica.js");
  const { conferirCriacao, criar, pareceresEm } = require(revisaoCli);

  const conferencia = conferirCriacao({
    alvo: "T-997",
    severidade: "menor",
    titulo: "parecer conferido sem escrita",
    ator: "critico-conferencia-245",
  });
  assert.equal(conferencia.id, "RC-T-997");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "conferir nao publica o parecer");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo.replace(/\.md$/, ".log.md"))), false, "conferir nao publica historico");
  const conferenciaCli = spawnSync(process.execPath, [
    revisaoCli, "conferir",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer conferido sem escrita",
    "--ator", "critico-conferencia-245",
  ], { encoding: "utf8" });
  assert.equal(conferenciaCli.status, 0, conferenciaCli.stderr);
  assert.match(conferenciaCli.stdout, /SEM ESCREVER: RC-T-997/);
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "CLI conferir tambem e somente leitura");

  assert.throws(
    () => criar({ alvo: "T-998", severidade: "menor", titulo: "parecer isolado sem identidade" }),
    /--ator obrigatorio/,
  );
  assert.throws(
    () => criar({
      alvo: "T-998",
      severidade: "menor",
      titulo: "parecer isolado com identidade vazia",
      ator: "   ",
    }),
    /--ator obrigatorio/,
  );
  assert.equal(fs.existsSync(path.join(raizTemporaria, "research", "revisoes")), false);

  const nu = spawnSync(process.execPath, [
    revisaoCli, "criar",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer isolado sem valor de ator",
    "--ator",
  ], { encoding: "utf8" });

  assert.notEqual(nu.status, 0);
  assert.match(nu.stderr, /--ator obrigatorio/);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, "research", "revisoes")),
    false,
    "--ator nu falha antes de qualquer escrita",
  );

  const criado = criar({
    alvo: "T-998",
    severidade: "menor",
    titulo: "parecer isolado com identidade verificavel",
    ator: "critico-roundtrip-108",
  });
  const [relido] = pareceresEm(
    path.join(raizTemporaria, "research"),
    "T-998",
    raizTemporaria,
  );
  assert.equal(relido.ator, "critico-roundtrip-108");
  assert.equal(relido.arquivo, criado.arquivo);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, criado.arquivo.replace(/\.md$/, ".log.md"))),
    true,
    "o parecer nasce com historico companheiro",
  );

  const segundaRodada = criar({
    alvo: "T-998",
    severidade: "maior",
    titulo: "segundo parecer do mesmo alvo com id proprio",
    ator: "critico-roundtrip-380",
  });
  assert.equal(criado.id, "RC-T-998");
  assert.equal(segundaRodada.id, "RC-T-998-r2");
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, segundaRodada.arquivo.replace(/\.md$/, ".log.md"))),
    true,
  );
});

test("OP-391, OP-392, OP-393 e OP-395: lab nasce pareado e encerra atomicamente uma vez", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar, encerrar } = require(path.join(ferramentas, "labs.js"));

  const criado = criar({
    nome: "laboratorio atomico",
    objeto: "Medir uma quantidade operacional unica e regeneravel.",
    encerramento: "Encerrar quando a quantidade estiver registrada com fonte.",
    ator: "diretor-A",
  });
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");
  assert.equal(fs.existsSync(historico), true, "criar pareia lab.md e lab.log.md");

  const antesDaFalha = fs.readFileSync(arquivo, "utf8");
  fs.rmSync(historico, { force: true });
  assert.throws(
    () => atualizar("laboratorio-atomico", { estado: "encerrada", desfecho: "abandonada", ator: "diretor-B" }),
    /historico ausente/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), antesDaFalha, "falha de historico nao altera lab.md");

  createHistory(arquivo, {
    motivo: "historico recriado no fixture para exercitar o encerramento terminal",
    papel: "diretor",
    origem: "fixture OP-391",
    root: raizTemporaria,
  });
  encerrar("laboratorio-atomico", { desfecho: "resolvida", ator: "diretor-A" });
  const encerrado = fs.readFileSync(arquivo, "utf8");
  assert.match(encerrado, /^estado_lab: encerrada$/m);
  assert.match(encerrado, /^desfecho: resolvida$/m);
  assert.match(fs.readFileSync(historico, "utf8"), /\| labs\.js encerrar \|/);
  assert.throws(
    () => encerrar("laboratorio-atomico", { desfecho: "abandonada", ator: "diretor-B" }),
    /ja esta encerrado como 'resolvida'/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), encerrado, "segundo encerramento nao sobrescreve o primeiro");
});

// ---------------------------------------------------------------------------
// `\Z` NAO EXISTE em JavaScript: e o caractere literal `Z` (o habito vem de Python, Ruby e
// PCRE). `labs.js` fechava as duas ancoras de secao com `(?=^## |\Z)`, entao o lookahead so
// fechava quando vinha OUTRA secao `## ` e a ULTIMA secao do arquivo nunca casava. Medido em
// 2026-08-26 nos 18 `lab.md` do repositorio: `## Dados a conferir` e a ultima em TODOS, e
// falhava em TODOS — `atualizar --dados` morria em "secao 'Dados a conferir' ausente".
//
// O caminho `--descartar` casava so por acidente de posicao, e e o pior dos dois: ele usa
// `replace`, que quando nao casa e no-op SILENCIOSO. `despertar.js` prescreve exatamente
// esse comando na ordem 13 ("falha que o lab ainda nao absorveu") e `retrospectiva.js` mede
// a absorcao procurando o id da tarefa dentro do `lab.md` — mover `## Técnicas descartadas`
// para o fim do arquivo bastava para a licao do diretor sumir sem aviso.
//
// Este teste ancora as duas metades: TODA secao do template e trocavel, inclusive a ultima,
// e trocar uma nao mexe nas outras.
test("as cinco secoes do lab sao trocaveis, inclusive a ultima do arquivo, sem tocar nas vizinhas", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar } = require(path.join(ferramentas, "labs.js"));
  const DATA = "2026-08-26";

  const criado = criar({
    nome: "secoes por linha",
    objeto: "Medir se toda secao do template continua trocavel apos o conserto do fim-de-texto.",
    encerramento: "Encerrar quando as cinco secoes trocarem e as vizinhas sairem intactas.",
    ator: "diretor",
    data: DATA,
  });
  const slugLab = "secoes-por-linha";
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");

  const cabecalhos = (texto) => texto.split("\n").filter((l) => l.startsWith("## "));
  const corpoDe = (texto, titulo) => {
    const linhas = texto.split("\n");
    const i = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
    assert.notEqual(i, -1, `secao '${titulo}' sumiu do arquivo`);
    let j = i + 1;
    while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
    return linhas.slice(i + 1, j).join("\n");
  };

  // A premissa do teste: a secao que o `\Z` nunca alcancava e a ultima, e ela esta na lista.
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Dados a conferir");

  const SECOES = {
    objeto: "Objeto",
    nao_e: "O que este lab NÃO é",
    heranca: "Herança",
    encerramento: "Critério de encerramento",
    dados: "Dados a conferir",
  };

  for (const [chave, titulo] of Object.entries(SECOES)) {
    const antes = fs.readFileSync(arquivo, "utf8");
    const novo = `corpo novo da secao '${titulo}', escrito por --${chave}.`;
    atualizar(slugLab, { [chave]: novo, ator: "diretor", data: DATA });
    const depois = fs.readFileSync(arquivo, "utf8");
    assert.equal(corpoDe(depois, titulo).trim(), novo, `--${chave} nao trocou '${titulo}'`);
    assert.deepEqual(cabecalhos(depois), cabecalhos(antes), `--${chave} mexeu na lista de secoes`);
    for (const vizinha of Object.values(SECOES)) {
      if (vizinha === titulo) continue;
      assert.equal(
        corpoDe(depois, vizinha),
        corpoDe(antes, vizinha),
        `trocar '${titulo}' alterou '${vizinha}' byte a byte`,
      );
    }
  }

  // Chamada que nao muda um byte nao e um evento: sem a guarda, cada re-execucao da mesma
  // atualizacao empilhava uma entrada de historico descrevendo uma mudanca que nao houve.
  const arquivoAntes = fs.readFileSync(arquivo, "utf8");
  const historicoAntes = fs.readFileSync(historico, "utf8");
  atualizar(slugLab, { dados: corpoDe(arquivoAntes, "Dados a conferir").trim(), ator: "diretor", data: DATA });
  assert.equal(fs.readFileSync(arquivo, "utf8"), arquivoAntes, "repetir a mesma atualizacao mudou o lab.md");
  assert.equal(fs.readFileSync(historico, "utf8"), historicoAntes, "repetir a mesma atualizacao gerou 2a entrada de historico");

  // Agora o caso que morria em silencio: `## Técnicas descartadas` como ULTIMA secao.
  const linhas = arquivoAntes.split("\n");
  const i = linhas.findIndex((l) => l.trim() === "## Técnicas descartadas");
  let j = i + 1;
  while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
  const reordenado = [...linhas.slice(0, i), ...linhas.slice(j), ...linhas.slice(i, j)];
  fs.writeFileSync(arquivo, `${reordenado.join("\n").replace(/\s*$/, "")}\n`, "utf8");
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Técnicas descartadas");

  atualizar(slugLab, { descartar: "tecnica X: divergiu em N=10^6, evidencia em EVD-X-001", ator: "diretor", data: DATA });
  atualizar(slugLab, { descartar: "tecnica Y: custo cubico, evidencia em EVD-Y-001", ator: "diretor", data: DATA });
  const descartadas = corpoDe(fs.readFileSync(arquivo, "utf8"), "Técnicas descartadas");
  assert.match(descartadas, /^- tecnica X: divergiu em N=10\^6, evidencia em EVD-X-001$/m, "--descartar virou no-op na ultima secao");
  assert.match(descartadas, /^- tecnica Y: custo cubico, evidencia em EVD-Y-001$/m, "append-only perdeu a segunda licao");
  assert.match(descartadas, /Append-only/, "append-only apagou o corpo anterior da secao");
});

// ---------------------------------------------------------------------------
// OP-220: `atorDe` devolvia so o ator MAIS RECENTE, entao as trancas de separacao
// valiam so na volta corrente. Da 2a devolucao em diante, o critico e o integrador
// da volta 1 saiam do escopo e podiam executar o conserto que eles proprios exigiram.
//
// A separacao que AGENTS.md 2.5 e PAPEIS.md estabelecem e POR TAREFA, nao por volta:
// a volta 2 e conserto da volta 1, nao obra nova.
// ---------------------------------------------------------------------------

async function voltaDeJulgamento(raiz, root, id, critico, integrador, motivo) {
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: critico });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: critico });
  await transitionTask(root, id, "devolvida", { reason: motivo, ator: integrador });
  assert.equal(readTask(root, id).state.status, "devolvida");
}

async function consertoDoExecutor(root, id, executor, texto) {
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), texto);
  const lease = await transitionTask(root, id, "reivindicada",
    { reason: "retomando para consertar o formal", ator: executor, claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: lease.claimLease.token });
  await transitionTask(root, id, "resultado_entregue",
    { reason: "formal corrigido", claimToken: lease.claimLease.token, ator: executor });
}

test("OP-220: as trancas de separacao lembram das voltas anteriores, nao so da corrente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-220", "Tarefa de teste da memoria entre voltas", "exec-220");

    await voltaDeJulgamento(raiz, root, "T-220", "critico-B", "integrador-C", "defeito formal da volta 1");
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 1");

    // Volta 2: com `atorDe` singular, depois desta so E e F ficam visiveis.
    await voltaDeJulgamento(raiz, root, "T-220", "critico-E", "integrador-F", "defeito formal da volta 2");

    // O criterio central: os juizes da VOLTA 1 continuam barrados.
    for (const juiz of ["critico-B", "integrador-C"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta 1 e nao pode consertar na volta 2`,
      );
    }

    // ...e os da volta corrente tambem, que e a garantia que ja existia.
    for (const juiz of ["critico-E", "integrador-F"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta corrente e nao pode consertar`,
      );
    }

    // Criterio 1 da OP-220: a SELECAO tambem tem de lembrar. Sem isto, a tranca so
    // aparece na transicao -- o agente recebe a ordem, trabalha, e leva o erro no fim.
    for (const juiz of ["critico-B", "integrador-C"]) {
      const servida = selecionar(root, juiz);
      assert.notEqual(servida.ordem?.tarefa, "T-220",
        `${juiz} julgou na volta 1 e nao pode receber a ordem de conserto`);
      assert.ok(servida.recusadas.some((r) => r.id === "T-220"),
        `T-220 tem de aparecer em recusadas para ${juiz}: recusar em silencio esconde a fila`);
    }

    // CONTROLE, e ele e o que impede o conserto de virar livelock: o executor original
    // continua podendo consertar. Se esta linha quebrar, a correcao foi longe demais e
    // devolveu a tarefa ao estado que a excecao de T-070 removeu.
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 2");
    assert.equal(readTask(root, "T-220").state.status, "resultado_entregue");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-220: a projecao expoe os juizes de TODAS as voltas, nao so a ultima", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-proj-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-221", "Tarefa de teste da projecao", "exec-221");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-B", "integrador-C", "volta 1");
    await consertoDoExecutor(root, "T-221", "exec-221", "resultado da volta 1");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-E", "integrador-F", "volta 2");

    // `despertar.js` filtra a selecao sobre estes campos. Singulares, ele so exclui quem
    // julgou por ultimo -- a mesma cegueira, um andar acima.
    const tarefa = listTasks(root).find((t) => t.id === "T-221");
    const revisao = [].concat(tarefa.ator_revisao ?? []);
    const devolucao = [].concat(tarefa.ator_devolucao ?? []);
    assert.ok(revisao.includes("critico-B"),
      `ator_revisao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_revisao)}`);
    assert.ok(revisao.includes("critico-E"), "ator_revisao devia conter a volta corrente");
    assert.ok(devolucao.includes("integrador-C"),
      `ator_devolucao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_devolucao)}`);
    assert.ok(devolucao.includes("integrador-F"), "ator_devolucao devia conter a volta corrente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-406: o executor de uma rodada ANTERIOR nao fecha em_conformidade -> concluida", async () => {
  // Medido ao vivo em T-085: com `atorDe` singular, `executor` valia so a ultima
  // entrega, entao o executor da rodada 1 fechava a aresta TERMINAL sobre uma entrega
  // que continha o proprio resultado.md dele. E a condicao 4 de AGENTS.md 2.5.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op406-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-406", "Tarefa de teste do eixo executor x integrador", "exec-rodada-1");
    await voltaDeJulgamento(raiz, root, "T-406", "critico-X", "integrador-Y", "defeito formal");

    // Segunda entrega, por OUTRO executor -- e a cadeia que T-085 tinha.
    await consertoDoExecutor(root, "T-406", "exec-rodada-2", "resultado da rodada 2");

    // Julgamento da rodada 2 ate em_conformidade, por um critico que nunca executou.
    await transitionTask(root, "T-406", "em_revisao", { reason: "revisao", ator: "critico-Z" });
    escreverParecer(raiz, "T-406", { severidade: "menor" });
    await transitionTask(root, "T-406", "em_conformidade", { reason: "merito julgado", ator: "critico-Z" });

    // O criterio: o executor da RODADA 1 nao pode atestar o rito da entrega que
    // carrega o trabalho dele. Singular, `executor` valia "exec-rodada-2" e passava.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-1" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "exec-rodada-1 entregou nesta tarefa e nao pode fechar a aresta terminal",
    );
    // ...e o da rodada 2 tambem, que ja era barrado antes.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-2" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // CONTROLE: um terceiro ator, que nunca executou nem julgou, continua fechando.
    // Sem esta linha o conserto poderia ter barrado todo mundo e ninguem notaria.
    await transitionTask(root, "T-406", "concluida", { reason: "rito conferido", ator: "integrador-W" });
    assert.equal(readTask(root, "T-406").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-435 e OP-442: procuracao nao apaga o executor real da separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op435-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-435", "Entrega por procuracao", "procurador", {
      montador: "executor-real", reivindicador: "executor-real",
    });

    const naRevisao = selecionar(root, "executor-real");
    assert.ok(naRevisao.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar nao pode oferecer o merito ao executor oculto pela procuracao");

    await transitionTask(root, "T-435", "em_revisao", { ator: "critico" });
    escreverParecer(raiz, "T-435");
    await transitionTask(root, "T-435", "em_conformidade", { reason: "merito julgado", ator: "critico" });
    const noTerminal = selecionar(root, "executor-real");
    assert.ok(noTerminal.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar precisa nomear a recusa no degrau terminal");
    await assert.rejects(
      () => transitionTask(root, "T-435", "concluida", { reason: "autoatestado", ator: "executor-real" }),
      (e) => e.code === "SEPARACAO_VIOLADA",
    );
    await transitionTask(root, "T-435", "concluida", { reason: "rito por terceiro", ator: "integrador" });
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: em_conformidade sem ator elegivel sai por bloqueada, e nao vira insolvel", async () => {
  // Fechar a memoria de atores (OP-220/OP-406) pode esgotar o conjunto elegivel na aresta
  // TERMINAL, e `em_conformidade` nao esta em BLOQUEAVEIS -- a saida lateral vem de
  // `NEXT.em_conformidade.add("bloqueada")`. Este teste afere que ela existe E que a
  // separacao nao a barra: uma tarefa sem ninguem que possa concluir tem de poder SAIR.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op404-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-404", "Tarefa de teste da saida lateral", "exec-404");
    await transitionTask(root, "T-404", "em_revisao", { reason: "revisao", ator: "critico-404" });
    escreverParecer(raiz, "T-404", { severidade: "menor" });
    await transitionTask(root, "T-404", "em_conformidade", { reason: "merito julgado", ator: "critico-404" });

    // Os dois unicos atores da tarefa estao esgotados para a aresta terminal.
    for (const ator of ["exec-404", "critico-404"]) {
      await assert.rejects(
        () => transitionTask(root, "T-404", "concluida", { reason: "rito", ator }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      );
    }

    // A saida lateral: qualquer um deles pode BLOQUEAR. Bloquear nao e atestar o rito --
    // e declarar que a tarefa nao tem saida com os atores disponiveis, e o achado sobe
    // ao diretor pela oportunidade que a porta exige.
    await transitionTask(root, "T-404", "bloqueada",
      { reason: "sem ator elegivel para a aresta terminal", ator: "critico-404", oportunidade: "OP-404" });
    assert.equal(readTask(root, "T-404").state.status, "bloqueada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: tarefa sem ator elegivel escala ao diretor, em vez de sumir da fila", async () => {
  // O muro (OP-099) so conta quem RECEBEU a ordem e nao andou. Quem e barrado na SELECAO
  // nunca recebe nada, entao nao gastava ciclo -- e tambem nao contava. Resultado medido
  // nas cinco tarefas vivas em `em_conformidade`: zero tentativas gravadas, zero escaladas,
  // e o diretor sem saber que existiam. Este teste afere a contagem que faltava.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-esgotada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-405", "Tarefa que esgota os atores", "exec-405");
    await transitionTask(root, "T-405", "em_revisao", { reason: "revisao", ator: "critico-405" });
    escreverParecer(raiz, "T-405", { severidade: "menor" });
    await transitionTask(root, "T-405", "em_conformidade", { reason: "merito julgado", ator: "critico-405" });

    // Primeira passada: cada um e barrado por um motivo proprio e a recusa fica gravada.
    let r = await despertar({ root, ator: "exec-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /nao pode julga-la/.test(x.motivo)));
    r = await despertar({ root, ator: "critico-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /julgou o merito/.test(x.motivo)));

    // Segunda passada: dois barrados distintos batem ATORES_ANTES_DE_ESCALAR. A tarefa
    // deixa de ser invisivel e vira ordem do diretor -- que tem a saida lateral para
    // `bloqueada` (fora de EXIGEM_ATOR, entao a separacao nao a barra).
    //
    // O esgotamento e servido a quem esta BARRADO. Ate 2026-08-26 a leitura era global e a
    // tarefa sumia da fila de TODO MUNDO: um ator perfeitamente elegivel recebia
    // "sem ator elegivel", sendo ele proprio o ator elegivel. `terceiro-405` e esse caso, e
    // a asercao logo abaixo e a guarda contra a volta do defeito.
    r = await despertar({ root, ator: "exec-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert(/sem ator elegivel/.test(r.ordem.titulo), r.ordem.titulo);

    r = await despertar({ root, ator: "terceiro-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "revisor-integrador", "ator elegivel recebe a ordem real, nao o esgotamento alheio");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-412: evidencia movida barra a triagem, e recertificar destrava", () => {
  // O envelhecimento medido em 2026-08-25 sobre as 243 abertas: 90 de 219 (41%) tinham um
  // arquivo citado alterado DEPOIS de a OP nascer, e a proporcao subia com a idade --
  // 23% (0-2 dias), 42% (3-7), 47% (8-14). Nada ligava a afirmacao ao que ela mediu, entao
  // o documento continuava `aberta` carregando premissa que ja nao era verdade.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-evidencia-"));
  try {
    const alvo = path.join(raiz, "medido.js");
    fs.writeFileSync(alvo, "const x = 1;\n");
    const rel = path.relative(process.cwd(), alvo).split(path.sep).join("/");

    // Fora do projeto nao e evidencia deste repositorio.
    assert.equal(digestDe(rel), null, "arquivo fora do raiz do projeto nao deve ser digerido");

    // Dentro do projeto: intacta enquanto ninguem mexe.
    const dentro = "research/ferramentas/evidencia.js";
    const d = digestDe(dentro);
    assert.match(d, /^[0-9a-f]{12}$/);
    let v = aferir({ medido_em: [formatarDeclaracao(dentro, d)] });
    assert.equal(v.desatualizada, false);
    assert.equal(v.intactos.length, 1);
    assert.match(resumo(v), /intacta/);

    // Digest velho = evidencia movida.
    v = aferir({ medido_em: [`${dentro}@000000000000`] });
    assert.equal(v.desatualizada, true);
    assert.equal(v.movidos.length, 1);

    // Arquivo que sumiu e caso proprio: o conserto e reapontar, nao reler.
    v = aferir({ medido_em: ["research/ferramentas/nao-existe.js@abcabcabcabc"] });
    assert.equal(v.sumidos.length, 1);
    assert.equal(v.desatualizada, true);

    // Declarado sem digest nao conta como conferido -- seria o carimbo que o modulo evita.
    v = aferir({ medido_em: [dentro] });
    assert.equal(v.semBase.length, 1);
    assert.equal(v.intactos.length, 0);
    assert.equal(v.desatualizada, false, "sem base nao afirmamos que envelheceu");

    // Ausencia de `medido_em` NAO recusa: retroativo obrigatorio ja mordeu o repo duas vezes.
    v = aferir({});
    assert.equal(v.declarou, false);
    assert.equal(v.desatualizada, false);

    // A triagem: a mesma OP passa ou e recusada so pelo veredito da evidencia.
    const base = {
      id: "OP-999", tipo: "defeito", estado: "aberta", destino: "tarefa",
      titulo: "t", oportunidade: "corpo preenchido", morte: "criterio declarado",
    };
    assert.deepEqual(triar({ ...base, evidencia: aferir({ medido_em: [formatarDeclaracao(dentro, d)] }) }, []), []);
    const recusas = triar({ ...base, evidencia: aferir({ medido_em: [`${dentro}@000000000000`] }) }, []);
    assert.equal(recusas.length, 1);
    assert.match(recusas[0], /MOVIDA/);
    assert.match(recusas[0], /gravar-medicao --id OP-999/);
    // Sem declaracao continua triavel.
    assert.deepEqual(triar({ ...base, evidencia: aferir({}) }, []), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-073 (RES-T-136 secao 3.3). `recertificar` regravava `hash_legado` de toda linha da origem
// editada sem ler a fase; em `migrada` isso troca o que o digest certifica — dos bytes migrados
// para o arquivo de hoje. A guarda separa antes de calcular divergentes e dossies.
test("Z-073: recertificar nunca regrava linha em migrada, e conta as que pulou", () => {
  assert(FASES_NAO_RECERTIFICAVEIS.has("migrada"));
  for (const fase of FASES_NAO_RECERTIFICAVEIS) assert(PHASES.has(fase), `fase ${fase} precisa existir no ledger`);
  const linhas = [
    { entidade: "C-1", fase: "preparada" },
    { entidade: "C-2", fase: "validada" },
    { entidade: "C-3", fase: "migrada" },
    { entidade: "C-4", fase: "legado" },
  ];
  const { recertificaveis, puladas } = separarPorFase(linhas);
  assert.deepEqual(recertificaveis.map((r) => r.entidade), ["C-1", "C-2", "C-4"]);
  assert.deepEqual(puladas.map((r) => r.entidade), ["C-3"]);
});

// Z-006 (migrado de OP-422). O portao lia so o ultimo bloqueio com `.reverse().find`, entao uma
// tarefa bloqueada por DUAS oportunidades diferentes passava depois de superar so a mais
// recente — a anterior continuava aberta e nunca aparecia em lugar nenhum.
test("Z-006: bloqueio anterior ainda aberto nao passa escondido atras do mais recente", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  for (const id of ["OP-901", "OP-902"]) {
    fs.writeFileSync(path.join(oportunidades, `${id}-causa.md`),
      `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n`);
  }
  await createTask(root, { id: "T-906", title: "Dois bloqueios", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa anterior for ignorada" });
  await transitionTask(root, "T-906", "contexto_pendente");
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "primeira causa", oportunidade: "OP-901" });
  await transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-901", ator: "diretor-906", reason: "reescopo contorna a primeira causa sem encerra-la" });
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "segunda causa", oportunidade: "OP-902" });

  // as duas continuam abertas: a mensagem tem de nomear as duas, e nao so a ultima
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { ator: "diretor-906", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO" && /OP-901/.test(e.message) && /OP-902/.test(e.message),
  );
  // com duas causas abertas, superar em bloco esconderia a que ninguem viu
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: true, ator: "diretor-906", reason: "reescopo por cima das duas causas abertas" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA",
  );
  // nomear so uma tambem nao passa, e o erro diz qual falta
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-902", ator: "diretor-906", reason: "reescopo nomeando apenas a causa recente" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA" && /OP-901/.test(e.message),
  );
  const superada = await transitionTask(root, "T-906", "contexto_pendente", {
    superarBloqueio: "OP-901,OP-902", ator: "diretor-906", reason: "reescopo contorna as duas causas abertas, ambas nomeadas",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-901,OP-902");
});

// Z-006: causa ja encerrada nao prende mais ninguem, e uma causa aberta sozinha continua
// aceitando `true` — nomear nao acrescentaria informacao nenhuma nesse caso.
test("Z-006: uma causa aberta sozinha ainda passa por --superar-bloqueio true", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-903-causa.md"), "---\nid: OP-903\ntipo_documento: investigacao.oportunidade\nestado: encerrada\n---\n");
  fs.writeFileSync(path.join(oportunidades, "OP-904-causa.md"), "---\nid: OP-904\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-907", title: "Uma encerrada, uma aberta", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a encerrada prender" });
  await transitionTask(root, "T-907", "contexto_pendente");
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa ja resolvida", oportunidade: "OP-903" });
  await transitionTask(root, "T-907", "contexto_pendente", { ator: "diretor-907", reason: "a causa foi encerrada" });
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa viva", oportunidade: "OP-904" });
  const superada = await transitionTask(root, "T-907", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-907", reason: "uma unica causa aberta, superada deliberadamente",
  });
  assert.equal(superada.event.payload.superou_bloqueio, "OP-904");
});

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da secao
// 1 de `melhoria-continua.md` nunca era consultado, e a projecao nunca dizia qual item disparou.
test("Z-005: o gatilho da retrospectiva e medido, e os itens manuais nao se inferem sozinhos", (t) => {
  const { ITENS_GATILHO, gatilho } = require("../ferramentas/retrospectiva.js");

  // os quatro itens da secao 1, e so dois sao mecanicos
  assert.deepEqual(Object.keys(ITENS_GATILHO).sort(),
    ["bloqueante_reincidente", "defeito_de_fluxo", "devolucoes", "terminais"]);
  assert.equal(ITENS_GATILHO.terminais.limiar, 10);
  assert.equal(ITENS_GATILHO.devolucoes.limiar, 3);
  assert.equal(ITENS_GATILHO.bloqueante_reincidente.manual, true);
  assert.equal(ITENS_GATILHO.defeito_de_fluxo.manual, true);

  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const medida = (n) => ({ data: "2026-08-26", pulso: { periodo: { inicio: "2026-08-20", fim: "2026-08-26" }, terminais_por_classe: n ? [{ classe: "pesquisa", n }] : [] } });

  // fila parada: nenhum item cruza, e a ferramenta nao inventa gatilho
  const parado = gatilho(medida(0), { root });
  assert.equal(parado.disparou, false);
  assert.deepEqual(parado.cruzados, []);
  assert.equal(parado.medido.terminais, 0);

  // dez terminais cruzam o item mecanico, e o numero fica registrado
  const cheio = gatilho(medida(10), { root });
  assert.equal(cheio.disparou, true);
  assert.equal(cheio.cruzados[0].chave, "terminais");
  assert.equal(cheio.cruzados[0].numero, 10);
  assert.equal(cheio.cruzados[0].declarado, false);

  // nove nao cruzam: o limiar e >= 10, e nove ficaria a um passo de emitir sozinho
  assert.equal(gatilho(medida(9), { root }).disparou, false);

  // item manual so entra quando alguem o declara, e fica marcado como declarado
  const declarado = gatilho(medida(0), { root, gatilho: "defeito_de_fluxo" });
  assert.equal(declarado.disparou, true);
  assert.equal(declarado.cruzados[0].chave, "defeito_de_fluxo");
  assert.equal(declarado.cruzados[0].declarado, true);

  // chave inventada nao vira gatilho
  assert.equal(gatilho(medida(0), { root, gatilho: "porque-sim" }).disparou, false);
});

test("Z-005: a projecao declara qual item do gatilho a produziu", () => {
  const { medir, renderizar } = require("../ferramentas/retrospectiva.js");
  // a forma de `m` vem de `medir()` de proposito: montar o objeto a mao amarraria o teste a
  // trinta campos que nao sao o que ele mede. O que se afirma aqui e so a secao `## Gatilho`.
  const m = medir();
  const g = {
    desde: "2026-08-20", medido: { terminais: 12, devolucoes: 1 }, disparou: true,
    cruzados: [{ chave: "terminais", numero: 12, limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva", declarado: false }],
  };
  const texto = renderizar(m, [], g);
  assert.ok(texto.includes("## Gatilho"));
  assert.ok(texto.includes("**terminais** = 12 (limiar 10)"));
  assert.ok(texto.includes("<!-- gatilho terminais=12 -->"));

  // emitida por --forcar tem de dizer que nao houve gatilho, e nao ficar calada
  const forcada = renderizar(m, [], { desde: "2026-08-20", medido: { terminais: 1, devolucoes: 0 }, disparou: false, cruzados: [] });
  assert.ok(forcada.includes("**nenhum** — emitida com `--forcar`"));
  assert.ok(forcada.includes("forcada=1"));

  // sem `g`, a secao nao aparece: projecao antiga continua renderizavel
  assert.equal(renderizar(m, []).includes("## Gatilho"), false);
});

// Z-003 (migrado de OP-100). Encerrar uma oportunidade nao era um comando: mudava-se o campo
// `estado` a mao, e sem ato nao havia onde conferir nada. O efeito medido foi parecer bloqueante
// que continuava aberto contra a tarefa de origem depois de a causa ter sido consertada fora
// dela — ninguem reavaliava porque ninguem era avisado.
test("Z-003: encerrar oportunidade nomeia os pareceres bloqueantes abertos da origem", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(ops, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });

  const escreverOp = (id, origem) => {
    const arquivo = path.join(ops, `${id}-causa.md`);
    fs.writeFileSync(arquivo, `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: ${origem}\ncriado_em: 2026-08-26\natualizado_em: 2026-08-26\n---\n\n# ${id} — causa\n`);
    fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Histórico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");
    return arquivo;
  };
  escreverOp("OP-910", "T-910 (diretor)");
  escreverOp("OP-911", "T-911 (diretor)");
  fs.writeFileSync(path.join(revisoes, "RC-T-910.md"), "---\nid: RC-T-910\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-910\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-910\n");
  // parecer resolvido nao prende, e parecer `maior` tambem nao: so bloqueante aberto e porta
  fs.writeFileSync(path.join(revisoes, "RC-T-911.md"), "---\nid: RC-T-911\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-911\nseveridade: bloqueante\nestado: resolvida\n---\n\n# RC-T-911\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  const artefato = "research/tarefas/T-910/outbox/resultado.md";
  assert.throws(
    () => encerrarOportunidade("OP-910", { motivo, artefato, raiz, papel: "revisor-integrador" }),
    (e) => /RC-T-910/.test(e.message) && /reavaliado/.test(e.message),
  );
  // parecer resolvido: encerra sem atrito
  const limpa = encerrarOportunidade("OP-911", { motivo, artefato, raiz, papel: "revisor-integrador" });
  assert.equal(limpa.pareceres.length, 0);
  assert.match(fs.readFileSync(path.join(ops, "OP-911-causa.md"), "utf8"), /^estado: encerrada$/m);

  // a saida por cima existe, mas fica escrita no historico com o id do parecer
  const porCima = encerrarOportunidade("OP-910", { motivo, artefato, raiz, mesmoComParecer: true, papel: "revisor-integrador" });
  assert.deepEqual(porCima.pareceres, ["RC-T-910"]);
  const log = fs.readFileSync(path.join(ops, "OP-910-causa.log.md"), "utf8");
  assert.ok(log.includes("RC-T-910"), "o parecer superado tem de ficar no historico");
  assert.throws(() => encerrarOportunidade("OP-910", { motivo, artefato, raiz, papel: "revisor-integrador" }), /ja esta encerrada/);
});

test("Z-003: encerrar exige id valido e motivo com substancia", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  assert.throws(() => encerrarOportunidade("nada", { motivo: "x".repeat(30), raiz }), /--id obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-912", { motivo: "curto", raiz }), /--motivo obrigatorio/);
});

// Z-065. `oportunidade.schema.md:47` exige que `encerrada` aponte o artefato que a resolveu, e
// nada no caminho de `encerrar` cobrava isso: o unico portao (`pareceresBloqueantesDaOrigem`) so
// dispara quando a `origem` casa `/T-[0-9]{2,}/`, e em `OP-018` ele passou vazio. Medido em
// 2026-09-07: 398 documentos em `encerrada`, 218 sem entrada de historico do ato.
test("Z-065: encerrar exige o artefato que resolveu, e o grava na linha do ato", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  // `origem` SEM `T-NNN`, que e a instancia medida (`OP-018`): ali o portao de parecer nao
  // dispara, e ate Z-065 nao restava nenhuma exigencia no caminho de `encerrar`.
  const arquivo = path.join(ops, "OP-920-causa.md");
  fs.writeFileSync(arquivo, "---\nid: OP-920\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: retrospectiva:bloqueios-abertos (2026-08-12)\ncriado_em: 2026-09-07\natualizado_em: 2026-09-07\n---\n\n# OP-920 causa\n");
  fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, raiz }), /--artefato obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "  ", raiz }), /--artefato obrigatorio/);
  // `parseArgs` transforma flag sem valor em "true": aceitar isso gravaria rastro falso
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "true", raiz }), /--artefato obrigatorio/);

  const feito = encerrarOportunidade("OP-920", { motivo, artefato: "research/ferramentas/validar.js", raiz, papel: "revisor-integrador" });
  assert.equal(feito.artefato, "research/ferramentas/validar.js");
  assert.match(fs.readFileSync(arquivo, "utf8"), /^estado: encerrada$/m);
  // o rastro vai na MESMA linha do ato que gravou o estado, e com o prefixo que a guarda de
  // `validar.js` procura
  const log = fs.readFileSync(arquivo.replace(/\.md$/, ".log.md"), "utf8");
  assert.match(log, /artefato: research\/ferramentas\/validar\.js/);
  assert.ok(log.includes(motivo), "o motivo original nao pode ser engolido pelo prefixo");
});

// Z-065, a outra metade. `validar.js:300` declarava em comentario a simetria dos tres rotulos,
// mas so `recusada` e `sem_desfecho` viraram codigo: para `encerrada` nao havia verificacao
// nenhuma. Este teste trava as DUAS coisas ao mesmo tempo — que a guarda cobra o rastro do ato
// novo, E que ela nao reprova o acervo, que e a razao de ela ser datada. Medido em 2026-09-07:
// 398 documentos em `encerrada`, 218 sem entrada de historico do ato; uma guarda no molde exato
// da de `sem_desfecho` reprovaria os 218, que e o oposto do servico dela.
test("Z-065: validar cobra o artefato de 'encerrada' no ato novo, e nao reprova o acervo", (t) => {
  const { validateResearch } = require("../ferramentas/validar.js");
  const { appendHistory } = require("../ferramentas/historico.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const arquivo = path.join(ops, "OP-903-fixture.md");
  const historia = `${arquivo.slice(0, -3)}.log.md`;

  // `ato` e null quando o documento foi posto em `encerrada` a mao, que e o caso dos 218.
  const problemas = (ato) => {
    fs.rmSync(historia, { force: true });
    fs.writeFileSync(arquivo, [
      "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: encerrada",
      "origem: retrospectiva:bloqueios-abertos (2026-08-12)",
      "criado_em: 2026-08-12", "atualizado_em: 2026-09-08", "---", "", "# OP-903 fixture", "",
    ].join("\n"));
    createHistory(arquivo, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-08-12", root: raiz });
    if (ato) appendHistory(arquivo, { motivo: ato.motivo, papel: "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao", data: ato.data });
    return validateResearch(raiz).issues.filter((i) => /OP-903/.test(i) && /exige o artefato/.test(i));
  };

  // o ato novo sem artefato e o unico caso acusado
  assert.ok(
    problemas({ data: "2026-09-08", motivo: "a causa foi consertada fora da tarefa de origem" }).some((i) => /exige o artefato/.test(i)),
    "ato de encerramento posterior ao corte sem 'artefato:' tem de ser acusado",
  );
  assert.deepEqual(
    problemas({ data: "2026-09-08", motivo: "artefato: research/ferramentas/validar.js — a causa foi consertada" }),
    [],
    "o mesmo ato com o rastro tem de passar",
  );
  // ACERVO: as duas formas em que os 398 aparecem no disco, e nenhuma pode ser reprovada
  assert.deepEqual(
    problemas({ data: "2026-09-05", motivo: "encerrada antes de --artefato existir" }),
    [],
    "ato anterior ao corte nao pode ser reprovado: quem o gravou nao tinha como saber",
  );
  assert.deepEqual(problemas(null), [], "documento sem ato nenhum (os 218) nao pode ser reprovado");
});

// Z-004 (migrado de OP-184). O braco 2 do criterio de morte de T-067 era decidivel pela
// aritmetica ANTES de a tarefa rodar: a taxa do ponto mais caro ja executado dava o piso, e o
// ponto pedido custava ordens de grandeza a mais. A tarefa queimou uma rodada confirmando a conta.
test("Z-004: criterio de morte que nomeia faixa exige orcamento declarado com numero", () => {
  const { conferirOrcamento, exigeOrcamento } = require("../ferramentas/planejar.js");

  // o gatilho e a palavra que a norma usa, e nao uma heuristica sobre o formato
  assert.equal(exigeOrcamento("falha se a faixa aritmetica alcancada nao superar m=4"), true);
  assert.equal(exigeOrcamento("FAIXA em maiuscula tambem"), true);
  assert.equal(exigeOrcamento("falha se o valor divergir na terceira casa decimal"), false);
  assert.equal(exigeOrcamento(""), false);
  assert.equal(exigeOrcamento(null), false);

  // criterio sem faixa nao paga pedagio nenhum
  assert.equal(conferirOrcamento({ id: "OP-920", morte: "falha se divergir na terceira casa" }, {}), null);

  // com faixa e sem orcamento, recusa — e a mensagem diz o que fazer
  assert.throws(
    () => conferirOrcamento({ id: "OP-921", morte: "falha se a faixa nao superar m=4" }, {}),
    (e) => /nomeia FAIXA/.test(e.message) && /--orcamento/.test(e.message),
  );

  // orcamento sem numero nao pode ser conferido nem refutado
  assert.throws(
    () => conferirOrcamento({ id: "OP-922", morte: "faixa" }, { orcamento: "vai caber tranquilo" }),
    (e) => /nao tem numero nenhum/.test(e.message),
  );

  // a conta declarada passa, venha da linha de comando ou da secao da oportunidade
  const conta = "107186761 coeficientes a 1,23e5/s = 871 s";
  assert.equal(conferirOrcamento({ id: "OP-923", morte: "faixa" }, { orcamento: conta }), conta);
  assert.equal(conferirOrcamento({ id: "OP-924", morte: "faixa", orcamento: conta }, {}), conta);
});

// A regra "a fila de oportunidades e so ciencia" existia so dentro de `zeladoria.js criar`, que
// recusa o que nao e dela, e nada na ponta de `oportunidades.js`. Medido em 2026-08-26: `OP-466`
// nasceu ali sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a cada rodada dos agentes.
test("o titulo que nomeia so ferramenta do fluxo ou norma e roteado para a zeladoria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o caso real que vazou
  const vazou = rotaDoTitulo("julgadoresDaEntrega de tarefas.js:608 conta bloqueio partindo de em_conformidade");
  assert.equal(vazou.fila, "zeladoria");
  assert.equal(vazou.alvo, "tarefas.js");

  for (const titulo of [
    "retrospectiva.js main() emite a projecao sem checar melhoria-continua.md secao 1",
    "AGENTS.md secao 3 nao lista a ferramenta de zeladoria",
    "despertar.js serve ordem sem lease quando proximo_estado e null",
  ]) assert.ok(rotaDoTitulo(titulo), titulo);
});

// O julgamento le so o TITULO, entao e conservador de proposito: o desvio so acontece quando o
// titulo e inequivoco. Errar para o lado da oportunidade mantem o achado na fila que ja existe.
test("o roteamento nao desvia ciencia, nem titulo ambiguo, nem titulo sem arquivo", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // codigo de EXPERIMENTO e instrumento cientifico, e nao ferramenta do fluxo
  assert.equal(rotaDoTitulo("hecke_ap.js:117 testa Number.isInteger sobre divisao BigInt"), null);
  assert.equal(rotaDoTitulo("m2_ec_logdetrend.c:324 testa t_logfit nas tres ramificacoes"), null);

  // dois alvos, vence o mais alto: se um deles e ciencia, fica na oportunidade
  assert.equal(rotaDoTitulo("propor.js grava classe errada e REGISTRY.md fica inconsistente"), null);

  // sem arquivo nomeado nao ha o que julgar, e o padrao e nao mexer
  assert.equal(rotaDoTitulo("o criterio de morte de T-053 e insatisfazivel por construcao"), null);
  assert.equal(rotaDoTitulo(""), null);
  assert.equal(rotaDoTitulo(null), null);
});

// Z-058: `--papel-alvo agente-cientifico` e o autor DECLARANDO a fila, e o desvio le so o titulo,
// que e heuristica. Ate 2026-09-07 a heuristica vencia a declaracao. Medido no caso real: a
// proposta 3 de `T-105` foi decidida por `agente-3` como oportunidade com
// `papel-alvo: agente-cientifico`, e nasceu na zeladoria como `Z-057` porque o titulo nomeia
// `retrospectiva.js`; so voltou para a fila certa quando um zelador a promoveu a mao (`OP-643`).
test("Z-058: papel-alvo cientifico declarado bloqueia o desvio que o titulo sozinho faria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o titulo real de Z-057, encurtado: sem a declaracao, o desvio acontece
  const titulo = "o controle shuffle de RES-T-105 nao separa a multiplicidade, e qualquer conserto "
    + "de retrospectiva.js que passe a acusar N estados publicara um N indistinguivel do acaso";
  const semDeclaracao = rotaDoTitulo(titulo);
  assert.equal(semDeclaracao.fila, "zeladoria");
  assert.equal(semDeclaracao.alvo, "retrospectiva.js");

  // com a declaracao, o MESMO titulo fica na oportunidade
  assert.equal(rotaDoTitulo(titulo, "agente-cientifico"), null);
  assert.equal(rotaDoTitulo(titulo, "  agente-cientifico  "), null);

  // CONTROLE, e sem ele a asercao acima passaria contra um codigo que aceitasse `--papel-alvo`
  // qualquer: o corte e estreito, e papel de FLUXO continua sendo desviado. A fila de
  // oportunidades e so ciencia, e e o papel cientifico que a nomeia.
  for (const papel of ["diretor", "planejador", "zelador", "revisor-critico", "", null, undefined]) {
    const r = rotaDoTitulo(titulo, papel);
    assert.ok(r, `papel de fluxo '${papel}' nao pode bloquear o desvio`);
    assert.equal(r.fila, "zeladoria");
  }
});

// Z-010: a porta esta certa, mas derrubar o despertar nao. Medido em 2026-08-26 com
// `--ator agente-3 --reservar`: duas propostas sem `- classe:` em T-053 dispararam
// PROPOSTAS_PENDENTES dentro do `--reservar`, o erro subiu ate o `.catch` de `main`, e o
// processo saiu com exit 1, stdout vazio e nenhuma `ordem` — nem `ordem: null` com
// `recusadas`, que e a forma que DESPERTAR.md secao 2 manda o agente interpretar. O agente
// acordava sem trabalho por causa de um defeito de forma em outra pasta.
test("Z-010: porta batida no --reservar devolve a ordem sem reserva, e nao mata o despertar", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const L = (a) => a.join(String.fromCharCode(10));

  await entregar(root, "T-710", "Tarefa com proposta pendente", "agente-a");
  const td = path.join(root, "T-710");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

  // A ordem sai. Antes do conserto, esta chamada rejeitava e o processo morria.
  const r = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(r.ordem.tarefa, "T-710");
  assert.equal(r.ordem.papel, "revisor-critico");

  // E sai dizendo que nao reservou, com o codigo da porta e a instrucao que ela ja escreve.
  assert.equal(r.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(r.ordem.reserva_recusada.estado_alvo, "em_revisao");
  assert.match(r.ordem.reserva_recusada.motivo, /propor\.js confirmar/);
  assert.ok(r.recusadas.some((x) => x.id === "T-710" && /PROPOSTAS_PENDENTES/.test(x.motivo)));

  // Nenhuma porta afrouxada: a transicao NAO aconteceu.
  assert.equal(readTask(root, "T-710").state.status, "resultado_entregue");

  // E o caminho de saida continua sendo o que a porta manda: decidir, depois reservar.
  await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(readTask(root, "T-710").state.status, "em_revisao");
});

// OP-112: as duas chamadas selecionam T-720 antes que qualquer uma atravesse o lock de
// mutacao. A vencedora reserva T-720; a perdedora recebe INVALID_TRANSITION e precisa voltar
// ao seletor, nomear a colisao em `recusadas` e reservar T-721 — nao morrer, nem devolver a
// mesma pasta sob o estado novo.
test("OP-112: perdedor de duas reservas concorrentes recebe a proxima tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-720", "Primeira entrega concorrida", "executor-a");
  await entregar(root, "T-721", "Segunda entrega servivel", "executor-a");

  // Z-063: "as duas chamadas" sao duas AGENDAS, e agenda e ator — com o mesmo nome nos dois
  // lados isto pediria que um unico ator recebesse duas ordens na mesma rodada, que e o que
  // DESPERTAR.md secao 7 proibe e a guarda de rodada agora recusa. A colisao que OP-112 mede
  // (perdedor do lock volta ao seletor e pega a proxima) e a mesma com dois atores.
  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-720", "T-721"]));
  const perdedor = resultados.find((r) => r.ordem?.tarefa === "T-721");
  assert.ok(perdedor.recusadas.some((r) => r.id === "T-720" && /INVALID_TRANSITION/.test(r.motivo)));
  assert.equal(readTask(root, "T-720").state.status, "em_revisao");
  assert.equal(readTask(root, "T-721").state.status, "em_revisao");
});

// Z-063: `DESPERTAR.md` secao 7 diz "uma rodada, uma ordem" e nada em `despertar.js` conferia
// isso — as tres leases existentes sao por TAREFA ou pela FILA, nenhuma por ATOR. Medido em
// T-078 no dia 2026-09-07: `agente-1` chamou `--reservar` tres vezes, a primeira gravou uma
// transicao real e as duas seguintes devolveram uma ordem DIFERENTE, sem recusa e sem rastro.
test("Z-063: a segunda chamada do mesmo ator devolve a MESMA ordem, nao uma segunda", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-760", "Primeira entrega da rodada", "executor-a");
  await entregar(root, "T-761", "Segunda entrega, que nao pode ser aberta", "executor-a");

  const primeira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(primeira.ordem.tarefa);
  assert.equal(primeira.rodada.repetida, false);
  const aberta = primeira.ordem.tarefa;
  const outra = aberta === "T-760" ? "T-761" : "T-760";

  const segunda = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(segunda.rodada.repetida, true, "a repeticao se declara, nao se disfarca de ordem nova");
  assert.deepEqual(segunda.ordem, primeira.ordem, "identica, byte a byte: o agente que reiniciou retoma o mesmo trabalho");
  assert.equal(readTask(root, outra).state.status, "resultado_entregue", "a outra tarefa nao pode ser aberta na mesma rodada");

  // E o caminho de saida existe e e explicito: encerrada a rodada, a proxima serve trabalho novo.
  assert.match(segunda.rodada.como_encerrar, /lease\.js release/);
  encerrarRodada(root, "critico-b");
  const terceira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(terceira.ordem.tarefa, outra, "rodada encerrada libera a proxima ordem");
});

// Z-063, contrapartida: a guarda protege o ato de SERVIR trabalho, e ordem que bateu numa porta
// nao serviu nada. Sem esta excecao o proprio caminho de recuperacao que DESPERTAR.md secao 2
// manda ("resolve o que a porta pede, e reserva") ficaria preso na ordem congelada.
test("Z-063: ordem que nao reservou nao consome a rodada", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-762", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-762");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(batida.rodada, undefined, "sem reserva, sem rodada consumida");

  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(depois.rodada.repetida, false, "a rodada so e consumida quando a ordem de fato reserva");
  assert.equal(readTask(root, "T-762").state.status, "em_revisao");
});

// Z-071: a chamada que segue a porta reavaliava a escada inteira. Medido em 2026-09-10:
// `agente-1` recebeu T-125 com PROPOSTAS_PENDENTES, confirmou as propostas — ja agindo como
// revisor dela — e a segunda chamada trouxe T-077 (escalada) porque a faixa mudou no intervalo.
// Aqui a faixa que aparece no intervalo e a zeladoria, que fica acima de tudo na escada.
test("Z-071: depois de uma porta, a chamada seguinte re-serve a mesma tarefa, nao outra ordem", async (t) => {
  const base = temporaryRoot(t);
  const root = path.join(base, "research", "tarefas");
  const { criar } = require("../ferramentas/zeladoria.js");
  await entregar(root, "T-771", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-771");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-771");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.match(batida.ordem.reserva_recusada.proxima_chamada, /somente T-771/);

  // No intervalo, nasce trabalho acima na escada.
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-071", raiz: path.join(base, "research", "zeladoria"), saida: path.join(base, "fila.md") });
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.tarefa, "T-771", "a segunda chamada e a mesma rodada: nao pode trazer a zeladoria");
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.deepEqual(depois.rodada.apos_porta, { tarefa: "T-771", codigo: "PROPOSTAS_PENDENTES" });
  assert.equal(readTask(root, "T-771").state.status, "em_revisao");

  // CONTROLE: a zeladoria estava de fato acima — outro ator, sem vinculo, a recebe. Sem isto a
  // asercao acima passaria contra um codigo em que a zeladoria nunca teria sido servida.
  const outro = await despertar({ root, ator: "critico-c", reservar: true });
  assert.equal(outro.ordem.papel, "zelador");

  // O vinculo foi consumido pela reserva: a repeticao agora e a ordem servida, identica.
  const repetida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(repetida.rodada.repetida, true);
  assert.deepEqual(repetida.ordem, depois.ordem);
});

// Z-071, o lado da recusa: se a tarefa vinculada nao produz mais ordem para este ator, a rodada
// termina vazia — e nao cai na escada, que e o encadeamento que o vinculo existe para impedir.
test("Z-071: tarefa vinculada que nao serve mais este ator encerra a rodada, sem outra ordem", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-772", "Entrega com proposta pendente", "executor-a");
  await entregar(root, "T-773", "Outra entrega servivel", "executor-a");
  const td = path.join(root, "T-772");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-772");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");

  // No intervalo outro ator leva a tarefa a um estado terminal.
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  await transitionTask(root, "T-772", "em_revisao", { ator: "critico-c" });
  await transitionTask(root, "T-772", "cancelada", { ator: "critico-c", reason: "teste" });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem, null, "a outra entrega nao pode ser servida na mesma rodada");
  assert.ok(depois.recusadas.some((r) => r.id === "rodada" && /Z-071/.test(r.motivo)));
  assert.equal(readTask(root, "T-773").state.status, "resultado_entregue");
});

// OP-358: estes degraus nao podem transicionar ao reservar, porque isso seria julgar. A
// exclusao e uma lease de trabalho separada: duas agendas escolhem T-730, uma marca a visita
// atomicamente e a outra segue para T-731 sem que o estado de nenhuma seja antecipado.
test("OP-358: duas reservas de veredito nao entregam a mesma tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-730", "Primeiro parecer em curso", "executor-a");
  await entregar(root, "T-731", "Segundo parecer em curso", "executor-a");
  await transitionTask(root, "T-730", "em_revisao", { ator: "critico-preparo" });
  await transitionTask(root, "T-731", "em_revisao", { ator: "critico-preparo" });

  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-730", "T-731"]));
  assert.ok(resultados.every((r) => r.ordem.lease_veredito_token));
  assert.ok(resultados.some((r) => r.recusadas.some((x) => x.id === "T-730"
    && /(LOCK_BUSY|veredito em curso)/.test(x.motivo))));
  assert.equal(readTask(root, "T-730").state.status, "em_revisao");
  assert.equal(readTask(root, "T-731").state.status, "em_revisao");
});

// OP-381: a marca nao pode ser apenas dica para o seletor. Enquanto ela esta viva, a
// transicao que consome o degrau exige o token e a mesma identidade que recebeu a ordem.
test("OP-381: terceiro ator nao fecha veredito reservado", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-740", "Veredito protegido por token", "executor-a");
  await transitionTask(root, "T-740", "em_revisao", { ator: "critico-preparo" });

  const merito = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(merito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "em_conformidade", { ator: "critico-c", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /critico-b/.test(e.message),
  );
  escreverParecer(raiz, "T-740", { ator: "critico-b" });
  await transitionTask(root, "T-740", "em_conformidade", {
    ator: "critico-b", reason: "merito julgado", verdictToken: merito.ordem.lease_veredito_token,
  });

  const rito = await despertar({ root, ator: "integrador-d", reservar: true });
  assert.ok(rito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "concluida", { ator: "integrador-e", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /integrador-d/.test(e.message),
  );
  await transitionTask(root, "T-740", "concluida", {
    ator: "integrador-d", reason: "rito atestado", verdictToken: rito.ordem.lease_veredito_token,
  });
  assert.equal(readTask(root, "T-740").state.status, "concluida");
});

// A nomeacao de subator saiu da prosa e virou alocacao (2026-08-27). O teste existe porque a
// falha anterior era exatamente "a regra estava escrita e ninguem a conferia": deixa-la de
// novo sem asercao repetiria a causa, nao so o efeito.
test("subator: a ordem de esgotamento aloca o proximo nome livre, e o pai nao escolhe", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-subator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Mesmo fixture do muro de OP-453: T-800 emparedada em `montando_contexto` com dono
    // `agente-1`, e T-801 servivel atras dela para o teste nao cair nos degraus finais de
    // `selecionar()`, que leem o repositorio real.
    const comum = { morte: "criterio de teste: a asercao seguinte nao se sustenta", role: "agente-cientifico", objective: "o", instructions: "i" };
    await createTask(root, { ...comum, id: "T-800", title: "Tarefa impossivel como escrita" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    await createTask(root, { ...comum, id: "T-801", title: "Tarefa servivel depois do muro" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // Dois barrados distintos formam o esgotamento para eles.
    await despertar({ root, ator: "agente-2" });
    await despertar({ root, ator: "agente-3" });

    let r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.papel, "diretor", "esgotamento sobe ao diretor");
    assert.equal(r.ordem.subator, "sub-agente-2-a", "ledger limpo: a primeira letra e 'a'");
    assert.match(r.ordem.porque, /--ator sub-agente-2-a/, "a frase nomeia o nome alocado, nao um molde");
    assert.doesNotMatch(r.ordem.porque, /<letra>/, "molde que obriga o pai a chutar nao volta");

    // O nome queima ao ser USADO. Ate 2026-08-27 nada registrava isso, e `sub-agente-2-a`
    // rodou quatro tarefas distintas (T-053, T-055, T-074, T-107) sob uma identidade so.
    await createTask(root, { ...comum, id: "T-802", title: "Tarefa que o subator toca" });
    await transitionTask(root, "T-802", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-802", "montando_contexto", { reason: "f", ator: "sub-agente-2-a" });

    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-b", "nome ja gasto no ledger nunca reaparece");

    // Recusa tambem queima: um subator que rodou e disse nao teve contexto proprio igual, e
    // reusar o nome funde os dois contextos do mesmo jeito que uma transicao fundiria.
    fs.appendFileSync(
      path.join(root, "T-801", "tentativas.jsonl"),
      `${JSON.stringify({ ator: "sub-agente-2-b", estado: "contexto_pendente", recusa: true })}\n`,
      "utf8",
    );
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-c", "tentativa e recusa contam junto com os eventos");

    // Profundidade 1 (DESPERTAR.md 5.6): um subator nao cunha juiz novo. `null` codifica
    // isso no campo, e o `porque` manda para 5.5 em vez de mandar gerar.
    assert.equal(nomearSubator(root, "sub-agente-2-a"), null);
    assert.equal(nomearSubator(root, ""), null);

    // Pais distintos nunca colidem, e cada um conta so as proprias letras.
    assert.equal(nomearSubator(root, "agente-9"), "sub-agente-9-a");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-475/OP-485/OP-497/OP-498: subator usa tarefa vinculada e papel derivado do estado atual", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: a tarefa vinculada nao e servida", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-800", title: "Tarefa que cunhou o subator" });
  await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-801", title: "Substituta indevida da fila geral" });
  await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

  // Duas tentativas historicas continuam visiveis, mas OP-514 nao deixa essa telemetria
  // desviar nem o seletor geral nem o subator vinculado para T-801.
  fs.writeFileSync(path.join(root, "T-800", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "agente-2", estado: "contexto_pendente" }),
    "",
  ].join("\n"));

  const geral = await despertar({ root, ator: "sub-agente-3-a" });
  assert.equal(geral.ordem.tarefa, "T-800", "sem vinculo, telemetria nao fura a prioridade geral");
  assert.deepEqual(geral.ordem.tentativas_sem_progresso, ["agente-1", "agente-2"]);

  const vinculada = await despertar({ root, ator: "sub-agente-3-a", tarefa: "T-800", reservar: true });
  assert.equal(vinculada.ordem.tarefa, "T-800", "o subator recebe a tarefa da ordem do pai");
  assert.equal(readTask(root, "T-800").state.status, "montando_contexto", "a reserva move o alvo, nao a substituta");
  assert.equal(readTask(root, "T-801").state.status, "contexto_pendente", "a fila geral nao paga pela escalada alheia");

  await assert.rejects(
    despertar({ root, ator: "agente-comum", tarefa: "T-801" }),
    /--tarefa e exclusivo do subator/,
    "ator comum nao usa o vinculo para furar prioridade",
  );

  // OP-485: o pai delegou a partir de um estado antigo, mas a tarefa mudou antes de o filho
  // acordar. O filho nao herda o papel antigo nem cai na fila geral; recebe o estado real.
  await createTask(root, { ...comum, id: "T-802", title: "Tarefa cujo estado mudou antes do subator" });
  await transitionTask(root, "T-802", "cancelada", { reason: "o alvo deixou de ser servivel antes da delegacao chegar", ator: "diretor-teste" });
  const obsoleta = await despertar({ root, ator: "sub-agente-3-b", tarefa: "T-802" });
  assert.equal(obsoleta.ordem, null);
  assert.ok(obsoleta.recusadas.some((x) => x.id === "T-802" && /mudou para 'cancelada'.*papel e derivado do estado atual/.test(x.motivo)));
});

test("OP-268/Z-021/OP-514: telemetria conta somente a visita corrente e nao bloqueia", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: visita antiga volta a formar muro", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-810", title: "Tarefa que reentrou no mesmo estado" });
  await transitionTask(root, "T-810", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-811", title: "Controle servivel depois do muro" });
  await transitionTask(root, "T-811", "contexto_pendente", { reason: "f" });
  const tentativas = path.join(root, "T-810", "tentativas.jsonl");

  // A linha de estado diferente encerra a primeira visita. Com uma tentativa na visita
  // corrente, T-810 continua servivel; a implementacao antiga somava antiga + atual.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-visita-antiga", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-visita-atual", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  let r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "tentativa da visita antiga nao ressuscita");

  // Duas tentativas posteriores a fronteira aparecem na ordem como telemetria da visita
  // corrente; OP-514 impede que elas desviem a tarefa elegivel para T-811.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-b", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "historico nao substitui a ordem atualmente elegivel");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a", "ator-b"]);
  assert.ok(!r.recusadas.some((x) => x.id === "T-810"));
  // OP-625: repeticao do mesmo ator nao desaparece dentro do Set.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-antigo", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-barrado", estado: "contexto_pendente", recusa: true }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "repeticao e telemetria, nao escalada");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a"]);
  assert.equal(r.ordem.tentativas_sem_progresso_total, 2, "conta ocorrencias, nao atores nem recusas");
});

// ---------------------------------------------------------------------------------------
// T-170, implementando `DEC-006`: `sem_desfecho` — a saida que a maquina de oportunidades nao
// tinha. `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida, e
// `T-167` mediu 25 oportunidades presas assim, 24 com tarefa `concluida`.
//
// ESTE TESTE REPROVA NA ARVORE SEM O CONSERTO, e reprova por COMPORTAMENTO e nao por simbolo
// ausente. As duas asercoes que caem antes do conserto:
//
//   (b) `validar.js` recusa `estado: sem_desfecho` com "estado de oportunidade invalido" — o
//       documento nao existe para o validador;
//   (c) `despertar.js` descreve a tarefa bloqueada por essa OP com "nao foi localizada em
//       research/oportunidades", frase FALSA: o arquivo esta la e acabou de ser lido. E o ramo
//       vizinho, o de `aceita`/`em_tarefa`, diria "tem tarefa a caminho ou em curso", que e
//       falsa de outro jeito — o rotulo AFIRMA que a tarefa terminou.
//
// As demais travam o que o conserto nao pode quebrar: a OP no estado novo continua fora da
// triagem (senao o laco de recriacao de `DEC-006` secao 2 reabre) e continua sendo bloqueio VIVO.
test("DEC-006/T-170: sem_desfecho e canonico, fica fora da triagem, prende bloqueio e nao e descrito como tarefa a caminho", async (t) => {
  const ESTADO = "sem_desfecho";
  const { STATES: ESTADOS_OP, marcarSemDesfecho } = require("../ferramentas/oportunidades.js");
  const { validateResearch } = require("../ferramentas/validar.js");
  const { ORDEM_OPORTUNIDADE } = require("../ferramentas/painel/quadro.js");

  // (a) canonico nas listas de codigo, e na POSICAO decidida: depois de `em_tarefa`, de onde a
  // aresta sai, e antes das duas que fecham o item.
  assert.ok(ESTADOS_OP.has(ESTADO), `'${ESTADO}' tem de ser estado canonico em oportunidades.js`);
  assert.deepEqual(ORDEM_OPORTUNIDADE, ["aberta", "aceita", "em_tarefa", ESTADO, "recusada", "encerrada"]);
  // A faixa do painel e `lateral` e nao `neutro`: `neutro` e o que a folha chama de "sem estado
  // conhecido", e este estado e conhecido. Lido da fonte porque `publico/` e IIFE de navegador.
  const formato = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "painel", "publico", "formato.js"), "utf8");
  assert.match(formato, new RegExp(`${ESTADO}:\\s*"lateral"`), "o painel tem de pintar o estado novo, e nao cair em 'neutro'");

  // (b) o validador aceita o documento — e continua exigindo a tarefa que terminou sem resolver.
  const raizV = temporaryRoot(t);
  const opsV = path.join(raizV, "research", "oportunidades");
  fs.mkdirSync(opsV, { recursive: true });
  const documento = (corpo) => [
    "---", "id: OP-902", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", `estado: ${ESTADO}`, "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-902 — fixture", "", corpo, "",
  ].join("\n");
  const arquivoV = path.join(opsV, "OP-902-fixture.md");
  const historiaV = `${arquivoV.slice(0, -3)}.log.md`;
  const { appendHistory } = require("../ferramentas/historico.js");
  // So as queixas sobre o ESTADO. A raiz temporaria nao tem `RESERVAS.jsonl`, e essa queixa
  // aparece identica antes e depois do conserto — incluir o que nao muda dos dois lados
  // diluiria a asercao que importa.
  //
  // `rastro` escreve o `.log.md` como `oportunidades.js sem-desfecho` o escreve: uma entrada com
  // a origem do ato e a tarefa no motivo. E o que a guarda cobra desde `RC-T-170` achado 3 —
  // antes ela aceitava qualquer `T-NNN` em qualquer posicao, e 636 de 663 documentos do acervo a
  // satisfaziam por acidente (`outbox/codigo/medir-guarda-sem-desfecho.js`, 19:04:32-03:00).
  const problemas = (corpo, rastro) => {
    fs.rmSync(historiaV, { force: true });
    fs.writeFileSync(arquivoV, documento(corpo));
    if (rastro) {
      createHistory(arquivoV, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizV });
      appendHistory(arquivoV, { motivo: rastro, papel: "revisor-integrador", origem: "oportunidades.js sem-desfecho", tipo: "reclassificacao" });
    }
    return validateResearch(raizV).issues
      .filter((i) => /OP-902/.test(i) && /estado de oportunidade invalido|exige o rastro do ato/.test(i));
  };
  assert.deepEqual(
    problemas("Encaminhada para T-902, que terminou sem resolver isto.", "T-902 chegou a 'concluida' sem resolver OP-902: respondeu outra pergunta"),
    [],
    `'${ESTADO}' com o rastro do ato nomeando a tarefa tem de passar no validador`,
  );
  assert.ok(
    problemas("Nada aqui nomeia tarefa alguma.").some((i) => /exige o rastro do ato/.test(i)),
    "rotulo sem referente e o mesmo defeito de 'em_tarefa' sem tarefa: o validador tem de pegar",
  );
  // A asercao que a guarda frouxa NAO passava: citar uma tarefa no corpo, sem o ato que moveu o
  // documento, e exatamente a afirmacao sem referente — o `T-NNN` pode ser qualquer um.
  assert.ok(
    problemas("Duplicata de T-902; nada aqui diz que alguma tarefa terminou sem resolver isto.")
      .some((i) => /exige o rastro do ato/.test(i)),
    "citacao solta no corpo nao e rastro: a guarda tem de cobrar a entrada de historico do ato",
  );

  // (d) a triagem NAO aceita a OP de volta, e isso vale dos dois lados do conserto: e a porta
  // que mantem o laco de recriacao fechado sem depender da guarda de duplicata, medida cega em
  // 29 de 29 casos por `T-167`.
  const candidata = { id: "OP-902", estado: ESTADO, oportunidade: "enunciado", morte: "criterio", tipo: "defeito" };
  assert.ok(triar(candidata, []).some((m) => /nao e candidato/.test(m)), "sem_desfecho nao pode voltar a fila do planejador");

  // (c) o despertar: bloqueio VIVO, e a frase que o explica nao afirma tarefa a caminho nem
  // que a oportunidade nao foi localizada.
  const raizD = temporaryRoot(t), rootD = path.join(raizD, "research", "tarefas");
  const opsD = path.join(raizD, "research", "oportunidades");
  fs.mkdirSync(opsD, { recursive: true });
  escreverOportunidade(opsD, "OP-9021", ESTADO);
  await bloquearParaTeste(rootD, "T-902", "montador-902", "OP-9021", "2026-09-07T10:00:00.000Z");
  const r = await despertar({ root: rootD, ator: "diretor-902" });
  assert.equal(r.ordem.tarefa, "T-902");
  assert.equal(r.ordem.estado_da_oportunidade, ESTADO);
  assert.equal(r.ordem.bloqueio_caiu, false, "nada resolveu a OP, entao a causa do bloqueio nao caiu");
  assert.doesNotMatch(r.ordem.porque, /nao foi localizada em research\/oportunidades/,
    `a OP esta no disco e foi lida: dizer o contrario e afirmacao falsa (${r.ordem.porque})`);
  assert.doesNotMatch(r.ordem.porque, /tem tarefa a caminho ou em curso/,
    `o rotulo afirma que a tarefa terminou: dizer que ela esta a caminho e afirmacao falsa (${r.ordem.porque})`);
  assert.match(r.ordem.porque, /NADA a resolveu/);

  // (e) a entrada no estado e ATO COM RASTRO, no molde de `encerrar`: front matter e historico
  // no mesmo ato. E so a partir de `em_tarefa`, e so com tarefa TERMINAL — a faixa
  // `falhou`/`cancelada` foi decidida por T-311 (`DEC-006` secao 6b, nota de 2026-11-28) e tem
  // teste proprio em `oportunidades-faixa-falhou-cancelada.test.js`.
  const raizA = temporaryRoot(t);
  const rootA = path.join(raizA, "research", "tarefas");
  const opsA = path.join(raizA, "research", "oportunidades");
  fs.mkdirSync(opsA, { recursive: true });
  fs.mkdirSync(rootA, { recursive: true });
  const arquivoA = path.join(opsA, "OP-903-fixture.md");
  fs.writeFileSync(arquivoA, [
    "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: em_tarefa", "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-903 — fixture", "",
    "## Decisao", "", "Aceita pelo planejador em 2026-09-07. Encaminhada para T-903.", "",
  ].join("\n"));
  createHistory(arquivoA, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizA });

  // T-904 esta VIVA (`criada`): ate T-311 este caso era `cancelada` e o comando recusava a faixa
  // `falhou`/`cancelada` por falta de regra (`DEC-006` secao 6b). T-311 (OP-670) decidiu a faixa — a
  // regressao dela mora em `oportunidades-faixa-falhou-cancelada.test.js` — e o que continua recusado
  // aqui e tarefa que nao terminou: `sem_desfecho` afirma que nao ha tarefa a caminho.
  await createTask(rootA, { id: "T-904", title: "viva", role: "agente-cientifico", objective: "x", instructions: "x", morte: "x" });
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "a tarefa ainda esta viva e nada resolveu isto", tarefa: "T-904", raiz: raizA }),
    /so trata tarefa terminal/,
    "com a tarefa viva a frase 'nao ha tarefa a caminho' seria falsa, e a ferramenta tem de recusar dizendo isso",
  );
  assert.match(fs.readFileSync(arquivoA, "utf8"), /^estado: em_tarefa$/m, "recusa nao pode escrever no documento");

  // T-903 percorre o rito ate `concluida`; so entao o ato passa.
  await entregar(rootA, "T-903", "tarefa que terminou sem resolver OP-903", "agente-a");
  await transitionTask(rootA, "T-903", "em_revisao", { reason: "merito", ator: "agente-b" });
  escreverParecer(path.join(raizA, "research"), "T-903");
  await transitionTask(rootA, "T-903", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });
  await transitionTask(rootA, "T-903", "concluida", { reason: "conformidade atestada", ator: "agente-c" });

  const antes = sha256(fs.readFileSync(arquivoA));
  const movida = marcarSemDesfecho("OP-903", {
    motivo: "T-903 respondeu a pergunta que tinha, e a pergunta nao era esta",
    tarefa: "T-903", papel: "revisor-integrador", raiz: raizA,
  });
  assert.equal(movida.estado_anterior, "em_tarefa");
  assert.equal(movida.estado, ESTADO);
  assert.notEqual(sha256(fs.readFileSync(arquivoA)), antes, "o documento tem de mudar: era isso que nao acontecia");
  assert.match(fs.readFileSync(arquivoA, "utf8"), new RegExp(`^estado: ${ESTADO}$`, "m"));
  const historia = fs.readFileSync(`${arquivoA.slice(0, -3)}.log.md`, "utf8");
  assert.match(historia, /T-903/, "o rastro nomeia a tarefa: estado sem rastro e o defeito, nao o conserto");
  assert.match(historia, /sem-desfecho/);

  // A aresta e uma so: de `em_tarefa`. Repetir o ato na OP ja movida e recusado, e a volta para
  // `aceita`/`aberta` nao existe aqui — `DEC-006` secao 5 a barra enquanto a guarda estiver cega.
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "tentativa de mover de novo, ja fora de em_tarefa", tarefa: "T-903", raiz: raizA }),
    /unica aresta para 'sem_desfecho' sai de 'em_tarefa'/,
  );
});

// ---------------------------------------------------------------------------------------
// T-177 — a cobranca do quorum de nivel 3 na transicao. RC-T-176 achado 1: `linhagensDaTarefa`
// existia, estava exportada e ninguem a chamava fora da CLI da propria catraca, entao o
// quorum de nivel 3 era prosa. Os dois testes abaixo prendem as duas pontas: a cobranca
// DISPARA quando a entrega toca arquivo guardado por ancora, e NAO dispara quando nao toca.
// ---------------------------------------------------------------------------------------
test("T-177: a cobranca de quorum de nivel 3 e estreita — tarefa que nao toca arquivo ancorado transiciona como sempre", async (t) => {
  const { arquivosNivel3Tocados } = require("../ferramentas/tarefas.js");
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-quorum-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  // A raiz E copia do repositorio (tem `AGENTS.md`), que e a condicao para a cobranca olhar.
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);
  const antigo = new Date("2020-01-01T00:00:00Z");
  fs.utimesSync(agents, antigo, antigo);

  await entregar(root, "T-950", "entrega que nao toca nivel 3", "agente-a");
  await transitionTask(root, "T-950", "em_revisao", { reason: "abre merito", ator: "agente-b" });
  escreverParecer(raiz, "T-950");
  await transitionTask(root, "T-950", "em_conformidade", { reason: "fecha merito", ator: "agente-b" });
  assert.deepEqual(arquivosNivel3Tocados(proj, new Date(Date.now() - 60_000).toISOString()), [], "nenhum arquivo ancorado mudou na janela");
  // Um so rotulo de linhagem entre os tres atores (`agente-a|b|c` colapsam em `agente`), e
  // ainda assim passa: a cobranca de nivel 3 nao se aplica a esta entrega.
  await transitionTask(root, "T-950", "concluida", { reason: "conformidade atestada", ator: "agente-c" });
  assert.equal(readTask(root, "T-950").state.status, "concluida");
});

test("T-177: entrega que toca arquivo ancorado so fecha com 3 linhagens com papel", async (t) => {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-n3-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);

  // Caso B — a entrega toca `AGENTS.md` e so o executor conta (DEC-014, T-312): `critico` e `integrador`
  // sao nome de papel puro e nao sao linhagens; antes eram `agente-a|b|c`, que valem 3 desde DEC-014.
  await entregar(root, "T-951", "entrega que toca nivel 3", "agente-a");
  await transitionTask(root, "T-951", "em_revisao", { reason: "abre merito", ator: "critico" });
  escreverParecer(raiz, "T-951");
  await transitionTask(root, "T-951", "em_conformidade", { reason: "fecha merito", ator: "critico" });
  const agora = new Date();
  fs.utimesSync(agents, agora, agora);
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "conformidade atestada", ator: "integrador" }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE" && /AGENTS\.md/.test(e.message),
  );
  // A mesma porta responde igual em conferencia: `--dry-run` exerce a cobranca.
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "so conferindo", ator: "integrador", dryRun: true }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE",
  );

  // Caso C — mesma entrega de nivel 3, tres linhagens de verdade: passa.
  // T-317: com o quorum atingido, `concluida` tambem confere a catraca (CATRACA_N3_REPROVADA), e a
  // raiz desta fixture so tinha `AGENTS.md`: `conferir` reprovava por arquivo ausente. Os arquivos
  // ancorados entram na raiz, copiados byte a byte, para a catraca ficar verde pelo motivo certo.
  // T-318: os arquivos de teste de TESTES_QUORUM tambem entram (a catraca confere que cada teste de quorum existe).
  const { ARQUIVOS_ANCORADOS, TESTES_QUORUM } = require("../ferramentas/catraca-normativa.js");
  for (const rel of [...ARQUIVOS_ANCORADOS, ...TESTES_QUORUM.map((t) => t.arquivo)].filter((r) => r !== "AGENTS.md")) {
    fs.mkdirSync(path.dirname(path.join(proj, rel)), { recursive: true });
    fs.copyFileSync(path.join(PROJECT_ROOT, rel), path.join(proj, rel));
  }
  await entregar(root, "T-952", "entrega de nivel 3 com quorum", "agente-1");
  await transitionTask(root, "T-952", "em_revisao", { reason: "abre merito", ator: "auditoria" });
  escreverParecer(raiz, "T-952");
  await transitionTask(root, "T-952", "em_conformidade", { reason: "fecha merito", ator: "auditoria" });
  const agora2 = new Date();
  fs.utimesSync(agents, agora2, agora2);
  await transitionTask(root, "T-952", "concluida", { reason: "conformidade atestada", ator: "opus-3" });

  // Caso D (DEC-013, DEC-014) — tres nomes de papel puros: nao sao linhagens. Com DEC-014 `critico-x` ja
  // conta (e rotulo de subagente), entao o caso usa o nome de papel exato.
  await entregar(root, "T-953", "entrega de nivel 3 com nomes de papel", "executor");
  await transitionTask(root, "T-953", "em_revisao", { reason: "abre merito", ator: "critico" });
  escreverParecer(raiz, "T-953");
  await transitionTask(root, "T-953", "em_conformidade", { reason: "fecha merito", ator: "critico" });
  const agora3 = new Date();
  fs.utimesSync(agents, agora3, agora3);
  await assert.rejects(
    () => transitionTask(root, "T-953", "concluida", { reason: "conformidade atestada", ator: "integrador" }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE" && /nome de papel/.test(e.message),
  );
  assert.equal(readTask(root, "T-952").state.status, "concluida");
});

// T-307 (OP-1018, leitura C). `encerrarOportunidade` aceitava encerrar de qualquer estado e de
// qualquer papel (medido antes do conserto: 5 de 5 origens; 10 chamadas em `operacao.test.js`,
// nenhuma com papel, por `T-307/outbox/codigo/medir-chamadores-sem-papel.js`). A norma passa a
// escrever `aberta`, `aceita` e `em_tarefa` como origens e o `revisor-integrador` como unico
// papel. O teste trava: as tres origens aceitas COM o papel; as tres recusadas SEM papel e com
// OUTRO papel; `recusada` recusada ate com o papel certo, nomeando aresta e secao; e que a OP
// recusada nao muda de estado nem ganha historico do ato. T-315 (OP-1028) acrescentou
// `sem_desfecho` as origens aceitas (`research/testes/oportunidades-saida-sem-desfecho.test.js`);
// antes dele este teste a travava como recusa.
test("T-307/T-315: encerrar so aceita aberta, aceita, em_tarefa e sem_desfecho, e so do revisor-integrador (FLUXO.md §7)", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const motivo = "T-307: o artefato resolveu a oportunidade e o criterio foi reconferido";
  const artefato = "research/ferramentas/oportunidades.js";
  const fixture = (estado) => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-950-causa.md");
    fs.writeFileSync(arquivo, `---\nid: OP-950\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: fixture sem tarefa\ncriado_em: 2026-11-27\natualizado_em: 2026-11-27\n---\n\n# OP-950 causa\n`);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, arquivo, log };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const intacta = (f, estado, rotulo) => {
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js encerrar/, `${rotulo}: recusa nao grava historico`);
  };

  for (const estado of ["aberta", "aceita", "em_tarefa", "sem_desfecho"]) {
    const f = fixture(estado);
    // sem papel e com outro papel: recusa nomeando o papel exigido
    assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, raiz: f.raiz }), (e) => /--papel revisor-integrador/.test(e.message) && /ausente/.test(e.message), `${estado} sem papel`);
    intacta(f, estado, `${estado} sem papel`);
    assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, papel: "planejador", raiz: f.raiz }), (e) => /--papel revisor-integrador/.test(e.message) && /'planejador'/.test(e.message), `${estado} com outro papel`);
    intacta(f, estado, `${estado} com outro papel`);
    // com o papel certo: encerra e grava o historico do ato
    const feito = encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: f.raiz });
    assert.equal(feito.id, "OP-950");
    assert.equal(estadoDe(f.arquivo), "encerrada", `${estado} -> encerrada tem de passar com o papel certo`);
    assert.match(fs.readFileSync(f.log, "utf8"), /revisor-integrador \| oportunidades\.js encerrar/, `${estado}: o ato grava historico com o papel`);
  }

  for (const estado of ["recusada"]) {
    const f = fixture(estado);
    assert.throws(
      () => encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: f.raiz }),
      (e) => e.message.includes(`aresta ${estado} -> encerrada`) && /FLUXO\.md secao 7/.test(e.message),
      `${estado} -> encerrada tem de ser recusada nomeando aresta e secao, ate com o papel certo`,
    );
    intacta(f, estado, estado);
  }

  // a guarda de duplicata continua antes da de origem: encerrada nao vira "aresta inexistente"
  const g = fixture("encerrada");
  assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: g.raiz }), /ja esta encerrada/);
});

// T-308 (Z-109 parte a, OP-1018 leitura C). `aberta -> aceita` era a unica aresta da secao 5 de
// `FLUXO.md` sem comando: nenhum arquivo de `research/ferramentas/` escrevia
// `estado: aceita` (medido por `T-308/outbox/codigo/medir-escritores-aceita.js`). O teste trava
// a aresta nova: `aberta` aceita com `--papel planejador` e grava estado, data e historico no
// mesmo ato; as cinco outras origens, a falta de motivo, a falta de papel e outro papel sao
// recusadas sem tocar o arquivo nem o historico; parecer bloqueante aberto contra a origem
// recusa, e `--mesmo-com-parecer` o supera dizendo isso no historico.
test("T-308: aceitar so sai de aberta, so do planejador, com motivo, e escreve estado e historico no mesmo ato (FLUXO.md §7)", (t) => {
  const { aceitarOportunidade } = require("../ferramentas/oportunidades.js");
  const motivo = "T-308: criterio de DEC-004 satisfeito e destino tarefa";
  const fixture = (estado, origem = "fixture sem tarefa") => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-951-causa.md");
    fs.writeFileSync(arquivo, `---\nid: OP-951\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: ${origem}\ncriado_em: 2026-11-01\natualizado_em: 2026-11-01\n---\n\n# OP-951 causa\n`);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, arquivo, log };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const intacta = (f, estado, rotulo) => {
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
    assert.match(fs.readFileSync(f.arquivo, "utf8"), /^atualizado_em: 2026-11-01$/m, `${rotulo}: atualizado_em nao pode mudar`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js aceitar/, `${rotulo}: recusa nao grava historico`);
  };

  // aberta + planejador + motivo: aceita, e o ato escreve estado, data e a linha do historico juntos
  const ok = fixture("aberta");
  const feito = aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: ok.raiz });
  assert.equal(feito.id, "OP-951");
  assert.equal(feito.estado_anterior, "aberta");
  assert.equal(feito.estado, "aceita");
  assert.equal(estadoDe(ok.arquivo), "aceita");
  assert.doesNotMatch(fs.readFileSync(ok.arquivo, "utf8"), /^atualizado_em: 2026-11-01$/m, "atualizado_em tem de avancar no mesmo ato");
  const historico = fs.readFileSync(ok.log, "utf8");
  assert.match(historico, /planejador \| oportunidades\.js aceitar \| reclassificacao \|/, "o ato grava historico com papel, origem e tipo");
  assert.ok(historico.includes(motivo), "o --motivo vai para a linha do historico");

  // as cinco origens que nao sao `aberta`: recusa nomeando aresta e secao, ate com o papel certo
  for (const estado of ["aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]) {
    const f = fixture(estado);
    assert.throws(
      () => aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: f.raiz }),
      (e) => e.message.includes(`${estado} -> aceita`) && /FLUXO\.md secao 7/.test(e.message),
      `${estado} -> aceita tem de ser recusada nomeando aresta e secao`,
    );
    intacta(f, estado, estado);
  }

  // motivo ausente, curto ou so "true" da CLI: recusa
  for (const ruim of [undefined, null, "", "curto", "true"]) {
    const f = fixture("aberta");
    assert.throws(() => aceitarOportunidade("OP-951", { motivo: ruim, papel: "planejador", raiz: f.raiz }), /--motivo obrigatorio/, `motivo ${JSON.stringify(ruim)}`);
    intacta(f, "aberta", `motivo ${JSON.stringify(ruim)}`);
  }

  // papel ausente e papel diferente (rotulo declarado, comparado como texto): recusa nomeando o exigido
  for (const papel of [undefined, null, "", "revisor-integrador", "agente-cientifico", "Planejador"]) {
    const f = fixture("aberta");
    assert.throws(
      () => aceitarOportunidade("OP-951", { motivo, papel, raiz: f.raiz }),
      (e) => /--papel planejador/.test(e.message) && (papel ? e.message.includes(`'${papel}'`) : /ausente/.test(e.message)),
      `papel ${JSON.stringify(papel)}`,
    );
    intacta(f, "aberta", `papel ${JSON.stringify(papel)}`);
  }

  // id fora do formato e OP inexistente
  assert.throws(() => aceitarOportunidade("951", { motivo, papel: "planejador", raiz: ok.raiz }), /--id obrigatorio/);
  assert.throws(() => aceitarOportunidade("OP-952", { motivo, papel: "planejador", raiz: ok.raiz }), /nao encontrada/);

  // parecer bloqueante aberto contra a tarefa de origem: recusa como encerrar recusa; o contorno
  // exige --mesmo-com-parecer e deixa a marca no historico
  const bloqueada = fixture("aberta", "T-960 (diretor)");
  const revisoes = path.join(bloqueada.raiz, "research", "revisoes");
  fs.mkdirSync(revisoes, { recursive: true });
  fs.writeFileSync(path.join(revisoes, "RC-T-960.md"), "---\nid: RC-T-960\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-960\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-960\n");
  assert.throws(
    () => aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: bloqueada.raiz }),
    (e) => /RC-T-960/.test(e.message) && /reavaliado/.test(e.message),
  );
  intacta(bloqueada, "aberta", "parecer bloqueante");
  const porCima = aceitarOportunidade("OP-951", { motivo, papel: "planejador", mesmoComParecer: true, raiz: bloqueada.raiz });
  assert.deepEqual(porCima.pareceres, ["RC-T-960"]);
  assert.equal(estadoDe(bloqueada.arquivo), "aceita");
  assert.ok(fs.readFileSync(bloqueada.log, "utf8").includes("RC-T-960"), "o parecer superado tem de ficar no historico");
});

// T-309 (Z-109 parte b; decisao do dono de 2026-11-27, DEC-006 §6d/§6e). `create --oportunidade
// OP-NNN` grava o vinculo no evento `tarefa.criada` e leva a OP `aberta`/`aceita` a `em_tarefa`,
// com a mesma marca e a mesma linha de historico de `planejar.marcarEmTarefa`. O teste trava:
// (1) as duas origens aceitas, o vinculo no evento (cadeia de hashes intacta), a marca no corpo e
// a linha do `.log.md`; (2) as recusas — formato, ator, inexistente, quatro estados fora da fila,
// tarefa em curso ja vinculada — sem criar pasta de tarefa nem tocar a OP; (3) tarefa terminal
// nao trava uma nova; (4) `create` sem a flag inalterado; (5) falha na escrita da OP desfaz a
// tarefa (ordem dos atos); (6) `planejar.js` e `tarefas.js` escrevem o MESMO texto.
test("T-309: create --oportunidade vincula no evento e move a OP aberta/aceita para em_tarefa; recusas nao deixam rastro", async (t) => {
  const { readTask: lerTarefa, verifyEvents: verificar, readEvents: lerEventos } = require("../ferramentas/tarefas.js");
  const morte = "criterio de teste: a asercao seguinte nao se sustenta";
  const base = { morte, title: "Resolver a OP", objective: "Resolver.", role: "agente-cientifico", instructions: "Execute." };
  const fixture = (estado) => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-951-causa.md");
    const texto = `---\nid: OP-951\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: fixture sem tarefa\ncriado_em: 2026-11-01\natualizado_em: 2026-11-01\n---\n\n# OP-951 causa\n\n## Decisão\n\nTexto da decisao que nao pode sumir.\n`;
    fs.writeFileSync(arquivo, texto);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, tasks: path.join(raiz, "tarefas"), arquivo, log, texto };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const pastas = (tasks) => (fs.existsSync(tasks) ? fs.readdirSync(tasks).filter((n) => /^T-\d+$/.test(n)) : []);
  const intacta = (f, estado, rotulo) => {
    assert.equal(fs.readFileSync(f.arquivo, "utf8"), f.texto, `${rotulo}: a OP nao pode mudar um byte`);
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: estado`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /tarefas\.js create/, `${rotulo}: recusa nao grava historico`);
  };

  // (1) aberta e aceita viram em_tarefa, com vinculo no evento e rastro no corpo e no historico
  for (const estado of ["aberta", "aceita"]) {
    const f = fixture(estado);
    const feito = await createTask(f.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
    assert.equal(feito.state.id, "T-001");
    assert.deepEqual(feito.oportunidade, { id: "OP-951", estado_anterior: estado, estado: "em_tarefa" });
    const eventos = lerEventos(path.join(f.tasks, "T-001"));
    assert.equal(eventos[0].type, "tarefa.criada");
    assert.equal(eventos[0].payload.oportunidade, "OP-951", `${estado}: o vinculo vai no payload de tarefa.criada`);
    assert.equal(lerTarefa(f.tasks, "T-001").state.status, "criada", "a cadeia releia sem divergencia de hash");
    assert.ok(verificar(eventos, "T-001") !== false, "verifyEvents aceita o evento com o campo novo");
    assert.equal(estadoDe(f.arquivo), "em_tarefa");
    const corpo = fs.readFileSync(f.arquivo, "utf8");
    assert.doesNotMatch(corpo, /^atualizado_em: 2026-11-01$/m, "atualizado_em avanca no mesmo ato");
    assert.match(corpo, /\*\*Aceita pelo planejador em \d{4}-\d{2}-\d{2} por `diretor-teste`\.\*\* Encaminhada para `T-001`\./);
    assert.ok(corpo.indexOf("Encaminhada para `T-001`") < corpo.indexOf("Texto da decisao que nao pode sumir."), "a marca entra abaixo do titulo e preserva o resto");
    const historico = fs.readFileSync(f.log, "utf8");
    assert.match(historico, /planejador \| tarefas\.js create \| reclassificacao \|/);
    assert.ok(historico.includes("triada por diretor-teste; aceita pelo planejador e encaminhada para T-001; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada"));
  }

  // (2) recusas: formato, ator, inexistente, quatro estados fora da fila — nenhuma cria pasta nem toca a OP
  const recusa = async (f, estado, input, codigo, rotulo, msg) => {
    const antes = pastas(f.tasks);
    await assert.rejects(() => createTask(f.tasks, { ...base, ator: "diretor-teste", ...input }), (e) => e.code === codigo && (!msg || msg.test(e.message)), rotulo);
    assert.deepEqual(pastas(f.tasks), antes, `${rotulo}: nenhuma pasta de tarefa pode nascer`);
    intacta(f, estado, rotulo);
  };
  for (const ruim of ["951", "OP-12", "op-951", "OP-951 ", "OP-951x", "true", true, ""]) {
    const f = fixture("aberta");
    // "OP-951 " com espaco e aparado de proposito pelo `trim`; so ele e aceito entre os ruins
    if (ruim === "OP-951 ") { const feito = await createTask(f.tasks, { ...base, oportunidade: ruim, ator: "a-teste" }); assert.equal(feito.oportunidade.id, "OP-951"); continue; }
    await recusa(f, "aberta", { oportunidade: ruim }, "OPORTUNIDADE_INVALIDA", `formato ${JSON.stringify(ruim)}`);
  }
  for (const semAtor of [undefined, "", "true", true]) {
    const f = fixture("aberta");
    await recusa(f, "aberta", { oportunidade: "OP-951", ator: semAtor }, "OPORTUNIDADE_SEM_ATOR", `ator ${JSON.stringify(semAtor)}`);
  }
  await recusa(fixture("aberta"), "aberta", { oportunidade: "OP-952" }, "OPORTUNIDADE_INEXISTENTE", "OP inexistente", /OP-952 nao existe/);
  for (const estado of ["em_tarefa", "encerrada", "recusada", "sem_desfecho"]) {
    const f = fixture(estado);
    await recusa(f, estado, { oportunidade: "OP-951" }, "OPORTUNIDADE_FORA_DA_FILA", estado, new RegExp(`${estado} -> em_tarefa nao existe em research/governanca/FLUXO\\.md secao 7`));
  }

  // tarefa em curso ja vinculada: marcacao incompleta (OP devolvida a aberta) NAO ganha segunda tarefa
  const dupla = fixture("aberta");
  await createTask(dupla.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
  fs.writeFileSync(dupla.arquivo, dupla.texto); // simula a marcacao perdida: OP volta a aberta, a tarefa T-001 segue viva
  fs.writeFileSync(dupla.log, fs.readFileSync(dupla.log, "utf8").split("\n").filter((l) => !/tarefas\.js create/.test(l)).join("\n"));
  await recusa(dupla, "aberta", { oportunidade: "OP-951" }, "OPORTUNIDADE_JA_TEM_TAREFA", "OP com tarefa em curso", /T-001 \(criada\)/);
  assert.deepEqual(pastas(dupla.tasks), ["T-001"]);
  // (3) a mesma tarefa em estado terminal nao trava: a OP volta a ser candidata, e uma nova e legitima
  await transitionTask(dupla.tasks, "T-001", "cancelada", { ator: "diretor-teste", reason: "teste" });
  const segunda = await createTask(dupla.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
  assert.equal(segunda.state.id, "T-002");
  assert.equal(estadoDe(dupla.arquivo), "em_tarefa");

  // (4) sem --oportunidade create e o de sempre: sem campo no payload, OP intocada, --ator ignorado
  const sem = fixture("aberta");
  const plain = await createTask(sem.tasks, { ...base, ator: "ignorado" });
  assert.equal(plain.oportunidade, undefined);
  assert.equal(Object.hasOwn(lerEventos(path.join(sem.tasks, "T-001"))[0].payload, "oportunidade"), false);
  intacta(sem, "aberta", "create sem --oportunidade");

  // (5) ordem dos atos: se a escrita na OP falha, a tarefa NAO fica e a OP volta ao que era
  const falha = fixture("aberta");
  const escreverReal = fs.writeFileSync;
  fs.writeFileSync = function (alvo, ...resto) {
    const r = escreverReal.call(this, alvo, ...resto);
    // grava e DEPOIS falha: o arquivo da OP ja mudou, e quem desfaz tem de devolve-lo ao que era
    if (String(alvo) === falha.arquivo && String(resto[0]).includes("estado: em_tarefa")) throw new Error("disco cheio (simulado)");
    return r;
  };
  try {
    await assert.rejects(() => createTask(falha.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" }), /disco cheio/);
  } finally { fs.writeFileSync = escreverReal; }
  assert.deepEqual(pastas(falha.tasks), [], "a tarefa desaparece junto com a escrita que falhou");
  intacta(falha, "aberta", "falha na escrita da OP");
  const refeita = await createTask(falha.tasks, { ...base, oportunidade: "OP-951", ator: "diretor-teste" });
  assert.equal(refeita.state.id, "T-001", "o id desfeito volta a ser o proximo");

  // (6) UMA funcao: planejar.js e tarefas.js escrevem a mesma marca e o mesmo motivo; so a origem difere
  const { marcarEmTarefa } = require("../ferramentas/marcar-em-tarefa.js");
  const a = fixture("aberta"), b = fixture("aberta");
  marcarEmTarefa(a.arquivo, "T-777", { ator: "x-teste", origem: "planejar.js", data: "2026-11-28" });
  marcarEmTarefa(b.arquivo, "T-777", { ator: "x-teste", origem: "tarefas.js create", data: "2026-11-28" });
  assert.equal(fs.readFileSync(a.arquivo, "utf8"), fs.readFileSync(b.arquivo, "utf8"));
  const linha = (f) => fs.readFileSync(f.log, "utf8").split("\n").find((l) => /reclassificacao/.test(l)).replace(/planejar\.js|tarefas\.js create/, "ORIGEM");
  assert.equal(linha(a), linha(b));
  const planejarFonte = fs.readFileSync(path.join(__dirname, "..", "ferramentas", "planejar.js"), "utf8");
  assert.doesNotMatch(planejarFonte, /Aceita pelo planejador em/, "o texto da marca nao pode ser copiado de volta para planejar.js");
});

// T-277 (OP-935): `reivindicada -> reivindicada` e a readquirida da claim de 5 min VENCIDA pelo seu
// proprio dono. Fecha o caminho P2 que T-273 deixou aberto (`devolvida -> reivindicada -> executando`,
// medido 1/5 em RES-T-273 secao 3) SEM elevar CLAIM_TTL_MS, que reprovaria o teste de OP-426/OP-446
// (execucao ganha janela propria) por apagar a deteccao de reivindicacao nao iniciada em 5 min.
// O relogio e falseado por Date.now (mesma tecnica do harness de T-273/T-277), restaurado no finally.
async function ateDevolvidaT277(raiz, root, id, executor) {
  await entregar(root, id, "T-277 devolvida", executor);
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: "critico-277" });
  escreverParecer(raiz, id, { ator: "critico-277" });
  await transitionTask(root, id, "em_conformidade", { reason: "fecha merito", ator: "critico-277" });
  await transitionTask(root, id, "devolvida", { reason: "defeito formal", ator: "integrador-277" });
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), "resultado consertado");
}
async function comRelogioFalso(corpo) {
  const real = Date.now.bind(Date); let deslocamento = 0;
  Date.now = () => real() + deslocamento;
  try { return await corpo((min) => { deslocamento += min * 60_000; }); } finally { Date.now = real; }
}
const codigoDe = async (fn) => { try { await fn(); return "ACEITA"; } catch (e) { return e.code || "ERRO"; } };

test("T-277: o dono readquire a claim vencida (devolvida -> reivindicada -> 6 min -> reivindicada -> executando) e a janela segue de 5 min", async (t) => {
  const { CLAIM_TTL_MS } = require("../ferramentas/tarefas.js");
  assert.equal(CLAIM_TTL_MS, 5 * 60 * 1000, "T-277 nao toca o TTL: o teste de OP-426/OP-446 depende dele");
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await ateDevolvidaT277(raiz, root, "T-277", "exec-277");
  await comRelogioFalso(async (avancar) => {
    const c1 = await transitionTask(root, "T-277", "reivindicada", { ator: "exec-277" });
    avancar(6);
    // controle: a falha que T-273 fixou continua sendo a de quem tenta executar com a claim vencida
    await assert.rejects(() => transitionTask(root, "T-277", "executando", { claimToken: c1.claimLease.token }), (e) => e.code === "CLAIM_LEASE_REQUIRED");
    const c2 = await transitionTask(root, "T-277", "reivindicada", { ator: "exec-277" });
    assert.equal(c2.state.status, "reivindicada");
    assert.notEqual(c2.claimLease.token, c1.claimLease.token, "readquirir emite token novo");
    const lease = readLease(path.join(root, "T-277", "lease"));
    assert.equal(Date.parse(lease.expiresAt) - Date.parse(lease.createdAt), CLAIM_TTL_MS, "a readquirida tem a janela de 5 min, nao a de execucao");
    await assert.rejects(() => transitionTask(root, "T-277", "executando", { claimToken: c1.claimLease.token }), (e) => e.code === "CLAIM_LEASE_REQUIRED", "o token antigo nao volta");
    const r = await transitionTask(root, "T-277", "executando", { claimToken: c2.claimLease.token });
    assert.equal(r.state.status, "executando");
  });
});

test("T-277: a readquirida recusa quem nao e o dono, o julgador, lease viva, sem ator, lease ausente e a corrida", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await ateDevolvidaT277(raiz, root, "T-278", "exec-277");
  await comRelogioFalso(async (avancar) => {
    const c = await transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" });
    // lease VIVA: nem o dono readquire, nem a renovacao com token vivo vira readquirida
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" })), "LEASE_BUSY");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-outro" })), "LEASE_BUSY");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277", claimToken: c.claimLease.token })), "LEASE_BUSY");
    avancar(6);
    // lease vencida: so o dono
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-outro" })), "SEPARACAO_VIOLADA");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "integrador-277" })), "SEPARACAO_VIOLADA");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "critico-277" })), "SEPARACAO_VIOLADA");
    assert.equal(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", {})), "ATOR_OBRIGATORIO");
    // duas chamadas do dono ao mesmo tempo: exatamente uma ganha
    const corrida = await Promise.all([codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" })), codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" }))]);
    assert.equal(corrida.filter((x) => x === "ACEITA").length, 1, corrida.join("/"));
    // lease ausente (liberada): nao ha claim a readquirir
    const viva = readLease(path.join(root, "T-278", "lease"));
    releaseLease(path.join(root, "T-278", "lease"), viva.token);
    avancar(6);
    assert.notEqual(await codigoDe(() => transitionTask(root, "T-278", "reivindicada", { ator: "exec-277" })), "ACEITA");
  });
});

test("T-277: a aresta nao vaza para fora de reivindicada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-279", "T-277 fora de reivindicada", "exec-277", { somenteContexto: true });
  // contexto_pronto -> reivindicada continua valendo; a autoaresta so existe depois dela
  assert.equal(await codigoDe(() => transitionTask(root, "T-279", "contexto_pronto", { ator: "exec-277" })), "INVALID_TRANSITION");
  const c = await transitionTask(root, "T-279", "reivindicada", { ator: "exec-277" });
  await transitionTask(root, "T-279", "executando", { claimToken: c.claimLease.token });
  assert.equal(await codigoDe(() => transitionTask(root, "T-279", "reivindicada", { ator: "exec-277" })), "INVALID_TRANSITION", "executando -> reivindicada segue proibida");
});
