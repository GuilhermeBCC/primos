// research-meta
// id: T-233.verifica-trechos
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T233-s1)
// criado_em: 2026-10-11
// finalidade: (1) conferir que cada trecho citado em resultado.md de T-233 existe VERBATIM
//   (String.prototype.includes, sem normalizacao) NA LINHA DECLARADA do arquivo congelado do
//   bundle; (2) conferir por igualdade exata as linhas de insercao das notas; (3) aplicar o
//   criterio de morte de tarefa.md por busca-literal.js (copia do bundle) com controle positivo
//   por arquivo e leitura das celulas-alvo FORA do instrumento. Controle negativo: trecho
//   fabricado tem de dar zero. Nao usa grep.
// uso: node research/tarefas/T-233/outbox/codigo/verifica-trechos.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

function main() {
  const BUNDLE = path.join(__dirname, "..", "..", "bundle", "arquivos");
  const lerLinhas = (rel) => fs.readFileSync(path.join(BUNDLE, rel), "utf8").split(/\r?\n/);
  const OAM = "fontes-t225/openai-math/";
  const TEX = "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex";
  const REG = "fontes-legadas/brain/REGISTRY.md";
  const DOS = "research/evidencias/brain/C-081/evidencia.md";
  const RC = "research/revisoes/RC-T-229-t-229-se-sustenta-direcao-n-p-inferior-x-corolario-1-2-super.md";
  const MED = "research/evidencias/externas/MED-C081-omega-exato-ate-1493.md";
  const LAB = "research/labs/ramsey-paley-clique/lab.md";

  // [id, arquivo, linha (1-based), trecho exato]
  const TRECHOS = [
    ["T1-146", TEX, 146, "to be close to $2\\log_2 p$, the value expected of a random graph of the"],
    ["T1-forces", TEX, 145, "essentially the Weil bound.  This spectral gap forces the clique number"],
    ["T2-857", TEX, 857, "\\item \\textbf{Conditional} (assuming $\\omega(P_p) = O(\\log p)$):"],
    ["T2-858", TEX, 858, "the algorithm runs in time $O(p(\\log p)^2)$."],
    ["T2-855", TEX, 855, "\\item \\textbf{Unconditional:}  BacktrackGreedy runs in time"],
    ["T-HP", TEX, 968, "B. Hanson and G.~Petridis,"],
    ["R-30a", REG, 30, "~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p))"],
    ["R-30b", REG, 30, "O alvo vivo é ω(P_p) = O(polylog p)"],
    ["R-130a", REG, 130, "ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p"],
    ["R-130b", REG, 130, "Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p)."],
    ["D-lim", DOS, 46, "O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p))."],
    ["D-ret", DOS, 46, "**Retratação não executada**"],
    ["D-sec-lim", DOS, 42, "## Limitações"],
    ["D-sec-prov", DOS, 48, "## Proveniência e reprodução"],
    ["A-285", OAM + "excertos/003a.excerto.txt", 285, "Corollary 1.2. There are absolute constants A, C > 0 such that, for every odd prime p, the"],
    ["A-286", OAM + "excertos/003a.excerto.txt", 286, "least positive quadratic nonresidue n(p) satisfies"],
    ["A-288", OAM + "excertos/003a.excerto.txt", 288, "n(p) ≤ C(log p)A."],
    ["A-282", OAM + "excertos/003a.excerto.txt", 282, "The fixed Dirichlet zero-free half-plane also makes the following classical consequences uncondi-"],
    ["A-298", OAM + "excertos/003a.excerto.txt", 298, "Saxena [2, Conjecture 6.3 and Theorem 6.7] with ϵ = 7/16."],
    ["A-299", OAM + "excertos/003a.excerto.txt", 299, "nonresidue gives the asserted inequality, for example with A = 32; no optimization is needed"],
    ["B-81", OAM + "excertos/003b.excerto.txt", 81, "method originating with Rodosski˘ı [42], in the form recorded in [33, Theorem 13.12], the least"],
    ["B-82", OAM + "excertos/003b.excerto.txt", 82, "quadratic nonresidue modulo an odd prime p is bounded by a fixed power of log p, which in"],
    ["L-apps", OAM + "lean-docs/003.md", 12, "The paper's later applications are not included."],
    ["F-rev", OAM + "formalization-extrato.yaml", 26, "status: unchecked"],
    ["F-scope", OAM + "formalization-extrato.yaml", 2, "scope: \"Partial progress.\""],
    ["N-ver", OAM + "README-openai-math.md", 7, "This collection includes results at different stages of verification."],
    ["N-iss", OAM + "README-openai-math.md", 9, "Some of the unformalized results could have issues."],
    ["RC-ank", RC, 115, "refuta `ω = O(polylog p)` — já valia **sob GRH** pela cota de Ankeny, `n(p) = O(log² p)`"],
    ["RC-ank2", RC, 116, "[não lido — conhecimento geral do revisor; nem Ankeny nem Bach estão no bundle]. O que 003a acrescenta,"],
    ["MED-853", MED, 189, "| 109 | 6 | 1.2790 | 2 | | 853 | 13 | 1.9263 | 2 |"],
    ["LAB-29", LAB, 29, "o estado da arte provado é `sqrt(p/2)(1+o(1))`, Hanson-Petridis 2021"],
  ];

  // [id, arquivo, linha, conteudo exato da linha (igualdade)] -- pontos de insercao
  const ESTRUTURA = [
    ["E-tex-147", TEX, 147, "same density."],
    ["E-tex-148", TEX, 148, ""],
    ["E-tex-149", TEX, 149, "\\subsection{Our contribution}"],
    ["E-tex-860", TEX, 860, "\\end{proposition}"],
    ["E-tex-861", TEX, 861, ""],
    ["E-tex-862", TEX, 862, "\\begin{remark}"],
    ["E-dos-47", DOS, 47, ""],
    ["E-dos-49", DOS, 49, ""],
  ];

  let ruins = [];
  console.log("== trechos verbatim na linha declarada");
  for (const [id, arq, lin, txt] of TRECHOS) {
    const l = lerLinhas(arq)[lin - 1];
    const achou = l !== undefined && l.includes(txt);
    if (!achou) ruins.push(id);
    console.log(`${achou ? "ok   " : "FALHA"} ${id}  ${arq}:${lin}`);
  }
  console.log(`trechos: ${TRECHOS.length}; ausentes: ${ruins.length}${ruins.length ? " -> " + ruins.join(",") : ""}`);

  console.log("== estrutura (igualdade exata da linha)");
  const estRuins = [];
  for (const [id, arq, lin, txt] of ESTRUTURA) {
    const l = lerLinhas(arq)[lin - 1];
    const iguais = l === txt;
    if (!iguais) estRuins.push(id);
    console.log(`${iguais ? "ok   " : "FALHA"} ${id}  ${arq}:${lin}  ${JSON.stringify(l)}`);
  }
  console.log(`linhas estruturais: ${ESTRUTURA.length}; divergentes: ${estRuins.length}`);

  console.log("== controle negativo (trecho fabricado tem de dar 0)");
  const fabricado = "Corollary 1.2. n(p) <= log p";
  const negativo = lerLinhas(OAM + "excertos/003a.excerto.txt").filter((l) => l.includes(fabricado)).length;
  console.log(`fabricado '${fabricado}' em 003a: ${negativo} linhas ${negativo === 0 ? "(esperado 0: ok)" : "(FALHA do controle)"}`);

  console.log("== criterio de morte: busca-literal.js (copia do bundle)");
  const BL = require(path.join(BUNDLE, "research", "ferramentas", "busca-literal.js"));
  function varrer(rotulo, arquivo, termos, controle) {
    const r = BL.buscar({ termos, arquivos: [arquivo], fixo: true, ignorarCaso: true, controle: { termo: controle, arquivo }, projectRoot: BUNDLE });
    const porTermo = {};
    for (const h of r.hits) (porTermo[h.termo] ||= []).push(h.linha);
    console.log(`-- ${rotulo}: motor ${r.motor} (${r.motor_versao}); arquivos_varridos ${r.arquivos_varridos}; ilegiveis ${r.arquivos_ilegiveis.length}; controle '${controle}': ${JSON.stringify(r.controle_positivo)}; conclusao: ${JSON.stringify(r.conclusao)}`);
    for (const t of termos) console.log(`   ${JSON.stringify(t)} -> linhas ${JSON.stringify(porTermo[t] || [])}`);
    const c = BL.buscar({ termos: [controle], arquivos: [arquivo], fixo: true, ignorarCaso: true, projectRoot: BUNDLE });
    console.log(`   CONTROLE POSITIVO mesmo arquivo, mesmo motor: '${controle}' -> linhas ${JSON.stringify(c.hits.map((h) => h.linha))}`);
    return r;
  }
  const T_TEX = ["Ringrose", "n(p)", "nonresidue", "non-residue", "OP-106", "OP-894", "T-233", "contested", "false by", "disproved", "retract", "Dated note", "polylog", "Ankeny", "Burgess", "registry"];
  varrer("preprint 09 (.tex)", TEX, T_TEX, "Hanson");
  const T_REG = ["003a", "openai", "Ankeny", "Corolário 1.2", "Cor. 1.2", "Corollary", "C(log p)", "(log p)^A", "Vinogradov", "n(p) ≤", "n(p) <=", "incondicional", "Rodosski"];
  varrer("REGISTRY.md (arquivo inteiro)", REG, T_REG, "Graham–Ringrose");
  varrer("dossie C-081", DOS, T_REG, "Graham–Ringrose");

  console.log("== leitura das celulas-alvo (REGISTRY l.30 e l.130): toda ocorrencia de 'n(p)' e de 'polylog', com contexto");
  const regL = lerLinhas(REG);
  for (const n of [30, 130]) {
    const l = regL[n - 1];
    console.log(`l.${n}: comprimento ${l.length}`);
    for (const alvo of ["n(p)", "polylog"]) {
      let i = -1, c = 0;
      while ((i = l.indexOf(alvo, i + 1)) >= 0) { c++; console.log(`   ${alvo} [${i}] ...${l.slice(Math.max(0, i - 45), i + 45)}...`); }
      console.log(`   ocorrencias de '${alvo}': ${c}`);
    }
  }
  console.log("== leitura do preprint l.140-150 e l.850-865: linhas com palavra de ressalva");
  const texL = lerLinhas(TEX);
  let hedges = 0;
  const re = /\b(however|but|although|caveat|note that|conjectur|unproven|open)\b/i;
  for (const [a, b] of [[140, 150], [850, 865]]) for (let n = a; n <= b; n++) if (re.test(texL[n - 1])) { hedges++; console.log(`   l.${n}: ${texL[n - 1]}`); }
  console.log(`linhas com palavra de ressalva nas duas janelas: ${hedges}`);

  const falha = ruins.length || estRuins.length || negativo !== 0;
  console.log(falha ? "RESULTADO: FALHA" : "RESULTADO: ok");
  process.exitCode = falha ? 1 : 0;
}

module.exports = { main };

if (require.main === module) main();
