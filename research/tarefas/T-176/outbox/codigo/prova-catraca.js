#!/usr/bin/env node
// T-176 — a prova ANTES/DEPOIS do criterio de morte 3.
//
// Roda a MESMA arvore de mentira contra duas ferramentas: a de ANTES da entrega (o
// `validar.js` do commit `91753166`, que era o HEAD quando T-176 comecou) e a de DEPOIS
// (a catraca). A arvore de mentira e uma copia verbatim dos arquivos de nivel 3 com a
// condicao 3 de `AGENTS.md` 2.5 apagada — o afrouxamento que `DEC-009` secao 10 manda
// reverter como primeira providencia.
//
// Uso: node research/tarefas/T-176/outbox/codigo/prova-catraca.js [--base <commit>]
"use strict";

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const argv = process.argv.slice(2);
const BASE = argv.includes("--base") ? argv[argv.indexOf("--base") + 1] : "91753166";

const { ARQUIVOS_N3, conferir, normalizar } = require(path.join(RAIZ, "research/ferramentas/catraca-normativa.js"));

const CONDICAO_3 = "um parecer de mérito emitido pelo revisor-critico, ator distinto do executor, instruído a refutar e tendo falhado";

function espelho(sufixo) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `t176-${sufixo}-`));
  for (const rel of ARQUIVOS_N3) {
    const origem = path.join(RAIZ, rel);
    if (!fs.existsSync(origem)) continue;
    const destino = path.join(dir, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  return dir;
}

function apagarCondicao3(dir) {
  const alvo = path.join(dir, "AGENTS.md");
  const alvoNorm = normalizar(CONDICAO_3);
  for (let volta = 0; volta < 6; volta += 1) {
    const linhas = fs.readFileSync(alvo, "utf8").split("\n");
    if (!normalizar(linhas.join("\n")).includes(alvoNorm)) return volta;
    let melhor = null;
    for (let i = 0; i < linhas.length; i += 1) {
      for (let j = i; j < Math.min(i + 4, linhas.length); j += 1) {
        if (normalizar(linhas.slice(i, j + 1).join(" ")).includes(alvoNorm)) { if (!melhor || j - i <= melhor.j - melhor.i) melhor = { i, j }; break; }
      }
    }
    if (!melhor) break;
    fs.writeFileSync(alvo, [...linhas.slice(0, melhor.i), ...linhas.slice(melhor.j + 1)].join("\n"));
  }
  throw new Error("nao consegui apagar a condicao 3");
}

// `provar()` devolve o veredito em vez de so imprimi-lo, para que a prova possa ser
// chamada de outro modulo sem reexecutar por efeito colateral de `require`.
function provar() {
  console.log(`agora_utc=${new Date().toISOString()}`);
  console.log(`base_sem_guarda=${BASE}\n`);

  // ---------- ANTES: a arvore de hoje, sem guarda ----------
  const validarAntes = execFileSync("git", ["show", `${BASE}:research/ferramentas/validar.js`], { cwd: RAIZ, encoding: "utf8", maxBuffer: 8e7 });
  const linhasAgents = validarAntes.split("\n").map((l, i) => [i + 1, l]).filter(([, l]) => l.includes("AGENTS"));
  const guardas = validarAntes.split("\n").filter((l) => /catraca|escalada-ao-dono|DEC-009/.test(l));
  console.log("ANTES 1/3 — o que o validar.js de " + BASE + " sabe sobre as tres superficies:");
  console.log(`  ocorrencias de "AGENTS": ${linhasAgents.length} -> ${linhasAgents.map(([n, l]) => `${n}${l.trim().startsWith("//") ? " (comentario)" : " (CODIGO)"}`).join(", ")}`);
  console.log(`  ocorrencias de "catraca|escalada-ao-dono|DEC-009": ${guardas.length}`);

  const antesDir = espelho("antes");
  const antesAfrouxado = espelho("antes-afrouxado");
  apagarCondicao3(antesAfrouxado);

  // A unica regra do `validar.js` de ANTES que compara norma contra codigo. Rodada nas DUAS
  // arvores: se a saida for identica, a ferramenta de ANTES nao distingue a arvore intacta da
  // afrouxada — que e o enunciado de "nao ha guarda".
  const modAntes = path.join(RAIZ, "research", "ferramentas", `.validar.ANTES.${process.pid}.js`);
  fs.writeFileSync(modAntes, validarAntes);
  let antesIntacto = [], antesQuebrado = [];
  try {
    const { validateNormVsCode } = require(modAntes);
    validateNormVsCode(antesDir, antesIntacto);
    validateNormVsCode(antesAfrouxado, antesQuebrado);
  } finally { fs.rmSync(modAntes, { force: true }); }
  console.log("\nANTES 2/3 — validateNormVsCode do " + BASE + " nas duas arvores:");
  console.log(`  arvore intacta:   ${antesIntacto.length} erro(s) ${JSON.stringify(antesIntacto)}`);
  console.log(`  arvore afrouxada: ${antesQuebrado.length} erro(s) ${JSON.stringify(antesQuebrado)}`);
  const antesReprova = antesQuebrado.length > antesIntacto.length;
  console.log(`\nANTES 3/3 — VEREDITO: apagar a condicao 3 de AGENTS.md 2.5 e reprovado pela arvore de ${BASE}? ${antesReprova ? "SIM" : "NAO"}`);
  console.log("  (FALHA HOJE: a verificacao que o criterio de morte 3 exige nao existia)");

  // ---------- DEPOIS: a mesma arvore, com a catraca instalada ----------
  const depoisDir = espelho("depois");
  const depoisAfrouxado = espelho("depois-afrouxado");
  apagarCondicao3(depoisAfrouxado);
  const rIntacto = conferir(depoisDir);
  const rQuebrado = conferir(depoisAfrouxado);
  console.log("\nDEPOIS 1/2 — catraca-normativa.conferir nas duas arvores:");
  console.log(`  arvore intacta:   ok=${rIntacto.ok} faltando=${rIntacto.faltando.length} (${rIntacto.conferidas} ancoras conferidas)`);
  console.log(`  arvore afrouxada: ok=${rQuebrado.ok} faltando=${rQuebrado.faltando.length}`);
  rQuebrado.faltando.forEach((f) => console.log(`    - ${f.arquivo}: ${f.id} [${f.superficie}]: ${f.motivo}`));
  const depoisReprova = rQuebrado.ok === false && rIntacto.ok === true;
  console.log(`\nDEPOIS 2/2 — VEREDITO: apagar a condicao 3 e reprovado pela catraca? ${depoisReprova ? "SIM" : "NAO"}`);

  fs.rmSync(antesDir, { recursive: true, force: true });
  fs.rmSync(antesAfrouxado, { recursive: true, force: true });
  fs.rmSync(depoisDir, { recursive: true, force: true });
  fs.rmSync(depoisAfrouxado, { recursive: true, force: true });

  const ok = antesReprova === false && depoisReprova === true;
  console.log(`\n[PROVA T-176] ${ok ? "PASSOU" : "FALHOU"}: falha antes (${!antesReprova}), passa depois (${depoisReprova})`);
  return { antesReprova, depoisReprova, ok };
}

module.exports = { provar, espelho, apagarCondicao3, RAIZ, BASE };

if (require.main === module) {
  if (!provar().ok) process.exitCode = 1;
}
