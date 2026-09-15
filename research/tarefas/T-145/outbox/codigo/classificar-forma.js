#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-145.outbox.classificar-forma
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: agente-2 (T-145)
// criado_em: 2026-09-15
"use strict";

// Rederiva a classificacao de forma dos 80 claims de brain/REGISTRY.md, aplicando a REGRA
// escrita em RES-T-139 §1 (research/tarefas/T-139/outbox/resultado.md, transcrito no bundle
// desta tarefa). O classificador original (`classificar.js`, citado por RES-T-139 §7) nao
// existe em disco -- GAP MEDIDO na montagem de T-145, registrado em instrucoes.md. Esta
// rederivacao e PROPRIA: aplica a regra escrita ao texto de cada claim por heuristica de
// regex, nao le uma lista existente.
//
// Regra (RES-T-139 §1), como teste por forma:
//   igualdade -> dois lados calculaveis, ligados por "=" ou "vale/e dado por"
//   limiar    -> um lado calculavel comparado a um numero ou a uma ordem de grandeza
//   contagem  -> uma quantidade sobre um conjunto declarado (0 violacoes em N, k/k, colisoes=0)
//   sem_forma -> o predicado principal e qualitativo
//
// A ordem de teste abaixo importa: contagem e testada primeiro porque e a forma mais
// especifica (muitos claims de contagem tambem contem "=", ex. "colisoes = 0"), depois
// igualdade, depois limiar; sem_forma e o default. Isto e uma escolha de desempate DECLARADA,
// nao uma leitura literal adicional da regra -- outro ator pode discordar caso a caso (mesma
// ressalva que RES-T-139 §7 fez sobre a propria coluna).

const fs = require("node:fs");
const path = require("node:path");

// --- parseRegistry, transcrito INTEGRAL de lib/registry-parser.js (sha256 LF
// 4b804d694514635d6042f2b61d63dadb70364906beb1b0b643c83c27e3527112), conforme
// bundle/instrucoes.md desta tarefa. Copia textual, nenhuma linha de logica alterada.
const STATUS_CELLS = [
  { test: (value) => value === "✅", marker: "✅", status: "CONFIRMED" },
  { test: (value) => /^⚠️?$/.test(value), marker: "⚠️", status: "PARTIAL" },
  { test: (value) => value === "🟡", marker: "🟡", status: "PARTIAL" },
  { test: (value) => /^❌\s+R-\d+$/.test(value), marker: "❌", status: "RETRACTED" },
];

class RegistryValidationError extends Error {
  constructor(source, issues) {
    const summary = issues.map((issue) => `${source}:${issue.line}: ${issue.message}`).join("\n");
    super(`REGISTRY invalido (${issues.length} erro(s)):\n${summary}`);
    this.name = "RegistryValidationError";
    this.source = source;
    this.issues = issues;
  }
}

function unescapedPipePositions(line) {
  const positions = [];
  for (let index = 0; index < line.length; index += 1) {
    if (line[index] !== "|") continue;
    let backslashes = 0;
    for (let previous = index - 1; previous >= 0 && line[previous] === "\\"; previous -= 1) backslashes += 1;
    if (backslashes % 2 === 0) positions.push(index);
  }
  return positions;
}

function cellBetween(line, positions, index) {
  return line.slice(positions[index] + 1, positions[index + 1]).trim();
}

function validateTableEnvelope(line, lineNumber, issues) {
  const positions = unescapedPipePositions(line);
  if (positions.length < 2 || positions[0] !== 0 || positions.at(-1) !== line.length - 1) {
    issues.push({ line: lineNumber, message: "linha de tabela deve comecar e terminar com '|' nao escapado" });
    return null;
  }
  return positions;
}

function parseClaimRow(line, lineNumber, scope, issues) {
  const positions = validateTableEnvelope(line, lineNumber, issues);
  if (!positions) return null;
  const id = cellBetween(line, positions, 0);
  if (!/^C-\d+$/.test(id)) {
    issues.push({ line: lineNumber, message: `ID de claim invalido: '${id}'` });
    return null;
  }
  if (!scope) issues.push({ line: lineNumber, message: `${id} nao esta sob cabecalho '### Fronteira F-NN' ou '### Objetivo O-NN'` });
  const candidates = [];
  for (let index = 1; index < positions.length - 1; index += 1) {
    const value = cellBetween(line, positions, index);
    const definition = STATUS_CELLS.find((candidate) => candidate.test(value));
    if (definition) candidates.push({ index, value, definition });
  }
  if (candidates.length !== 1) {
    issues.push({
      line: lineNumber,
      message: candidates.length === 0
        ? `${id} sem status reconhecido (aceitos: ✅, ⚠️, 🟡, ❌ R-NN)`
        : `${id} tem ${candidates.length} celulas que parecem status; linha ambigua`,
    });
    return null;
  }
  const statusCell = candidates[0];
  const statusEnd = statusCell.index + 1;
  const dateStart = positions.length - 2;
  if (statusCell.index <= 1 || statusEnd >= dateStart) {
    issues.push({ line: lineNumber, message: `${id} deve ter texto antes do status e evidencia/data depois dele` });
    return null;
  }
  const claim = line.slice(positions[1] + 1, positions[statusCell.index]).trim();
  const evidence = line.slice(positions[statusEnd] + 1, positions[dateStart]).trim();
  const date = cellBetween(line, positions, dateStart);
  if (!claim) issues.push({ line: lineNumber, message: `${id} tem texto vazio` });
  if (!evidence) issues.push({ line: lineNumber, message: `${id} tem evidencia vazia` });
  if (!date) issues.push({ line: lineNumber, message: `${id} tem data vazia` });
  const retraction = statusCell.definition.status === "RETRACTED" ? statusCell.value.match(/R-\d+/)?.[0] || null : null;
  return {
    id, claim, status: statusCell.definition.status, statusMarker: statusCell.definition.marker,
    statusRaw: statusCell.value, retraction, evidence, date, scope, line: lineNumber,
  };
}

function parseRegistry(content, options = {}) {
  const source = options.source || "REGISTRY.md";
  const issues = [];
  const claims = [];
  let scope = null;
  const lines = content.replace(/^﻿/, "").split(/\r?\n/);
  lines.forEach((line, offset) => {
    const lineNumber = offset + 1;
    const scopeMatch = line.match(/^###\s+(?:Fronteira|Objetivo)\s+([FO]-\d+)\b/);
    if (scopeMatch) { scope = scopeMatch[1]; return; }
    if (/^\|\s*C-/i.test(line)) {
      const claim = parseClaimRow(line, lineNumber, scope, issues);
      if (claim) claims.push(claim);
    }
  });
  if (issues.length > 0) throw new RegistryValidationError(source, issues);
  return { source, content, claims };
}
// --- fim da transcricao de registry-parser.js -----------------------------------------

// --- classificador de forma (novo nesta tarefa) ----------------------------------------
// k/k exige numerador==denominador -- um "1/4" dentro de expoente ($x^{-1/4}$) tambem casa
// \d\/\d cru sem essa checagem (achado em auditar-forma.js, C-090; ver comentario la).
function ehRazaoKK(texto) {
  const m = String(texto).match(/\b(\d[\d.,]*)\s*\/\s*(\d[\d.,]*)\b/);
  if (!m) return false;
  const norm = (s) => Number(s.replace(/\./g, "").replace(",", "."));
  const a = norm(m[1]);
  const b = norm(m[2]);
  return Number.isFinite(a) && Number.isFinite(b) && a === b;
}
const RE_CONTAGEM = [
  /colis(?:[aã]o|[oõ]es)\w*\s*(?:=|zero\b)/i, // "colisao zero", "colisões=0"
  /\b0\s*(?:violaç|falha)/i, // "0 violações", "0 falhas"
  /\bmismatches?\s*=\s*0\b/i,
  /verificaç[aã]o exaustiva/i,
  /\b\d[\d.]*\s+de\s+\d[\d.]*\b/i, // "N de N" / "16 pares... resolvidos"
];

const RE_IGUALDADE = [
  /[A-Za-z0-9_ΣΔθωπφλΩ()\/^{}²³¹⁰⁴⁵⁶⁷⁸⁹]\s*=\s*[-\w0-9(]/, // "=" ligando dois lados (exclui <=, >=, != por causa do char antes)
  /\bvale\b/i,
  /\bé dado por\b/i,
  /\bdado por\b/i,
];

const RE_LIMIAR = [
  /[≤≥<>]/, // desigualdades
  /\bO\(/, // Big-O
  /→|->/, // seta assintotica/threshold
  /[~≈]/, // aproximacao
  /\bordem de grandeza\b/i,
];

function classificarForma(claim) {
  const texto = String(claim || "");
  if (ehRazaoKK(texto)) return { forma: "contagem", regra: "contagem: k/k (numerador==denominador)" };
  for (const re of RE_CONTAGEM) if (re.test(texto)) return { forma: "contagem", regra: `contagem: casou ${re}` };
  for (const re of RE_IGUALDADE) if (re.test(texto)) return { forma: "igualdade", regra: `igualdade: casou ${re}` };
  for (const re of RE_LIMIAR) if (re.test(texto)) return { forma: "limiar", regra: `limiar: casou ${re}` };
  return { forma: "sem_forma", regra: "sem_forma: nenhum padrao de igualdade/limiar/contagem casou; predicado tratado como qualitativo" };
}

// --- execucao --------------------------------------------------------------------------
function main() {
  const registryPath = process.argv[2] || path.resolve(
    __dirname, "..", "..", "bundle", "arquivos", "fontes-legadas", "brain", "REGISTRY.md"
  );
  const content = fs.readFileSync(registryPath, "utf8");
  const { claims } = parseRegistry(content, { source: registryPath });

  const linhas = claims.map((c) => {
    const { forma, regra } = classificarForma(c.claim);
    return { id: c.id, forma, status: c.status, regra, claim: c.claim };
  });

  const contagem = {};
  for (const l of linhas) contagem[l.forma] = (contagem[l.forma] || 0) + 1;

  if (require.main === module) {
    console.log(`fonte: ${registryPath}`);
    console.log(`claims classificados: ${linhas.length}`);
    console.log(JSON.stringify(contagem, null, 2));
    if (process.argv.includes("--csv")) {
      console.log("id,forma,status");
      for (const l of linhas) console.log(`${l.id},${l.forma},${l.status}`);
    }
    if (process.argv.includes("--detalhe")) {
      for (const l of linhas) console.log(`${l.id.padEnd(7)} ${l.forma.padEnd(10)} ${l.regra}`);
    }
  }

  return { linhas, contagem };
}

if (require.main === module) main();

module.exports = { parseRegistry, classificarForma, main };
