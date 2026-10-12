#!/usr/bin/env node
// research-meta
// id: research.tarefas.t237.simular
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-12
//
// T-237 (reentrega): simula a aplicacao numa COPIA exclusiva (nunca na viva) e mede, por cenario,
// o que o preflight (validar.js), a catraca (catraca-normativa.js) e os testes dizem.
// Uso: node simular-t237.js --copia <raiz-da-copia> --outbox <outbox> --papel P --data AAAA-MM-DD
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

function validar(copia) {
  const r = spawnSync(process.execPath, [path.join("research", "ferramentas", "validar.js")], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
  const linhas = (r.stdout + r.stderr).split(/\r?\n/).filter(Boolean);
  return {
    exit: r.status,
    resumo: linhas.filter((l) => /\[RESEARCH\]/.test(l)).slice(0, 3),
    falhas_e_avisos_relevantes: linhas.filter((l) => /fontes-t\d+|artigos|FONTES-E-ESCRITA|objetivos|catraca/i.test(l)).slice(0, 8),
    total_linhas: linhas.length,
  };
}

function catraca(copia) {
  const code = "const c=require('./research/ferramentas/catraca-normativa.js');const i=[];c.conferirCatraca(process.cwd(),i);console.log(JSON.stringify({issues:i,escopo:c.noEscopo(process.cwd()),FE_em_N3:c.ARQUIVOS_N3.includes('research/governanca/FONTES-E-ESCRITA.md'),FE_ancorado:c.ARQUIVOS_ANCORADOS.includes('research/governanca/FONTES-E-ESCRITA.md')}))";
  const r = spawnSync(process.execPath, ["-e", code], { cwd: copia, encoding: "utf8" });
  return { exit: r.status, saida: (r.stdout || "").trim().slice(0, 600), erro: (r.stderr || "").trim().slice(0, 300) };
}

function testes(copia, arquivos) {
  const r = spawnSync(process.execPath, ["--test", ...arquivos], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
  const s = r.stdout + r.stderr;
  const pega = (k) => (s.match(new RegExp("^[#\\u2139] " + k + " (\\d+)", "m")) || [])[1];
  return { exit: r.status, arquivos, testes: pega("tests"), passou: pega("pass"), falhou: pega("fail") };
}

function main(argv = process.argv.slice(2)) {
  const f = {};
  for (let i = 0; i < argv.length; i += 2) f[argv[i].replace(/^--/, "")] = argv[i + 1];
  const copia = path.resolve(f.copia), outbox = path.resolve(f.outbox);
  if (!fs.existsSync(path.join(copia, "AGENTS.md"))) throw new Error("copia sem AGENTS.md");
  if (path.resolve(copia) === path.resolve(__dirname, "..", "..", "..", "..", "..")) throw new Error("recusado: esta e a arvore viva");
  const out = { copia, papel: f.papel, data: f.data, cenarios: {} };
  const reg = (k, v) => { out.cenarios[k] = v; process.stderr.write(`[${k}] ${JSON.stringify(v).slice(0, 500)}\n`); };
  const TESTES = ["research/testes/catraca-normativa.test.js", "research/testes/fontes-externas-raiz.test.js", "research/testes/nucleo.test.js"];

  reg("C0_antes_validar", validar(copia));
  reg("C0_antes_catraca", catraca(copia));
  reg("C0_antes_testes", testes(copia, TESTES));

  const aplicar = require("./aplicar-norma-t237.js");
  reg("C1_aplicar", aplicar.montar(copia, outbox, f.papel, f.data));
  reg("C1_reaplicar_deve_recusar", (() => { try { aplicar.montar(copia, outbox, f.papel, f.data); return "NAO RECUSOU"; } catch (e) { return e.message.slice(0, 160); } })());
  reg("C2_depois_validar", validar(copia));
  reg("C2_depois_catraca", catraca(copia));
  reg("C2_depois_testes", testes(copia, TESTES));

  const alvo = path.join(copia, "fontes-t225", "git", "brain-README.md");
  const bak = fs.readFileSync(alvo);
  fs.appendFileSync(alvo, "x");
  reg("C3_controle_byte_na_copia_fontes_t225", validar(copia));
  fs.writeFileSync(alvo, bak);

  // Limite declarado: alterar o bloco do dono fora do protocolo nao reprova; so aviso de digest.
  const obj = path.join(copia, "research", "objetivos", "OBJETIVOS.md");
  const objBak = fs.readFileSync(obj);
  fs.writeFileSync(obj, objBak.toString("utf8").replace("Geracao Deterministica", "Geracao Deterministica (editado)").replace("Geração Determinística", "Geração Determinística (editado)"));
  reg("C4_bloco_do_dono_editado_fora_do_protocolo", { mudou: sha(fs.readFileSync(obj)) !== sha(objBak), validar: validar(copia) });
  fs.writeFileSync(obj, objBak);

  // Controle: OBJETIVOS.md sem historico companheiro reprova.
  const logObj = path.join(copia, "research", "objetivos", "OBJETIVOS.log.md");
  const logBak = fs.readFileSync(logObj);
  fs.rmSync(logObj);
  reg("C5_controle_sem_historico", validar(copia));
  fs.writeFileSync(logObj, logBak);

  // artigos/: nota visivel sem historico NAO reprova (rito, sem guarda de codigo).
  const art = path.join(copia, "artigos", "05_riemann_geometric_constraint", "en", "main.tex");
  const artBak = fs.readFileSync(art);
  fs.appendFileSync(art, "\n% --- nota datada T-999 / OP-999 (simulacao) ---\n\\noindent\\emph{Dated note (simulation).} texto da nota.\n% --- fim da nota datada T-999 ---\n");
  reg("C6_artigos_nota_sem_historico", validar(copia));
  fs.writeFileSync(art, artBak);

  reg("C7_validar_final_restaurado", validar(copia));
  process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
}

module.exports = { main };
if (require.main === module) { try { main(); } catch (e) { process.stderr.write(`${e.stack}\n`); process.exitCode = 1; } }
