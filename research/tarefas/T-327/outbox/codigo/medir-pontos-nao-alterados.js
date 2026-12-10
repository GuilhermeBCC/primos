// T-327: tres pontos que enumeram estado de OP e NAO foram alterados; mede o que cada um faz com `arquivada`.
// Uso (de dentro da arvore enxuta com o conserto): node medir-pontos-nao-alterados.js
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createTask, bloqueiosAbertos, readTask } = require(path.resolve("research/ferramentas/tarefas.js"));

async function main() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t327-pontos-"));
  try {
    const ops = path.join(raiz, "research", "oportunidades");
    const tarefas = path.join(raiz, "research", "tarefas");
    fs.mkdirSync(ops, { recursive: true });
    const op = (id, estado) => fs.writeFileSync(path.join(ops, `${id}-fixture.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: fixture\ncriado_em: 2026-12-09\natualizado_em: 2026-12-09\n---\n\n# ${id} fixture\n`);
    const base = { title: "t", role: "agente-cientifico", objective: "o", instructions: "i", morte: "falha se nao medir" };

    // (1) tarefas.js ORIGENS_DE_EM_TAREFA = {aberta, aceita}: create --oportunidade com OP arquivada
    op("OP-951", "arquivada");
    try { await createTask(tarefas, { ...base, oportunidade: "OP-951", ator: "teste" }); console.log("create --oportunidade OP arquivada: ACEITOU"); }
    catch (e) { console.log(`create --oportunidade OP arquivada: recusa ${e.code}: ${e.message.slice(0, 140)}`); }

    // (2) tarefas.js bloqueiosAbertos (so `aberta` barra BLOQUEIO_AINDA_ABERTO): causa arquivada nao conta como aberta
    op("OP-952", "arquivada"); op("OP-953", "aberta");
    const evento = (id) => ({ type: "tarefa.transicao", payload: { estado_destino: "bloqueada", oportunidade: id } });
    console.log(`bloqueiosAbertos com causa arquivada: ${bloqueiosAbertos(tarefas, [evento("OP-952")]).length}; com causa aberta (controle): ${bloqueiosAbertos(tarefas, [evento("OP-953")]).length}`);
  } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
}

if (require.main === module) main();

module.exports = { main };
