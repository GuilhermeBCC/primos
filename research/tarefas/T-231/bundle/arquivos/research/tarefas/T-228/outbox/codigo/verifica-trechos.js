// research-meta
// id: T-228.verifica-trechos
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T228-s1)
// criado_em: 2026-10-09
// finalidade: (1) conferir que cada trecho citado em resultado.md de T-228 existe VERBATIM
//   (substring exata, sem normalizacao) no arquivo congelado do bundle, publicando arquivo e linha;
//   (2) aplicar ao bundle as varreduras do criterio de morte (termos de retirada/refutacao no
//   extrato do CONTENTS e no README do release; 'sorry'/'incomplete'/'partial' no status do catalogo).
//   Controle negativo: trecho fabricado tem de dar zero. Controle positivo: termo sabidamente
//   presente tem de reaparecer pelo mesmo caminho. Nao usa grep.
// uso: node research/tarefas/T-228/outbox/codigo/verifica-trechos.js [raiz-do-bundle/arquivos]
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

function main() {

const raiz = process.argv[2] || path.join(__dirname, "..", "..", "bundle", "arquivos");
const OAM = "fontes-t225/openai-math/";
const TAB = "research/tarefas/T-228/outbox/tabelas/";

// [id, arquivo relativo a bundle/arquivos, trecho exato]
const TRECHOS = [
  ["M-102", OAM + "excertos/003a.excerto.txt", "has no zero in ℜs > 7/8."],
  ["M-102b", OAM + "excertos/003a.excerto.txt", "The same holds for every Dirichlet L-function, including ζ(s)."],
  ["M-093", OAM + "excertos/003a.excerto.txt", "Classical zero-free regions for Hecke L-functions approach the line ℜs = 1 as the conductor"],
  ["M-109", OAM + "excertos/003a.excerto.txt", "The theorem does not establish the Riemann hypothesis or its generalized versions"],
  ["C-003", OAM + "CONTENTS-familias.txt", "is zero-free in $`\\Re s\\gt 7/8`$, resolving the quasi-Riemann hypothesis."],
  ["R-ver", OAM + "README-openai-math.md", "This collection includes results at different stages of verification."],
  ["R-iss", OAM + "README-openai-math.md", "Some of the unformalized results could have issues."],
  ["L-gives", OAM + "lean-docs/003.md", "The formalization gives $\\theta=7/8$ for the Riemann zeta function and every Dirichlet $L$-function"],
  ["L-apps", OAM + "lean-docs/003.md", "The paper's later applications are not included."],
  ["L-cmp-z", OAM + "lean-docs/003.md", "| Riemann zeta $7/8$ bound | [QuasiRiemannHypothesis.lean](../ComparatorChallenges/QuasiRiemannHypothesis.lean) |"],
  ["L-cmp-d", OAM + "lean-docs/003.md", "| Dirichlet $L$-function $7/8$ bound | [DirichletSevenEighths.lean](../ComparatorChallenges/DirichletSevenEighths.lean) |"],
  ["Q-stmt", OAM + "comparator/QuasiRiemannHypothesis.lean", "{s : ℂ} (hs : (7 / 8 : ℝ) < s.re) : riemannZeta s ≠ 0 := by"],
  ["D-stmt", OAM + "comparator/DirichletSevenEighths.lean", "theorem LFunction_ne_zero_of_seven_eighths_lt_re"],
  ["F-scope", TAB + "oam-formalization-status-2026-10-09.txt", "  970|   scope: \"Partial progress.\""],
  ["F-qrh", TAB + "oam-formalization-status-2026-10-09.txt", " 1522|       declaration: OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re"],
  ["F-dir", TAB + "oam-formalization-status-2026-10-09.txt", " 1182|       declaration: OAI.DirichletCharacter.LFunction_ne_zero_of_seven_eighths_lt_re"],
  ["F-rev", TAB + "oam-formalization-status-2026-10-09.txt", " 1778|   status: unchecked"],
  ["F-sorry", TAB + "oam-formalization-status-2026-10-09.txt", "linhas com 'sorry': 0"],
  ["S-scope", TAB + "oam-schema-v04-status-review.txt", "\"description\": \"describe the scope of the project\""],
  ["S-sorry", TAB + "oam-schema-v04-status-review.txt", "excluding deliberate placeholders in Comparator challenge modules"],
  ["S-rev", TAB + "oam-schema-v04-status-review.txt", "unchecked | agent-reviewed | self-assessed | peer-reviewed | author-verified | other/freeform"],
  ["K-main", TAB + "oam-comparator-readme-2026-10-09.txt", "lake env comparator ComparatorChallenges/QuasiRiemannHypothesis.json"],
  ["K-supp", TAB + "oam-comparator-readme-2026-10-09.txt", "These setups verify supporting results, not the corresponding papers’ main"],
  ["O-main", TAB + "oam-conferencia-2026-10-09.txt", "main == commit de T-225: SIM"],
  ["O-iguais", TAB + "oam-conferencia-2026-10-09.txt", "comparados: 9; iguais: 9; diferentes: 0"],
  ["A1-a", "fontes-t225/git/brain-README.md", "impede um \"Falso Zero\" na reta não-crítica ($\\sigma > 1/2$)"],
  ["A1-b", "fontes-t225/git/brain-README.md", "Isto é um framework **condicional**."],
  ["A2", "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md", "é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês (CRT)."],
  ["A3", "fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md", "é satisfeita $\\forall N$ **se e só se** $\\sigma \\leq 1/2$."],
  ["A4-thm", "artigos/05_riemann_geometric_constraint/en/main.tex", "\\begin{thm}[Geometric Contradiction --- Conditional on $C_k = O(k)$]"],
  ["A4", "artigos/05_riemann_geometric_constraint/en/main.tex", "no non-trivial zero $\\rho_0$ can exist with $\\text{Re}(\\rho_0) > 1/2$."],
  ["A5", "fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md", "provar que CRT/IE restringe variância mais que Vinogradov-Korobov"],
  ["RC-A2", "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md", "superada **na faixa**, não na afirmação inteira."],
  ["RC-rival", "research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md", "superado na sub-faixa\", e não \"afirmação do Obj 6 derrubada\"."],
  ["OP-878", "research/oportunidades/OP-878-anotar-nos-textos-do-obj-6-que-a-faixa-sigma-7-8-e-declarada.md", "Uma sessao de anotacao; nao e retratacao."],
];

const cache = {};
const ler = (rel) => (cache[rel] ??= fs.readFileSync(path.join(raiz, rel), "utf8").split(/\r?\n/));
const achar = (rel, s) => ler(rel).map((l, i) => (l.includes(s) ? i + 1 : 0)).filter(Boolean);

const out = [];
let ausentes = 0;
for (const [id, rel, s] of TRECHOS) {
  const ls = achar(rel, s);
  if (!ls.length) ausentes++;
  out.push(`${ls.length ? "OK " : "AUSENTE"} ${id} ${rel}:${ls.join(",") || "-"}`);
}
// Linhas estruturais que fixam o ponto de insercao das notas nos arquivos-alvo (igualdade exata)
const P2 = "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md";
const P4 = "artigos/05_riemann_geometric_constraint/en/main.tex";
for (const [rel, n, esperado] of [[P2, 15, ""], [P2, 16, "---"], [P4, 100, "\\end{thm}"], [P4, 101, "\\begin{proof}"]]) {
  const real = ler(rel)[n - 1];
  if (real !== esperado) ausentes++;
  out.push(`${real === esperado ? "OK " : "DIFERE"} estrutura ${rel}:${n} == ${JSON.stringify(esperado)}`);
}
TRECHOS.push(["A2-abs", P2, "Estabelecemos um Teorema Condicional"]);
{ const ls = achar(P2, "Estabelecemos um Teorema Condicional"); if (!ls.length) ausentes++; out.push(`${ls.length ? "OK " : "AUSENTE"} A2-abs ${P2}:${ls.join(",") || "-"}`); }
const neg = achar(OAM + "excertos/003a.excerto.txt", "has no zero in ℜs > 3/4.").length;
const pos = achar(OAM + "excertos/003a.excerto.txt", "7/8").length;
out.push(`trechos: ${TRECHOS.length}; ausentes: ${ausentes}`);
out.push(`controle negativo (trecho fabricado 'has no zero in ℜs > 3/4.' em 003a): ${neg}`);
out.push(`controle positivo ('7/8' em 003a, linhas): ${pos}`);

// Varreduras do criterio de morte (RegExp.test por linha, sem distincao de caixa)
const RE_RET = /retract|withdraw|errat|refut|incorrect|flaw/i;
const varrer = (rel, re) => ler(rel).map((l, i) => (re.test(l) ? i + 1 : 0)).filter(Boolean);
for (const rel of [OAM + "CONTENTS-familias.txt", OAM + "README-openai-math.md", OAM + "lean-docs/003.md"]) {
  out.push(`varredura retirada/refutacao /${RE_RET.source}/i em ${rel} (${ler(rel).length} linhas): ${JSON.stringify(varrer(rel, RE_RET))}`);
}
out.push(`controle positivo da mesma varredura: /quasi-riemann/i em CONTENTS-familias -> ${JSON.stringify(varrer(OAM + "CONTENTS-familias.txt", /quasi-riemann/i))}`);
const RE_INC = /sorry|incomplete|partial/i;
for (const rel of [OAM + "lean-docs/003.md", OAM + "formalization-extrato.yaml"]) {
  out.push(`varredura /${RE_INC.source}/i em ${rel} (${ler(rel).length} linhas): ${JSON.stringify(varrer(rel, RE_INC))}`);
}
out.push(`controle positivo: /sorry/i em comparator/QuasiRiemannHypothesis.lean -> ${JSON.stringify(varrer(OAM + "comparator/QuasiRiemannHypothesis.lean", /sorry/i))}`);
out.push(`motor: node ${process.version}, String.prototype.includes e RegExp.test por linha`);
console.log(out.join("\n"));
process.exit(ausentes || neg !== 0 || pos === 0 ? 2 : 0);
}

module.exports = { main };

if (require.main === module) main();
