// censo.js — censo das citacoes de arquivo em linhas de claim sustentadas do REGISTRY
// uso: node censo.js <scratchdir> <saida-json>
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const SCRATCH = process.argv[2];
const OUT = process.argv[3];
const REGISTRY = "fontes-legadas/brain/REGISTRY.md";

// ---------- 1. parser de tabela (mesma logica de propriedade.js splitTableRow) ----------
function splitTableRow(line) {
  const cells = [];
  let current = "";
  for (let index = 1; index < line.length - 1; index += 1) {
    const character = line[index];
    if (character === "|" && line[index - 1] !== "\\") {
      cells.push(current.trim().replace(/\\\|/g, "|"));
      current = "";
    } else current += character;
  }
  cells.push(current.trim().replace(/\\\|/g, "|"));
  return cells;
}

const STATUS_GLYPH = /^(✅|❌|⚠|🟡)/; // check verde, X vermelho, aviso, circulo amarelo
const lines = fs.readFileSync(REGISTRY, "utf8").split(/\r?\n/);

let header = null;
const claimRows = [];
const claimRowsSemStatus = [];
lines.forEach((raw, index) => {
  const t = raw.trim();
  if (!t.startsWith("|") || !t.endsWith("|")) return;
  const cells = splitTableRow(t);
  if (cells.every((c) => /^:?-{3,}:?$/.test(c))) return;
  const low = cells.map((c) => c.toLowerCase());
  if (low[0] === "id" || low.includes("status")) { header = { cells, low, line: index + 1 }; return; }
  const id = cells[0].replace(/~~/g, "").trim();
  if (!/^(C|R)-\d+/.test(id)) return;
  const si = header ? header.low.indexOf("status") : -1;
  if (si < 0) { claimRowsSemStatus.push({ id, line: index + 1, headerLine: header ? header.line : null }); return; }
  // linhas com `|` de matematica nao escapado produzem mais celulas que o cabecalho:
  // nesses casos localiza o status pelo glifo, nao pelo indice.
  let status;
  if (cells.length === header.cells.length) status = cells[si];
  else status = cells.find((c) => STATUS_GLYPH.test(c)) || "";
  claimRows.push({ id, line: index + 1, status, cells, text: t, desalinhada: cells.length !== header.cells.length });
});

const sustentadas = claimRows.filter((r) => /✅/.test(r.status));

// ---------- 2. extracao de citacoes ----------
const EXT = "cpp|cc|cxx|c|hpp|h|js|mjs|cjs|py|sh|ps1|exe|md|csv|tsv|json|txt|ipynb|png|pdf|log|out|dat|bin|yml|yaml|html";
const RE_FILE = new RegExp("[A-Za-z0-9_][A-Za-z0-9_.\\-]*(?:/[A-Za-z0-9_.\\-]+)*\\.(?:" + EXT + ")\\b", "g");

const citacoes = [];
for (const row of sustentadas) {
  const vistos = new Set();
  RE_FILE.lastIndex = 0;
  let m;
  while ((m = RE_FILE.exec(row.text)) !== null) {
    const cited = m[0];
    if (vistos.has(cited)) continue;
    vistos.add(cited);
    citacoes.push({ claim: row.id, linha: row.line, citado: cited });
  }
}

// ---------- 3. indice da arvore de trabalho ----------
const tree = fs.readFileSync(path.join(SCRATCH, "tree.txt"), "utf8").split(/\r?\n/).filter(Boolean);
const treeClaude = fs.readFileSync(path.join(SCRATCH, "tree_claude.txt"), "utf8").split(/\r?\n/).filter(Boolean);
function indexByBase(list) {
  const map = new Map();
  for (const p of list) {
    const b = p.slice(p.lastIndexOf("/") + 1);
    if (!map.has(b)) map.set(b, []);
    map.get(b).push(p);
  }
  return map;
}
const treeByBase = indexByBase(tree);
const claudeByBase = indexByBase(treeClaude);

// ---------- 4. indice do historico ----------
const hist = fs.readFileSync(path.join(SCRATCH, "histdump.txt"), "utf8").split(/\r?\n/);
// eventos por caminho, em ordem do log (mais recente primeiro)
const histEvents = new Map(); // path -> [{commit, status, ordem}]
let commit = null;
let ordem = 0;
for (const raw of hist) {
  if (!raw) continue;
  if (raw.startsWith("C:")) { commit = raw.slice(2).trim(); ordem += 1; continue; }
  const parts = raw.split("\t");
  if (parts.length < 2 || !commit) continue;
  const st = parts[0][0];
  const paths = st === "R" || st === "C" ? [parts[1], parts[2]] : [parts[1]];
  const statuses = st === "R" ? ["D", "A"] : st === "C" ? ["-", "A"] : [st];
  paths.forEach((p, i) => {
    if (!p) return;
    if (!histEvents.has(p)) histEvents.set(p, []);
    histEvents.get(p).push({ commit, status: statuses[i], ordem });
  });
}
const histByBase = indexByBase([...histEvents.keys()]);

// ---------- 5. veredito ----------
function candidatos(cited, byBase) {
  const base = cited.slice(cited.lastIndexOf("/") + 1);
  const pool = byBase.get(base) || [];
  if (!cited.includes("/")) return pool;
  const exatos = pool.filter((p) => p === cited || p.endsWith("/" + cited));
  return exatos.length ? exatos : pool;
}
function ehCongelado(p) {
  return /^research\/tarefas\/[^/]+\/bundle\//.test(p) || /^research\/tarefas\/[^/]+\/outbox\//.test(p);
}
function revDeRecuperacao(p) {
  const evs = histEvents.get(p) || [];
  const del = evs.find((e) => e.status === "D");
  if (del) return { rev: del.commit + "~1", commit: del.commit, motivo: "ultimo commit que apagou o caminho; conteudo em <commit>~1" };
  const viv = evs.find((e) => e.status === "A" || e.status === "M");
  if (viv) return { rev: viv.commit, commit: viv.commit, motivo: "caminho presente neste commit (nao esta na arvore atual)" };
  return null;
}
function existeNoRev(rev, p) {
  try {
    execFileSync("git", ["cat-file", "-e", rev + ":" + p], { stdio: "ignore" });
    return true;
  } catch (e) { return false; }
}

const resultados = [];
for (const c of citacoes) {
  const cited = c.citado;
  const r = { claim: c.claim, linha: c.linha, citado: cited };
  if (/\.\.\./.test(cited)) { r.observacao = "caminho elidido no proprio REGISTRY (contem ...), nao e caminho literal"; }
  const naArvore = candidatos(cited, treeByBase);
  if (naArvore.length) {
    r.veredito = "presente";
    r.encontrado_em = naArvore.slice(0, 4);
    r.n_matches_arvore = naArvore.length;
    r.so_copia_congelada = naArvore.every(ehCongelado);
    r.match_por_basename_apenas = !cited.includes("/");
    resultados.push(r);
    continue;
  }
  const noGit = candidatos(cited, histByBase);
  if (noGit.length) {
    let escolhido = null;
    for (const p of noGit) {
      const rec = revDeRecuperacao(p);
      if (rec && existeNoRev(rec.rev, p)) { escolhido = { p, rec }; break; }
    }
    if (escolhido) {
      r.veredito = "ausente_recuperavel_do_git";
      r.commit_recuperacao = escolhido.rec.commit;
      r.rev_recuperacao = escolhido.rec.rev;
      r.caminho_recuperacao = escolhido.p;
      r.comando = "git show " + escolhido.rec.rev + ":" + escolhido.p;
      r.n_caminhos_no_historico = noGit.length;
      r.match_por_basename_apenas = !cited.includes("/");
      resultados.push(r);
      continue;
    }
  }
  r.veredito = "ausente_irrecuperavel";
  r.n_caminhos_no_historico = noGit.length;
  const emClaude = candidatos(cited, claudeByBase);
  if (emClaude.length) r.nota_claude = emClaude.slice(0, 2);
  resultados.push(r);
}

// sensibilidade: quantos "ausentes" apareceriam se .claude/ contasse como arvore
let flipClaude = 0;
for (const r of resultados) {
  if (r.veredito === "presente") continue;
  if (candidatos(r.citado, claudeByBase).length) flipClaude += 1;
}

const tally = {};
for (const r of resultados) tally[r.veredito] = (tally[r.veredito] || 0) + 1;
const distintos = new Map();
for (const r of resultados) if (!distintos.has(r.citado)) distintos.set(r.citado, r.veredito);
const tallyDistinto = {};
for (const v of distintos.values()) tallyDistinto[v] = (tallyDistinto[v] || 0) + 1;

const resumo = {
  registry: REGISTRY,
  linhas_de_claim_em_tabela_com_status: claimRows.length,
  linhas_de_claim_em_tabela_sem_status_excluidas: claimRowsSemStatus.length,
  ids_excluidos_sem_status: claimRowsSemStatus.map((r) => r.id),
  sustentadas: sustentadas.length,
  linhas_desalinhadas_corrigidas_por_glifo: claimRows.filter((r) => r.desalinhada).map((r) => ({ id: r.id, linha: r.line, status: r.status })),
  citacoes_ocorrencias: resultados.length,
  citacoes_distintas: distintos.size,
  tally_ocorrencias: tally,
  tally_distintas: tallyDistinto,
  citacoes_que_virariam_presente_se_claude_contasse: flipClaude,
  presentes_so_em_copia_congelada: resultados.filter((r) => r.veredito === "presente" && r.so_copia_congelada).length,
};

fs.writeFileSync(OUT, JSON.stringify({ resumo, resultados }, null, 1));
console.log(JSON.stringify(resumo, null, 1));
console.log("--- controle positivo ---");
console.log(JSON.stringify(resultados.filter((r) => /auditoria_r_crivo/.test(r.citado)), null, 1));
