// research-meta
// id: T-225.verifica-trechos
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T225-s1)
// criado_em: 2026-10-09
// finalidade: conferir que cada trecho citado na tabela de T-225 existe VERBATIM (substring exata,
//   sem normalizacao) no arquivo congelado do bundle, e publicar a linha. Inclui controle negativo
//   (trecho fabricado tem de dar zero) e controle positivo (o mesmo instrumento acha um trecho
//   sabidamente presente). Nao usa grep.
// uso: node research/tarefas/T-225/outbox/codigo/verifica-trechos.js [raiz-do-bundle]
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

const raiz = process.argv[2] || path.join(__dirname, "..", "..", "bundle", "arquivos");
const X = "fontes-t225/openai-math/excertos/";
const FL = "fontes-legadas/brain/pesquisas/";

// [id, arquivo relativo a bundle/arquivos, trecho exato]
const TRECHOS = [
  ["M003-a", X + "003a.excerto.txt", "has no zero in ℜs > 7/8."],
  ["M003-b", X + "003a.excerto.txt", "The same holds for every Dirichlet L-function, including ζ(s)."],
  ["M003-c", X + "003a.excerto.txt", "The theorem does not establish the Riemann hypothesis or its generalized versions"],
  ["M003-d", X + "003a.excerto.txt", "Classical zero-free regions for Hecke L-functions approach the line ℜs = 1 as the conductor"],
  ["M003-e", X + "003a.excerto.txt", "proving Vinogradov’s least quadratic nonresidue"],
  ["M003c-a", X + "003c.integral-colapsado.txt", "There is an absolute constant c > 0 such that every real zero β ∈ (0, 1) of every"],
  ["M007-a", X + "007a.excerto.txt", "this resolves the ordinary two-point Chowla"],
  ["M011-a", X + "011b.excerto.txt", "Theorem 1.1 resolves positively the conjecture of Ford, Konyagin and Luca"],
  ["M011c-a", X + "011c.excerto.txt", "There are infinitely many primes p such that p − 1 is squarefree and Ω(p − 1) is"], // Ω aqui e U+2126 (OHM SIGN), como sai do pdftotext,
  ["M012-a", X + "012a.excerto.txt", "Theorem 1.1 (Joint Dickman law). For every fixed a, b ∈ (0, 1),"],
  ["M021-a", X + "021a.excerto.txt", "Iwaniec’s work on"],
  ["M021-b", X + "021a.excerto.txt", "established h(k) ≪ k2 log2 k for arbitrary prime sets"],
  ["M021-c", X + "021a.excerto.txt", "Theorem 1.1 improves this bound and, in particular, reaches the quadratic scale asked for by"],
  ["M021-d", X + "021a.excerto.txt", "j(P24) = 234 < 236 = h(24)"],
  ["M021-e", X + "021a.excerto.txt", "Ziller computed the"],
  ["M021-f", X + "021a.excerto.txt", "maximum over arbitrary prime sets through 43 prime factors"],
  ["M021-g", X + "021a.excerto.txt", "Primorials nevertheless give the strongest lower bounds relevant to the order of h(k)."],
  ["M021-h", "fontes-t225/openai-math/lean-docs/021.md", "$h(k)\\le Ck^2/(\\log\\log(3k))^2$"],
  ["M026-a", X + "026a.integral-colapsado.txt", "#{1 ≤ n ≤ N : pn+1 − pn > C log pn} ≥ c(C)N."],
  ["M026-b", X + "026a.integral-colapsado.txt", "Gallagher derived Poisson statistics"],
  ["LEAN-rev", "fontes-t225/openai-math/formalization-extrato.yaml", "status: unchecked"],
  ["LEAN-scope", "fontes-t225/openai-math/formalization-extrato.yaml", "scope: \"Partial progress.\""],
  ["OAM-issues", "fontes-t225/openai-math/README-openai-math.md", "Some of the unformalized results could have issues."],
  ["P-O6-a", "fontes-t225/git/brain-README.md", "impede um \"Falso Zero\" na reta não-crítica ($\\sigma > 1/2$)"],
  ["P-O6-a2", "fontes-t225/git/brain-README.md", "Isto é um framework **condicional**"],
  ["P-O6-b", "artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md", "é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês (CRT)."],
  ["P-O6-c", FL + "teoria_rh/artigo_final_primorial_dilation.md", "é satisfeita $\\forall N$ **se e só se** $\\sigma \\leq 1/2$."],
  ["P-O6-f", "artigos/05_riemann_geometric_constraint/en/main.tex", "no non-trivial zero $\\rho_0$ can exist with $\\text{Re}(\\rho_0) > 1/2$."],
  ["P-O6-i", FL + "teoria_rh/RESUMO.md", "provar que CRT/IE restringe variância mais que Vinogradov-Korobov"],
  ["P-O6-i2", FL + "ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md", "Pode a estrutura CRT/primorial provar que Var(ψ(X)) = o(X^σ) para σ > 1/2?"],
  ["P-O6-d", "artigos/coordenadas_primoriais/en/preprint_v1.0.tex", "\\subsection{Equivalence: Riemann Hypothesis and Tensorial Entropy Conservation}"],
  ["P-O6-g", FL + "ponte_mat_cs/17_fatos.md", "Os dados mostram que isso NÃO acontece até 10¹⁰."],
  ["P-O6-h", FL + "teoria_rh/uniformidade_elliott_halberstam.md", "Este é um resultado de tipo Bombieri-Vinogradov para módulos primoriais"],
  ["P-O1-b", "fontes-legadas/brain/REGISTRY.md", "Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"],
  ["P-O1-b2", FL + "primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md", "Comparação com Jacobsthal: K_crit ≈ 0.43·π(B)² daria ~192K para B=5000"],
  ["P-O1-c", FL + "primos_gaps/conexao_cramer_crt.md", "| Amplificação A_c | gap_real / Jacobsthal ≈ 12.5× |"],
  ["P-O1-d", FL + "primos_gaps/Bacias Compostas Induzidas por CRT.md", "A hipótese K_crit(97) = 257 permanece plausível"],
  ["P-O1-d2", FL + "primos_gaps/Bacias Compostas Induzidas por CRT.md", "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal."],
  ["P-O1-e", FL + "complexidade_np_bacias_crt/RESUMO.md", "| 1 | **K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅ |"],
  ["P-O1-e2", FL + "complexidade_np_bacias_crt/RESUMO.md", "**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"],
  ["P-O1-f", FL + "primos_gaps/RESUMO.md", "| 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ |"],
  ["P-O1-g", "fontes-legadas/brain/REGISTRY.md", "| C-050 | Bacias compostas seguem Poisson × S₂ |"],
  ["P-O5-a", "fontes-t225/git/brain-README.md", "Ele descreve o *comportamento analítico* com extrema precisão"],
  ["P-O5-b", "fontes-legadas/brain/REGISTRY.md", "| C-044 | 4 Leis Termodinâmicas Primorial |"],
  ["P-O6-e", "fontes-legadas/brain/REGISTRY.md", "| C-111 | **Redução condicional BTT (R3, condicional).**"],
  ["P-MER", "research/labs/mertens-oscilacao-segunda-ordem/lab.md", "A **oscilação `O(p) = restante(p).ln(p) - e^{-gamma}`**"],
];
const CONTROLE_NEGATIVO = ["NEG", X + "021a.excerto.txt", "h(k) ≪ k2 log2 k for the first k primes only, as proved by Tao in 2019"];
const CONTROLE_POSITIVO = ["POS", X + "021a.excerto.txt", "Jacobsthal"];

function procurar([id, rel, trecho]) {
  const arq = path.join(raiz, rel);
  const texto = fs.readFileSync(arq, "utf8");
  const linhas = texto.split(/\r?\n/);
  const achadas = [];
  linhas.forEach((l, i) => { if (l.includes(trecho)) achadas.push(i + 1); });
  return { id, arquivo: rel, ocorrencias: achadas.length, linhas: achadas.slice(0, 5), bytes_arquivo: Buffer.byteLength(texto) };
}

function main() {
  let falhas = 0;
  console.log(`raiz: ${raiz}`);
  console.log(`motor: node ${process.version}, String.prototype.includes, por linha, sem normalizacao`);
  for (const t of TRECHOS) {
    const r = procurar(t);
    if (r.ocorrencias === 0) falhas++;
    console.log(`${r.ocorrencias > 0 ? "OK  " : "FALTA"} ${r.id} ${r.arquivo} linhas=${r.linhas.join(",")} (n=${r.ocorrencias})`);
  }
  const neg = procurar(CONTROLE_NEGATIVO);
  const pos = procurar(CONTROLE_POSITIVO);
  console.log(`controle negativo (trecho fabricado): n=${neg.ocorrencias} (esperado 0)`);
  console.log(`controle positivo (Jacobsthal em 021a): n=${pos.ocorrencias} (esperado > 0)`);
  if (neg.ocorrencias !== 0 || pos.ocorrencias === 0) { console.log("CONTROLES FALHARAM: nenhum resultado vale"); process.exit(2); }
  console.log(`trechos: ${TRECHOS.length}; ausentes: ${falhas}`);
  process.exit(falhas ? 1 : 0);
}

module.exports = { TRECHOS, procurar, main };

if (require.main === module) main();
