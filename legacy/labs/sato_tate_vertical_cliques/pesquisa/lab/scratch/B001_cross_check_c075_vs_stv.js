#!/usr/bin/env node
// B-001 / N-001 - checagem numerica cruzada C-075 (REGISTRY) vs cadeia S_512 deste lab.
// NAO gera dado novo de contagem de cliques: reimplementa APENAS a formula fechada de
// C-075 (identica a de labs_archive/ramsey_paley_clique/src/c5_final_verify.js) e a
// compara contra valores JA tabelados:
//   - resultados/auditoria_normalizacao_global_s512_k5.txt   (S_512, c3, K5 deste lab)
//   - resultados/auditoria_incidencia_k5_fator_40.txt        (K5 por incidencia deste lab)
//   - labs_archive/ramsey_paley_clique/src/c5_data_2000.json (c3 contado direto, ground truth)
// Faixa: apenas os 15 primos p==1 mod 4 ja tabelados neste lab, 13 <= p <= 149 (<=200).

const fs = require('fs');
const path = require('path');

const LAB = path.resolve(__dirname, '..', '..', '..');
const ARCHIVE = path.resolve(LAB, '..', '..', 'labs_archive', 'ramsey_paley_clique', 'src');

function readText(f) {
  const b = fs.readFileSync(f);
  if (b[0] === 0xFF && b[1] === 0xFE) return b.toString('utf16le').replace(/^﻿/, '');
  return b.toString('utf8').replace(/^﻿/, '');
}

// ---- lado C-075 (reimplementacao fiel de c5_final_verify.js) ----
function chiTable(p) {
  const qr = new Array(p).fill(0);
  for (let x = 1; x < p; x++) qr[(x * x) % p] = 1;
  const t = new Array(p);
  t[0] = 0;
  for (let x = 1; x < p; x++) t[x] = qr[x] ? 1 : -1;
  return t;
}

function aValues(p, chi) {
  const a = new Array(p);
  for (let v = 0; v < p; v++) {
    let s = 0;
    for (let t = 0; t < p; t++) {
      const val = (((t * ((t - 1 + p) % p)) % p) * ((t - v + p) % p)) % p;
      s -= chi[val];
    }
    a[v] = s;
  }
  return a;
}

// T5 = sum_{x=2}^{p-1} chi(x) a_x^2 + (p-3)
function t5Value(p, chi) {
  const av = aValues(p, chi);
  let s = 0;
  for (let v = 2; v < p; v++) s += chi[v] * av[v] * av[v];
  return s + (p - 3);
}

// pureP de c5_final_verify.js, na forma fatorada ORIGINAL (nao na forma expandida),
// para que a checagem seja independente da expansao algebrica feita a mao.
function pureP(p) {
  return (p - 2) * (p - 3) * (p - 4) + 180 * (p - 7) + 300 * (p - 4)
    - 45 * (p - 3) * (p - 4) + 45 * (p - 3) - 60 - 360;
}

// forma expandida declarada no REGISTRY / na teoria do lab
function expandedP(p) {
  return p * p * p - 54 * p * p + 866 * p - 3579;
}

function uForPrime(p) {
  for (let a = 0; a * a <= p; a++) {
    const b2 = p - a * a;
    const b = Math.round(Math.sqrt(b2));
    if (b * b !== b2) continue;
    if (a % 2 === 1 && b % 2 === 0) return a * a - b * b;
    if (b % 2 === 1 && a % 2 === 0) return b * b - a * a;
  }
  throw new Error('sem representacao p=a^2+b^2 para p=' + p);
}

// ---- parsing dos resultados JA existentes deste lab ----
function parseNormalizacao(txt) {
  const out = {};
  const re = /p=\s*(\d+)\s+u=\s*(-?\d+)\s+T5=\s*(-?\d+)\s+S512=\s*(-?\d+)\s+c3=\s*(\d+)\/\s*(\d+)\s+ordered=\s*(\d+)\s+K5=\s*(\d+)/g;
  let m;
  while ((m = re.exec(txt))) {
    out[+m[1]] = {
      u: +m[2], T5: +m[3], S512: +m[4],
      c3_direct: +m[5], c3_from_s512: +m[6], ordered: +m[7], K5: +m[8],
    };
  }
  return out;
}

function parseIncidencia(txt) {
  const out = {};
  const re = /p=\s*(\d+)\s+edges=\s*(\d+)\/\s*(\d+)\s+c3_edge=\s*(\d+)\s+incidence=\s*(\d+)\/\s*(\d+)\s+K5_40=\s*(\d+)/g;
  let m;
  while ((m = re.exec(txt))) out[+m[1]] = { c3_edge: +m[4], K5_40: +m[7] };
  return out;
}

const norm = parseNormalizacao(readText(path.join(LAB, 'resultados', 'auditoria_normalizacao_global_s512_k5.txt')));
const inc = parseIncidencia(readText(path.join(LAB, 'resultados', 'auditoria_incidencia_k5_fator_40.txt')));
const archive = require(path.join(ARCHIVE, 'c5_data_2000.json'));
const archById = {};
for (const d of archive) archById[d.p] = d;

const PRIMES = Object.keys(norm).map(Number).sort((a, b) => a - b);

console.log('[B-001 CHECAGEM CRUZADA C-075 vs cadeia S_512 do lab STV]');
console.log('primos comparados (ja tabelados neste lab, todos <=200):', PRIMES.join(','));
console.log('fonte lab   : resultados/auditoria_normalizacao_global_s512_k5.txt + auditoria_incidencia_k5_fator_40.txt');
console.log('fonte C-075 : formula fechada de labs_archive/ramsey_paley_clique/src/c5_final_verify.js');
console.log('fonte truth : c5_data_2000.json (c3 contado direto)');
console.log();

let maxErrS512 = 0, maxErrC3 = 0, maxErrK5 = 0, maxErrU = 0, maxErrT5 = 0, maxErrPure = 0;
let nFail = 0;

for (const p of PRIMES) {
  const chi = chiTable(p);
  const u = uForPrime(p);
  const t5 = t5Value(p, chi);

  // lado C-075, forma fatorada original
  const s512_c075 = pureP(p) + 12 * u * (p - 19) + 15 * t5;
  // forma expandida (o que a teoria do lab escreve: ... + 12*u*p - 228*u + 15*T5)
  const s512_expand = expandedP(p) + 12 * u * p - 228 * u + 15 * t5;

  const c3_c075 = s512_c075 / 3072;
  const c5_c075 = p * (p - 1) * c3_c075 / 40;          // C-075: c5 = p(p-1)/40 * c3
  const k5_lab_path = p * (p - 1) * s512_c075 / 122880; // lab: K5 = p(p-1)S_512/122880

  const L = norm[p];
  const I = inc[p];
  const A = archById[p];

  const eU = Math.abs(u - L.u);
  const eT5 = Math.abs(t5 - L.T5);
  const eS = Math.abs(s512_c075 - L.S512);
  const ePure = Math.abs(s512_c075 - s512_expand);
  const eC3 = Math.abs(c3_c075 - L.c3_direct);
  const eC3arch = A ? Math.abs(c3_c075 - A.c3) : 0;
  const eK5 = Math.abs(c5_c075 - L.K5);
  const eK5inc = I ? Math.abs(c5_c075 - I.K5_40) : 0;
  const eChain = Math.abs(c5_c075 - k5_lab_path);

  maxErrU = Math.max(maxErrU, eU);
  maxErrT5 = Math.max(maxErrT5, eT5);
  maxErrS512 = Math.max(maxErrS512, eS);
  maxErrPure = Math.max(maxErrPure, ePure);
  maxErrC3 = Math.max(maxErrC3, eC3, eC3arch);
  maxErrK5 = Math.max(maxErrK5, eK5, eK5inc, eChain);

  const ok = (eU + eT5 + eS + ePure + eC3 + eC3arch + eK5 + eK5inc + eChain) === 0;
  if (!ok) nFail++;

  console.log(
    `p=${String(p).padStart(3)} u=${String(u).padStart(5)} T5=${String(t5).padStart(6)} ` +
    `S512(C075)=${String(s512_c075).padStart(8)} S512(lab)=${String(L.S512).padStart(8)} ` +
    `c3(C075)=${String(c3_c075).padStart(5)} c3(lab)=${String(L.c3_direct).padStart(5)} ` +
    `c3(arch)=${String(A ? A.c3 : 'NA').padStart(5)} ` +
    `c5(C075)=${String(c5_c075).padStart(8)} K5(lab)=${String(L.K5).padStart(8)} ` +
    `K5(inc)=${String(I ? I.K5_40 : 'NA').padStart(8)} ok=${ok}`
  );
}

console.log();
console.log('[RESUMO]');
console.log('primos_comparados:', PRIMES.length);
console.log('faixa_primos: 13..149 (p==1 mod 4), todos <=200');
console.log('erro_max_abs_u (C-075 vs lab):', maxErrU);
console.log('erro_max_abs_T5 (C-075 vs lab):', maxErrT5);
console.log('erro_max_abs_S512 (C-075 fatorado vs lab tabelado):', maxErrS512);
console.log('erro_max_abs_pureP_fatorado_menos_expandido:', maxErrPure);
console.log('erro_max_abs_c3 (C-075 vs lab tabelado e vs c5_data_2000.json):', maxErrC3);
console.log('erro_max_abs_c5_K5 (C-075 vs K5 do lab, K5 por incidencia e cadeia /122880):', maxErrK5);
console.log('primos_com_divergencia:', nFail);
console.log('status:', nFail === 0 ? 'CONCORDANCIA INTEIRA EXATA' : 'DIVERGENCIA DETECTADA');
