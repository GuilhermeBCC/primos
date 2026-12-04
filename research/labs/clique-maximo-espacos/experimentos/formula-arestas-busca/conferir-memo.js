// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.conferir-memo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Memo por candidatos e poda pelo irmao (pedido do Guilherme, 2026-11-30). Ver indice-por-arestas-2026-11-28.md §11.
// Conferencia da memo por P. Uso: node conferir-memo.js [nmaxExaustivo=7]
//   MUTANTE_MEMO=menos1|semk|subinv  -> controle negativo de exatidao (deve dar falhas de omega)
//   MUTANTE_CUSTO=FROUXO             -> controle negativo de CUSTO (omega certo, custo diferente; a regressao deve acusar)
// Checagens por grafo:
//   (1) omega de cada base x forma = forca bruta (n<=8) ou BK pivo+cores de algos.js (n=9..30)
//   (2) REGRESSAO DE CUSTO: forma 'sem' = codigo original (algos.js) em nos, passos e consultas:
//         A <-> buscaA(G,{linhas:true,indice:false}); A-degen <-> idem no grafo reordenado; MCQ <-> mcq(G)
//   (3) MONOTONIA: cada forma com memo tem nos, passos e consultas <= os da forma 'sem' (a poda so tira subarvores
//       que nao sobem o recorde, entao a trajetoria do recorde e a mesma; deducao, conferida aqui por execucao)
'use strict';
process.env.CHECA_IRM = '1'; // v4: assercao de integridade do irm (rev34, correcao 3)
const L = require('./lib.js'), A = require('./algos.js'), X = require('./memo.js');
const NMAX = +(process.argv[2] || 7);
const t0 = Date.now();
function forca(G) { const n = G.n; const adj = G.row.map(r => r[0]); let best = 0; for (let S = 1; S < 1 << n; S++) { let ok = true, c = 0; for (let v = 0; v < n && ok; v++) if (S >> v & 1) { c++; if ((adj[v] & S) !== (S & ~(1 << v))) ok = false; } if (ok && c > best) best = c; } return best; }
const REF = {
  'A': G => A.buscaA(G, { linhas: true, indice: false }),
  'A-degen': G => A.buscaA(L.reordenar(G, L.ordem(G, 'degen')), { linhas: true, indice: false }),
  'MCQ': G => A.mcq(G),
};
function med(f) { L.C.passos = 0; L.C.cons = 0; const r = f(); return { om: r.omega, nos: r.nos, p: L.C.passos, c: L.C.cons, M: r.M }; }
const falhaOm = {}, falhaReg = {}, falhaMon = {}, podas = {}, irmViol = {}, cruz = { irm1: 0, irmaos: 0 };
for (const b in X.BASES) { falhaReg[b] = 0; for (const f in X.FORMAS) { const k = b + '/' + f; falhaOm[k] = 0; falhaMon[k] = 0; podas[k] = 0; irmViol[k] = 0; } }
let casos = 0, primeiro = null, primeiroReg = null;
function checa(G, om, rot) {
  casos++;
  for (const b in X.BASES) {
    const ref = med(() => REF[b](G)); let sem = null; const nosF = {};
    for (const f in X.FORMAS) { const k = b + '/' + f, r = med(() => X.BASES[b](G, X.FORMAS[f]));
      nosF[f] = r.nos; podas[k] += r.M.podaMemo + r.M.podaSub; irmViol[k] += r.M.irmViolado ? 1 : 0;
      if (r.om !== om) { falhaOm[k]++; if (!primeiro) primeiro = `${k} ${rot} omega=${om} deu ${r.om}`; }
      if (f === 'sem') { sem = r; if (r.nos !== ref.nos || r.p !== ref.p || r.c !== ref.c) { falhaReg[b]++; if (!primeiroReg) primeiroReg = `${b} ${rot} original nos/passos/cons=${ref.nos}/${ref.p}/${ref.c} novo=${r.nos}/${r.p}/${r.c}`; } }
      else if (r.nos > sem.nos || r.p > sem.p || r.c > sem.c) falhaMon[k]++;
    }
    if (nosF.irm1 !== nosF.irm1N) cruz.irm1++; if (nosF.irmaos !== nosF.irmaosN) cruz.irmaos++; }
}
for (let n = 1; n <= NMAX; n++) { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) { const G = L.grafoDe(n, e => (g >>> e) & 1); checa(G, forca(G), `n=${n} g=${g}`); } }
console.log(`EXAUSTIVO n=1..${NMAX}: ${casos} grafos | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
{ const r = L.rng(808); let c = 0; for (let i = 0; i < 5000; i++) { const q = r(); const G = L.grafoDe(8, () => r() < q); checa(G, forca(G), `n=8 amostra ${i}`); c++; } console.log(`AMOSTRA n=8: ${c} grafos contra forca bruta (semente 808)`); }
{ const r = L.rng(3030); let c = 0; for (let n = 9; n <= 30; n++) for (let i = 0; i < 100; i++) { const q = 0.05 + 0.93 * r(); const G = L.grafoDe(n, () => r() < q); checa(G, A.bkCores(G).omega, `n=${n} amostra ${i}`); c++; } console.log(`AMOSTRA n=9..30: ${c} grafos, omega de referencia = BK pivo+cores (semente 3030)`); }
// gemeos locais (gerador de medir-memo.js), n=9..30, contra BK
{ const Gm = require('./geradores.js'); let c = 0; for (let n = 12; n <= 30; n += 3) for (let i = 0; i < 40; i++) { const G = Gm.gemeosLocais(n, 0.5 + 0.4 * (i % 5) / 4, 900 + n * 100 + i); checa(G, A.bkCores(G).omega, `gemeos n=${n} ${i}`); c++; } console.log(`AMOSTRA gemeos locais n=12..30: ${c} grafos contra BK`); }
console.log('FALHAS de omega por base/forma: ' + Object.entries(falhaOm).map(([k, v]) => `${k}=${v}`).join(' | '));
console.log('REGRESSAO DE CUSTO (forma sem vs algos.js, nos/passos/consultas diferentes): ' + Object.entries(falhaReg).map(([k, v]) => `${k}=${v}`).join(' | '));
console.log('MONOTONIA violada (memo com mais nos/passos/consultas que sem): ' + Object.entries(falhaMon).filter(([k]) => !k.endsWith('/sem')).map(([k, v]) => `${k}=${v}`).join(' | '));
console.log('podas totais na conferencia: ' + Object.entries(podas).filter(([k]) => !k.endsWith('/sem')).map(([k, v]) => `${k}=${v}`).join(' | '));
console.log('INTEGRIDADE do irm/lista (grafos com conjunto guardado encolhido depois de guardado): ' + Object.entries(irmViol).filter(([k]) => !k.endsWith('/sem')).map(([k, v]) => `${k}=${v}`).join(' | '));
console.log(`CRUZADA (forma guardada x forma N(v), nos diferentes em grafos x bases): irm1/irm1N=${cruz.irm1} irmaos/irmaosN=${cruz.irmaos}`);
console.log('primeira falha omega: ' + (primeiro || 'nenhuma') + ' | primeira regressao: ' + (primeiroReg || 'nenhuma'));
console.log(`MUTANTE_MEMO=${process.env.MUTANTE_MEMO || '-'} MUTANTE_CUSTO=${process.env.MUTANTE_CUSTO || '-'} | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
