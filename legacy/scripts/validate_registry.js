#!/usr/bin/env node

const path = require("path");
const {
  RegistryValidationError,
  parseRegistryFile,
} = require("../../lib/registry-parser");

const defaultRegistry = path.resolve(__dirname, "..", "brain", "REGISTRY.md");
const registryPath = process.argv[2] ? path.resolve(process.argv[2]) : defaultRegistry;

try {
  const registry = parseRegistryFile(registryPath);
  const { counts } = registry;

  console.log("\nVALIDACAO ESTRITA DO REGISTRY\n");
  console.log(`  arquivo: ${registryPath}`);
  console.log(`  claims: ${counts.claims}`);
  console.log(
    `  status: ${counts.confirmed} confirmados | ${counts.partial} parciais | ` +
      `${counts.retracted} retratados`
  );
  console.log(
    `  marcadores: ${counts.byMarker["✅"]} ✅ | ${counts.byMarker["⚠️"]} ⚠️ | ` +
      `${counts.byMarker["🟡"]} 🟡 | ${counts.byMarker["❌"]} ❌`
  );
  console.log(`  retratacoes: ${counts.retractions}`);
  console.log("\n  PASSOU — estrutura, IDs e status sao validos.\n");
} catch (error) {
  console.error("\nVALIDACAO ESTRITA DO REGISTRY\n");
  if (error instanceof RegistryValidationError) {
    for (const issue of error.issues) {
      console.error(`  ERRO ${error.source}:${issue.line} — ${issue.message}`);
    }
  } else {
    console.error(`  ERRO — ${error.message}`);
  }
  console.error("\n  FALHOU — corrija o REGISTRY antes de continuar.\n");
  process.exitCode = 1;
}
