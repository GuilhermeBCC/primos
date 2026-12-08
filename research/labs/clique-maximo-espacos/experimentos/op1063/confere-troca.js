// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.confere-troca
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
// Confere a cobertura de op1063/troca.js sem rodar os scripts: aplica as mesmas expressões (op1063/regex-troca.js) ao
// fonte de cada script de experimentos/ que tem o multiplicador, e imprime quantas ocorrências foram trocadas em cada
// forma e quantas sobraram ("resto"). Lista à parte os que têm a forma "(s*1103515245+12345) >>> 0", não coberta.
// Uso: node op1063/confere-troca.js
'use strict';
const fs = require('fs'), path = require('path');
const { troca } = require('./regex-troca.js');
const EXP = path.resolve(__dirname, '..');
const A = ['motzkin-straus-ordem', 'pior-caso', 'formula-arestas-indep', 'cores-herdadas-grande', 'pior-caso-passos', 'cores-herdadas',
  'arestas-ordenadas', 'conferir-a5-bitset', 'contador-aglomerados', 'matriz-arvore', 'limite-vizinhos-comuns', 'matrizes-passos',
  'dobra-local-bits', 'dobra-local', 'descida-tempo', 'dobra-cores', 'teto-limiar', 'vertice-livre-de-quadrado',
  'aresta-cliques-maximais', 'aglomerados-log', 'busca-por-metades', 'busca-padroes-conferencia'];
console.log('# os 22 da regeneração');
let resto = 0;
for (const f of A) { const r = troca(fs.readFileSync(path.join(EXP, f + '.js'), 'utf8')); resto += r.resto; console.log(`${f.padEnd(28)} formaA=${r.a} formaB=${r.b} resto=${r.resto}`); }
console.log(`resto total nos 22: ${resto}`);
console.log('\n# scripts com a forma ">>> 0" (não coberta pela troca)');
for (const f of fs.readdirSync(EXP).filter(f => f.endsWith('.js')).sort()) {
  const s = fs.readFileSync(path.join(EXP, f), 'utf8');
  if (/1103515245\s*\+\s*12345\s*\)\s*>>>\s*0/.test(s)) console.log(f);
}
