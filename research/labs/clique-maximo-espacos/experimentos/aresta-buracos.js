// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-buracos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-10
// Pedido do Guilherme ("Sim, segue", provar mínimo = M − α(Γ) ou +1; aresta-pascal-vizinhanca §5l).
// Modo buracos: mínimo exato e piso em grafos com buracos (ciclos induzidos ≥ 5). Modo ddel: compara o mínimo com
// d_del(G), o menor nº de arestas de G a apagar para ficar cordal.
// Modo componentes (§5m): confere mínimo(A ⊔ B) = mínimo(A) + mínimo(B).
// Uso: node aresta-buracos.js buracos [nomes separados por vírgula] | ddel | componentes [quantos]
const modoB = process.argv[2];
if (modoB === 'buracos') {
const A = require('./aresta-minimo-medio.js');
const mk = (n, E) => { const g = Array(n).fill(0); for (const [i, j] of E) { g[i] |= 1 << j; g[j] |= 1 << i; } return g; };
const ciclo = (vs) => vs.map((v, i) => [v, vs[(i + 1) % vs.length]]);
const casos = {
  'C5': mk(5, ciclo([0,1,2,3,4])), 'C6': mk(6, ciclo([0,1,2,3,4,5])), 'C7': mk(7, ciclo([0,1,2,3,4,5,6])), 'C8': mk(8, ciclo([0,1,2,3,4,5,6,7])),
  '2C5 disjuntos': mk(10, [...ciclo([0,1,2,3,4]), ...ciclo([5,6,7,8,9])]),
  '2C5 com 1 vertice comum': mk(9, [...ciclo([0,1,2,3,4]), ...ciclo([4,5,6,7,8])]),
  '2C5 com 1 aresta comum': mk(8, [...ciclo([0,1,2,3,4]), ...ciclo([3,4,5,6,7])]),
  '2C5 ligados por tudo (join)': (() => { const E = [...ciclo([0,1,2,3,4]), ...ciclo([5,6,7,8,9])]; for (let i = 0; i < 5; i++) for (let j = 5; j < 10; j++) E.push([i, j]); return mk(10, E); })(),
  '3C5 com 1 vertice comum': mk(13, [...ciclo([0,1,2,3,4]), ...ciclo([4,5,6,7,8]), ...ciclo([4,9,10,11,12])]),
  'C5 + C6 com 1 vertice comum': mk(10, [...ciclo([0,1,2,3,4]), ...ciclo([4,5,6,7,8,9])]),
};
const sel = process.argv[3] ? process.argv[3].split(',') : Object.keys(casos);
for (const nome of sel) { const g = casos[nome], P = A.preparar(g), r = A.rng(7), t0 = Date.now();
  const melhor = Math.min(...Array(300).fill(0).map(() => A.guloso(P, r))), { val, estados, lb } = A.exato(P, melhor + 1, 5e6);
  console.log(`${nome} | n ${g.length} | M ${P.M} | piso M-alfa ${A.cota(P, 0n)} | minimo ${val === null ? 'entre ' + lb + ' e ' + melhor : val} | melhor guloso ${melhor} | estados ${estados} | ${Date.now() - t0} ms`); }
} else if (modoB === 'ddel') {
const K = require('./aresta-passo-k4.js'), A = require('./aresta-minimo-medio.js');
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const ehClique = (h, S) => { let x = S; while (x) { const v = 31 - Math.clz32(x); x &= ~(1 << v); if (x & ~h[v]) return false; } return true; };
function cordal(h) { const n = h.length; let vivo = 2 ** n - 1;
  for (;;) { if (!vivo) return true; let a = -1; for (let v = 0; v < n; v++) if (vivo >> v & 1 && ehClique(h, h[v] & vivo)) { a = v; break; } if (a < 0) return false; vivo &= ~(1 << a); } }
function ddel(g) { const n = g.length, E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (g[i] >> j & 1) E.push([i, j]);
  for (let k = 0; k <= E.length; k++) { // subconjuntos de tamanho k
    const rec = (start, left, h) => { if (!left) return cordal(h); for (let i = start; i <= E.length - left; i++) { const [a, b] = E[i], h2 = h.slice(); h2[a] &= ~(1 << b); h2[b] &= ~(1 << a); if (rec(i + 1, left - 1, h2)) return true; } return false; };
    if (rec(0, k, g.slice())) return k; } }
const tab = new Map(); let t = 0, ge = 0, eqmax = 0; const contra = [];
for (const n of [5, 6, 7]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
  const tot = 2 ** pares.length, amostra = n <= 6 ? null : 1500; let s = 12345 + n;
  for (let q = 0; q < (amostra || tot); q++) { s = (s * 1103515245 + 12345) % 2147483648; const E = amostra ? s % tot : q, g = Array(n).fill(0);
    pares.forEach(([i, j], k) => { if (Math.floor(E / 2 ** k) % 2) { g[i] |= 1 << j; g[j] |= 1 << i; } });
    const P = A.preparar(g); if (P.M > 14) continue; t++;
    const m = K.minRuins(g, 'aresta'), lb = A.cota(P, 0n), d = ddel(g);
    if (m >= d) ge++; else if (contra.length < 3) contra.push('min<ddel ' + JSON.stringify(g) + ` min ${m} ddel ${d}`);
    if (m === Math.max(lb, d)) eqmax++; else if (contra.length < 6) contra.push('max falha ' + JSON.stringify(g) + ` min ${m} piso ${lb} ddel ${d}`); } }
console.log('grafos', t, '| min >= d_del em', ge, '| min = max(piso, d_del) em', eqmax); contra.forEach(c => console.log(c));
} else if (modoB === 'componentes') {   // §5m: mínimo de G = A ⊔ B (sem arestas entre A e B) contra mínimo(A) + mínimo(B)
const A = require('./aresta-minimo-medio.js');
const minimo = g => { const P = A.preparar(g), r = A.rng(3); if (!P.M) return { v: 0, piso: 0 }; const UB = Math.min(...Array(100).fill(0).map(() => A.guloso(P, r))) + 1, x = A.exato(P, UB, 3e6); return { v: x.val, piso: A.cota(P, 0n) }; };
const aleatG = (n, p, r) => { const g = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= 1 << j; g[j] |= 1 << i; } return g; };
const uniao = (a, b) => [...a, ...b.map(m => m << a.length)];
const r = A.rng(2026); let t = 0, ig = 0, igPiso = 0, abertos = 0; const contra = [];
for (let q = 0; q < Number(process.argv[3] || 300); q++) { const n1 = 3 + Math.floor(r() * 3), n2 = 3 + Math.floor(r() * 3); if (n1 + n2 > 9) continue;
  const a = aleatG(n1, .3 + .5 * r(), r), b = aleatG(n2, .3 + .5 * r(), r), g = uniao(a, b);
  const ma = minimo(a), mb = minimo(b), mg = minimo(g); if (ma.v === null || mb.v === null || mg.v === null) { abertos++; continue; } t++;
  if (mg.v === ma.v + mb.v) ig++; else if (contra.length < 5) contra.push(JSON.stringify([a, b]) + ` min(G) ${mg.v} min(A)+min(B) ${ma.v + mb.v}`);
  if (mg.piso === ma.piso + mb.piso) igPiso++; }
console.log('pares', t, '| abertos (limite)', abertos, '| min(A u B) = min(A) + min(B) em', ig, '| piso(A u B) = piso(A) + piso(B) em', igPiso); contra.forEach(c => console.log(c));
} else console.log('uso: buracos [nomes] | ddel | componentes [quantos]');
