#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-200.outbox.codigo.sondas-t200
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
//
// Sondas antes/depois de T-200: compara o tarefas.js congelado no bundle com a copia da
// outbox, em raizes temporarias separadas, sem instalar nada no repositorio. Cada celula e o
// resultado de UMA chamada (codigo do erro ou "ok"). A raiz temporaria vem de T200_TMP (ou
// do diretorio temporario do sistema, se a variavel faltar) e e apagada ao fim.
//
// Uso: T200_TMP=<dir> node research/tarefas/T-200/outbox/codigo/sondas-t200.js
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const crypto = require("node:crypto");

const PROJETO = path.resolve(__dirname, "../../../../..");
const VIVO = path.join(PROJETO, "research/ferramentas/tarefas.js");
const VIVO_MONTAR = path.join(PROJETO, "research/ferramentas/montar-contexto.js");
const BUNDLE = path.join(PROJETO, "research/tarefas/T-200/bundle/arquivos/research/ferramentas");
const ARQ = {
  congelado: { tarefas: path.join(BUNDLE, "tarefas.js"), montar: path.join(BUNDLE, "montar-contexto.js") },
  copia: { tarefas: path.join(__dirname, "tarefas.js"), montar: path.join(__dirname, "montar-contexto.js") },
};
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

// Compila o arquivo sob o nome do modulo vivo, para que os require relativos resolvam as
// mesmas dependencias de runtime nas duas versoes.
function carregar(arquivo, nomeVivo) {
  const mod = new Module(nomeVivo, module);
  mod.filename = nomeVivo;
  mod.paths = Module._nodeModulePaths(path.dirname(nomeVivo));
  mod._compile(fs.readFileSync(arquivo, "utf8"), nomeVivo);
  return mod.exports;
}
const codigo = (e) => e?.code || String(e);
const tentar = (p) => p.then(() => "ok", codigo);

function escreverParecer(raizVarrida, alvo, ator) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(path.join(destino, `RC-${alvo}-maior.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: maior\nestado: aberta\natualizado_em: ${new Date().toISOString()}\nator: ${ator}\n---\n\n# Parecer de sonda\n\n## Achados\nO criterio de morte disparou na medicao desta fixture.\n`);
}

async function entregar(api, root, id, ator) {
  await api.createTask(root, { id, title: `Sonda ${id}`, role: "agente-cientifico", objective: "medir", instructions: "sonda isolada", classe: "plataforma", morte: "criterio de sonda" });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await api.transitionTask(root, id, "contexto_pendente");
  await api.transitionTask(root, id, "montando_contexto", { ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await api.transitionTask(root, id, "contexto_pronto", { ator });
  const c = await api.transitionTask(root, id, "reivindicada", { ator, claimTtlMs: 600000 });
  await api.transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await api.transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
}

async function sondar(api, tmpBase, rotulo) {
  const raiz = fs.mkdtempSync(path.join(tmpBase, `t200-${rotulo}-`));
  const research = path.join(raiz, "research"), root = path.join(research, "tarefas");
  const r = {};
  try {
    await api.createTask(root, { id: "T-901", title: "S1", role: "agente-cientifico", objective: "x", instructions: "x", classe: "plataforma", morte: "x" });
    await api.transitionTask(root, "T-901", "contexto_pendente");
    r.S1 = await tentar(api.transitionTask(root, "T-901", "bloqueada", { reason: "r", oportunidade: "OP-999", dryRun: true }));
    await api.createTask(root, { id: "T-902", title: "S2", role: "agente-cientifico", objective: "x", instructions: "x", classe: "plataforma", morte: "x" });
    r.S2 = await tentar(api.transitionTask(root, "T-902", "cancelada", { reason: "X", dryRun: true }));

    await entregar(api, root, "T-903", "exec");
    await api.transitionTask(root, "T-903", "em_revisao", { reason: "abre o merito", ator: "abriu" });
    r.S3 = await tentar(api.transitionTask(root, "T-903", "cancelada", { reason: "X", dryRun: true }));
    r.S4 = await tentar(api.transitionTask(root, "T-903", "falhou", { reason: "morte", ator: "abriu", porCriterioDeMorte: true, dryRun: true }));
    r.S5 = await tentar(api.transitionTask(root, "T-903", "cancelada", { reason: "X", ator: "abriu", dryRun: true }));
    r.S11 = await tentar(api.transitionTask(root, "T-903", "bloqueada", { reason: "parecer bloqueante", ator: "abriu", oportunidade: "OP-081", dryRun: true }));
    // Informativas (fora do criterio de morte): executor e terceiro sem papel de juiz.
    r.I1_executor_cancelada_em_revisao = await tentar(api.transitionTask(root, "T-903", "cancelada", { reason: "X", ator: "exec", dryRun: true }));
    r.I2_terceiro_falhou_em_revisao = await tentar(api.transitionTask(root, "T-903", "falhou", { reason: "morte", ator: "terceiro", porCriterioDeMorte: true, dryRun: true }));

    escreverParecer(research, "T-903", "abriu");
    await api.transitionTask(root, "T-903", "em_conformidade", { reason: "criterio de morte disparou", ator: "fechou" });
    r.S6 = await tentar(api.transitionTask(root, "T-903", "falhou", { reason: "morte", ator: "abriu", porCriterioDeMorte: true, dryRun: true }));
    r.S7 = await tentar(api.transitionTask(root, "T-903", "falhou", { reason: "morte", ator: "fechou", porCriterioDeMorte: true, dryRun: true }));
    r.S8 = await tentar(api.transitionTask(root, "T-903", "cancelada", { reason: "X", ator: "abriu", dryRun: true }));
    r.S9 = await tentar(api.transitionTask(root, "T-903", "cancelada", { reason: "X", ator: "fechou", dryRun: true }));
    r.I3_integrador_bloqueada_em_conformidade = await tentar(api.transitionTask(root, "T-903", "bloqueada", { reason: "defeito externo", ator: "integrador", oportunidade: "OP-354", dryRun: true }));
    r.S10 = await tentar(api.transitionTask(root, "T-903", "falhou", { reason: "criterio de morte disparou", ator: "integrador", porCriterioDeMorte: true }));
    const lida = api.readTask(root, "T-903");
    r.S10_estado_final = lida.state.status;
    r.S10_ator_gravado = lida.events.at(-1).payload.ator;
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
  return r;
}

function serializarNext(NEXT) {
  return JSON.stringify(Object.keys(NEXT).sort().map((k) => [k, [...NEXT[k]].sort()]));
}

async function medir({ tmpBase = process.env.T200_TMP || os.tmpdir() } = {}) {
  const { extrairDeclaracaoJs } = require(path.join(PROJETO, "research/ferramentas/extrair-declaracao-js.js"));
  const saida = { sha256: {}, sondas: {}, next_identico: null, regra: {} };
  const apis = {};
  for (const lado of ["congelado", "copia"]) {
    saida.sha256[`${lado}/tarefas.js`] = sha(fs.readFileSync(ARQ[lado].tarefas));
    saida.sha256[`${lado}/montar-contexto.js`] = sha(fs.readFileSync(ARQ[lado].montar));
    apis[lado] = carregar(ARQ[lado].tarefas, VIVO);
    saida.sondas[lado] = await sondar(apis[lado], tmpBase, lado);
    const regra = extrairDeclaracaoJs(fs.readFileSync(ARQ[lado].montar, "utf8"), "REGRA_CRITERIO_MORTE");
    saida.regra[lado] = {
      texto: regra,
      manda_critico_praticar: /revisor-critico praticar/.test(regra),
      integrador_pratica_falhou: /transicao terminal em_conformidade -> falhou --por-criterio-de-morte e o revisor-integrador/.test(regra),
    };
  }
  if (saida.sha256["congelado/tarefas.js"] === saida.sha256["copia/tarefas.js"]) throw new Error("congelado e copia identicos: antes/depois nao mede nada");
  saida.next_identico = serializarNext(apis.congelado.NEXT) === serializarNext(apis.copia.NEXT);
  saida.next_sha256 = { congelado: sha(serializarNext(apis.congelado.NEXT)), copia: sha(serializarNext(apis.copia.NEXT)) };
  // A copia de montar-contexto.js compila sob o nome do vivo e expoe a mesma interface.
  const exportsCongelado = Object.keys(carregar(ARQ.congelado.montar, VIVO_MONTAR)).sort();
  const exportsCopia = Object.keys(carregar(ARQ.copia.montar, VIVO_MONTAR)).sort();
  saida.montar_exports_identicos = JSON.stringify(exportsCongelado) === JSON.stringify(exportsCopia);
  return saida;
}

module.exports = { medir, sondar, serializarNext };
if (require.main === module) {
  medir().then((s) => {
    const linhas = [];
    linhas.push(`sha256 ${JSON.stringify(s.sha256)}`);
    const chaves = Object.keys(s.sondas.copia);
    linhas.push("| sonda | congelado | copia |", "|---|---|---|");
    for (const k of chaves) linhas.push(`| ${k} | ${s.sondas.congelado[k]} | ${s.sondas.copia[k]} |`);
    linhas.push(`S12 NEXT identico: ${s.next_identico} (sha256 congelado ${s.next_sha256.congelado}, copia ${s.next_sha256.copia})`);
    for (const lado of ["congelado", "copia"]) linhas.push(`S13 ${lado}: manda_critico_praticar=${s.regra[lado].manda_critico_praticar} integrador_pratica_falhou=${s.regra[lado].integrador_pratica_falhou}`);
    linhas.push(`montar-contexto exports identicos: ${s.montar_exports_identicos}`);
    process.stdout.write(linhas.join("\n") + "\n");
  }).catch((e) => { process.stderr.write(`[${e.code || "ERRO"}] ${e.stack}\n`); process.exitCode = 1; });
}
