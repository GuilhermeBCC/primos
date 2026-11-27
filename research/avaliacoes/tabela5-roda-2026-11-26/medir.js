// research-meta
// id: research.avaliacoes.tabela5-roda-2026-11-26.medir
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
// Mede o que as colunas da Tabela 5 do site (public/app.js, preencherTabela5/getCoefs) carregam.
//   1) se p = 1 + 30*c30 + 6*c6 + 2*c2 e exato (as colunas so reescrevem p);
//   2) para M primorial, quantos pares de classes (a,b) com a*b = N mod M existem para cada N;
//   3) se o par verdadeiro (p mod 30, q mod 30) e sempre compativel com N mod 30;
//   4) fracao de inteiros que a roda mod M deixa como candidato a fator.
// Uso: node research/avaliacoes/tabela5-roda-2026-11-26/medir.js > research/avaliacoes/tabela5-roda-2026-11-26/medir.saida.txt
'use strict';
const LIM = 200000;
const crivo = new Uint8Array(LIM + 1).fill(1); crivo[0] = crivo[1] = 0;
for (let i = 2; i * i <= LIM; i++) if (crivo[i]) for (let j = i * i; j <= LIM; j += i) crivo[j] = 0;
const primos = []; for (let i = 5; i <= LIM; i++) if (crivo[i]) primos.push(i);
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };

// 1) (c6,c2) determinam p mod 30? getCoefs: rem=p-1; c30=floor(rem/30); rem%=30; c6=floor(rem/6); rem%=6; c2=floor(rem/2)
let falhas = 0;
for (const p of primos) {
  const r = p - 1, c30 = Math.floor(r / 30), c6 = Math.floor((r % 30) / 6), c2 = Math.floor((r % 6) / 2);
  if (1 + 30 * c30 + 6 * c6 + 2 * c2 !== p) falhas++;
}
console.log(`1) p = 1 + 30*c30 + 6*c6 + 2*c2 exato: falhas=${falhas} em ${primos.length} primos 5..${LIM}`);

// 2) Para modulo M primorial, quantos pares de classes (a,b) com a*b = N mod M existem, vs classes totais
for (const M of [30, 210, 2310]) {
  const unid = []; for (let a = 1; a < M; a++) if (gcd(a, M) === 1) unid.push(a);
  const contagens = new Set();
  for (const n of unid) { let k = 0; for (const a of unid) for (const b of unid) if ((a * b) % M === n) k++; contagens.add(k); }
  console.log(`2) M=${M}: classes=${unid.length}; pares (a,b) com a*b=N mod M, por N: ${[...contagens].join(',')}`);
}

// 3) Semiprimos N=p*q<=X com 5<=p<=q: o par verdadeiro esta sempre na lista mod 30? e quantos q candidatos sobram
const X = 1000000; let total = 0, dentro = 0;
for (let i = 0; i < primos.length && primos[i] * primos[i] <= X; i++)
  for (let j = i; j < primos.length && primos[i] * primos[j] <= X; j++) {
    const p = primos[i], q = primos[j], N = p * q; total++;
    if (((p % 30) * (q % 30)) % 30 === N % 30) dentro++;
  }
console.log(`3) semiprimos p*q<=${X}, 5<=p<=q: ${total}; par verdadeiro compativel mod 30: ${dentro}`);

// 4) Fracao de candidatos p<=sqrt(N) eliminados pela roda mod 30 (vs testar todos os inteiros)
for (const M of [30, 210, 2310]) {
  let u = 0; for (let a = 1; a < M; a++) if (gcd(a, M) === 1) u++;
  console.log(`4) M=${M}: fracao de inteiros que sobram como candidato = ${u}/${M} = ${(u / M).toFixed(4)}`);
}
console.log(`motor: node ${process.version}`);
