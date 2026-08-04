#!/usr/bin/env node
"use strict";

// Lease de arquivo e alocador serial de IDs OP.
//
// O lock nasce exclusivamente com open(..., "wx"). O token impede que um
// processo libere ou renove a lease de outro. O TTL permite recuperar locks
// abandonados sem transformar um crash em bloqueio permanente.

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const LEASE_VERSION = 1;
const RESERVATION_VERSION = 1;

function operationalError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function ensurePositiveInteger(value, name) {
  if (!Number.isInteger(value) || value <= 0) {
    throw operationalError("INVALID_ARGUMENT", `${name} deve ser inteiro positivo.`);
  }
}

function ensureParent(filePath) {
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
}

function stableValue(value) {
  if (Array.isArray(value)) return value.map(stableValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, stableValue(value[key])])
    );
  }
  return value;
}

function stableStringify(value) {
  return JSON.stringify(stableValue(value));
}

function sha256(value) {
  return crypto.createHash("sha256").update(value, "utf8").digest("hex");
}

function writeExclusiveJson(filePath, value) {
  ensureParent(filePath);
  const fd = fs.openSync(filePath, "wx", 0o600);
  try {
    fs.writeFileSync(fd, `${JSON.stringify(value)}\n`, "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

function readLease(lockPath) {
  let text;
  try {
    text = fs.readFileSync(lockPath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }

  return parseLeaseHistory(text, lockPath);
}

function parseLeaseHistory(text, source) {
  const endedWithNewline = /\r?\n$/.test(text);
  const rawLines = text.split(/\r?\n/);
  if (endedWithNewline) rawLines.pop();

  // Uma queda durante append pode deixar apenas a ultima linha incompleta. A
  // renovacao anterior continua valida e expira pelo TTL; qualquer corrupcao
  // em linha ja terminada permanece erro duro.
  if (!endedWithNewline && rawLines.length) {
    try {
      JSON.parse(rawLines[rawLines.length - 1]);
    } catch (_) {
      rawLines.pop();
    }
  }
  if (!rawLines.length) {
    throw operationalError("LOCK_CORRUPT", `Lock vazio ou incompleto em ${source}.`);
  }

  let previous = null;
  for (let index = 0; index < rawLines.length; index += 1) {
    let lease;
    try {
      lease = JSON.parse(rawLines[index]);
    } catch (error) {
      throw operationalError(
        "LOCK_CORRUPT",
        `Linha ${index + 1} do lock ${source} e invalida: ${error.message}`
      );
    }
    if (
      lease.version !== LEASE_VERSION ||
      typeof lease.token !== "string" ||
      typeof lease.expiresAt !== "string" ||
      !Number.isInteger(lease.generation) ||
      lease.generation !== index + 1
    ) {
      throw operationalError(
        "LOCK_CORRUPT",
        `Campos obrigatorios invalidos na linha ${index + 1} de ${source}.`
      );
    }
    if (
      previous &&
      (lease.token !== previous.token ||
        lease.acquiredAt !== previous.acquiredAt ||
        Date.parse(lease.expiresAt) <= Date.parse(previous.expiresAt))
    ) {
      throw operationalError(
        "LOCK_CORRUPT",
        `Historico de renovacao invalido na linha ${index + 1} de ${source}.`
      );
    }
    previous = lease;
  }
  return previous;
}

function isExpired(lease, nowMs = Date.now()) {
  const expiresMs = Date.parse(lease.expiresAt);
  if (!Number.isFinite(expiresMs)) {
    throw operationalError("LOCK_CORRUPT", `expiresAt invalido: ${lease.expiresAt}`);
  }
  return expiresMs <= nowMs;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function tryReapExpired(lockPath, observedLease, nowMs) {
  if (!isExpired(observedLease, nowMs)) return false;

  const stalePath = `${lockPath}.stale-${crypto.randomUUID()}`;
  try {
    fs.renameSync(lockPath, stalePath);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EEXIST" || error.code === "EPERM") {
      return false;
    }
    throw error;
  }

  let movedLease;
  try {
    movedLease = readLease(stalePath);
  } catch (error) {
    // Um lock corrompido nao e apagado silenciosamente. Ele fica com nome
    // .stale-* para auditoria e a aquisicao falha explicitamente.
    throw operationalError(
      "LOCK_CORRUPT",
      `Lock movido para auditoria em ${stalePath}: ${error.message}`
    );
  }

  // Se houve renovacao entre a leitura e o rename, restaura a lease. O token e
  // expiresAt formam a observacao que estamos autorizados a remover.
  if (
    movedLease.token !== observedLease.token ||
    movedLease.expiresAt !== observedLease.expiresAt ||
    !isExpired(movedLease, nowMs)
  ) {
    try {
      fs.renameSync(stalePath, lockPath);
    } catch (error) {
      throw operationalError(
        "LOCK_RACE",
        `Lease mudou durante recuperacao e nao pode ser restaurada: ${error.message}`
      );
    }
    return false;
  }

  fs.unlinkSync(stalePath);
  return true;
}

async function acquireLease(lockPath, options = {}) {
  const ttlMs = Number(options.ttlMs ?? 30_000);
  const waitMs = Number(options.waitMs ?? 0);
  const retryMs = Number(options.retryMs ?? 25);
  const owner = String(options.owner ?? `${process.pid}`);
  const resource = String(options.resource ?? path.resolve(lockPath));
  const now = typeof options.now === "function" ? options.now : Date.now;

  ensurePositiveInteger(ttlMs, "ttlMs");
  if (!Number.isInteger(waitMs) || waitMs < 0) {
    throw operationalError("INVALID_ARGUMENT", "waitMs deve ser inteiro >= 0.");
  }
  ensurePositiveInteger(retryMs, "retryMs");

  const deadline = now() + waitMs;
  while (true) {
    const nowMs = now();
    const token = crypto.randomUUID();
    const lease = {
      version: LEASE_VERSION,
      generation: 1,
      resource,
      token,
      owner,
      pid: process.pid,
      acquiredAt: new Date(nowMs).toISOString(),
      renewedAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + ttlMs).toISOString(),
    };

    try {
      writeExclusiveJson(lockPath, lease);
      return lease;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }

    const current = readLease(lockPath);
    if (!current) continue;
    if (isExpired(current, nowMs)) {
      if (tryReapExpired(lockPath, current, nowMs)) continue;
    }

    if (nowMs >= deadline) {
      throw operationalError(
        "LOCK_BUSY",
        `Recurso ocupado por ${current.owner} ate ${current.expiresAt}.`
      );
    }
    await sleep(Math.min(retryMs, Math.max(1, deadline - nowMs)));
  }
}

function renewLease(lockPath, token, ttlMs, options = {}) {
  ttlMs = Number(ttlMs);
  ensurePositiveInteger(ttlMs, "ttlMs");
  const now = typeof options.now === "function" ? options.now : Date.now;
  const nowMs = now();
  const lease = readLease(lockPath);
  if (!lease) throw operationalError("LOCK_NOT_FOUND", `Lock ausente: ${lockPath}`);
  if (lease.token !== token) {
    throw operationalError("TOKEN_MISMATCH", "Token nao pertence a esta lease.");
  }
  if (isExpired(lease, nowMs)) {
    throw operationalError("LEASE_EXPIRED", `Lease expirou em ${lease.expiresAt}.`);
  }

  const renewed = {
    ...lease,
    generation: lease.generation + 1,
    renewedAt: new Date(nowMs).toISOString(),
    expiresAt: new Date(nowMs + ttlMs).toISOString(),
  };
  const fd = fs.openSync(lockPath, "a");
  try {
    fs.writeFileSync(fd, `${JSON.stringify(renewed)}\n`, "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }

  const confirmed = readLease(lockPath);
  if (
    !confirmed ||
    confirmed.token !== token ||
    confirmed.generation !== renewed.generation ||
    confirmed.expiresAt !== renewed.expiresAt
  ) {
    throw operationalError("LOCK_RACE", "Lease mudou durante a renovacao.");
  }
  return renewed;
}

function releaseLease(lockPath, token) {
  const lease = readLease(lockPath);
  if (!lease) return false;
  if (lease.token !== token) {
    throw operationalError("TOKEN_MISMATCH", "Token nao pertence a esta lease.");
  }

  const releasedPath = `${lockPath}.released-${crypto.randomUUID()}`;
  fs.renameSync(lockPath, releasedPath);
  let moved;
  try {
    moved = readLease(releasedPath);
  } catch (error) {
    throw operationalError("LOCK_CORRUPT", `Lock movido esta corrompido: ${error.message}`);
  }
  if (moved.token !== token) {
    try {
      fs.renameSync(releasedPath, lockPath);
    } catch (_) {
      // A falha de restauracao sera reportada pelo erro principal abaixo.
    }
    throw operationalError("LOCK_RACE", "Lease mudou durante a liberacao.");
  }
  fs.unlinkSync(releasedPath);
  return true;
}

function reservationHash(reservation) {
  const unsigned = { ...reservation };
  delete unsigned.hash;
  return sha256(stableStringify(unsigned));
}

function readReservations(reservationsPath) {
  if (!fs.existsSync(reservationsPath)) return [];
  const lines = fs
    .readFileSync(reservationsPath, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");
  const reservations = [];
  let previousHash = null;
  let previousNumber = 0;
  const usedNumbers = new Set();

  for (let index = 0; index < lines.length; index += 1) {
    let reservation;
    try {
      reservation = JSON.parse(lines[index]);
    } catch (error) {
      throw operationalError(
        "RESERVATION_CORRUPT",
        `Reserva ${index + 1} nao e JSON valido: ${error.message}`
      );
    }
    const expectedSeq = index + 1;
    if (reservation.version !== RESERVATION_VERSION) {
      throw operationalError("RESERVATION_CORRUPT", `Versao invalida na reserva ${expectedSeq}.`);
    }
    if (reservation.seq !== expectedSeq) {
      throw operationalError(
        "RESERVATION_CORRUPT",
        `Sequencia esperada ${expectedSeq}, obtida ${reservation.seq}.`
      );
    }
    if (reservation.prevHash !== previousHash) {
      throw operationalError("RESERVATION_CORRUPT", `prevHash invalido na reserva ${expectedSeq}.`);
    }
    if (reservation.hash !== reservationHash(reservation)) {
      throw operationalError("RESERVATION_CORRUPT", `hash invalido na reserva ${expectedSeq}.`);
    }
    const idMatch = typeof reservation.opId === "string"
      ? reservation.opId.match(/^OP-(\d{3,})$/)
      : null;
    if (
      !idMatch ||
      !Number.isInteger(reservation.number) ||
      reservation.number < 1 ||
      Number(idMatch[1]) !== reservation.number
    ) {
      throw operationalError("RESERVATION_CORRUPT", `ID OP invalido na reserva ${expectedSeq}.`);
    }
    if (usedNumbers.has(reservation.number) || reservation.number <= previousNumber) {
      throw operationalError(
        "RESERVATION_CORRUPT",
        `Numero OP duplicado ou fora de ordem na reserva ${expectedSeq}.`
      );
    }
    reservations.push(reservation);
    usedNumbers.add(reservation.number);
    previousNumber = reservation.number;
    previousHash = reservation.hash;
  }
  return reservations;
}

function roadmapNumbers(roadmapPath) {
  const text = fs.readFileSync(roadmapPath, "utf8");
  return [...text.matchAll(/\bOP-(\d{3,})\b/g)].map((match) => Number(match[1]));
}

function appendReservation(reservationsPath, reservation) {
  ensureParent(reservationsPath);
  const fd = fs.openSync(reservationsPath, "a", 0o600);
  try {
    fs.writeFileSync(fd, `${JSON.stringify(reservation)}\n`, "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

async function allocateOp(options) {
  const {
    lockPath,
    roadmapPath,
    reservationsPath,
    owner = `${process.pid}`,
    ttlMs = 30_000,
    waitMs = 5_000,
  } = options;
  if (!lockPath || !roadmapPath || !reservationsPath) {
    throw operationalError(
      "INVALID_ARGUMENT",
      "lockPath, roadmapPath e reservationsPath sao obrigatorios."
    );
  }

  const lease = await acquireLease(lockPath, {
    ttlMs,
    waitMs,
    owner,
    resource: "alocador-op",
  });
  try {
    const reservations = readReservations(reservationsPath);
    const used = [
      ...roadmapNumbers(roadmapPath),
      ...reservations.map((reservation) => reservation.number),
    ];
    const number = (used.length ? Math.max(...used) : 0) + 1;
    const opId = `OP-${String(number).padStart(3, "0")}`;
    const previousHash = reservations.length
      ? reservations[reservations.length - 1].hash
      : null;
    const reservation = {
      version: RESERVATION_VERSION,
      seq: reservations.length + 1,
      opId,
      number,
      owner,
      at: new Date().toISOString(),
      leaseToken: lease.token,
      prevHash: previousHash,
    };
    reservation.hash = reservationHash(reservation);
    appendReservation(reservationsPath, reservation);
    return reservation;
  } finally {
    releaseLease(lockPath, lease.token);
  }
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
  let result;
  if (command === "acquire") {
    result = await acquireLease(required(flags, "lock"), {
      owner: flags.owner,
      ttlMs: Number(flags["ttl-ms"] ?? 30_000),
      waitMs: Number(flags["wait-ms"] ?? 0),
    });
  } else if (command === "renew") {
    result = renewLease(
      required(flags, "lock"),
      required(flags, "token"),
      Number(flags["ttl-ms"] ?? 30_000)
    );
  } else if (command === "release") {
    result = { released: releaseLease(required(flags, "lock"), required(flags, "token")) };
  } else if (command === "inspect") {
    const lease = readLease(required(flags, "lock"));
    result = lease
      ? { ...lease, expired: isExpired(lease) }
      : { present: false };
  } else if (command === "allocate-op") {
    result = await allocateOp({
      lockPath: required(flags, "lock"),
      roadmapPath: required(flags, "roadmap"),
      reservationsPath: required(flags, "reservations"),
      owner: flags.owner,
      ttlMs: Number(flags["ttl-ms"] ?? 30_000),
      waitMs: Number(flags["wait-ms"] ?? 5_000),
    });
  } else if (command === "verify-reservations") {
    const reservations = readReservations(required(flags, "reservations"));
    result = {
      ok: true,
      count: reservations.length,
      headHash: reservations.length ? reservations[reservations.length - 1].hash : null,
    };
  } else {
    throw operationalError(
      "INVALID_ARGUMENT",
      "Uso: lease-lock.js acquire|renew|release|inspect|allocate-op|verify-reservations [flags]"
    );
  }
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

module.exports = {
  acquireLease,
  allocateOp,
  isExpired,
  readLease,
  readReservations,
  releaseLease,
  renewLease,
  reservationHash,
  stableStringify,
};

if (require.main === module) {
  main().catch((error) => {
    process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`);
    process.exitCode = 1;
  });
}
