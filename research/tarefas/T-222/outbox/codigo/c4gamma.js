#!/usr/bin/env node
// research-meta
// id: T-222.codigo.c4gamma-js
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-4), T-222
// /research-meta
//
// T-222 -- IMPLEMENTACAO 1 (JS) de c4(Gamma_n) e os invariantes da base M_d.
//
// Definicoes (bundle/instrucoes.md secao 2):
//   chi       = simbolo de Jacobi mod n (Legendre se n primo); chi(x) = 0 se gcd(x,n) > 1
//   S_n       = { x : chi(x) = 1 e chi(x-1) = 1 }; Gamma_n = Paley/Jacobi induzido em S_n
//   u_p       = A^2 - B^2, p = A^2 + B^2, A impar, B par
//   a_x       = -sum_t chi(t(t-1)(t-x));  T5 = sum_{x=2}^{n-1} chi(x) a_x^2 + (n-3)
//   alpha     = rota H (Hecke: 2(A^2-B^2) se p = 1 mod 4, 0 se p = 3 mod 4)
//               e rota E (coeficiente de q^n em eta(4z)^6 = q prod (1-q^{4m})^6)
//
// ALGORITMO de c4 (diferente do C++): bitsets de vizinhos SUPERIORES H[i];
//   para i, para j em H[i]: X = H[i] & H[j]; c3 += |X|; para k em X: c4 += |X & H[k]|.

"use strict";

function jacobi(a, n) {
  a = ((a % n) + n) % n;
  let r = 1;
  while (a !== 0) {
    while ((a & 1) === 0) { a >>= 1; const m = n & 7; if (m === 3 || m === 5) r = -r; }
    const t = a; a = n; n = t;
    if ((a & 3) === 3 && (n & 3) === 3) r = -r;
    a %= n;
  }
  return n === 1 ? r : 0;
}

function tabelaChi(n) {
  const chi = new Int8Array(n);
  for (let x = 0; x < n; x++) chi[x] = jacobi(x, n);
  return chi;
}

function ehPrimo(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

function conjuntoS(n, chi) {
  const S = [];
  for (let x = 0; x < n; x++) if (chi[x] === 1 && chi[(x - 1 + n) % n] === 1) S.push(x);
  return S;
}

function popcount32(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}

// c3 e c4 de Gamma_n por bitsets de vizinhos superiores
function cliquesGamma(n, chi) {
  chi = chi || tabelaChi(n);
  const S = conjuntoS(n, chi);
  const m = S.length;
  const W = Math.max(1, Math.ceil(m / 32));
  const H = new Uint32Array(m * W);
  for (let i = 0; i < m; i++)
    for (let j = i + 1; j < m; j++)
      if (chi[(((S[i] - S[j]) % n) + n) % n] === 1) H[i * W + (j >>> 5)] |= (1 << (j & 31)) >>> 0;
  let c3 = 0, c4 = 0;
  const X = new Uint32Array(W);
  for (let i = 0; i < m; i++) {
    for (let wi = 0; wi < W; wi++) {
      let bi = H[i * W + wi];
      while (bi) {
        const low = bi & -bi; const j = wi * 32 + (31 - Math.clz32(low)); bi = (bi ^ low) >>> 0;
        for (let w = 0; w < W; w++) { X[w] = H[i * W + w] & H[j * W + w]; c3 += popcount32(X[w]); }
        for (let wx = 0; wx < W; wx++) {
          let bx = X[wx];
          while (bx) {
            const lo = bx & -bx; const k = wx * 32 + (31 - Math.clz32(lo)); bx = (bx ^ lo) >>> 0;
            for (let w = 0; w < W; w++) c4 += popcount32(X[w] & H[k * W + w]);
          }
        }
      }
    }
  }
  return { n, S: m, c3, c4 };
}

// representacoes n = A^2 + B^2 com A impar, B par, A,B >= 0
function representacoes(n) {
  const reps = [];
  for (let A = 1; A * A <= n; A += 2) {
    const r = n - A * A; const B = Math.round(Math.sqrt(r));
    if (B * B === r && B % 2 === 0) reps.push({ A, B, u: A * A - B * B });
  }
  return reps;
}

function uPrimo(p) {
  const reps = representacoes(p);
  if (reps.length !== 1) throw new Error(`u_p: ${reps.length} representacoes para p=${p}`);
  return reps[0].u;
}

function T5(n, chi) {
  chi = chi || tabelaChi(n);
  let soma = 0;
  for (let x = 2; x < n; x++) {
    if (chi[x] === 0) continue;
    let ax = 0;
    for (let t = 0; t < n; t++) {
      const v = Number((BigInt(t) * BigInt(t - 1 + n) * BigInt(t - x + n)) % BigInt(n));
      ax -= chi[v];
    }
    soma += chi[x] * ax * ax;
  }
  return soma + (n - 3);
}

// versao rapida (inteiros < 2^53): t(t-1) mod n primeiro
function T5rapido(n, chi) {
  chi = chi || tabelaChi(n);
  const tt = new Int32Array(n);
  for (let t = 0; t < n; t++) tt[t] = (t * ((t - 1 + n) % n)) % n;
  let soma = 0;
  for (let x = 2; x < n; x++) {
    if (chi[x] === 0) continue;
    let ax = 0;
    for (let t = 0; t < n; t++) ax -= chi[(tt[t] * ((t - x + n) % n)) % n];
    soma += chi[x] * ax * ax;
  }
  return soma + (n - 3);
}

// rota H
function alphaHecke(p) {
  if (p % 4 === 3) return 0;
  const reps = representacoes(p);
  if (reps.length !== 1) throw new Error(`alphaHecke: p=${p}`);
  const { A, B } = reps[0];
  // pi = A + Bi; pi^2 + conj(pi)^2 = 2(A^2 - B^2)
  return 2 * (A * A - B * B);
}

// rota E: coeficientes de eta(4z)^6 = q * prod_{m>=1} (1 - q^{4m})^6 ate q^N (BigInt)
function coeficientesEta(N) {
  // f(q) = prod (1 - q^{4m})^6 ate grau N-1, depois desloca por q
  const f = new Array(N + 1).fill(0n); f[0] = 1n;
  for (let m = 1; 4 * m <= N; m++) {
    const s = 4 * m;
    for (let rep = 0; rep < 6; rep++)
      for (let k = N; k >= s; k--) f[k] -= f[k - s];
  }
  const a = new Array(N + 1).fill(0n);
  for (let k = 1; k <= N; k++) a[k] = f[k - 1];
  return a; // a[n] = coeficiente de q^n
}

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return Math.abs(a); }

// conferencias internas da forma (impressas pelo executar.js)
function conferirForma(a, primos) {
  const N = a.length - 1;
  const out = { HigualE: 0, HdifE: [], zero3mod4: 0, zero3mod4Falhas: [], mult: 0, multFalhas: [],
    hecke: 0, heckeFalhas: [], ramanujan: 0, ramanujanFalhas: [] };
  for (const p of primos) {
    if (p > N) continue;
    const h = BigInt(alphaHecke(p));
    if (h === a[p]) out.HigualE++; else out.HdifE.push(p);
    if (a[p] * a[p] <= 4n * BigInt(p) * BigInt(p)) out.ramanujan++; else out.ramanujanFalhas.push(p);
  }
  for (let n = 1; n <= N; n++) if (n % 4 === 3) { if (a[n] === 0n) out.zero3mod4++; else out.zero3mod4Falhas.push(n); }
  for (let m = 1; m <= 200; m++) for (let k = 1; k <= 200; k++) {
    if (m * k > N || gcd(m, k) !== 1) continue;
    if (a[m * k] === a[m] * a[k]) out.mult++; else out.multFalhas.push([m, k]);
  }
  for (let p = 3; p <= 40; p++) {
    if (!ehPrimo(p) || p * p > N) continue;
    const chi4 = p % 4 === 1 ? 1n : -1n;
    if (a[p * p] === a[p] * a[p] - chi4 * BigInt(p) * BigInt(p)) out.hecke++; else out.heckeFalhas.push(p);
  }
  return out;
}

module.exports = { jacobi, tabelaChi, ehPrimo, conjuntoS, cliquesGamma, representacoes, uPrimo,
  T5, T5rapido, alphaHecke, coeficientesEta, conferirForma };

if (require.main === module) {
  const ns = process.argv.slice(2).map(Number);
  console.log("n,S,c3G,c4G,T5");
  for (const n of ns) {
    const chi = tabelaChi(n);
    const r = cliquesGamma(n, chi);
    console.log(`${n},${r.S},${r.c3},${r.c4},${T5rapido(n, chi)}`);
  }
}
