#!/usr/bin/env node
// Runner da suite. Existe por um motivo so: a lista de arquivos de teste incluia tres que
// moram DENTRO de `legacy/labs/_governanca/tests/`, e `node --test` nao carrega arquivo que
// nao existe — entao apagar a pasta legada quebrava `npm test` por ausencia de arquivo, nao
// por regressao. Registrado em `OP-414`.
//
// A regra aqui e estreita de proposito: so pula arquivo que NAO EXISTE, e diz em voz alta
// quais pulou. Teste que existe e falha continua reprovando. Silenciar falha seria trocar um
// portao por um enfeite.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");

const ARQUIVOS = [
  "research/testes/nucleo.test.js",
  "research/testes/operacao.test.js",
  "research/testes/zeladoria.test.js",
];

// Arquivos cujo OBJETO de teste vive dentro de `legacy/`. Enquanto a pasta existir eles rodam
// normalmente e reprovam como qualquer outro; quando ela sair, saem junto, porque nao sobra o
// que exercitar. A lista e explicita para que a dependencia fique declarada em vez de virar
// falha misteriosa no dia da exclusao.
//
// - os tres de `_governanca/tests` moram dentro da pasta e testam `lease-lock.js` e
//   `ledger-operacional.js`, que so existem la;
// - `registry-parser` executa `legacy/scripts/validate_registry.js` como subprocesso;
// - `brain-file-backend` exercita o backend contra o conteudo de `legacy/brain/`.
const DEPENDEM_DO_LEGADO = [
  "test/brain-file-backend.test.js",
  "test/registry-parser.test.js",
  "legacy/labs/_governanca/tests/lease-lock.test.js",
  "legacy/labs/_governanca/tests/ledger-operacional.test.js",
  "legacy/labs/_governanca/tests/template_contract.test.js",
];

const legadoPresente = fs.existsSync(path.join(RAIZ, "legacy"));
const candidatos = legadoPresente ? [...ARQUIVOS, ...DEPENDEM_DO_LEGADO] : ARQUIVOS;

const presentes = candidatos.filter((rel) => fs.existsSync(path.join(RAIZ, rel)));
const ausentes = candidatos.filter((rel) => !presentes.includes(rel));

if (!legadoPresente) {
  console.log(`[suite] \`legacy/\` ausente: ${DEPENDEM_DO_LEGADO.length} arquivo(s) cujo objeto de teste vive la nao foram executados:`);
  for (const rel of DEPENDEM_DO_LEGADO) console.log(`  - ${rel}`);
}

if (ausentes.length) {
  console.log(`[suite] ${ausentes.length} arquivo(s) de teste ausente(s), pulados:`);
  for (const rel of ausentes) console.log(`  - ${rel}`);
}

if (!presentes.length) {
  console.error("[suite] nenhum arquivo de teste encontrado");
  process.exit(1);
}

const r = spawnSync(process.execPath, ["--test", ...presentes], { cwd: RAIZ, stdio: "inherit" });
process.exit(r.status === null ? 1 : r.status);
