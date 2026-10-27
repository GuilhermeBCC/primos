// research-meta
// id: research.tarefas.t-275.outbox.codigo-verifica-trechos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
// Confere que cada trecho citado em resultado.md existe verbatim (String.prototype.indexOf, sensivel a caixa)
// no arquivo do bundle. Controles negativos: trechos falsos plausiveis tem de NAO ser achados.
// Uso: node verifica-trechos.js <pasta-do-bundle/arquivos>
const fs = require("fs"), path = require("path");
const B = process.argv[2] || "research/tarefas/T-275/bundle/arquivos";
const E = "fontes-t275/ext/excertos/";
const T = [
  [E + "long_gaps.excerto.txt", "There is an absolute constant c > 0 such that, for all"],
  [E + "long_gaps.excerto.txt", "This improves (1.1) by a factor log2 X."],
  [E + "long_gaps.excerto.txt", "More recently, an argument by GPT 5.6 Sol [13]"],
  [E + "long_gaps.excerto.txt", "improving the work of Ford, Green, Konyagin and Tao and the subsequent joint work with Maynard."],
  [E + "long_gaps.excerto.txt", "The auxiliary primes lie in (z, y]"],
  [E + "long_gaps.excerto.txt", "By the Chinese remainder theorem, choose 0 ≤ b < Q"],
  [E + "long_gaps.excerto.txt", "Proposition 1.2 handles the remaining positions S."],
  [E + "long_gaps.excerto.txt", "Choose the classes ap for w < p ≤ z successively and greedily."],
  [E + "long_gaps.excerto.txt", "Rankin [14] improved this to"],
  [E + "ten-proofs-cap9.excerto.txt", "Rk(3) ≥ 380k/5 − O(1)"],
  [E + "ten-proofs-cap9.excerto.txt", "The saturated-matrix construction is not new; its application to R(3, . . . , 3) is."],
  [E + "ten-proofs-cap9.excerto.txt", "Together with (2), this gives"],
  [E + "fkm-prop2.excerto.txt", "Proposition 2. For any prime p and any α, β ∈ Fp×, we have"],
  [E + "fkm-prop2.excerto.txt", "Very recently, Y. Zhang [12, Lemma 12] made a crucial use of this estimate"],
  ["fontes-t275/PrimeGaps186/README.md", "The Lean results remain **conditional on three explicit input axioms**"],
  ["fontes-t275/PrimeGaps186/README.md", "`PrimeGap186.physical_integral_bounds` assumes 104 outer and 45 inner"],
  ["fontes-t275/PrimeGaps186/README.md", "it does not discharge any Lean"],
  ["fontes-t275/PrimeGaps186/README.md", "These estimates are established in the cited literature, but remain unproved"],
  ["fontes-t275/PrimeGaps186/Challenge.lean", "axiom PrimeGap186.kloosterman3_bound :"],
  ["fontes-t275/PrimeGaps186/formalization.yaml", "status: \"self-assessed\""],
  ["fontes-t275/LongGapsBetweenPrimes/formalization.yaml", "status: \"self-assessed\""],
  ["fontes-t275/ten-proofs/formalization.yaml", "status: \"agent-reviewed\""],
  ["fontes-t275/ten-proofs/README.md", "A superexponential lower bound for multicolor"],
  ["artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex", "The state-of-the-art lower bounds on maximal prime gaps"],
  ["fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md", "**Esta sessão demonstrou que gaps maximais naturais SÃO bacias CRT naturais.**"],
  ["fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md", "## Teorema Descoberto"],
  ["fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md", "**Território novo:** Não existe na literatura um resultado de tipo BV com nível $> 1/2$ para qualquer família de módulos"],
  ["fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md", "A maquinaria de Zhang (2013) e Maynard-Tao (2013) para gaps entre primos usa uma versão de BV com"],
  ["artigos/06_tensorial_uniformity/en/main.tex", "can be used in the Maynard--Tao sieve for bounded gaps between primes."],
  ["fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md", "K_crit(B) ~ 1.93 * p_B"],
  ["fontes-legadas/brain/concluidas/relacao_quadrado_primo/revisao_final.md", "o ratio K/p_k cresce (2.65 para k=25)"],
  ["fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md", "S(n) ≤ R_n(3) − 2"],
  ["artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md", "**Zhang (2014, incondicional):** BDH vale além de $x^{1/2}$"],
];
const NEG = [
  [E + "long_gaps.excerto.txt", "Jacobsthal"],
  [E + "long_gaps.excerto.txt", "G(X) ≥ c log X log2 X log4 X"],
  ["fontes-t275/PrimeGaps186/README.md", "unconditional"],
  [E + "ten-proofs-cap9.excerto.txt", "Paley"],
];
function main() {
let ok = 0, falha = 0;
for (const [f, s] of T) {
  const p = path.join(B, f);
  const r = fs.existsSync(p) && fs.readFileSync(p, "utf8").includes(s);
  console.log(r ? "ACHADO " : "AUSENTE", f, "|", s.slice(0, 70)); r ? ok++ : falha++;
}
let negAchados = 0;
for (const [f, s] of NEG) {
  const r = fs.readFileSync(path.join(B, f), "utf8").includes(s);
  console.log(r ? "CONTROLE-NEG ACHADO (esperado: ausente)" : "controle-neg ausente (ok)", f, "|", s); if (r) negAchados++;
}
console.log(`trechos: ${T.length}, achados ${ok}, ausentes ${falha}; controles negativos achados ${negAchados}/${NEG.length}`);
}
module.exports = { T, NEG, main };
if (require.main === module) main();
