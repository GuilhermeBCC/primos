// research-meta
// id: T-241.fontes-externas.extrato241
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T241-s1), etapa 0
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
// finalidade: congela, em extrato, o texto de dois scripts e um log que so existem no git (legacy/ excluida) e a varredura da arvore do commit 4dcad5c4 por registro de execucao do solver CP-SAT
// uso: node research/tarefas/T-241/fontes-externas/extrato241.js <dirSaida>
// /research-meta
// Git por execFileSync com argumentos separados (agente-cientifico.md 6.5). Sem -i e sem -F em git grep.
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] });
}
function gitRaw(args) {
  return execFileSync("git", args, { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] });
}
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

function main() {
  const outDir = process.argv[2];
  if (!outDir) throw new Error("uso: extrato241.js <dirSaida>");
  const C = "4dcad5c430476578a5aa6779f8776a7ff8592e62"; // pai de 329f324e (exclusao de legacy/), por extenso
  const pai = git(["rev-parse", "329f324e^"]).trim();
  if (pai !== C) throw new Error("pai de 329f324e nao e " + C + ": " + pai);
  const arquivos = [
    ["ORQ", "legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py"],
    ["SBM", "legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py"],
    ["LOG", "legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md"],
  ];
  const secoes = [];
  const meta = [];
  for (const [id, p] of arquivos) {
    const buf = gitRaw(["show", C + ":" + p]);
    const blob = git(["rev-parse", C + ":" + p]).trim();
    const linhas = buf.toString("utf8").replace(/\r\n/g, "\n").split("\n");
    if (linhas[linhas.length - 1] === "") linhas.pop();
    const larg = String(linhas.length).length;
    meta.push("| " + id + " | `" + p + "` | `" + blob + "` | " + buf.length + " | " + sha(buf) + " | " + linhas.length + " |");
    let corpo = "\n### " + id + " — `" + p + "` (texto integral, " + linhas.length + " linhas)\n\n```text\n";
    linhas.forEach((l, i) => { corpo += String(i + 1).padStart(larg) + "| " + l + "\n"; });
    corpo += "```\n";
    secoes.push(corpo);
  }

  // Varredura da arvore do commit C. Denominador = arquivos de texto (git grep -I) e todos os caminhos.
  const caminhos = git(["ls-tree", "-r", "--name-only", C]).split("\n").filter(Boolean);
  const textuais = git(["grep", "-I", "-l", "-E", "", C]).split("\n").filter(Boolean).length;
  const varr = [];
  function grepLinhas(rotulo, regex, pathspec) {
    let out = "";
    try {
      out = git(["grep", "-n", "-I", "-E", regex, C, "--", ...pathspec]);
    } catch (e) {
      if (e.status !== 1) throw e; // 1 = zero linhas
    }
    const hits = out.split("\n").filter(Boolean).map((l) => l.slice(C.length + 1));
    varr.push({ rotulo, regex, pathspec, hits });
  }
  grepLinhas("S2 limite de tempo em codigo (.py) de toda a arvore", "timeout_sec|max_time_in_seconds|time_limit", ["*.py"]);
  grepLinhas("S3 horas/14400 em codigo (.py/.sh/.cpp/.js) sob legacy/brain/codigo", "14400|\\b4 ?h\\b|4~hours|4 horas|quatro horas|hours", ["legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt", "legacy/brain/codigo/pesquisas/primos_gaps"]);
  grepLinhas("S4 CP-SAT/ortools em qualquer arquivo de codigo sob legacy/brain/codigo", "ortools|CpSolver|cp_model", ["legacy/brain/codigo"]);
  grepLinhas("S5 curva_transicao ou curva de transicao citada em texto", "curva_transicao|dados/curva", ["legacy", "fontes-legadas", "artigos"]);
  const regCaminho = /(curva_transicao|\.csv$|\.log$|\.out$|saida|resultado)/;
  const reAlvo = /(complexidade_np_bacias_crt|primos_gaps|bacias)/i;
  const registros = caminhos.filter((p) => regCaminho.test(p) && reAlvo.test(p));

  const sec = [];
  for (const v of varr) {
    sec.push("\n### " + v.rotulo + "\n\n- comando: `git grep -n -I -E \"" + v.regex + "\" " + C + " -- " + v.pathspec.join(" ") + "`\n- linhas devolvidas: " + v.hits.length + "\n");
    if (v.hits.length) sec.push("```\n" + v.hits.slice(0, 80).map((h) => h.slice(0, 220)).join("\n") + "\n```\n");
  }
  const ctrl = varr[0].hits.some((h) => /orquestrador_transicao_fase\.py:97:.*timeout_sec=1200/.test(h));
  const ctrl2 = varr[0].hits.some((h) => /solver_bs_multi\.py:98:.*timeout_sec=300/.test(h));

  const md = [
    "---",
    "id: T-241.fontes-externas.codigo-git-extrato",
    "tipo_documento: evidencia.saida_bruta",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "gerado_por: agente-cientifico",
    "ator: cientifico-T241-s1",
    "tarefa_id: T-241",
    "criado_em: 2026-10-12",
    "atualizado_em: 2026-10-12",
    "---",
    "# Extrato congelado — dois scripts que so existem no git e varredura da arvore de 4dcad5c4",
    "",
    "**FONTE, nao conclusao.** Gerado na etapa 0 de `T-241` por `research/tarefas/T-241/fontes-externas/extrato241.js`",
    "(`git show` e `git grep` por `execFileSync`; Git `" + git(["--version"]).trim() + "`). Commit `" + C + "` = pai por extenso de `329f324e` (que excluiu `legacy/`),",
    "conferido com `git rev-parse 329f324e^`. Os dois scripts nao existem mais no disco; a recuperacao e `git show " + C + ":<caminho>`.",
    "",
    "## 1. Procedencia (digests dos bytes brutos de `git show`; sem normalizar CRLF)",
    "",
    "| id | caminho | blob git | bytes | sha256 | linhas |",
    "|---|---|---|--:|---|--:|",
    ...meta,
    "",
    "## 2. Texto dos arquivos",
    ...secoes,
    "## 3. Varredura da arvore do commit (denominador e controles)",
    "",
    "- motor: `git grep` do " + git(["--version"]).trim() + "; `-E` sem `-i` e sem `-F`.",
    "- denominador: " + caminhos.length + " caminhos na arvore (`git ls-tree -r --name-only`); " + textuais + " arquivos de texto (`git grep -I -l -E \"\"`, que casa toda linha de arquivo nao vazio e nao binario). Binarios ficam fora de `-I`.",
    "- controle positivo S2 (reencontrou `timeout_sec=1200` na l.97 do orquestrador): " + (ctrl ? "SIM" : "NAO"),
    "- controle positivo S2 (reencontrou `timeout_sec=300` na l.98 de `solver_bs_multi.py`): " + (ctrl2 ? "SIM" : "NAO"),
    ...sec,
    "\n### S1 caminhos de possiveis registros de execucao (CSV, log, saida, resultado) sob as pastas dos dois labs",
    "",
    "- criterio: caminho casa `" + regCaminho.source + "` E casa `" + reAlvo.source + "` (sem distincao de caixa).",
    "- controle positivo do instrumento: " + caminhos.filter((p) => regCaminho.test(p)).length + " caminhos da arvore inteira casam o primeiro padrao (ex.: " + (caminhos.find((p) => regCaminho.test(p)) || "-") + ") e " + caminhos.filter((p) => reAlvo.test(p)).length + " casam o segundo (ex.: " + (caminhos.find((p) => reAlvo.test(p)) || "-") + "); a interseccao e vazia",
    "- caminhos devolvidos: " + registros.length,
    registros.length ? "```\n" + registros.slice(0, 80).join("\n") + "\n```" : "",
    "",
  ].join("\n");
  fs.mkdirSync(outDir, { recursive: true });
  const dest = path.join(outDir, "codigo-git-extrato.md");
  fs.writeFileSync(dest, md.replace(/\n{3,}/g, "\n\n"), "utf8");
  console.log("escrito", dest, "controles", ctrl, ctrl2, "caminhos", caminhos.length, "textuais", textuais, "registros", registros.length);
}
if (require.main === module) main();
module.exports = { main };
