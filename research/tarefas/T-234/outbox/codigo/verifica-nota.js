#!/usr/bin/env node
// research-meta
// id: T-234.codigo.verifica-nota
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
// Etapa 1 de T-234, sem rede, so sobre bundle/arquivos/. Confere (a) as linhas de insercao em
// pt/main.tex por igualdade exata, (b) o criterio de morte (a nota ausente de pt/main.tex, com
// controle positivo: a nota T-228 PRESENTE em en/main.tex pelo mesmo caminho de leitura) e
// (c) o trecho citado do Teorema 1.1 contra o excerto 003a, nas linhas declaradas.
// Sem grep: includes() e igualdade sobre texto UTF-8 decodificado.
"use strict";
const fs = require("node:fs");
const path = require("node:path");

function main() {
  const base = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
  const ler = (r) => fs.readFileSync(path.join(base, r), "utf8").replace(/\r\n/g, "\n");
  const pt = ler("artigos/05_riemann_geometric_constraint/pt/main.tex");
  const en = ler("artigos/05_riemann_geometric_constraint/en/main.tex");
  const ex = ler("fontes-t225/openai-math/excertos/003a.excerto.txt").split("\n");
  const ptL = pt.split("\n");
  let falhas = 0;
  const diz = (ok, msg) => { if (!ok) falhas++; process.stdout.write((ok ? "OK    " : "FALHA ") + msg + "\n"); };
  const BS = String.fromCharCode(92);

  diz(ptL.length > 99, "pt/main.tex: " + ptL.length + " linhas lidas (denominador)");
  diz(ptL[94] === BS + "begin{thm}[Colapso Prematuro por Contradição]", "pt l.95 = begin{thm}[Colapso Prematuro por Contradicao]");
  diz(ptL[95] === BS + "label{thm:colapso}", "pt l.96 = label{thm:colapso}");
  diz(ptL[97] === BS + "end{thm}", "pt l.98 = end{thm}  (insercao DEPOIS desta linha)");
  diz(ptL[98] === BS + "begin{proof}", "pt l.99 = begin{proof}  (insercao ANTES desta linha)");

  const marca = "nota datada T-228 / OP-878";
  diz(en.includes(marca), "CONTROLE POSITIVO: '" + marca + "' presente em en/main.tex");
  for (const m of ["nota datada T-234", "Nota datada (2026-10-11", "openai/math", "7/8"]) {
    diz(!pt.includes(m), "criterio de morte: '" + m + "' ausente de pt/main.tex");
  }

  const t = [ex[101], ex[102], ex[103]].join(" ");
  const citado = "Theorem 1.1. Every finite-order Hecke L-function over F = Q( −3) has no zero in ℜs > 7/8. The same holds for every Dirichlet L-function, including ζ(s). A pole at s = 1 for a principal character is allowed.";
  diz(t === citado, "excerto 003a l.102-104 = Teorema 1.1 completo (3 linhas juntadas por espaco)");
  diz(ex[100].trim() === "√", "excerto l.101 = radical (o √ de √-3 vem na linha acima do enunciado)");
  diz(ex[108].includes("The theorem does not establish the Riemann hypothesis"), "excerto l.109 contem 'The theorem does not establish the Riemann hypothesis'");
  diz(ex[109].includes("The Riemann hypothesis remains open [5]."), "excerto l.110 contem 'The Riemann hypothesis remains open [5].'");
  process.stdout.write("falhas: " + falhas + "\n");
  return falhas === 0 ? 0 : 1;
}
module.exports = { main };
if (require.main === module) process.exitCode = main();
