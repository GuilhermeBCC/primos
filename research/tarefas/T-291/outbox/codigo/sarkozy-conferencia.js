#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-291.codigo.sarkozy-conferencia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// executor: cientista-t291
// comando: node sarkozy-conferencia.js
//
// PRE-REGISTRO (escrito antes de qualquer execucao deste script).
//
// Contexto. Uma fonte SECUNDARIA (MathWorld, "Sarkozy's Theorem", lida por resumo de WebFetch,
// atribuindo a Sarkozy 1985, J. Number Theory 20, 70-80, nao lido) escreve
//   ln s(n) ~ (sqrt(2) - 2) * zeta(1/2) * sqrt(n),   s(n) = "square part" de C(2n,n).
// O repositorio escreve, para N = 2n e theta = 1/2,
//   C_inf(1/2) = 1/2 + eta(1/2),  eta(1/2) = (1 - sqrt 2) zeta(1/2) = 0,60490.
// Identidade algebrica: (sqrt2 - 2) zeta(1/2) sqrt(n) = (1 - sqrt2) zeta(1/2) sqrt(2n)
// (porque (sqrt2 - 2)/sqrt2 = 1 - sqrt2). Logo a expressao da fonte e eta(1/2) * sqrt(N).
//
// Definicoes (N = 2n, p primo, v = v_p(C(2n,n)) = soma_i floor(N/p^i) - 2 floor(n/p^i)):
//   S_smooth = soma_{p<=sqrt N} v ln p                (a quantidade de C-091 e OP-981)
//   S_sq     = soma_{p<=sqrt N} 2*floor(v/2) ln p     (log do MAIOR QUADRADO que divide C(2n,n))
//   S_full   = soma_{p<=sqrt N, v>=2} v ln p          (log da parte quadrada-cheia)
//   S_sf     = soma_{p<=sqrt N} (v mod 2) ln p        (parte livre de quadrados dos primos <= sqrt N)
//   S_g1     = soma_{p<=sqrt N} g1(p) ln p, g1 = floor(N/p) - 2 floor(n/p)  (parcela i=1)
// Identidades exatas: S_smooth = S_sq + S_sf. Para p > sqrt N, v<=1 e nao entra em S_sq.
//
// Hipoteses.
//   H_A: S_sq / sqrt(N) -> eta(1/2) = 0,60490 (leitura "square part = maior quadrado divisor").
//   H_B: leitura alternativa "s(n) = raiz do maior quadrado" (C(2n,n) = t * s^2), ln s = S_sq/2:
//        (S_sq/2)/sqrt(n) -> (sqrt2 - 2) zeta(1/2) = 0,85556.
//   O script calcula as duas razoes e compara cada uma com a expressao da fonte; o criterio
//   abaixo esta fixado antes de rodar, e nao se escolhe a leitura pela proximidade a posteriori.
//   Predicao (escrita antes de rodar): so a leitura A coincide (S_sq/sqrt(N) -> 0,6049, por
//   T-288 Teorema A com i>=2 mais a media 1/2 da parcela i=1 retirada pela paridade); a leitura
//   B ficaria fora por fator 2. Se for o contrario, a predicao esta errada e isso se reporta.
// Criterio de sucesso (por escala, N >= 1e12): media de 20 amostras de ln(quadrado)/sqrt(n) dentro de
//   1,0 % de (sqrt2 - 2) zeta(1/2) [leitura A: "s = maior quadrado", ln s := S_sq]  OU
//   ln(raiz)/sqrt(n) = S_sq/(2 sqrt n) dentro de 1,0 % de (sqrt2-2) zeta(1/2) [leitura B].
// Criterio de morte (da conferencia, nao da tarefa): nenhuma das duas leituras dentro de 3 % em
//   N >= 1e12, ou deriva monotonica afastando-se. Se morrer, a atribuicao da fonte secundaria
//   a constante NAO se sustenta e a precedencia de theta = 1/2 volta a "nao achada".
// Rigor pretendido: R1 (numerico, 5 escalas, 20 amostras por escala, PRNG com seed fixa).
// Aviso: a correcao de ordem N^(-1/6) (parcelas i>=3 de T-288) faz as razoes se aproximarem do
// limite por cima/por baixo com erro de ordem 0,1 a 1 % em N entre 1e12 e 1e14.
"use strict";

function principal() {

// ---------- ground truth (verificado no proprio output; falhou, nada vale) ----------
const LIM = 15_000_000;
const sieve = new Uint8Array(LIM + 1);
const primes = [];
for (let i = 2; i <= LIM; i += 1) {
  if (!sieve[i]) { primes.push(i); for (let j = i * i; j <= LIM; j += i) sieve[j] = 1; }
}
function piDe(x) { let lo = 0, hi = primes.length; while (lo < hi) { const m = (lo + hi) >> 1; if (primes[m] <= x) lo = m + 1; else hi = m; } return lo; }
const verdade = [[1e6, 78498], [1e7, 664579]];
let gtOk = true;
for (const [x, pi] of verdade) { const got = piDe(x); const ok = got === pi; gtOk = gtOk && ok; console.log(`ground truth pi(${x}) = ${got} esperado ${pi} ${ok ? "OK" : "FALHOU"}`); }

// zeta(1/2) por Euler-Maclaurin, M = 1000, e controle zeta(2) = pi^2/6
function zeta(s, M = 1000) {
  let t = 0;
  for (let k = 1; k < M; k += 1) t += Math.pow(k, -s);
  t += Math.pow(M, 1 - s) / (s - 1) + 0.5 * Math.pow(M, -s) + (s / 12) * Math.pow(M, -s - 1)
    - (s * (s + 1) * (s + 2) / 720) * Math.pow(M, -s - 3)
    + (s * (s + 1) * (s + 2) * (s + 3) * (s + 4) / 30240) * Math.pow(M, -s - 5);
  return t;
}
const z2 = zeta(2), z2ref = Math.PI * Math.PI / 6;
const z12 = zeta(0.5);
const z12tab = -1.4603545088095868; // valor tabelado de zeta(1/2), usado SO como controle
console.log(`controle zeta(2) = ${z2.toPrecision(15)} contra pi^2/6 = ${z2ref.toPrecision(15)} |dif| = ${Math.abs(z2 - z2ref).toExponential(2)}`);
console.log(`zeta(1/2) calculada = ${z12.toPrecision(15)} contra tabelado ${z12tab} |dif| = ${Math.abs(z12 - z12tab).toExponential(2)}`);
if (!gtOk || Math.abs(z2 - z2ref) > 1e-12 || Math.abs(z12 - z12tab) > 1e-9) { console.log("GROUND TRUTH FALHOU: nenhum resultado abaixo vale"); process.exit(1); }

const eta12 = (1 - Math.SQRT2) * z12;
const fonte = (Math.SQRT2 - 2) * z12; // expressao atribuida a Sarkozy, coeficiente de sqrt(n)
console.log(`eta(1/2) = (1 - sqrt2) zeta(1/2) = ${eta12.toFixed(10)}`);
console.log(`expressao da fonte (sqrt2 - 2) zeta(1/2) = ${fonte.toFixed(10)}`);
console.log(`identidade: fonte*sqrt(n) = eta12*sqrt(2n): fonte/sqrt2 = ${(fonte / Math.SQRT2).toFixed(10)} vs eta12 = ${eta12.toFixed(10)}`);
console.log(`C_inf(1/2) = 1/2 + eta(1/2) = ${(0.5 + eta12).toFixed(10)}`);

// ---------- aritmetica exata em Number (inteiros < 2^53) ----------
function fl(a, b) { return (a - (a % b)) / b; }

function medir(n) {
  const N = 2 * n, raiz = Math.floor(Math.sqrt(N)); let r = raiz;
  while ((r + 1) * (r + 1) <= N) r += 1; while (r * r > N) r -= 1;
  let smooth = 0, sq = 0, full = 0, sf = 0, g1s = 0;
  for (let k = 0; k < primes.length; k += 1) {
    const p = primes[k]; if (p > r) break;
    let v = 0, q = p, g1 = 0, first = true;
    while (q <= N) { const g = fl(N, q) - 2 * fl(n, q); v += g; if (first) { g1 = g; first = false; } q *= p; }
    const lp = Math.log(p);
    smooth += v * lp; sq += 2 * Math.floor(v / 2) * lp; sf += (v % 2) * lp; g1s += g1 * lp; if (v >= 2) full += v * lp;
  }
  return { N, rootN: Math.sqrt(N), smooth, sq, full, sf, g1: g1s };
}

// PRNG com seed fixa (mulberry32), seed = 291
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mulberry32(291);

// validacao do contador contra definicao direta (BigInt, C(2n,n) fatorado por Kummer/carries) em n pequeno
function vKummer(n, p) { // numero de carries em n + n na base p
  let carries = 0, c = 0, a = n;
  while (a > 0 || c > 0) { const d = a % p; const s = 2 * d + c; if (s >= p) { carries += 1; c = 1; } else c = 0; a = Math.floor(a / p); }
  return carries;
}
let discord = 0;
for (let n = 1; n <= 3000; n += 1) {
  const N = 2 * n; let r = Math.floor(Math.sqrt(N)); while ((r + 1) * (r + 1) <= N) r += 1;
  for (const p of primes) { if (p > N) break; let v = 0, q = p; while (q <= N) { v += fl(N, q) - 2 * fl(n, q); q *= p; } if (v !== vKummer(n, p)) discord += 1; }
}
console.log(`validacao interna: v_p por Legendre contra carries de Kummer, n=1..3000, todos os primos p<=2n: ${discord} discordancias`);
if (discord) { console.log("VALIDACAO FALHOU"); process.exit(1); }

// ---------- varredura ----------
const escalas = [5e5, 5e7, 5e9, 5e11, 5e13];
const linhas = [];
console.log("\nescala_n0;amostras;N_medio;smooth/sqrtN media;sd;sq/sqrtN media;sd;sq/sqrtN/eta12;(sq/2)/sqrt(n) media;sf/sqrtN media;g1/sqrtN media;smooth/(sqrtN*(1/2+eta12))");
for (const n0 of escalas) {
  const A = { smooth: [], sq: [], sqn: [], sqhalf: [], sf: [], g1: [], full: [] };
  let Nm = 0;
  for (let s = 0; s < 20; s += 1) {
    const n = Math.floor(n0 * (1 + rnd()));
    const m = medir(n); Nm += m.N / 20;
    A.smooth.push(m.smooth / m.rootN); A.sq.push(m.sq / m.rootN); A.sqhalf.push((m.sq / 2) / Math.sqrt(n));
    A.sqn.push(m.sq / Math.sqrt(n)); A.sf.push(m.sf / m.rootN); A.g1.push(m.g1 / m.rootN); A.full.push(m.full / m.rootN);
  }
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const sd = (a) => { const mu = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - mu) * (y - mu), 0) / (a.length - 1)); };
  const row = [n0.toExponential(0), 20, Nm.toExponential(3), mean(A.smooth).toFixed(5), sd(A.smooth).toFixed(5), mean(A.sq).toFixed(5), sd(A.sq).toFixed(5),
    (mean(A.sq) / eta12).toFixed(5), mean(A.sqhalf).toFixed(5), mean(A.sf).toFixed(5), mean(A.g1).toFixed(5), (mean(A.smooth) / (0.5 + eta12)).toFixed(5)];
  linhas.push({ n0, mean_sq_sqrtN: mean(A.sq), mean_sqn: mean(A.sqn), mean_sqhalf: mean(A.sqhalf), min_sq: Math.min(...A.sq), max_sq: Math.max(...A.sq),
    mean_smooth: mean(A.smooth), mean_sf: mean(A.sf), mean_g1: mean(A.g1), mean_full: mean(A.full) });
  console.log(row.join(";"));
}

console.log("\nLeitura A (ln s := ln do maior quadrado = S_sq): S_sq/sqrt(n) contra (sqrt2-2)zeta(1/2) = " + fonte.toFixed(5));
console.log("Leitura B (ln s := ln da raiz do maior quadrado = S_sq/2): (S_sq/2)/sqrt(n) contra o mesmo valor");
console.log("escala_n0;A: S_sq/sqrt(n) media;erro rel;B: (S_sq/2)/sqrt(n) media;erro rel;min,max de S_sq/sqrtN (20 amostras)");
let sucessoA = true, sucessoB = true, algumaAcima12 = false;
for (const l of linhas) {
  const eA = l.mean_sqn / fonte - 1, eB = l.mean_sqhalf / fonte - 1;
  console.log([l.n0.toExponential(0), l.mean_sqn.toFixed(5), (100 * eA).toFixed(3) + "%", l.mean_sqhalf.toFixed(5), (100 * eB).toFixed(3) + "%", l.min_sq.toFixed(5) + "," + l.max_sq.toFixed(5)].join(";"));
  if (2 * l.n0 >= 1e12) { algumaAcima12 = true; if (Math.abs(eA) > 0.01) sucessoA = false; if (Math.abs(eB) > 0.01) sucessoB = false; }
}
console.log(`\ncriterio (N>=1e12, 1,0 %): leitura A ${sucessoA ? "PASSA" : "NAO passa"}; leitura B ${sucessoB ? "PASSA" : "NAO passa"}  [escalas com N>=1e12 presentes: ${algumaAcima12}]`);
console.log("estado de execucao: " + ((sucessoA || sucessoB) ? "passou" : "falhou") + " (estado de execucao nao e hipotese provada)");
}

if (require.main === module) principal();
module.exports = { principal };
