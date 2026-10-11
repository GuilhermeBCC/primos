// research-meta
// id: T-231.outbox.contar-criterio
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";
// Criterio de morte de T-231, medido por instrumento PROPRIO (nao reusa validar.js, para nao
// ser o mesmo codigo julgando a si mesmo):
//   (i)  arquivos sob <destino> sem cabecalho: nem front matter (.md), nem bloco research-meta
//        (codigo), nem sidecar <arquivo>.meta.md;
//   (ii) .md (fora .log.md) sem <nome>.log.md;
//   (iii) com --plantar: grava tres controles sem cabecalho (.txt, .md, .js) sob <destino>, roda
//        <raiz>/research/ferramentas/validar.js e exige exit != 0 com os tres caminhos no stderr;
//        remove os controles (finally), confere a remocao e roda o portao de novo, que tem de
//        voltar ao estado anterior. O plantio e tambem controle positivo do contador: com os
//        tres plantados, (i) tem de subir exatamente 3.
// Uso: node contar-criterio-t231.js --raiz R [--destino fontes-t225] [--plantar]
// Saida: JSON em stdout. Exit 0 so se (i)=0, (ii)=0 e, com --plantar, o portao reprovou os tres.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const CODIGO = new Set([".js", ".py", ".c", ".cpp", ".cu", ".wgsl"]);
const CONTROLES = ["zz-controle-t231-sem-cabecalho.txt", "zz-controle-t231-sem-cabecalho.md", "zz-controle-t231-sem-cabecalho.js"];

function arvore(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...arvore(p));
    else if (e.isFile()) out.push(p);
  }
  return out;
}

function temFrontMatter(texto) {
  const t = texto.replace(/^﻿/, "");
  if (!/^---\r?\n/.test(t)) return false;
  const fim = t.indexOf("\n---", 3);
  if (fim < 0) return false;
  return /^id:\s*\S/m.test(t.slice(0, fim)) && /^tipo_documento:\s*\S/m.test(t.slice(0, fim));
}

function temResearchMeta(texto) {
  return texto.split(/\r?\n/).slice(0, 12).some((l) => /^\s*(?:\/\/|#)\s*research-meta\s*$/.test(l));
}

function contar(raiz, destino) {
  const base = path.join(raiz, destino);
  const rel = (p) => path.relative(raiz, p).replace(/\\/g, "/");
  const arquivos = arvore(base);
  const semCabecalho = [];
  const semHistorico = [];
  const sidecarComShaErrado = [];
  for (const f of arquivos) {
    const nome = path.basename(f);
    const ext = path.extname(nome);
    const texto = fs.readFileSync(f, "utf8");
    const coberto = (ext === ".md" && temFrontMatter(texto))
      || (CODIGO.has(ext) && temResearchMeta(texto))
      || fs.existsSync(`${f}.meta.md`);
    if (!coberto) semCabecalho.push(rel(f));
    if (nome.endsWith(".md") && !nome.endsWith(".log.md") && !fs.existsSync(`${f.slice(0, -3)}.log.md`)) semHistorico.push(rel(f));
    if (nome.endsWith(".meta.md")) {
      const m = texto.match(/^alvo_sha256:\s*([0-9a-f]{64})\s*$/m);
      const alvo = f.slice(0, -".meta.md".length);
      if (!m || !fs.existsSync(alvo) || crypto.createHash("sha256").update(fs.readFileSync(alvo)).digest("hex") !== m[1]) sidecarComShaErrado.push(rel(f));
    }
  }
  return { destino, arquivos: arquivos.length, sem_cabecalho: semCabecalho.length, sem_historico: semHistorico.length, sidecar_sha_errado: sidecarComShaErrado.length, lista_sem_cabecalho: semCabecalho, lista_sem_historico: semHistorico, lista_sidecar_sha_errado: sidecarComShaErrado };
}

function portao(raiz) {
  const r = spawnSync(process.execPath, [path.join(raiz, "research", "ferramentas", "validar.js")], { cwd: raiz, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return { status: r.status, stdout: r.stdout, stderr: r.stderr };
}

function plantar(raiz, destino) {
  const base = path.join(raiz, destino);
  const conteudo = { ".txt": "controle T-231: dado sem sidecar\n", ".md": "# controle T-231: markdown sem front matter\n", ".js": "// controle T-231: codigo sem research-meta\n" };
  const caminhos = CONTROLES.map((n) => path.join(base, n));
  const existentes = caminhos.filter((p) => fs.existsSync(p));
  if (existentes.length) throw new Error(`controle ja existe, nada plantado: ${existentes.join(", ")}`);
  const resultado = { plantados: caminhos.map((p) => path.relative(raiz, p).replace(/\\/g, "/")) };
  try {
    for (const p of caminhos) fs.writeFileSync(p, conteudo[path.extname(p)], { flag: "wx" });
    resultado.contagem_com_plantio = contar(raiz, destino);
    const g = portao(raiz);
    resultado.portao_com_plantio = { status: g.status, acusados: resultado.plantados.filter((r) => g.stderr.includes(r)), ultima_linha: g.stdout.trim().split("\n").pop() || g.stderr.trim().split("\n")[0] };
  } finally {
    for (const p of caminhos) if (fs.existsSync(p)) fs.unlinkSync(p);
  }
  resultado.removidos = caminhos.every((p) => !fs.existsSync(p));
  const depois = portao(raiz);
  resultado.portao_depois_de_remover = { status: depois.status, ultima_linha: (depois.status === 0 ? depois.stdout : depois.stderr).trim().split("\n")[0] };
  return resultado;
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
  const raiz = path.resolve(opt("raiz", process.cwd()));
  const destino = opt("destino", "fontes-t225");
  const saida = { raiz_base: path.basename(raiz), contagem: contar(raiz, destino) };
  if (argv.includes("--plantar")) saida.plantio = plantar(raiz, destino);
  const c = saida.contagem;
  let ok = c.sem_cabecalho === 0 && c.sem_historico === 0 && c.sidecar_sha_errado === 0;
  if (saida.plantio) {
    const p = saida.plantio;
    ok = ok && p.portao_com_plantio.status !== 0 && p.portao_com_plantio.acusados.length === 3
      && p.contagem_com_plantio.sem_cabecalho === c.sem_cabecalho + 3 && p.removidos;
  }
  saida.criterio_de_morte_disparou = !ok;
  console.log(JSON.stringify(saida, null, 1));
  process.exitCode = ok ? 0 : 1;
}

module.exports = { contar, plantar };
