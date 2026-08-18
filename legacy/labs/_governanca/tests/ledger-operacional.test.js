"use strict";

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const {
  appendEvent,
  importLedgerSnapshot,
  initializeLedger,
  verifyLedger,
  writeSnapshot,
} = require("../ferramentas/ledger-operacional.js");

function temporaryDirectory(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "ledger-operacional-"));
  t.after(() => {
    const resolved = path.resolve(root);
    assert.ok(resolved.startsWith(path.resolve(os.tmpdir())));
    fs.rmSync(resolved, { recursive: true, force: true });
  });
  return root;
}

test("ledger encadeia eventos e deriva snapshot operacional", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "ICG.jsonl");
  const snapshot = path.join(root, "ICG.snapshot.json");

  await initializeLedger(ledger, "ICG", { snapshotPath: snapshot });
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "escalation.opened",
      payload: { id: "ESC-001", article: "7.6", blocking: true },
    },
    { snapshotPath: snapshot }
  );

  await assert.rejects(
    appendEvent(ledger, {
      lab: "ICG",
      type: "task.created",
      payload: { id: "T-001", taskType: "exploration" },
    }),
    /escaladas bloqueantes abertas/
  );

  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "escalation.resolved",
      payload: { id: "ESC-001", resolution: "decisao do dono" },
    },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "task.created",
      payload: { id: "T-001", taskType: "exploration", reference: "B-001" },
    },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    { lab: "ICG", type: "task.status", payload: { id: "T-001", status: "running" } },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "task.status",
      payload: { id: "T-001", status: "completed", result: "N-001.md" },
    },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "attempt.charged",
      payload: { scopeId: "H1", taskId: "T-001", reason: "execucao cientifica" },
    },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "note.closed",
      payload: { id: "N-001", outcome: "virou ICG-P-001" },
    },
    { snapshotPath: snapshot }
  );
  assert.equal(verifyLedger(ledger).snapshot.activeTask, "T-001");
  await assert.rejects(
    appendEvent(ledger, {
      lab: "ICG",
      type: "task.created",
      payload: { id: "T-002-ANTES", taskType: "pre-review" },
    }),
    /ainda esta ativa/
  );
  await appendEvent(
    ledger,
    { lab: "ICG", type: "task.processed", payload: { id: "T-001" } },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "proposal.transition",
      payload: { id: "ICG-P-001", hypothesisId: "H1", status: "in_review" },
    },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "proposal.transition",
      payload: { id: "ICG-P-001", status: "withdrawn" },
    },
    { snapshotPath: snapshot }
  );

  for (let index = 0; index < 5; index += 1) {
    await appendEvent(
      ledger,
      {
        lab: "ICG",
        type: "cycle.recorded",
        payload: { idle: false, gain: index === 4 },
      },
      { snapshotPath: snapshot }
    );
  }

  await assert.rejects(
    appendEvent(ledger, {
      lab: "ICG",
      type: "task.created",
      payload: { id: "T-002", taskType: "pre-review" },
    }),
    /passe de consolidacao esta vencido/
  );
  await appendEvent(
    ledger,
    { lab: "ICG", type: "consolidation.completed", payload: {} },
    { snapshotPath: snapshot }
  );
  await appendEvent(
    ledger,
    {
      lab: "ICG",
      type: "task.created",
      payload: { id: "T-002", taskType: "pre-review" },
    },
    { snapshotPath: snapshot }
  );

  const verified = verifyLedger(ledger, { snapshotPath: snapshot });
  assert.equal(verified.ok, true);
  assert.equal(verified.snapshot.activeTask, "T-002");
  assert.equal(verified.snapshot.tasks["T-001"].result, "N-001.md");
  assert.ok(verified.snapshot.tasks["T-001"].processedAt);
  assert.equal(verified.snapshot.attempts.H1.count, 1);
  assert.equal(verified.snapshot.proposals["ICG-P-001"].status, "withdrawn");
  assert.equal(verified.snapshot.activeProposal, null);
  assert.equal(verified.snapshot.consolidation.due, false);
  assert.equal(verified.snapshot.counters.nonIdleCycles, 5);
});

test("blocked permanece ativo e task.processed libera somente estados permitidos", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "BLOCKED.jsonl");
  await initializeLedger(ledger, "BLOCKED");

  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.created",
    payload: { id: "T-001", taskType: "exploration" },
  });
  await assert.rejects(
    appendEvent(ledger, {
      lab: "BLOCKED",
      type: "task.processed",
      payload: { id: "T-001" },
    }),
    /so pode ser processada/
  );
  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.status",
    payload: {
      id: "T-001",
      status: "blocked",
      reason: "aguardando dado",
      blocker: "DATASET-A",
    },
  });
  let state = verifyLedger(ledger).snapshot;
  assert.equal(state.activeTask, "T-001");
  assert.equal(state.tasks["T-001"].blockedReason, "aguardando dado");

  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.status",
    payload: { id: "T-001", status: "running" },
  });
  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.status",
    payload: {
      id: "T-001",
      status: "blocked",
      reason: "dependencia removida do escopo",
      blocker: "OWNER",
    },
  });
  await assert.rejects(
    appendEvent(ledger, {
      lab: "BLOCKED",
      type: "task.processed",
      payload: { id: "T-001" },
    }),
    /payload.reason/
  );
  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.processed",
    payload: { id: "T-001", reason: "cancelada pelo diretor" },
  });
  state = verifyLedger(ledger).snapshot;
  assert.equal(state.activeTask, null);
  assert.equal(state.tasks["T-001"].status, "blocked");
  assert.equal(state.tasks["T-001"].processingReason, "cancelada pelo diretor");

  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.created",
    payload: { id: "T-002", taskType: "review" },
  });
  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.status",
    payload: {
      id: "T-002",
      status: "blocked",
      reason: "replanejamento",
      blocker: "PLAN",
    },
  });
  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.status",
    payload: { id: "T-002", status: "pending" },
  });
  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.status",
    payload: { id: "T-002", status: "failed", reason: "falha reproduzida" },
  });
  state = verifyLedger(ledger).snapshot;
  assert.equal(state.activeTask, "T-002");
  await appendEvent(ledger, {
    lab: "BLOCKED",
    type: "task.processed",
    payload: { id: "T-002" },
  });
  assert.equal(verifyLedger(ledger).snapshot.activeTask, null);
});

function validImportPayload() {
  return {
    source: "migracao manual validada do ESTADO.md",
    counters: {
      nonIdleCycles: 12,
      cyclesWithoutGain: 2,
      nonIdleSinceConsolidation: 2,
    },
    attempts: { H1: { count: 1, maxAttempts: 2 } },
    tasks: {
      "T-008": {
        taskType: "review",
        status: "completed",
        result: "resultado legado",
        processedAt: "2026-08-01T10:00:00.000Z",
      },
      "T-009": {
        taskType: "exploration",
        status: "blocked",
        blockedReason: "aguardando amostra",
        blocker: "DATASET-A",
      },
    },
    activeTask: "T-009",
    proposals: {
      "MER-P-005": { hypothesisId: "H1", status: "in_review" },
    },
    activeProposal: "MER-P-005",
    escalations: {},
    consolidation: {
      due: false,
      lastCompletedAt: "2026-07-31T10:00:00.000Z",
    },
    notes: {
      "N-001": { outcome: "incorporada", at: "2026-08-01T09:00:00.000Z" },
    },
  };
}

test("snapshot legado entra como um unico evento verificavel sem reencenar historico", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "MER.jsonl");
  const snapshot = path.join(root, "MER.snapshot.json");
  const imported = await importLedgerSnapshot(
    ledger,
    "MER",
    validImportPayload(),
    { snapshotPath: snapshot }
  );

  assert.equal(imported.event.seq, 1);
  assert.equal(imported.event.type, "lab.snapshot_imported");
  const verified = verifyLedger(ledger, { snapshotPath: snapshot });
  assert.equal(verified.events, 1);
  assert.equal(verified.snapshot.activeTask, "T-009");
  assert.equal(verified.snapshot.tasks["T-008"].processedAt, "2026-08-01T10:00:00.000Z");
  assert.equal(verified.snapshot.attempts.H1.importedCount, 1);

  await appendEvent(ledger, {
    lab: "MER",
    type: "task.status",
    payload: { id: "T-009", status: "completed", result: "amostra recebida" },
  });
  assert.equal(verifyLedger(ledger).snapshot.activeTask, "T-009");
});

test("importacao aceita tarefa blocked sob escalada aberta e consolidacao vencida", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "BLOCKED-GATES.jsonl");
  const payload = validImportPayload();
  payload.counters.nonIdleSinceConsolidation = 5;
  payload.consolidation.due = true;
  payload.tasks["T-009"].blocker = "ESC-007";
  payload.escalations["ESC-007"] = {
    article: "7.6",
    blocking: true,
    status: "open",
    reason: "decisao do diretor pendente",
  };

  await importLedgerSnapshot(ledger, "BLOCKED-GATES", payload);
  let state = verifyLedger(ledger).snapshot;
  assert.equal(state.activeTask, "T-009");
  assert.deepEqual(state.blockingEscalations, ["ESC-007"]);
  assert.equal(state.consolidation.due, true);

  await assert.rejects(
    appendEvent(ledger, {
      lab: "BLOCKED-GATES",
      type: "task.status",
      payload: { id: "T-009", status: "running" },
    }),
    /escaladas bloqueantes abertas/
  );
  await appendEvent(ledger, {
    lab: "BLOCKED-GATES",
    type: "consolidation.completed",
    payload: {},
  });
  await assert.rejects(
    appendEvent(ledger, {
      lab: "BLOCKED-GATES",
      type: "task.status",
      payload: { id: "T-009", status: "pending" },
    }),
    /escaladas bloqueantes abertas/
  );
  await appendEvent(ledger, {
    lab: "BLOCKED-GATES",
    type: "escalation.resolved",
    payload: { id: "ESC-007", resolution: "decisao registrada" },
  });
  await appendEvent(ledger, {
    lab: "BLOCKED-GATES",
    type: "task.status",
    payload: { id: "T-009", status: "running" },
  });
  state = verifyLedger(ledger).snapshot;
  assert.equal(state.tasks["T-009"].status, "running");
  assert.equal(state.consolidation.due, false);
  assert.deepEqual(state.blockingEscalations, []);
});

test("blocked nao retoma enquanto apenas a consolidacao estiver vencida", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "DUE.jsonl");
  const payload = validImportPayload();
  payload.counters.nonIdleSinceConsolidation = 5;
  payload.consolidation.due = true;

  await importLedgerSnapshot(ledger, "DUE", payload);
  await assert.rejects(
    appendEvent(ledger, {
      lab: "DUE",
      type: "task.status",
      payload: { id: "T-009", status: "running" },
    }),
    /passe de consolidacao esta vencido/
  );
  assert.equal(verifyLedger(ledger).snapshot.tasks["T-009"].status, "blocked");
});

test("importacao inconsistente falha fechada e nao grava evento", async (t) => {
  const root = temporaryDirectory(t);
  const corruptions = [
    (payload) => {
      payload.activeTask = null;
    },
    (payload) => {
      payload.tasks["T-009"].processedAt = "2026-08-01T11:00:00.000Z";
    },
    (payload) => {
      payload.counters.cyclesWithoutGain = 13;
    },
    (payload) => {
      payload.unrecognized = true;
    },
    (payload) => {
      payload.escalations["ESC-009"] = {
        article: "7.6",
        blocking: true,
        status: "open",
      };
      payload.tasks["T-009"].blocker = "OUTRA-ESCALADA";
    },
    (payload) => {
      payload.escalations["ESC-009"] = {
        article: "7.6",
        blocking: true,
        status: "open",
      };
      payload.tasks["T-009"].status = "running";
      delete payload.tasks["T-009"].blockedReason;
      delete payload.tasks["T-009"].blocker;
    },
  ];

  for (let index = 0; index < corruptions.length; index += 1) {
    const payload = validImportPayload();
    corruptions[index](payload);
    const ledger = path.join(root, `INVALID-${index}.jsonl`);
    await assert.rejects(importLedgerSnapshot(ledger, "INVALID", payload), /./);
    assert.equal(fs.existsSync(ledger), false);
  }
});

test("verificacao detecta adulteracao da cadeia", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "CTB.jsonl");
  await initializeLedger(ledger, "CTB");
  await appendEvent(ledger, {
    lab: "CTB",
    type: "task.created",
    payload: { id: "T-001", taskType: "review" },
  });

  const text = fs.readFileSync(ledger, "utf8");
  fs.writeFileSync(ledger, text.replace('"taskType":"review"', '"taskType":"confirmation"'));
  assert.throws(() => verifyLedger(ledger), /hash invalido/);
});

test("verificacao rejeita snapshot defasado", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "MER.jsonl");
  const snapshot = path.join(root, "MER.snapshot.json");
  const initialized = await initializeLedger(ledger, "MER");
  writeSnapshot(snapshot, initialized.snapshot);

  await appendEvent(ledger, {
    lab: "MER",
    type: "cycle.recorded",
    payload: { idle: false, gain: false },
  });
  assert.throws(
    () => verifyLedger(ledger, { snapshotPath: snapshot }),
    /Snapshot nao corresponde/
  );
});

test("evento invalido nao e anexado", async (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "IPR.jsonl");
  await initializeLedger(ledger, "IPR");
  const before = fs.readFileSync(ledger, "utf8");

  await assert.rejects(
    appendEvent(ledger, {
      lab: "IPR",
      type: "task.status",
      payload: { id: "T-404", status: "completed" },
    }),
    /Tarefa desconhecida/
  );
  assert.equal(fs.readFileSync(ledger, "utf8"), before);
});

test("CLI inicializa, anexa e verifica", (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "CLI.jsonl");
  const snapshot = path.join(root, "CLI.snapshot.json");
  const cli = path.resolve(__dirname, "../ferramentas/ledger-operacional.js");

  const run = (...args) =>
    spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
  const initialized = run(
    "init",
    "--ledger",
    ledger,
    "--lab",
    "CLI",
    "--snapshot",
    snapshot
  );
  assert.equal(initialized.status, 0, initialized.stderr);

  const appended = run(
    "append",
    "--ledger",
    ledger,
    "--lab",
    "CLI",
    "--type",
    "cycle.recorded",
    "--payload",
    JSON.stringify({ idle: false, gain: true }),
    "--snapshot",
    snapshot
  );
  assert.equal(appended.status, 0, appended.stderr);

  const verified = run("verify", "--ledger", ledger, "--snapshot", snapshot);
  assert.equal(verified.status, 0, verified.stderr);
  assert.equal(JSON.parse(verified.stdout).events, 2);
});

test("CLI importa snapshot legado como evento inicial", (t) => {
  const root = temporaryDirectory(t);
  const ledger = path.join(root, "CLI-IMPORT.jsonl");
  const seed = path.join(root, "seed.json");
  const cli = path.resolve(__dirname, "../ferramentas/ledger-operacional.js");
  const payload = validImportPayload();
  fs.writeFileSync(seed, JSON.stringify(payload), "utf8");

  const imported = spawnSync(
    process.execPath,
    [cli, "import", "--ledger", ledger, "--lab", "CLI-IMPORT", "--from", seed],
    { encoding: "utf8" }
  );
  assert.equal(imported.status, 0, imported.stderr);
  const result = JSON.parse(imported.stdout);
  assert.equal(result.event.type, "lab.snapshot_imported");
  assert.equal(result.snapshot.activeTask, "T-009");

  const verified = spawnSync(
    process.execPath,
    [cli, "verify", "--ledger", ledger, "--lab", "CLI-IMPORT"],
    { encoding: "utf8" }
  );
  assert.equal(verified.status, 0, verified.stderr);
  assert.equal(JSON.parse(verified.stdout).events, 1);
});
