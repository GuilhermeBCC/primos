// research-meta
// id: research.tarefas.t-229.verifica-trechos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// T-229: confere que cada trecho citado em resultado.md existe VERBATIM (substring exata, sem
// normalizar caixa nem espaco) na linha declarada da copia congelada em bundle/arquivos/, e varre
// REGISTRY.md e RETRACTIONS.md do bundle por n(p) / nao-residuo com controle positivo.
// Uso (cwd = research/tarefas/T-229): node outbox/codigo/verifica-trechos.js
const fs = require("fs"); const path = require("path"); const crypto = require("crypto");
const B = "bundle/arquivos/";
const T = [
  ["Q01", "fontes-t225/openai-math/excertos/003a.excerto.txt", 285, "Corollary 1.2. There are absolute constants A, C > 0 such that, for every odd prime p, the"],
  ["Q02", "fontes-t225/openai-math/excertos/003a.excerto.txt", 286, "least positive quadratic nonresidue n(p) satisfies"],
  ["Q03", "fontes-t225/openai-math/excertos/003a.excerto.txt", 288, "n(p) ≤ C(log p)A."],
  ["Q04", "fontes-t225/openai-math/excertos/003a.excerto.txt", 290, "In particular, n(p) ≪δ pδ for every δ > 0, proving Vinogradov’s least quadratic nonresidue"],
  ["Q05", "fontes-t225/openai-math/excertos/003a.excerto.txt", 297, "This supplies the weak-GRH hypothesis of Bhargava, Ivanyos, Mittal, and"],
  ["Q06", "fontes-t225/openai-math/excertos/003a.excerto.txt", 299, "nonresidue gives the asserted inequality, for example with A = 32; no optimization is needed"],
  ["Q07", "fontes-t225/openai-math/excertos/003a.excerto.txt", 303, "scan 2, 3, . . . until a quadratic nonresidue is found, testing each candidate by its Legendre symbol."],
  ["Q08", "fontes-t225/openai-math/excertos/003a.excerto.txt", 304, "The bound just proved makes this a polynomial-time deterministic search; its stopping rule does"],
  ["Q09", "fontes-t225/openai-math/excertos/003b.excerto.txt", 81, "method originating with Rodosski˘ı [42], in the form recorded in [33, Theorem 13.12], the least"],
  ["Q10", "fontes-t225/openai-math/excertos/003b.excerto.txt", 813, "[33] H. L. Montgomery and R. C. Vaughan, Multiplicative Number Theory I: Classical Theory,"],
  ["Q11", "fontes-t225/openai-math/lean-docs/003.md", 12, "The paper's later applications are not included."],
  ["Q12", "fontes-t225/openai-math/formalization-extrato.yaml", 26, "status: unchecked"],
  ["Q13", "fontes-legadas/brain/REGISTRY.md", 30, "~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p))"],
  ["Q14", "fontes-legadas/brain/REGISTRY.md", 30, "O alvo vivo é ω(P_p) = O(polylog p)"],
  ["Q15", "fontes-legadas/brain/REGISTRY.md", 130, "ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos)"],
  ["Q16", "fontes-legadas/brain/REGISTRY.md", 130, "Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p)."],
  ["Q17", "fontes-legadas/brain/REGISTRY.md", 125, "Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p)"],
  ["Q18", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md", 49, "**0 violações em 116 primos**"],
  ["Q19", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md", 130, "**Precedência: a cadeia acima é literatura, não achado desta medição.**"],
  ["Q20", "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md", 173, "`n(p)` = menor não-resíduo quadrático, a cota inferior da §6."],
  ["Q21", "research/evidencias/n-menor-nao-residuo.js", 14, "// omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6."],
  ["Q22", "research/labs/ramsey-paley-clique/lab.md", 47, "mais fraca omega(P_p) = O(polylog p) continua INTOCADA"],
  ["Q23", "research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md", 32, "que `OP-106` mediu **falsa por citação**"],
  ["Q24", "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md", 373, "1. **The Paley Clique Conjecture**: Is $\\omega(P_p) = O(\\log p)$?"],
  ["Q25", "artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md", 376, "4. **Burgess improvement**: Can $\\sigma^* = O(p^{3/8+\\varepsilon})$ be proven using Burgess bounds?"],
  ["Q26", "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex", 146, "to be close to $2\\log_2 p$, the value expected of a random graph of the"],
  ["Q27", "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex", 857, "\\item \\textbf{Conditional} (assuming $\\omega(P_p) = O(\\log p)$):"],
  ["Q28", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 1, "// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹"],
  ["Q29", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 21, "// Find cube root of unity: g^((p-1)/3) where g is non-residue"],
  ["Q30", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 22, "i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;"],
  ["Q31", "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp", 110, "i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;"],
  ["Q32", "research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md", 29, "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia."],
];
function main() {
  let falhas = 0;
  const shaVisto = {};
  for (const [id, arq, linha, trecho] of T) {
    const buf = fs.readFileSync(path.join(B, arq));
    shaVisto[arq] = crypto.createHash("sha256").update(buf).digest("hex");
    const linhas = buf.toString("utf8").split("\n");
    const ok = (linhas[linha - 1] || "").includes(trecho);
    const onde = linhas.map((l, i) => (l.includes(trecho) ? i + 1 : 0)).filter(Boolean);
    if (!ok) falhas++;
    console.log(`${id}\t${ok ? "OK" : "FALHOU"}\t${arq}:${linha}\tocorrencias_no_arquivo=${onde.join(",") || "0"}`);
  }
  console.log(`\ntrechos=${T.length} falhas=${falhas}`);
  console.log("\nsha256 (bytes brutos) das copias do bundle lidas:");
  for (const [a, s] of Object.entries(shaVisto)) console.log(`${s}  ${a}`);

  // Varredura de REGISTRY.md e RETRACTIONS.md (bundle) por afirmacoes sobre n(p).
  // Motor: JS RegExp nesta funcao; denominador: linhas de cada arquivo; controle positivo: o padrao
  // tem de casar REGISTRY l.130 (Q15), que sabidamente contem n(p).
  const re = /n\(p\)|n[aã]o.?res[ií]duo|nonresidue|non-residue|Ringrose|Vinogradov|menor n[aã]o/i;
  for (const arq of ["fontes-legadas/brain/REGISTRY.md", "fontes-legadas/brain/.research/RETRACTIONS.md"]) {
    const linhas = fs.readFileSync(path.join(B, arq), "utf8").split("\n");
    const hits = linhas.map((l, i) => (re.test(l) ? i + 1 : 0)).filter(Boolean);
    console.log(`\nvarredura ${arq}: ${linhas.length} linhas, regex ${re}, linhas com hit = [${hits.join(",")}]`);
  }
  const ctrl = fs.readFileSync(path.join(B, "fontes-legadas/brain/REGISTRY.md"), "utf8").split("\n")[129];
  console.log(`controle positivo (REGISTRY l.130 casa o regex): ${re.test(ctrl) ? "PASSOU" : "FALHOU"}`);
  process.exitCode = falhas ? 1 : 0;

}

module.exports = { T, main };

if (require.main === module) main();
