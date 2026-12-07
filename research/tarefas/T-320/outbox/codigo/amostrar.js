// research-meta
// id: research.tarefas.T-320.outbox.codigo.amostrar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
//
// T-320. Sorteio da amostra nova de nos theta, pela regra de outbox/tabelas/declaracao-amostra.txt (declarada antes de
// rodar). Le o TSV e as duas saidas de reexecucao do lab; nao executa theta.
// Uso: LAB=<pasta do lab> node amostrar.js > amostra.tsv      (LAB padrao: research/labs/clique-maximo-espacos)
'use strict';
function main() {
const fs = require('fs'), path = require('path');
const LAB = process.env.LAB || path.join(__dirname, '..', '..', '..', '..', 'labs', 'clique-maximo-espacos');
const DIR = path.join(LAB, 'experimentos', 'arvore-c1000');
const SEMENTE = 20261207;
function mulberry32(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rand = mulberry32(SEMENTE);
function sorteia(lista, k) { const v = lista.slice(); for (let i = v.length - 1; i >= 1; i--) { const j = Math.floor(rand() * (i + 1)); const t = v[i]; v[i] = v[j]; v[j] = t; } return v.slice(0, k); }

const ja = new Set();
for (const f of ['reexecutar-denso.saida.txt', 'reexecutar-novo.saida.txt'])
  for (const l of fs.readFileSync(path.join(DIR, f), 'utf8').split(/\r?\n/)) { const m = l.match(/^REEXEC (\S+) /); if (m) ja.add(m[1]); }
const linhas = fs.readFileSync(path.join(DIR, 'rodada-alvo115.tsv'), 'utf8').split(/\r?\n/).filter(l => l.length);
const cab = linhas[0].split('\t'); if (cab.join(',') !== 'chave,m,a,status,dsatur,lambda,iteracoes,ms') throw new Error('cabecalho inesperado ' + cab);
const dados = linhas.slice(1).map((l, i) => { const c = l.split('\t'); return { idx: i + 1, chave: c[0], m: +c[1], a: +c[2], st: c[3], lam: +c[5], it: +c[6] }; });
const P = dados.filter(r => r.st === 'theta' && !ja.has(r.chave));
for (const r of P) r.folga = (r.a + 1) - r.lam;
console.error(`# ja reexecutados: ${ja.size} | linhas de dados: ${dados.length} | theta: ${dados.filter(r => r.st === 'theta').length} | populacao P: ${P.length}`);
const tomado = new Set(); const sel = [];
const toma = (lista, regra) => { for (const r of lista) { tomado.add(r.chave); sel.push({ ...r, regra }); } };
const livres = f => P.filter(r => !tomado.has(r.chave) && f(r));
toma(P.slice().sort((x, y) => x.folga - y.folga || x.idx - y.idx).slice(0, 5), 'A:menor-folga');
toma(sorteia(livres(r => r.m >= 701 && r.m <= 800), 3), 'B:701-800');
toma(sorteia(livres(r => r.m >= 801), 3), 'B:>=801');
for (const [lo, hi] of [[1, 200], [201, 300], [301, 400], [401, 500], [501, 600], [601, 700]]) {
  const el = livres(r => r.m >= lo && r.m <= hi); console.error(`# faixa ${lo}-${hi}: elegiveis ${el.length}`);
  toma(sorteia(el, 4), `C:${lo}-${hi}`);
}
toma(sorteia(livres(r => r.idx <= 96), 3), 'D:denso-96');
console.log('chave\tm\ta\tlambda_tsv\tit_tsv\tfolga\tlinha_tsv\tregra\tambiente');
for (const r of sel) console.log([r.chave, r.m, r.a, r.lam.toFixed(4), r.it, r.folga.toFixed(4), r.idx, r.regra, r.idx <= 96 ? 'DENSO' : 'ESPARSO'].join('\t'));
console.error(`# amostra: ${sel.length} nos | com m > 700: ${sel.filter(r => r.m > 700).length} | denso: ${sel.filter(r => r.idx <= 96).length}`);
}
module.exports = { main };
if (require.main === module) main();
