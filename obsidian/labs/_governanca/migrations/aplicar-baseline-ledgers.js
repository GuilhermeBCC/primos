#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const {
  appendEvent,
  verifyLedger,
} = require("../ferramentas/ledger-operacional.js");

const GOV = path.resolve(__dirname, "..");
const LABS = path.resolve(GOV, "..");
const manifestPath = path.join(__dirname, "2026-08-04-ledger-baselines.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const MIGRATION_AT = "2026-08-04T22:30:00.000Z";

async function main() {
  for (const [prefix, entry] of Object.entries(manifest)) {
    const { dir, ...payload } = entry;
    const pesquisa = path.resolve(LABS, dir, "pesquisa");
    if (path.dirname(pesquisa) !== path.resolve(LABS, dir)) {
      throw new Error(`Diretorio de lab invalido no manifesto: ${dir}`);
    }
    const ledgerPath = path.join(pesquisa, "ledger.jsonl");
    const snapshotPath = path.join(pesquisa, "estado-operacional.json");

    if (fs.existsSync(ledgerPath) || fs.existsSync(snapshotPath)) {
      const verified = verifyLedger(ledgerPath, { lab: prefix, snapshotPath });
      process.stdout.write(`${prefix}: ja aplicado (${verified.events} evento(s))\n`);
      continue;
    }

    const result = await appendEvent(
      ledgerPath,
      {
        lab: prefix,
        type: "lab.snapshot_imported",
        eventId: `migration-2026-08-04-${prefix.toLowerCase()}`,
        at: MIGRATION_AT,
        payload,
      },
      {
        owner: "migration-2026-08-04",
        snapshotPath,
        ttlMs: 30_000,
        waitMs: 5_000,
      },
    );
    process.stdout.write(`${prefix}: importado (seq ${result.event.seq})\n`);
  }
}

main().catch((error) => {
  process.stderr.write(`[MIGRATION_ERROR] ${error.message}\n`);
  process.exitCode = 1;
});
