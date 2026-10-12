#!/usr/bin/env node
// research-meta
// id: research.tarefas.t237.simular
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
//
// T-237: simula a aplicacao da norma numa COPIA da arvore (nunca na viva) e mede, por cenario,
// o que o preflight (validar.js) e a catraca (catraca-normativa.js) dizem. Cada cenario imprime
// um comando e o resultado. Uso: node simular-t237.js --copia <raiz-da-copia> --outbox <outbox>
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

function validar(copia) {
  const r = spawnSync(process.execPath, [path.join("research", "ferramentas", "validar.js")], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
  const linhas = (r.stdout + r.stderr).split(/\r?\n/).filter(Boolean);
  return { exit: r.status, resumo: linhas.filter((l) => /\[RESEARCH\]/.test(l)).slice(0, 3), falhas: linhas.filter((l) => /fontes-t\d+|artigos|FONTES-E-ESCRITA|catraca/i.test(l)).slice(0, 8), total_linhas: linhas.length };
}

function catraca(copia) {
  const code = `const c=require("./research/ferramentas/catraca-normativa.js");const i=[];c.conferirCatraca(process.cwd(),i);console.log(JSON.stringify({issues:i,escopo:c.noEscopo(process.cwd()),FE_em_N3:c.ARQUIVOS_N3.includes("research/governanca/FONTES-E-ESCRITA.md"),FE_ancorado:c.ARQUIVOS_ANCORADOS.includes("research/governanca/FONTES-E-ESCRITA.md")}))`;
  const r = spawnSync(process.execPath, ["-e", code], { cwd: copia, encoding: "utf8" });
  return { exit: r.status, saida: (r.stdout || "").trim().slice(0, 600), erro: (r.stderr || "").trim().slice(0, 300) };
}

function testes(copia, arquivos) {
  const r = spawnSync(process.execPath, ["--test", ...arquivos], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
  const s = r.stdout + r.stderr;
  const pega = (k) => (s.match(new RegExp(`^# ${k} (\d+)`, "m")) || [])[1];
  return { exit: r.status, testes: pega("tests"), passou: pega("pass"), falhou: pega("fail") };
}

function main(argv = process.argv.slice(2)) {
  const f = {};
  for (let i = 0; i < argv.length; i += 2) f[argv[i].replace(/^--/, "")] = argv[i + 1];
  const copia = path.resolve(f.copia), outbox = path.resolve(f.outbox);
  if (!fs.existsSync(path.join(copia, "AGENTS.md"))) throw new Error("copia sem AGENTS.md");
  if (path.resolve(copia) === path.resolve(__dirname, "..", "..", "..", "..", "..")) throw new Error("recusado: esta e a arvore viva");
  const out = { copia, cenarios: {} };
  const reg = (k, v) => { out.cenarios[k] = v; process.stderr.write(`[${k}] ${JSON.stringify(v).slice(0, 400)}\n`); };

  reg("C0_antes_validar", validar(copia));
  reg("C0_antes_catraca", catraca(copia));

  const aplicar = require("./aplicar-norma-t237.js");
  reg("C1_aplicar", aplicar.aplicar(copia, outbox));
  reg("C1_reaplicar_deve_recusar", (() => { try { aplicar.aplicar(copia, outbox); return "NAO RECUSOU"; } catch (e) { return e.message.slice(0, 120); } })());
  reg("C2_depois_validar", validar(copia));
  reg("C2_depois_catraca", catraca(copia));

  // Caso 1/4: nota datada no corpo do sidecar + entrada no .meta.log.md; a copia nao e tocada.
  const alvo = path.join(copia, "fontes-t225", "git", "brain-README.md");
  const sc = alvo + ".meta.md", lg = alvo + ".meta.log.md";
  const shaAlvo = sha(fs.readFileSync(alvo));
  const nota = "\n## Notas datadas\n\n- 2026-10-11 (simulacao T-237; nota ficticia de teste): trecho-alvo l.83 da copia; texto da nota.\n";
  fs.writeFileSync(sc, fs.readFileSync(sc, "utf8").replace(/\s+$/, "\n") + nota);
  const linhasLog = fs.readFileSync(lg, "utf8").replace(/\s+$/, "\n").split("\n");
  const n = linhasLog.filter((l) => /^\| \d+ \|/.test(l)).length + 1;
  fs.writeFileSync(lg, linhasLog.join("\n").replace(/\n$/, "") + `\n| ${n} | 2026-10-11 | revisor-integrador | simulacao T-237 | extensao | nota datada ficticia gravada no corpo do sidecar para provar que a copia verbatim nao muda de byte | ${sha(fs.readFileSync(sc)).slice(0, 12)} |\n`);
  const v3 = validar(copia);
  reg("C3_nota_no_sidecar", { validar: v3, alvo_sha_igual: sha(fs.readFileSync(alvo)) === shaAlvo });

  // Controle negativo: um byte na copia verbatim reprova o portao (imutabilidade cobrada por codigo).
  const bak = fs.readFileSync(alvo);
  fs.appendFileSync(alvo, "x");
  reg("C4_controle_byte_na_copia", validar(copia));
  fs.writeFileSync(alvo, bak);

  // Caso 2: artigos/ — nota sem historico NAO reprova (a guarda e de rito, nao de codigo).
  const art = path.join(copia, "artigos", "05_riemann_geometric_constraint", "en", "main.tex");
  const artBak = fs.readFileSync(art);
  fs.appendFileSync(art, "\n% --- nota datada T-999 / OP-999 (simulacao) ---\n% --- fim da nota datada T-999 ---\n");
  reg("C5_artigos_sem_historico", validar(copia));
  fs.writeFileSync(art, artBak);

  reg("C6_testes_catraca_e_fontes_externas", testes(copia, ["research/testes/catraca-normativa.test.js", "research/testes/fontes-externas-raiz.test.js"]));
  process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
}

module.exports = { main };
if (require.main === module) { try { main(); } catch (e) { process.stderr.write(`${e.stack}\n`); process.exitCode = 1; } }
