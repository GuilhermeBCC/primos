// research-meta
// id: T-226.verifica-trechos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T226-s1)
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
// finalidade: confere, por busca de substring exata (String.prototype.indexOf, sensivel a caixa), que cada trecho
//   citado em resultado.md existe verbatim no arquivo congelado do bundle, e imprime a linha. Controles negativos
//   (trechos plausiveis e falsos) tem de dar zero; se um controle negativo for achado, sai com 2.
// uso: node research/tarefas/T-226/outbox/codigo/verifica-trechos.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");
const A = path.join(__dirname, "..", "..", "bundle", "arquivos");
const FX = "research/tarefas/T-226/fontes-externas/";
const BAC = "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md";

const TRECHOS = [
  ["T1", FX + "ZIL-1903-11973v2-extrato.md", "544| 25 97 113 258 258"],
  ["T2", FX + "ZIL-1903-11973v2-extrato.md", "h(k) = j(pk#)."],
  ["T3", FX + "ZIL-1903-11973v2-extrato.md", "holds for k = 25, 26, 28, 29, 31, 32 only."],
  ["T4", FX + "ZIL-1903-11973v2-extrato.md", "the primorial Jacobsthal function h(k) according to deﬁnition 1.2,"],
  ["T5", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "the exact values of h(r) for r < 50."],
  ["T6", FX + "ZIM-1611-03310v2-extrato.md", "1323| 25 97 258 128 4"],
  ["T7", FX + "ZIM-1611-03310v2-extrato.md", "In other words, (j(n) − 1) is the greatest length"],
  ["T8", FX + "ZIM-1611-03310v2-extrato.md", "utive integers which are not coprime to n."],
  ["T9", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "236 = H(24) > h(24) = 234."],
  ["T10", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "of r-maximal integers for 1 ≤ r ≤ 24"],
  ["T11", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "Recently, Hagedorn [2] has computed"],
  ["T12", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "h(r) ≪ r2 log r."],
  ["T13", FX + "COW-1208-5342v2-extrato.md", "are known only for k ≤ 49, with the computation of h(49) by Hagedorn taking 3 months on"],
  ["T14", FX + "COW-1208-5342v2-extrato.md", "h(k) ≤ C (k log k)2"],
  ["T15", FX + "COW-1208-5342v2-extrato.md", "we have h(49) = 742"],
  ["T16", FX + "COW-1208-5342v2-extrato.md", "h(k) ≤ C k2"],
  ["T17", "fontes-t225/openai-math/excertos/021a.excerto.txt", "Saradha proved equality for k ≤ 23, but found"],
  ["T18", "fontes-t225/openai-math/excertos/021a.excerto.txt", "Ziller computed the"],
  ["T19", BAC, "K_crit(97) >= 257."],
  ["T20", BAC, "A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258"],
  ["T21", BAC, "| 258 | TIMEOUT |   4 h |"],
  ["T22", BAC, "C(t) \\ge 1, \\quad \\forall t \\in {0,1,\\dots,K-1}."],
  ["T23", BAC, "X \\equiv -\\phi_p \\pmod p."],
  ["T24", BAC, "Entretanto, este trabalho não reivindica prova de valores exatos da função de Jacobsthal."],
  ["T25", "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md", "**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅"],
  ["T26", "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md", "Falta comparação formal com valores conhecidos de Jacobsthal"],
  ["T27", "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md", "**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅"],
  ["T28", "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md", "K_crit empiricamente alinhado com Iwaniec (1978)"],
  ["T29", "fontes-legadas/brain/REGISTRY.md", "Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"],
  ["T30", "research/tarefas/T-225/outbox/resultado.md", "os valores para k = 25 = π(97) não estão no excerto"],
];
const NEGATIVOS = [
  ["N1", FX + "ZIL-1903-11973v2-extrato.md", "25 97 113 257 257"],
  ["N2", FX + "ZIM-1611-03310v2-extrato.md", "25 97 257 128 4"],
  ["N3", FX + "HSA-2012-jacobsrev-preprint-extrato.md", "H(25) = h(25)"],
  ["N4", BAC, "K_crit(97) = 258"],
];
const cache = new Map();
const ler = (f) => { if (!cache.has(f)) cache.set(f, fs.readFileSync(path.join(A, f), "utf8")); return cache.get(f); };
function achar(f, t) {
  const s = ler(f); const hits = []; let i = s.indexOf(t);
  while (i >= 0) { hits.push(s.slice(0, i).split("\n").length); i = s.indexOf(t, i + 1); }
  return hits;
}
function main() {
let ausentes = 0, negAchados = 0;
for (const [id, f, t] of TRECHOS) {
  const h = achar(f, t); if (!h.length) ausentes++;
  console.log(`${id}\t${h.length ? "OK" : "AUSENTE"}\t${f}:${h.join(",") || "-"}\t${JSON.stringify(t)}`);
}
for (const [id, f, t] of NEGATIVOS) {
  const h = achar(f, t); if (h.length) negAchados++;
  console.log(`${id}\t${h.length ? "NEGATIVO-ACHADO" : "neg-ok"}\t${f}:${h.join(",") || "-"}\t${JSON.stringify(t)}`);
}
console.log(`trechos: ${TRECHOS.length}; ausentes: ${ausentes}; controles negativos achados: ${negAchados}/${NEGATIVOS.length}`);
process.exitCode = negAchados ? 2 : ausentes ? 1 : 0;
  return { ausentes, negAchados };
}

module.exports = { TRECHOS, NEGATIVOS, achar, main };

if (require.main === module) main();
