#!/usr/bin/env node
/**
 * EXPERIMENTO DECISIVO — B_excesso depende do corte do crivo y?
 *
 * Autor da pesquisa: Guilherme Farias Lima.  Agente: implementou a varredura.
 *
 * O grid original (C61) variou N por 1,5x e y por 1,2x. Nessa faixa
 * log2(ln y) muda ~1%, menos que a dispersao dos dados (3%), e pelo menos
 * tres leis cabem dentro do ruido:
 *
 *   (H-A) B e constante estrutural da roda      -> B ~ 1,585 sempre
 *   (H-B) B e fracao do acumulo do crivo        -> B ~ log2(ln y)
 *   (H-C) B acompanha a densidade de primos     -> B ~ 1/ln N
 *
 * Este script fixa N e varre y por ~3 ordens de magnitude (AGENTS.md §32).
 *
 * DEFINICOES (reconstrucao a partir do C61 — ver secao PROVENIENCIA no fim):
 *   roda W=30, 8 spokes {1,7,11,13,17,19,23,29}
 *   mask8_y(t) : bit j = 1 se o spoke j da volta t e morto por algum primo
 *                q com 5 < q <= y
 *   alvo (a)   : k(t)   = n. de primos VERDADEIROS na volta t          [mesma volta]
 *   alvo (b)   : kf(t)  = n. de primos nas voltas t+1..t+h             [horizonte]
 *   I_hat      : informacao mutua plug-in  H(Y) - H(Y|X)
 *   B_excesso  : I_hat(real) - media(I_hat(controles)), 20 seeds (§28)
 *                controle GLOBAL   : permuta a mask inteira entre voltas
 *                controle PAREADO  : permuta cada coluna de spoke separadamente
 *
 * Uso: node varredura_y_B_excesso.js
 */

const N0 = 9999999990;      // divisivel por 30
const L = 9e7;              // tamanho da janela
const TURNS = L / 30;       // 3.000.000 voltas
const SEEDS = 20;           // §28
const HORIZ = 5;

const SPOKES = [1, 7, 11, 13, 17, 19, 23, 29];
const NIVEIS_Y = [47, 210, 1009, 2311, 10007, 30011];

const L2 = Math.log(2), b2 = x => Math.log(x) / L2;
const GAMMA = 0.5772156649015329;

// ── RNG determinístico ────────────────────────────────────────────────
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// ── crivo de primos pequenos ──────────────────────────────────────────
const RAIZ = Math.ceil(Math.sqrt(N0 + L)) + 10;
const ehP = new Uint8Array(RAIZ + 1).fill(1);
ehP[0] = ehP[1] = 0;
for (let i = 2; i * i <= RAIZ; i++) if (ehP[i]) for (let j = i * i; j <= RAIZ; j += i) ehP[j] = 0;
const PRIMOS = []; for (let i = 7; i <= RAIZ; i++) if (ehP[i]) PRIMOS.push(i);

console.log('[EXPERIMENTO] B_excesso vs corte do crivo y');
console.log(`janela: [${N0.toExponential(4)}, ${(N0 + L).toExponential(4)})   voltas=${TURNS.toLocaleString('pt-BR')}`);
console.log(`sqrt(N) = ${Math.round(Math.sqrt(N0 + L))}  |  y max testado = ${NIVEIS_Y[NIVEIS_Y.length - 1]}`);
console.log(`seeds por controle: ${SEEDS} (§28)\n`);

const idxSpoke = new Int8Array(30).fill(-1);
SPOKES.forEach((s, j) => idxSpoke[s] = j);

// ── marcacao incremental + snapshots ──────────────────────────────────
const mask = new Uint8Array(TURNS);
const snaps = new Map();
let pi = 0;
for (const y of NIVEIS_Y) {
  while (pi < PRIMOS.length && PRIMOS[pi] <= y) {
    const q = PRIMOS[pi++];
    let m = Math.ceil(N0 / q) * q;
    for (; m < N0 + L; m += q) {
      const r = m % 30, j = idxSpoke[r];
      if (j >= 0) mask[(m - N0 - r + (m % 30)) / 30 | 0] |= (1 << j);
    }
  }
  snaps.set(y, mask.slice());
  process.stdout.write(`  snapshot y=${String(y).padStart(6)}  (${pi} primos usados)\n`);
}
// completa ate sqrt para obter primalidade exata
while (pi < PRIMOS.length) {
  const q = PRIMOS[pi++];
  let m = Math.ceil(N0 / q) * q;
  for (; m < N0 + L; m += q) {
    const r = m % 30, j = idxSpoke[r];
    if (j >= 0) mask[(m - N0 - r + (m % 30)) / 30 | 0] |= (1 << j);
  }
}
const primoMask = mask;   // bit=1 => COMPOSTO

// ── alvos ─────────────────────────────────────────────────────────────
const POP = new Uint8Array(256);
for (let i = 0; i < 256; i++) POP[i] = (i & 1) + POP[i >> 1];

const kTurno = new Uint8Array(TURNS);
for (let t = 0; t < TURNS; t++) kTurno[t] = 8 - POP[primoMask[t]];

// ground truth §30: densidade de primos na janela
let totPrimos = 0; for (let t = 0; t < TURNS; t++) totPrimos += kTurno[t];
const densObs = totPrimos / L, densTeo = 1 / Math.log(N0 + L / 2);
console.log(`\nT0 GROUND TRUTH (§30): primos na janela = ${totPrimos.toLocaleString('pt-BR')}`);
console.log(`  densidade observada=${densObs.toExponential(6)}  1/ln(x)=${densTeo.toExponential(6)}  razao=${(densObs / densTeo).toFixed(5)}`);
if (Math.abs(densObs / densTeo - 1) > 0.02) { console.log('  ABORTADO: densidade fora de 2% do TNP.'); process.exit(1); }
console.log('  OK\n');

const CAP = 12;
const kFwd = new Uint8Array(TURNS);
{
  let acc = 0;
  for (let t = 0; t < HORIZ; t++) acc += kTurno[t];
  for (let t = 0; t + HORIZ < TURNS; t++) {
    kFwd[t] = Math.min(acc, CAP);
    acc += kTurno[t + HORIZ] - kTurno[t];
  }
}

// ── estimador de informacao mutua plug-in ─────────────────────────────
function infoMutua(X, Y, nY, n) {
  const cj = new Int32Array(256 * nY), cx = new Int32Array(256), cy = new Int32Array(nY);
  for (let t = 0; t < n; t++) { const x = X[t], y = Y[t]; cj[x * nY + y]++; cx[x]++; cy[y]++; }
  let hY = 0, hYX = 0;
  for (let y = 0; y < nY; y++) if (cy[y]) { const p = cy[y] / n; hY -= p * b2(p); }
  for (let x = 0; x < 256; x++) {
    if (!cx[x]) continue;
    const px = cx[x] / n; let h = 0;
    for (let y = 0; y < nY; y++) { const c = cj[x * nY + y]; if (c) { const p = c / cx[x]; h -= p * b2(p); } }
    hYX += px * h;
  }
  return hY - hYX;
}

function permutaGlobal(X, n, rnd) {
  const P = X.slice();
  for (let i = n - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; const tmp = P[i]; P[i] = P[j]; P[j] = tmp; }
  return P;
}
function permutaPareada(X, n, rnd) {
  const cols = [];
  for (let j = 0; j < 8; j++) {
    const c = new Uint8Array(n);
    for (let t = 0; t < n; t++) c[t] = (X[t] >> j) & 1;
    for (let i = n - 1; i > 0; i--) { const k = (rnd() * (i + 1)) | 0; const tmp = c[i]; c[i] = c[k]; c[k] = tmp; }
    cols.push(c);
  }
  const P = new Uint8Array(n);
  for (let t = 0; t < n; t++) { let v = 0; for (let j = 0; j < 8; j++) v |= cols[j][t] << j; P[t] = v; }
  return P;
}

function avaliar(X, Y, nY, n, rotulo) {
  const real = infoMutua(X, Y, nY, n);
  const cg = [], cp = [];
  for (let s = 0; s < SEEDS; s++) {
    cg.push(infoMutua(permutaGlobal(X, n, mulberry32(1000 + s)), Y, nY, n));
    cp.push(infoMutua(permutaPareada(X, n, mulberry32(5000 + s)), Y, nY, n));
  }
  const md = a => a.reduce((x, y) => x + y, 0) / a.length;
  const sd = a => { const m = md(a); return Math.sqrt(md(a.map(v => (v - m) ** 2))); };
  return {
    rotulo, real,
    gMed: md(cg), gMax: Math.max(...cg), gSd: sd(cg),
    pMed: md(cp), pMax: Math.max(...cp), pSd: sd(cp),
    Bg: real - md(cg), Bp: real - md(cp),
    venceMax: real > Math.max(...cg) && real > Math.max(...cp),
  };
}

// ── varredura ─────────────────────────────────────────────────────────
function infoCrivo(y) { let s = 0; for (const p of [2, 3, 5]) s += -b2((p - 1) / p); for (const p of PRIMOS) { if (p > y) break; s += -b2((p - 1) / p); } return s; }

for (const [alvoNome, Y, nY, n] of [
  ['(a) MESMA VOLTA   k(t)', kTurno, 9, TURNS],
  [`(b) HORIZONTE h=${HORIZ}  kf(t)`, kFwd, CAP + 1, TURNS - HORIZ],
]) {
  console.log('='.repeat(100));
  console.log(`ALVO ${alvoNome}`);
  console.log('='.repeat(100));
  console.log('      y | n.primos |  I(y) bits |  I_hat real | ctrl global |  ctrl spoke |  B(global) |   B(spoke) | vence max');
  console.log('-'.repeat(100));
  const linhas = [];
  for (const y of NIVEIS_Y) {
    let np = 0; for (const p of PRIMOS) { if (p > y) break; np++; }
    const r = avaliar(snaps.get(y), Y, nY, n, y);
    linhas.push({ y, np, Iy: infoCrivo(y), ...r });
    console.log(
      String(y).padStart(7) + ' |' + String(np).padStart(9) + ' |' +
      infoCrivo(y).toFixed(4).padStart(12) + ' |' + r.real.toFixed(6).padStart(12) + ' |' +
      r.gMed.toFixed(6).padStart(12) + ' |' + r.pMed.toFixed(6).padStart(12) + ' |' +
      r.Bg.toFixed(6).padStart(11) + ' |' + r.Bp.toFixed(6).padStart(11) + ' |' +
      (r.venceMax ? '   sim' : '   NAO').padStart(10));
  }

  // discriminacao entre as hipoteses
  console.log('\n  Teste das tres leis (usando B(spoke)):');
  const B = linhas.map(l => l.Bp), I = linhas.map(l => l.Iy);
  const bMin = Math.min(...B), bMax = Math.max(...B), bMed = B.reduce((a, c) => a + c) / B.length;
  console.log(`    amplitude de B ao longo de y : ${bMin.toExponential(3)} .. ${bMax.toExponential(3)}   (fator ${(bMax / bMin).toFixed(2)}x)`);
  console.log(`    amplitude de I(y)            : ${I[0].toFixed(3)} .. ${I[I.length - 1].toFixed(3)} bits   (delta ${(I[I.length - 1] - I[0]).toFixed(3)})`);
  // correlacao B vs I(y)
  const mB = bMed, mI = I.reduce((a, c) => a + c) / I.length;
  let num = 0, dB = 0, dI = 0;
  for (let i = 0; i < B.length; i++) { num += (B[i] - mB) * (I[i] - mI); dB += (B[i] - mB) ** 2; dI += (I[i] - mI) ** 2; }
  const rho = num / Math.sqrt(dB * dI);
  console.log(`    correlacao Pearson B vs I(y) : ${rho.toFixed(4)}`);
  console.log(`    (H-A) constante  -> preve amplitude ~0 e rho indefinido`);
  console.log(`    (H-B) ~ I(y)     -> preve rho ~ +1 e B/I(y) estavel`);
  console.log('    razao B/I(y) por nivel       : ' + linhas.map(l => (l.Bp / l.Iy).toExponential(2)).join('  '));
  console.log();
}

console.log('='.repeat(100));
console.log('PROVENIENCIA (§43): este script e uma RECONSTRUCAO independente a partir da');
console.log('descricao textual de c61_consolidado_pesquisa_atual_2026-05-14.md. Os scripts');
console.log('originais (codigos/c61_*.py) NAO foram executados nesta sessao. Portanto os');
console.log('valores absolutos NAO sao comparaveis celula a celula com o C61; o que este');
console.log('experimento decide e a DEPENDENCIA de B_excesso em y, dentro de um pipeline');
console.log('internamente consistente.');
