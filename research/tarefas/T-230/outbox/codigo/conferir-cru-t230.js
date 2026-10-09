#!/usr/bin/env node
// research-meta
// id: T-230-conferir-cru
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// Oraculo cru, independente de `normalizar`, para os hits de termo com comparador da consulta 2:
// procura na linha CRUA `σ` ou `\sigma` seguido (espacos e `$` opcionais) de um comparador e de `1/2`
// (ou `\frac{1}{2}`). Classifica cada hit que SOBRA e cada hit PERDIDO pelo comparador encontrado.
//   node conferir-cru-t230.js <regressao-consulta2.json> <saida.json>
"use strict";
const fs = require("node:fs");

const PADRAO = /(?:σ|\\sigma)\s*\$?\s*(>=|<=|!=|>|<|=|≥|≤|≠|\\geq?|\\leq?|\\neq?)\s*\$?\s*(?:1\/2|\\frac\s*\{\s*1\s*\}\s*\{\s*2\s*\}|\\tfrac12|\\frac12)/g;

function comparadoresCrus(trecho) { return [...trecho.matchAll(PADRAO)].map((m) => m[1]); }

function conferir(r) {
  const comComparador = new Set(r.consultas.filter((q) => /[<>=≤≥≠]/.test(q.efetiva_candidato)).map((q) => q.original));
  const sobram = r.hits_candidato_de_termo_com_comparador.map((h) => ({ termo: h.termo, arquivo: h.arquivo, linha: h.linha, comparadores_crus: comparadoresCrus(h.trecho) }));
  const perdidos = r.perdidos.filter((h) => comComparador.has(h.termo)).map((h) => ({ termo: h.termo, arquivo: h.arquivo, linha: h.linha, comparadores_crus: comparadoresCrus(h.trecho) }));
  const sobramComMaior = sobram.filter((h) => h.comparadores_crus.includes(">")).length;
  const perdidosComMaior = perdidos.filter((h) => h.comparadores_crus.includes(">")).length;
  return { padrao: PADRAO.source, sobram: sobram.length, sobram_com_maior_cru: sobramComMaior, perdidos: perdidos.length, perdidos_com_maior_cru: perdidosComMaior, detalhe: { sobram, perdidos } };
}

if (require.main === module) {
  const [entrada, saida] = process.argv.slice(2);
  const out = conferir(JSON.parse(fs.readFileSync(entrada, "utf8")));
  fs.writeFileSync(saida, `${JSON.stringify(out, null, 1)}\n`);
  process.stdout.write(`sobram ${out.sobram} (com '>' cru: ${out.sobram_com_maior_cru}); perdidos ${out.perdidos} (com '>' cru: ${out.perdidos_com_maior_cru})\n`);
  for (const h of out.detalhe.perdidos) process.stdout.write(`PERDIDO ${h.termo} ${h.arquivo}:${h.linha} crus=${JSON.stringify(h.comparadores_crus)}\n`);
  for (const h of out.detalhe.sobram) if (!h.comparadores_crus.includes(">")) process.stdout.write(`SOBRA-SEM-MAIOR ${h.termo} ${h.arquivo}:${h.linha} crus=${JSON.stringify(h.comparadores_crus)}\n`);
}

module.exports = { conferir, comparadoresCrus, PADRAO };
