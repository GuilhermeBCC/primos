#!/usr/bin/env node
// research-meta
// id: T-230-resumir-varredura
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// Resume regressao-varredura.json (saida de medir-t230.js varredura) em tabela Markdown:
// contagem por termo antes/depois e cada hit perdido com o trecho cru (ate 160 caracteres) e
// a linha normalizada pelo candidato, para leitura humana de cada perda.
//   node resumir-varredura-t230.js <regressao-varredura.json | regressao-consulta2.json> <saida.txt>
"use strict";
const fs = require("node:fs");

function resumir(r) {
  const linhas = [`# T-230 — ${{ consulta2: "consulta 2 de T-225", lista: "lista de termos sobre as raizes da consulta 2 de T-225", varredura: "varredura ampla de fontes-legadas/" }[r.modo] || r.modo}: congelado x candidato`, "",
    `Arquivos varridos: ${r.arquivos_varridos.congelado} (congelado) / ${r.arquivos_varridos.candidato} (candidato); nao UTF-8: ${(r.nao_utf8 || []).length}.`,
    `Hits: ${r.total_hits.congelado} -> ${r.total_hits.candidato}; perdidos ${r.perdidos.length} ${JSON.stringify(r.perdidos_por_classe)}; ganhos ${r.ganhos.length}.`, "",
    "## Termos cuja contagem mudou", "", "| termo | efetiva congelado | efetiva candidato | hits congelado | hits candidato |", "|---|---|---|---|---|"];
  for (const q of r.consultas) {
    const a = r.por_termo.congelado[q.original], b = r.por_termo.candidato[q.original];
    if (a !== b || q.efetiva_congelado !== q.efetiva_candidato) linhas.push(`| \`${q.original}\` | \`${q.efetiva_congelado}\` | \`${q.efetiva_candidato}\` | ${a} | ${b} |`);
  }
  linhas.push("", "## Hits perdidos", "", "| termo | classe | arquivo:linha | trecho cru (160) | linha normalizada pelo candidato (160) |", "|---|---|---|---|---|");
  const esc = (s) => String(s).slice(0, 160).replace(/\|/g, "\\|").replace(/`/g, "'");
  for (const h of r.perdidos) linhas.push(`| \`${h.termo}\` | ${h.classe} | ${h.arquivo}:${h.linha} | ${esc(h.trecho)} | ${esc(h.linha_normalizada_candidato)} |`);
  return `${linhas.join("\n")}\n`;
}

if (require.main === module) {
  const [entrada, saida] = process.argv.slice(2);
  fs.writeFileSync(saida, resumir(JSON.parse(fs.readFileSync(entrada, "utf8"))));
}

module.exports = { resumir };
