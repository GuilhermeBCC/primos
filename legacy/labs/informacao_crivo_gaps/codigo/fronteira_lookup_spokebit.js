#!/usr/bin/env node
/**
 * FRONTEIRA DO LOOKUP — ate onde a periodicidade do Spoke-Bit leva SEM
 * nenhuma aritmetica por candidato?
 *
 * Base (spoke_bit_original.md, Formulas 3 e 5 + Descoberta 5):
 *   - o lixo do primo P num spoke tem periodo EXATO de P bytes;
 *   - o padrao combinado de {7..y} tem periodo LCM = prod(p) bytes;
 *   - logo o padrao pode ser PRE-COMPUTADO uma vez e aplicado por memcpy.
 *
 * Consequencia: para primos <= y, identificar o lixo nao exige divisao NEM
 * adicao por candidato — exige MEMORIA. Este script mede a troca:
 *
 *      memoria da tabela  x  acerto do "primeiro sobrevivente"
 *
 * A pergunta do dono ("prever o proximo primo sem crivo") vira, na sua forma
 * operacional mais forte: quanto acerto se compra com quanta memoria?
 */

const N0 = 9999999990, L = 9e7, TURNS = L / 30;
const SPOKES = [1, 7, 11, 13, 17, 19, 23, 29];
const NIVEIS = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37];
const b2 = x => Math.log(x) / Math.LN2;

const RAIZ = Math.ceil(Math.sqrt(N0 + L)) + 10;
const ehP = new Uint8Array(RAIZ + 1).fill(1); ehP[0] = ehP[1] = 0;
for (let i = 2; i * i <= RAIZ; i++) if (ehP[i]) for (let j = i * i; j <= RAIZ; j += i) ehP[j] = 0;
const PRIMOS = []; for (let i = 7; i <= RAIZ; i++) if (ehP[i]) PRIMOS.push(i);

const idxSpoke = new Int8Array(30).fill(-1);
SPOKES.forEach((s, j) => idxSpoke[s] = j);
const turnoDe = m => ((m - (m % 30)) - N0 + (N0 % 30)) / 30 | 0;

console.log('[EXPERIMENTO] Fronteira do lookup periodico (Spoke-Bit)');
console.log(`janela [${N0.toExponential(4)}, ${(N0 + L).toExponential(4)})  ln x = ${Math.log(N0).toFixed(3)}\n`);

// marcacao incremental + snapshots
const mask = new Uint8Array(TURNS);
const snaps = new Map(); snaps.set(5, mask.slice());
let pi = 0;
for (const y of NIVEIS) {
  if (y === 5) continue;
  while (pi < PRIMOS.length && PRIMOS[pi] <= y) {
    const q = PRIMOS[pi++];
    for (let m = Math.ceil(N0 / q) * q; m < N0 + L; m += q) {
      const j = idxSpoke[m % 30]; if (j >= 0) mask[turnoDe(m)] |= (1 << j);
    }
  }
  snaps.set(y, mask.slice());
}
while (pi < PRIMOS.length) {
  const q = PRIMOS[pi++];
  for (let m = Math.ceil(N0 / q) * q; m < N0 + L; m += q) {
    const j = idxSpoke[m % 30]; if (j >= 0) mask[turnoDe(m)] |= (1 << j);
  }
}
const comp = mask;

const primos = [];
for (let t = 0; t < TURNS; t++) { const m = comp[t]; for (let j = 0; j < 8; j++) if (!((m >> j) & 1)) primos.push(N0 + t * 30 + SPOKES[j]); }
const dObs = primos.length / L, dTeo = 1 / Math.log(N0 + L / 2);
console.log(`T0 GROUND TRUTH (§30): ${primos.length.toLocaleString('pt-BR')} primos  densidade/TNP=${(dObs / dTeo).toFixed(5)}  ${Math.abs(dObs / dTeo - 1) < 0.02 ? 'OK' : 'FALHOU'}\n`);

function vivo(snap, v) { const r = v % 30, j = idxSpoke[r]; return j >= 0 && !((snap[turnoDe(v)] >> j) & 1); }
function infoCrivo(y) { let s = 0; for (const p of [2, 3, 5]) s += -b2((p - 1) / p); for (const p of PRIMOS) { if (p > y) break; s += -b2((p - 1) / p); } return s; }
function fmtBytes(n) {
  if (n < 1024) return n.toFixed(0) + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  if (n < 1073741824) return (n / 1048576).toFixed(1) + ' MB';
  if (n < 1099511627776) return (n / 1073741824).toFixed(2) + ' GB';
  return (n / 1099511627776).toExponential(2) + ' TB';
}

const MARG = 200000;
console.log('='.repeat(104));
console.log('TROCA: memoria da tabela periodica  x  acerto sem aritmetica por candidato');
console.log('='.repeat(104));
console.log('    y | primos | tabela = prod(p) bytes |   cabe em |  I(y) bits |   top-1 |   top-3 | testes/acerto');
console.log('-'.repeat(104));

const linhas = [];
for (const y of NIVEIS) {
  const snap = snaps.get(y);
  let tab = 1; for (const p of PRIMOS) { if (p > y) break; tab *= p; }
  let ok1 = 0, ok3 = 0, n = 0, posSoma = 0;
  for (let i = 1; i < primos.length - 2; i++) {
    const p = primos[i], real = primos[i + 1];
    if (p < N0 + MARG || p > N0 + L - MARG) continue;
    const c = []; let v = p + 1;
    while (v < N0 + L && c.length < 3) { if (vivo(snap, v)) c.push(v); v++; }
    if (!c.length) continue;
    n++; if (c[0] === real) ok1++; if (c.includes(real)) ok3++;
    let pos = 1; v = p + 1; while (v < real) { if (vivo(snap, v)) pos++; v++; }
    posSoma += pos;
  }
  let np = 0; for (const q of PRIMOS) { if (q > y) break; np++; }
  const cabe = tab <= 32768 ? 'L1 (32KB)' : tab <= 1048576 ? 'L2 (1MB)' : tab <= 33554432 ? 'L3 (32MB)' : tab <= 34359738368 ? 'RAM' : 'IMPOSSIVEL';
  linhas.push({ y, np, tab, Iy: infoCrivo(y), top1: ok1 / n, top3: ok3 / n, testes: posSoma / n });
  console.log(String(y).padStart(5) + ' |' + String(np).padStart(7) + ' |' + fmtBytes(tab).padStart(23) + ' |' +
    cabe.padStart(10) + ' |' + infoCrivo(y).toFixed(4).padStart(11) + ' |' +
    (100 * ok1 / n).toFixed(2).padStart(7) + '%|' + (100 * ok3 / n).toFixed(2).padStart(7) + '%|' + (posSoma / n).toFixed(3).padStart(14));
}

console.log('\n' + '='.repeat(104));
console.log('A TAXA DE CAMBIO');
console.log('='.repeat(104));
console.log('    y ->  y seguinte | memoria x | ganho de I(y) | ganho de top-1 | bytes por bit ganho');
console.log('-'.repeat(104));
for (let i = 1; i < linhas.length; i++) {
  const a = linhas[i - 1], c = linhas[i];
  const dI = c.Iy - a.Iy, dM = c.tab / a.tab;
  console.log((String(a.y) + ' -> ' + String(c.y)).padStart(16) + ' |' + dM.toFixed(1).padStart(10) + 'x|' +
    dI.toFixed(4).padStart(14) + ' |' + (100 * (c.top1 - a.top1)).toFixed(2).padStart(15) + ' pp |' +
    fmtBytes((c.tab - a.tab) / dI).padStart(20));
}

console.log('\n  LEI: tabela = exp(theta(y)) ~ exp(y)     informacao = log2(ln y) + gamma/ln2');
console.log('  Para ganhar 1 BIT e preciso y -> y^2, logo memoria exp(y) -> exp(y^2).');
console.log('  Extrapolacao da tabela necessaria para alcancar os niveis ja medidos:');
for (const y of [211, 2311, 11701, 30011]) {
  let ln = 0; for (const p of PRIMOS) { if (p > y) break; ln += Math.log(p); }
  console.log(`    y=${String(y).padStart(6)}  ->  tabela = e^${ln.toFixed(1)} bytes = 10^${(ln / Math.LN10).toFixed(0)} bytes`);
}
console.log(`\n  (atomos no universo observavel ~ 10^80)`);
