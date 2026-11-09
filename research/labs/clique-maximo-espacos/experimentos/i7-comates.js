// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i7-comates
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "voltar ao I7"; consolidado §6i; OP-972). I7 = Σ_S x^|S| y^e(S).
// Lema de colagem (provado no §6i): se I7(G0) = I7(H0) e I7(G0 − c) = I7(H0 − q), então para TODO grafo F e TODO
// conjunto R ⊆ V(F), colar F em G0 ligando c a R e colar F em H0 ligando q a R dá grafos com o mesmo I7.
// Base achada por i7-unicicos.js (n=9):
//   G0 = triângulo {t1,t2,r} + caminho r–c–d1–d2–d3–d4–d5 (conexo)
//   H0 = K3 ∪ (C4 p–q–s–t–p com caminho p–e1–e2)            (desconexo)
// Este script (1) confere as duas igualdades exatas da base (é a prova computacional da hipótese do lema);
// (2) testa o lema em F aleatórios (até |F| = 6, n ≤ 15), por força bruta.
// Base 2 (§6j, achada por i7-bipartido.js, n=8): G0b bipartido [2-4 3-4 1-5 3-5 1-6 2-6 0-7 5-7 6-7], c=2;
//   H0b não-bipartido [1-3 2-4 4-5 2-6 3-6 5-6 0-7 1-7 5-7], q=1. Colagens com F = floresta aleatória, cada árvore
//   ligada por UM vértice (G_F continua bipartido; H_F contém H0b, que tem ciclo ímpar).
// Uso: node i7-comates.js <amostras>
'use strict';
const AM = +(process.argv[2] || 300);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function i7(n, adj, sem = -1) { const N = 1 << n, e = new Uint8Array(N), W = n * (n - 1) / 2 + 1, t = new Map();
  for (let S = 0; S < N; S++) { if (S && 1) {} if (sem >= 0 && (S >> sem & 1)) continue;
    if (S) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); e[S] = e[R] + pc(adj[i] & R); }
    const k = pc(S) + ',' + e[S]; t.set(k, (t.get(k) || 0) + 1); }
  return [...t].sort().join(';'); }
function grafo(n, arestas) { const a = Array(n).fill(0); for (const [u, v] of arestas) { a[u] |= 1 << v; a[v] |= 1 << u; } return a; }
// G0: t1=0 t2=1 r=2 c=3 d1..d5=4..8
const G0 = [[0,1],[1,2],[0,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]], c = 3;
// H0: K3 = 0,1,2; C4 p=3 q=4 s=5 t=6; e1=7 e2=8
const H0 = [[0,1],[1,2],[0,2],[3,4],[4,5],[5,6],[6,3],[3,7],[7,8]], q = 4;
const a1 = i7(9, grafo(9, G0)) === i7(9, grafo(9, H0)), a2 = i7(9, grafo(9, G0), c) === i7(9, grafo(9, H0), q);
console.log(`base: I7(G0) = I7(H0)? ${a1}   I7(G0 − c) = I7(H0 − q)? ${a2}`);
// controle negativo: outro vértice de H0 no lugar de q deve falhar
let neg = 0; for (let v = 0; v < 9; v++) if (v !== q && i7(9, grafo(9, G0), c) === i7(9, grafo(9, H0), v)) neg++;
console.log(`controle: outros vértices v de H0 com I7(H0 − v) = I7(G0 − c): ${neg}`);
let rng = 12345; const rnd = k => { rng = (rng * 1103515245 + 12345) & 0x7fffffff; return rng % k; };
let ok = 0, falha = 0, conexoG = 0, desconexoH = 0;
const conexo = (n, a) => { let vis = 1, fr = 1; while (fr) { let nx = 0; for (let x = fr; x; x &= x - 1) nx |= a[31 - Math.clz32(x & -x)]; nx &= ~vis; vis |= nx; fr = nx; } return vis === (1 << n) - 1; };
for (let s = 0; s < AM; s++) { const f = 1 + rnd(6), arF = [];
  for (let i = 0; i < f; i++) for (let j = i + 1; j < f; j++) if (rnd(100) < 40) arF.push([9 + i, 9 + j]);
  const R = []; for (let i = 0; i < f; i++) if (rnd(2)) R.push(9 + i); if (!R.length) R.push(9);
  const n = 9 + f, G = grafo(n, G0.concat(arF, R.map(v => [c, v]))), H = grafo(n, H0.concat(arF, R.map(v => [q, v])));
  if (i7(n, G) === i7(n, H)) ok++; else falha++; if (conexo(n, G)) conexoG++; if (!conexo(n, H)) desconexoH++; }
console.log(`colagens aleatórias: ${AM}; I7 igual: ${ok}; diferente: ${falha}; G conexo: ${conexoG}; H desconexo: ${desconexoH}`);

// --- base 2: bipartido × não-bipartido
const bip = (n, a) => { const cor = Array(n).fill(-1); for (let s = 0; s < n; s++) if (cor[s] < 0) { cor[s] = 0; const f = [s]; while (f.length) { const v = f.pop(); for (let w = 0; w < n; w++) if (a[v] >> w & 1) { if (cor[w] < 0) { cor[w] = 1 - cor[v]; f.push(w); } else if (cor[w] === cor[v]) return false; } } } return true; };
const G0b = [[2,4],[3,4],[1,5],[3,5],[1,6],[2,6],[0,7],[5,7],[6,7]], cb = 2, H0b = [[1,3],[2,4],[4,5],[2,6],[3,6],[5,6],[0,7],[1,7],[5,7]], qb = 1;
console.log(`base 2: I7(G0b) = I7(H0b)? ${i7(8, grafo(8, G0b)) === i7(8, grafo(8, H0b))}   I7(G0b − c) = I7(H0b − q)? ${i7(8, grafo(8, G0b), cb) === i7(8, grafo(8, H0b), qb)}   G0b bipartido? ${bip(8, grafo(8, G0b))}  H0b bipartido? ${bip(8, grafo(8, H0b))}`);
let ok2 = 0, f2 = 0, bipG = 0, naoBipH = 0, conG = 0;
for (let s = 0; s < AM; s++) { const f = 1 + rnd(7), arF = [], R = []; let raiz = 8;
  for (let i = 1; i < f; i++) { if (rnd(3) === 0) { R.push(raiz); raiz = 8 + i; } else arF.push([8 + i, 8 + rnd(i)]); }
  // cada árvore é um bloco contíguo começando em 'raiz'; garante que a aresta interna não cruza blocos
  R.push(raiz);
  const ok = arF.every(([u, v]) => { const bl = x => R.filter(r => r <= x).length; return bl(u) === bl(v); });
  if (!ok) { s--; continue; }
  const n = 8 + f, G = grafo(n, G0b.concat(arF, R.map(v => [cb, v]))), H = grafo(n, H0b.concat(arF, R.map(v => [qb, v])));
  if (i7(n, G) === i7(n, H)) ok2++; else f2++; if (bip(n, G)) bipG++; if (!bip(n, H)) naoBipH++; if (conexo(n, G) && conexo(n, H)) conG++; }
console.log(`base 2, colagens de florestas: ${AM}; I7 igual: ${ok2}; diferente: ${f2}; G bipartido: ${bipG}; H não-bipartido: ${naoBipH}; ambos conexos: ${conG}`);
