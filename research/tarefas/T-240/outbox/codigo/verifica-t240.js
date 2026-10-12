// research-meta
// id: T-240.verifica-t240
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T240-s1)
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
// finalidade: (1) confere, por String.prototype.indexOf (exato, sensivel a caixa), que cada trecho citado em resultado.md existe
//   verbatim no arquivo congelado do bundle e imprime a linha; (2) controles negativos (trechos plausiveis e falsos) tem de dar
//   zero, senao sai com 2; (3) confere as linhas do draft e dos RESUMO legados que atribuem algo a Iwaniec e se alguma delas
//   escreve um fator de log junto da atribuicao; (4) controle positivo da varredura (a mesma receita reencontra um caso conhecido).
//   So le o bundle congelado; sem rede.
// uso: node research/tarefas/T-240/outbox/codigo/verifica-t240.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

const A = path.join(__dirname, "..", "..", "bundle", "arquivos");
const F = "research/tarefas/T-240/fontes-externas/";
const X71 = F + "IWA-1971-actaarith-19-1-extrato.md";
const X78 = F + "IWA-1978-dema-11-225-extrato.md";
const XTE = F + "IWA-terceiros-mcom-extrato.md";
const TEN = F + "tentativas.md";
const DRAFT = "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex";
const RGAP = "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md";
const RCNP = "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md";
const N232 = "research/tarefas/T-232/outbox/nota-datada.md";
const N227 = "research/tarefas/T-227/outbox/nota-datada.md";

const TRECHOS = [
  ["T1", X71, "`C_0(r) << r^2 log^2 r`"],
  ["T2", X71, "thus `C_0(r) << r^2 log^2 r`"],
  ["T3", X71, "`C_0(r) < r^2 exp(log r)^{13/14}`"],
  ["T4", X71, "`y = P_r^s = e^{c_1} P_r^2`"],
  ["T5", X71, "O artigo nao escreve `r^2 log r`"],
  ["T6", X78, "  75|                         C(r) r2 log2 r."],
  ["T7", X78, "  52| (1 )            C0(r) r2 log2 r."],
  ["T8", X78, " 258| from [3] the estimate C(r)          r2log4r."],
  ["T9", X78, "  58|       The aim of this paper i s to prove (1) f o r C ( r ) . Modify-"],
  ["T10", X78, "  37| f o r a l l e > 0 . Of course by the s i e v e method the exponent 2"],
  ["T11", X78, " 252| then the r i g h t hand side of (7) i s > y/log z > r . This com-"],
  ["T12", X78, "`c (1 - 1/q_1)^{-1} ... (1 - 1/q_r)^{-1} r^2 log r`"],
  ["T13", XTE, "  91|                                             h(r) r2 log r."],
  ["T14", XTE, "  36|                                          h(k) ≤ C (k log k)2"],
  ["T15", XTE, " 686|  [5] Henryk Iwaniec, On the problem of Jacobsthal, Demonstratio Math. 11 (1978), no. 1, 225–231."],
  ["T16", XTE, " 682|  [5] H. Iwaniec, On the error term in the linear sieve, Acta. Arith. 19 (1971), 1–30. MR0296043"],
  ["T17", TEN, "x-amzn-waf-action: challenge"],
  ["T18", DRAFT, "consistent with Iwaniec's theorem \\cite{Iwaniec78}"],
  ["T19", DRAFT, "The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}."],
  ["T20", RGAP, "**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅"],
  ["T21", RCNP, "**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"],
  ["T22", N227, "Iwaniec 1978"],
  ["T23", N232, "`(k log k)2` em Costello–Watts para o de 1978"],
  ["T24", N232, "`log r` em Hajdu–Saradha para o trabalho de 1971"],
];
const NEGATIVOS = [
  ["N1", X78, "C(r) << r^2."],
  ["N2", X78, "C(r) r2 log r."],
  ["N3", X71, "C_0(r) << r^2 log^3 r"],
  ["N4", XTE, "h(r) r2 log2 r"],
  ["N5", DRAFT, "was proved by Iwaniec \\cite{Iwaniec78} with a logarithmic"],
  ["N6", X78, " 258| from [3] the estimate C(r)          r2log2r."],
];

const cache = new Map();
const ler = (f) => {
  if (!cache.has(f)) cache.set(f, fs.readFileSync(path.join(A, f), "utf8"));
  return cache.get(f);
};
function achar(f, t) {
  const txt = ler(f);
  const i = txt.indexOf(t);
  if (i < 0) return null;
  const linha = txt.slice(0, i).split("\n").length;
  return { linha, n: txt.split(t).length - 1 };
}

function main() {
  let falhas = 0;
  console.log("# verifica-t240: trechos verbatim no bundle congelado (indexOf, sensivel a caixa)");
  for (const [id, f, t] of TRECHOS) {
    const r = achar(f, t);
    if (!r) { falhas++; console.log(id + " AUSENTE em " + f + ": " + JSON.stringify(t)); }
    else console.log(id + " ok  " + f + " linha " + r.linha + " (ocorrencias " + r.n + ")");
  }
  console.log("\n# controles negativos (todos tem de dar AUSENTE)");
  for (const [id, f, t] of NEGATIVOS) {
    const r = achar(f, t);
    if (r) { falhas++; console.log(id + " PRESENTE (controle falhou) em " + f + " linha " + r.linha); }
    else console.log(id + " AUSENTE como esperado: " + JSON.stringify(t));
  }

  console.log("\n# linhas do draft e dos RESUMO com a palavra Iwaniec (RegExp /Iwaniec/ do Node, sem flag i, por linha)");
  const alvo = [[DRAFT, [23, 29, 76, 190]], [RGAP, [22]], [RCNP, [37]]];
  for (const [f, esperadas] of alvo) {
    const L = ler(f).split("\n");
    const achadas = [];
    L.forEach((s, i) => { if (/Iwaniec/.test(s)) achadas.push(i + 1); });
    console.log(f + ": " + L.length + " linhas, linhas com Iwaniec = " + JSON.stringify(achadas));
    for (const n of esperadas) {
      const s = L[n - 1];
      const k = s.indexOf("Iwaniec");
      const janela = s.slice(Math.max(0, k - 150), k + 150);
      const temLog = /log/.test(janela.replace(/\\log/g, "") ) && /Iwaniec/.test(janela);
      console.log("  l." + n + ": janela de +-150 caracteres contem 'log'? " + (/log/.test(janela)) + (/log/.test(janela) ? " -> " + JSON.stringify(janela) : ""));
    }
  }
  // controle positivo: a mesma receita (RegExp /Iwaniec/ por linha) reencontra Iwaniec na nota de T-227, caso conhecido
  const L227 = ler(N227).split("\n");
  const pos = L227.filter((s) => /Iwaniec/.test(s)).length;
  console.log("controle positivo: /Iwaniec/ em " + N227 + " (" + L227.length + " linhas): " + pos + " linhas");
  if (pos === 0) { falhas++; console.log("CONTROLE POSITIVO FALHOU"); }

  console.log("\nfalhas: " + falhas);
  if (falhas) process.exit(2);
}

module.exports = { achar };
if (require.main === module) main();
