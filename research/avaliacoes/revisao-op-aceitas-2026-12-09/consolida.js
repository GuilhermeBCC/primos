// research-meta
// id: research.avaliacoes.revisao-op-aceitas-2026-12-09.consolida
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-09
// atualizado_em: 2026-12-09
// Consolida os vereditos dos 8 lotes de revisao das OPs `aceita` (2026-12-09) e confere cobertura.
// Os vereditos por OP sao RELATO dos subagentes planejador-rev-aceitas-L1..L8 (nao reconferidos
// um a um); este script so confere que cada OP `aceita` de hoje tem exatamente um veredito e conta.
// Uso: node research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.js > research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.saida.txt
'use strict';
const cp = require('child_process');
const LOTES = {
1:{MANTER:[146,209],RESOLVIDA:[198,199,200,238],OBSOLETA:[145,160,161,162,163,171,182,246],REFORMULAR:[20,127,129,131,191,203,230,235,236,250,254,255,256,258]},
2:{MANTER:[263,274,275],RESOLVIDA:[264,276,277,278,281,292,301,304,305],OBSOLETA:[260,293,296,297,299,300],REFORMULAR:[259,266,271,284,286,288,289,290,298,303]},
3:{MANTER:[306,308,311,319,331,350,359,365,382,407,428,449],RESOLVIDA:[313,314,333,349,371,375,396,408,419],OBSOLETA:[329,340,438],REFORMULAR:[307,332,376,389]},
4:{MANTER:[473,478,532,536,541,544,545],RESOLVIDA:[515,521,527],OBSOLETA:[450,488,491,493,499,500,503,504,505,512,516,517,520],REFORMULAR:[461,501,531,533,547]},
5:{MANTER:[557,563,567,568,569,570,572,573,574,582,592,601,605,611,619,629,630],RESOLVIDA:[566,576,600],OBSOLETA:[565,617],REFORMULAR:[575,589,597,613,632,633]},
6:{MANTER:[637,638,640,647,652,653,656,664,666,667,690,695,698,699,702,708],RESOLVIDA:[649,662],OBSOLETA:[],REFORMULAR:[643,657,658,668,671,676,677,688,705,709]},
7:{MANTER:[715,718,723,731,733,738,746,750,757,759,760,775,778,779,780],RESOLVIDA:[719,724,726,727,728,729,752,758,764],OBSOLETA:[776],REFORMULAR:[732,753,762]},
8:{MANTER:[781,783,787,788,790,793,799,800,802,809,812,814,817,822,823,825,985],RESOLVIDA:[789,791,795,810,820,993],OBSOLETA:[],REFORMULAR:[782,785,794,806,992]}};
const todos = {}; const totais = {}; const duplicadas = [];
for (const [lote, v] of Object.entries(LOTES)) for (const [k, ids] of Object.entries(v)) for (const n of ids) {
  const id = 'OP-' + String(n).padStart(3, '0');
  if (todos[id]) duplicadas.push(id);
  todos[id] = { lote: Number(lote), veredito: k }; totais[k] = (totais[k] || 0) + 1;
}
const listar = cp.execFileSync('node', ['research/ferramentas/oportunidades.js', 'listar'], { encoding: 'utf8' });
const aceitas = listar.split('\n').filter((l) => /\[[a-z]+\/aceita\]/.test(l)).map((l) => l.split(' ')[0]);
const faltam = aceitas.filter((i) => !todos[i]);
const foraDaLista = Object.keys(todos).filter((i) => !aceitas.includes(i));
console.log('node ' + process.version);
console.log('aceitas hoje (oportunidades.js listar):', aceitas.length);
console.log('com veredito:', Object.keys(todos).length, '| duplicadas:', JSON.stringify(duplicadas));
console.log('sem veredito:', JSON.stringify(faltam), '| com veredito mas nao aceitas hoje:', JSON.stringify(foraDaLista));
console.log('totais:', JSON.stringify(totais));
for (const k of ['RESOLVIDA', 'OBSOLETA', 'REFORMULAR', 'MANTER']) {
  console.log(k + ' (' + totais[k] + '): ' + Object.keys(todos).filter((i) => todos[i].veredito === k).sort().join(' '));
}
process.exit(faltam.length || duplicadas.length ? 1 : 0);
