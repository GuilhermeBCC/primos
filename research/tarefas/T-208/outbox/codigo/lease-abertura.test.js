// research-meta
// id: research.tarefas.T-208.outbox.codigo.lease-abertura-test
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
"use strict";
// Par assimetrico de OP-685: X abre em_revisao por `despertar --reservar` (aresta
// resultado_entregue -> em_revisao); Y desperta com --reservar durante a visita.
// Rodar contra o vivo:   node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js
// Rodar contra a copia:  T208_USE_COPY=1 node --require ./research/tarefas/T-208/outbox/codigo/usar-copia.js --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js
// O helper `entregar` reproduz research/testes/operacao.test.js:620-645 (lido na etapa 0).
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const FERR = path.resolve(__dirname, "../../../../ferramentas");
const { createTask, readTask, transitionTask, diretorioLeaseVeredito } = require(path.join(FERR, "tarefas.js"));
const { readLease } = require(path.join(FERR, "lease.js"));
const { despertar } = require(path.join(FERR, "despertar.js"));

const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

async function entregar(root, id, titulo, ator) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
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
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
}

function escreverParecer(raiz, alvo, ator) {
  const destino = path.join(raiz, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\nator: ${ator}\n---\n\n# Parecer de teste\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
}

function registrar() {
  test("T-208: a visita de em_revisao aberta por despertar --reservar nasce com lease de quem a abriu", async (t) => {
    const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t208-"));
    t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
    const root = path.join(raiz, "tarefas");
    await entregar(root, "T-880", "entrega esperando merito", "executor-880");

    const x = await despertar({ root, ator: "critico-x", reservar: true });
    assert.equal(x.ordem.tarefa, "T-880");
    assert.equal(readTask(root, "T-880").state.status, "em_revisao", "X abriu a visita de em_revisao");
    const estado = readTask(root, "T-880").state;
    const dir = diretorioLeaseVeredito(path.join(root, "T-880"), estado.status, estado.updatedAt);
    const lease = readLease(dir);
    assert.ok(lease, `a visita aberta por X tem de ter pasta de lease de veredito (${path.basename(dir)})`);
    assert.equal(lease.owner, "critico-x", "a lease da visita e de quem a abriu");
    assert.equal(x.ordem.lease_veredito_token, lease.token, "o token vem na ordem de X");

    const y = await despertar({ root, ator: "critico-y", reservar: true });
    assert.ok(!(y.ordem && y.ordem.tarefa === "T-880"), "Y nao recebe ordem de merito da visita aberta por X");
    assert.equal(readLease(dir).owner, "critico-x", "a lease continua com X depois do despertar de Y");

    escreverParecer(raiz, "T-880", "critico-x");
    await assert.rejects(
      transitionTask(root, "T-880", "em_conformidade", { ator: "critico-y", reason: "tentativa de Y" }),
      (e) => e.code === "VERDICT_LEASE_REQUIRED" && /critico-x/.test(e.message),
    );
    await transitionTask(root, "T-880", "em_conformidade", { ator: "critico-x", reason: "merito julgado", verdictToken: x.ordem.lease_veredito_token });
    assert.equal(readTask(root, "T-880").state.status, "em_conformidade");
  });
}

module.exports = { registrar, entregar };
if (require.main === module || process.argv.some((a) => a.endsWith("lease-abertura.test.js"))) registrar();
