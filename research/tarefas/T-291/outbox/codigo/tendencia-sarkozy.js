#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-291.codigo.tendencia-sarkozy
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// executor: cientista-t291
// comando: node tendencia-sarkozy.js ../tabelas/sarkozy-conferencia.saida.txt
//
// EXPLORATORIO, escrito DEPOIS de ver a saida de sarkozy-conferencia.js (nao e pre-registrado;
// nao altera o criterio daquele script). Le a tabela "Leitura A" e calcula o expoente de
// decaimento do erro relativo |S_sq/sqrt(n) / ((sqrt2-2) zeta(1/2)) - 1| entre escalas
// consecutivas, comparando com o expoente -1/6 por decada em N que a heuristica de T-288
// (parcelas i>=3, ordem N^(-1/6)) preve. N cresce 100x por escala (n0 em passos de 100).
"use strict";

function principal() {
const fs = require("fs");
const txt = fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/);
const i0 = txt.findIndex((l) => l.startsWith("escala_n0;A:"));
const dados = [];
for (let i = i0 + 1; i < txt.length && /^\d/.test(txt[i]); i += 1) {
  const c = txt[i].split(";"); dados.push({ n0: Number(c[0]), erro: Math.abs(parseFloat(c[2])) / 100 });
}
console.log("escala n0; |erro rel| leitura A; razao com a escala anterior; expoente (log10 razao / log10 100) em N");
for (let i = 0; i < dados.length; i += 1) {
  const r = i ? dados[i].erro / dados[i - 1].erro : NaN;
  console.log([dados[i].n0.toExponential(0), dados[i].erro.toFixed(5), i ? r.toFixed(3) : "-", i ? (Math.log10(r) / 2).toFixed(3) : "-"].join(";"));
}
const k = dados.length;
const slope = Math.log10(dados[k - 1].erro / dados[0].erro) / (2 * (k - 1));
console.log(`expoente medio em N (primeira a ultima escala): ${slope.toFixed(3)}; referencia heuristica -1/6 = ${(-1 / 6).toFixed(3)}`);
console.log("leitura: a magnitude do erro cai monotonicamente em 5 escalas; o expoente observado e so descritivo (5 pontos, 20 amostras por ponto).");
}

if (require.main === module) principal();
module.exports = { principal };
