#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-221.medir
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-221 (agente-1). Roda `medirNaoAplicado` congelado (arvore --base) e candidato (arvore
// --cand) sobre o MESMO conjunto de oportunidades e tarefas do acervo vivo (--viva), lido UMA
// vez, sem escrita, no mesmo instante. Confere P2 (mesmos ids e total), P3 (todo item mudado
// tem carimbo != citacao) e P4 (tarefa nomeada == ultimo carimbo da `## Decisão`), esta
// ultima com extracao PROPRIA da secao, sem usar o modulo de T-191 nem o candidato.
//
// Uso: node medir-t221.js --base=<copia sem candidato> --cand=<copia com candidato>
//        --viva=<raiz viva> [--saida=<arquivo.json>]

const fs = require("node:fs");
const path = require("node:path");

// Copia literal da fonte de RE_B2 (T-167/T-172/T-191), mantida aqui para a conferencia de P4
// nao depender do codigo sob teste.
const RE_CONF = /(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_`\s]{0,6}(T-\d{3,})/g;

function decisaoPropria(texto) {
  const linhas = String(texto).replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let dentro = false;
  for (const l of linhas) {
    if (/^## /.test(l)) { const n = l.slice(3).trim().normalize("NFC").toLowerCase(); dentro = n === "decisão" || n === "decisao"; continue; }
    if (dentro) out.push(l);
  }
  return out.join("\n");
}

function carimbosProprios(arquivo) {
  return [...decisaoPropria(fs.readFileSync(arquivo, "utf8")).matchAll(new RegExp(RE_CONF.source, RE_CONF.flags))].map((m) => m[1]);
}

function ler(viva, base) {
  const { listMarkdownFiles, parseMarkdownFile } = require(path.join(base, "research", "ferramentas", "metadata.js"));
  const { listTasks } = require(path.join(base, "research", "ferramentas", "tarefas.js"));
  const oportunidades = [];
  const dirOP = path.join(viva, "research", "oportunidades");
  // Mesma montagem de retrospectiva.js l.530-538, mais `arquivo` (regra 1 do pre-registro).
  for (const a of listMarkdownFiles(dirOP)) {
    if (a.endsWith(".log.md")) continue;
    try {
      const m = parseMarkdownFile(a).metadata || {};
      if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), tipo: String(m.tipo || ""), classe: m.classe_defeito ? String(m.classe_defeito) : null, destino: m.destino ? String(m.destino) : "tarefa", criado_em: m.criado_em ? String(m.criado_em) : null, origem: m.origem ? String(m.origem) : "", arquivo: a });
    } catch { /* igual ao consumidor */ }
  }
  const rootTarefas = path.join(viva, "research", "tarefas");
  const tarefas = listTasks(rootTarefas);
  return { oportunidades, rootTarefas, tarefas };
}

function medir({ base, cand, viva }) {
  const agora = Date.now();
  const { oportunidades, rootTarefas, tarefas } = ler(viva, base);
  const velho = require(path.join(base, "research", "ferramentas", "retrospectiva.js")).medirNaoAplicado;
  const novo = require(path.join(cand, "research", "ferramentas", "retrospectiva.js")).medirNaoAplicado;
  // O congelado recebe os objetos SEM `arquivo`, como `medir` congelado os monta.
  const semArquivo = oportunidades.map(({ arquivo, ...resto }) => resto);
  const A = velho(semArquivo, rootTarefas, tarefas, agora);
  const B = novo(oportunidades, rootTarefas, tarefas, agora);
  const arqDe = new Map(oportunidades.map((o) => [o.id, o.arquivo]));
  const idsA = A.itens.map((i) => i.id);
  const idsB = B.itens.map((i) => i.id);
  const p2 = A.total_marcadas === B.total_marcadas && JSON.stringify(idsA) === JSON.stringify(idsB);
  const tarefaNomeada = (s) => (String(s).match(/T-\d{3,}/) || [null])[0];
  const itens = B.itens.map((b, k) => {
    const a = A.itens[k];
    const car = arqDe.has(b.id) ? carimbosProprios(arqDe.get(b.id)) : [];
    const ultimo = car.length ? car[car.length - 1] : null;
    const nomeadaB = tarefaNomeada(b.situacao);
    const nomeadaA = tarefaNomeada(a.situacao);
    const mudou = a.situacao !== b.situacao;
    return {
      id: b.id, estado: b.estado, idade_dias: b.idade_dias, vinculo: b.vinculo,
      carimbos_decisao: car, tarefa_citacao_antes: nomeadaA, tarefa_candidato: nomeadaB,
      mudou, situacao_antes: a.situacao, situacao_depois: b.situacao,
      p3: mudou ? (ultimo !== nomeadaA) : null,
      // P4 so se aplica a item cuja situacao nomeia tarefa (estados em_tarefa/sem_desfecho).
      p4: ultimo && (b.estado === "em_tarefa" || b.estado === "sem_desfecho") ? nomeadaB === ultimo : null,
    };
  });
  const mudados = itens.filter((i) => i.mudou);
  return {
    instante: new Date(agora).toISOString(),
    oportunidades_lidas: oportunidades.length,
    tarefas_lidas: tarefas.length,
    total_marcadas: { antes: A.total_marcadas, depois: B.total_marcadas },
    itens: { antes: A.itens.length, depois: B.itens.length },
    por_estado: itens.reduce((acc, i) => ((acc[i.estado] = (acc[i.estado] || 0) + 1), acc), {}),
    p2_mesmos_ids_e_total: p2,
    com_carimbo_decisao: itens.filter((i) => i.carimbos_decisao.length).length,
    com_mais_de_um_carimbo: itens.filter((i) => i.carimbos_decisao.length > 1).map((i) => ({ id: i.id, carimbos: i.carimbos_decisao })),
    por_vinculo: itens.reduce((acc, i) => ((acc[String(i.vinculo)] = (acc[String(i.vinculo)] || 0) + 1), acc), {}),
    mudaram: mudados.length,
    p3_falhas: mudados.filter((i) => i.p3 === false).map((i) => i.id),
    p4_avaliados: itens.filter((i) => i.p4 !== null).length,
    p4_falhas: itens.filter((i) => i.p4 === false).map((i) => i.id),
    mudados,
    itens_todos: itens,
  };
}

function main(argv = process.argv.slice(2)) {
  const arg = (k) => (argv.find((a) => a.startsWith(`--${k}=`)) || "").slice(k.length + 3) || null;
  const base = arg("base"), cand = arg("cand"), viva = arg("viva");
  if (!base || !cand || !viva) { process.stderr.write("uso: --base= --cand= --viva= [--saida=]\n"); return 2; }
  const r = medir({ base: path.resolve(base), cand: path.resolve(cand), viva: path.resolve(viva) });
  const json = `${JSON.stringify(r, null, 2)}\n`;
  const saida = arg("saida");
  if (saida) fs.writeFileSync(saida, json, "utf8");
  const { mudados, itens_todos, ...resumo } = r;
  process.stdout.write(`${JSON.stringify(resumo, null, 2)}\n`);
  return r.p2_mesmos_ids_e_total && !r.p4_falhas.length && !r.p3_falhas.length ? 0 : 1;
}

if (require.main === module) process.exitCode = main();
module.exports = { RE_CONF, decisaoPropria, carimbosProprios, ler, medir, main };
