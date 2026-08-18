#!/usr/bin/env node
"use strict";

// Ledger operacional append-only para um laboratorio.
//
// Cada linha e um evento JSON cujo hash SHA-256 inclui o hash anterior. O
// snapshot nao e fonte primaria: ele e sempre derivado e pode ser verificado
// contra a cadeia. Escritas concorrentes sao serializadas por uma lease curta.

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const {
  acquireLease,
  releaseLease,
  stableStringify,
} = require("./lease-lock.js");

const EVENT_VERSION = 1;
const SNAPSHOT_VERSION = 1;
const TERMINAL_TASK_STATUSES = new Set(["completed", "failed"]);
const TERMINAL_PROPOSAL_STATUSES = new Set([
  "confirmed",
  "refuted",
  "inconclusive",
  "withdrawn",
]);
const TASK_TRANSITIONS = {
  pending: new Set(["running", "blocked", "completed", "failed"]),
  running: new Set(["blocked", "completed", "failed"]),
  blocked: new Set(["pending", "running", "completed", "failed"]),
  completed: new Set(),
  failed: new Set(),
};
const PROPOSAL_TRANSITIONS = {
  draft: new Set(["in_review", "withdrawn"]),
  in_review: new Set(["accepted", "withdrawn"]),
  accepted: new Set(["confirmation_running", "withdrawn"]),
  confirmation_running: new Set(["confirmed", "refuted", "inconclusive"]),
  confirmed: new Set(),
  refuted: new Set(),
  inconclusive: new Set(),
  withdrawn: new Set(),
};

function operationalError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function ensureParent(filePath) {
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
}

function sha256(value) {
  return crypto.createHash("sha256").update(value, "utf8").digest("hex");
}

function eventHash(event) {
  const unsigned = { ...event };
  delete unsigned.hash;
  return sha256(stableStringify(unsigned));
}

function readEvents(ledgerPath) {
  if (!fs.existsSync(ledgerPath)) return [];
  const lines = fs
    .readFileSync(ledgerPath, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");
  return lines.map((line, index) => {
    try {
      return JSON.parse(line);
    } catch (error) {
      throw operationalError(
        "LEDGER_CORRUPT",
        `Linha ${index + 1} nao e JSON valido: ${error.message}`
      );
    }
  });
}

function verifyChain(events, expectedLab = null) {
  let previousHash = null;
  let lab = expectedLab;
  const eventIds = new Set();

  events.forEach((event, index) => {
    const seq = index + 1;
    if (event.version !== EVENT_VERSION) {
      throw operationalError("LEDGER_CORRUPT", `Versao invalida no evento ${seq}.`);
    }
    if (event.seq !== seq) {
      throw operationalError(
        "LEDGER_CORRUPT",
        `Sequencia esperada ${seq}, obtida ${event.seq}.`
      );
    }
    if (typeof event.eventId !== "string" || event.eventId.length < 8) {
      throw operationalError("LEDGER_CORRUPT", `eventId invalido no evento ${seq}.`);
    }
    if (eventIds.has(event.eventId)) {
      throw operationalError("LEDGER_CORRUPT", `eventId duplicado: ${event.eventId}.`);
    }
    eventIds.add(event.eventId);
    if (!Number.isFinite(Date.parse(event.at))) {
      throw operationalError("LEDGER_CORRUPT", `Timestamp invalido no evento ${seq}.`);
    }
    if (typeof event.type !== "string" || !event.type) {
      throw operationalError("LEDGER_CORRUPT", `Tipo ausente no evento ${seq}.`);
    }
    if (!event.payload || typeof event.payload !== "object" || Array.isArray(event.payload)) {
      throw operationalError("LEDGER_CORRUPT", `Payload invalido no evento ${seq}.`);
    }
    if (lab === null) lab = event.lab;
    if (!event.lab || event.lab !== lab) {
      throw operationalError(
        "LEDGER_CORRUPT",
        `Lab divergente no evento ${seq}: esperado ${lab}, obtido ${event.lab}.`
      );
    }
    if (event.prevHash !== previousHash) {
      throw operationalError("LEDGER_CORRUPT", `prevHash invalido no evento ${seq}.`);
    }
    const expectedHash = eventHash(event);
    if (event.hash !== expectedHash) {
      throw operationalError("LEDGER_CORRUPT", `hash invalido no evento ${seq}.`);
    }
    previousHash = event.hash;
  });

  return { lab, headHash: previousHash, count: events.length };
}

function initialSnapshot(lab = null) {
  return {
    version: SNAPSHOT_VERSION,
    lab,
    seq: 0,
    headHash: null,
    lastEventAt: null,
    activeTask: null,
    activeProposal: null,
    tasks: {},
    attempts: {},
    notes: {},
    proposals: {},
    escalations: {},
    blockingEscalations: [],
    counters: {
      nonIdleCycles: 0,
      cyclesWithoutGain: 0,
      nonIdleSinceConsolidation: 0,
    },
    consolidation: {
      due: false,
      lastCompletedSeq: null,
      lastCompletedAt: null,
    },
  };
}

function requiredString(payload, key, event) {
  const value = payload[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw operationalError(
      "INVALID_EVENT",
      `${event.type} exige payload.${key} nao vazio (seq ${event.seq}).`
    );
  }
  return value;
}

function plainObject(value, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw operationalError("INVALID_IMPORT", `${label} deve ser objeto.`);
  }
  return value;
}

function exactKeys(object, required, optional, label) {
  const allowed = new Set([...required, ...optional]);
  for (const key of required) {
    if (!Object.prototype.hasOwnProperty.call(object, key)) {
      throw operationalError("INVALID_IMPORT", `${label}.${key} e obrigatorio.`);
    }
  }
  for (const key of Object.keys(object)) {
    if (!allowed.has(key)) {
      throw operationalError("INVALID_IMPORT", `${label}.${key} nao e reconhecido.`);
    }
  }
}

function nonNegativeInteger(value, label) {
  if (!Number.isInteger(value) || value < 0) {
    throw operationalError("INVALID_IMPORT", `${label} deve ser inteiro >= 0.`);
  }
  return value;
}

function nullableIso(value, label) {
  if (value === null) return null;
  if (typeof value !== "string" || !Number.isFinite(Date.parse(value))) {
    throw operationalError("INVALID_IMPORT", `${label} deve ser ISO-8601 ou null.`);
  }
  return value;
}

function importSnapshotState(state, payload, event) {
  plainObject(payload, "payload");
  exactKeys(
    payload,
    [
      "source",
      "counters",
      "attempts",
      "tasks",
      "activeTask",
      "proposals",
      "activeProposal",
      "escalations",
      "consolidation",
    ],
    ["notes"],
    "payload"
  );
  if (typeof payload.source !== "string" || payload.source.trim() === "") {
    throw operationalError("INVALID_IMPORT", "payload.source deve identificar a origem.");
  }

  const counters = plainObject(payload.counters, "payload.counters");
  exactKeys(
    counters,
    ["nonIdleCycles", "cyclesWithoutGain", "nonIdleSinceConsolidation"],
    [],
    "payload.counters"
  );
  state.counters = {
    nonIdleCycles: nonNegativeInteger(counters.nonIdleCycles, "nonIdleCycles"),
    cyclesWithoutGain: nonNegativeInteger(counters.cyclesWithoutGain, "cyclesWithoutGain"),
    nonIdleSinceConsolidation: nonNegativeInteger(
      counters.nonIdleSinceConsolidation,
      "nonIdleSinceConsolidation"
    ),
  };
  if (state.counters.nonIdleSinceConsolidation > state.counters.nonIdleCycles) {
    throw operationalError(
      "INVALID_IMPORT",
      "nonIdleSinceConsolidation nao pode exceder nonIdleCycles."
    );
  }
  if (state.counters.cyclesWithoutGain > state.counters.nonIdleCycles) {
    throw operationalError(
      "INVALID_IMPORT",
      "cyclesWithoutGain nao pode exceder nonIdleCycles."
    );
  }

  const consolidation = plainObject(payload.consolidation, "payload.consolidation");
  exactKeys(consolidation, ["due", "lastCompletedAt"], [], "payload.consolidation");
  if (typeof consolidation.due !== "boolean") {
    throw operationalError("INVALID_IMPORT", "consolidation.due deve ser booleano.");
  }
  const expectedDue = state.counters.nonIdleSinceConsolidation >= 5;
  if (consolidation.due !== expectedDue) {
    throw operationalError(
      "INVALID_IMPORT",
      `consolidation.due deve ser ${expectedDue} para o contador importado.`
    );
  }
  state.consolidation = {
    due: consolidation.due,
    lastCompletedSeq: null,
    lastCompletedAt: nullableIso(consolidation.lastCompletedAt, "lastCompletedAt"),
  };

  state.attempts = {};
  for (const [scopeId, rawAttempt] of Object.entries(
    plainObject(payload.attempts, "payload.attempts")
  )) {
    const attempt = plainObject(rawAttempt, `attempts.${scopeId}`);
    exactKeys(attempt, ["count", "maxAttempts"], [], `attempts.${scopeId}`);
    const count = nonNegativeInteger(attempt.count, `attempts.${scopeId}.count`);
    const maxAttempts = nonNegativeInteger(
      attempt.maxAttempts,
      `attempts.${scopeId}.maxAttempts`
    );
    if (!scopeId || maxAttempts < 1 || count > maxAttempts) {
      throw operationalError("INVALID_IMPORT", `Tentativa importada invalida: ${scopeId}.`);
    }
    state.attempts[scopeId] = {
      scopeId,
      count,
      maxAttempts,
      importedCount: count,
      charges: [],
    };
  }

  state.tasks = {};
  const liveTasks = [];
  const validTaskStatuses = new Set(Object.keys(TASK_TRANSITIONS));
  for (const [id, rawTask] of Object.entries(plainObject(payload.tasks, "payload.tasks"))) {
    const task = plainObject(rawTask, `tasks.${id}`);
    exactKeys(
      task,
      ["taskType", "status"],
      [
        "reference",
        "instructions",
        "createdAt",
        "updatedAt",
        "result",
        "failureReason",
        "blockedReason",
        "blocker",
        "processedAt",
        "processingReason",
      ],
      `tasks.${id}`
    );
    if (
      !id ||
      typeof task.taskType !== "string" ||
      task.taskType.trim() === "" ||
      !validTaskStatuses.has(task.status)
    ) {
      throw operationalError("INVALID_IMPORT", `Tarefa importada invalida: ${id}.`);
    }
    if (task.status === "completed" && (typeof task.result !== "string" || !task.result)) {
      throw operationalError("INVALID_IMPORT", `Tarefa concluida ${id} exige result.`);
    }
    if (
      task.status === "failed" &&
      (typeof task.failureReason !== "string" || !task.failureReason)
    ) {
      throw operationalError("INVALID_IMPORT", `Tarefa falha ${id} exige failureReason.`);
    }
    if (
      task.status === "blocked" &&
      ((typeof task.blockedReason !== "string" || !task.blockedReason) ||
        (typeof task.blocker !== "string" || !task.blocker))
    ) {
      throw operationalError(
        "INVALID_IMPORT",
        `Tarefa bloqueada ${id} exige blockedReason e blocker.`
      );
    }
    for (const field of ["reference", "instructions"]) {
      if (task[field] !== undefined && task[field] !== null && typeof task[field] !== "string") {
        throw operationalError(
          "INVALID_IMPORT",
          `tasks.${id}.${field} deve ser string ou null.`
        );
      }
    }
    if (task.status !== "completed" && task.result !== undefined && task.result !== null) {
      throw operationalError(
        "INVALID_IMPORT",
        `Somente tarefa completed pode importar result (${id}).`
      );
    }
    if (
      task.status !== "failed" &&
      task.failureReason !== undefined &&
      task.failureReason !== null
    ) {
      throw operationalError(
        "INVALID_IMPORT",
        `Somente tarefa failed pode importar failureReason (${id}).`
      );
    }
    if (
      task.status !== "blocked" &&
      [task.blockedReason, task.blocker].some((value) => value !== undefined && value !== null)
    ) {
      throw operationalError(
        "INVALID_IMPORT",
        `Somente tarefa blocked pode importar blockedReason ou blocker (${id}).`
      );
    }
    const processedAt = nullableIso(task.processedAt ?? null, `tasks.${id}.processedAt`);
    const processingReason = task.processingReason ?? null;
    if (processingReason !== null && (typeof processingReason !== "string" || !processingReason)) {
      throw operationalError(
        "INVALID_IMPORT",
        `tasks.${id}.processingReason deve ser string nao vazia ou null.`
      );
    }
    if (processedAt !== null && !TERMINAL_TASK_STATUSES.has(task.status) && task.status !== "blocked") {
      throw operationalError(
        "INVALID_IMPORT",
        `Tarefa processada ${id} deve estar completed, failed ou blocked.`
      );
    }
    if (processedAt !== null && task.status === "blocked" && processingReason === null) {
      throw operationalError(
        "INVALID_IMPORT",
        `Cancelamento da tarefa bloqueada ${id} exige processingReason.`
      );
    }
    if (processedAt === null && processingReason !== null) {
      throw operationalError(
        "INVALID_IMPORT",
        `tasks.${id}.processingReason exige processedAt.`
      );
    }
    if (processedAt === null) liveTasks.push(id);
    state.tasks[id] = {
      id,
      taskType: task.taskType,
      reference: task.reference ?? null,
      instructions: task.instructions ?? null,
      status: task.status,
      createdAt: nullableIso(task.createdAt ?? event.at, `tasks.${id}.createdAt`),
      updatedAt: nullableIso(task.updatedAt ?? event.at, `tasks.${id}.updatedAt`),
      result: task.result ?? null,
      failureReason: task.failureReason ?? null,
      blockedReason: task.blockedReason ?? null,
      blocker: task.blocker ?? null,
      processedAt,
      processingReason,
      imported: true,
    };
  }
  if (payload.activeTask !== null && typeof payload.activeTask !== "string") {
    throw operationalError("INVALID_IMPORT", "activeTask deve ser string ou null.");
  }
  if (
    liveTasks.length > 1 ||
    (liveTasks.length === 0 && payload.activeTask !== null) ||
    (liveTasks.length === 1 && payload.activeTask !== liveTasks[0])
  ) {
    throw operationalError(
      "INVALID_IMPORT",
      `activeTask diverge das tarefas vivas: ${liveTasks.join(", ") || "nenhuma"}.`
    );
  }
  state.activeTask = payload.activeTask;

  state.proposals = {};
  const liveProposals = [];
  for (const [id, rawProposal] of Object.entries(
    plainObject(payload.proposals, "payload.proposals")
  )) {
    const proposal = plainObject(rawProposal, `proposals.${id}`);
    exactKeys(proposal, ["hypothesisId", "status"], [], `proposals.${id}`);
    if (
      !id ||
      typeof proposal.hypothesisId !== "string" ||
      !proposal.hypothesisId ||
      !PROPOSAL_TRANSITIONS[proposal.status]
    ) {
      throw operationalError("INVALID_IMPORT", `Proposta importada invalida: ${id}.`);
    }
    if (!TERMINAL_PROPOSAL_STATUSES.has(proposal.status)) liveProposals.push(id);
    state.proposals[id] = {
      id,
      hypothesisId: proposal.hypothesisId,
      status: proposal.status,
      history: [{ status: proposal.status, at: event.at, seq: event.seq, imported: true }],
    };
  }
  if (payload.activeProposal !== null && typeof payload.activeProposal !== "string") {
    throw operationalError("INVALID_IMPORT", "activeProposal deve ser string ou null.");
  }
  if (
    liveProposals.length > 1 ||
    (liveProposals.length === 0 && payload.activeProposal !== null) ||
    (liveProposals.length === 1 && payload.activeProposal !== liveProposals[0])
  ) {
    throw operationalError(
      "INVALID_IMPORT",
      `activeProposal diverge das propostas vivas: ${liveProposals.join(", ") || "nenhuma"}.`
    );
  }
  state.activeProposal = payload.activeProposal;

  state.escalations = {};
  for (const [id, rawEscalation] of Object.entries(
    plainObject(payload.escalations, "payload.escalations")
  )) {
    const escalation = plainObject(rawEscalation, `escalations.${id}`);
    exactKeys(
      escalation,
      ["article", "blocking", "status"],
      ["reason", "openedAt", "resolvedAt", "resolution"],
      `escalations.${id}`
    );
    if (
      !id ||
      typeof escalation.article !== "string" ||
      typeof escalation.blocking !== "boolean" ||
      !new Set(["open", "resolved"]).has(escalation.status)
    ) {
      throw operationalError("INVALID_IMPORT", `Escalada importada invalida: ${id}.`);
    }
    if (escalation.status === "resolved" && !escalation.resolvedAt) {
      throw operationalError("INVALID_IMPORT", `Escalada resolvida ${id} exige resolvedAt.`);
    }
    state.escalations[id] = {
      id,
      article: escalation.article,
      blocking: escalation.blocking,
      reason: escalation.reason ?? null,
      status: escalation.status,
      openedAt: nullableIso(escalation.openedAt ?? event.at, `escalations.${id}.openedAt`),
      resolvedAt: nullableIso(
        escalation.resolvedAt ?? null,
        `escalations.${id}.resolvedAt`
      ),
      resolution: escalation.resolution ?? null,
      imported: true,
    };
  }

  state.notes = {};
  for (const [id, rawNote] of Object.entries(plainObject(payload.notes ?? {}, "payload.notes"))) {
    const note = plainObject(rawNote, `notes.${id}`);
    exactKeys(note, ["outcome", "at"], [], `notes.${id}`);
    if (!id || typeof note.outcome !== "string" || !note.outcome) {
      throw operationalError("INVALID_IMPORT", `Nota importada invalida: ${id}.`);
    }
    state.notes[id] = {
      id,
      outcome: note.outcome,
      at: nullableIso(note.at, `notes.${id}.at`),
      seq: event.seq,
      imported: true,
    };
  }

  state.blockingEscalations = openBlockingEscalations(state);
  assertActiveTaskGateCompatibility(state, "INVALID_IMPORT");
}

function openBlockingEscalations(state) {
  return Object.values(state.escalations)
    .filter((item) => item.blocking && item.status === "open")
    .map((item) => item.id)
    .sort();
}

function assertActiveTaskGateCompatibility(state, code) {
  if (!state.activeTask) return;
  const task = state.tasks[state.activeTask];
  if (!task) {
    throw operationalError(code, `activeTask desconhecida: ${state.activeTask}.`);
  }
  const hasBlockingGate = state.blockingEscalations.length > 0;
  if (!hasBlockingGate && !state.consolidation.due) return;
  if (task.status !== "blocked") {
    throw operationalError(
      code,
      `Tarefa ${task.id} deve estar blocked enquanto houver escalada bloqueante ou consolidacao vencida.`
    );
  }
  if (hasBlockingGate && !state.blockingEscalations.includes(task.blocker)) {
    throw operationalError(
      code,
      `blocker de ${task.id} deve referenciar escalada blocking/open (${state.blockingEscalations.join(", ")}).`
    );
  }
}

function applyEvent(state, event) {
  const payload = event.payload;

  if (event.seq === 1 && !new Set(["lab.initialized", "lab.snapshot_imported"]).has(event.type)) {
    throw operationalError(
      "INVALID_EVENT",
      "Primeiro evento deve ser lab.initialized ou lab.snapshot_imported."
    );
  }

  if (event.type === "lab.initialized") {
    if (event.seq !== 1) {
      throw operationalError("INVALID_EVENT", "lab.initialized deve ser o primeiro evento.");
    }
  } else if (event.type === "lab.snapshot_imported") {
    if (event.seq !== 1) {
      throw operationalError("INVALID_EVENT", "lab.snapshot_imported deve ser o primeiro evento.");
    }
    importSnapshotState(state, payload, event);
  } else if (event.type === "cycle.recorded") {
    if (typeof payload.idle !== "boolean" || typeof payload.gain !== "boolean") {
      throw operationalError(
        "INVALID_EVENT",
        "cycle.recorded exige payload.idle e payload.gain booleanos."
      );
    }
    if (payload.idle && payload.gain) {
      throw operationalError("INVALID_EVENT", "Ciclo ocioso nao pode declarar ganho.");
    }
    if (!payload.idle) {
      state.counters.nonIdleCycles += 1;
      state.counters.nonIdleSinceConsolidation += 1;
      state.counters.cyclesWithoutGain = payload.gain
        ? 0
        : state.counters.cyclesWithoutGain + 1;
      if (state.counters.nonIdleSinceConsolidation >= 5) {
        state.consolidation.due = true;
      }
    }
  } else if (event.type === "consolidation.completed") {
    if (!state.consolidation.due) {
      throw operationalError("INVALID_EVENT", "Nao ha passe de consolidacao vencido.");
    }
    state.counters.nonIdleSinceConsolidation = 0;
    state.consolidation.due = false;
    state.consolidation.lastCompletedSeq = event.seq;
    state.consolidation.lastCompletedAt = event.at;
  } else if (event.type === "task.created") {
    const id = requiredString(payload, "id", event);
    requiredString(payload, "taskType", event);
    if (state.activeTask !== null) {
      throw operationalError(
        "INVALID_EVENT",
        `Nao pode criar ${id}: tarefa ${state.activeTask} ainda esta ativa.`
      );
    }
    if (state.tasks[id]) {
      throw operationalError("INVALID_EVENT", `Tarefa duplicada: ${id}.`);
    }
    if (state.consolidation.due) {
      throw operationalError(
        "INVALID_EVENT",
        `Nao pode criar ${id}: passe de consolidacao esta vencido.`
      );
    }
    const blockers = openBlockingEscalations(state);
    if (blockers.length) {
      throw operationalError(
        "INVALID_EVENT",
        `Nao pode criar ${id}: escaladas bloqueantes abertas (${blockers.join(", ")}).`
      );
    }
    state.tasks[id] = {
      id,
      taskType: payload.taskType,
      reference: payload.reference ?? null,
      instructions: payload.instructions ?? null,
      status: "pending",
      createdAt: event.at,
      updatedAt: event.at,
      result: null,
      failureReason: null,
      blockedReason: null,
      blocker: null,
      processedAt: null,
      processingReason: null,
    };
    state.activeTask = id;
  } else if (event.type === "task.status") {
    const id = requiredString(payload, "id", event);
    const status = requiredString(payload, "status", event);
    const task = state.tasks[id];
    if (!task) throw operationalError("INVALID_EVENT", `Tarefa desconhecida: ${id}.`);
    if (state.activeTask !== id || task.processedAt !== null) {
      throw operationalError(
        "INVALID_EVENT",
        `Tarefa ${id} nao e a tarefa viva aguardando processamento.`
      );
    }
    if (!TASK_TRANSITIONS[task.status] || !TASK_TRANSITIONS[task.status].has(status)) {
      throw operationalError(
        "INVALID_EVENT",
        `Transicao de tarefa invalida: ${id} ${task.status} -> ${status}.`
      );
    }
    if (task.status === "blocked" && new Set(["pending", "running"]).has(status)) {
      const blockers = openBlockingEscalations(state);
      if (blockers.length) {
        throw operationalError(
          "INVALID_EVENT",
          `Tarefa ${id} nao pode retomar: escaladas bloqueantes abertas (${blockers.join(", ")}).`
        );
      }
      if (state.consolidation.due) {
        throw operationalError(
          "INVALID_EVENT",
          `Tarefa ${id} nao pode retomar: passe de consolidacao esta vencido.`
        );
      }
    }
    task.status = status;
    task.updatedAt = event.at;
    if (status === "blocked") {
      task.blockedReason = requiredString(payload, "reason", event);
      task.blocker = requiredString(payload, "blocker", event);
    } else {
      task.blockedReason = null;
      task.blocker = null;
    }
    if (status === "completed") task.result = requiredString(payload, "result", event);
    if (status === "failed") task.failureReason = requiredString(payload, "reason", event);
  } else if (event.type === "task.processed") {
    const id = requiredString(payload, "id", event);
    const task = state.tasks[id];
    if (!task) throw operationalError("INVALID_EVENT", `Tarefa desconhecida: ${id}.`);
    if (state.activeTask !== id || task.processedAt !== null) {
      throw operationalError(
        "INVALID_EVENT",
        `Tarefa ${id} nao esta viva ou ja foi processada.`
      );
    }
    if (!TERMINAL_TASK_STATUSES.has(task.status) && task.status !== "blocked") {
      throw operationalError(
        "INVALID_EVENT",
        `Tarefa ${id} so pode ser processada em completed, failed ou blocked.`
      );
    }
    if (task.status === "blocked") {
      task.processingReason = requiredString(payload, "reason", event);
    } else if (payload.reason !== undefined) {
      task.processingReason = requiredString(payload, "reason", event);
    }
    task.processedAt = event.at;
    task.updatedAt = event.at;
    state.activeTask = null;
  } else if (event.type === "attempt.charged") {
    const scopeId = requiredString(payload, "scopeId", event);
    const reason = requiredString(payload, "reason", event);
    const maxAttempts = Number(payload.maxAttempts ?? 2);
    if (!Number.isInteger(maxAttempts) || maxAttempts <= 0) {
      throw operationalError("INVALID_EVENT", "maxAttempts deve ser inteiro positivo.");
    }
    const attempt = state.attempts[scopeId] ?? {
      scopeId,
      count: 0,
      maxAttempts,
      charges: [],
    };
    if (attempt.maxAttempts !== maxAttempts) {
      throw operationalError(
        "INVALID_EVENT",
        `maxAttempts mudou para ${scopeId}: ${attempt.maxAttempts} -> ${maxAttempts}.`
      );
    }
    if (attempt.count >= attempt.maxAttempts) {
      throw operationalError("INVALID_EVENT", `Tentativas esgotadas para ${scopeId}.`);
    }
    if (payload.taskId !== undefined && payload.taskId !== null) {
      const task = state.tasks[payload.taskId];
      if (!task || !TERMINAL_TASK_STATUSES.has(task.status)) {
        throw operationalError(
          "INVALID_EVENT",
          `Tentativa de ${scopeId} referencia tarefa nao terminal: ${payload.taskId}.`
        );
      }
      if (attempt.charges.some((charge) => charge.taskId === payload.taskId)) {
        throw operationalError(
          "INVALID_EVENT",
          `Tarefa ${payload.taskId} ja consumiu tentativa de ${scopeId}.`
        );
      }
    }
    attempt.count += 1;
    attempt.charges.push({
      seq: event.seq,
      at: event.at,
      reason,
      taskId: payload.taskId ?? null,
    });
    state.attempts[scopeId] = attempt;
  } else if (event.type === "note.closed") {
    const id = requiredString(payload, "id", event);
    const outcome = requiredString(payload, "outcome", event);
    if (state.notes[id]) {
      throw operationalError("INVALID_EVENT", `Nota ja fechada: ${id}.`);
    }
    state.notes[id] = { id, outcome, at: event.at, seq: event.seq };
  } else if (event.type === "proposal.transition") {
    const id = requiredString(payload, "id", event);
    const status = requiredString(payload, "status", event);
    if (!PROPOSAL_TRANSITIONS[status]) {
      throw operationalError("INVALID_EVENT", `Status de proposta invalido: ${status}.`);
    }
    const proposal = state.proposals[id];
    if (!proposal) {
      if (status !== "draft" && status !== "in_review") {
        throw operationalError(
          "INVALID_EVENT",
          `Primeiro status de ${id} deve ser draft ou in_review.`
        );
      }
      const hypothesisId = requiredString(payload, "hypothesisId", event);
      if (state.activeProposal !== null) {
        throw operationalError(
          "INVALID_EVENT",
          `Proposta ${state.activeProposal} ainda esta ativa.`
        );
      }
      state.proposals[id] = {
        id,
        hypothesisId,
        status,
        history: [{ status, at: event.at, seq: event.seq }],
      };
      state.activeProposal = id;
    } else {
      if (!PROPOSAL_TRANSITIONS[proposal.status].has(status)) {
        throw operationalError(
          "INVALID_EVENT",
          `Transicao de proposta invalida: ${id} ${proposal.status} -> ${status}.`
        );
      }
      proposal.status = status;
      proposal.history.push({ status, at: event.at, seq: event.seq });
      if (TERMINAL_PROPOSAL_STATUSES.has(status)) state.activeProposal = null;
    }
  } else if (event.type === "escalation.opened") {
    const id = requiredString(payload, "id", event);
    const article = requiredString(payload, "article", event);
    if (state.escalations[id]) {
      throw operationalError("INVALID_EVENT", `Escalada duplicada: ${id}.`);
    }
    state.escalations[id] = {
      id,
      article,
      blocking: payload.blocking !== false,
      reason: payload.reason ?? null,
      status: "open",
      openedAt: event.at,
      resolvedAt: null,
    };
  } else if (event.type === "escalation.resolved") {
    const id = requiredString(payload, "id", event);
    const escalation = state.escalations[id];
    if (!escalation || escalation.status !== "open") {
      throw operationalError("INVALID_EVENT", `Escalada nao esta aberta: ${id}.`);
    }
    escalation.status = "resolved";
    escalation.resolvedAt = event.at;
    escalation.resolution = payload.resolution ?? null;
  } else {
    throw operationalError("INVALID_EVENT", `Tipo de evento desconhecido: ${event.type}.`);
  }

  state.blockingEscalations = openBlockingEscalations(state);
  assertActiveTaskGateCompatibility(state, "INVALID_EVENT");
  state.seq = event.seq;
  state.headHash = event.hash;
  state.lastEventAt = event.at;
  return state;
}

function reduceEvents(events, expectedLab = null) {
  const chain = verifyChain(events, expectedLab);
  const state = initialSnapshot(chain.lab);
  for (const event of events) applyEvent(state, event);
  return state;
}

function appendLine(ledgerPath, event) {
  ensureParent(ledgerPath);
  const fd = fs.openSync(ledgerPath, "a", 0o600);
  try {
    fs.writeFileSync(fd, `${JSON.stringify(event)}\n`, "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

function writeSnapshot(snapshotPath, snapshot) {
  ensureParent(snapshotPath);
  fs.writeFileSync(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`, {
    encoding: "utf8",
    mode: 0o600,
  });
}

function readSnapshot(snapshotPath) {
  try {
    return JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
  } catch (error) {
    throw operationalError(
      "SNAPSHOT_INVALID",
      `Snapshot invalido em ${snapshotPath}: ${error.message}`
    );
  }
}

async function appendEvent(ledgerPath, input, options = {}) {
  const lab = String(input.lab ?? "").trim();
  const type = String(input.type ?? "").trim();
  const payload = input.payload ?? {};
  if (!lab || !type || !payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw operationalError("INVALID_ARGUMENT", "lab, type e payload objeto sao obrigatorios.");
  }

  const lockPath = options.lockPath ?? `${ledgerPath}.lock`;
  const lease = await acquireLease(lockPath, {
    owner: options.owner ?? `${process.pid}`,
    ttlMs: Number(options.ttlMs ?? 10_000),
    waitMs: Number(options.waitMs ?? 5_000),
    resource: `ledger:${path.resolve(ledgerPath)}`,
  });

  try {
    const events = readEvents(ledgerPath);
    if (
      events.length === 0 &&
      !new Set(["lab.initialized", "lab.snapshot_imported"]).has(type)
    ) {
      throw operationalError(
        "INVALID_EVENT",
        "Ledger vazio deve iniciar com lab.initialized ou lab.snapshot_imported."
      );
    }
    if (
      events.length > 0 &&
      new Set(["lab.initialized", "lab.snapshot_imported"]).has(type)
    ) {
      throw operationalError("INVALID_EVENT", "Ledger ja foi inicializado.");
    }
    const chain = verifyChain(events, events.length ? lab : null);
    if (chain.lab && chain.lab !== lab) {
      throw operationalError(
        "INVALID_EVENT",
        `Ledger pertence a ${chain.lab}, nao a ${lab}.`
      );
    }

    const event = {
      version: EVENT_VERSION,
      lab,
      seq: events.length + 1,
      eventId: input.eventId ?? crypto.randomUUID(),
      at: input.at ?? new Date().toISOString(),
      type,
      payload,
      prevHash: events.length ? events[events.length - 1].hash : null,
    };
    event.hash = eventHash(event);

    // O reducer funciona como validacao transacional: evento impossivel nao e
    // escrito, portanto a cadeia nunca precisa de evento compensatorio por erro.
    const snapshot = reduceEvents([...events, event], lab);
    appendLine(ledgerPath, event);
    if (options.snapshotPath) writeSnapshot(options.snapshotPath, snapshot);
    return { event, snapshot };
  } finally {
    releaseLease(lockPath, lease.token);
  }
}

async function initializeLedger(ledgerPath, lab, options = {}) {
  if (fs.existsSync(ledgerPath) && fs.statSync(ledgerPath).size > 0) {
    throw operationalError("LEDGER_EXISTS", `Ledger ja existe: ${ledgerPath}`);
  }
  return appendEvent(
    ledgerPath,
    { lab, type: "lab.initialized", payload: {} },
    options
  );
}

async function importLedgerSnapshot(ledgerPath, lab, payload, options = {}) {
  if (fs.existsSync(ledgerPath) && fs.statSync(ledgerPath).size > 0) {
    throw operationalError("LEDGER_EXISTS", `Ledger ja existe: ${ledgerPath}`);
  }
  return appendEvent(
    ledgerPath,
    { lab, type: "lab.snapshot_imported", payload },
    options
  );
}

function verifyLedger(ledgerPath, options = {}) {
  const events = readEvents(ledgerPath);
  if (events.length === 0) {
    throw operationalError("LEDGER_EMPTY", `Ledger vazio: ${ledgerPath}`);
  }
  const snapshot = reduceEvents(events, options.lab ?? null);
  if (options.snapshotPath) {
    const stored = readSnapshot(options.snapshotPath);
    if (stableStringify(stored) !== stableStringify(snapshot)) {
      throw operationalError(
        "SNAPSHOT_MISMATCH",
        `Snapshot nao corresponde ao ledger no seq ${snapshot.seq}.`
      );
    }
  }
  return {
    ok: true,
    lab: snapshot.lab,
    events: events.length,
    headHash: snapshot.headHash,
    snapshot,
  };
}

function parseCli(argv) {
  const [command, ...rest] = argv;
  const flags = {};
  for (let index = 0; index < rest.length; index += 1) {
    const item = rest[index];
    if (!item.startsWith("--")) {
      throw operationalError("INVALID_ARGUMENT", `Argumento inesperado: ${item}`);
    }
    const key = item.slice(2);
    const value = rest[index + 1];
    if (value === undefined || value.startsWith("--")) {
      throw operationalError("INVALID_ARGUMENT", `Valor ausente para --${key}.`);
    }
    flags[key] = value;
    index += 1;
  }
  return { command, flags };
}

function required(flags, key) {
  if (!flags[key]) throw operationalError("INVALID_ARGUMENT", `--${key} e obrigatorio.`);
  return flags[key];
}

async function main(argv = process.argv.slice(2)) {
  const { command, flags } = parseCli(argv);
  const ledgerPath = required(flags, "ledger");
  const common = {
    snapshotPath: flags.snapshot,
    owner: flags.owner,
    ttlMs: flags["ttl-ms"] ? Number(flags["ttl-ms"]) : undefined,
    waitMs: flags["wait-ms"] ? Number(flags["wait-ms"]) : undefined,
  };
  let result;

  if (command === "init") {
    result = await initializeLedger(ledgerPath, required(flags, "lab"), common);
  } else if (command === "import") {
    let payload;
    try {
      payload = JSON.parse(fs.readFileSync(required(flags, "from"), "utf8"));
    } catch (error) {
      throw operationalError("INVALID_ARGUMENT", `--from nao contem JSON valido: ${error.message}`);
    }
    result = await importLedgerSnapshot(
      ledgerPath,
      required(flags, "lab"),
      payload,
      common
    );
  } else if (command === "append") {
    let payload;
    try {
      payload = JSON.parse(flags.payload ?? "{}");
    } catch (error) {
      throw operationalError("INVALID_ARGUMENT", `--payload nao e JSON valido: ${error.message}`);
    }
    result = await appendEvent(
      ledgerPath,
      {
        lab: required(flags, "lab"),
        type: required(flags, "type"),
        payload,
        at: flags.at,
        eventId: flags["event-id"],
      },
      common
    );
  } else if (command === "derive") {
    const verified = verifyLedger(ledgerPath, { lab: flags.lab });
    if (flags.snapshot) writeSnapshot(flags.snapshot, verified.snapshot);
    result = verified.snapshot;
  } else if (command === "verify") {
    result = verifyLedger(ledgerPath, {
      lab: flags.lab,
      snapshotPath: flags.snapshot,
    });
  } else if (command === "show") {
    result = verifyLedger(ledgerPath, { lab: flags.lab }).snapshot;
  } else {
    throw operationalError(
      "INVALID_ARGUMENT",
      "Uso: ledger-operacional.js init|import|append|derive|verify|show --ledger <arquivo> [flags]"
    );
  }
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

module.exports = {
  appendEvent,
  applyEvent,
  eventHash,
  initializeLedger,
  importLedgerSnapshot,
  initialSnapshot,
  readEvents,
  reduceEvents,
  verifyChain,
  verifyLedger,
  writeSnapshot,
};

if (require.main === module) {
  main().catch((error) => {
    process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`);
    process.exitCode = 1;
  });
}
