#!/usr/bin/env node
// research-meta
// id: T-230-medir-regressao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// Regressao de T-230 (OP-880): roda a versao congelada e a candidata de portao-precedencia.js
// sobre a MESMA entrada, no mesmo processo, e lista todo hit que some ou aparece.
//   node medir-t230.js consulta2 <congelado.js> <candidato.js> <raizes.txt> <saida.json>
//   node medir-t230.js varredura <congelado.js> <candidato.js> <termos.txt> <saida.json>
//   node medir-t230.js lista <congelado.js> <candidato.js> <termos.txt> <saida.json> <raizes.txt>
// consulta2: termos da consulta 2 de T-225 (fontes-t225/portao/COMANDOS.md), raizes do arquivo.
// varredura: universo = todo .md/.txt/.tex UTF-8 estrito de fontes-legadas/ (regra de
// T-216/outbox/codigo/varredura.js), termos do arquivo (um por linha).
// Raiz do projeto: 5 niveis acima deste arquivo (research/tarefas/T-230/outbox/codigo).
// Classificacao de hit perdido (pre-registrada no item 7 da montagem): "atravessa comparador"
// se, apagando os tokens de comparador da linha normalizada pelo candidato, o termo volta a
// casar por fronteira de token; senao "NAO EXPLICADA".
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { TextDecoder } = require("node:util");

const ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const TERMOS_CONSULTA2 = ["Jacobsthal", "zero-free", "zero livre", "livre de zeros", "7/8", "Chowla", "Liouville", "Poisson-Dirichlet", "Dickman", "Pomerance", "Landau-Siegel", "σ > 1/2", "\\sigma > 1/2", "quasi-Riemann", "Vinogradov", "Korobov"];
const COMPARADOR = /^[<>=≤≥≠≮≯≰≱]$/;
// Pos-OP-896: classe do termo pela consulta publicada pelo candidato (campo `casamento`, quando existe).

function universoLegado(root = ROOT) {
  const arquivos = [], naoUtf8 = [];
  (function visitar(rel) {
    const abs = path.join(root, rel), st = fs.lstatSync(abs);
    if (st.isSymbolicLink()) return;
    if (st.isDirectory()) { for (const n of fs.readdirSync(abs).sort()) visitar(path.posix.join(rel, n)); return; }
    if (!st.isFile() || !/\.(md|txt|tex)$/i.test(rel)) return;
    try { new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(abs)); arquivos.push(rel); } catch { naoUtf8.push(rel); }
  })("fontes-legadas");
  return { arquivos, naoUtf8 };
}

const chave = (h) => `${h.termo}\u0000${h.arquivo}\u0000${h.linha}`;
const porTermo = (termos, hits) => { const o = Object.fromEntries(termos.map((t) => [t, 0])); for (const h of hits) o[h.termo] += 1; return o; };

function comparar(congelado, candidato, termos, raizes, root = ROOT) {
  const A = require(path.resolve(congelado)), B = require(path.resolve(candidato));
  const ra = A.buscar({ termos, raizes, maxHits: Infinity, projectRoot: root });
  const rb = B.buscar({ termos, raizes, maxHits: Infinity, projectRoot: root });
  const ka = new Map(ra.hits.map((h) => [chave(h), h])), kb = new Map(rb.hits.map((h) => [chave(h), h]));
  const efetivaB = Object.fromEntries(rb.consultas.map((q) => [q.original, q.efetiva]));
  const perdidos = [...ka.entries()].filter(([k]) => !kb.has(k)).map(([, h]) => {
    const linhaB = B.normalizar(h.trecho);
    const semComparador = linhaB.split(" ").filter((t) => !COMPARADOR.test(t)).join(" ");
    const termoTemComparador = efetivaB[h.termo].split(" ").some((t) => COMPARADOR.test(t));
    const classe = termoTemComparador ? "termo com comparador" : (` ${semComparador} `.includes(` ${efetivaB[h.termo]} `) ? "atravessa comparador" : "NAO EXPLICADA");
    return { ...h, classe, linha_normalizada_candidato: linhaB };
  });
  const ganhos = [...kb.entries()].filter(([k]) => !ka.has(k)).map(([, h]) => h);
  const sobram = rb.hits.filter((h) => efetivaB[h.termo].split(" ").some((t) => COMPARADOR.test(t)));
  return {
    raiz: root, termos, arquivos_varridos: { congelado: ra.arquivos_varridos, candidato: rb.arquivos_varridos },
    consultas: termos.map((t, i) => ({ original: t, efetiva_congelado: ra.consultas[i].efetiva, efetiva_candidato: rb.consultas[i].efetiva })),
    total_hits: { congelado: ra.total_hits, candidato: rb.total_hits },
    por_termo: { congelado: porTermo(termos, ra.hits), candidato: porTermo(termos, rb.hits) },
    perdidos_por_classe: perdidos.reduce((o, h) => ({ ...o, [h.classe]: (o[h.classe] || 0) + 1 }), {}),
    perdidos, ganhos, hits_candidato_de_termo_com_comparador: sobram,
  };
}

function main(argv = process.argv.slice(2)) {
  const [modo, congelado, candidato, lista, saida] = argv;
  let r;
  if (modo === "consulta2") {
    const raizes = [...fs.readFileSync(lista, "utf8").matchAll(/--em\s+(\S+)/g)].map((m) => m[1]);
    r = { modo, raizes, ...comparar(congelado, candidato, TERMOS_CONSULTA2, raizes) };
  } else if (modo === "lista") {
    // RC-T-230 achado 1: termos (um por linha em <lista>) sobre as raizes da consulta 2 de T-225;
    // o 6o argumento e o arquivo de raizes.
    const termos = fs.readFileSync(lista, "utf8").split(/\r?\n/).filter((l) => l.length);
    const raizes = [...fs.readFileSync(argv[5], "utf8").matchAll(/--em\s+(\S+)/g)].map((m) => m[1]);
    r = { modo, raizes, ...comparar(congelado, candidato, termos, raizes) };
  } else if (modo === "varredura") {
    const termos = fs.readFileSync(lista, "utf8").split(/\r?\n/).filter((l) => l.length);
    const { arquivos, naoUtf8 } = universoLegado();
    r = { modo, nao_utf8: naoUtf8, ...comparar(congelado, candidato, termos, arquivos) };
  } else throw new Error("uso: medir-t230.js consulta2|varredura|lista <congelado> <candidato> <lista> <saida.json>");
  fs.writeFileSync(saida, `${JSON.stringify(r, null, 1)}\n`);
  process.stdout.write(`${modo}: arquivos ${r.arquivos_varridos.congelado}/${r.arquivos_varridos.candidato}, hits ${r.total_hits.congelado} -> ${r.total_hits.candidato}, perdidos ${r.perdidos.length} ${JSON.stringify(r.perdidos_por_classe)}, ganhos ${r.ganhos.length}\n`);
  return r;
}

if (require.main === module) main();

module.exports = { comparar, universoLegado, main, TERMOS_CONSULTA2 };
