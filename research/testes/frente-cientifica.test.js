// research-meta
// id: research.testes.frente-cientifica
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-17
// atualizado_em: 2026-09-24
"use strict";

// T-174 (DEC-008 §2 item 1): "frente primeiro se elegivel" em despertar.js. Cada teste aqui
// corresponde a um item da secao E3 de `research/tarefas/T-174/tarefa.md`. O numero no titulo
// do teste e esse item.

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { createTask, transitionTask } = require("../ferramentas/tarefas.js");
const { despertar, selecionar } = require("../ferramentas/despertar.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

function temporaryRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-frente-"));
  t.after(() => { assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(root, { recursive: true, force: true }); });
  return root;
}

// Mesmo formato minimo que `escreverParecer` em operacao.test.js, mas as portas 4/5 de
// `transitionTask` so leem `alvo_entidade`, `estado` e `severidade`.
function escreverParecer(raizVarrida, alvo, { severidade = "menor", estado = "aberta" } = {}) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  const arquivo = path.join(destino, `RC-${alvo}-${severidade}.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: ${severidade}\nestado: ${estado}\natualizado_em: ${new Date().toISOString()}\n---\n\n## Achados\nFixture de teste.\n`);
  return arquivo;
}

// `research/governanca/piloto-frente-admitida.md`, resolvido contra `root` (que aqui e sempre
// `<raiz>/research/tarefas`) exatamente como `frenteAdmitida` em despertar.js resolve: subindo
// de `tarefas` para `research`. So o front matter minimo que E1 pede: `tarefa` e `lab`.
function escreverFrente(raiz, { tarefa, lab = null }) {
  const dir = path.join(raiz, "research", "governanca");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "piloto-frente-admitida.md"), [
    "---",
    "id: piloto-frente-admitida-fixture",
    `tarefa: ${tarefa}`,
    lab ? `lab: ${lab}` : null,
    "---",
    "",
    "# Frente admitida (fixture de teste)",
    "",
  ].filter((l) => l !== null).join("\n"));
}

// Leva uma tarefa comum ate `alvo`, na mesma cadeia STATES de tarefas.js. `atores` deixa cada
// fase nomear seu proprio ator (default: um so ator "cuida" de montagem+execucao, como o papel
// unico manda desde 2026-08-25, e um segundo cuida de critica/merito) — passar o MESMO nome em
// duas fases forca deliberadamente a colisao de separacao que um teste precisa exercitar.
async function avancarTarefa(root, id, alvo, atores = {}) {
  const ator = (fase, padrao) => atores[fase] || padrao;
  await transitionTask(root, id, "contexto_pendente");
  if (alvo === "contexto_pendente") return {};
  const executor = ator("executor", "helper-executor");
  await transitionTask(root, id, "montando_contexto", { ator: executor });
  if (alvo === "montando_contexto") return {};
  const bundle = path.join(root, id, "bundle");
  const contextText = "---\nid: bundle:frente:contexto\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contextText);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: bundle:frente\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  const { sha256 } = require("../ferramentas/montar-contexto.js");
  const taskHashAtAssembly = sha256(fs.readFileSync(path.join(root, id, "tarefa.md")));
  fs.copyFileSync(path.join(root, id, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: bundle:frente:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${taskHashAtAssembly}\ncontexto_sha256: ${sha256(Buffer.from(contextText))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: bundle:frente:outbox\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  await transitionTask(root, id, "contexto_pronto", { ator: executor });
  if (alvo === "contexto_pronto") return {};
  const claimed = await transitionTask(root, id, "reivindicada", { owner: executor, ator: executor });
  const claimToken = claimed.claimLease.token;
  if (alvo === "reivindicada") return { claimToken };
  await transitionTask(root, id, "executando", { claimToken });
  if (alvo === "executando") return { claimToken };
  fs.mkdirSync(path.join(root, id, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), "resultado de teste");
  await transitionTask(root, id, "resultado_entregue", { claimToken, ator: executor });
  if (alvo === "resultado_entregue") return {};
  const critico = ator("critico", "helper-critico");
  await transitionTask(root, id, "em_revisao", { ator: critico });
  if (alvo === "em_revisao") return {};
  escreverParecer(path.dirname(root), id);
  await transitionTask(root, id, "em_conformidade", { reason: "Merito julgado (fixture).", ator: critico });
  return {};
}

async function bloquearFrente(root, id, ator, oportunidade) {
  await createTask(root, { id, title: "Frente bloqueada", role: "agente-cientifico", objective: "medir X sob bloqueio", instructions: "siga o bundle", morte: "falha se X nao for medido" });
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  await transitionTask(root, id, "bloqueada", { ator, reason: "causa medida (fixture)", oportunidade });
}

function criarFrenteTask(root, id, extra = {}) {
  return createTask(root, { id, title: "Tarefa da frente", role: "agente-cientifico", objective: "medir X sob o piloto", instructions: "siga o bundle", morte: "falha se X nao for medido", ...extra });
}

test("T-174 E3.1: frente em 'criada' e servida antes de manutencao em 'em_conformidade'", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  await criarFrenteTask(root, "T-9001");
  await createTask(root, { id: "T-9002", title: "Manutencao ordinaria", role: "agente-cientifico", objective: "consertar Y", instructions: "conserte", morte: "falha se Y nao for consertado" });
  await avancarTarefa(root, "T-9002", "em_conformidade");
  escreverFrente(raiz, { tarefa: "T-9001" });

  const r = await despertar({ root, ator: "qualquer-901" });
  assert.equal(r.ordem.tarefa, "T-9001", "a frente em 'criada' vence manutencao em faixa muito mais alta da escada");
  assert.equal(r.ordem.estado_atual, "criada");
  assert.equal(r.ordem.proximo_estado, "contexto_pendente");
  assert.equal(r.ordem.frente, true);
});

test("T-174 E3.2: frente em 'em_revisao' recusa o proprio executor e serve um critico distinto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  await criarFrenteTask(root, "T-9021");
  await avancarTarefa(root, "T-9021", "em_revisao", { executor: "exec-9021" });
  escreverFrente(raiz, { tarefa: "T-9021" });

  const comoExecutor = await despertar({ root, ator: "exec-9021" });
  assert.notEqual(comoExecutor.ordem?.tarefa, "T-9021", "quem entregou a frente nao pode julgar o proprio merito");
  assert.ok(comoExecutor.recusadas.some((x) => x.id === "T-9021" && /entregou esta tarefa e nao pode julga-la/.test(x.motivo)));

  const comoCritico = await despertar({ root, ator: "critico-9021" });
  assert.equal(comoCritico.ordem.tarefa, "T-9021");
  assert.equal(comoCritico.ordem.papel, "revisor-critico");
  assert.equal(comoCritico.ordem.frente, true);
});

// E3.3 e E3.4 poem uma tarefa ordinaria em `em_conformidade`, faixa ACIMA da faixa da frente
// (`reivindicada`, `montando_contexto`). Motivo, medido na devolucao de 2026-09-19 (evento
// 000010) e reconferido em 2026-09-23: com a ordinaria em `criada` (a ultima faixa), a escada
// antiga ja visitava a frente antes de servir a ordinaria e gravava a MESMA recusa, e o teste
// passava sem o conserto. Com a ordinaria numa faixa acima, a escada antiga serve a ordinaria
// sem nunca olhar a frente; so a regra "frente primeiro" produz a recusa da frente nesta chamada.
test("T-174 E3.3: frente sob lease viva nao e duplicada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  await criarFrenteTask(root, "T-9031");
  await avancarTarefa(root, "T-9031", "reivindicada", { executor: "exec-9031" });
  await createTask(root, { id: "T-9032", title: "Manutencao ordinaria", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  await avancarTarefa(root, "T-9032", "em_conformidade");
  escreverFrente(raiz, { tarefa: "T-9031" });

  const r = await despertar({ root, ator: "outro-9031" });
  assert.notEqual(r.ordem?.tarefa, "T-9031", "lease de execucao viva impede uma segunda ordem sobre a mesma tarefa");
  assert.equal(r.ordem?.tarefa, "T-9032", "sem etapa elegivel na frente, a fila ordinaria segue");
  assert.ok(r.recusadas.some((x) => x.id === "T-9031" && /lease viva/.test(x.motivo)), "a frente foi avaliada primeiro e recusada por lease viva");
  assert.equal(fs.existsSync(path.join(root, "T-9031", "piloto.jsonl")), false, "nenhuma ordem servida a frente: sem linha de piloto");
});

test("T-174 E3.4: frente sem etapa elegivel para o ator registra recusa e a fila ordinaria segue como hoje", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  await criarFrenteTask(root, "T-9041");
  await transitionTask(root, "T-9041", "contexto_pendente");
  // Montagem em curso por OUTRO ator: singleton, ninguem alem de quem montou pode reivindicar
  // esta etapa (Z-019 em despertar.js). "outro-9041" acorda sem NENHUMA etapa elegivel na
  // frente -- nao por ter julgado nada, so porque a pasta esta com dono.
  await transitionTask(root, "T-9041", "montando_contexto", { ator: "montador-9041" });
  escreverFrente(raiz, { tarefa: "T-9041" });
  await createTask(root, { id: "T-9042", title: "Manutencao ordinaria", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  await avancarTarefa(root, "T-9042", "em_conformidade");

  const r = await despertar({ root, ator: "outro-9041" });
  assert.notEqual(r.ordem?.tarefa, "T-9041", "a montagem de T-9041 pertence a montador-9041; outro-9041 nao tem etapa elegivel nela");
  assert.equal(r.ordem.tarefa, "T-9042", "sem etapa elegivel na frente, a fila ordinaria e servida exatamente como antes desta mudanca");
  assert.ok(r.recusadas.some((x) => x.id === "T-9041" && /montagem em curso por montador-9041/.test(x.motivo)));

  const tentativas = fs.readFileSync(path.join(root, "T-9041", "tentativas.jsonl"), "utf8");
  assert.match(tentativas, /"ator":"outro-9041","estado":"montando_contexto","recusa":true/, "a recusa da frente fica persistida no tentativas.jsonl DELA, nao so na resposta");
  assert.equal(fs.existsSync(path.join(root, "T-9041", "piloto.jsonl")), false, "nenhuma ordem servida a frente: sem linha de piloto");
});

test("T-174 E3.5: frente 'bloqueada' com causa viva e servida ao diretor, exceto ao ator que produziu o bloqueio", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-9051-causa.md"), "---\nid: OP-9051\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await bloquearFrente(root, "T-9051", "montador-9051", "OP-9051");
  escreverFrente(raiz, { tarefa: "T-9051" });

  const comoBloqueador = await despertar({ root, ator: "montador-9051" });
  assert.notEqual(comoBloqueador.ordem?.tarefa, "T-9051", "quem produziu o bloqueio nao decide o proprio reescopo");
  assert.ok(comoBloqueador.recusadas.some((x) => x.id === "T-9051" && /produziu o bloqueio vigente/.test(x.motivo)));

  const comoDiretor = await despertar({ root, ator: "diretor-9051" });
  assert.equal(comoDiretor.ordem.tarefa, "T-9051");
  assert.equal(comoDiretor.ordem.papel, "diretor");
  assert.equal(comoDiretor.ordem.bloqueio_caiu, false, "OP-9051 continua 'aberta': causa viva");
  assert.equal(comoDiretor.ordem.frente, true);
});

test("T-174 E3.6: frente terminal serve o lab dela ao diretor, mesmo com outra tarefa viva no lab", async (t) => {
  const raiz = temporaryRoot(t);
  // `labs.js` resolve `LABS` como `PROJECT_ROOT/research/labs`, fixo, sem parametro de root
  // (igual `criar`/`ler` em producao). Isolar exige copiar `research/ferramentas` inteiro e
  // exigir a copia, para que o `PROJECT_ROOT` calculado pela copia aponte para a raiz
  // temporaria — o MESMO truque de "lab nasce pareado" em operacao.test.js.
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { despertar: despertarIsolado } = require(path.join(ferramentas, "despertar.js"));
  const { criar: criarLab } = require(path.join(ferramentas, "labs.js"));
  const root = path.join(raiz, "research", "tarefas");

  const lab = criarLab({
    nome: "frente cientifica piloto T-174",
    objeto: "Medir se a frente terminal aciona a decisao de continuidade do piloto.",
    encerramento: "Encerrar quando a decisao de continuidade for registrada.",
    ator: "diretor-fixture",
  });

  await criarFrenteTask(root, "T-9061", { lab: lab.id });
  await transitionTask(root, "T-9061", "cancelada", { reason: "premissa mudou (fixture)", ator: "diretor-9061" });
  // Outra tarefa viva no MESMO lab: E2 exige servir o lab "mesmo que tenha outras tarefas
  // vivas" -- diferente da faixa generica de lab orfao, que so serve quando NAO ha nenhuma.
  await createTask(root, { id: "T-9062", title: "Outra tarefa do lab", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio", lab: lab.id });

  escreverFrente(raiz, { tarefa: "T-9061", lab: lab.id });

  const r = await despertarIsolado({ root, ator: "diretor-9063" });
  assert.equal(r.ordem.tarefa, "T-9061");
  assert.equal(r.ordem.lab, lab.id);
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.frente, true);
});

// Commit-base unico da entrega: a ultima versao de despertar.js anterior a T-174 (2026-09-15),
// medido com `git log --oneline -- research/ferramentas/despertar.js` e conferido por
// `git show <sha>:research/ferramentas/despertar.js | grep -c frenteAdmitida` == 0.
// Ate 2026-09-23 esta linha dizia `c6a45914`, que NAO e base limpa: o autocommit de
// 2026-09-17 20:42 ja tinha varrido o import de `TERMINAL` desta tarefa (evento 000010, OP-657).
const COMMIT_BASE = "31a9b3fc";

// OP-1012 (T-305): E3.7 e E3.8 leem o `despertar.js` do commit-base por `git show`, e uma copia
// do repositorio SEM `.git` (o ensaio em pasta temporaria que o fluxo manda fazer) nao tem
// historico para ler. Nessa copia os dois pulam, com o motivo escrito; num checkout com `.git`
// eles rodam como sempre, e commit-base ausente continua sendo falha alta (o `assert.equal` de
// `prepararComparacao`), nao salto: o salto depende so de a PASTA nao ser repositorio git.
const TEM_GIT = fs.existsSync(path.join(PROJECT_ROOT, ".git"));
function pularSemGit(t, temGit = TEM_GIT) {
  if (temGit) return false;
  t.skip(`sem ${path.join(PROJECT_ROOT, ".git")}: copia do repositorio sem historico, e \`git show ${COMMIT_BASE}:research/ferramentas/despertar.js\` nao tem de onde ler (OP-1012); roda em checkout com .git`);
  return true;
}

// Prepara duas copias completas de `research/ferramentas`: uma com o `despertar.js` de ANTES
// deste conserto (lido do commit-base por `git show`), outra com o arquivo atual. As duas
// rodam sobre a MESMA fixture, e a saida e comparada por igualdade estrutural profunda —
// exatamente o que E3.7 e E3.8 pedem, sem depender de leitura humana do diff.
function prepararComparacao(t) {
  const raiz = temporaryRoot(t);
  const antigoDir = path.join(raiz, "codigo-antigo", "research", "ferramentas");
  const novoDir = path.join(raiz, "codigo-novo", "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), antigoDir, { recursive: true });
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), novoDir, { recursive: true });
  const commitBase = spawnSync("git", ["show", `${COMMIT_BASE}:research/ferramentas/despertar.js`], { cwd: PROJECT_ROOT, encoding: "utf8" });
  assert.equal(commitBase.status, 0, `git show ${COMMIT_BASE}:research/ferramentas/despertar.js precisa funcionar neste checkout`);
  fs.writeFileSync(path.join(antigoDir, "despertar.js"), commitBase.stdout);
  // Gerador de antes/depois aborta quando as duas versoes sao identicas (papel
  // agente-cientifico §6.5): sem isto, E3.7 e E3.8 comparariam o codigo consigo mesmo e
  // passariam por construcao -- que e exatamente o que acontece na arvore sem o conserto.
  const atual = fs.readFileSync(path.join(novoDir, "despertar.js"), "utf8");
  assert.notEqual(atual, commitBase.stdout, `despertar.js atual e identico ao de ${COMMIT_BASE}: a comparacao antes/depois nao mede nada`);
  assert.match(atual, /function frenteAdmitida\(/, "o lado 'novo' tem de conter o conserto de T-174");
  assert.doesNotMatch(commitBase.stdout, /frenteAdmitida/, `o lado 'antigo' (${COMMIT_BASE}) nao pode conter o conserto`);
  // UMA raiz de dados so, compartilhada pelas duas copias de codigo: `root` e sempre absoluto
  // (`raizAbsoluta`/`path.resolve` o preservam), entao a fixture nao precisa existir duas
  // vezes so para que os dois `despertar.js` a leiam -- e a comparacao fica livre do ruido de
  // "pasta" divergir so porque os diretorios temporarios tem nomes diferentes.
  return {
    antigo: require(path.join(antigoDir, "despertar.js")),
    novo: require(path.join(novoDir, "despertar.js")),
    raiz,
    root: path.join(raiz, "research", "tarefas"),
  };
}

test("T-305 OP-1012: pularSemGit pula com motivo escrito sem .git e nao pula com .git", () => {
  const motivos = [];
  const falso = { skip: (m) => motivos.push(m) };
  assert.equal(pularSemGit(falso, false), true, "sem .git: pula");
  assert.equal(motivos.length, 1, "t.skip chamado uma vez");
  assert.match(motivos[0], /OP-1012/);
  assert.match(motivos[0], /sem .*\.git/);
  assert.match(motivos[0], new RegExp(COMMIT_BASE), "o motivo nomeia o commit-base que nao pode ser lido");
  assert.equal(pularSemGit(falso, true), false, "com .git: nao pula");
  assert.equal(motivos.length, 1, "com .git t.skip nao e chamado");
  // Que E3.7 e E3.8 RODAM num checkout com .git nao se prova aqui (seria circular): e o ensaio
  // em copia com .git clonado que mostra `pass 8 fail 0 skipped 0` para `T-174 E3`.
});

test("T-174 E3.7: sem piloto-frente-admitida.md, a saida de selecionar() e identica a do codigo anterior", async (t) => {
  if (pularSemGit(t)) return;
  const { antigo, novo, root } = prepararComparacao(t);
  await createTask(root, { id: "T-9071", title: "Tarefa comum", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  const antes = antigo.selecionar(root, "ator-comparacao-7");
  const depois = novo.selecionar(root, "ator-comparacao-7");
  assert.deepEqual(depois, antes, "nenhum arquivo de frente: a saida nao pode mudar em relacao ao codigo anterior");
});

test("T-174 E3.8: modo --tarefa de subator continua com saida identica a anterior", async (t) => {
  if (pularSemGit(t)) return;
  const { antigo, novo, raiz, root } = prepararComparacao(t);
  await createTask(root, { id: "T-9081", title: "Tarefa vinculada", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  // Uma frente ADMITIDA, apontando para OUTRA tarefa: se o modo vinculado vazasse a logica
  // nova, o subator receberia a frente em vez da tarefa a que foi explicitamente amarrado.
  await createTask(root, { id: "T-9082", title: "Frente admitida (nao e o alvo do subator)", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  escreverFrente(raiz, { tarefa: "T-9082" });

  const antes = await antigo.despertar({ root, ator: "sub-agente-1-a", tarefa: "T-9081" });
  const depois = await novo.despertar({ root, ator: "sub-agente-1-a", tarefa: "T-9081" });
  assert.equal(depois.ordem.tarefa, "T-9081", "o modo vinculado serve a tarefa nomeada, nunca a frente");
  assert.deepEqual(depois.ordem, antes.ordem, "o modo vinculado de subator nao muda com esta tarefa");
  assert.deepEqual(depois.recusadas, antes.recusadas);
});

// T-201 (OP-761): `piloto.jsonl` so recebe linha quando a ordem da frente foi RESERVADA. A
// linha e a fonte de rondas servidas de DEC-008 §2 item 3; uma consulta sem `--reservar`, ou
// uma reserva que perdeu a corrida para outra agenda, nao serviu ronda nenhuma. Regra de
// contagem usada aqui (nao ha relatorio que leia o arquivo): cada linha de `piloto.jsonl` e uma
// ronda servida.
function linhasPiloto(root, id) {
  const arquivo = path.join(root, id, "piloto.jsonl");
  if (!fs.existsSync(arquivo)) return [];
  return fs.readFileSync(arquivo, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
}

test("T-201 M1: despertar sem --reservar serve a frente e nao grava linha em piloto.jsonl", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  await criarFrenteTask(root, "T-9111");
  escreverFrente(raiz, { tarefa: "T-9111" });

  const r = await despertar({ root, ator: "consulta-9111" });
  assert.equal(r.ordem.tarefa, "T-9111", "a consulta ve a frente");
  assert.equal(r.ordem.frente, true);
  assert.deepEqual(linhasPiloto(root, "T-9111"), [], "consulta sem reserva nao e ronda servida");
});

test("T-201 M2: --reservar duas vezes na mesma rodada grava exatamente uma linha", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  await criarFrenteTask(root, "T-9121");
  escreverFrente(raiz, { tarefa: "T-9121" });

  const primeira = await despertar({ root, ator: "reserva-9121", reservar: true });
  assert.equal(primeira.ordem.tarefa, "T-9121");
  assert.equal(primeira.ordem.estado_atual, "contexto_pendente", "a reserva transicionou a frente");
  const segunda = await despertar({ root, ator: "reserva-9121", reservar: true });
  assert.equal(segunda.rodada.repetida, true, "a segunda chamada e a mesma rodada");
  const linhas = linhasPiloto(root, "T-9121");
  assert.equal(linhas.length, 1, "rodada repetida nao conta duas vezes");
  assert.equal(linhas[0].ator, "reserva-9121");
  assert.equal(linhas[0].estado, "criada", "o estado gravado continua sendo o estado em que a frente foi servida");
  assert.equal(linhas[0].papel, "agente-cientifico");
});

test("T-201 M3: reserva da frente que perde a corrida nao grava linha em piloto.jsonl", async (t) => {
  const raiz = temporaryRoot(t);
  // Copia isolada de research/ferramentas (o mesmo truque de E3.6): o `transitionTask` que o
  // `despertar.js` da copia desestrutura na carga e trocado ANTES de exigi-lo, por um que
  // simula outra agenda movendo a frente entre `selecionar` e a reserva. A transicao original
  // entao falha com INVALID_TRANSITION, o laco de `--reservar` exclui a frente (OP-112) e serve
  // a tarefa ordinaria.
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const tarefasCopia = require(path.join(ferramentas, "tarefas.js"));
  const original = tarefasCopia.transitionTask;
  const root = path.join(raiz, "research", "tarefas");
  let rival = 0;
  tarefasCopia.transitionTask = async (r, id, status, opts) => {
    if (id === "T-9131" && rival === 0) {
      rival += 1;
      await original(r, id, status, { reason: "agenda rival reservou primeiro (fixture)", ator: "rival-9131" });
    }
    return original(r, id, status, opts);
  };
  const { despertar: despertarCorrida } = require(path.join(ferramentas, "despertar.js"));

  await tarefasCopia.createTask(root, { id: "T-9131", title: "Tarefa da frente", role: "agente-cientifico", objective: "medir X sob o piloto", instructions: "siga o bundle", morte: "falha se X nao for medido" });
  await tarefasCopia.createTask(root, { id: "T-9132", title: "Manutencao ordinaria", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  escreverFrente(raiz, { tarefa: "T-9131" });

  const r = await despertarCorrida({ root, ator: "perdedor-9131", reservar: true });
  assert.equal(rival, 1, "a corrida foi simulada");
  assert.ok(r.recusadas.some((x) => x.id === "T-9131" && /INVALID_TRANSITION/.test(x.motivo)), "a reserva da frente perdeu por compare-and-swap");
  assert.equal(r.ordem.tarefa, "T-9132", "o perdedor segue para a fila ordinaria");
  assert.deepEqual(linhasPiloto(root, "T-9131"), [], "reserva perdida nao e ronda servida");
});

// T-202 (OP-767): `nomearSubator` cunha `sub-<pai>-<sufixo>` para QUALQUER pai, e a guarda de
// `--tarefa` em `despertar()` aceitava so `^sub-agente-`. Medido em T-188: a ordem de escalada
// de `codex-ator-d` nomeou `sub-codex-ator-d-a`, e o despertar vinculado desse subator foi
// recusado por "--tarefa e exclusivo do subator" antes de qualquer guarda de lease ou estado.
// A fixture repete o caminho de escalada de OP-552 (operacao.test.js) com um pai `codex-*`.
test("T-202 S1: subator cunhado para pai codex-* reserva com --tarefa a tarefa da escalada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await createTask(root, { id: "T-9201", title: "tarefa em degrau de veredito esgotado", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  await avancarTarefa(root, "T-9201", "em_conformidade", { executor: "executor-9201", critico: "critico-9201" });
  fs.writeFileSync(path.join(root, "T-9201", "tentativas.jsonl"), [
    JSON.stringify({ ator: "codex-ator-d", estado: "em_conformidade", recusa: true }),
    JSON.stringify({ ator: "codex-ator-c", estado: "em_conformidade", recusa: true }),
    "",
  ].join("\n"));

  const pai = await despertar({ root, ator: "codex-ator-d", reservar: true });
  assert.equal(pai.ordem.tarefa, "T-9201");
  assert.equal(pai.ordem.tipo_ordem, "escalada_esgotamento");
  assert.equal(pai.ordem.subator, "sub-codex-ator-d-a", "nomearSubator cunha sub-<pai>-<sufixo> para pai codex-*");

  const filho = await despertar({ root, ator: pai.ordem.subator, tarefa: "T-9201", reservar: true });
  assert.ok(filho.ordem, "o subator alocado pela ordem de escalada chega as guardas de lease e estado e recebe a tarefa");
  assert.equal(filho.ordem.tarefa, "T-9201");
});

test("T-202 S2: --tarefa continua recusado para ator comum e para nome que nomearSubator nao produz", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await createTask(root, { id: "T-9202", title: "tarefa alvo", role: "agente-cientifico", objective: "obj", instructions: "inst", morte: "criterio" });
  await transitionTask(root, "T-9202", "contexto_pendente");
  for (const ator of ["codex-ator-d", "agente-1", "agente-5", "planejador-g1", "sub-", "sub-sub-agente-1-a-a", "sub-agente-1-", "sub-agente-1-a1"]) {
    await assert.rejects(despertar({ root, ator, tarefa: "T-9202" }), /--tarefa e exclusivo do subator/, `'${ator}' nao pode usar --tarefa`);
  }
  // Os nomes que nomearSubator produz — sufixo bijetivo de uma ou mais letras — passam.
  for (const ator of ["sub-agente-3-a", "sub-agente-1-ad", "sub-codex-ator-d-a", "sub-codex-ator-b-zz"]) {
    const r = await despertar({ root, ator, tarefa: "T-9202" });
    assert.equal(r.ordem && r.ordem.tarefa, "T-9202", `'${ator}' e forma de subator e chega a selecao`);
  }
});

// T-208 (OP-624, OP-685, OP-777), instalado por T-209: par assimetrico de OP-685. X abre
// em_revisao por `despertar --reservar` (aresta resultado_entregue -> em_revisao); Y desperta
// com --reservar durante a visita. Bloco de research/tarefas/T-208/outbox/codigo/lease-abertura.test.js,
// sem usar-copia.js: roda contra o despertar.js vivo. Os helpers levam sufixo T208 porque este
// arquivo ja tem um `escreverParecer` com outra assinatura.
const crypto = require("node:crypto");
const { readTask: readTaskT208, diretorioLeaseVeredito } = require("../ferramentas/tarefas.js");
const { readLease } = require("../ferramentas/lease.js");

const sha256T208 = (b) => crypto.createHash("sha256").update(b).digest("hex");

async function entregarT208(root, id, titulo, ator) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256T208(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256T208(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator });
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
}

function escreverParecerT208(raiz, alvo, ator) {
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\nator: ${ator}\n---\n\n# Parecer de teste\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
}

test("T-208: a visita de em_revisao aberta por despertar --reservar nasce com lease de quem a abriu", async (t) => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t208-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  const root = path.join(raiz, "tarefas");
  await entregarT208(root, "T-880", "entrega esperando merito", "executor-880");

  const x = await despertar({ root, ator: "critico-x", reservar: true });
  assert.equal(x.ordem.tarefa, "T-880");
  assert.equal(readTaskT208(root, "T-880").state.status, "em_revisao", "X abriu a visita de em_revisao");
  const estado = readTaskT208(root, "T-880").state;
  const dir = diretorioLeaseVeredito(path.join(root, "T-880"), estado.status, estado.updatedAt);
  const lease = readLease(dir);
  assert.ok(lease, `a visita aberta por X tem de ter pasta de lease de veredito (${path.basename(dir)})`);
  assert.equal(lease.owner, "critico-x", "a lease da visita e de quem a abriu");
  assert.equal(x.ordem.lease_veredito_token, lease.token, "o token vem na ordem de X");

  const y = await despertar({ root, ator: "critico-y", reservar: true });
  assert.ok(!(y.ordem && y.ordem.tarefa === "T-880"), "Y nao recebe ordem de merito da visita aberta por X");
  assert.equal(readLease(dir).owner, "critico-x", "a lease continua com X depois do despertar de Y");

  escreverParecerT208(raiz, "T-880", "critico-x");
  await assert.rejects(
    transitionTask(root, "T-880", "em_conformidade", { ator: "critico-y", reason: "tentativa de Y" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /critico-x/.test(e.message),
  );
  await transitionTask(root, "T-880", "em_conformidade", { ator: "critico-x", reason: "merito julgado", verdictToken: x.ordem.lease_veredito_token });
  assert.equal(readTaskT208(root, "T-880").state.status, "em_conformidade");
});
