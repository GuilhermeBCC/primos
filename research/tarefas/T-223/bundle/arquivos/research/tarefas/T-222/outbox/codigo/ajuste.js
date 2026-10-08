#!/usr/bin/env node
// research-meta
// id: T-222.codigo.ajuste-js
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-4), T-222
// /research-meta
//
// T-222 -- algebra linear EXATA sobre Q (BigInt), sem ponto flutuante.
// Eliminacao de Gauss-Jordan livre de fracoes: cada linha e mantida inteira e dividida pelo
// mdc de suas entradas apos cada passo. Posto exato, consistencia de A x = y, solucao
// particular (variaveis livres = 0) como racionais, e base do nucleo de A (colinearidades).
//
// Veredito (bundle/instrucoes.md secao 3):
//   FECHA          sse posto(A) = posto([A|y]) e excesso = equacoes - parametros >= 10
//   NAO FECHA      sse posto([A|y]) > posto(A)
//   INDETERMINADO  consistente com excesso < 10

"use strict";

function babs(a) { return a < 0n ? -a : a; }
function bgcd(a, b) { a = babs(a); b = babs(b); while (b) { [a, b] = [b, a % b]; } return a; }

function normalizarLinha(r) {
  let g = 0n;
  for (const v of r) { if (v !== 0n) { g = bgcd(g, v); if (g === 1n) break; } }
  if (g > 1n) for (let i = 0; i < r.length; i++) r[i] /= g;
}

// reduz M (array de linhas BigInt) in-place ate forma escalonada reduzida (pivos nao unitarios)
// considerando so as primeiras `ncols` colunas para escolher pivo. Devolve lista de colunas-pivo.
function reduzir(M, ncols) {
  const piv = [];
  let r = 0;
  for (let c = 0; c < ncols && r < M.length; c++) {
    let k = -1;
    for (let i = r; i < M.length; i++) if (M[i][c] !== 0n) { k = i; break; }
    if (k < 0) continue;
    [M[r], M[k]] = [M[k], M[r]];
    const pr = M[r];
    for (let i = 0; i < M.length; i++) {
      if (i === r || M[i][c] === 0n) continue;
      const f = M[i][c], p = pr[c];
      const row = M[i];
      for (let j = 0; j < row.length; j++) row[j] = row[j] * p - pr[j] * f;
      normalizarLinha(row);
    }
    normalizarLinha(pr);
    piv.push(c);
    r++;
  }
  return piv;
}

function posto(A) {
  const M = A.map((r) => r.slice());
  return reduzir(M, M[0] ? M[0].length : 0).length;
}

// fracao reduzida
function frac(n, d) {
  if (d < 0n) { n = -n; d = -d; }
  const g = bgcd(n, d) || 1n;
  return { n: n / g, d: d / g };
}
function fracStr(f) { return f.d === 1n ? `${f.n}` : `${f.n}/${f.d}`; }

// ajusta y em A (linhas = equacoes). Devolve posto, consistencia, solucao particular, nucleo.
function ajustar(A, y) {
  const neq = A.length, npar = A[0].length;
  const Aug = A.map((r, i) => r.concat([y[i]]));
  const piv = reduzir(Aug, npar + 1);
  const postoAug = piv.length;
  const pivA = piv.filter((c) => c < npar);
  const postoA = pivA.length;
  const consistente = postoAug === postoA;
  let solucao = null;
  if (consistente) {
    solucao = new Array(npar).fill(null).map(() => frac(0n, 1n));
    pivA.forEach((c, idx) => { solucao[c] = frac(Aug[idx][npar], Aug[idx][c]); });
  }
  // nucleo de A: para cada coluna livre f, x_f = 1, x_c = -R[idx][f]/R[idx][c]
  const M = A.map((r) => r.slice());
  const pv = reduzir(M, npar);
  const livres = [];
  for (let c = 0; c < npar; c++) if (!pv.includes(c)) livres.push(c);
  const nucleo = livres.map((f) => {
    const v = new Array(npar).fill(null).map(() => frac(0n, 1n));
    v[f] = frac(1n, 1n);
    pv.forEach((c, idx) => { v[c] = frac(-M[idx][f], M[idx][c]); });
    return v;
  });
  const excesso = neq - npar;
  let veredito;
  if (!consistente) veredito = "NAO FECHA";
  else if (excesso >= 10) veredito = "FECHA";
  else veredito = "INDETERMINADO";
  return { equacoes: neq, parametros: npar, excesso, excessoSobrePosto: neq - postoA, postoA,
    postoAug, consistente, veredito, solucao, nucleo, livres };
}

// avalia sum_j x_j * col_j como fracao
function avaliar(solucao, linha) {
  let n = 0n, d = 1n;
  for (let j = 0; j < solucao.length; j++) {
    const s = solucao[j]; if (s.n === 0n) continue;
    n = n * s.d + s.n * linha[j] * d; d = d * s.d;
    const g = bgcd(n, d) || 1n; n /= g; d /= g;
  }
  return frac(n, d);
}

module.exports = { ajustar, posto, avaliar, frac, fracStr, reduzir };

if (require.main === module) {
  // autoteste: y = 21 + 14x - x^2 sobre x = 1..15, base {1,x,x^2,x^3} -> FECHA (excesso 11)
  const A = [], y = [];
  for (let x = 1n; x <= 15n; x++) { A.push([1n, x, x * x, x * x * x]); y.push(21n + 14n * x - x * x); }
  const r = ajustar(A, y);
  console.log(r.veredito, r.postoA, r.solucao.map(fracStr).join(" "), "(esperado FECHA 4 21 14 -1 0)");
  const y2 = y.slice(); y2[5] += 1n;
  console.log(ajustar(A, y2).veredito, "(esperado NAO FECHA)");
}
