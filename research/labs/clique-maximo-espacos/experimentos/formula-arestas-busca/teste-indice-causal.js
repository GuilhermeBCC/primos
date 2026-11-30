// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.teste-indice-causal
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Teste do revisor-critico (2026-11-30). Ver indice-por-arestas-2026-11-28.md §10.
// Teste independente da afirmacao 2 (rev33): o indice tem papel causal na busca?
// Compara passos e consultas de: A com indice real, A sem indice, A com indice LIXO (aleatorio);
// C1 com pesos reais e C1 com pesos LIXO. Se iguais, o indice nao entra em nenhuma decisao.
'use strict';
const L = require('./lib.js'), A = require('./algos.js'), X = require('./algos-lixo.js');
function med(f) { L.C.passos = 0; L.C.cons = 0; const r = f(); return [r.omega, L.C.passos, L.C.cons].join('/'); }
let tot = 0, igA = 0, igA0 = 0, igC = 0, igCc = 0, errLixoC = 0, difOm = 0;
for (const n of [12, 18, 24, 30, 36]) { const r = L.rng(424242 + n);
  for (let i = 0; i < 200; i++) { const q = 0.1 + 0.88 * r(); const G = L.grafoDe(n, () => r() < q); tot++;
    const a = med(() => A.buscaA(G, {})), a0 = med(() => A.buscaA(G, { indice: false })), ax = med(() => X.buscaA(G, {}));
    if (a === ax) igA++; if (a === a0) igA0++;
    const c = med(() => A.salto(G, 'puro')), cx = med(() => X.salto(G, 'puro')); if (c === cx) igC++;
    const cc = med(() => A.salto(G, 'cores')); let rx; L.C.passos = 0; L.C.cons = 0; rx = X.salto(G, 'cores'); const ccx = [rx.omega, L.C.passos, L.C.cons].join('/');
    if (cc === ccx) igCc++; if (rx.erros) errLixoC++;
  } }
console.log(`grafos=${tot} (n=12..36, semente 424242+n)`);
console.log(`A indice real == A indice LIXO (omega/passos/consultas): ${igA}/${tot}`);
console.log(`A indice real == A sem indice: ${igA0}/${tot}`);
console.log(`C1-puro pesos reais == pesos LIXO: ${igC}/${tot}`);
console.log(`C1-cores pesos reais == pesos LIXO: ${igCc}/${tot} | conferencia de indice acusou erro no LIXO em ${errLixoC}/${tot}`);
