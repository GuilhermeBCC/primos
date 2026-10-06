#!/usr/bin/env node
// research-meta
// id: T-193-codigo-extrair
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-193, etapa 1: extrai os quatro blobs pinados no bundle para outbox/artefatos-recuperados/
// SEM shell e SEM redirecionamento (execFileSync -> Buffer -> fs.writeFileSync), e confere
// tamanho, sha256 e linhas contra o pino ANTES de gravar. Precedente: T-211/outbox/codigo/extrair.js.
// So le o git (cat-file, rev-parse). Nao executa nenhum dos artefatos.
// Uso: node extrair.js             -> extrai (recusa sobrescrever) e confere
//      node extrair.js --conferir  -> so confere o que ja esta gravado

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const COMMIT_PAI = "4dcad5c430476578a5aa6779f8776a7ff8592e62";
const TAREFA = path.basename(path.resolve(__dirname, "..", ".."));
const ALVOS = [
  { blob: "ec1f4bb4485bb5a702b1bc8f556d3f11e7394d9e", bytes: 14299, linhas: 212, sha256: "c7f9aa6ea6e5e73f2a0a83a709a65a1c5d98b4e42d4d9d1cff66135133ea6cd5", caminho: "legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md" },
  { blob: "f7f573ce8dc317e744af5008442aa483c247edd4", bytes: 12642, linhas: 293, sha256: "77ca9e0fd73363e5b9af12d13150c76f2f17b1eaf7001416f9f25e5c69659067", caminho: "legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js" },
  { blob: "78d31f3b2872a42a06b2e1992cab84e88aecf16a", bytes: 3821, linhas: 88, sha256: "1df359904a13e7524907f5c4e0d923c006c80f18cb5e7d76d21919330a5a83c2", caminho: "legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md" },
  { blob: "d1ee4393665c1d1537c63a8a06b066323c0e1f8c", bytes: 15040, linhas: 348, sha256: "68ca55d20084f378c6904bc1d7569557e9ee6161ec478dcb5943b10b79214d03", caminho: "legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md" },
];

function sha256(buffer) { return crypto.createHash("sha256").update(buffer).digest("hex"); }
function git(args) { return execFileSync("git", args, { cwd: RAIZ, maxBuffer: 64 * 1024 * 1024 }); }
function contarLF(buffer) { let n = 0; for (const b of buffer) if (b === 10) n += 1; return n; }
function perfil(buffer) {
  let cr = 0; for (const b of buffer) if (b === 13) cr += 1;
  let utf8Valido = true;
  try { new TextDecoder("utf-8", { fatal: true }).decode(buffer); } catch { utf8Valido = false; }
  return { bytes: buffer.length, sha256: sha256(buffer), lf: contarLF(buffer), cr, utf8Valido };
}

function destinoRel(alvo) { return `research/tarefas/${TAREFA}/outbox/artefatos-recuperados/${path.posix.basename(alvo.caminho)}`; }

function extrair({ conferirSomente = false } = {}) {
  const pai = git(["rev-parse", "329f324e^"]).toString("utf8").trim();
  const saida = { tarefa: TAREFA, quando_utc: new Date().toISOString(), node: process.version, commit_pai: COMMIT_PAI, "git rev-parse 329f324e^ (execFileSync, sem shell)": pai, pai_confere: pai === COMMIT_PAI, alvos: [] };
  for (const alvo of ALVOS) {
    const r = { caminho_no_commit: alvo.caminho, blob: alvo.blob, destino: destinoRel(alvo) };
    r["git rev-parse <pai>:<caminho>"] = git(["rev-parse", `${COMMIT_PAI}:${alvo.caminho}`]).toString("utf8").trim();
    r["git cat-file -t <blob>"] = git(["cat-file", "-t", alvo.blob]).toString("utf8").trim();
    r["git cat-file -s <blob>"] = Number(git(["cat-file", "-s", alvo.blob]).toString("utf8").trim());
    const buffer = git(["cat-file", "blob", alvo.blob]);
    r.blob_perfil = perfil(buffer);
    r.blob_confere_pino = r["git rev-parse <pai>:<caminho>"] === alvo.blob && r.blob_perfil.sha256 === alvo.sha256 && r.blob_perfil.bytes === alvo.bytes && r.blob_perfil.lf === alvo.linhas;
    const destino = path.join(RAIZ, ...r.destino.split("/"));
    if (!conferirSomente) {
      if (!r.blob_confere_pino) { r.escrita = "RECUSADA: blob nao confere com o pino"; saida.alvos.push(r); continue; }
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      fs.writeFileSync(destino, buffer, { flag: "wx" });
      r.escrita = "fs.writeFileSync(destino, Buffer, { flag: 'wx' })";
    } else r.escrita = "nenhuma (--conferir)";
    const gravado = fs.existsSync(destino) ? fs.readFileSync(destino) : null;
    r.gravado_perfil = gravado ? perfil(gravado) : null;
    r.gravado_igual_ao_blob = gravado ? Buffer.compare(gravado, buffer) === 0 : false;
    saida.alvos.push(r);
  }
  saida.veredito = {
    pai_confere: saida.pai_confere,
    blobs_conferem_pino: saida.alvos.filter((a) => a.blob_confere_pino).length,
    copias_iguais_ao_blob: saida.alvos.filter((a) => a.gravado_igual_ao_blob).length,
    de: ALVOS.length,
    criterio_morte_1: saida.pai_confere && saida.alvos.every((a) => a.blob_confere_pino && a.gravado_igual_ao_blob) ? "nao disparou" : "DISPAROU",
  };
  return saida;
}

module.exports = { ALVOS, COMMIT_PAI, extrair, perfil };

if (require.main === module) {
  const saida = extrair({ conferirSomente: process.argv.includes("--conferir") });
  process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
  process.exitCode = saida.veredito.criterio_morte_1 === "nao disparou" ? 0 : 1;
}
