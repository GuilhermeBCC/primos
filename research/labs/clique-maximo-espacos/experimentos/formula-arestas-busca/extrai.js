// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.extrai
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// A formula das arestas dentro da busca do clique (pedido do Guilherme, 2026-11-29). Ver indice-por-arestas-2026-11-28.md §10.
// copia literal das funções de dobra-indice-poda.js (repo, só leitura) para comparar passos
const fs = require('fs');
const src = fs.readFileSync('C:/Users/guilh/projects/javascript/primos/research/labs/clique-maximo-espacos/experimentos/dobra-indice-poda.js', 'utf8');
const i = src.indexOf("let passos = 0;"), j = src.indexOf("const ehClique");
fs.writeFileSync('ref-original.js', "'use strict';\n" + src.slice(i, j) + "\nmodule.exports = { dobraIndice, bkCores, getP: () => passos, setP: x => { passos = x; } };\n");
console.log('copiado', j - i, 'bytes');
