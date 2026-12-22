// research-meta
// id: research.tarefas.t-332.outbox.codigo.c500-projetar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// T-332, criterio de morte (a): projeta horas de relogio em 11 workers = Σ_{celula (a,faixa)} populacao × ms medio da amostra (amostra-custo.saida.txt)
// + nos que ramificam × CUSTO_FALHA_MS (theta que nao fecha em ITMAX) + nos dsatur × CUSTO_DSATUR_MS. Populacoes vem de contar-delta{0,0.5,1}.saida.txt.
// Celula sem amostra usa a celula mais proxima em m do mesmo a (declarado na saida). Uso: node c500-projetar.js
'use strict';
function principal() {
const fs = require('fs'); const path = require('path');
const tab = path.join(__dirname, '..', 'tabelas');
const am = fs.readFileSync(path.join(tab, 'amostra-custo.saida.txt'), 'utf8').split('\n'); const medio = {};
for (const l of am) { const c = l.split(' | '); if (/^\d+\|\d+$/.test(c[0])) medio[c[0]] = +c[4]; }
const CUSTO_FALHA_MS = +(process.env.CUSTO_FALHA_MS || 40000), CUSTO_DSATUR_MS = +(process.env.CUSTO_DSATUR_MS || 10), W = 11;
for (const D of ['0', '0.5', '1']) {
  const linhas = fs.readFileSync(path.join(tab, `contar-delta${D}.saida.txt`), 'utf8').split('\n'); let sTheta = 0, sFalha = 0, sDs = 0, nTheta = 0, nRam = 0, nDs = 0; const supr = [];
  for (const l of linhas) { const m = l.match(/^a=(\d+) livre (\d+) dsatur (\d+) theta (\d+) ramifica (\d+) \| bandas (.*)$/); if (!m) continue; const a = +m[1]; const b = JSON.parse(m[6]); nDs += +m[3]; sDs += +m[3] * CUSTO_DSATUR_MS;
    for (const [k, v] of Object.entries(b)) { const [st, f] = k.split(':'); const c = `${a}|${f}`; if (st === 'theta') { let ms = medio[c]; if (ms === undefined) { const cand = Object.keys(medio).filter(x => x.startsWith(a + '|')).sort((x, y) => Math.abs(+x.split('|')[1] - +f) - Math.abs(+y.split('|')[1] - +f)); ms = medio[cand[0]]; supr.push(`${c}->${cand[0]}`); } sTheta += v * ms; nTheta += v; } else { sFalha += v * CUSTO_FALHA_MS; nRam += v; } } }
  const h = s => (s / 1000 / W / 3600).toFixed(1);
  console.log(`DELTA ${D}: nós theta ${nTheta} (${h(sTheta)} h), ramificam ${nRam} a ${CUSTO_FALHA_MS} ms (${h(sFalha)} h), dsatur ${nDs} a ${CUSTO_DSATUR_MS} ms (${h(sDs)} h) | TOTAL ${h(sTheta + sFalha + sDs)} h de relógio em ${W} workers | células sem amostra: ${supr.join(' ') || 'nenhuma'}`);
}
}

module.exports = { principal };
if (require.main === module) principal();
