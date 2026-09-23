#!/usr/bin/env node
"use strict";
// research-meta
// id: T-185.codigo.conferir-rota-texto
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-23
//
// Segunda rota para a remocao: apaga a linha k no TEXTO da cadeia congelada e reparseia com o
// mesmo split do carregador do instrumento, sem passar por semLinha(). Confere, para as linhas
// dadas em argv, os 50 vereditos (governante) contra remocoes.csv de contar-remocoes-evento.js.
const fs = require("node:fs");
const path = require("node:path");
const I = require(path.join(__dirname, "medir-empates-desempate.js"));
const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const txt = fs.readFileSync(path.join(BUNDLE, "arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv"), "utf8").trim().split("\n");
function parse(ls) {
  const porId = new Map();
  for (const l of ls) {
    const [id, at, destino] = l.trim().split(",");
    if (!porId.has(id)) porId.set(id, { id, eventos: [] });
    porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  return [...porId.values()];
}
const pos = (p, campo) => p.res.filter((r) => {
  const w = r.m[campo]; if (w === null) return false;
  if (I.GRADE_W.every((x) => !r.m.porW[x].c1)) return false;
  return !r.m.porW[w].c1;
}).map((r) => r.nome);
function main(ks) {
const base = I.passagem(parse(txt), 10, 10);
const bA = pos(base, "argmaxA"); const bQ = pos(base, "argmaxQ");
const csv = fs.readFileSync(path.resolve(__dirname, "..", "tabelas", "remocoes.csv"), "utf8").trim().split("\n").slice(1).map((l) => l.split(","));
let ok = 0; let dif = 0;
for (const k of ks) {
  const p = I.passagem(parse(txt.filter((_, i) => i !== k - 1)), 10, 10);
  const A = pos(p, "argmaxA"); const Q = pos(p, "argmaxQ");
  const inv = (b, n) => [...b.filter((x) => !n.includes(x)).map((g) => `${g}-`), ...n.filter((x) => !b.includes(x)).map((g) => `${g}+`)].join(" ");
  const row = csv.find((r) => Number(r[0]) === k);
  const iguais = inv(bA, A) === row[11] && inv(bQ, Q) === row[12];
  if (iguais) ok += 1; else dif += 1;
  console.log(`linha ${k}: rota texto A[${inv(bA, A)}] Q[${inv(bQ, Q)}] | remocoes.csv A[${row[11]}] Q[${row[12]}] — ${iguais ? "IGUAL" : "DIVERGE"}`);
}
console.log(`rota texto x remocoes.csv: ${ok} iguais, ${dif} divergentes`);
}

module.exports = { parse, pos, main };

if (require.main === module) main(process.argv.slice(2).map(Number));
