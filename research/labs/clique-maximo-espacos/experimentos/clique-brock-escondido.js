// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.clique-brock-escondido
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-09
// atualizado_em: 2026-12-09

// Controle da leitura de todos os vertices (clique-do-vertice-2026-12-07.md §11): nos brock200_2 e brock200_4 o
// cabecalho do arquivo lista o clique escondido pelo gerador. Confere se os vertices com omega_v = omega, lidos por T3
// de clique-todos-vertices-longo.js, sao exatamente esse clique, e qual o M_v deles.
// Os ids do cabecalho comecam em 0 (os do arquivo, em 1); o script testa as duas leituras.
// Reusa as funcoes de clique-todos-vertices-longo.js lendo o codigo dele ate a parte que roda.
// Uso: node clique-brock-escondido.js

const fs = require('fs'), path = require('path');
const exp = __dirname;
let src = fs.readFileSync(path.join(exp, 'clique-todos-vertices-longo.js'), 'utf8');
src = src.slice(0, src.indexOf('console.log(`# leitura'));
const __dirname_ = exp;
eval(src.replace(/__dirname/g, '__dirname_') + `
for (const nome of ['brock200_2', 'brock200_4']) {
  const txt = fs.readFileSync(path.join(exp, '..', 'dados', nome + '.clq'), 'utf8');
  const L = txt.split(/\\r?\\n/); const i = L.findIndex(l => /Clique Elements are/.test(l)); const esc = [];
  for (let k = i + 1; k < L.length && /^c\\s+\\d/.test(L[k]); k++) for (const x of L[k].slice(1).trim().split(/\\s+/)) esc.push(+x);
  const G = clq(nome), adj = grafo(G.n, G.A); LIMITE = Date.now() + 600000;
  const E = T(adj, true), om = Math.max(...E.map(x => x.best));
  const topo = E.map((x, v) => x.best === om ? v : -1).filter(v => v >= 0).sort((a, b) => a - b);
  const cand = [...esc].sort((a, b) => a - b);
  console.log(nome, 'omega=' + om, 'escondido(' + esc.length + ')=' + cand.join(','), 'topo(' + topo.length + ')=' + topo.join(','),
    'igual com ids 0-based do cabecalho:', topo.join(',') === cand.join(','), 'igual com ids 1-based:', topo.join(',') === cand.map(x => x - 1).join(','),
    'M_v no topo:', [...new Set(topo.map(v => E[v].M))].join(','));
}`);
