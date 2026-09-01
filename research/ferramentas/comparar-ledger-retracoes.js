#!/usr/bin/env node
// research-meta
// id: research.ferramentas.comparar-ledger-retracoes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-31
// atualizado_em: 2026-08-31
"use strict";

// Conserto barato de OP-137: as duas cópias do ledger de retratações
// (`brain/.research/RETRACTIONS.md` e a §3 de `brain/REGISTRY.md`) vivem
// independentes e já divergiram em texto (medido em T-045/RC-T-045, 8 das 13
// linhas; reconfirmado aqui). Este script NÃO decide qual cópia vale — as
// duas são append-only e a edição é ato do dono (`AGENTS.md` §2.4). Ele só
// não deixa a divergência passar em silêncio: compara as 13 linhas campo a
// campo, normaliza formato de data e crase (que não contam como divergência
// real, per critério de morte de OP-137), e falha com exit != 0 quando o
// conteúdo diverge além disso.
//
// Uso: node research/ferramentas/comparar-ledger-retracoes.js [--json]

const fs = require("node:fs");
const path = require("node:path");
const { caminhoLegado } = require("../../lib/legado.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

function lerUtf8(arquivo) {
  return fs.readFileSync(arquivo, "utf8");
}

// Separador de campo real e " | " (pipe cercado de espaco). Pipe colado ao texto
// (ex.: "|π-li|" como modulo, em R-03) nao e separador e fica intacto.
const SEPARADOR_CAMPO = /\s\|\s/;

// RETRACTIONS.md: linhas soltas "R-NN | data | claim original | motivo | evidência"
function parseRetractionsMd(texto) {
  const porId = new Map();
  for (const linha of texto.split(/\r?\n/)) {
    const m = linha.match(/^(R-\d{2})\s*\|\s*(.*)$/);
    if (!m) continue;
    const partes = m[2].split(SEPARADOR_CAMPO).map((p) => p.trim());
    const [data, claim, motivo, evidencia = ""] = partes;
    porId.set(m[1], { data, claim, motivo, evidencia });
  }
  return porId;
}

// REGISTRY.md §3: tabela markdown "| R-NN | enunciado | data | motivo | evidência |"
function parseRegistrySecao3(texto) {
  const inicio = texto.indexOf("## §3. Retratações");
  if (inicio === -1) throw new Error("REGISTRY.md: secao '## §3. Retratações' nao encontrada");
  const fimBusca = texto.indexOf("\n## ", inicio + 1);
  const bloco = fimBusca === -1 ? texto.slice(inicio) : texto.slice(inicio, fimBusca);
  const porId = new Map();
  for (const linha of bloco.split(/\r?\n/)) {
    const m = linha.match(/^\|\s*(R-\d{2})\s*\|\s(.*)\s\|\s*$/);
    if (!m) continue;
    const celulas = m[2].split(SEPARADOR_CAMPO).map((c) => c.trim());
    const [claim, data, motivo, evidencia = ""] = celulas;
    porId.set(m[1], { data, claim, motivo, evidencia });
  }
  return porId;
}

// Normalização declarada no critério de morte de OP-137: data e crase não contam.
// "—" (em dash, marca vazio da tabela do REGISTRY) equivale a campo omitido em
// RETRACTIONS.md (que so escreve os campos que tem).
function normalizarCampo(valor) {
  const semMarcaDeVazio = String(valor || "").trim() === "—" ? "" : valor;
  return String(semMarcaDeVazio || "")
    .replace(/`/g, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function normalizarData(valor) {
  // "16/mai/2026", "16/mai", "mai/2026", "mai" -> so o mes (e o dia, se presente)
  const s = String(valor || "").toLowerCase();
  const mes = (s.match(/[a-zç]{3,}/) || [""])[0];
  const dia = (s.match(/^(\d{1,2})\//) || [, ""])[1];
  return `${dia}${mes}`;
}

function compararLinha(id, a, b) {
  const divergencias = [];
  if (!a) return { id, status: "AUSENTE_EM_RETRACTIONS" };
  if (!b) return { id, status: "AUSENTE_EM_REGISTRY" };
  for (const campo of ["claim", "motivo", "evidencia"]) {
    const na = normalizarCampo(a[campo]);
    const nb = normalizarCampo(b[campo]);
    if (na !== nb) divergencias.push({ campo, retractions: a[campo] || "", registry: b[campo] || "" });
  }
  const dataA = normalizarData(a.data), dataB = normalizarData(b.data);
  const dataDivergeAlemDoFormato = dataA !== dataB;
  return {
    id,
    status: divergencias.length ? "DIVERGE" : "OK",
    divergencias,
    data_diverge_alem_do_formato: dataDivergeAlemDoFormato,
    data_retractions: a.data,
    data_registry: b.data,
  };
}

function comparar(projectRoot = PROJECT_ROOT) {
  const retractionsPath = caminhoLegado(projectRoot, "brain", ".research", "RETRACTIONS.md");
  const registryPath = caminhoLegado(projectRoot, "brain", "REGISTRY.md");
  const retractions = parseRetractionsMd(lerUtf8(retractionsPath));
  const registry = parseRegistrySecao3(lerUtf8(registryPath));

  const ids = new Set([...retractions.keys(), ...registry.keys()]);
  const linhas = [...ids].sort().map((id) => compararLinha(id, retractions.get(id), registry.get(id)));

  const comDivergenciaDeConteudo = linhas.filter((l) => l.status === "DIVERGE" || l.status.startsWith("AUSENTE"));
  return {
    retractions_path: path.relative(projectRoot, retractionsPath).split(path.sep).join("/"),
    registry_path: path.relative(projectRoot, registryPath).split(path.sep).join("/"),
    total_linhas: linhas.length,
    linhas,
    divergem: comDivergenciaDeConteudo.length,
    conclusao: comDivergenciaDeConteudo.length
      ? `${comDivergenciaDeConteudo.length} de ${linhas.length} retratacoes divergem em conteudo entre as duas copias do ledger (OP-137)`
      : "as duas copias do ledger batem em conteudo, ignorando formato de data e crase",
  };
}

function main() {
  const json = process.argv.includes("--json");
  let resultado;
  try {
    resultado = comparar();
  } catch (erro) {
    console.error(`ERRO: ${erro.message}`);
    process.exitCode = 2;
    return;
  }
  if (json) {
    console.log(JSON.stringify(resultado, null, 2));
  } else {
    console.log(`RETRACTIONS.md: ${resultado.retractions_path}`);
    console.log(`REGISTRY.md §3: ${resultado.registry_path}`);
    console.log(`${resultado.total_linhas} retratacoes comparadas, ${resultado.divergem} divergem em conteudo.\n`);
    for (const l of resultado.linhas) {
      if (l.status === "OK") { console.log(`  ${l.id}: OK`); continue; }
      if (l.status.startsWith("AUSENTE")) { console.log(`  ${l.id}: ${l.status}`); continue; }
      console.log(`  ${l.id}: DIVERGE`);
      for (const d of l.divergencias) {
        console.log(`    campo=${d.campo}`);
        console.log(`      RETRACTIONS: ${d.retractions}`);
        console.log(`      REGISTRY   : ${d.registry}`);
      }
    }
    console.log(`\n${resultado.conclusao}`);
  }
  if (resultado.divergem > 0) process.exitCode = 1;
}

if (require.main === module) main();

module.exports = { comparar, parseRetractionsMd, parseRegistrySecao3, normalizarCampo, normalizarData };
