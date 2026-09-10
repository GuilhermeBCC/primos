#!/usr/bin/env node
// fracao_por_escala.js — T-092
//
// Le divergencias.csv produzido por divergencia_ap_escala.cpp em p <= 10^7 e recorta a
// MESMA fracao do criterio de morte (DIVERGEM / primos processados) em cortes intermediarios.
// Nao mede nada novo: e aritmetica sobre a tabela que a execucao ja produziu, feita para
// mostrar se a fracao chega a 0,084428 por uma subida suave ou por um salto.
//
// Ground truth no proprio output (papel agente-cientifico, secao 3): pi(10^4), pi(10^5),
// pi(10^6) e pi(10^7) do crivo deste script sao conferidos contra a tabela.
//
// uso: node fracao_por_escala.js <caminho de divergencias.csv>

"use strict";
const fs = require("node:fs");

const MAXP = 10000000;
const CSV = process.argv[2];
if (!CSV) { console.error("uso: node fracao_por_escala.js <divergencias.csv>"); process.exit(2); }

// ---- crivo proprio, e a conferencia contra tabela conhecida ----
const comp = new Uint8Array(MAXP + 1);
for (let i = 2; i * i <= MAXP; i++) if (!comp[i]) for (let j = i * i; j <= MAXP; j += i) comp[j] = 1;

const CORTES = [100000, 200000, 500000, 1000000, 2000000, 3000000, 5000000, 7000000, 10000000];
const piAte = new Map(CORTES.map((c) => [c, 0]));
let pi4 = 0, pi5 = 0, pi6 = 0, pi7 = 0;
for (let i = 2; i <= MAXP; i++) {
  if (comp[i]) continue;
  if (i <= 10000) pi4++;
  if (i <= 100000) pi5++;
  if (i <= 1000000) pi6++;
  pi7++;
  for (const c of CORTES) if (i <= c) piAte.set(c, piAte.get(c) + 1);
}

console.log("-- Fase 0: verificacao contra tabela conhecida --");
const GT = [["pi(10^4)", pi4, 1229], ["pi(10^5)", pi5, 9592], ["pi(10^6)", pi6, 78498], ["pi(10^7)", pi7, 664579]];
let falhou = 0;
for (const [nome, obtido, tabelado] of GT) {
  const ok = obtido === tabelado;
  if (!ok) falhou++;
  console.log(`   ${nome.padEnd(10)} obtido ${String(obtido).padEnd(9)} tabelado ${String(tabelado).padEnd(9)} ${ok ? "OK" : "FALHOU"}`);
}
if (falhou) { console.log("\n   GROUND TRUTH FALHOU - nenhum resultado deste script vale. Abortando."); process.exit(1); }
console.log(`   crivo conferido. ${pi7} primos em [2,${MAXP}]\n`);

// ---- os primos divergentes, lidos da tabela produzida pela execucao ----
const linhas = fs.readFileSync(CSV, "utf8").split(/\r?\n/).filter((l) => l.length > 0);
const cabecalho = linhas.shift();
if (!cabecalho.startsWith("p,ap_fast,")) { console.error("cabecalho inesperado em " + CSV); process.exit(1); }
const divergentes = linhas.map((l) => Number(l.slice(0, l.indexOf(","))));
console.log(`-- fracao de divergencia por corte, sobre ${divergentes.length} linhas de ${CSV} --`);
console.log(`   (a fracao e DIVERGEM / primos processados, a MESMA grandeza do criterio de morte)\n`);
console.log(`   ${"corte".padEnd(12)} ${"pi(corte)".padStart(10)} ${"DIVERGEM".padStart(9)} ${"fracao".padStart(9)}   ${"dif p/ 0,083951".padStart(16)}`);
const BASE = 6590 / 78498; // T-091, p <= 10^6
for (const c of CORTES) {
  const n = divergentes.filter((p) => p <= c).length;
  const pi = piAte.get(c);
  const f = n / pi;
  console.log(`   ${String(c).padEnd(12)} ${String(pi).padStart(10)} ${String(n).padStart(9)} ${f.toFixed(6).padStart(9)}   ${(f - BASE >= 0 ? "+" : "") + (f - BASE).toFixed(6).padStart(15)}`);
}
console.log(`\n   base de T-091 (p <= 10^6): 6590/78498 = ${BASE.toFixed(6)}`);
console.log(`   tolerancia do criterio de morte: 0.010000`);
