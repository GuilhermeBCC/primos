#!/usr/bin/env node
// research-meta
// id: research.tarefas.t237.aplicar-norma
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
//
// T-237: aplica a alteracao de research/governanca/FONTES-E-ESCRITA.md (e do .log.md) numa raiz.
// Confere sha256 ANTES de escrever: alvo e origem. Divergiu, para e nao escreve nada.
// Uso: node aplicar-norma-t237.js --raiz <raiz-do-repo> [--outbox <dir-com-norma/>]
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const ESPERADO = {
  "research/governanca/FONTES-E-ESCRITA.md": { antes: "0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473", origem: "norma/FONTES-E-ESCRITA.md", depois: "0eaf8a4dd5a7ec4573a4bdc992a6dcd1d0d764319776ff5b0effc8d205475eab" },
  "research/governanca/FONTES-E-ESCRITA.log.md": { antes: "0b5292054d7c361dbcd6fc54e506736269cf9935504d5cf98532f611340f372b", origem: "norma/FONTES-E-ESCRITA.log.md", depois: "ecb599c402c42ca94be7231ff53c5225f26367a8cd4b4368c03aea806fcfd3e4" },
};
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

function aplicar(raiz, outbox) {
  const plano = [];
  for (const [alvo, e] of Object.entries(ESPERADO)) {
    const arqAlvo = path.join(raiz, alvo);
    const arqOrigem = path.join(outbox, e.origem);
    const atual = sha(fs.readFileSync(arqAlvo));
    if (atual !== e.antes) throw new Error(`ALVO_DIVERGE ${alvo}: sha256 atual ${atual} != esperado ${e.antes}; nada foi escrito`);
    const novo = fs.readFileSync(arqOrigem);
    if (sha(novo) !== e.depois) throw new Error(`ORIGEM_DIVERGE ${e.origem}: sha256 ${sha(novo)} != esperado ${e.depois}; nada foi escrito`);
    plano.push({ alvo: arqAlvo, novo, depois: e.depois, nome: alvo });
  }
  for (const p of plano) fs.writeFileSync(p.alvo, p.novo);
  const resultado = plano.map((p) => ({ arquivo: p.nome, sha256: sha(fs.readFileSync(p.alvo)), confere: sha(fs.readFileSync(p.alvo)) === p.depois }));
  return resultado;
}

function main(argv = process.argv.slice(2)) {
  const f = {};
  for (let i = 0; i < argv.length; i += 2) f[argv[i].replace(/^--/, "")] = argv[i + 1];
  if (!f.raiz) throw new Error("uso: --raiz <raiz> [--outbox <dir>]");
  const outbox = f.outbox || path.join(f.raiz, "research", "tarefas", "T-237", "outbox");
  const r = aplicar(path.resolve(f.raiz), path.resolve(outbox));
  process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
  if (r.some((x) => !x.confere)) process.exitCode = 1;
}

module.exports = { aplicar, main, ESPERADO };
if (require.main === module) { try { main(); } catch (e) { process.stderr.write(`${e.message}\n`); process.exitCode = 1; } }
