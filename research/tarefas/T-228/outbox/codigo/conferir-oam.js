// research-meta
// id: T-228.conferir-oam
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T228-s1)
// criado_em: 2026-10-09
// finalidade: etapa 0 de T-228. Le os downloads de openai/math feitos em 2026-10-09 (diretorio do
//   scratchpad, fora do repositorio; nada baixado e executado), calcula sha256, compara com o
//   SHA256SUMS-downloads.txt congelado por T-225 e grava em outbox/tabelas/ os extratos que o
//   bundle de T-228 congela: conferencia, status do catalogo Lean, README do Comparator e trecho
//   status/review do schema formalization.yaml v0.4. Nao usa rede nem grep.
// uso: node research/tarefas/T-228/outbox/codigo/conferir-oam.js <dir-dos-downloads>
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main() {

const dir = process.argv[2];
if (!dir) { console.error("uso: conferir-oam.js <dir-dos-downloads>"); process.exit(2); }
const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const OUT = path.join(__dirname, "..", "tabelas");
const T225 = path.join(RAIZ, "fontes-t225", "openai-math", "SHA256SUMS-downloads.txt");

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const ler = (n) => fs.readFileSync(path.join(dir, n));
const linhas = (b) => b.toString("utf8").replace(/\r\n/g, "\n").split("\n");
const numerar = (ls, a, b) => ls.slice(a - 1, b).map((l, i) => `${String(a + i).padStart(5)}| ${l}`).join("\n");

// sha256 congelado por T-225 (nome no SHA256SUMS -> sha)
const ref = {};
for (const l of fs.readFileSync(T225, "utf8").split(/\r?\n/)) {
  const m = l.match(/^([0-9a-f]{64}) \*(.+)$/);
  if (m) ref[m[2]] = m[1];
}

// [arquivo baixado, caminho em openai/math@main, nome correspondente no SHA256SUMS de T-225]
const ALVOS = [
  ["CONTENTS.md", "CONTENTS.md", "CONTENTS.md"],
  ["README.md", "README.md", "README-openai-math.md"],
  ["lean_formalization.yaml", "lean/formalization.yaml", "formalization.yaml"],
  ["lean_docs_003.md", "lean/docs/003.md", "lean-003.md"],
  ["lean_ComparatorChallenges_QuasiRiemannHypothesis.lean", "lean/ComparatorChallenges/QuasiRiemannHypothesis.lean", "comparator/QuasiRiemannHypothesis.lean"],
  ["lean_ComparatorChallenges_DirichletSevenEighths.lean", "lean/ComparatorChallenges/DirichletSevenEighths.lean", "comparator/DirichletSevenEighths.lean"],
  ["003a.pdf", "preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf", "003a.pdf"],
  ["003b.pdf", "preprints/The-Quasi-Riemann-Hypothesis-October-5-2026/paper2.pdf", "003b.pdf"],
  ["003c.pdf", "preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf", "003c.pdf"],
  ["lean_ComparatorChallenges_README.md", "lean/ComparatorChallenges/README.md", null],
  ["lean_README.md", "lean/README.md", null],
];

const commit = JSON.parse(ler("commit-main.json").toString("utf8"));
const out = [];
out.push("# T-228 etapa 0 — conferencia de openai/math em 2026-10-09 (gerado por outbox/codigo/conferir-oam.js)");
out.push(`commit de main (api.github.com/repos/openai/math/commits/main): ${commit.sha} ${commit.commit.committer.date}`);
out.push(`commit fixado por T-225 (fontes-t225/README.md): fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`);
out.push(`main == commit de T-225: ${commit.sha === "fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb" ? "SIM" : "NAO"}`);
out.push("downloads de raw.githubusercontent.com/openai/math/main/<caminho>; sha256 dos bytes brutos");
out.push("");
out.push("arquivo | sha256 hoje | sha256 congelado em T-225 | igual");
let iguais = 0, comparados = 0;
for (const [f, p, r] of ALVOS) {
  const h = sha(ler(f));
  const hr = r ? ref[r] : null;
  if (hr) { comparados++; if (hr === h) iguais++; }
  out.push(`${p} | ${h} | ${hr || "(nao baixado por T-225)"} | ${hr ? (hr === h ? "SIM" : "NAO") : "-"}`);
}
out.push("");
out.push(`comparados: ${comparados}; iguais: ${iguais}; diferentes: ${comparados - iguais}`);
fs.writeFileSync(path.join(OUT, "oam-conferencia-2026-10-09.txt"), out.join("\n") + "\n");

// status do catalogo Lean (arquivo integral de hoje, com numeros de linha)
const y = linhas(ler("lean_formalization.yaml"));
const idx = (re) => y.findIndex((l) => re.test(l)) + 1;
const iStatus = idx(/^status:\s*$/);
const iReview = idx(/^review:\s*$/);
const entrada = (decl) => {
  const i = y.findIndex((l) => l.includes(`declaration: ${decl}`)) + 1;
  return i ? numerar(y, i - 1, i + 1) : "(declaracao nao encontrada)";
};
const contar = (re) => y.filter((l) => re.test(l)).length;
const s = [];
s.push("# T-228 etapa 0 — lean/formalization.yaml de openai/math@main, 2026-10-09 (gerado por outbox/codigo/conferir-oam.js)");
s.push(`sha256 do arquivo integral: ${sha(ler("lean_formalization.yaml"))}; linhas: ${y.length}`);
s.push("");
s.push("## bloco status (nivel do arquivo inteiro, nao por resultado)");
s.push(numerar(y, iStatus, iStatus + 3));
s.push("");
s.push("## entradas main_results das duas declaracoes do criterio de morte");
s.push(entrada("OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re"));
s.push(entrada("OAI.DirichletCharacter.LFunction_ne_zero_of_seven_eighths_lt_re"));
s.push("");
s.push("## bloco review");
s.push(numerar(y, iReview, iReview + 1));
s.push("");
s.push("## contagens por linha (RegExp.test, sem distincao de caixa; motor: node " + process.version + ")");
s.push(`linhas com 'sorry': ${contar(/sorry/i)}`);
s.push(`linhas com 'incomplete' ou 'partial': ${contar(/incomplete|partial/i)}`);
s.push(`linhas com 'scope:': ${contar(/scope:/i)}`);
s.push(`controle positivo — linhas com 'comparator_config:': ${contar(/comparator_config:/i)}`);
s.push(`controle positivo — linhas com 'declaration:': ${contar(/declaration:/i)}`);
fs.writeFileSync(path.join(OUT, "oam-formalization-status-2026-10-09.txt"), s.join("\n") + "\n");

// README do Comparator (integral) e trecho status/review do schema v0.4
const cr = ler("lean_ComparatorChallenges_README.md");
fs.writeFileSync(path.join(OUT, "oam-comparator-readme-2026-10-09.txt"),
  "# copia integral de openai/math@main lean/ComparatorChallenges/README.md, 2026-10-09; sha256 " + sha(cr) + "\n\n" + cr.toString("utf8"));
const sc = linhas(ler("v0.4.schema.json"));
const iS = sc.findIndex((l) => /^\s{4}"status": \{/.test(l)) + 1;
const iR = sc.findIndex((l) => /^\s{4}"review": \{/.test(l)) + 1;
fs.writeFileSync(path.join(OUT, "oam-schema-v04-status-review.txt"),
  "# trecho de mathlib-initiative/formalization.yaml@main schema/v0.4.schema.json (commit 99c678e569c7c4c0772db297c5ddd5e4c9b6322e), 2026-10-09; sha256 do arquivo integral " +
  sha(ler("v0.4.schema.json")) + "\n# linhas " + iS + "-" + (iR + 19) + " (blocos status, fidelity e review)\n\n" + numerar(sc, iS, iR + 19) + "\n");

console.log(`main=${commit.sha}; comparados ${comparados}, iguais ${iguais}; status em l.${iStatus}, review em l.${iReview}`);
}

module.exports = { main };

if (require.main === module) main();
