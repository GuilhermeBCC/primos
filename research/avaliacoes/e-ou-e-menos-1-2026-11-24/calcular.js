// research-meta
// id: research.avaliacoes.e-ou-e-menos-1-2026-11-24.calcular
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Gera todos os numeros citados em nota.md. Deterministico, sem tempo nem semente.
// Uso: node research/avaliacoes/e-ou-e-menos-1-2026-11-24/calcular.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/calcular.saida.txt
'use strict';

const E = Math.E;
const zeta = (s) => { let t = 0; for (let n = 1; n <= 2e6; n++) { const v = n ** -s; if (v < 1e-20) break; t += v; } return t; };

console.log('## A. as duas constantes');
console.log('e   =', E);
console.log('e-1 =', E - 1);
let sFat0 = 0, sFat1 = 0, f = 1;
for (let k = 0; k <= 15; k++) { if (k > 0) f *= k; sFat0 += 1 / f; if (k >= 1) sFat1 += 1 / f; }
console.log('soma 1/k!, k=0..15 =', sFat0);
console.log('soma 1/k!, k=1..15 =', sFat1);
console.log('juros continuos, saldo (1+1/n)^n, n=1e6 =', (1 + 1e-6) ** 1e6);
console.log('juros continuos, lucro (1+1/n)^n - 1, n=1e6 =', (1 + 1e-6) ** 1e6 - 1);

console.log('\n## B. regra de partida (Euler explicito, passo 1e-6, de x=0 a x=1)');
{ const N = 1e6, h = 1 / N; let a = 1, g = 0;
  for (let i = 0; i < N; i++) { a += h * a; g += h * (g + 1); }
  console.log("f(0)=1, f'=f     -> f(1) =", a);
  console.log("g(0)=0, g'=g+1   -> g(1) =", g); }

console.log('\n## C. inclinacao de B^x em x=0 (diferenca finita, h=1e-8) contra ln(B)');
for (const [nome, B] of [['e', E], ['e-1', E - 1], ['2', 2], ['3', 3]]) {
  const h = 1e-8;
  console.log(`base ${nome}: inclinacao = ${((B ** h - 1) / h).toFixed(6)}   ln = ${Math.log(B).toFixed(6)}`);
}

console.log('\n## D. e^x - 1 para x pequeno');
console.log('x=1e-12  Math.exp(x)-1 =', Math.exp(1e-12) - 1, '  Math.expm1(x) =', Math.expm1(1e-12));

console.log('\n## E. zeta(s) - 1');
for (const s of [2, 3, 4, 5, 10]) console.log(`zeta(${s})-1 = ${(zeta(s) - 1).toFixed(6)}`);
console.log('termo do n=1: 1/1^2 =', 1 / 1 ** 2, ' 1/1^3 =', 1 / 1 ** 3, ' 1/1^10 =', 1 / 1 ** 10);

console.log('\n## F. soma por linha: sum_{s>=2} 1/n^s contra 1/(n(n-1))');
for (const n of [2, 3, 4, 5]) { let r = 0; for (let s = 2; s <= 200; s++) r += n ** -s;
  console.log(`n=${n}: linha = ${r.toFixed(6)}   1/(n(n-1)) = ${(1 / (n * (n - 1))).toFixed(6)}`); }

console.log('\n## G. escada telescopica: soma n=2..M de 1/(n(n-1)) contra 1 - 1/M');
for (const M of [2, 3, 4, 10, 200000]) { let t = 0; for (let n = 2; n <= M; n++) t += 1 / (n * (n - 1));
  console.log(`M=${M}: soma = ${t.toFixed(6)}   1-1/M = ${(1 - 1 / M).toFixed(6)}`); }

console.log('\n## H. somar zeta(s) com e sem o termo do n=1, s=2..K');
for (const K of [3, 5, 10, 20, 40]) { let com = 0, sem = 0;
  for (let s = 2; s <= K; s++) { const v = zeta(s); com += v; sem += v - 1; }
  console.log(`K=${K}: soma zeta = ${com.toFixed(6)}   soma zeta-1 = ${sem.toFixed(6)}   parcelas = ${K - 1}`); }

console.log('\n## I. Bell por recorrencia contra Dobinski (1/e) sum k^n/k!');
{ const B = [1]; const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  for (let n = 0; n < 10; n++) { let s = 0; for (let k = 0; k <= n; k++) s += C(n, k) * B[k]; B.push(s); }
  for (const n of [3, 5, 9]) { let d = 0, ff = 1; for (let k = 0; k < 60; k++) { if (k > 0) ff *= k; d += k ** n / ff; }
    console.log(`Bell(${n}): recorrencia = ${B[n]}   Dobinski = ${(d / E).toFixed(6)}`); } }

console.log('\nmotor=node ' + process.version);
