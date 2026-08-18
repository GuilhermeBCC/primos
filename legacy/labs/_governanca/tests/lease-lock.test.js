"use strict";

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const {
  acquireLease,
  allocateOp,
  readLease,
  readReservations,
  releaseLease,
  renewLease,
} = require("../ferramentas/lease-lock.js");

function temporaryDirectory(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "lease-lock-"));
  t.after(() => {
    const resolved = path.resolve(root);
    assert.ok(resolved.startsWith(path.resolve(os.tmpdir())));
    fs.rmSync(resolved, { recursive: true, force: true });
  });
  return root;
}

test("lease exige token, renova e libera", async (t) => {
  const root = temporaryDirectory(t);
  const lock = path.join(root, "resource.lock");
  let clock = Date.parse("2026-08-04T00:00:00.000Z");
  const now = () => clock;

  const lease = await acquireLease(lock, {
    owner: "executor-A",
    ttlMs: 1_000,
    now,
  });
  await assert.rejects(
    acquireLease(lock, { owner: "executor-B", ttlMs: 1_000, now }),
    (error) => error.code === "LOCK_BUSY"
  );
  assert.throws(
    () => renewLease(lock, "token-errado", 1_000, { now }),
    (error) => error.code === "TOKEN_MISMATCH"
  );

  clock += 500;
  const renewed = renewLease(lock, lease.token, 2_000, { now });
  assert.equal(renewed.expiresAt, "2026-08-04T00:00:02.500Z");
  assert.throws(
    () => releaseLease(lock, "token-errado"),
    (error) => error.code === "TOKEN_MISMATCH"
  );
  assert.equal(releaseLease(lock, lease.token), true);
  assert.equal(readLease(lock), null);
});

test("lease expirada pode ser recuperada", async (t) => {
  const root = temporaryDirectory(t);
  const lock = path.join(root, "expired.lock");
  let clock = Date.parse("2026-08-04T00:00:00.000Z");
  const now = () => clock;
  const first = await acquireLease(lock, { owner: "A", ttlMs: 100, now });

  clock += 101;
  const second = await acquireLease(lock, { owner: "B", ttlMs: 100, now });
  assert.notEqual(second.token, first.token);
  assert.equal(readLease(lock).owner, "B");
  assert.equal(releaseLease(lock, second.token), true);
});

test("renovacao incompleta preserva a ultima lease integra", async (t) => {
  const root = temporaryDirectory(t);
  const lock = path.join(root, "partial-renew.lock");
  const lease = await acquireLease(lock, { owner: "A", ttlMs: 10_000 });
  fs.appendFileSync(lock, '{"version":1,"generation":2');

  const recovered = readLease(lock);
  assert.equal(recovered.token, lease.token);
  assert.equal(recovered.generation, 1);
  assert.equal(releaseLease(lock, lease.token), true);
});

test("alocador OP considera ROADMAP e reservas sob lock", async (t) => {
  const root = temporaryDirectory(t);
  const lock = path.join(root, "op.lock");
  const roadmap = path.join(root, "ROADMAP.md");
  const reservations = path.join(root, "op-reservations.jsonl");
  fs.writeFileSync(
    roadmap,
    "# Roadmap\n\n- OP-007 antiga\n- OP-010 atual\n- referencia repetida OP-010\n",
    "utf8"
  );

  const allocated = await Promise.all(
    ["diretor-A", "diretor-B", "diretor-C"].map((owner) =>
      allocateOp({
        lockPath: lock,
        roadmapPath: roadmap,
        reservationsPath: reservations,
        owner,
        waitMs: 2_000,
      })
    )
  );
  assert.deepEqual(
    allocated.map((item) => item.number).sort((a, b) => a - b),
    [11, 12, 13]
  );

  const stored = readReservations(reservations);
  assert.equal(stored.length, 3);
  assert.deepEqual(
    stored.map((item) => item.opId),
    ["OP-011", "OP-012", "OP-013"]
  );
  assert.equal(stored[1].prevHash, stored[0].hash);
  assert.equal(stored[2].prevHash, stored[1].hash);
  assert.equal(fs.existsSync(lock), false);
});

test("reservas adulteradas sao rejeitadas", async (t) => {
  const root = temporaryDirectory(t);
  const lock = path.join(root, "op.lock");
  const roadmap = path.join(root, "ROADMAP.md");
  const reservations = path.join(root, "op-reservations.jsonl");
  fs.writeFileSync(roadmap, "# Roadmap\nOP-003\n", "utf8");
  await allocateOp({ lockPath: lock, roadmapPath: roadmap, reservationsPath: reservations });

  const text = fs.readFileSync(reservations, "utf8");
  fs.writeFileSync(reservations, text.replace('"opId":"OP-004"', '"opId":"OP-999"'));
  assert.throws(() => readReservations(reservations), /hash invalido/);
});

test("CLI aloca OP e verifica reservas", (t) => {
  const root = temporaryDirectory(t);
  const lock = path.join(root, "cli-op.lock");
  const roadmap = path.join(root, "ROADMAP.md");
  const reservations = path.join(root, "op-reservations.jsonl");
  const cli = path.resolve(__dirname, "../ferramentas/lease-lock.js");
  fs.writeFileSync(roadmap, "# Roadmap\nOP-099\n", "utf8");

  const allocated = spawnSync(
    process.execPath,
    [
      cli,
      "allocate-op",
      "--lock",
      lock,
      "--roadmap",
      roadmap,
      "--reservations",
      reservations,
      "--owner",
      "cli-test",
    ],
    { encoding: "utf8" }
  );
  assert.equal(allocated.status, 0, allocated.stderr);
  assert.equal(JSON.parse(allocated.stdout).opId, "OP-100");

  const verified = spawnSync(
    process.execPath,
    [cli, "verify-reservations", "--reservations", reservations],
    { encoding: "utf8" }
  );
  assert.equal(verified.status, 0, verified.stderr);
  assert.equal(JSON.parse(verified.stdout).count, 1);
});
