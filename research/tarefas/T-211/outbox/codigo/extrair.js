#!/usr/bin/env node
// research-meta
// id: T-211-codigo-extrair
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-02
// atualizado_em: 2026-10-02
"use strict";

// T-211, passos (1), (2) e (3) do contrato.
//
// Extrai os bytes do blob git para outbox/codigo-recuperado/m2_ec_logdetrend.cpp SEM shell e
// SEM redirecionamento (execFileSync devolvendo Buffer + fs.writeFileSync do Buffer), confere
// sha256 e tamanho contra o criterio de morte (1) e contra as seis testemunhas, e chama
// artefatoOutboxConcluida sobre o caminho real.
//
// Nao compila, nao executa e nao altera o programa. So le o git (cat-file, rev-parse).
// Uso: node extrair.js            -> extrai (recusa sobrescrever) e confere
//      node extrair.js --conferir -> so confere o que ja esta gravado

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const BLOB = "7f3d13b21bc59742e64b9cf61d11fdd0bc10106c";
const COMMIT_PAI = "4dcad5c430476578a5aa6779f8776a7ff8592e62";
const CAMINHO_NO_COMMIT = "legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp";
const SHA256_ESPERADO = "bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a";
const BYTES_ESPERADOS = 13510;
const TAREFA = path.basename(path.resolve(__dirname, "..", ".."));
const DESTINO_REL = `research/tarefas/${TAREFA}/outbox/codigo-recuperado/m2_ec_logdetrend.cpp`;
const TESTEMUNHAS = ["T-087", "T-090", "T-093", "T-096", "T-097", "T-104"].map((t) => `research/tarefas/${t}/bundle/arquivos/${CAMINHO_NO_COMMIT}`);

function sha256(buffer) { return crypto.createHash("sha256").update(buffer).digest("hex"); }
function git(args) { return execFileSync("git", args, { cwd: RAIZ, maxBuffer: 64 * 1024 * 1024 }); }

function perfil(buffer) {
  let cr = 0, lf = 0, naoAscii = 0;
  for (const b of buffer) { if (b === 13) cr += 1; else if (b === 10) lf += 1; if (b > 127) naoAscii += 1; }
  let utf8Valido = true;
  try { new TextDecoder("utf-8", { fatal: true }).decode(buffer); } catch { utf8Valido = false; }
  return { bytes: buffer.length, sha256: sha256(buffer), cr, lf, naoAscii, utf8Valido, bom: buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf };
}

function lerBlob() {
  const tipo = git(["cat-file", "-t", BLOB]).toString("utf8").trim();
  const blobNoCommit = git(["rev-parse", `${COMMIT_PAI}:${CAMINHO_NO_COMMIT}`]).toString("utf8").trim();
  const paiDe329f = git(["rev-parse", "329f324e^"]).toString("utf8").trim();
  const buffer = git(["cat-file", "blob", BLOB]);
  return { tipo, blobNoCommit, paiDe329f, buffer };
}

function extrair({ conferirSomente = false } = {}) {
  const saida = { tarefa: TAREFA, quando_utc: new Date().toISOString(), node: process.version, blob: BLOB, commit_pai: COMMIT_PAI, caminho_no_commit: CAMINHO_NO_COMMIT, destino: DESTINO_REL };
  const { tipo, blobNoCommit, paiDe329f, buffer } = lerBlob();
  saida.git = {
    "git cat-file -t <blob>": tipo,
    "git rev-parse <commit_pai>:<caminho>": blobNoCommit,
    "git rev-parse 329f324e^ (execFileSync, sem shell)": paiDe329f,
    blob_confere_com_caminho_no_commit: blobNoCommit === BLOB,
    pai_confere: paiDe329f === COMMIT_PAI,
  };
  saida.blob_perfil = perfil(buffer);

  const destino = path.join(RAIZ, ...DESTINO_REL.split("/"));
  if (!conferirSomente) {
    // A conferencia vem ANTES da escrita: bytes que nao sao os do criterio nao entram na outbox.
    if (saida.blob_perfil.sha256 !== SHA256_ESPERADO || saida.blob_perfil.bytes !== BYTES_ESPERADOS) {
      saida.escrita = "RECUSADA: blob nao confere com o criterio de morte (1)";
      saida.veredito = { criterio_1: "DISPAROU" };
      return saida;
    }
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, buffer, { flag: "wx" });
    saida.escrita = "fs.writeFileSync(destino, Buffer, { flag: 'wx' })";
  } else saida.escrita = "nenhuma (--conferir)";

  const gravado = fs.readFileSync(destino);
  saida.arquivo_gravado = perfil(gravado);
  saida.arquivo_gravado.identico_ao_blob = Buffer.compare(gravado, buffer) === 0;

  saida.testemunhas = TESTEMUNHAS.map((rel) => {
    const abs = path.join(RAIZ, ...rel.split("/"));
    if (!fs.existsSync(abs)) return { caminho: rel, existe: false };
    const b = fs.readFileSync(abs);
    return { caminho: rel, existe: true, bytes: b.length, sha256: sha256(b), igual_ao_criterio: sha256(b) === SHA256_ESPERADO && b.length === BYTES_ESPERADOS };
  });

  const ferramenta = path.join(RAIZ, "research", "ferramentas", "montar-contexto.js");
  const { artefatoOutboxConcluida } = require(ferramenta);
  const artefato = artefatoOutboxConcluida(RAIZ, DESTINO_REL);
  saida.artefatoOutboxConcluida = { ferramenta_sha256: sha256(fs.readFileSync(ferramenta)), argumento: DESTINO_REL, retorno: artefato };
  // Controle negativo do instrumento: o mesmo chamado sobre uma testemunha (caminho sob bundle/)
  // tem de devolver null, senao a funcao nao distingue as duas raizes.
  saida.artefatoOutboxConcluida.controle_negativo = { argumento: TESTEMUNHAS[0], retorno: artefatoOutboxConcluida(RAIZ, TESTEMUNHAS[0]) };

  const testemunhasOk = saida.testemunhas.filter((t) => t.igual_ao_criterio).length;
  saida.veredito = {
    criterio_1_arquivo: saida.arquivo_gravado.sha256 === SHA256_ESPERADO && saida.arquivo_gravado.bytes === BYTES_ESPERADOS ? "nao disparou" : "DISPAROU",
    criterio_1_testemunhas: `${testemunhasOk} de ${saida.testemunhas.length} iguais ao criterio` + (testemunhasOk === saida.testemunhas.length ? " (nao disparou)" : " (DISPAROU)"),
    criterio_2: artefato === null ? "DISPAROU (null)" : "nao disparou (objeto nao nulo)",
  };
  return saida;
}

module.exports = { BLOB, BYTES_ESPERADOS, CAMINHO_NO_COMMIT, COMMIT_PAI, DESTINO_REL, RAIZ, SHA256_ESPERADO, TESTEMUNHAS, extrair, lerBlob, perfil, sha256 };

if (require.main === module) {
  const saida = extrair({ conferirSomente: process.argv.includes("--conferir") });
  process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
  if (Object.values(saida.veredito).some((v) => /DISPAROU/.test(v) && !/nao disparou/.test(v))) process.exitCode = 1;
}
