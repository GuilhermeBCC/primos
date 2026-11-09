// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i7-floresta-cintura
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "voltar ao I7"; consolidado §6i; OP-972). I7 = Σ_S x^|S| y^e(S).
// Proposição (provada no §6i): cintura g = menor k com algum S, |S| = k, e(S) ≥ k (∞ se não há: floresta); e o
// número de ciclos de comprimento g é o coeficiente de x^g y^g. Este script CONFERE a leitura contra o cálculo
// direto (BFS) em todas as classes até NMAX.
// Uso: node i7-floresta-cintura.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs = require('fs');
const [dir, nmaxS] = process.argv.slice(2); const NMAX = +nmaxS;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const ler = n => { const b = fs.readFileSync(dir + '/c' + n + '.bin'), o = []; for (let i = 0; i < b.length; i += 8) o.push(b.readBigUInt64LE(i)); return o; };
const adjDe = (n, mask) => { const a = Array(n).fill(0); for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if ((mask >> BigInt(b * (b - 1) / 2 + x)) & 1n) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
// direto: cintura por BFS de cada vértice; nº de ciclos de comprimento g contando subconjuntos que induzem um ciclo
function direto(n, a) { let g = Infinity;
  for (let s = 0; s < n; s++) { const d = Array(n).fill(-1), p = Array(n).fill(-1); d[s] = 0; const f = [s];
    for (let i = 0; i < f.length; i++) { const v = f[i]; for (let w = 0; w < n; w++) if (a[v] >> w & 1) { if (d[w] < 0) { d[w] = d[v] + 1; p[w] = v; f.push(w); } else if (p[v] !== w) g = Math.min(g, d[v] + d[w] + 1); } } }
  return g; }
let falhas = 0, total = 0, florestas = 0;
for (let n = 1; n <= NMAX; n++) for (const mask of ler(n)) { const a = adjDe(n, mask), N = 1 << n, e = new Uint8Array(N); total++;
  let gI7 = Infinity, contaG = new Map();
  for (let S = 1; S < N; S++) { const i = 31 - Math.clz32(S), R = S ^ (1 << i); e[S] = e[R] + pc(a[i] & R); const k = pc(S); if (e[S] >= k) { if (k < gI7) gI7 = k; if (e[S] === k) contaG.set(k, (contaG.get(k) || 0) + 1); } }
  const gD = direto(n, a); if (gD === Infinity) florestas++;
  if (gI7 !== gD) falhas++;
  else if (gD !== Infinity) { // ciclos de comprimento g contados por S induzindo exatamente C_g: conferir com contagem por permutação
    // conta direto: subconjuntos de tamanho g cujo induzido é 2-regular e conexo
    let c = 0; for (let S = 1; S < N; S++) if (pc(S) === gD) { let ok = true; for (let x = S; x && ok; x &= x - 1) { const v = 31 - Math.clz32(x & -x); if (pc(a[v] & S) !== 2) ok = false; }
      if (ok) { let vis = S & -S, fr = vis; while (fr) { let nx = 0; for (let x = fr; x; x &= x - 1) nx |= a[31 - Math.clz32(x & -x)]; nx &= S & ~vis; vis |= nx; fr = nx; } if (vis === S) c++; } }
    if (c !== (contaG.get(gD) || 0)) falhas++; } }
console.log(`classes n=1..${NMAX}: ${total}; florestas: ${florestas}; cintura e nº de ciclos mínimos lidos do I7 ≠ cálculo direto: ${falhas}`);
