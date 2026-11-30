// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.conferir
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// A formula das arestas dentro da busca do clique (pedido do Guilherme, 2026-11-29). Ver indice-por-arestas-2026-11-28.md §10.
// Conferência de ω e dos índices. Uso: node conferir.js [nmaxExaustivo=7]   (MUTANTE=A|A2|B|C para o controle negativo)
'use strict';
const L = require('./lib.js'), A = require('./algos.js'), R = require('./ref-original.js');
const NMAX = +(process.argv[2] || 7);
const t0 = Date.now();
// 0. fórmulas usadas nas buscas, contra o combToIndex/colex direto
{ let ok = 0, tot = 0;
  for (let n = 2; n <= 10; n++) { const Cb = L.binom(n);
    for (let S = 1; S < 1 << n; S++) { const vs = []; for (let v = 0; v < n; v++) if (S >> v & 1) vs.push(v + 1); const k = vs.length;
      // colex com v novo no fim
      tot++; if (L.colexDe(vs.slice(0, -1), Cb) + Cb(vs[k - 1] - 1, k) === L.colexDe(vs, Cb)) ok++;
      // B: R = Σ_v C(n−v, 1 + d↑(v)) ; lex = C(n,k) − 1 − R
      let Rr = 0; vs.forEach((v, i) => Rr += Cb(n - v, k - i)); tot++; if (Cb(n, k) - 1 - Rr === L.lexDe(vs, n, Cb)) ok++;
      // decodificações
      tot++; if (L.colexDecod(L.colexDe(vs, Cb), k, Cb, n).join() === vs.join()) ok++;
      tot++; if (L.lexDecod(L.lexDe(vs, n, Cb), k, n, Cb).join() === vs.join()) ok++; } }
  console.log(`FORMULAS | colex no fim, R pelas subidas, decodificações: ${ok}/${tot} (n = 2..10)`); }
// 1. portes multipalavra contam os MESMOS passos que o código do lab (dobra set de dobra-indice-poda.js)
{ let ig = 0, tot = 0;
  for (const n of [10, 14, 18, 22, 26]) { const r = L.rng(91 + n);
    for (let i = 0; i < 200; i++) { const q = 0.05 + 0.93 * r(); const bitsE = []; const ne = n * (n - 1) / 2; for (let e = 0; e < ne; e++) bitsE.push(r() < q);
      R.dobraIndice(n, adjInt(n, bitsE), false); // o lab roda sem poda antes (consome nada do rng: só para espelhar)
      R.setP(0); R.dobraIndice(n, adjInt(n, bitsE), true); const pDo = R.getP();
      R.setP(0); R.bkCores(n, adjInt(n, bitsE)); const pBk = R.getP();
      const G = L.grafoDe(n, e => bitsE[e]);
      L.C.passos = 0; A.dobra(G, 'pos'); const mDo = L.C.passos; L.C.passos = 0; A.dobra(G, 'arestas'); const mB = L.C.passos;
      L.C.passos = 0; A.bkCores(G); const mBk = L.C.passos;
      tot++; if (pDo === mDo && mDo === mB && pBk === mBk) ig++; else if (tot - ig < 4) console.log('  difere', n, i, pDo, mDo, mB, pBk, mBk); } }
  console.log(`PORTE | passos iguais ao código do lab (dobra+índice+poda, B, BK pivô+cores): ${ig}/${tot}`); }
function adjInt(n, bitsE) { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bitsE[e]) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; }
function forca(G) { const n = G.n; const adj = G.row.map(r => r[0]); let best = 0; for (let S = 1; S < 1 << n; S++) { let ok = true, c = 0; for (let v = 0; v < n && ok; v++) if (S >> v & 1) { c++; if ((adj[v] & S) !== (S & ~(1 << v))) ok = false; } if (ok && c > best) best = c; } return best; }
const VAR = {
  'A-camada': G => { const r = A.buscaA(G, { memo: true }); return { omega: r.omega, clique: r.clique, extra: r.hits ? 'memo>0' : '', colexOk: !r.omega || L.colexDe(r.clique.map(v => v + 1), L.binom(G.n)) === r.colex }; },
  'A-linhas': G => { const r = A.buscaA(G, { linhas: true }); return { omega: r.omega, clique: r.clique }; },
  'B-arestas': G => A.dobra(G, 'arestas'),
  'dobra-pos': G => A.dobra(G, 'pos'),
  'BK': G => ({ omega: A.bkCores(G).omega }),
  'MCQ': G => ({ omega: A.mcq(G).omega }),
  'C1-puro': G => { const r = A.salto(G, 'puro'); return { omega: r.omega, clique: r.clique, extra: r.erros ? 'erroIdx' : '' }; },
  'C1-cores': G => { const r = A.salto(G, 'cores'); return { omega: r.omega, clique: r.clique, extra: r.erros ? 'erroIdx' : '' }; },
};
const falhas = {}; for (const k in VAR) falhas[k] = 0; let primeiro = null, casos = 0;
function checa(G, om, rot) {
  casos++;
  for (const [k, f] of Object.entries(VAR)) { const r = f(G);
    const bad = r.omega !== om || (r.clique && (r.clique.length !== om || !L.ehClique(G, r.clique))) || r.extra || r.colexOk === false;
    if (bad) { falhas[k]++; if (!primeiro) primeiro = `${k} ${rot} ω=${om} deu ${r.omega} clique=${r.clique} ${r.extra || ''}`; } }
}
for (let n = 1; n <= NMAX; n++) { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) { const G = L.grafoDe(n, e => (g >>> e) & 1); checa(G, forca(G), `n=${n} g=${g}`); } }
console.log(`EXAUSTIVO n=1..${NMAX}: ${casos} grafos | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
{ const r = L.rng(808); let c = 0; for (let i = 0; i < 20000; i++) { const q = r(); const G = L.grafoDe(8, () => r() < q); checa(G, forca(G), `n=8 amostra ${i}`); c++; } console.log(`AMOSTRA n=8: ${c} grafos (densidade sorteada, semente 808)`); }
{ const r = L.rng(3030); let c = 0; for (let n = 9; n <= 30; n++) for (let i = 0; i < 100; i++) { const q = 0.05 + 0.93 * r(); const G = L.grafoDe(n, () => r() < q); checa(G, A.bkCores(G).omega, `n=${n} amostra ${i}`); c++; } console.log(`AMOSTRA n=9..30: ${c} grafos, ω de referência = BK pivô+cores (semente 3030)`); }
console.log('FALHAS por variante: ' + Object.entries(falhas).map(([k, v]) => `${k}=${v}`).join(' | '));
console.log('primeira falha: ' + (primeiro || 'nenhuma') + ` | MUTANTE=${process.env.MUTANTE || '-'} | ${((Date.now() - t0) / 1000).toFixed(0)} s`);
