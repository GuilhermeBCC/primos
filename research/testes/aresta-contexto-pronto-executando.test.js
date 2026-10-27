// research-meta
// id: research.testes.aresta-contexto-pronto-executando
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";

// T-273 — a aresta `contexto_pronto -> executando` (mesmo ator que assinou o bundle, lease de
// execucao no mesmo ato) e as quatro recusas do criterio de morte: ator diferente do signatario;
// julgador da tarefa; lease viva de outro dono; segunda chamada concorrente. Cada recusa e
// conferida na aresta nova E no ramo `reivindicada`, que e a referencia ("hoje o ramo recusa").
// Tambem fixa o caminho `devolvida -> reivindicada -> executando`, que a aresta NAO muda: a lease
// de 5 min continua la, e o teste diz isso com relogio falseado, nao por leitura.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const test = require("node:test");
const { acquireLease, readLease } = require("../ferramentas/lease.js");
const { CLAIM_TTL_MS, EXECUCAO_CLAIM_TTL_MS, NEXT, atoresDe, createTask, exigirSeparacao, leaseAtiva, readTask, transitionTask } = require("../ferramentas/tarefas.js");

const sha256 = (v) => crypto.createHash("sha256").update(v).digest("hex");
const TAREFAS_CLI = path.resolve(__dirname, "..", "ferramentas", "tarefas.js");

function raizTemporaria(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t273-"));
  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  return { raiz, root };
}

// Relogio falseado: so Date.now, que e o que lease.js le. Restaurado ao fim do teste.
function relogio(t) {
  const real = Date.now;
  let deslocamento = 0;
  Date.now = () => real() + deslocamento;
  t.after(() => { Date.now = real; });
  return { avancar: (min) => { deslocamento += min * 60000; } };
}

async function ateContextoPronto(root, id, ator) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: `Teste ${id}`, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator });
}

function escreverParecer(raiz, alvo) {
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\n---\n\n# Parecer de ${alvo}\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
}

async function ateDevolvida(raiz, root, id, ator) {
  await ateContextoPronto(root, id, ator);
  const c = await transitionTask(root, id, "reivindicada", { ator, claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  await transitionTask(root, id, "em_revisao", { reason: "abre merito", ator: "critico-t273" });
  escreverParecer(raiz, id);
  await transitionTask(root, id, "em_conformidade", { reason: "fecha merito", ator: "critico-t273" });
  await transitionTask(root, id, "devolvida", { reason: "defeito formal", ator: "integrador-t273" });
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), "resultado consertado");
}

const codigoDe = async (fn) => { try { await fn(); return "ACEITA"; } catch (e) { return e.code || "ERRO"; } };
const evento = (anterior, destino, ator) => ({ type: "tarefa.transicao", payload: { estado_anterior: anterior, estado_destino: destino, ...(ator ? { ator } : {}) } });

test("T-273: contexto_pronto -> executando entra no mesmo ato, com lease de execucao e token na resposta", async (t) => {
  const { root } = raizTemporaria(t);
  assert.equal(NEXT.contexto_pronto.has("executando"), true, "a aresta nova existe");
  assert.equal(NEXT.contexto_pronto.has("reivindicada"), true, "a rota longa continua valendo");
  assert.equal(NEXT.devolvida.has("executando"), false, "devolvida nao ganhou aresta direta");
  await ateContextoPronto(root, "T-973", "exec-973");

  const entrou = await transitionTask(root, "T-973", "executando", { ator: "exec-973", reason: "etapa 1 no mesmo ato" });
  assert.equal(entrou.state.status, "executando");
  const lease = readLease(path.join(root, "T-973", "lease"));
  assert.equal(entrou.claimLease.token, lease.token, "o token devolvido e o da lease gravada");
  const duracao = Date.parse(lease.expiresAt) - Date.parse(lease.createdAt);
  assert.ok(Math.abs(duracao - EXECUCAO_CLAIM_TTL_MS) < 1000, `a lease nasce com o orcamento de execucao (${duracao} ms)`);
  assert.equal(atoresDe(readTask(root, "T-973").events, "reivindicada").length, 0, "nenhum degrau intermediario foi gravado");

  // O token serve exatamente como o de uma reivindicacao seguida de executando.
  await transitionTask(root, "T-973", "resultado_entregue", { claimToken: entrou.claimLease.token, ator: "exec-973" });
  assert.equal(readTask(root, "T-973").state.status, "resultado_entregue");
  assert.equal(leaseAtiva(path.join(root, "T-973")), null, "a entrega solta a lease");
});

test("T-273: a rota longa contexto_pronto -> reivindicada -> executando continua igual", async (t) => {
  const { root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-972", "exec-972");
  const c = await transitionTask(root, "T-972", "reivindicada", { ator: "exec-972" });
  const dura = Date.parse(c.claimLease.expiresAt) - Date.parse(c.claimLease.createdAt);
  assert.equal(dura, CLAIM_TTL_MS, "a reivindicacao segue com a lease curta");
  await transitionTask(root, "T-972", "executando", { claimToken: c.claimLease.token });
  assert.equal(readTask(root, "T-972").state.status, "executando");
});

test("T-273 caso 1: ator diferente do que assinou contexto_pronto e recusado, como no ramo reivindicada", async (t) => {
  const { root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-971", "exec-971");
  const viaReivindicada = await codigoDe(() => transitionTask(root, "T-971", "reivindicada", { ator: "outro-971" }));
  const viaAresta = await codigoDe(() => transitionTask(root, "T-971", "executando", { ator: "outro-971" }));
  assert.equal(viaReivindicada, "SEPARACAO_VIOLADA", "referencia: o ramo reivindicada recusa");
  assert.equal(viaAresta, "SEPARACAO_VIOLADA", "a aresta nova recusa o mesmo caso");
  assert.equal(readTask(root, "T-971").state.status, "contexto_pronto", "a recusa nao move a tarefa");
  assert.equal(leaseAtiva(path.join(root, "T-971")), null, "a recusa nao deixa lease");
  // E o signatario ainda entra depois da tentativa recusada.
  assert.equal((await transitionTask(root, "T-971", "executando", { ator: "exec-971" })).state.status, "executando");
});

test("T-273 caso 1b: sem --ator a aresta recusa, e signatario ausente do historico tambem", async (t) => {
  const { root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-970", "exec-970");
  assert.equal(await codigoDe(() => transitionTask(root, "T-970", "executando", {})), "ATOR_OBRIGATORIO");
  assert.equal(await codigoDe(() => transitionTask(root, "T-970", "executando", { ator: "   " })), "ATOR_OBRIGATORIO");
  assert.equal(leaseAtiva(path.join(root, "T-970")), null);
  // Historico sem ator em contexto_pronto: o ramo reivindicada deixa passar (`montou && ...`); a aresta, nao.
  const sem = [evento("montando_contexto", "contexto_pronto", null)];
  assert.doesNotThrow(() => exigirSeparacao(sem, "reivindicada", "qualquer", "contexto_pronto"));
  assert.throws(() => exigirSeparacao(sem, "executando", "qualquer", "contexto_pronto"), (e) => e.code === "SEPARACAO_VIOLADA");
});

test("T-273 caso 2: quem julgou a tarefa e recusado, em cada forma de julgar", () => {
  // Um historico em que o julgador tambem aparece como signatario de contexto_pronto: o fluxo
  // normal impede isso na montagem; a aresta tem de recusar de qualquer forma (defesa em profundidade).
  const formas = {
    "abriu o merito (critico)": [evento("resultado_entregue", "em_revisao", "juiz")],
    "fechou o merito": [evento("em_revisao", "em_conformidade", "juiz")],
    "devolveu pelo rito (integrador)": [evento("em_conformidade", "devolvida", "juiz")],
    "bloqueou pelo rito": [evento("em_conformidade", "bloqueada", "juiz")],
    "bloqueou pelo merito": [evento("em_revisao", "bloqueada", "juiz")],
  };
  for (const [forma, historico] of Object.entries(formas)) {
    const eventos = [...historico, evento("montando_contexto", "contexto_pronto", "juiz")];
    assert.throws(() => exigirSeparacao(eventos, "executando", "juiz", "contexto_pronto"), (e) => e.code === "SEPARACAO_VIOLADA" && /julgou esta tarefa/.test(e.message), `aresta aceitou quem ${forma}`);
    assert.throws(() => exigirSeparacao(eventos, "reivindicada", "juiz", "contexto_pronto"), (e) => e.code === "SEPARACAO_VIOLADA", `referencia: reivindicada aceitou quem ${forma}`);
  }
  // Controle positivo: sem julgamento no historico, o signatario passa nas duas portas.
  const limpo = [evento("montando_contexto", "contexto_pronto", "exec")];
  assert.doesNotThrow(() => exigirSeparacao(limpo, "executando", "exec", "contexto_pronto"));
  assert.doesNotThrow(() => exigirSeparacao(limpo, "reivindicada", "exec", "contexto_pronto"));
});

test("T-273 caso 3: lease viva de outro dono recusa a aresta, e a dela nao e tocada", async (t) => {
  const { root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-969", "exec-969");
  const alheia = await acquireLease(path.join(root, "T-969", "lease"), { owner: "dono-alheio", waitMs: 0, ttlMs: 600_000 });
  const viaReivindicada = await codigoDe(() => transitionTask(root, "T-969", "reivindicada", { ator: "exec-969" }));
  const viaAresta = await codigoDe(() => transitionTask(root, "T-969", "executando", { ator: "exec-969" }));
  assert.equal(viaReivindicada, "LOCK_BUSY", "referencia");
  assert.equal(viaAresta, viaReivindicada, "a aresta recusa com o mesmo codigo");
  assert.equal(readTask(root, "T-969").state.status, "contexto_pronto");
  assert.equal(readLease(path.join(root, "T-969", "lease")).token, alheia.token, "a lease alheia segue intacta");
  const conferir = await codigoDe(() => transitionTask(root, "T-969", "executando", { ator: "exec-969", dryRun: true }));
  assert.equal(conferir, "LEASE_BUSY", "--conferir tambem enxerga a lease viva");
});

test("T-273 caso 4: duas chamadas concorrentes sobre a mesma tarefa, exatamente uma entra", async (t) => {
  const { root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-968", "exec-968");
  const resultados = await Promise.all([
    codigoDe(() => transitionTask(root, "T-968", "executando", { ator: "exec-968" })),
    codigoDe(() => transitionTask(root, "T-968", "executando", { ator: "exec-968" })),
    codigoDe(() => transitionTask(root, "T-968", "executando", { ator: "exec-968", owner: "outro-processo" })),
  ]);
  assert.equal(resultados.filter((r) => r === "ACEITA").length, 1, `resultados: ${resultados.join(", ")}`);
  assert.ok(resultados.filter((r) => r !== "ACEITA").every((r) => ["INVALID_TRANSITION", "LOCK_BUSY"].includes(r)), `recusas inesperadas: ${resultados.join(", ")}`);
  const { events, state } = readTask(root, "T-968");
  assert.equal(state.status, "executando");
  assert.equal(events.filter((e) => e.type === "tarefa.transicao" && e.payload.estado_destino === "executando").length, 1, "um unico evento de entrada");
});

test("T-273: --conferir nao escreve nem deixa lease", async (t) => {
  const { root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-967", "exec-967");
  const antes = readTask(root, "T-967").events.length;
  const sonda = await transitionTask(root, "T-967", "executando", { ator: "exec-967", dryRun: true });
  assert.equal(sonda.modo, "SEM ESCREVER");
  assert.equal(readTask(root, "T-967").events.length, antes);
  assert.equal(leaseAtiva(path.join(root, "T-967")), null);
  assert.equal(await codigoDe(() => transitionTask(root, "T-967", "executando", { ator: "outro-967", dryRun: true })), "SEPARACAO_VIOLADA");
});

test("T-273: sem a janela de 5 min, a aresta entra mesmo depois de horas parado em contexto_pronto", async (t) => {
  const { root } = raizTemporaria(t);
  const rel = relogio(t);
  await ateContextoPronto(root, "T-966", "exec-966");
  rel.avancar(200);
  const entrou = await transitionTask(root, "T-966", "executando", { ator: "exec-966" });
  assert.equal(entrou.state.status, "executando", "nao ha lease de 5 min entre contexto_pronto e executando");
});

test("T-273: devolvida -> reivindicada -> executando nao muda, e a lease de 5 min continua nesse caminho", async (t) => {
  const { raiz, root } = raizTemporaria(t);
  const rel = relogio(t);
  await ateDevolvida(raiz, root, "T-965", "exec-965");
  assert.equal(await codigoDe(() => transitionTask(root, "T-965", "executando", { ator: "exec-965" })), "INVALID_TRANSITION", "devolvida nao tem aresta direta");
  const volta = await transitionTask(root, "T-965", "reivindicada", { ator: "exec-965", reason: "conserto" });
  assert.equal(Date.parse(volta.claimLease.expiresAt) - Date.parse(volta.claimLease.createdAt), CLAIM_TTL_MS);
  rel.avancar(4);
  await transitionTask(root, "T-965", "executando", { claimToken: volta.claimLease.token, owner: "exec-965" });
  assert.equal(readTask(root, "T-965").state.status, "executando", "dentro dos 5 min entra");

  // Mesmo caminho, mas passando dos 5 min entre reivindicar e executar: o defeito de OP-935/OP-937
  // continua aqui (limite declarado em RES-T-273; a aresta nova nao cobre este caminho).
  await ateDevolvida(raiz, root, "T-964", "exec-964");
  const lenta = await transitionTask(root, "T-964", "reivindicada", { ator: "exec-964", reason: "conserto" });
  rel.avancar(6);
  assert.equal(await codigoDe(() => transitionTask(root, "T-964", "executando", { claimToken: lenta.claimLease.token, owner: "exec-964" })), "CLAIM_LEASE_REQUIRED");
  assert.equal(readTask(root, "T-964").state.status, "reivindicada");
});

test("T-273: o executor que entrou pela aresta continua barrado de julgar, mesmo se outro ator entregar por procuracao", async (t) => {
  const { raiz, root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-963", "exec-963");
  const c = await transitionTask(root, "T-963", "executando", { ator: "exec-963" });
  await transitionTask(root, "T-963", "resultado_entregue", { claimToken: c.claimLease.token, ator: "procurador-963" });
  assert.ok(atoresDe(readTask(root, "T-963").events, "executando", "contexto_pronto").includes("exec-963"));
  assert.equal(await codigoDe(() => transitionTask(root, "T-963", "em_revisao", { reason: "tenta julgar a propria entrega", ator: "exec-963" })), "SEPARACAO_VIOLADA",
    "sem evento em reivindicada, o executor so seria lembrado se a aresta direta entrasse em executoresDe");
  assert.equal(readTask(root, "T-963").state.status, "resultado_entregue");
  void raiz;
});

test("T-273: pela CLI o token sai em linha propria no stderr e o stdout continua JSON", async (t) => {
  const { root } = raizTemporaria(t);
  await ateContextoPronto(root, "T-962", "exec-962");
  const r = spawnSync(process.execPath, [TAREFAS_CLI, "transition", "--root", root, "--id", "T-962", "--status", "executando", "--ator", "exec-962", "--reason", "etapa 1"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const saida = JSON.parse(r.stdout);
  assert.equal(saida.state.status, "executando");
  const linhas = r.stderr.trim().split("\n");
  assert.equal(linhas.length, 1, `stderr: ${r.stderr}`);
  assert.equal(linhas[0], `CLAIM_TOKEN=${saida.claimLease.token}`);
  // A rota longa nao imprime a linha nova.
  await ateContextoPronto(root, "T-961", "exec-961");
  const longa = spawnSync(process.execPath, [TAREFAS_CLI, "transition", "--root", root, "--id", "T-961", "--status", "reivindicada", "--ator", "exec-961"], { encoding: "utf8" });
  assert.equal(longa.status, 0, longa.stderr);
  assert.equal(longa.stderr, "");
});
