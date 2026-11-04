// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-sem-repeticao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Ideia do Guilherme (2026-11-03), sobre peneira-indice.js: a 1ª aresta ausente apaga os "1 3 3 1" conjuntos que a
// contêm (n = 5); as seguintes só devem apagar o que ainda não caiu, tirando os vértices que já formam aresta ausente com
// as pontas ("1 2 1"); cada vértice entra uma vez nessa conta.
// Regra pedida (VERTICE): para a aresta ausente e = {u,v}, W = vértices fora de e que NÃO formam aresta ausente anterior
// com u nem com v. Apaga {u,v} ∪ T para todo T ⊆ W  →  linha de binômios de |W|.
// Regra exata (EXATA): igual, mas T também não pode conter aresta ausente anterior (as duas pontas dentro de W).
// Dedução: com a EXATA, cada conjunto não-clique cai uma vez só, pela primeira aresta ausente que ele contém.
// Mostra o passo a passo em dois exemplos de 5 vértices e conta, em grafos sorteados, quantos bits cada regra apaga de novo.
// Uso: node remocao-sem-repeticao.js
'use strict';
const sub = (s, k) => k === 0 ? [[]] : s.length < k ? [] : [...sub(s.slice(1), k - 1).map(x => [s[0], ...x]), ...sub(s.slice(1), k)];
const nome = S => '{' + S.join(',') + '}';
function rodar(n, ausentes, mostrar, regra) {
  const apagado = new Map(); let repetidos = 0;
  const anteriores = [];
  for (const [u, v] of ausentes) {
    const W = [], fora = [];
    for (let w = 1; w <= n; w++) if (w !== u && w !== v)
      (anteriores.some(([a, b]) => (a === w && (b === u || b === v)) || (b === w && (a === u || a === v))) ? fora : W).push(w);
    const proibidas = anteriores.filter(([a, b]) => W.includes(a) && W.includes(b));
    const linha = [], lista = [];
    for (let k = 0; k <= W.length; k++) {
      let c = 0;
      for (const T of sub(W, k)) {
        if (regra === 'EXATA' && proibidas.some(([a, b]) => T.includes(a) && T.includes(b))) continue;
        const S = [u, v, ...T].sort((x, y) => x - y), key = S.join(',');
        if (apagado.has(key)) repetidos++; else apagado.set(key, nome([u, v]));
        c++; lista.push(nome(S));
      }
      linha.push(c);
    }
    if (mostrar) {
      console.log(`  aresta ausente {${u},${v}}: vertices tirados (formam ausente anterior com ${u} ou ${v}): ${fora.length ? nome(fora) : 'nenhum'} | livres W = ${nome(W)}` +
        (proibidas.length ? ` | ausentes anteriores DENTRO de W: ${proibidas.map(nome).join(' ')}` : ''));
      console.log(`    apaga, por tamanho do resto (0,1,2,…): ${linha.join(' ')}  = ${lista.length} conjuntos: ${lista.join(' ')}`);
    }
    anteriores.push([u, v]);
  }
  return { apagados: apagado.size, repetidos };
}
const naoCliques = (n, aus) => { let c = 0; for (let k = 2; k <= n; k++) for (const S of sub([...Array(n).keys()].map(i => i + 1), k)) if (aus.some(([a, b]) => S.includes(a) && S.includes(b))) c++; return c; };
const total = n => 2 ** n - n - 1;
for (const [titulo, aus] of [['EXEMPLO 1: 5 vertices sem {1,3} e {1,4} (ausentes com ponta comum)', [[1, 3], [1, 4]]],
                              ['EXEMPLO 2: 5 vertices sem {1,3} e {4,5} (o exemplo do lab)', [[1, 3], [4, 5]]],
                              ['EXEMPLO 3: 5 vertices sem {1,3}, {4,5} e {2,4}', [[1, 3], [4, 5], [2, 4]]]]) {
  console.log(`\n${titulo} | conjuntos de 2+ vertices: ${total(5)} | nao-cliques: ${naoCliques(5, aus)}`);
  for (const regra of ['VERTICE', 'EXATA']) {
    console.log(` regra ${regra}:`);
    const r = rodar(5, aus, true, regra);
    console.log(`  => apagados ${r.apagados}, apagados DE NOVO ${r.repetidos}, sobram ${total(5) - r.apagados} cliques (de 2+ vertices)`);
  }
}
// sorteados: repetição de cada regra
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
console.log('\nSORTEADOS (densidade sorteada, 50 grafos por n): apagados de novo, soma; e se o que sobra bate com os cliques');
const r = rng(2026);
for (const n of [8, 10, 12]) {
  const s = { VERTICE: 0, EXATA: 0 }, sem = { VERTICE: 0, EXATA: 0 }; let certos = 0;
  for (let i = 0; i < 50; i++) {
    const q = 0.3 + 0.6 * r(), aus = [];
    for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (r() > q) aus.push([a, b]);
    const nc = naoCliques(n, aus);
    for (const regra of ['VERTICE', 'EXATA']) { const x = rodar(n, aus, false, regra); s[regra] += x.repetidos; sem[regra] += x.apagados + x.repetidos; if (regra === 'EXATA' && x.apagados === nc && x.repetidos === 0) certos++; }
  }
  console.log(`  n=${n} | operacoes de apagar: VERTICE=${sem.VERTICE} (de novo ${s.VERTICE}) | EXATA=${sem.EXATA} (de novo ${s.EXATA}) | EXATA apaga cada nao-clique uma vez: ${certos}/50`);
}
