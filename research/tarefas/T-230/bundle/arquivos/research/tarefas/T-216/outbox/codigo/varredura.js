#!/usr/bin/env node
// research-meta
// id: T-216-varredura-ampla
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-05
// atualizado_em: 2026-10-05
//
// Varredura ampla de T-216. Uso:
//   node varredura.js <caminho/portao-precedencia.js de uma versao> <termos.txt> <saida.json>
// Universo: todo .md/.txt/.tex de fontes-legadas/ que decodifica como UTF-8 estrito
// (arquivos nao UTF-8 sao listados em `nao_utf8`, nao varridos). Chama `buscar` exportado
// da versao dada, com projectRoot = raiz do repositorio e maxHits = Infinity (sem teto).
// Reempacotado depois da primeira entrega (exigencia CODIGO_SEM_INTERFACE de tarefas.js):
// a logica e a mesma da versao pre-registrada (sha256 d7c99e43...), so passou a exportar
// `universo` e `varrer` e a rodar o main sob `require.main === module`.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { TextDecoder } = require("node:util");

const ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");

function universo(root = ROOT) {
  const arquivos = [], naoUtf8 = [];
  (function visitar(rel) {
    const abs = path.join(root, rel), st = fs.lstatSync(abs);
    if (st.isSymbolicLink()) return;
    if (st.isDirectory()) { for (const n of fs.readdirSync(abs).sort()) visitar(path.posix.join(rel, n)); return; }
    if (!st.isFile() || !/\.(md|txt|tex)$/i.test(rel)) return;
    try { new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(abs)); arquivos.push(rel); }
    catch { naoUtf8.push(rel); }
  })("fontes-legadas");
  return { arquivos, naoUtf8 };
}

function varrer(versao, termos, root = ROOT) {
  const { buscar } = require(path.resolve(versao));
  const { arquivos, naoUtf8 } = universo(root);
  const r = buscar({ termos, raizes: arquivos, maxHits: Infinity, projectRoot: root });
  const porTermo = Object.fromEntries(termos.map((t) => [t, 0]));
  for (const h of r.hits) porTermo[h.termo] += 1;
  return { versao: path.resolve(versao), arquivos_varridos: r.arquivos_varridos, nao_utf8: naoUtf8, total_hits: r.total_hits, por_termo: porTermo, consultas: r.consultas.map((q) => ({ original: q.original, efetiva: q.efetiva })), hits: r.hits };
}

module.exports = { universo, varrer };

if (require.main === module) {
  const [versao, termosArq, saida] = process.argv.slice(2);
  const termos = fs.readFileSync(termosArq, "utf8").split(/\r?\n/).filter((l) => l.length);
  const r = varrer(versao, termos);
  fs.writeFileSync(saida, JSON.stringify(r, null, 1));
  process.stdout.write(`${path.basename(path.dirname(path.resolve(versao)))}: arquivos ${r.arquivos_varridos}, nao_utf8 ${r.nao_utf8.length}, hits ${r.total_hits}\n`);
}
