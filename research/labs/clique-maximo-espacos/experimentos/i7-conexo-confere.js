// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i7-conexo-confere
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Segundo caminho para os contraexemplos de i7-conexo.c (polinomio-de-cliques-consolidado-2026-11-09.md §6e):
// (1) decodifica as máscaras impressas por i7-conexo.c, lista arestas, graus e componentes, e recalcula o I7
//     por força bruta (sem a recursão de i7-conexo.c); (2) testa a família ingênua girino T(3,L) × K3 ∪ T(4,L−4).
// Uso: node i7-conexo-confere.js
'use strict';
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
function I7(n, adj) { const T = new Map(); for (let S = 0; S < 1 << n; S++) { let e = 0; for (let v = 0; v < n; v++) if (S >> v & 1) e += pc(adj[v] & S);
    const k = pc(S) * 1000 + e / 2; T.set(k, (T.get(k) || 0) + 1); } return [...T].sort((a, b) => a[0] - b[0]).join(';'); }
function deMascara(n, m) { const adj = Array(n).fill(0), E = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if ((m >> BigInt(b * (b - 1) / 2 + a)) & 1n) { adj[a] |= 1 << b; adj[b] |= 1 << a; E.push(`${a}-${b}`); } return { adj, E }; }
function componentes(n, adj) { let vis = 0; const cs = []; for (let s = 0; s < n; s++) if (!(vis >> s & 1)) { let c = 1 << s; const f = [s]; vis |= c;
    while (f.length) { const v = f.pop(); for (let w = 0; w < n; w++) if (adj[v] >> w & 1 && !(vis >> w & 1)) { vis |= 1 << w; c |= 1 << w; f.push(w); } } cs.push([...Array(n).keys()].filter(i => c >> i & 1).join(',')); } return cs; }
for (const [n, des, con] of [[9, 35972669952n, 3794878496n], [10, 17972296433696n, 17942298362368n]]) {
  const t = []; for (const [rot, m] of [['desconexo', des], ['conexo', con]]) { const { adj, E } = deMascara(n, m);
    console.log(`n=${n} ${rot}: ${E.join(' ')} | graus ${adj.map(pc).join(',')} | componentes {${componentes(n, adj).join('} {')}}`); t.push(I7(n, adj)); }
  console.log(`n=${n} I7 igual (força bruta): ${t[0] === t[1]}`); }
function girino(c, L, off, adj) { const lig = (a, b) => { adj[a] |= 1 << b; adj[b] |= 1 << a; }; for (let i = 0; i < c; i++) lig(off + i, off + (i + 1) % c);
  let p = off; for (let j = 0; j < L; j++) { lig(p, off + c + j); p = off + c + j; } return off + c + L; }
for (let L = 4; L <= 14; L++) { const n = 3 + L, a = Array(n).fill(0), b = Array(n).fill(0); girino(3, L, 0, a); girino(4, L - 4, girino(3, 0, 0, b), b);
  console.log(`L=${L} n=${n}: T(3,${L}) × K3 ∪ T(4,${L - 4}): I7 igual=${I7(n, a) === I7(n, b)}`); }
