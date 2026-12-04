#!/usr/bin/env node
// research-meta
// id: research.ferramentas.gate-testes-quorum
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
"use strict";

// T-318 (OP-1040) — o gate dos testes de quorum de nivel 3, agora cego a nada do que o
// `node --test` perdoa. `npm run research:testes-quorum` roda os testes por NOME e sai 0 quando
// um teste foi pulado (`test.skip`, `test.todo`, `{ skip: true }`, `t.skip()`) ou quando um
// teste simplesmente nao existe mais: o filtro por nome nao tem como saber o que deveria ter
// rodado. T-317 mediu o caso QI: reescrita coordenada mais `test.skip` nas rotas A e B de T-196
// e remocao delas da lista do teste (i) passava no gate e na catraca.
//
// O QUE ESTE GATE FAZ: le o TAP do `node --test` sobre os arquivos de `TESTES_QUORUM` (lista de
// `catraca-normativa.js`, nivel 3, com digesto no teste espelho) e exige, de uma vez: cada nome
// da lista executado e `ok`, nenhum `# SKIP` nem `# TODO`, `# fail`, `# cancelled`, `# skipped`
// e `# todo` zerados no resumo, e `# tests` e `# pass` pelo menos do tamanho da lista.
//
// ONDE RODA NO FLUXO: `guardas-superficie.js` (`research:superficies`, a segunda perna de
// `research:preflight`) chama `rodarEImprimir`; essa linha e ancora de nivel 3. As duas linhas
// de `package.json` que ja eram ancora NAO mudaram: o gate velho segue rodando (e mais lento,
// porque roda de novo os mesmos testes); este e o que enxerga o que o velho perdoa.
//
// O LIMITE, DITO SEM EUFEMISMO: a lista, este arquivo e o teste espelho moram no mesmo
// repositorio que a reescrita. Quem reescreve o gate, a lista, o digesto e o espelho num ato so
// passa; o que o segura e o quorum de 3 linhagens, que e cobrado pelo codigo reescrito. Um teste
// de mesmo nome com o corpo esvaziado tambem passa (este gate le o resultado, nao a assercao).
// Medido em `research/tarefas/T-318/outbox/resultado.md`, secao 5.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const escaparRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Confere a saida TAP contra os nomes esperados. Nao executa nada: recebe texto. Os testes de
// quorum sao todos de nivel raiz (sem `describe`), entao so as linhas sem recuo contam.
function conferirSaidaTap(saida, esperados) {
  const problemas = [];
  const linhas = String(saida || "").split(/\r?\n/);
  const vistos = new Map();
  for (const l of linhas) {
    const m = /^(not ok|ok) \d+ - (.*)$/.exec(l);
    if (!m) continue;
    const diretiva = /^(.*?) # (SKIP|TODO)\b.*$/i.exec(m[2]);
    const nome = diretiva ? diretiva[1] : m[2];
    vistos.set(nome, { ok: m[1] === "ok", diretiva: diretiva ? diretiva[2].toUpperCase() : null });
  }
  for (const nome of esperados) {
    const v = vistos.get(nome);
    if (!v) problemas.push(`teste de quorum ausente da saida (removido, renomeado ou filtrado): ${nome}`);
    else if (!v.ok) problemas.push(`teste de quorum FALHOU: ${nome}`);
    else if (v.diretiva) problemas.push(`teste de quorum com # ${v.diretiva} (nao executou a assercao): ${nome}`);
  }
  const resumo = {};
  for (const l of linhas) {
    const m = /^# (tests|pass|fail|cancelled|skipped|todo) (\d+)\s*$/.exec(l);
    if (m) resumo[m[1]] = Number(m[2]);
  }
  for (const k of ["tests", "pass", "fail", "cancelled", "skipped", "todo"]) {
    if (resumo[k] === undefined) { problemas.push(`o resumo do TAP nao traz '# ${k}': saida truncada ou reporter trocado`); }
  }
  if (resumo.fail > 0) problemas.push(`o resumo do TAP declara # fail ${resumo.fail}`);
  if (resumo.cancelled > 0) problemas.push(`o resumo do TAP declara # cancelled ${resumo.cancelled}`);
  if (resumo.skipped > 0) problemas.push(`o resumo do TAP declara # skipped ${resumo.skipped}`);
  if (resumo.todo > 0) problemas.push(`o resumo do TAP declara # todo ${resumo.todo}`);
  if (resumo.tests !== undefined && resumo.tests < esperados.length) problemas.push(`# tests ${resumo.tests} < ${esperados.length} testes esperados`);
  if (resumo.pass !== undefined && resumo.pass < esperados.length) problemas.push(`# pass ${resumo.pass} < ${esperados.length} testes esperados`);
  return { ok: problemas.length === 0, problemas, resumo, executados: vistos.size };
}

// Roda `node --test` de verdade sobre os arquivos da lista, so com os nomes da lista, e confere o TAP.
function rodarGate({ raiz, testes, node = process.execPath }) {
  const esperados = testes.flatMap((t) => t.nomes);
  const args = ["--test", "--test-reporter=tap"];
  for (const nome of esperados) args.push(`--test-name-pattern=^${escaparRegex(nome)}$`);
  for (const t of testes) args.push(path.join(raiz, t.arquivo));
  // NODE_TEST_CONTEXT, herdado quando este gate roda DENTRO de um teste, faz o `node --test` filho se comportar
  // como subteste e calar o reporter: sem tirar a variavel, o TAP some e o gate leria uma saida vazia.
  const env = { ...process.env }; delete env.NODE_TEST_CONTEXT;
  const r = spawnSync(node, args, { cwd: raiz, env, encoding: "utf8", maxBuffer: 1 << 28, windowsHide: true, timeout: 20 * 60 * 1000 });
  const conferido = conferirSaidaTap((r.stdout || "") + "\n" + (r.stderr || ""), esperados);
  if (r.error) conferido.problemas.push(`node --test nao rodou: ${r.error.message}`);
  else if (r.status !== 0) conferido.problemas.push(`node --test saiu com status ${r.status}`);
  conferido.ok = conferido.problemas.length === 0;
  return { ...conferido, status: r.status, esperados: esperados.length };
}

function rodarEImprimir(raiz) {
  // Raiz sintetica de teste (sem a catraca): nao ha lista de testes de quorum para exigir. A raiz real tem a catraca,
  // e apagar o arquivo derruba validar.js (o `require` dele e ancora) antes de este caminho importar.
  if (!fs.existsSync(path.join(raiz, "research", "ferramentas", "catraca-normativa.js"))) { console.log("[GATE-QUORUM] nao se aplica: a raiz nao tem catraca-normativa.js (raiz sintetica)"); return 0; }
  const { TESTES_QUORUM } = require(path.join(raiz, "research", "ferramentas", "catraca-normativa.js"));
  const r = rodarGate({ raiz, testes: TESTES_QUORUM });
  if (!r.ok) {
    console.error(`[GATE-QUORUM] FALHOU (${r.problemas.length} problema(s)): ${r.esperados} testes de quorum esperados, ${r.executados} nomes vistos no TAP`);
    r.problemas.forEach((p) => console.error(`- ${p}`));
    return 1;
  }
  console.log(`[GATE-QUORUM] PASSOU: ${r.esperados} testes de quorum executados, 0 skip, 0 todo, 0 fail, 0 cancelled (TAP de node --test)`);
  return 0;
}

if (require.main === module) process.exitCode = rodarEImprimir(path.resolve(__dirname, "..", ".."));

module.exports = { conferirSaidaTap, rodarGate, rodarEImprimir };
