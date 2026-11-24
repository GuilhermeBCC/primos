#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-291.codigo.resumo-portao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// executor: cientista-t291
// comando: node resumo-portao.js <portao-out.json> <portao-out2.json> <saida-dir>
//
// Resume as duas rodadas do Portao de Precedencia (etapa 0) em TSV. Entradas: os JSON brutos do
// scratchpad, identificados por sha256 em Exclusoes do manifesto (rodada 1
// e68232e51c35643adc21297a6e5ea5832d14cdbc9ad14801b4a8ad77b9aa55aa; rodada 2
// d5cbc20e384d6fbc7828aa026dd7c77dc6e0599c1ddbef0f50a2e57615d0729a). O script nao refaz a varredura:
// confere o sha256 dos brutos contra os digests declarados e resume. Nao conta como segunda
// varredura independente.
"use strict";

function principal() {
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const [,, f1, f2, outDir] = process.argv;
const esperado = { 1: "e68232e51c35643adc21297a6e5ea5832d14cdbc9ad14801b4a8ad77b9aa55aa", 2: "d5cbc20e384d6fbc7828aa026dd7c77dc6e0599c1ddbef0f50a2e57615d0729a" };
const sha = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const s1 = sha(f1), s2 = sha(f2);
console.log(`sha256 rodada 1: ${s1} ${s1 === esperado[1] ? "CONFERE" : "DIVERGE"}`);
console.log(`sha256 rodada 2: ${s2} ${s2 === esperado[2] ? "CONFERE" : "DIVERGE"}`);
if (s1 !== esperado[1] || s2 !== esperado[2]) process.exit(1);
fs.mkdirSync(outDir, { recursive: true });

const eBundle = (a) => /\/bundle\//.test(a) || /^research\/tarefas\/T-\d+\/(manifesto-montagem|bundle)/.test(a);
const eTarefa = (a) => /^research\/tarefas\//.test(a);
const linhas = [["rodada", "termo_original", "consulta_efetiva", "casamento", "code_points", "hits", "arquivos", "arquivos_fora_de_bundle", "arquivos_fora_de_research/tarefas", "controle_da_mesma_grafia"].join("\t")];
const exemplos = [["rodada", "termo", "arquivo", "linha", "trecho(160)"].join("\t")];
const controlesTab = [["rodada", "termo", "arquivo", "reapareceu"].join("\t")];
for (const [rod, f] of [[1, f1], [2, f2]]) {
  const r = JSON.parse(fs.readFileSync(f, "utf8"));
  const ctrl = new Set(r.controles.map((c) => c.termo));
  for (const c of r.controles) controlesTab.push([rod, c.termo, c.arquivo, c.passou].join("\t"));
  const por = {};
  for (const h of r.hits) (por[h.termo] ||= []).push(h);
  for (const q of r.consultas) {
    const hs = por[q.original] || [];
    const arqs = new Set(hs.map((h) => h.arquivo));
    const fora = new Set([...arqs].filter((a) => !eBundle(a)));
    const foraTar = new Set([...arqs].filter((a) => !eTarefa(a)));
    linhas.push([rod, JSON.stringify(q.original), JSON.stringify(q.efetiva), q.casamento, q.code_points.join(" "), hs.length, arqs.size, fora.size, foraTar.size, ctrl.has(q.original) ? "sim" : "nao"].join("\t"));
    if (hs.length && hs.length <= 60 || (fora.size > 0 && fora.size <= 12)) {
      for (const h of hs.filter((x) => !eBundle(x.arquivo)).slice(0, 12)) exemplos.push([rod, q.original, h.arquivo, h.linha, h.trecho.replace(/\s+/g, " ").slice(0, 160)].join("\t"));
    }
  }
  if (rod === 1) {
    const ext = {};
    for (const a of r.excluidos_nao_utf8) { const e = path.extname(a).toLowerCase() || "(sem)"; ext[e] = (ext[e] || 0) + 1; }
    fs.writeFileSync(path.join(outDir, "portao-denominador.txt"),
      [`motor: research/ferramentas/portao-precedencia.js (funcao buscar, via driver portao-t291.js sha256 f0194a08025fc9df6e9d2f264eb08b21b49f0a2cb1ce1d0ea7f74288a4e4e838), Node ${process.version}`,
       `arquivos UTF-8 varridos: ${r.arquivos_varridos}`,
       `arquivos nao-UTF-8 excluidos (nao decodificam; NAO foram lidos): ${r.excluidos_nao_utf8.length}`,
       `por extensao: ${JSON.stringify(ext)}`,
       `raizes passadas ao motor apos particionar (675): ${r.n_raizes_passadas}`,
       `raizes de partida: research, fontes-legadas`,
       `tempo de parede da rodada 1: ${r.segundos} s`, "",
       "lista dos excluidos:", ...r.excluidos_nao_utf8].join("\n") + "\n");
  }
}
fs.writeFileSync(path.join(outDir, "portao-consultas-locais.tsv"), linhas.join("\n") + "\n");
fs.writeFileSync(path.join(outDir, "portao-exemplos-fora-de-bundle.tsv"), exemplos.join("\n") + "\n");
fs.writeFileSync(path.join(outDir, "portao-controles.tsv"), controlesTab.join("\n") + "\n");
console.log(`linhas de consulta: ${linhas.length - 1}; exemplos: ${exemplos.length - 1}; controles: ${controlesTab.length - 1}`);
}

if (require.main === module) principal();
module.exports = { principal };
