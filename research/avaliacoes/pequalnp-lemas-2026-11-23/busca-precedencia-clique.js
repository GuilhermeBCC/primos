// research-meta
// id: research.avaliacoes.pequalnp-lemas-2026-11-23.busca-precedencia-clique
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Procura no site pequalnp.com INTEIRO (checados.json + delta.json + resto.json) lemas que toquem as ideias do lab
// clique-maximo-espacos: algoritmo para clique, consultas de aresta, complemento, largura de arvore, coloracao,
// nucleo/descascar, contagem por aresta. Imprime cada grupo e, no fim, todo o programa p_eq_np_search (L-alg-*).
// Controle positivo: "petersen graph minus a vertex". Uso: node busca-precedencia-clique.js
'use strict';
const P = __dirname;
const all=[...require(P+'/checados.json').lemas,...require(P+'/delta.json').novos_checados,...require(P+'/delta.json').refutados,...require(P+'/resto.json').lemas];
const ids=new Set(all.map(l=>l.id));console.log('total',all.length,'ids unicos',ids.size);
const G={
 controle:/petersen graph minus a vertex/i,
 clique_busca:/max(imum)?[- ]clique|clique number|\bomega\(|finding (a |the )?(largest|maximum) clique|clique problem|CLIQUE\b|k-clique/,
 indep_busca:/maximum independent set|independence number|independent set problem|alpha\(G\)/i,
 algoritmo:/\balgorithm|branch(-| and )bound|branching|backtrack|bron|kerbosch|solver|exact exponential|running time|polynomial[- ]time algorithm/i,
 consultas:/query complexity|edge quer|adjacency quer|evasive|evasiveness|aanderaa|karp.rosenberg|decision tree complexity|queries/i,
 complemento:/complement graph|complement of (the|a) graph|\bcomplement\b.*graph|co-?graph/i,
 tw:/treewidth|tree[- ]width|tree decomposition|pathwidth|clique[- ]width/i,
 cor:/chromatic|colou?ring|motzkin|straus|lov[aá]sz theta|theta function|sum of squares|SDP|semidefinite/i,
 nucleo:/k-core|degeneracy|nucleus|peeling|simplicial|dominat/i,
 contagem:/number of (cliques|triangles|k-cliques)|clique polynomial|independence polynomial|counting cliques|per edge|each edge lies|triangles? (on|through|containing) (an|each) edge/i,
};
const conta={};
for(const [g,re] of Object.entries(G)){const h=all.filter(l=>re.test(l.title+' '+(l.plain_statement||'')));conta[g]=h.length;
 console.log('\n### '+g+' '+h.length);for(const l of h.slice(0,80))console.log(l.id,'['+l.status+']',l.title.replace(/\s+/g,' ').slice(0,140));}
console.log('\nCONTAGEM',JSON.stringify(conta));
const cl=all.filter(l=>/clique/i.test(l.title+' '+(l.plain_statement||'')));console.log('\n### clique_qualquer '+cl.length);for(const l of cl)console.log(l.id,'['+l.status+']',l.title.replace(/\s+/g,' ').slice(0,150));
const alg = all.filter(l => l.id.startsWith('L-alg-')).sort((x, y) => x.id.localeCompare(y.id, 'en', { numeric: true }));
console.log('\n### programa_alg ' + alg.length);
for (const l of alg) console.log(l.id, '[' + l.status + ']', l.title.replace(/\s+/g, ' '));
