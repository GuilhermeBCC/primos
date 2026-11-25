// research-meta
// id: research.avaliacoes.e-ou-e-menos-1-2026-11-24.explorar-ln
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Explora o "novo ln" quando a constante e trocada por c = e-1. Dois candidatos:
//   (a) logaritmo na base c:   L(x) = ln(x)/ln(c)
//   (b) inverso de E(x)=e^x-1: P(y) = ln(1+y) = log1p(y)
// Uso: node research/avaliacoes/e-ou-e-menos-1-2026-11-24/explorar-ln.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/explorar-ln.saida.txt
'use strict';

const c = Math.E - 1, lnc = Math.log(c);
const L = (x) => Math.log(x) / lnc, P = Math.log1p, E = Math.expm1;
const f6 = (v) => v.toFixed(6);

console.log('## A. candidato (a): log na base c');
console.log('ln(c) =', f6(lnc), '  1/ln(c) =', f6(1 / lnc));
for (const x of [c, 2, Math.E, 10, 1e6]) console.log(`x=${f6(x)}  ln(x)=${f6(Math.log(x))}  L(x)=${f6(L(x))}  L(x)/ln(x)=${f6(L(x) / Math.log(x))}`);
{ const h = 1e-7; for (const x of [1, 2, 5]) console.log(`derivada de L em x=${x}: numerica=${f6((L(x + h) - L(x - h)) / (2 * h))}  1/x=${f6(1 / x)}  1/(x ln c)=${f6(1 / (x * lnc))}`); }
console.log('L(a*b) - (L(a)+L(b)), a=3, b=7:', (L(21) - L(3) - L(7)).toExponential(2));

console.log('\n## B. candidato (b): P(y) = ln(1+y), inverso de E');
console.log('P(c) =', f6(P(c)), '  P(0) =', P(0));
for (const y of [0.5, 1, 3]) console.log(`y=${y}: E(P(y))=${f6(E(P(y)))}  P(E(y))=${f6(P(E(y)))}`);
{ const h = 1e-7; for (const y of [0, 1, 4]) console.log(`derivada de P em y=${y}: numerica=${f6((P(y + h) - P(y - h)) / (2 * h))}  1/(1+y)=${f6(1 / (1 + y))}`); }
{ const y = 0.3; let s = 0; for (let k = 1; k <= 40; k++) s += (k % 2 ? 1 : -1) * y ** k / k;
  console.log(`serie y - y^2/2 + y^3/3 - ... em y=0.3 (40 termos) = ${f6(s)}   P(0.3) = ${f6(P(0.3))}`); }
{ const op = (u, v) => u + v + u * v;
  for (const [u, v] of [[0.5, 2], [1, 1], [3, 0.1]])
    console.log(`u=${u} v=${v}: u+v+uv=${f6(op(u, v))}  P(u+v+uv)=${f6(P(op(u, v)))}  P(u)+P(v)=${f6(P(u) + P(v))}`); }
console.log('P(y) - ln(y) para y grande:', [10, 1000, 1e6].map((y) => `y=${y}: ${(P(y) - Math.log(y)).toExponential(3)}`).join('  '));

console.log('\n## C. primos ate x: pi(x) contra x/ln(x), x/L(x), x/P(x)');
const N = 1e7, crivo = new Uint8Array(N + 1), primos = [];
for (let i = 2; i <= N; i++) { if (!crivo[i]) { primos.push(i); for (let j = i * i; j <= N; j += i) crivo[j] = 1; } }
for (const x of [1e3, 1e5, 1e7]) {
  let pi = 0; for (const p of primos) { if (p > x) break; pi++; }
  console.log(`x=${x}: pi=${pi}  x/ln=${f6(x / Math.log(x))}  x/L=${f6(x / L(x))}  x/P=${f6(x / P(x))}  pi*ln/x=${f6(pi * Math.log(x) / x)}  pi*L/x=${f6(pi * L(x) / x)}  pi*P/x=${f6(pi * P(x) / x)}`);
}

console.log('\n## D. zeta(s)-1 como "soma B" sobre primos: produto de (1+u_p) - 1, u_p = 1/(p^s-1)');
const zeta = (s) => { let t = 0; for (let n = 1; n <= 2e6; n++) { const v = n ** -s; if (v < 1e-20) break; t += v; } return t; };
for (const s of [2, 3]) {
  let prod = 1, somaP = 0;
  for (const p of primos) { const u = 1 / (p ** s - 1); prod *= 1 + u; somaP += P(u); }
  const z = zeta(s);
  console.log(`s=${s}: zeta(s)-1=${f6(z - 1)}  prod_p(1+u_p)-1=${f6(prod - 1)}  ln zeta(s)=${f6(Math.log(z))}  soma_p P(u_p)=${f6(somaP)}  primos usados=${primos.length}`);
}

console.log('\nmotor=node ' + process.version);
