#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-191.explorar-t191
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-191, analise EXPLORATORIA (agente-4), escrita DEPOIS de ver a medicao pre-registrada de
// medir-t191.js — nao e pre-registrada e nao sustenta o estado de execucao. Existe porque a
// medicao mostrou um vinculo falso que o recorte "Decisao + .log.md" mantem (OP-752 -> T-050,
// vindo do .log.md), e a pergunta seguinte e de onde vem cada par do modo "decisao":
//   (1) pares do modo "decisao" que vem SO do .log.md (sem casamento na secao Decisao), com a
//       linha do historico que os produz;
//   (2) formas do trecho casado dentro da secao Decisao, e quantas linhas casadas citam outra
//       OP (sinal de citacao em vez de carimbo proprio).
// Somente leitura. Rodar: node research/tarefas/T-191/outbox/codigo/explorar-t191.js [--gravar]
//   --gravar escreve outbox/tabelas/exploracao-t191.json

const fs = require("node:fs");
const path = require("node:path");
const v = require("./vinculo-oportunidade-tarefa.js");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const PASTA = path.resolve(__dirname, "..", "..");

function casar(texto) {
  return new Set([...String(texto || "").matchAll(new RegExp(v.RE_B2.source, "g"))].map((m) => m[1]));
}

function explorar(raiz = RAIZ) {
  const ops = v.lerOportunidades(raiz);
  const soLog = [];
  const formas = {};
  let casamentosDecisao = 0;
  const citamOutraOP = [];
  for (const o of ops) {
    const decisao = v.secaoDecisao(o.texto);
    const naDecisao = casar(decisao);
    for (const t of casar(o.log)) {
      if (naDecisao.has(t)) continue;
      const linhas = o.log.replace(/\r\n?/g, "\n").split("\n").filter((l) => l.includes(t) && new RegExp(v.RE_B2.source).test(l));
      soLog.push({ par: `${o.id} -> ${t}`, estado: o.estado, linhas_do_log: linhas.map((l) => l.trim().slice(0, 400)) });
    }
    for (const linha of decisao.split("\n")) {
      for (const m of linha.matchAll(new RegExp(v.RE_B2.source, "g"))) {
        casamentosDecisao += 1;
        const forma = m[0].replace(/T-\d+/, "T-NNN");
        formas[forma] = (formas[forma] || 0) + 1;
        const outras = (linha.match(/OP-\d+/g) || []).filter((x) => x !== o.id);
        if (outras.length) citamOutraOP.push({ par: `${o.id} -> ${m[1]}`, outras, linha: linha.trim().slice(0, 300) });
      }
    }
  }
  return {
    medido_em: new Date().toISOString(),
    medidor: "research/tarefas/T-191/outbox/codigo/explorar-t191.js (agente-4, T-191, exploratorio, pos-medicao)",
    oportunidades_md_lidas: ops.length,
    pares_decisao_so_do_log: soLog,
    casamentos_na_secao_decisao: casamentosDecisao,
    formas_na_secao_decisao: formas,
    linhas_da_decisao_que_citam_outra_op: citamOutraOP,
  };
}

function main(argv = process.argv.slice(2)) {
  const r = explorar();
  const json = `${JSON.stringify(r, null, 2)}\n`;
  if (argv.includes("--gravar")) {
    const destino = path.join(PASTA, "outbox", "tabelas", "exploracao-t191.json");
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, json, "utf8");
  }
  process.stdout.write(json);
  return 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { explorar, main };
