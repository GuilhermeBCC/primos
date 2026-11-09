// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i7-bipartido
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "bipartido pelo I7"; consolidado §6j; OP-972). I7 = Σ_S x^|S| y^e(S).
// Para todas as classes até NMAX: agrupa por I7; em cada grupo com bipartido E não-bipartido conta os pares;
// separa os pares com os dois grafos conexos; para esses, procura vértices c (no bipartido) e q (no outro) com
// I7(G − c) = I7(H − q) ("comates do I7", lema de colagem do §6i). Imprime cintura e ciclos dos menores pares.
// Uso: node i7-bipartido.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +nmaxS;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
function i7(n, a, sem = -1) { const N = 1 << n, e = new Uint8Array(N), W = n * (n - 1) / 2 + 1, t = new Uint32Array((n + 1) * W);
  for (let S = 0; S < N; S++) { if (S) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); e[S] = e[R] + pc(a[i] & R); } if (sem >= 0 && (S >> sem & 1)) continue; t[pc(S) * W + e[S]]++; }
  return t.join(','); }
function bip(n, a) { const cor = Array(n).fill(-1); for (let s = 0; s < n; s++) if (cor[s] < 0) { cor[s] = 0; const f = [s]; while (f.length) { const v = f.pop(); for (let w = 0; w < n; w++) if (a[v] >> w & 1) { if (cor[w] < 0) { cor[w] = 1 - cor[v]; f.push(w); } else if (cor[w] === cor[v]) return false; } } } return true; }
const conexo = (n, a) => { let vis = 1, fr = 1; while (fr) { let nx = 0; for (let x = fr; x; x &= x - 1) nx |= a[31 - Math.clz32(x & -x)]; nx &= ~vis; vis |= nx; fr = nx; } return vis === (1 << n) - 1; };
const ar = (n, a) => { const r = []; for (let v = 1; v < n; v++) for (let u = 0; u < v; u++) if (a[u] >> v & 1) r.push(`${u}-${v}`); return r.join(' '); };
for (let n = 2; n <= NMAX; n++) { const gr = new Map();
  for (const mask of ler(n)) { const a = adjDe(n, mask), k = i7(n, a); if (!gr.has(k)) gr.set(k, []); gr.get(k).push({ a, b: bip(n, a), c: conexo(n, a) }); }
  let pares = 0, paresConexos = 0, comComates = 0; const ex = [];
  for (const g of gr.values()) { const B = g.filter(x => x.b), N = g.filter(x => !x.b); if (!B.length || !N.length) continue;
    for (const x of B) for (const y of N) { pares++; if (!(x.c && y.c)) continue; paresConexos++;
      let cq = null; for (let c = 0; c < n && !cq; c++) { const kc = i7(n, x.a, c); for (let q = 0; q < n; q++) if (i7(n, y.a, q) === kc) { cq = [c, q]; break; } }
      if (cq) comComates++; if (ex.length < 4) ex.push(`  bipartido [${ar(n, x.a)}]  ×  não-bipartido [${ar(n, y.a)}]  comates: ${cq ? `c=${cq[0]}, q=${cq[1]}` : 'nenhum'}`); } }
  console.log(`n=${n}: pares bipartido × não-bipartido com I7 igual: ${pares}; com os dois conexos: ${paresConexos}; desses, com comates: ${comComates}`);
  ex.forEach(e => console.log(e)); }
