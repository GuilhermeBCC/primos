#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.auditar-caminhos-vinculo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, rodada 2 (conserto de `RC-T-167`). Este script existe por causa de um DEFEITO DA
// PROPRIA ENTREGA, achado por `agente-1` e confirmado por `agente-3`: o caminho D — "linha de
// tabela do `.log.md` que contem `em_tarefa` e algum `T-NNN`" — aceita MENCAO como se fosse
// ORIGEM, e por isso produziu um vinculo falso (`OP-651 -> T-159`).
//
// Duas coisas sao medidas aqui, e as duas defendem a mesma conclusao: o caminho novo que fica
// e `B2`, sozinho.
//
//   1. VARREDURA DE B2 SOBRE O ACERVO INTEIRO. Onde `RE_B2` casa, quantas vezes ele vai alem
//      do caminho B do gerador, e em que secao do documento cada casamento cai. Se a
//      tolerancia de grifo fosse permissiva, apareceria casamento em prosa, fora da
//      `## Decisao`. A varredura mede isso em vez de supor.
//   2. AUDITORIA DO CAMINHO D, QUE FOI DESCARTADO. D nao entra em vinculo nenhum deste
//      instrumento; ele e reaplicado aqui, isolado, so para medir o saldo dele — quantos
//      vinculos verdadeiros acrescentou e quantos falsos. O numero e o que justifica a
//      retirada, entao ele fica publicado em vez de apagado.
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/auditar-caminhos-vinculo.js`
// Somente-leitura: nao escreve arquivo nenhum, nao transiciona nada.

const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const base = require(path.join(__dirname, "medir-orfas.js"));
const v2 = require(path.join(__dirname, "medir-orfas-v2.js"));

// A REGRA DESCARTADA, reproduzida aqui verbatim como estava em `medir-orfas-v2.js` na rodada 1.
// Ela NAO e chamada por nenhum caminho de vinculo: so pelo auditor abaixo.
function regraDescartadaD(op) {
  const alvos = new Set();
  for (const linha of String(op.log).split(/\r?\n/)) {
    if (!linha.trim().startsWith("|")) continue;
    if (!/em_tarefa/.test(linha)) continue;
    for (const m of linha.matchAll(/\bT-\d{3,}\b/g)) alvos.add(m[0]);
  }
  return alvos;
}

// Em que secao (`## ...`) do documento cai um deslocamento de caractere.
function secaoDoIndice(texto, indice) {
  let secao = "(antes do primeiro cabecalho)";
  let linha = 1;
  let pos = 0;
  for (const bruta of String(texto).split(/\n/)) {
    const fim = pos + bruta.length;
    if (pos > indice) break;
    const cab = bruta.match(/^#{1,6}\s+(.*)$/);
    if (cab) secao = cab[1].trim();
    if (indice >= pos && indice <= fim) return { secao, linha };
    pos = fim + 1;
    linha += 1;
  }
  return { secao, linha: null };
}

function main() {
  const t0 = Date.now();
  const ops = base.lerOportunidades();
  const { mapa: tarefas } = base.lerTarefas();
  const A = base.caminhoA(tarefas);

  // ---- 1. varredura de B2 sobre os documentos do acervo inteiro ----------------------------
  const casamentos = [];
  for (const op of ops) {
    const b = base.caminhoB(op);
    for (const m of String(op.corpo).matchAll(new RegExp(v2.RE_B2.source, "g"))) {
      const onde = secaoDoIndice(op.corpo, m.index);
      casamentos.push({
        op: op.id,
        arquivo: op.arquivo,
        onde: "corpo",
        linha: onde.linha,
        secao: onde.secao,
        texto: m[0].replace(/\s+/g, " ").trim(),
        alvo: m[1],
        alvo_existe: tarefas.has(m[1]),
        alem_do_caminho_B: !b.has(m[1]),
      });
    }
    for (const m of String(op.log).matchAll(new RegExp(v2.RE_B2.source, "g"))) {
      const onde = secaoDoIndice(op.log, m.index);
      casamentos.push({
        op: op.id,
        arquivo: op.arquivo.replace(/\.md$/, ".log.md"),
        onde: "log",
        linha: onde.linha,
        secao: onde.secao,
        texto: m[0].replace(/\s+/g, " ").trim(),
        alvo: m[1],
        alvo_existe: tarefas.has(m[1]),
        alem_do_caminho_B: !b.has(m[1]),
      });
    }
  }
  const alemDeB = casamentos.filter((c) => c.alem_do_caminho_B);
  const secoes = {};
  for (const c of alemDeB) secoes[c.secao] = (secoes[c.secao] || 0) + 1;

  // ---- 2. auditoria do caminho D, descartado ----------------------------------------------
  const auditoriaD = [];
  let recuperadasSoPorD = 0;
  for (const op of ops) {
    if (op.estado !== "em_tarefa" && op.estado !== "encerrada") continue;
    const a = A.get(op.id) || new Set();
    const b = base.caminhoB(op);
    const b2 = v2.caminhoB2(op);
    const d = regraDescartadaD(op);
    const conhecidasSemD = [...new Set([...a, ...b, ...b2])].filter((t) => tarefas.has(t));
    const extra = [...d].filter((t) => !a.has(t) && !b.has(t) && !b2.has(t) && tarefas.has(t)).sort();
    // O unico credito possivel de D: a OP nao tinha vinculo nenhum e D deu o primeiro.
    if (conhecidasSemD.length === 0 && extra.length > 0) recuperadasSoPorD += 1;
    if (!extra.length) continue;
    const linhas = String(op.log).split(/\r?\n/)
      .filter((l) => l.trim().startsWith("|") && /em_tarefa/.test(l) && extra.some((t) => l.includes(t)))
      .map((l) => l.slice(0, 200));
    auditoriaD.push({
      op: op.id,
      estado: op.estado,
      ja_tinha_vinculo_sem_D: conhecidasSemD.sort(),
      extra_por_D: extra,
      linhas_do_log: linhas,
    });
  }

  // ---- 3. o instrumento que FICA: A, B e B2, sem D -----------------------------------------
  const semD = v2.medirVinculo({ ops, tarefas, A });

  const saida = {
    medido_em: new Date().toISOString(),
    duracao_ms: Date.now() - t0,
    medidor: "research/tarefas/T-167/outbox/codigo/auditar-caminhos-vinculo.js (agente-2, T-167, rodada 2)",
    por_que_existe: "RC-T-167: o caminho D produziu vinculo falso; este auditor mede o saldo dele e defende B2 por varredura.",
    varredura_B2_no_acervo: {
      regex: v2.RE_B2.source,
      documentos_lidos: ops.length,
      casamentos_totais: casamentos.length,
      casamentos_alem_do_caminho_B: alemDeB.length,
      por_secao: secoes,
      alvo_inexistente_entre_os_alem_de_B: alemDeB.filter((c) => !c.alvo_existe).length,
      detalhe_alem_de_B: alemDeB,
    },
    caminho_D_descartado: {
      regra: "linha de tabela do .log.md que contem `em_tarefa` e algum T-NNN",
      escopo_auditado: "oportunidades em_tarefa e encerrada",
      ops_em_que_D_foi_o_UNICO_vinculo: recuperadasSoPorD,
      ops_com_extra_por_D: auditoriaD.length,
      itens: auditoriaD,
    },
    instrumento_sem_D: semD,
  };
  console.log(JSON.stringify(saida, null, 2));
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { main, regraDescartadaD };
