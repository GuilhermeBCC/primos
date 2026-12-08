// research-meta
// id: research.tarefas.T-325.outbox.codigo.amostrar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
//
// T-325. Sorteio da amostra de nos theta reais pela regra de outbox/tabelas/declaracao-amostra.txt (declarada antes de rodar).
// Le o TSV da rodada e a lista das 72 chaves ja reexecutadas em C-114 (arquivo opcional JA72, so para declarar coincidencia);
// nao executa theta.
// Uso: LAB=<pasta do lab> JA72=<json com array de chaves> node amostrar.js > amostra.tsv
'use strict';
function main() {
const fs = require('fs'), path = require('path');
const LAB = process.env.LAB || path.join(__dirname, '..', '..', '..', '..', 'labs', 'clique-maximo-espacos');
const TSV = path.join(LAB, 'experimentos', 'arvore-c1000', 'rodada-alvo115.tsv');
const SEMENTE = 325;
function mulberry32(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rand = mulberry32(SEMENTE);
function sorteia(lista, k) { const v = lista.slice(); for (let i = v.length - 1; i >= 1; i--) { const j = Math.floor(rand() * (i + 1)); const t = v[i]; v[i] = v[j]; v[j] = t; } return v.slice(0, k); }
const linhas = fs.readFileSync(TSV, 'utf8').split(/\r?\n/).filter(l => l.length);
const cab = linhas[0].split('\t'); if (cab.join(',') !== 'chave,m,a,status,dsatur,lambda,iteracoes,ms') throw new Error('cabecalho inesperado ' + cab);
const dados = linhas.slice(1).map((l, i) => { const c = l.split('\t'); return { idx: i + 1, chave: c[0], m: +c[1], a: +c[2], st: c[3], lam: +c[5], it: +c[6], ms: +c[7] }; });
const P = dados.filter(r => r.st === 'theta');
console.error(`# linhas de dados: ${dados.length} | theta: ${P.length} | a=113: ${P.filter(r => r.a === 113).length} | a=112: ${P.filter(r => r.a === 112).length} | theta com idx<=96: ${P.filter(r => r.idx <= 96).length}`);
const tomado = new Set(); const sel = [];
const toma = (lista, regra) => { for (const r of lista) { tomado.add(r.chave); sel.push({ ...r, regra }); } };
const livres = f => P.filter(r => !tomado.has(r.chave) && f(r));
for (const a of [113, 112]) toma(P.filter(r => r.a === a).sort((x, y) => y.m - x.m || x.idx - y.idx).slice(0, 2), `A:maior-m-a${a}`);
toma(sorteia(livres(r => r.idx <= 96), 5), 'B:denso-96');
toma(sorteia(livres(r => r.a === 113 && r.idx > 96), 15), 'C:a113');
for (const [lo, hi] of [[1, 400], [401, 600], [601, 700], [701, 2000]]) {
  const el = livres(r => r.a === 112 && r.m >= lo && r.m <= hi); console.error(`# a=112 faixa ${lo}-${hi}: elegiveis ${el.length}`);
  toma(sorteia(el, 5), `D:a112-m${lo}-${hi}`);
}
const ja = new Set(process.env.JA72 ? JSON.parse(fs.readFileSync(process.env.JA72, 'utf8')) : []);
console.log('chave\tm\ta\tlambda_tsv\tit_tsv\tms_tsv\tlinha_tsv\tregra\tambiente\tja_em_C114');
for (const r of sel) console.log([r.chave, r.m, r.a, r.lam.toFixed(4), r.it, r.ms, r.idx, r.regra, r.idx <= 96 ? 'DENSO' : 'ESPARSO', ja.has(r.chave) ? 'sim' : 'nao'].join('\t'));
console.error(`# amostra: ${sel.length} nos | a=113: ${sel.filter(r => r.a === 113).length} | a=112: ${sel.filter(r => r.a === 112).length} | idx<=96: ${sel.filter(r => r.idx <= 96).length} | coincidem com as 72 de C-114: ${sel.filter(r => ja.has(r.chave)).length}`);
}
module.exports = { main };
if (require.main === module) main();
