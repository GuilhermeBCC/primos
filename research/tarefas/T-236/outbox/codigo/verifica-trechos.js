// research-meta
// id: T-236.verifica-trechos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T236-s1)
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
// finalidade: (1) confere, por String.prototype.indexOf (exato, sensivel a caixa), que cada trecho citado em resultado.md
//   existe verbatim no extrato congelado do bundle, e imprime a linha; (2) controles negativos (trechos plausiveis e falsos)
//   tem de dar zero, senao sai com 2; (3) le a Tabela 1 de Hagedorn do bloco de linhas, confere a linha n = 25, e cruza com a
//   linha h(n+1) da Tabela 3/4 do mesmo artigo e com a coluna h(k) da Tabela 2 de Ziller 2019 (extrato de T-226).
// uso: node research/tarefas/T-236/outbox/codigo/verifica-trechos.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

const A = path.join(__dirname, "..", "..", "bundle", "arquivos");
const F6 = "research/tarefas/T-236/fontes-externas/";
const F5 = "research/tarefas/T-226/fontes-externas/";
const HAG = F6 + "HAG-2009-mcom-78-266-extrato.md";
const HSA = F6 + "HSA-2012-mcom-81-280-extrato.md";
const COW = F6 + "COW-2015-mcom-84-293-extrato.md";
const ZIL = F5 + "ZIL-1903-11973v2-extrato.md";
const ZIM = F5 + "ZIM-1611-03310v2-extrato.md";

const TRECHOS = [
  ["T1", HAG, "Volume 78, Number 266, April 2009, Pages 1073–1087"],
  ["T2", HAG, "Article electronically published on November 20, 2008"],
  ["T3", HAG, "15 100   25 258           35 432"],
  ["T4", HAG, "us to calculate h(n) for 25 ≤ k ≤ 49."],
  ["T5", HAG, "h(n + 1) 174 190 200 216 234 258 264"],
  ["T6", HSA, "Volume 81, Number 280, October 2012"],
  ["T7", HSA, "Hagedorn [2] has computed the exact"],
  ["T8", HSA, "236 = H(24) > h(24) = 234."],
  ["T9", HSA, "exact values of h(r) given in [2], we get the exact values of"],
  ["T10", COW, "Volume 84, Number 293, May 2015"],
  ["T11", COW, "culations we have h(49) = 742"],
  ["T12", COW, "From Hagedorn [2] we have explicit values of h(k) for k ≤ 49"],
  ["T13", ZIL, "arXiv:1903.11973v2 [math.NT] 29 Mar 2019"],
  ["T14", ZIL, "544| 25 97 113 258 258"],
  ["T15", ZIM, "1323| 25 97 258 128 4"],
  ["T16", ZIM, "We essentially follow the notation of Hagedorn 2009"],
];
const NEGATIVOS = [
  ["N1", HAG, "25 257"],
  ["N2", HAG, "h(25) = 258"],
  ["N3", HSA, "h(25)"],
  ["N4", COW, "258"],
  ["N5", ZIL, "25 97 113 257 257"],
  ["N6", HAG, "Pages 1073–1088"],
];

const cache = new Map();
const ler = (f) => {
  if (!cache.has(f)) cache.set(f, fs.readFileSync(path.join(A, f), "utf8"));
  return cache.get(f);
};
function achar(f, t) {
  // procura so na secao 4 do extrato (blocos verbatim), nunca na varredura da secao 5 nem no front matter
  const txt = ler(f);
  const ini = txt.indexOf("## 4. Blocos");
  const fim = txt.indexOf("## 5. Varredura");
  const hits = [];
  let i = txt.indexOf(t, ini);
  while (i !== -1 && i < fim) {
    hits.push(txt.slice(0, i).split("\n").length);
    i = txt.indexOf(t, i + 1);
  }
  return hits;
}

function blocoLinhas(f, a, b) {
  // linhas do extrato no formato "<n>| <texto>" cujo n esta em [a, b]
  const out = new Map();
  for (const l of ler(f).split("\n")) {
    const m = /^\s*(\d+)\| ?(.*)$/.exec(l);
    if (m && Number(m[1]) >= a && Number(m[1]) <= b) out.set(Number(m[1]), m[2]);
  }
  return out;
}

function main() {
  let falhas = 0;
  console.log("== 1. trechos citados (indexOf exato)");
  for (const [id, f, t] of TRECHOS) {
    const h = achar(f, t);
    if (h.length === 0) falhas++;
    console.log(`${id}\t${h.length ? "OK  linha(s) do arquivo extrato " + h.join(",") : "FALHOU"}\t${path.basename(f)}\t${JSON.stringify(t)}`);
  }
  console.log("== 2. controles negativos (tem de dar 0)");
  for (const [id, f, t] of NEGATIVOS) {
    const h = achar(f, t);
    const ok = h.length === 0;
    if (!ok) falhas++;
    console.log(`${id}\t${ok ? "OK  0 ocorrencias" : "FALHOU " + h.length + " ocorrencias"}\t${path.basename(f)}\t${JSON.stringify(t)}`);
  }

  console.log("== 3. Tabela 1 de Hagedorn lida do bloco 73-82 (pares n h(n))");
  const hag = new Map();
  for (const [ln, txt] of blocoLinhas(HAG, 73, 82)) {
    let nums = txt.match(/\d+/g).map(Number);
    // linhas 73-75: o primeiro token junta n e h(n) de um digito cada (n = 1, 2, 3); separar
    if (nums.length % 2 === 1) nums = [Math.floor(nums[0] / 10), nums[0] % 10, ...nums.slice(1)];
    for (let i = 0; i + 1 < nums.length; i += 2) hag.set(nums[i], nums[i + 1]);
    console.log(`linha ${ln}: ${txt.trim().replace(/\s+/g, " ")}`);
  }
  console.log(`pares lidos: ${hag.size} (esperado 49, n = 1..49); n minimo ${Math.min(...hag.keys())}, n maximo ${Math.max(...hag.keys())}`);
  const h25 = hag.get(25);
  console.log(`h(25) pela Tabela 1 de Hagedorn = ${h25}`);
  if (h25 !== 258 || hag.size !== 49) falhas++;

  console.log("== 4. cruzamento interno: linha h(n+1) da Tabela 3/4 (n = 19..33) contra a Tabela 1");
  const l801 = blocoLinhas(HAG, 801, 801).get(801);
  const hs = l801.replace(/^\s*h\(n \+ 1\)\s*/, "").trim().split(/\s+/).map(Number);
  let ok4 = 0;
  hs.forEach((v, i) => {
    const n = 19 + i + 1; // h(n+1) para n = 19.. => k = 20..
    const bate = hag.get(n) === v;
    if (bate) ok4++;
    else console.log(`  divergencia: k=${n} Tabela 3/4=${v} Tabela 1=${hag.get(n)}`);
  });
  console.log(`valores conferidos: ${hs.length}; coincidem com a Tabela 1: ${ok4}`);
  if (ok4 !== hs.length || hs.length !== 15) falhas++;

  console.log("== 5. cruzamento externo: coluna h(k) da Tabela 2 de Ziller 2019 (k = 20..43) contra Hagedorn");
  let lidos = 0, iguais = 0;
  const vistos = new Set();
  for (const [, txt] of blocoLinhas(ZIL, 530, 592)) {
    const m = /^(\d{2})\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/.exec(txt.trim());
    if (!m) continue;
    const k = Number(m[1]);
    if (k < 20 || k > 43 || vistos.has(k)) continue;
    vistos.add(k);
    lidos++;
    if (hag.get(k) === Number(m[4])) iguais++;
    else console.log(`  divergencia: k=${k} Ziller h=${m[4]} Hagedorn=${hag.get(k)}`);
  }
  console.log(`linhas de Tabela 2 de Ziller lidas por este analisador: ${lidos} (de 24 esperadas, k = 20..43); h(k) igual ao de Hagedorn: ${iguais}`);
  console.log(`(as linhas que o analisador nao reconhece, por quebra de coluna do pdftotext, NAO sao contadas como iguais nem como diferentes)`);
  console.log(`\nfalhas: ${falhas}`);
  if (falhas > 0) process.exitCode = 2;
}
if (require.main === module) main();
module.exports = { main };
