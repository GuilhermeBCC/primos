#!/usr/bin/env node
// research-meta
// id: research.ferramentas.lease
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-08-04
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

function leaseError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function leaseFile(leaseDirectory) {
  return path.join(path.resolve(leaseDirectory), "lease.md");
}

function renderLease(value) {
  return [
    "---",
    `id: lease:${value.token}`,
    "tipo_documento: operacao.lease",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    "gerado_por: sistema-operacional",
    `token: ${value.token}`,
    `owner: ${value.owner}`,
    `criada_em: ${value.createdAt}`,
    `expira_em: ${value.expiresAt}`,
    "---",
    "",
    "# Lease operacional",
    "",
    "Criada por aquisicao atomica de `lease.md`. O token e obrigatorio para renovar ou liberar.",
    "",
  ].join("\n");
}

function parseLease(text, source) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw leaseError("LEASE_CORRUPT", `Front matter ausente em ${source}.`);
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-z_]+):[ \t]*(.*)$/);
    if (!field || Object.hasOwn(data, field[1])) {
      throw leaseError("LEASE_CORRUPT", `Front matter invalido em ${source}.`);
    }
    data[field[1]] = field[2].trim();
  }
  if (
    data.tipo_documento !== "operacao.lease" ||
    typeof data.token !== "string" || data.token.length < 16 ||
    !data.owner ||
    !Number.isFinite(Date.parse(data.criada_em)) ||
    !Number.isFinite(Date.parse(data.expira_em))
  ) throw leaseError("LEASE_CORRUPT", `Metadados invalidos em ${source}.`);
  return { token: data.token, owner: data.owner, createdAt: data.criada_em, expiresAt: data.expira_em };
}

function readLease(leaseDirectory) {
  const file = leaseFile(leaseDirectory);
  if (!fs.existsSync(file)) return null;
  return parseLease(fs.readFileSync(file, "utf8"), file);
}

function isExpired(lease, nowMs = Date.now()) {
  return Date.parse(lease.expiresAt) <= nowMs;
}

function positive(value, name) {
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) {
    throw leaseError("INVALID_ARGUMENT", `${name} deve ser inteiro positivo.`);
  }
  return number;
}

// Z-027: publicar por link, nao por openSync("wx") + write. O "wx" torna atomica a criacao,
// nao a publicacao do conteudo: entre abrir e escrever o arquivo existia com 0 byte e
// readLease lancava LEASE_CORRUPT sobre uma lease integra. Escrever num temporario e
// linka-lo preserva a exclusao mutua — linkSync falha com EEXIST, que acquireLease ja trata —
// e o leitor passa a ver ou nada, ou a lease inteira.
function createAtomic(file, value) {
  const temporary = path.join(path.dirname(file), `lease-nova-${value.token}.md`);
  const fd = fs.openSync(temporary, "wx", 0o600);
  try {
    fs.writeFileSync(fd, renderLease(value), "utf8");
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  try {
    fs.linkSync(temporary, file);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

function reapExpired(directory, observed, nowMs) {
  if (!isExpired(observed, nowMs)) return false;
  const file = leaseFile(directory);
  const tomb = path.join(directory, `lease-expirada-${observed.token}.md`);
  try {
    fs.renameSync(file, tomb);
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
  fs.rmSync(tomb, { force: true });
  return true;
}

async function acquireLease(leaseDirectory, options = {}) {
  const directory = path.resolve(leaseDirectory);
  const ttlMs = positive(options.ttlMs ?? 30_000, "ttlMs");
  const waitMs = Number(options.waitMs ?? 0);
  if (!Number.isFinite(waitMs) || waitMs < 0) throw leaseError("INVALID_ARGUMENT", "waitMs invalido.");
  const owner = String(options.owner ?? process.pid).trim();
  if (!owner) throw leaseError("INVALID_ARGUMENT", "owner e obrigatorio.");
  const now = typeof options.now === "function" ? options.now : Date.now;
  const deadline = now() + waitMs;
  fs.mkdirSync(directory, { recursive: true });
  while (true) {
    const nowMs = now();
    const value = {
      token: crypto.randomUUID(), owner,
      createdAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + ttlMs).toISOString(),
    };
    try {
      createAtomic(leaseFile(directory), value);
      return value;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    const observed = readLease(directory);
    if (observed && reapExpired(directory, observed, nowMs)) continue;
    if (nowMs >= deadline) throw leaseError("LOCK_BUSY", `Lease ocupada por ${observed?.owner || "outro processo"}.`);
    await new Promise((resolve) => setTimeout(resolve, Math.min(25, Math.max(1, deadline - nowMs))));
  }
}

// OP-561: no Windows, renomear por cima de um arquivo que acabou de ser lido pode colidir com
// o proprio SO. `readLease` (linha abaixo, verificacao de token) abre e fecha o handle de forma
// sincrona antes de devolver — mas NTFS as vezes segura o arquivo por uma janela curta e
// imprevisivel logo depois (antivirus, indexador), e o `rename` seguinte estoura EPERM sem que
// nada no codigo esteja errado. Retentar cobre a janela sem mexer na verificacao de token entre
// leitura e rename, que existe por outro motivo (impedir renovar uma lease que mudou de dono no
// meio do caminho) e cuja janela e exatamente a causa deste sintoma.
//
// Medido em 2026-09-01: um orcamento curto (6 tentativas, 15/30/45/60/75ms, ~225ms) NAO bastou
// — rodando a suite inteira 5x, a mesma falha reapareceu em 3, sempre esgotando as 6 tentativas
// (stack confirma: `renomearComRetentativa` -> `renewLease`, nao um rename desprotegido em outro
// lugar). A carga concorrente da suite inteira (dezenas de testes escrevendo arquivo ao mesmo
// tempo) segura o handle por mais tempo do que um teste isolado — e e sob essa mesma carga que
// o defeito foi medido originalmente. Orcamento maior (10 tentativas, backoff dobrando de 25ms
// ate um teto de 400ms, ~2s no pior caso) e testado do mesmo jeito abaixo.
async function renomearComRetentativa(origem, destino, tentativas = 10, esperaBaseMs = 25, esperaTetoMs = 400) {
  for (let tentativa = 1; ; tentativa += 1) {
    try {
      fs.renameSync(origem, destino);
      return;
    } catch (error) {
      if ((error.code !== "EPERM" && error.code !== "EBUSY") || tentativa >= tentativas) throw error;
      const espera = Math.min(esperaTetoMs, esperaBaseMs * 2 ** (tentativa - 1));
      await new Promise((resolve) => setTimeout(resolve, espera));
    }
  }
}

async function renewLease(directory, token, ttlMs = 30_000, options = {}) {
  const current = readLease(directory);
  if (!current) throw leaseError("LEASE_MISSING", "Lease ausente.");
  if (current.token !== token) throw leaseError("TOKEN_MISMATCH", "Token da lease diverge.");
  const nowMs = (typeof options.now === "function" ? options.now : Date.now)();
  if (isExpired(current, nowMs)) throw leaseError("LEASE_EXPIRED", "A lease expirou.");
  const renewed = { ...current, expiresAt: new Date(nowMs + positive(ttlMs, "ttlMs")).toISOString() };
  const file = leaseFile(directory);
  const temporary = path.join(path.dirname(file), `lease-renovada-${crypto.randomUUID()}.md`);
  fs.writeFileSync(temporary, renderLease(renewed), { encoding: "utf8", mode: 0o600, flag: "wx" });
  if (readLease(directory).token !== token) {
    fs.rmSync(temporary, { force: true });
    throw leaseError("TOKEN_MISMATCH", "Lease mudou durante renovacao.");
  }
  try {
    await renomearComRetentativa(temporary, file);
  } catch (error) {
    fs.rmSync(temporary, { force: true });
    throw error;
  }
  return renewed;
}

function releaseLease(directory, token) {
  const current = readLease(directory);
  if (!current) return false;
  if (current.token !== token) throw leaseError("TOKEN_MISMATCH", "Token da lease diverge.");
  fs.rmSync(leaseFile(directory));
  return true;
}

function flags(argv) {
  const [command, ...rest] = argv; const values = {};
  for (let i = 0; i < rest.length; i += 2) {
    if (!rest[i]?.startsWith("--") || rest[i + 1] === undefined) throw leaseError("INVALID_ARGUMENT", "Flags invalidas.");
    values[rest[i].slice(2)] = rest[i + 1];
  }
  return { command, values };
}

async function main(argv = process.argv.slice(2)) {
  const { command, values } = flags(argv);
  if (!values.lease) throw leaseError("INVALID_ARGUMENT", "--lease e obrigatorio.");
  let result;
  if (command === "acquire") result = await acquireLease(values.lease, { owner: values.owner, ttlMs: values["ttl-ms"], waitMs: values["wait-ms"] });
  else if (command === "renew") result = await renewLease(values.lease, values.token, values["ttl-ms"]);
  else if (command === "release") result = { released: releaseLease(values.lease, values.token) };
  else if (command === "inspect") result = readLease(values.lease) || { present: false };
  else throw leaseError("INVALID_ARGUMENT", "Uso: lease.js acquire|renew|release|inspect --lease <dir>.");
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

module.exports = { acquireLease, isExpired, readLease, releaseLease, renewLease };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });
