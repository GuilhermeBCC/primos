#!/usr/bin/env node
// research-meta
// id: research.t328.inventario-sha256
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-09
// atualizado_em: 2026-12-09
"use strict";

// T-328, criterio de morte 1: sha256 de TODO arquivo sob as raizes de fonte, antes e depois do movimento.
//   node inventario-sha256.js inventariar <raiz-da-arvore> <saida.tsv>
//   node inventario-sha256.js comparar <antes.tsv> <depois.tsv>
// O caminho gravado e o NOME CANONICO, igual nas duas arvores: `fontes-legadas/x` ou `fontes-tNNN/x`. Na arvore
// antiga a raiz esta na raiz do projeto; na nova esta sob `fontes/`. A arvore que tiver as DUAS formas, ou arquivos
// diretamente sob `fontes/` (fora de `fontes-legadas` e `fontes-tNNN`), e reportada como anomalia (exit 1).
// A comparacao e por caminho relativo e por bytes (sha256 do conteudo, sem normalizar EOL).

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const NOME_RAIZ = /^(fontes-legadas|fontes-t\d+)$/;
const posix = (p) => p.split(path.sep).join("/");

function percorrer(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const alvo = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...percorrer(alvo));
    else if (e.isFile()) out.push(alvo);
    else out.push(`__NAO_REGULAR__${alvo}`);
  }
  return out;
}

function inventariar(raiz, saida) {
  const antigas = fs.readdirSync(raiz, { withFileTypes: true }).filter((e) => e.isDirectory() && NOME_RAIZ.test(e.name)).map((e) => e.name);
  const novasDir = path.join(raiz, "fontes");
  const novas = fs.existsSync(novasDir) ? fs.readdirSync(novasDir, { withFileTypes: true }) : [];
  const anomalias = [];
  const bases = [];
  for (const n of antigas) bases.push({ nome: n, dir: path.join(raiz, n), local: "raiz" });
  for (const e of novas) {
    if (e.isDirectory() && NOME_RAIZ.test(e.name)) bases.push({ nome: e.name, dir: path.join(novasDir, e.name), local: "fontes/" });
    else anomalias.push(`fontes/${e.name}: fora do padrao (fontes-legadas | fontes-tNNN)`);
  }
  if (antigas.length && novas.length) anomalias.push(`as duas formas coexistem: raiz=${antigas.join(",")} fontes/=${novas.map((e) => e.name).join(",")}`);
  const linhas = [];
  const porRaiz = {};
  for (const b of bases) {
    let n = 0;
    for (const f of percorrer(b.dir)) {
      if (f.startsWith("__NAO_REGULAR__")) { anomalias.push(`entrada nao regular: ${f.slice(15)}`); continue; }
      const rel = `${b.nome}/${posix(path.relative(b.dir, f))}`;
      const bytes = fs.readFileSync(f);
      linhas.push(`${rel}\t${bytes.length}\t${crypto.createHash("sha256").update(bytes).digest("hex")}`);
      n += 1;
    }
    porRaiz[b.nome] = { local: b.local, arquivos: n };
  }
  linhas.sort();
  fs.writeFileSync(saida, linhas.join("\n") + "\n");
  const resumo = { raiz: path.resolve(raiz), arquivos: linhas.length, raizes: Object.keys(porRaiz).length, por_raiz: porRaiz, anomalias };
  fs.writeFileSync(`${saida}.resumo.json`, JSON.stringify(resumo, null, 2) + "\n");
  console.log(JSON.stringify(resumo, null, 2));
  return anomalias.length ? 1 : 0;
}

function ler(arq) {
  const m = new Map();
  for (const l of fs.readFileSync(arq, "utf8").split("\n").filter(Boolean)) { const [rel, bytes, sha] = l.split("\t"); m.set(rel, { bytes, sha }); }
  return m;
}

function comparar(a, b) {
  const A = ler(a), B = ler(b);
  const sumiram = [], novos = [], mudaram = [];
  for (const [rel, v] of A) { const w = B.get(rel); if (!w) sumiram.push(rel); else if (w.sha !== v.sha || w.bytes !== v.bytes) mudaram.push(rel); }
  for (const rel of B.keys()) if (!A.has(rel)) novos.push(rel);
  const r = { antes: A.size, depois: B.size, sumiram: sumiram.length, novos: novos.length, mudaram: mudaram.length, iguais: A.size - sumiram.length - mudaram.length };
  console.log(JSON.stringify(r, null, 2));
  for (const [t, l] of [["SUMIU", sumiram], ["NOVO", novos], ["MUDOU", mudaram]]) l.slice(0, 20).forEach((x) => console.log(`${t} ${x}`));
  return sumiram.length || novos.length || mudaram.length ? 1 : 0;
}

function main(argv) {
  const [cmd, a, b] = argv;
  if (cmd === "inventariar" && a && b) return inventariar(a, b);
  if (cmd === "comparar" && a && b) return comparar(a, b);
  console.error("uso: inventario-sha256.js inventariar <raiz> <saida.tsv> | comparar <antes.tsv> <depois.tsv>");
  return 2;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));
module.exports = { inventariar, comparar, main };
