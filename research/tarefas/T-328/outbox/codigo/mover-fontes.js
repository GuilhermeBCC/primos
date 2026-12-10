#!/usr/bin/env node
// research-meta
// id: research.t328.mover-fontes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-09
// atualizado_em: 2026-12-09
"use strict";

// T-328 (d): movimento deterministico das raizes de fonte da raiz do repositorio para `fontes/`, SO por `git mv`
// (rename puro, nome interno preservado). Quem executa na arvore real e o integrador, depois do parecer.
//
//   node mover-fontes.js            -> DRY-RUN: confere precondicoes, imprime o plano e grava o inventario de bytes ANTES
//   node mover-fontes.js --executar -> faz `git mv` por raiz, regrava o inventario DEPOIS e compara; sai 1 se algo diverge
//   --raiz <dir>                    -> raiz do repositorio (padrao: diretorio atual)
//   --inventario <dir>              -> onde gravar antes.tsv / depois.tsv (padrao: <raiz>/../t328-inventario)
//
// Raizes movidas: `fontes-legadas` e toda pasta `fontes-t<digitos>` de PRIMEIRO NIVEL, em ordem alfabetica. Nada mais.
// Precondicoes (aborta com exit 2 e nao mexe em nada): `fontes/` nao existe (ou e vazia); cada raiz esta limpa no Git
// (`git status --porcelain -- <raiz>` vazio) e tem tantos arquivos rastreados quanto no disco; nenhum link simbolico.
// Posterior ao movimento (exit 1 se falhar): mesmo conjunto de caminhos relativos e mesmo sha256 por arquivo; `git diff
// --cached -M --name-status` so com `R100` e nenhum A/D/M. Nao faz commit. Nao toca em conteudo.
// Desfazer antes do commit: `git mv fontes/<raiz> <raiz>` por raiz, ou `git reset --hard` na copia descartavel.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const PADRAO_RAIZ = /^(fontes-legadas|fontes-t\d+)$/;

function git(raiz, args) {
  return execFileSync("git", ["-c", "core.quotepath=false", ...args], { cwd: raiz, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
}

function percorrer(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const alvo = path.join(dir, e.name);
    if (e.isSymbolicLink()) throw new Error(`link simbolico: ${alvo}`);
    if (e.isDirectory()) out.push(...percorrer(alvo));
    else if (e.isFile()) out.push(alvo);
  }
  return out;
}

function inventario(raiz, ondeFicam) {
  const linhas = [];
  for (const [nome, base] of ondeFicam) {
    for (const f of percorrer(base)) {
      const rel = `${nome}/${path.relative(base, f).split(path.sep).join("/")}`;
      const bytes = fs.readFileSync(f);
      linhas.push(`${rel}\t${bytes.length}\t${crypto.createHash("sha256").update(bytes).digest("hex")}`);
    }
  }
  return linhas.sort();
}

function planejar(raiz) {
  const nomes = fs.readdirSync(raiz, { withFileTypes: true }).filter((e) => e.isDirectory() && PADRAO_RAIZ.test(e.name)).map((e) => e.name).sort();
  const problemas = [];
  if (!nomes.length) problemas.push("nenhuma raiz fontes-legadas/ ou fontes-tNNN/ na raiz do repositorio (ja movidas?)");
  const destino = path.join(raiz, "fontes");
  if (fs.existsSync(destino) && fs.readdirSync(destino).length) problemas.push("fontes/ ja existe e nao esta vazia");
  const raizes = [];
  for (const nome of nomes) {
    const dir = path.join(raiz, nome);
    let disco = 0;
    try { disco = percorrer(dir).length; } catch (e) { problemas.push(`${nome}: ${e.message}`); continue; }
    const rastreados = git(raiz, ["ls-files", "-z", "--", nome]).split("\0").filter(Boolean).length;
    const sujo = git(raiz, ["status", "--porcelain", "--", nome]).trim();
    if (disco !== rastreados) problemas.push(`${nome}: ${disco} arquivo(s) em disco x ${rastreados} rastreado(s) pelo Git`);
    if (sujo) problemas.push(`${nome}: arvore suja no Git (git status --porcelain nao esta vazio)`);
    raizes.push({ nome, disco, rastreados });
  }
  return { raizes, problemas };
}

function main(argv) {
  const opc = { executar: argv.includes("--executar") };
  const val = (nome) => { const i = argv.indexOf(nome); return i >= 0 ? argv[i + 1] : null; };
  const raiz = path.resolve(val("--raiz") || process.cwd());
  const invDir = path.resolve(val("--inventario") || path.join(raiz, "..", "t328-inventario"));
  const plano = planejar(raiz);
  console.log(JSON.stringify({ modo: opc.executar ? "executar" : "dry-run", raiz, raizes: plano.raizes, total_arquivos: plano.raizes.reduce((s, r) => s + r.disco, 0), problemas: plano.problemas }, null, 2));
  if (plano.problemas.length) return 2;
  fs.mkdirSync(invDir, { recursive: true });
  const antes = inventario(raiz, plano.raizes.map((r) => [r.nome, path.join(raiz, r.nome)]));
  fs.writeFileSync(path.join(invDir, "antes.tsv"), antes.join("\n") + "\n");
  console.log(`inventario ANTES: ${antes.length} arquivos -> ${path.join(invDir, "antes.tsv")}`);
  if (!opc.executar) { console.log("dry-run: nada foi movido. Rode com --executar para mover."); return 0; }

  fs.mkdirSync(path.join(raiz, "fontes"), { recursive: true });
  for (const r of plano.raizes) {
    git(raiz, ["mv", r.nome, `fontes/${r.nome}`]);
    console.log(`git mv ${r.nome} fontes/${r.nome}`);
  }
  const depois = inventario(raiz, plano.raizes.map((r) => [r.nome, path.join(raiz, "fontes", r.nome)]));
  fs.writeFileSync(path.join(invDir, "depois.tsv"), depois.join("\n") + "\n");
  const A = new Map(antes.map((l) => [l.split("\t")[0], l])), B = new Map(depois.map((l) => [l.split("\t")[0], l]));
  const sumiram = [...A.keys()].filter((k) => !B.has(k)), novos = [...B.keys()].filter((k) => !A.has(k)), mudaram = [...A.keys()].filter((k) => B.has(k) && A.get(k) !== B.get(k));
  const status = git(raiz, ["diff", "--cached", "-M", "--name-status"]).split("\n").filter(Boolean);
  const naoRenome = status.filter((l) => !/^R100\t/.test(l));
  const sobrouRaiz = plano.raizes.filter((r) => fs.existsSync(path.join(raiz, r.nome))).map((r) => r.nome);
  const resumo = { depois: depois.length, sumiram: sumiram.length, novos: novos.length, mudaram: mudaram.length, entradas_no_diff_cached: status.length, entradas_que_nao_sao_R100: naoRenome.length, raizes_que_sobraram_na_raiz: sobrouRaiz };
  console.log(JSON.stringify(resumo, null, 2));
  const falhou = sumiram.length || novos.length || mudaram.length || naoRenome.length || sobrouRaiz.length || depois.length !== antes.length;
  if (falhou) { console.error("FALHOU: o movimento nao e um rename puro. Desfaca com git mv fontes/<raiz> <raiz> por raiz."); return 1; }
  console.log("OK: rename puro, mesmo conjunto de caminhos e mesmo sha256 em todos os arquivos. Nada foi commitado.");
  return 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { PADRAO_RAIZ, inventario, planejar, main };
