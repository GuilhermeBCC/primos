#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-195.fontes.gerar-colecao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-24
// atualizado_em: 2026-09-24
//
// Etapa 0 de T-195. Le blobs historicos pelo Git, sem shell, e congela o texto integral.
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const root = path.resolve(__dirname, "../../../..");
const mapa = path.join(__dirname, "mapa-blobs.md");
const indice = fs.readFileSync(fs.existsSync(mapa) ? mapa : path.join(root, "research/tarefas/T-184/fontes/indice-candidatos.txt"), "utf8");
const ids = [
  "d7b0e438bb86", "98ff0dbe2994", "3f369791bfcb", "3003f8a54551",
  "082fb55fcf36", "a824063f9642", "16b395d10d35", "90106d2f0504",
  "92ef5086c0e6", "7bdf6e7195cd", "d14924af69b8", "76c941c254f2",
  "785935fb7765", "2fc57d1e8d91", "687f29e63b43", "5cabef21ac96",
  "0ce3badef80d", "c0a1c0e04ccd",
];
const sha = b => crypto.createHash("sha256").update(b).digest("hex");
const lines = [
  "---", "id: research.tarefas.T-195.fontes.colecao-blobs", "tipo_documento: evidencia.saida_bruta",
  "estado_documental: final", "autoria: Guilherme Farias Lima", "gerado_por: agente-cientifico",
  "criado_em: 2026-09-24", "atualizado_em: 2026-09-24", "---", "",
  "# T-195 — fontes integrais dos candidatos de 4dcad5c4", "",
  "Gerado por `node research/tarefas/T-195/fontes/gerar-colecao.js`.",
  "Cada secao contem todo o texto do blob historico, com CRLF normalizado para LF; a linha 1 do fonte e a primeira linha dentro do bloco de codigo. IDs e caminhos saem de `research/tarefas/T-184/fontes/indice-candidatos.txt`. Nenhum programa foi executado.", "",
];
let total = 0;
const mapLines = ["---", "id: research.tarefas.T-195.fontes.mapa-blobs", "tipo_documento: evidencia.saida_bruta", "estado_documental: final", "autoria: Guilherme Farias Lima", "gerado_por: agente-cientifico", "criado_em: 2026-09-24", "atualizado_em: 2026-09-24", "---", "", "# Mapa dos blobs incorporados", "", "Extraido dos cabecalhos de `research/tarefas/T-184/fontes/indice-candidatos.txt` na etapa 0 de T-195. O texto integral de cada blob esta em `colecao-blobs.md`.", ""];
for (const id of ids) {
  const re = new RegExp("^### " + id + " — ([^\\n]+)\\n\\nblob `([0-9a-f]{40})`", "m");
  const m = indice.match(re);
  if (!m) throw new Error(`Cabecalho ausente no indice: ${id}`);
  mapLines.push(m[0], "");
  const blob = m[2];
  const raw = execFileSync("git", ["cat-file", "-p", blob], { cwd: root, maxBuffer: 1024 * 1024 });
  if (execFileSync("git", ["hash-object", "--stdin"], { cwd: root, input: raw, encoding: "utf8" }).trim() !== blob) throw new Error(`Hash de blob divergiu: ${id}`);
  const normalized = raw.toString("utf8").replace(/\r\n/g, "\n");
  if (Buffer.from(raw.toString("utf8"), "utf8").compare(raw) !== 0) throw new Error(`Blob nao UTF-8: ${id}`);
  if (normalized.includes("\n````\n")) throw new Error(`Cerca interna no blob: ${id}`);
  total += Buffer.byteLength(normalized, "utf8");
  lines.push(`## ${id} — ${m[1]}`, "", `Blob Git: \`${blob}\`. SHA-256 do texto LF: \`${sha(Buffer.from(normalized, "utf8"))}\`. Bytes LF: ${Buffer.byteLength(normalized, "utf8")}.`, "", "````text", normalized.replace(/\n$/, ""), "````", "");
}
lines.splice(14, 0, `Blobs: ${ids.length}. Bytes LF somados: ${total}.`, "");
const output = path.join(__dirname, "colecao-blobs.md");
fs.writeFileSync(output, lines.join("\n") + "\n", "utf8");
if (!fs.existsSync(mapa)) fs.writeFileSync(mapa, mapLines.join("\n") + "\n", "utf8");
console.log(`${ids.length} blobs; ${total} bytes LF; saida ${output}; sha256 ${sha(fs.readFileSync(output))}`);
