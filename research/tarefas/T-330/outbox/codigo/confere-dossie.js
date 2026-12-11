#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-330.confere-dossie
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
"use strict";
// T-330, ancoragem numerica do ENUNCIADO (nao da prova): mede os dois lados da identidade (⋆) do Teorema 1 de C-109
// com as MESMAS definicoes que `C109.lean` formaliza (psiProg, psiChar, erroGlobal, deltaMod) e os compara com os
// valores que o dossie/theorem1_proof.md publica para x = 10^6 e q = 30, 210, 2310 (V_q, termo chi_0, % em chi_0).
// Isto NAO prova nada (ponto flutuante); serve para conferir que o enunciado Lean le a identidade como o dossie a le
// (em particular delta_q pela formula fechada e o somatorio sobre chi != chi_0 com caracteres de verdade).
// Ground truth do crivo (AGENTS.md §3 / papel §3): pi(10^6) = 78498 e psi(10^6)/10^6 ~ 0.9996 sao conferidos antes.
//
// Uso: node confere-dossie.js            (x = 10^6 e q = 30, 210, 2310; mais x = 12345.678 e x = 2)

function crivoLambda(N) {
  const comp = new Uint8Array(N + 1);
  const primos = [];
  for (let i = 2; i <= N; i++) {
    if (!comp[i]) { primos.push(i); for (let j = i * i; j <= N; j += i) comp[j] = 1; }
  }
  const lam = new Float64Array(N + 1); // Lambda(n) = log p se n = p^k, k >= 1
  for (const p of primos) { const lp = Math.log(p); for (let v = p; v <= N; v *= p) lam[v] = lp; }
  return { primos, lam };
}

function fatores(q) { const f = []; let m = q; for (let p = 2; p * p <= m; p++) if (m % p === 0) { f.push(p); while (m % p === 0) m /= p; } if (m > 1) f.push(m); return f; }
function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }
function totiente(q) { let c = 0; for (let a = 1; a <= q; a++) if (gcd(a, q) === 1) c++; return c; }

// Caracteres de (Z/qZ)^* para q livre de quadrados: produto dos caracteres de cada primo ímpar (raiz primitiva),
// o primo 2 contribui o grupo trivial. Devolve vetor de funcoes n mod q -> complexo [re, im].
function caracteres(q) {
  const impares = fatores(q).filter((p) => p > 2);
  const info = impares.map((p) => {
    let g = 2; for (;; g++) { let o = 1, v = g % p; while (v !== 1) { v = (v * g) % p; o++; } if (o === p - 1) break; }
    const ind = new Int32Array(p); let v = 1; for (let k = 0; k < p - 1; k++) { ind[v] = k; v = (v * g) % p; }
    return { p, ind };
  });
  let combos = [[]];
  for (const { p } of info) { const nx = []; for (const c of combos) for (let e = 0; e < p - 1; e++) nx.push([...c, e]); combos = nx; }
  return combos.map((es) => (n) => {
    if (gcd(n, q) !== 1) return [0, 0];
    let ang = 0;
    info.forEach(({ p, ind }, i) => { ang += (2 * Math.PI * es[i] * ind[n % p]) / (p - 1); });
    return [Math.cos(ang), Math.sin(ang)];
  });
}

function medir(x, q, { lam }) {
  const N = Math.floor(x);
  const phi = totiente(q);
  // psi(x), psi(x;q,a)
  let psi = 0; const porClasse = new Map();
  for (let n = 1; n <= N; n++) {
    const l = lam[n]; if (l === 0) continue;
    psi += l; const r = n % q; porClasse.set(r, (porClasse.get(r) || 0) + l);
  }
  // V_q: soma sobre a em (Z/q)^* (as classes nao coprimas nao entram)
  let V = 0;
  for (let a = 1; a <= q; a++) if (gcd(a, q) === 1) { const d = (porClasse.get(a % q) || 0) - x / phi; V += d * d; }
  // delta_q pela formula fechada do dossie, e pela soma dupla literal (tabela da secao 1 de theorem1_proof.md)
  const ps = fatores(q);
  let deltaFechada = 0, deltaLiteral = 0;
  for (const p of ps) {
    deltaFechada += Math.log(p) * Math.floor(Math.log(x) / Math.log(p) + 1e-12);
    for (let pm = p; pm <= x; pm *= p) deltaLiteral += Math.log(p);
  }
  const Delta = psi - x;
  const termoChi0 = ((Delta - deltaFechada) ** 2) / phi;
  // soma sobre chi != chi_0 com caracteres de verdade
  const chis = caracteres(q);
  if (chis.length !== phi) throw new Error(`numero de caracteres ${chis.length} != phi(q) ${phi}`);
  const idxPot = []; for (let n = 1; n <= N; n++) if (lam[n] > 0) idxPot.push(n);
  let somaChi = 0;
  for (let k = 1; k < chis.length; k++) { // k = 0 e o principal (todos os expoentes 0)
    let re = 0, im = 0; const chi = chis[k];
    for (const n of idxPot) { const [c, s] = chi(n % q === 0 ? q : n % q); re += c * lam[n]; im += s * lam[n]; }
    somaChi += re * re + im * im;
  }
  const termoChars = somaChi / phi;
  const lado = termoChi0 + termoChars;
  return { q, x, phi, psi, Delta, deltaFechada, deltaLiteral, V, termoChi0, termoChars, rhs: lado, erro_rel: Math.abs(V - lado) / V, pct_chi0: (100 * termoChi0) / V };
}

function main() {
  const t0 = Date.now();
  const N = 1000000;
  const cr = crivoLambda(N);
  const antes = { pi_1e6: cr.primos.length, esperado_pi_1e6: 78498 };
  let psi = 0; for (let n = 1; n <= N; n++) psi += cr.lam[n];
  antes.psi_sobre_x = psi / N;
  console.log(`ground truth: pi(10^6) = ${antes.pi_1e6} (esperado ${antes.esperado_pi_1e6}); psi(10^6)/10^6 = ${antes.psi_sobre_x.toFixed(4)} (esperado ~ 0.9996)`);
  if (antes.pi_1e6 !== antes.esperado_pi_1e6 || Math.abs(antes.psi_sobre_x - 0.9996) > 5e-4) { console.error("GROUND TRUTH FALHOU: nenhum resultado deste programa vale"); process.exitCode = 1; return; }
  console.log("quantidades: V_q = soma sobre a em (Z/q)^* de (psi(x;q,a) - x/phi)^2 (absoluto); termo_chi0 = (Delta - delta_q)^2/phi (absoluto); termo_chars = (1/phi) soma_{chi != chi_0} |psi(x,chi)|^2 (absoluto); pct_chi0 = 100 * termo_chi0 / V_q (relativo, %); erro_rel = |V_q - (termo_chi0 + termo_chars)| / V_q (relativo)");
  const linhas = [];
  for (const [x, q] of [[1e6, 30], [1e6, 210], [1e6, 2310], [12345.678, 30], [12345.678, 210], [2, 30], [2, 7]]) {
    const m = medir(x, q, cr); linhas.push(m);
    console.log(`x=${x} q=${q} phi=${m.phi} V_q=${m.V.toExponential(4)} termo_chi0=${m.termoChi0.toExponential(4)} termo_chars=${m.termoChars.toExponential(4)} pct_chi0=${m.pct_chi0.toFixed(3)} erro_rel=${m.erro_rel.toExponential(2)} delta_fechada=${m.deltaFechada.toFixed(6)} delta_literal=${m.deltaLiteral.toFixed(6)}`);
  }
  console.log(`tempo ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  return linhas;
}

module.exports = { crivoLambda, caracteres, medir, totiente, fatores };
if (require.main === module) main();
