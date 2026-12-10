#!/usr/bin/env node
// Executor dos comandos `npm run legado:*`. Existe por um motivo estreito: esses treze
// comandos apontam por caminho LITERAL para codigo que vive apenas dentro de `legacy/`, e
// caminho literal nao passa por `lib/legado.js` — o fallback para `fontes-legadas/` nao os
// alcanca, e nem deveria: `fontes-legadas/` guarda as 547 origens declaradas no manifesto,
// nao ferramentas executaveis.
//
// Sem este intermediario, apagar a pasta troca treze comandos documentados em `AGENTS.md`
// por `MODULE_NOT_FOUND` — um stack trace de Node que nao diz o que aconteceu nem o que
// fazer. Medido na revisao adversarial de 2026-08-26 (`OP-414`).
//
// O que ele NAO faz: nao emula, nao substitui e nao silencia. Se o alvo existe, executa e
// devolve o codigo de saida dele, sem interferir. Se nao existe, explica e sai com 2.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");
const [, , alvo, ...args] = process.argv;

if (!alvo) {
  console.error("uso: node lib/legado-cmd.js <caminho-do-script> [args...]");
  process.exit(2);
}

const alvoAbs = path.join(RAIZ, alvo);

if (!fs.existsSync(alvoAbs)) {
  const raizLegada = alvo.split(/[\\/]/)[0];
  console.error(`[legado] comando indisponivel: ${alvo}`);
  console.error("");
  if (!fs.existsSync(path.join(RAIZ, raizLegada))) {
    console.error(`A pasta \`${raizLegada}/\` nao existe mais neste repositorio.`);
    console.error("");
    console.error("Os comandos `npm run legado:*` operavam ferramentas que viviam apenas la e");
    console.error("sairam junto com ela. Isso e esperado, nao e regressao — ver `OP-414`.");
    console.error("");
    console.error("O que sobreviveu, e onde:");
    console.error("  - as 547 origens declaradas no manifesto: `fontes/fontes-legadas/`, byte a byte");
    console.error("  - REGISTRY, ROADMAP, STATE e RETRACTIONS: `research/linhagens/src/`");
    console.error("  - o conteudo rastreado: recuperavel por `git show <commit>:<caminho>`");
  } else {
    console.error(`A pasta \`${raizLegada}/\` existe, mas este arquivo especifico nao.`);
    console.error("Confira o caminho em `package.json`.");
  }
  process.exit(2);
}

const r = spawnSync(process.execPath, [alvoAbs, ...args], { cwd: RAIZ, stdio: "inherit" });
process.exit(r.status === null ? 1 : r.status);
