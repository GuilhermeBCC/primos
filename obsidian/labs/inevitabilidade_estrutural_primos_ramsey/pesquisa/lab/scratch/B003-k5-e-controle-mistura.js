/**
 * B003-k5-e-controle-mistura.js — SCRATCH (descartavel). Briefing B-003.
 *
 * Item 1: CONTROLE DE MISTURA — delta4 com swapMultiplier in {20,100,400}
 *         em Paley q in {197,293} e TCG n=60.
 * Item 3: TERCEIRO PONTO k=5 — delta5 = N5 / <N5(null grau-preservado)>
 *         em TCG n in {30..60} e Paley q in {29,53,101,149} (+197,293 opcionais).
 * Item 4: SEGUNDO NULL — circulante regular aleatorio sobre Z_q, q in {101,149}.
 *
 * Ground truth (AGENTS.md §30) ANTES de qualquer numero novo:
 *   GT1 contador K5 em K_10 (C(10,5)=252) e K_12 (C(12,5)=792) [+ K3/K4 de bonus]
 *   GT2 N5(P_q) vs formula fechada do claim C-075
 *       (c5 = p(p-1)/40 * c3(Gamma); 3072*c3 = pureP(p) + 12u(p-19) + 15*T5)
 *       — labs_archive/ramsey_paley_clique/src/c5_final_verify.js — q in {13,17,29,53}
 *   GT3 reproducao BIT-EXATA de delta4/N4/null4Mean contra B002-parcial.json
 *       em TCG n=60 e Paley q=101 (se a extensao para K5 mexeu em delta4, PARE)
 *
 * PROIBICOES respeitadas: nenhum laco quintuplo sobre adjacencia; nenhuma escala
 * Paley q>=389 nova; nenhum TCG n>60; null pre-registrado inalterado (item 1 e
 * sensibilidade declarada ao lado); nenhum ajuste de curva.
 *
 * Checkpoint: B003-parcial.json apos CADA (item, familia, escala).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const SCRATCH_DIR = __dirname;
const CHECKPOINT = path.join(SCRATCH_DIR, 'B003-parcial.json');
const B002 = JSON.parse(fs.readFileSync(path.join(SCRATCH_DIR, 'B002-parcial.json'), 'utf8'));

const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;                       // pre-registrado (baseline)
const MIXING_MULTIPLIERS = [20, 100, 400];    // item 1, sensibilidade declarada
const NS_TCG = [30, 35, 40, 45, 50, 55, 60];
const QS_PALEY_OBRIG = [29, 53, 101, 149];
const QS_PALEY_OPC = [197, 293];
const QS_CIRC = [101, 149];

const WALL_CAP_SECONDS = 80 * 60;   // margem sobre o teto de 90 min do briefing
const WORDOPS_CAP = 1e9;            // por escala
const SCALE_CAP_SECONDS = 600;      // aborto por escala

const T0 = performance.now();
function elapsed() { return (performance.now() - T0) / 1000; }

// ---------------------------------------------------------------- utilitarios
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
function mulberry32(seed) {
  let s = seed | 0;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// identico a exp07_beta_model_core.js linhas 54-59
function popcount32(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  x = (x + (x >>> 4)) & 0x0f0f0f0f;
  return (Math.imul(x, 0x01010101) >>> 24);
}

// -------------------------------------------------- bitset: rows a partir de arestas
function rowsFromEdges(n, edges) {
  const W = (n >> 5) + 1;
  const rows = []; for (let i = 0; i < n; i++) rows.push(new Uint32Array(W));
  for (const [a, b] of edges) {
    rows[a][b >> 5] |= (1 << (b & 31));
    rows[b][a >> 5] |= (1 << (a & 31));
  }
  return { rows, W };
}

/**
 * K3/K4 por bitset ancorado em triangulo — COPIA LITERAL de B002-k4-tcg-paley.js
 * (linhas 86-121). Mantido separado para o GT3 bit-exato ser conferido contra o
 * MESMO codigo que gerou B002-parcial.json.
 */
function countK3K4Bitset(rows, n, W) {
  let T = 0, K4 = 0;
  const common = new Uint32Array(W);
  for (let i = 0; i < n; i++) {
    const ri = rows[i];
    for (let j = i + 1; j < n; j++) {
      if (!((ri[j >> 5] >>> (j & 31)) & 1)) continue;
      const rj = rows[j];
      const sj = j >> 5;
      const bpj = (j & 31) + 1;
      const maskJ = bpj >= 32 ? 0 : (~((1 << bpj) - 1)) >>> 0;
      common[sj] = (ri[sj] & rj[sj] & maskJ) >>> 0;
      for (let w = sj + 1; w < W; w++) common[w] = (ri[w] & rj[w]) >>> 0;
      for (let w = sj; w < W; w++) {
        let x = common[w];
        while (x !== 0) {
          const b = x & (-x);
          const k = (w << 5) + (31 - Math.clz32(b >>> 0));
          x = (x ^ b) >>> 0;
          T++;
          const rk = rows[k];
          const sk = k >> 5;
          const bpk = (k & 31) + 1;
          let cnt = 0;
          if (bpk < 32) {
            const maskK = (~((1 << bpk) - 1)) >>> 0;
            cnt += popcount32(common[sk] & rk[sk] & maskK);
          }
          for (let w2 = sk + 1; w2 < W; w2++) cnt += popcount32(common[w2] & rk[w2]);
          K4 += cnt;
        }
      }
    }
  }
  return { T, K4 };
}

/**
 * K3/K4/K5 por bitset ANCORADO — extensao do K4 acima por mais um nivel de
 * intersecao de vizinhancas. NAO ha laco quintuplo sobre adjacencia:
 *   nivel 1: aresta i<j                       -> common  = N(i) & N(j) restrito a >j
 *   nivel 2: k em common (triangulo i<j<k)    -> common2 = common & N(k) restrito a >k
 *            popcount(common2)                -> os K4 (sem enumerar)
 *   nivel 3: l em common2 (K4 i<j<k<l)        -> popcount(common2 & N(l) restrito a >l) -> K5
 * Custo ~ (m + #K3 + #K4) * W palavras.
 */
function countK3K4K5Bitset(rows, n, W) {
  let T = 0, K4 = 0, K5 = 0;
  const common = new Uint32Array(W);
  const common2 = new Uint32Array(W);
  for (let i = 0; i < n; i++) {
    const ri = rows[i];
    for (let j = i + 1; j < n; j++) {
      if (!((ri[j >> 5] >>> (j & 31)) & 1)) continue;
      const rj = rows[j];
      const sj = j >> 5;
      const bpj = (j & 31) + 1;
      const maskJ = bpj >= 32 ? 0 : (~((1 << bpj) - 1)) >>> 0;
      common[sj] = (ri[sj] & rj[sj] & maskJ) >>> 0;
      for (let w = sj + 1; w < W; w++) common[w] = (ri[w] & rj[w]) >>> 0;
      for (let w = sj; w < W; w++) {
        let x = common[w];
        while (x !== 0) {
          const b = x & (-x);
          const k = (w << 5) + (31 - Math.clz32(b >>> 0));
          x = (x ^ b) >>> 0;
          T++;
          const rk = rows[k];
          const sk = k >> 5;
          const bpk = (k & 31) + 1;
          let cnt = 0;
          if (bpk < 32) {
            const maskK = (~((1 << bpk) - 1)) >>> 0;
            common2[sk] = (common[sk] & rk[sk] & maskK) >>> 0;
          } else {
            common2[sk] = 0;
          }
          cnt += popcount32(common2[sk]);
          for (let w2 = sk + 1; w2 < W; w2++) {
            common2[w2] = (common[w2] & rk[w2]) >>> 0;
            cnt += popcount32(common2[w2]);
          }
          K4 += cnt;
          if (cnt >= 2) {
            for (let w2 = sk; w2 < W; w2++) {
              let y = common2[w2];
              while (y !== 0) {
                const b2 = y & (-y);
                const l = (w2 << 5) + (31 - Math.clz32(b2 >>> 0));
                y = (y ^ b2) >>> 0;
                const rl = rows[l];
                const sl = l >> 5;
                const bpl = (l & 31) + 1;
                let c5 = 0;
                if (bpl < 32) {
                  const maskL = (~((1 << bpl) - 1)) >>> 0;
                  c5 += popcount32(common2[sl] & rl[sl] & maskL);
                }
                for (let w3 = sl + 1; w3 < W; w3++) c5 += popcount32(common2[w3] & rl[w3]);
                K5 += c5;
              }
            }
          }
        }
      }
    }
  }
  return { T, K4, K5 };
}

// ---------------------------------------------------------------- as familias
function tcgEdges(n) {
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) edges.push([i - 1, j - 1]);
  return edges;
}
function paleyEdges(q) {
  const isQR = new Uint8Array(q);
  for (let a = 1; a < q; a++) isQR[(a * a) % q] = 1;
  const edges = [];
  for (let i = 0; i < q; i++) for (let j = i + 1; j < q; j++) if (isQR[(j - i) % q]) edges.push([i, j]);
  return edges;
}

// ------------------------------------------------ null 1: double-edge swap grau-preservado
// Corpo IDENTICO a exp09.swapNullTriangles / exp07.nullTriangles / B002.swapNull.
// UNICA variacao permitida (item 1): o alvo targetAccepted. Nao alterar mais nada.
function swapNull(baseEdges, n, seed, targetAccepted, counter) {
  const rand = mulberry32(seed);
  const adj = []; for (let i = 0; i < n; i++) adj.push(new Uint8Array(n));
  const edges = baseEdges.map(e => [e[0], e[1]]);
  for (const [u, v] of edges) { adj[u][v] = 1; adj[v][u] = 1; }
  const m = edges.length;
  const cap = targetAccepted * 3000; let acc = 0, att = 0;
  while (acc < targetAccepted && att < cap) {
    att++;
    const i = (rand() * m) | 0; let j = (rand() * m) | 0; if (i === j) continue;
    let [a, b] = edges[i]; if (rand() < 0.5) { const x = a; a = b; b = x; }
    let [c, d] = edges[j]; if (rand() < 0.5) { const x = c; c = d; d = x; }
    if (a === d || c === b) continue; if (a === c || b === d) continue;
    if (adj[a][d] || adj[c][b]) continue;
    adj[a][b] = 0; adj[b][a] = 0; adj[c][d] = 0; adj[d][c] = 0;
    adj[a][d] = 1; adj[d][a] = 1; adj[c][b] = 1; adj[b][c] = 1;
    edges[i] = [a, d]; edges[j] = [c, b]; acc++;
  }
  const { rows, W } = rowsFromEdges(n, edges);
  const counts = counter(rows, n, W);
  return { T: counts.T, K4: counts.K4, K5: counts.K5 === undefined ? null : counts.K5, accepted: acc };
}

// ------------------------------------------------ null 2 (item 4): circulante regular aleatorio
// S subset de Z_q\{0}, simetrico (S = -S), (q-1)/4 pares {x,-x} escolhidos
// uniformemente entre os (q-1)/2 pares disponiveis -> |S| = (q-1)/2 = grau de P_q.
function circulantNull(q, seed, counter) {
  const rand = mulberry32(seed);
  const nPairs = (q - 1) / 2;          // pares {x,-x}, x=1..(q-1)/2
  const pick = (q - 1) / 4;            // quantos pares entram em S
  const idx = Array.from({ length: nPairs }, (_, i) => i + 1);   // representantes 1..(q-1)/2
  for (let i = nPairs - 1; i > 0; i--) { const j = (rand() * (i + 1)) | 0; const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
  const inS = new Uint8Array(q);
  for (let i = 0; i < pick; i++) { const x = idx[i]; inS[x] = 1; inS[q - x] = 1; }
  const edges = [];
  for (let i = 0; i < q; i++) for (let j = i + 1; j < q; j++) if (inS[(j - i) % q]) edges.push([i, j]);
  const { rows, W } = rowsFromEdges(q, edges);
  const c = counter(rows, q, W);
  return { T: c.T, K4: c.K4, K5: c.K5 === undefined ? null : c.K5, m: edges.length, sSize: 2 * pick };
}

// ------------------------------------------------------- formulas fechadas C-074 / C-075
function computeS4(p) {
  const isQR = new Uint8Array(p);
  for (let i = 1; i < p; i++) isQR[(i * i) % p] = 1;
  const chi = new Int8Array(p);
  for (let x = 1; x < p; x++) chi[x] = isQR[x] ? 1 : -1;
  let S4 = 0;
  for (let b = 1; b < p; b++) {
    const cb = chi[b];
    for (let c = 1; c < p; c++) {
      if (c === b) continue;
      const bc = ((b - c) % p + p) % p;
      const cbc = cb * chi[c] * chi[bc];
      if (cbc === 0) continue;
      for (let d = 1; d < p; d++) {
        if (d === b || d === c) continue;
        const bd = ((b - d) % p + p) % p;
        const cd = ((c - d) % p + p) % p;
        S4 += cbc * chi[d] * chi[bd] * chi[cd];
      }
    }
  }
  return S4;
}
function c4Formula(p) {
  const poly = (p - 1) * (p * p - 20 * p + 81);
  const S4 = computeS4(p);
  return { c4: p * (poly + S4) / 1536, S4 };
}

// --- C-075: labs_archive/ramsey_paley_clique/src/c5_final_verify.js (copia literal do nucleo)
function legendreSymbol(n, p) {
  const m = ((n % p) + p) % p;
  if (m === 0) return 0;
  let r = 1, base = m, exp = (p - 1) / 2;
  while (exp > 0) {
    if (exp % 2 === 1) r = (r * base) % p;
    base = (base * base) % p;
    exp = Math.floor(exp / 2);
  }
  return r === 1 ? 1 : -1;
}
function computeT5(p) {
  let weightedSum = 0;
  for (let x = 2; x < p; x++) {
    const chi_x = legendreSymbol(x, p);
    let a_x = 0;
    for (let z = 0; z < p; z++) {
      const val = (z * ((z - 1 + p) % p) % p * ((z - x + p) % p)) % p;
      a_x -= legendreSymbol(val, p);
    }
    weightedSum += chi_x * a_x * a_x;
  }
  return weightedSum + (p - 3);
}
function pureP(p) {
  return (p - 2) * (p - 3) * (p - 4) + 180 * (p - 7) + 300 * (p - 4) - 45 * (p - 3) * (p - 4) + 45 * (p - 3) - 60 - 360;
}
// decomposicao de Gauss p = a^2 + b^2 com a impar, b par (u = a^2 - b^2 independe dos sinais)
function gaussAB(p) {
  for (let a = 1; a * a <= p; a += 2) {
    const r = p - a * a;
    const b = Math.round(Math.sqrt(r));
    if (b * b === r && b % 2 === 0) return { a, b, u: a * a - b * b };
  }
  return null;
}
function c5Formula(p) {
  const g = gaussAB(p);
  if (!g) return null;
  const t5 = computeT5(p);
  const c3g = (pureP(p) + 12 * g.u * (p - 19) + 15 * t5) / 3072;
  const c5 = p * (p - 1) * c3g / 40;
  return { c5, c3Gamma: c3g, T5: t5, a: g.a, b: g.b, u: g.u };
}

// ================================================================ estado / checkpoint
const state = {
  briefing: 'B-003',
  script: 'pesquisa/lab/scratch/B003-k5-e-controle-mistura.js',
  started: new Date().toISOString(),
  node: process.version,
  seedsFormula: '1009 + 7919*i, i=0..19 (mais offset escala*104729, identico a exp07/exp09/B-002)',
  swapFactorBaseline: SWAP_FACTOR,
  mixingMultipliers: MIXING_MULTIPLIERS,
  groundTruth: null,
  item1_mistura: [],
  item3_k5: [],
  item4_circulante: [],
  puladas: [],
  finished: null,
  wallSecondsTotal: null,
  parouPor: null,
};
function checkpoint() { fs.writeFileSync(CHECKPOINT, JSON.stringify(state, null, 2)); }

function b002rec(familia, escala) {
  return B002.escalas.find(r => r.familia === familia && r.escala === escala) || null;
}

// ================================================================ GROUND TRUTH
function groundTruth() {
  const items = [];

  // ---- GT1: contador K5 em grafos completos
  const gt1fail = []; const gt1detail = [];
  for (const [nv, e3, e4, e5] of [[10, 120, 210, 252], [12, 220, 495, 792]]) {
    const edges = [];
    for (let i = 0; i < nv; i++) for (let j = i + 1; j < nv; j++) edges.push([i, j]);
    const { rows, W } = rowsFromEdges(nv, edges);
    const c = countK3K4K5Bitset(rows, nv, W);
    if (c.K5 !== e5) gt1fail.push(`K5(K_${nv})=${c.K5} != C(${nv},5)=${e5}`);
    if (c.K4 !== e4) gt1fail.push(`K4(K_${nv})=${c.K4} != C(${nv},4)=${e4}`);
    if (c.T !== e3) gt1fail.push(`K3(K_${nv})=${c.T} != C(${nv},3)=${e3}`);
    gt1detail.push({ grafo: `K_${nv}`, K3: c.T, K3esp: e3, K4: c.K4, K4esp: e4, K5: c.K5, K5esp: e5 });
    console.log(`  [GT1] K_${nv}: K3=${c.T}(esp ${e3}) K4=${c.K4}(esp ${e4}) K5=${c.K5}(esp ${e5})`);
  }
  items.push({ id: 'GT1', desc: 'contador de K5 contra K_10 (C(10,5)=252) e K_12 (C(12,5)=792)', status: gt1fail.length ? 'FALHOU' : 'PASSOU', failures: gt1fail, detail: gt1detail });

  // ---- GT2: N5(P_q) vs formula fechada C-075, q in {13,17,29,53}
  const gt2fail = []; const gt2detail = [];
  for (const q of [13, 17, 29, 53]) {
    const edges = paleyEdges(q);
    const { rows, W } = rowsFromEdges(q, edges);
    const c = countK3K4K5Bitset(rows, q, W);
    const f = c5Formula(q);
    const ok = f !== null && Math.abs(c.K5 - f.c5) < 0.5;
    if (!ok) gt2fail.push(`N5(P_${q})=${c.K5} != c5(C-075)=${f ? f.c5 : 'n/d'}`);
    gt2detail.push({ q, N5_direto: c.K5, c5_formula_C075: f ? f.c5 : null, c3Gamma: f ? f.c3Gamma : null, T5: f ? f.T5 : null, a: f ? f.a : null, b: f ? f.b : null, u: f ? f.u : null, formulaOK_c5: ok });
    console.log(`  [GT2] P_${q}: N5(direto)=${c.K5} c5(C-075)=${f ? f.c5 : 'n/d'} (c3(Gamma)=${f ? f.c3Gamma : '-'}, u=${f ? f.u : '-'}) ${ok ? 'OK' : 'DIVERGE'}`);
  }
  items.push({ id: 'GT2', desc: 'N5(P_q) contra formula fechada C-075 (q in 13,17,29,53)', status: gt2fail.length ? 'FALHOU' : 'PASSOU', failures: gt2fail, detail: gt2detail });

  // ---- GT3: reproducao BIT-EXATA de delta4 contra B002-parcial.json
  const gt3fail = []; const gt3detail = [];
  for (const [familia, escala] of [['TCG', 60], ['Paley', 101]]) {
    const ref = b002rec(familia, escala);
    const edges = familia === 'TCG' ? tcgEdges(escala) : paleyEdges(escala);
    const nv = escala;
    const { rows, W } = rowsFromEdges(nv, edges);
    const real = countK3K4K5Bitset(rows, nv, W);   // contador NOVO (com K5)
    const target = SWAP_FACTOR * edges.length;
    const K4s = [], Ts = [];
    for (const s of SEEDS) { const r = swapNull(edges, nv, s + escala * 104729, target, countK3K4K5Bitset); K4s.push(r.K4); Ts.push(r.T); }
    const nm4 = mean(K4s), d4 = real.K4 / nm4;
    const okN4 = real.K4 === ref.N4;
    const okMean = Math.abs(nm4 - ref.null4Mean) < 1e-9;
    const okDelta = Math.abs(d4 - ref.delta4) < 1e-12;
    const okN3 = real.T === ref.N3;
    if (!(okN4 && okMean && okDelta && okN3)) gt3fail.push(`${familia} ${escala}: N4=${real.K4}/${ref.N4}, nullMean=${nm4}/${ref.null4Mean}, delta4=${d4}/${ref.delta4}`);
    gt3detail.push({ familia, escala, N4_repro: real.K4, N4_B002: ref.N4, null4Mean_repro: nm4, null4Mean_B002: ref.null4Mean, delta4_repro: d4, delta4_B002: ref.delta4, N3_repro: real.T, N3_B002: ref.N3, bitExato: okN4 && okMean && okDelta && okN3 });
    console.log(`  [GT3] ${familia} ${escala}: delta4=${d4.toFixed(14)} (B002 ${ref.delta4.toFixed(14)}) N4=${real.K4}/${ref.N4} <null4>=${nm4}/${ref.null4Mean} ${okN4 && okMean && okDelta && okN3 ? 'BIT-EXATO' : 'DIVERGE'}`);
  }
  items.push({ id: 'GT3', desc: 'reproducao bit-exata de delta4 vs B002-parcial.json (TCG n=60, Paley q=101) com o contador estendido para K5', status: gt3fail.length ? 'FALHOU' : 'PASSOU', failures: gt3fail, detail: gt3detail });

  const status = items.every(i => i.status === 'PASSOU') ? 'PASSOU' : 'FALHOU';
  return { status, items };
}

// ================================================================ ITEM 1 — controle de mistura
function item1() {
  console.log('\n=== ITEM 1 — CONTROLE DE MISTURA (delta4 vs swapMultiplier) ===');
  const plano = [['TCG', 60], ['Paley', 197], ['Paley', 293]];
  for (const [familia, escala] of plano) {
    const edges = familia === 'TCG' ? tcgEdges(escala) : paleyEdges(escala);
    const nv = escala;
    const { rows, W } = rowsFromEdges(nv, edges);
    const real = countK3K4Bitset(rows, nv, W);
    const m = edges.length;
    const ref = b002rec(familia, escala);
    for (const mult of MIXING_MULTIPLIERS) {
      if (elapsed() > WALL_CAP_SECONDS) {
        state.puladas.push({ item: 1, familia, escala, swapMultiplier: mult, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
        checkpoint(); continue;
      }
      const ts = performance.now();
      const target = mult * m;
      const K4s = [], Ts = []; let minAcc = Infinity, attTot = 0;
      for (const s of SEEDS) {
        const r = swapNull(edges, nv, s + escala * 104729, target, countK3K4Bitset);
        K4s.push(r.K4); Ts.push(r.T); minAcc = Math.min(minAcc, r.accepted);
      }
      const n4m = mean(K4s), n4s = std(K4s);
      const rt = (performance.now() - ts) / 1000;
      const rec = {
        item: 1, familia, escala, vertices: nv, m, nullEnsemble: 'swap', swapMultiplier: mult,
        N4: real.K4, null4Mean: n4m, null4Std: n4s, null4Min: Math.min(...K4s), null4Max: Math.max(...K4s),
        delta4: real.K4 / n4m, absDev4: Math.abs(real.K4 / n4m - 1),
        erroPadraoMedia4: n4s / Math.sqrt(SEEDS.length),
        sigmaRelPorSeed4: n4s / n4m,
        minAccepted4: minAcc, targetAccepted4: target,
        N3: real.T, null3Mean: mean(Ts), null3Std: std(Ts), delta3: real.T / mean(Ts),
        seeds: SEEDS.length, runtimeSeconds: rt,
        reproduzB002: mult === SWAP_FACTOR && ref ? (real.K4 === ref.N4 && Math.abs(n4m - ref.null4Mean) < 1e-9 && Math.abs(real.K4 / n4m - ref.delta4) < 1e-12) : null,
      };
      state.item1_mistura.push(rec);
      console.log(`[I1 ${familia} ${escala} x${mult}] delta4=${rec.delta4.toFixed(6)} |d4-1|=${rec.absDev4.toFixed(6)} <null4>=${n4m.toFixed(1)}+/-${n4s.toFixed(1)} sem=${rec.erroPadraoMedia4.toFixed(1)} minAcc=${minAcc}/${target} ${rec.reproduzB002 === null ? '' : (rec.reproduzB002 ? 'REPRO-B002-OK' : 'REPRO-B002-DIVERGE')} ${rt.toFixed(1)}s`);
      checkpoint();
    }
  }
  // leitura declarada antes de rodar
  const veredito = [];
  for (const [familia, escala] of plano) {
    const r20 = state.item1_mistura.find(r => r.familia === familia && r.escala === escala && r.swapMultiplier === 20);
    const r400 = state.item1_mistura.find(r => r.familia === familia && r.escala === escala && r.swapMultiplier === 400);
    const r100 = state.item1_mistura.find(r => r.familia === familia && r.escala === escala && r.swapMultiplier === 100);
    if (!r20 || !r400) continue;
    const drift = Math.abs(r400.delta4 - r20.delta4);
    const deficit = Math.abs(r20.delta4 - 1);
    const semRel = r20.erroPadraoMedia4 / r20.null4Mean;  // erro-padrao da media, em unidades de delta
    veredito.push({
      familia, escala,
      delta4_x20: r20.delta4, delta4_x100: r100 ? r100.delta4 : null, delta4_x400: r400.delta4,
      driftAbs_400_vs_20: drift, deficit_x20: deficit,
      razao_drift_sobre_deficit: drift / deficit,
      erroPadraoMediaRelativo_x20: semRel,
      razao_drift_sobre_erroPadraoMedia: drift / semRel,
      artefatoDeMistura: drift > 0.5 * deficit,
      driftAbaixoDoErroPadraoMedia: drift < semRel,
    });
  }
  state.item1_veredito = veredito;
  console.log('\n--- ITEM 1: leitura ---');
  for (const v of veredito) {
    console.log(`${v.familia} ${v.escala}: d4(20)=${v.delta4_x20.toFixed(6)} d4(100)=${v.delta4_x100 === null ? '-' : v.delta4_x100.toFixed(6)} d4(400)=${v.delta4_x400.toFixed(6)} | drift=${v.driftAbs_400_vs_20.toExponential(3)} deficit=${v.deficit_x20.toExponential(3)} drift/deficit=${v.razao_drift_sobre_deficit.toFixed(4)} drift/sem=${v.razao_drift_sobre_erroPadraoMedia.toFixed(3)} -> ${v.artefatoDeMistura ? 'ARTEFATO DE MISTURA' : 'robusto'}`);
  }
  checkpoint();
  return veredito;
}

// ================================================================ ITEM 3 — k=5
function item3(pularPaley) {
  console.log('\n=== ITEM 3 — TERCEIRO PONTO k=5 ===');
  const plano = [
    ...NS_TCG.map(n => ({ familia: 'TCG', escala: n, obrig: true })),
    ...QS_PALEY_OBRIG.map(q => ({ familia: 'Paley', escala: q, obrig: true })),
    ...QS_PALEY_OPC.map(q => ({ familia: 'Paley', escala: q, obrig: false })),
  ];
  let prevScaleSeconds = 0;
  for (const it of plano) {
    const { familia, escala, obrig } = it;
    if (familia === 'Paley' && pularPaley) {
      state.puladas.push({ item: 3, familia, escala, motivo: 'ITEM 1 indicou artefato de mistura no ramo Paley — B-003 item 1 proibe seguir para os itens 3/4 no lado Paley' });
      console.log(`  >> PULADA Paley ${escala}: item 1 vetou o ramo Paley`);
      checkpoint(); continue;
    }
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ item: 3, familia, escala, motivo: `teto de parede (${elapsed().toFixed(0)}s decorridos)` });
      state.parouPor = 'teto de tempo de parede';
      checkpoint(); continue;
    }
    const edges = familia === 'TCG' ? tcgEdges(escala) : paleyEdges(escala);
    const nv = escala;
    const W = (nv >> 5) + 1;
    const m = edges.length;
    // estimativa de custo: conta K3/K4 do grafo real (barato, sem o nivel K5)
    const { rows } = rowsFromEdges(nv, edges);
    const pre = countK3K4Bitset(rows, nv, W);
    const wordOps = Math.round((m + pre.T + pre.K4) * W * (1 + SEEDS.length));
    console.log(`\n[ESTIMATIVA ${familia} ${escala}] m=${m} W=${W} K3=${pre.T} K4=${pre.K4} -> wordOpsEstimadas=${wordOps.toExponential(3)} (21 realizacoes)`);
    if (wordOps > WORDOPS_CAP) {
      const motivo = `wordOpsEstimadas ${wordOps.toExponential(3)} > teto 1e9/escala (B-003 orcamento)`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ item: 3, familia, escala, obrigatoria: obrig, motivo, wordOpsEstimadas: wordOps });
      checkpoint(); continue;
    }
    if (prevScaleSeconds > SCALE_CAP_SECONDS) {
      const motivo = `escala anterior levou ${prevScaleSeconds.toFixed(0)}s > 600s`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ item: 3, familia, escala, obrigatoria: obrig, motivo, wordOpsEstimadas: wordOps });
      checkpoint(); continue;
    }
    if (!obrig && elapsed() > WALL_CAP_SECONDS * 0.7) {
      const motivo = `escala OPCIONAL e ${elapsed().toFixed(0)}s ja decorridos (>70% do teto)`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ item: 3, familia, escala, obrigatoria: obrig, motivo, wordOpsEstimadas: wordOps });
      checkpoint(); continue;
    }

    const ts = performance.now();
    const real = countK3K4K5Bitset(rows, nv, W);
    const target = SWAP_FACTOR * m;
    const K5s = [], K4s = [], Ts = []; let minAcc = Infinity;
    for (const s of SEEDS) {
      const r = swapNull(edges, nv, s + escala * 104729, target, countK3K4K5Bitset);
      K5s.push(r.K5); K4s.push(r.K4); Ts.push(r.T); minAcc = Math.min(minAcc, r.accepted);
    }
    const n5m = mean(K5s), n5s = std(K5s);
    const n4m = mean(K4s), n4s = std(K4s);
    const rt = (performance.now() - ts) / 1000;
    const ref = b002rec(familia, escala);
    const rec = {
      item: 3, familia, escala, vertices: nv, m, W, nullEnsemble: 'swap', swapMultiplier: SWAP_FACTOR,
      N5: real.K5, null5Mean: n5m, null5Std: n5s, null5Min: Math.min(...K5s), null5Max: Math.max(...K5s),
      delta5: n5m > 0 ? real.K5 / n5m : null,
      absDev5: n5m > 0 ? Math.abs(real.K5 / n5m - 1) : null,
      sigmaRelPorSeed5: n5m > 0 ? n5s / n5m : null,
      erroPadraoMedia5: n5s / Math.sqrt(SEEDS.length),
      erroPadraoMediaRel5: n5m > 0 ? (n5s / Math.sqrt(SEEDS.length)) / n5m : null,
      minAccepted5: minAcc, targetAccepted5: target,
      formulaOK_c5: null, c5_formula_C075: null,
      N4: real.K4, null4Mean: n4m, null4Std: n4s, delta4: real.K4 / n4m,
      N3: real.T, null3Mean: mean(Ts), delta3: real.T / mean(Ts),
      delta4_B002: ref ? ref.delta4 : null, delta3_B002: ref ? ref.delta3 : null,
      reproduzB002_delta4: ref ? Math.abs(real.K4 / n4m - ref.delta4) < 1e-12 : null,
      seeds: SEEDS.length, wordOpsEstimadas: wordOps, runtimeSeconds: rt, obrigatoria: obrig,
    };
    if (familia === 'Paley') {
      const f = c5Formula(escala);
      rec.c5_formula_C075 = f ? f.c5 : null;
      rec.formulaOK_c5 = f ? Math.abs(real.K5 - f.c5) < 0.5 : null;
      rec.c3Gamma_C075 = f ? f.c3Gamma : null;
    }
    // razoes brutas (SEM ajuste de curva — LT-007)
    rec.razao_1md5_sobre_1md4 = (rec.delta5 !== null && Math.abs(rec.delta4 - 1) > 0) ? (1 - rec.delta5) / (1 - rec.delta4) : null;
    rec.razao_1md4_sobre_1md3 = Math.abs(rec.delta3 - 1) > 0 ? (1 - rec.delta4) / (1 - rec.delta3) : null;
    state.item3_k5.push(rec);
    prevScaleSeconds = rt;
    console.log(`[I3 ${familia} ${escala}] N5=${rec.N5}${familia === 'Paley' ? ` (C-075 ${rec.formulaOK_c5 ? 'OK' : 'DIVERGE'})` : ''} <null5>=${n5m.toFixed(1)}+/-${n5s.toFixed(1)} [${rec.null5Min},${rec.null5Max}] delta5=${rec.delta5 === null ? '-' : rec.delta5.toFixed(6)} sigmaRel5=${rec.sigmaRelPorSeed5 === null ? '-' : (100 * rec.sigmaRelPorSeed5).toFixed(2) + '%'} | d4=${rec.delta4.toFixed(6)}${rec.reproduzB002_delta4 ? ' (=B002)' : ''} d3=${rec.delta3.toFixed(6)} | (1-d5)/(1-d4)=${rec.razao_1md5_sobre_1md4 === null ? '-' : rec.razao_1md5_sobre_1md4.toFixed(3)} | ${rt.toFixed(1)}s`);
    checkpoint();
  }
}

// ================================================================ ITEM 4 — null circulante
function item4(pularPaley) {
  console.log('\n=== ITEM 4 — SEGUNDO NULL: circulante regular aleatorio sobre Z_q ===');
  if (pularPaley) {
    state.puladas.push({ item: 4, familia: 'Paley', escala: 'todas', motivo: 'ITEM 1 indicou artefato de mistura no ramo Paley — B-003 item 1 proibe seguir para os itens 3/4 no lado Paley' });
    console.log('  >> PULADO: item 1 vetou o ramo Paley');
    checkpoint(); return;
  }
  for (const q of QS_CIRC) {
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ item: 4, familia: 'Paley', escala: q, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
      checkpoint(); continue;
    }
    const ts = performance.now();
    const edges = paleyEdges(q);
    const { rows, W } = rowsFromEdges(q, edges);
    const real = countK3K4K5Bitset(rows, q, W);
    const K5s = [], K4s = [], Ts = []; const ms = new Set();
    for (const s of SEEDS) {
      const r = circulantNull(q, s + q * 104729, countK3K4K5Bitset);
      K5s.push(r.K5); K4s.push(r.K4); Ts.push(r.T); ms.add(r.m);
    }
    const n4m = mean(K4s), n4s = std(K4s), n5m = mean(K5s), n5s = std(K5s);
    const rt = (performance.now() - ts) / 1000;
    const rec = {
      item: 4, familia: 'Paley', escala: q, vertices: q, m: edges.length,
      nullEnsemble: 'circulante', grauPreservado: true, mDoNull: [...ms],
      N4: real.K4, null4Mean: n4m, null4Std: n4s, delta4: real.K4 / n4m, absDev4: Math.abs(real.K4 / n4m - 1),
      sigmaRelPorSeed4: n4s / n4m, erroPadraoMedia4: n4s / Math.sqrt(SEEDS.length),
      N5: real.K5, null5Mean: n5m, null5Std: n5s, delta5: n5m > 0 ? real.K5 / n5m : null,
      absDev5: n5m > 0 ? Math.abs(real.K5 / n5m - 1) : null,
      sigmaRelPorSeed5: n5m > 0 ? n5s / n5m : null, erroPadraoMedia5: n5s / Math.sqrt(SEEDS.length),
      N3: real.T, null3Mean: mean(Ts), delta3: real.T / mean(Ts),
      delta4_nullSwap_B002: (b002rec('Paley', q) || {}).delta4 || null,
      seeds: SEEDS.length, runtimeSeconds: rt,
    };
    state.item4_circulante.push(rec);
    console.log(`[I4 Paley ${q} circulante] m(null)=${[...ms].join(',')} (P_q m=${edges.length}) | delta4=${rec.delta4.toFixed(6)} (swap: ${rec.delta4_nullSwap_B002 ? rec.delta4_nullSwap_B002.toFixed(6) : '-'}) delta5=${rec.delta5 === null ? '-' : rec.delta5.toFixed(6)} delta3=${rec.delta3.toFixed(6)} | sigmaRel4=${(100 * rec.sigmaRelPorSeed4).toFixed(2)}% sigmaRel5=${rec.sigmaRelPorSeed5 === null ? '-' : (100 * rec.sigmaRelPorSeed5).toFixed(2) + '%'} | ${rt.toFixed(1)}s`);
    checkpoint();
  }
}

// ================================================================ main
function main() {
  console.log('=== B-003 :: controle de mistura + k=5 + segundo null (scratch) ===');
  console.log(`node ${process.version}; teto de parede efetivo ${WALL_CAP_SECONDS / 60} min\n`);

  console.log('--- GROUND TRUTH (§30) — antes de qualquer numero novo ---');
  const gt = groundTruth();
  state.groundTruth = gt;
  checkpoint();
  console.log(`--- GROUND TRUTH: ${gt.status} (${elapsed().toFixed(1)}s) ---`);
  if (gt.status !== 'PASSOU') {
    state.parouPor = 'ground truth FALHOU — nenhum numero novo produzido (B-003 item 3: "se qualquer um falhar, pare")';
    state.finished = new Date().toISOString();
    state.wallSecondsTotal = elapsed();
    checkpoint();
    console.log(`PARANDO: ${state.parouPor}`);
    console.log(JSON.stringify(gt.items.flatMap(i => i.failures), null, 2));
    return;
  }

  const ver = item1();
  const artefatoPaley = ver.some(v => v.familia === 'Paley' && v.artefatoDeMistura);
  const artefatoTCG = ver.some(v => v.familia === 'TCG' && v.artefatoDeMistura);
  state.item1_artefatoPaley = artefatoPaley;
  state.item1_artefatoTCG = artefatoTCG;
  checkpoint();
  if (artefatoPaley) console.log('\n*** ITEM 1: ARTEFATO DE MISTURA NO RAMO PALEY — itens 3 e 4 do lado Paley SERAO PULADOS ***');
  if (artefatoTCG) console.log('\n*** ITEM 1: ARTEFATO DE MISTURA NO RAMO TCG — grave, abre a nota ***');

  item3(artefatoPaley);
  item4(artefatoPaley);

  state.finished = new Date().toISOString();
  state.wallSecondsTotal = elapsed();
  if (!state.parouPor) state.parouPor = 'plano concluido dentro do orcamento';
  checkpoint();

  console.log('\n=== RESUMO ===');
  console.log('-- item 1 (mistura) --');
  for (const r of state.item1_mistura) console.log(`${r.familia}\t${r.escala}\tx${r.swapMultiplier}\tdelta4=${r.delta4.toFixed(6)}\tsem=${(r.erroPadraoMedia4 / r.null4Mean).toExponential(2)}`);
  console.log('-- item 3 (k=5) --');
  for (const r of state.item3_k5) console.log(`${r.familia}\t${r.escala}\tN5=${r.N5}\t<null5>=${r.null5Mean.toFixed(1)}+/-${r.null5Std.toFixed(1)}\tdelta5=${r.delta5 === null ? '-' : r.delta5.toFixed(6)}\tdelta4=${r.delta4.toFixed(6)}\tdelta3=${r.delta3.toFixed(6)}\t(1-d5)/(1-d4)=${r.razao_1md5_sobre_1md4 === null ? '-' : r.razao_1md5_sobre_1md4.toFixed(3)}`);
  console.log('-- item 4 (circulante) --');
  for (const r of state.item4_circulante) console.log(`Paley\t${r.escala}\tdelta4=${r.delta4.toFixed(6)}\tdelta5=${r.delta5 === null ? '-' : r.delta5.toFixed(6)}\tdelta3=${r.delta3.toFixed(6)}`);
  console.log(`\nescalas puladas: ${state.puladas.length}`);
  for (const p of state.puladas) console.log(`  item${p.item} ${p.familia} ${p.escala}: ${p.motivo}`);
  console.log(`\nparede total: ${state.wallSecondsTotal.toFixed(1)}s; parou por: ${state.parouPor}`);
  console.log(`checkpoint: ${CHECKPOINT}`);
}

main();
