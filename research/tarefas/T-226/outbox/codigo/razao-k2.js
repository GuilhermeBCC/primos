// research-meta
// id: T-226.razao-k2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T226-s1)
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
// finalidade: le as tabelas publicadas de h(k) = j(P_k) congeladas no bundle (Ziller-Morack Tabela 1, n <= 54;
//   Ziller 2019 Tabela 2, 20 <= k <= 43), confere consistencia interna (p_n e o n-esimo primo; h = 2*omega + 2;
//   as duas tabelas concordam na faixa comum) e imprime (h(k) - 1)/k^2, que e K_crit(p_k)/pi(p_k)^2 se
//   K_crit(p_k) = j(P_k) - 1. Nao usa rede; so o bundle.
// uso: node research/tarefas/T-226/outbox/codigo/razao-k2.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");
const B = path.join(__dirname, "..", "..", "bundle", "arquivos", "research", "tarefas", "T-226", "fontes-externas");

function bloco(arquivo, inicio, fim) {
  // devolve Map numeroDeLinha -> texto, lido dos blocos verbatim "NNNN| texto" do extrato
  const out = new Map();
  for (const l of fs.readFileSync(path.join(B, arquivo), "utf8").split("\n")) {
    const m = /^\s*(\d+)\| ?(.*)$/.exec(l);
    if (m && +m[1] >= inicio && +m[1] <= fim) out.set(+m[1], m[2]);
  }
  return out;
}
const primos = [];
for (let n = 2; primos.length < 60; n++) if (primos.every((p) => n % p)) primos.push(n);

function main() {
// --- Ziller-Morack Tabela 1 (linhas 1273-1327 do texto integral): grupos de 5 inteiros n pn h(n) omega(n) nseq
const zim = new Map();
for (const [, t] of bloco("ZIM-1611-03310v2-extrato.md", 1273, 1327)) {
  for (const seg of t.split(/\s{6,}/)) {
    const nums = seg.trim().split(/\s+/).filter((x) => /^\d+$/.test(x)).map(Number);
    if (nums.length === 5) { const [n, p, h, w] = nums; zim.set(n, { p, h, w }); }
  }
}
// --- Ziller 2019 Tabela 2 (linhas 539-562): k pk qk h(k) H(k) [...]
const zil = new Map();
for (const [, t] of bloco("ZIL-1903-11973v2-extrato.md", 538, 562)) {
  const m = /^\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/.exec(t);
  if (m) zil.set(+m[1], { p: +m[2], h: +m[4], H: +m[5] });
}

const erros = [];
for (const [n, r] of zim) {
  if (primos[n - 1] !== r.p) erros.push(`ZIM n=${n}: p=${r.p} nao e o ${n}-esimo primo (${primos[n - 1]})`);
  if (r.h !== 2 * r.w + 2) erros.push(`ZIM n=${n}: h=${r.h} != 2*omega+2=${2 * r.w + 2}`);
}
for (const [k, r] of zil) {
  if (primos[k - 1] !== r.p) erros.push(`ZIL k=${k}: p=${r.p} nao e o ${k}-esimo primo`);
  if (zim.has(k) && zim.get(k).h !== r.h) erros.push(`ZIL x ZIM k=${k}: ${r.h} != ${zim.get(k).h}`);
}
const ks = [...zim.keys()].sort((a, b) => a - b);
console.log(`ZIM linhas parseadas: ${zim.size} (n de ${ks[0]} a ${ks[ks.length - 1]}); ZIL linhas parseadas: ${zil.size}`);
console.log(`checagens de consistencia: ${erros.length} erro(s)`); for (const e of erros) console.log("  " + e);
const k25 = zim.get(25), z25 = zil.get(25);
console.log(`k=25: p_25=${k25.p}; h(25)=j(P_25) ZIM=${k25.h}, ZIL=${z25.h}; H(25) ZIL=${z25.H}; j(P_25)-1=${k25.h - 1}`);
console.log("\nk\tp_k\th(k)\th(k)-1\t(h(k)-1)/k^2\t0.43*k^2");
for (const k of ks) {
  const h = zim.get(k).h;
  console.log(`${k}\t${zim.get(k).p}\t${h}\t${h - 1}\t${((h - 1) / (k * k)).toFixed(4)}\t${(0.43 * k * k).toFixed(2)}`);
}
const r = ks.map((k) => (zim.get(k).h - 1) / (k * k));
console.log(`\n(h(k)-1)/k^2: min ${Math.min(...r).toFixed(4)} (k=${ks[r.indexOf(Math.min(...r))]}), max ${Math.max(...r).toFixed(4)} (k=${ks[r.indexOf(Math.max(...r))]})`);
const acima = ks.filter((k) => zim.get(k).h - 1 > 0.43 * k * k);
console.log(`k com h(k)-1 > 0.43 k^2: ${acima.length ? acima.join(",") : "nenhum"} (de ${ks.length})`);
console.log(`k=25: 0.43*25^2 = ${(0.43*625).toFixed(2)}; diferenca 0.43*25^2 - (h(25)-1) = ${(0.43*625-(k25.h-1)).toFixed(2)}; (h(25)-1)/25^2 = ${((k25.h-1)/625).toFixed(4)}`);
process.exitCode = erros.length ? 2 : 0;
  return { zim, zil, erros };
}

module.exports = { bloco, primos, main };

if (require.main === module) main();
