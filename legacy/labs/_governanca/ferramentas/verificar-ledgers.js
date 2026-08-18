#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { verifyLedger } = require("./ledger-operacional.js");
const { readReservations } = require("./lease-lock.js");

const LABS = path.resolve(__dirname, "..", "..");
const GOV = path.join(LABS, "_governanca");
const errors = [];

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function enrolledLabs() {
  const registry = read(path.join(GOV, "LABS-INSCRITOS.md"));
  const section = registry.split(/^## /m).find((part) => part.startsWith("Inscritos"));
  if (!section) throw new Error("LABS-INSCRITOS.md sem secao Inscritos.");
  return section
    .split(/\r?\n/)
    .map((line) => line.match(/^\|\s*`([A-Z]{2,4})`\s*\|\s*`([^`]+)`\s*\|/))
    .filter(Boolean)
    .map((match) => ({ prefix: match[1], dir: match[2] }));
}

function taskSection(markdown) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Tarefa delegada/i.test(line));
  if (start < 0) return "";
  const tail = lines.slice(start + 1);
  const end = tail.findIndex((line) => /^##\s+/.test(line));
  return (end < 0 ? tail : tail.slice(0, end)).join("\n");
}

function field(section, name) {
  // Nao usar \\s apos os dois-pontos: ele atravessa a quebra de linha quando o
  // campo esta vazio e captura o proximo campo da tarefa.
  const match = section.match(new RegExp(`^-[ \\t]*${name}:[ \\t]*(.*)$`, "mi"));
  return match ? match[1].trim() : "";
}

function normalizedStatus(raw) {
  const value = raw.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (!value) return null;
  if (/^pendente\b/.test(value)) return "pending";
  if (/^em execucao desde\b/.test(value)) return "running";
  if (/^concluida\b/.test(value)) return "completed";
  if (/^falhou\b/.test(value)) return "failed";
  if (/^bloqueada\b/.test(value)) return "blocked";
  return `unknown:${raw}`;
}

function currentTask(markdown) {
  const section = taskSection(markdown);
  const rawId = field(section, "id");
  const id = !rawId || /^\(?(?:nenhuma|nenhum)\)?$/i.test(rawId) ? null : rawId;
  return { id, status: normalizedStatus(field(section, "status")) };
}

function cyclesWithoutGain(markdown) {
  const match = markdown.match(
    /^-\s*ciclos\s+(?:sem ganho consecutivos|consecutivos sem fechamento):\s*\*{0,2}(\d+)/mi,
  );
  return match ? Number(match[1]) : null;
}

function verifyLab({ prefix, dir }) {
  const pesquisa = path.join(LABS, dir, "pesquisa");
  const ledgerPath = path.join(pesquisa, "ledger.jsonl");
  const snapshotPath = path.join(pesquisa, "estado-operacional.json");
  const statePath = path.join(pesquisa, "estado.md");

  try {
    const result = verifyLedger(ledgerPath, { lab: prefix, snapshotPath });
    const stateMarkdown = read(statePath);
    const markdownTask = currentTask(stateMarkdown);
    const ledgerTaskId = result.snapshot.activeTask;
    const ledgerTask = ledgerTaskId ? result.snapshot.tasks[ledgerTaskId] : null;

    if (markdownTask.id !== ledgerTaskId) {
      throw new Error(
        `tarefa diverge: estado.md=${markdownTask.id || "nenhuma"}, ledger=${ledgerTaskId || "nenhuma"}`,
      );
    }
    if (ledgerTask && markdownTask.status !== ledgerTask.status) {
      throw new Error(
        `status de ${ledgerTaskId} diverge: estado.md=${markdownTask.status}, ledger=${ledgerTask.status}`,
      );
    }
    if (!ledgerTask && markdownTask.status !== null) {
      throw new Error(`estado.md tem status sem tarefa ativa: ${markdownTask.status}`);
    }

    const noGain = cyclesWithoutGain(stateMarkdown);
    if (noGain !== null && noGain !== result.snapshot.counters.cyclesWithoutGain) {
      throw new Error(
        `ciclos sem ganho divergem: estado.md=${noGain}, ledger=${result.snapshot.counters.cyclesWithoutGain}`,
      );
    }

    process.stdout.write(
      `  ok ${prefix}: ${result.events} evento(s), head ${result.headHash.slice(0, 12)}, ` +
      `tarefa ${ledgerTaskId || "nenhuma"}\n`,
    );
  } catch (error) {
    errors.push(`[${prefix}] ${error.message}`);
  }
}

function main() {
  process.stdout.write("\nVERIFICACAO DOS LEDGERS OPERACIONAIS\n\n");
  const labs = enrolledLabs();
  labs.forEach(verifyLab);

  const reservationsPath = path.join(GOV, "OP-RESERVAS.jsonl");
  if (!fs.existsSync(reservationsPath)) {
    errors.push("OP-RESERVAS.jsonl ausente.");
  } else {
    try {
      const reservations = readReservations(reservationsPath);
      process.stdout.write(`  ok OP: ${reservations.length} reserva(s) encadeada(s)\n`);
    } catch (error) {
      errors.push(`[OP] ${error.message}`);
    }
  }

  if (errors.length) {
    for (const error of errors) process.stderr.write(`  ERRO ${error}\n`);
    process.stderr.write(`\nFALHOU — ${errors.length} divergencia(s).\n`);
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`\nPASSOU — ${labs.length} labs coerentes.\n\n`);
}

main();
