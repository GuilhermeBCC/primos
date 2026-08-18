/**
 * B004-heterogeneidade-vs-exclusao.js — SCRATCH (descartavel). Briefing B-004.
 *
 * Item 1: circulante regular aleatorio como grafo REAL vs null de swap grau-preservado
 *         (20 realizacoes x 20 seeds), q=101 obrigatoria, q=149 opcional.
 * Item 2: literatura — custo zero de computacao, registrado em pesquisa/direcoes.md (L-002).
 * Item 3: celula vazia do D-001 — INT[n,2n] e COMP[n,2n], n in {30,40,50,60}, k=3,4,5,
 *         com PORTAO de cvGraus medido ANTES de qualquer delta, e TCG_n / P_q na mesma tabela.
 * Item 4: segundo null do TCG — beta-model canonico (peelUniversals + betaSolve, copia
 *         literal de codigo/exp07_beta_model_core.js linhas 101/123), n in {30,40,50,60}.
 *
 * Ground truth (AGENTS.md §30) ANTES de qualquer numero novo:
 *   GT1 contador contra K_10 (120/210/252) e K_12 (220/495/792)
 *   GT2 reproducao BIT-EXATA de delta3/delta4/delta5 contra B003-parcial.json
 *       em TCG n=60 e Paley q=101  -> reproduzB003_delta4 / reproduzB003_delta5
 *   GT3 construtores novos (INT[30,60], COMP[30,60]) conferidos contra forca bruta
 *       por gcd (|V|, |E|, sequencia de graus)  -> gt3ConstrutorOK
 *   GT4 betaFitMaxErroGrauRel < 1e-6 em todas as escalas do item 4 (bloqueia SO o item 4)
 *
 * PROIBICOES respeitadas: nenhum laco quintuplo sobre adjacencia (countK3K4K5Bitset);
 * nenhum configuration model; nenhum ajuste de curva; null pre-registrado inalterado
 * (mediana/assimetria sao SENSIBILIDADE DECLARADA ao lado, nunca baseline);
 * universais tratados EXATAMENTE (peeling), nunca probabilisticamente;
 * nenhuma faixa proibida tocada (INT/COMP n>=80; Paley q>=389; TCG n>60; NS_ANALYTIC).
 *
 * Checkpoint: B004-parcial.json apos CADA (item, familia, escala).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const SCRATCH_DIR = __dirname;
const CHECKPOINT = path.join(SCRATCH_DIR, 'B004-parcial.json');
const B003 = JSON.parse(fs.readFileSync(path.join(SCRATCH_DIR, 'B003-parcial.json'), 'utf8'));

const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;                    // pre-registrado (baseline)
const N_REALIZACOES_CIRC = 20;             // item 1: 20 realizacoes do circulante
const NS_INTERVALO = [30, 40, 50, 60];     // item 3 (INT/COMP) e item 4 (beta)
const QS_PALEY_REF = [101, 149];           // unicas escalas Paley autorizadas pelo B-004
const Q_CIRC_OBRIG = 101;
const Q_CIRC_OPC = 149;

const WALL_CAP_SECONDS = 80 * 60;          // margem sobre o teto de 90 min do briefing
const WORDOPS_CAP = 1e9;                   // por escala
const SCALE_CAP_SECONDS = 600;             // aborto por escala

const T0 = performance.now();
function elapsed() { return (performance.now() - T0) / 1000; }

// ---------------------------------------------------------------- utilitarios
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
// mediana amostral (media dos dois centrais quando N e par; N=20 aqui)
function median(xs) { const s = [...xs].sort((a, b) => a - b); const n = s.length; if (!n) return null; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
// assimetria amostral g1 = m3/m2^{3/2} com momentos POPULACIONAIS (sem correcao de Fisher-Pearson)
function skewness(xs) {
  const N = xs.length; if (N < 3) return null;
  const m = mean(xs);
  const m2 = xs.reduce((a, b) => a + (b - m) ** 2, 0) / N;
  const m3 = xs.reduce((a, b) => a + (b - m) ** 3, 0) / N;
  return m2 > 0 ? m3 / Math.pow(m2, 1.5) : 0;
}
function mulberry32(seed) {
  let s = seed | 0;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function popcount32(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  x = (x + (x >>> 4)) & 0x0f0f0f0f;
  return (Math.imul(x, 0x01010101) >>> 24);
}
function isPrime(x) { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }
function C2(u) { return u * (u - 1) / 2; }

// -------------------------------------------------- bitset: rows a partir de arestas
// COPIA LITERAL de B003-k5-e-controle-mistura.js (linhas 72-80)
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
 * countK3K4K5Bitset — COPIA LITERAL de B003-k5-e-controle-mistura.js (linha 133).
 * Bitset ancorado, 3 niveis de intersecao de vizinhanca. NAO ha laco quintuplo.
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
// COPIA LITERAL de B003 (linhas 198-209)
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

// --- FAMILIAS NOVAS do item 3 -------------------------------------------------
// vertices: os valores inteiros do intervalo, reindexados 0..|V|-1 na ordem crescente.
function valoresINT(n) { const v = []; for (let a = n; a <= 2 * n; a++) v.push(a); return v; }
function valoresCOMP(n) { const v = []; for (let a = n; a <= 2 * n; a++) if (!isPrime(a)) v.push(a); return v; }

// construtor OTIMIZADO: fatoracao em primos distintos + intersecao de conjuntos de primos.
// (caminho independente do gcd de Euclides — e o que o GT3 confere)
function primosDistintos(x) {
  const ps = []; let m = x;
  for (let d = 2; d * d <= m; d++) if (m % d === 0) { ps.push(d); while (m % d === 0) m /= d; }
  if (m > 1) ps.push(m);
  return ps;
}
function coprimeEdgesPorFatoracao(vals) {
  const fat = vals.map(primosDistintos);
  const edges = [];
  for (let i = 0; i < vals.length; i++) {
    const fi = fat[i];
    for (let j = i + 1; j < vals.length; j++) {
      const fj = fat[j];
      let compartilha = false;
      for (const p of fi) if (fj.indexOf(p) >= 0) { compartilha = true; break; }
      if (!compartilha) edges.push([i, j]);
    }
  }
  return edges;
}
// forca bruta INDEPENDENTE: gcd de Euclides direto, laco duplo (GT3)
function coprimeEdgesPorGcd(vals) {
  const edges = [];
  for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (gcd(vals[i], vals[j]) === 1) edges.push([i, j]);
  return edges;
}

// ------------------------------------------------ null 1: double-edge swap grau-preservado
// COPIA LITERAL de B003-k5-e-controle-mistura.js (linha 214). NADA alterado.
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

// -------------------- circulante regular aleatorio (item 1: e o grafo REAL, nao o null)
// COPIA LITERAL do construtor circulantNull de B003 (linha 240), so devolvendo as arestas.
function circulanteEdges(q, seed) {
  const rand = mulberry32(seed);
  const nPairs = (q - 1) / 2;
  const pick = (q - 1) / 4;
  const idx = Array.from({ length: nPairs }, (_, i) => i + 1);
  for (let i = nPairs - 1; i > 0; i--) { const j = (rand() * (i + 1)) | 0; const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
  const inS = new Uint8Array(q);
  for (let i = 0; i < pick; i++) { const x = idx[i]; inS[x] = 1; inS[q - x] = 1; }
  const edges = [];
  for (let i = 0; i < q; i++) for (let j = i + 1; j < q; j++) if (inS[(j - i) % q]) edges.push([i, j]);
  return { edges, sSize: 2 * pick };
}

// ------------------------------------------------ item 4: beta-model (canonico)
// peelUniversals — COPIA LITERAL de codigo/exp07_beta_model_core.js (linha 101)
function peelUniversals(deg, n) {
  const universal = new Uint8Array(n + 1);
  let removed = 0, changed = true, rounds = 0;
  const curDeg = Int32Array.from(deg);
  while (changed) {
    changed = false; rounds++;
    const curSize = n - removed;
    for (let v = 1; v <= n; v++) {
      if (!universal[v] && curDeg[v] === curSize - 1) {
        universal[v] = 1; removed++;
        for (let w = 1; w <= n; w++) if (!universal[w]) curDeg[w]--;
        changed = true;
      }
    }
    if (rounds > n) break;
  }
  const U = [], core = [];
  for (let v = 1; v <= n; v++) (universal[v] ? U : core).push(v);
  return { U, core, rounds: rounds - 1 };
}
// betaSolve — COPIA LITERAL de codigo/exp07_beta_model_core.js (linha 123)
function betaSolve(dp) {
  const n = dp.length;
  const x = new Float64Array(n);
  const sum = dp.reduce((a, b) => a + b, 0);
  const s = Math.sqrt(Math.max(sum, 1));
  for (let i = 0; i < n; i++) x[i] = dp[i] / s;
  const xn = new Float64Array(n);
  let resid = Infinity, it = 0;
  for (it = 1; it <= 50000; it++) {
    let maxres = 0;
    for (let i = 0; i < n; i++) {
      const xi = x[i];
      let Si = 0, gi = 0;
      for (let j = 0; j < n; j++) {
        if (j === i) continue;
        const d = 1 + xi * x[j];
        Si += x[j] / d;
        gi += (xi * x[j]) / d;
      }
      xn[i] = Si > 0 ? dp[i] / Si : 0;
      const r = Math.abs(gi - dp[i]);
      if (r > maxres) maxres = r;
    }
    x.set(xn);
    resid = maxres;
    if (resid < 1e-8) break;
  }
  return { x, resid, iters: it };
}

// ---------------------------------------------------------------- graus / portao
function grausDe(nv, edges) {
  const deg = new Int32Array(nv);
  for (const [a, b] of edges) { deg[a]++; deg[b]++; }
  const arr = Array.from(deg);
  const gm = mean(arr);
  return {
    grauMedio: gm,
    grauMin: Math.min(...arr),
    grauMax: Math.max(...arr),
    cvGraus: gm > 0 ? std(arr) / gm : null,     // sigma AMOSTRAL (n-1) / media — adimensional
    nUniversais: arr.filter(d => d === nv - 1).length,
    graus: arr,
  };
}

// ---------------------------------------------------------- medicao padrao (real vs null)
/**
 * Mede N3/N4/N5 do grafo REAL e do null de swap grau-preservado (20 seeds),
 * emitindo media, desvio, min, max, MEDIANA e ASSIMETRIA (sensibilidade declarada).
 */
function medirContraSwap(nv, edges, seedOffset) {
  const { rows, W } = rowsFromEdges(nv, edges);
  const real = countK3K4K5Bitset(rows, nv, W);
  const m = edges.length;
  const target = SWAP_FACTOR * m;
  const Ts = [], K4s = [], K5s = []; let minAcc = Infinity;
  for (const s of SEEDS) {
    const r = swapNull(edges, nv, s + seedOffset, target, countK3K4K5Bitset);
    Ts.push(r.T); K4s.push(r.K4); K5s.push(r.K5); minAcc = Math.min(minAcc, r.accepted);
  }
  const n3m = mean(Ts), n4m = mean(K4s), n5m = mean(K5s);
  const n3md = median(Ts), n4md = median(K4s), n5md = median(K5s);
  const n4s = std(K4s), n5s = std(K5s), n3s = std(Ts);
  return {
    m, W, vertices: nv,
    N3: real.T, N4: real.K4, N5: real.K5,
    null3Mean: n3m, null4Mean: n4m, null5Mean: n5m,
    null3Std: n3s, null4Std: n4s, null5Std: n5s,
    null4Min: Math.min(...K4s), null4Max: Math.max(...K4s),
    null5Min: Math.min(...K5s), null5Max: Math.max(...K5s),
    null3Median: n3md, null4Median: n4md, null5Median: n5md,
    delta3: n3m > 0 ? real.T / n3m : null,
    delta4: n4m > 0 ? real.K4 / n4m : null,
    delta5: n5m > 0 ? real.K5 / n5m : null,
    delta3Mediana: n3md > 0 ? real.T / n3md : null,
    delta4Mediana: n4md > 0 ? real.K4 / n4md : null,
    delta5Mediana: n5md > 0 ? real.K5 / n5md : null,
    assimetriaNull3: skewness(Ts), assimetriaNull4: skewness(K4s), assimetriaNull5: skewness(K5s),
    absDev4: n4m > 0 ? Math.abs(real.K4 / n4m - 1) : null,
    absDev5: n5m > 0 ? Math.abs(real.K5 / n5m - 1) : null,
    sigmaRelPorSeed4: n4m > 0 ? n4s / n4m : null,
    sigmaRelPorSeed5: n5m > 0 ? n5s / n5m : null,
    erroPadraoMedia4: n4s / Math.sqrt(SEEDS.length),
    erroPadraoMedia5: n5s / Math.sqrt(SEEDS.length),
    erroPadraoMediaRel4: n4m > 0 ? (n4s / Math.sqrt(SEEDS.length)) / n4m : null,
    erroPadraoMediaRel5: n5m > 0 ? (n5s / Math.sqrt(SEEDS.length)) / n5m : null,
    minAccepted4: minAcc, targetAccepted4: target,
    minAccepted5: minAcc, targetAccepted5: target,
    seeds: SEEDS.length,
    _Ts: Ts, _K4s: K4s, _K5s: K5s,
  };
}

function estimaWordOps(nv, edges, nRealizacoes) {
  const W = (nv >> 5) + 1;
  const { rows } = rowsFromEdges(nv, edges);
  const c = countK3K4K5Bitset(rows, nv, W);
  return { wordOpsEstimadas: Math.round((edges.length + c.T + c.K4) * W * nRealizacoes), K3: c.T, K4: c.K4, K5: c.K5, W };
}

// ================================================================ estado / checkpoint
const state = {
  briefing: 'B-004',
  script: 'pesquisa/lab/scratch/B004-heterogeneidade-vs-exclusao.js',
  started: new Date().toISOString(),
  node: process.version,
  seedsFormula: '1009 + 7919*i, i=0..19 (mais offset escala*104729) — identico a exp07/exp09/B-002/B-003',
  swapFactorBaseline: SWAP_FACTOR,
  observacaoMediana: 'null_kMedian / delta_kMediana / assimetriaNull_k sao SENSIBILIDADE DECLARADA reportada ao lado. O baseline pre-registrado continua sendo delta_k = N_k/<N_k(null)> pela MEDIA.',
  groundTruth: null,
  item1_circulanteReal: [],
  item3_portaoGraus: [],
  item3_familias: [],
  item4_beta: [],
  puladas: [],
  finished: null,
  wallSecondsTotal: null,
  parouPor: null,
};
function checkpoint() { fs.writeFileSync(CHECKPOINT, JSON.stringify(state, null, 2)); }

function b003rec(familia, escala) {
  return B003.item3_k5.find(r => r.familia === familia && r.escala === escala) || null;
}

// ================================================================ GROUND TRUTH
function groundTruth() {
  const items = [];

  // ---- GT1
  const gt1fail = []; const gt1detail = [];
  for (const [nv, e3, e4, e5] of [[10, 120, 210, 252], [12, 220, 495, 792]]) {
    const edges = [];
    for (let i = 0; i < nv; i++) for (let j = i + 1; j < nv; j++) edges.push([i, j]);
    const { rows, W } = rowsFromEdges(nv, edges);
    const c = countK3K4K5Bitset(rows, nv, W);
    if (c.T !== e3) gt1fail.push(`K3(K_${nv})=${c.T} != ${e3}`);
    if (c.K4 !== e4) gt1fail.push(`K4(K_${nv})=${c.K4} != ${e4}`);
    if (c.K5 !== e5) gt1fail.push(`K5(K_${nv})=${c.K5} != ${e5}`);
    gt1detail.push({ grafo: `K_${nv}`, K3: c.T, K3esp: e3, K4: c.K4, K4esp: e4, K5: c.K5, K5esp: e5 });
    console.log(`  [GT1] K_${nv}: K3=${c.T}(esp ${e3}) K4=${c.K4}(esp ${e4}) K5=${c.K5}(esp ${e5})`);
  }
  items.push({ id: 'GT1', desc: 'contador contra K_10 (120/210/252) e K_12 (220/495/792)', status: gt1fail.length ? 'FALHOU' : 'PASSOU', failures: gt1fail, detail: gt1detail });

  // ---- GT2: reproducao BIT-EXATA de delta3/delta4/delta5 vs B003-parcial.json
  const gt2fail = []; const gt2detail = [];
  for (const [familia, escala] of [['TCG', 60], ['Paley', 101]]) {
    const ref = b003rec(familia, escala);
    const edges = familia === 'TCG' ? tcgEdges(escala) : paleyEdges(escala);
    const r = medirContraSwap(escala, edges, escala * 104729);
    const ok3 = Math.abs(r.delta3 - ref.delta3) < 1e-12 && r.N3 === ref.N3;
    const ok4 = Math.abs(r.delta4 - ref.delta4) < 1e-12 && r.N4 === ref.N4 && Math.abs(r.null4Mean - ref.null4Mean) < 1e-9;
    const ok5 = Math.abs(r.delta5 - ref.delta5) < 1e-12 && r.N5 === ref.N5 && Math.abs(r.null5Mean - ref.null5Mean) < 1e-9;
    if (!(ok3 && ok4 && ok5)) gt2fail.push(`${familia} ${escala}: d3=${r.delta3}/${ref.delta3} d4=${r.delta4}/${ref.delta4} d5=${r.delta5}/${ref.delta5}`);
    gt2detail.push({
      familia, escala,
      N3_repro: r.N3, N3_B003: ref.N3, N4_repro: r.N4, N4_B003: ref.N4, N5_repro: r.N5, N5_B003: ref.N5,
      null4Mean_repro: r.null4Mean, null4Mean_B003: ref.null4Mean, null5Mean_repro: r.null5Mean, null5Mean_B003: ref.null5Mean,
      delta3_repro: r.delta3, delta3_B003: ref.delta3,
      delta4_repro: r.delta4, delta4_B003: ref.delta4,
      delta5_repro: r.delta5, delta5_B003: ref.delta5,
      reproduzB003_delta3: ok3, reproduzB003_delta4: ok4, reproduzB003_delta5: ok5,
    });
    console.log(`  [GT2] ${familia} ${escala}: d3=${r.delta3.toFixed(14)} (B003 ${ref.delta3.toFixed(14)}) d4=${r.delta4.toFixed(14)} (${ref.delta4.toFixed(14)}) d5=${r.delta5.toFixed(14)} (${ref.delta5.toFixed(14)}) -> ${ok3 && ok4 && ok5 ? 'BIT-EXATO' : 'DIVERGE'}`);
  }
  items.push({ id: 'GT2', desc: 'reproducao bit-exata de delta3/delta4/delta5 vs B003-parcial.json (TCG n=60, Paley q=101)', status: gt2fail.length ? 'FALHOU' : 'PASSOU', failures: gt2fail, detail: gt2detail });

  // ---- GT3: construtores novos vs forca bruta por gcd (INT[30,60], COMP[30,60])
  const gt3fail = []; const gt3detail = [];
  for (const [nome, vals] of [['INT[30,60]', valoresINT(30)], ['COMP[30,60]', valoresCOMP(30)]]) {
    const eOtim = coprimeEdgesPorFatoracao(vals);
    const eBrut = coprimeEdgesPorGcd(vals);
    const gOtim = grausDe(vals.length, eOtim);
    const gBrut = grausDe(vals.length, eBrut);
    const okV = true; // mesmo conjunto de valores por construcao
    const okE = eOtim.length === eBrut.length;
    const okDeg = gOtim.graus.length === gBrut.graus.length && gOtim.graus.every((d, i) => d === gBrut.graus[i]);
    // conferencia aresta a aresta
    const setO = new Set(eOtim.map(e => e[0] * 1000 + e[1]));
    const setB = new Set(eBrut.map(e => e[0] * 1000 + e[1]));
    let okSet = setO.size === setB.size; if (okSet) for (const k of setO) if (!setB.has(k)) { okSet = false; break; }
    const ok = okV && okE && okDeg && okSet;
    if (!ok) gt3fail.push(`${nome}: |E| otim=${eOtim.length} brut=${eBrut.length}, graus iguais=${okDeg}, arestas iguais=${okSet}`);
    gt3detail.push({ familia: nome, vertices: vals.length, arestasOtimizado: eOtim.length, arestasForcaBruta: eBrut.length, grausIguais: okDeg, arestasIguais: okSet, gt3ConstrutorOK: ok, valores: vals });
    console.log(`  [GT3] ${nome}: |V|=${vals.length} |E| fatoracao=${eOtim.length} gcd=${eBrut.length} graus iguais=${okDeg} arestas iguais=${okSet} -> ${ok ? 'OK' : 'DIVERGE'}`);
  }
  items.push({ id: 'GT3', desc: 'construtores novos (INT[30,60], COMP[30,60]) conferidos contra forca bruta por gcd', status: gt3fail.length ? 'FALHOU' : 'PASSOU', failures: gt3fail, detail: gt3detail, gt3ConstrutorOK: gt3fail.length === 0 });

  const status = items.every(i => i.status === 'PASSOU') ? 'PASSOU' : 'FALHOU';
  return { status, items, nota: 'GT4 (betaFitMaxErroGrauRel < 1e-6) e verificado dentro do item 4 e bloqueia SO o item 4.' };
}

// ================================================================ ITEM 1
function item1() {
  console.log('\n=== ITEM 1 — CIRCULANTE REGULAR ALEATORIO COMO GRAFO REAL vs NULL DE SWAP ===');
  console.log('Leitura declarada ANTES de rodar: se delta_k(circulante vs swap) ~ delta_k(P_q vs swap),');
  console.log('o "deficit Paley" e do ensemble e nao de P_q. Se delta_k(circulante) ~ 1 e delta_k(P_q) < 1,');
  console.log('P_q tem algo que o circulante generico nao tem.\n');

  const plano = [{ q: Q_CIRC_OBRIG, obrig: true }, { q: Q_CIRC_OPC, obrig: false }];
  for (const { q, obrig } of plano) {
    // estimativa de custo com UMA realizacao (representativa), escalada por N_REALIZACOES_CIRC
    const { edges: e0 } = circulanteEdges(q, SEEDS[0] + q * 104729);
    const est = estimaWordOps(q, e0, (1 + SEEDS.length) * N_REALIZACOES_CIRC);
    console.log(`[ESTIMATIVA I1 circulante q=${q}] m=${e0.length} W=${est.W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)} (${N_REALIZACOES_CIRC} realizacoes x 21 contagens)`);
    if (est.wordOpsEstimadas > WORDOPS_CAP) {
      const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ item: 1, familiaReal: 'circulante', escala: q, obrigatoria: obrig, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
      checkpoint(); continue;
    }
    if (!obrig && elapsed() > WALL_CAP_SECONDS * 0.7) {
      const motivo = `escala OPCIONAL e ${elapsed().toFixed(0)}s ja decorridos (>70% do teto)`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ item: 1, familiaReal: 'circulante', escala: q, obrigatoria: obrig, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
      checkpoint(); continue;
    }

    const ts = performance.now();
    const realizacoes = [];
    for (let r = 0; r < N_REALIZACOES_CIRC; r++) {
      const seedCirc = SEEDS[r] + q * 104729;   // MESMOS 20 circulantes que o item 4 do B-003 usou como null
      const { edges, sSize } = circulanteEdges(q, seedCirc);
      const med = medirContraSwap(q, edges, q * 104729);
      const g = grausDe(q, edges);
      realizacoes.push({
        realizacao: r, seedCirculante: seedCirc, sSize,
        m: med.m, N3: med.N3, N4: med.N4, N5: med.N5,
        null3Mean: med.null3Mean, null4Mean: med.null4Mean, null5Mean: med.null5Mean,
        null3Median: med.null3Median, null4Median: med.null4Median, null5Median: med.null5Median,
        null4Std: med.null4Std, null5Std: med.null5Std,
        null4Min: med.null4Min, null4Max: med.null4Max, null5Min: med.null5Min, null5Max: med.null5Max,
        delta3: med.delta3, delta4: med.delta4, delta5: med.delta5,
        delta3Mediana: med.delta3Mediana, delta4Mediana: med.delta4Mediana, delta5Mediana: med.delta5Mediana,
        assimetriaNull3: med.assimetriaNull3, assimetriaNull4: med.assimetriaNull4, assimetriaNull5: med.assimetriaNull5,
        sigmaRelPorSeed4: med.sigmaRelPorSeed4, sigmaRelPorSeed5: med.sigmaRelPorSeed5,
        erroPadraoMedia4: med.erroPadraoMedia4, erroPadraoMedia5: med.erroPadraoMedia5,
        erroPadraoMediaRel4: med.erroPadraoMediaRel4, erroPadraoMediaRel5: med.erroPadraoMediaRel5,
        minAccepted4: med.minAccepted4, targetAccepted4: med.targetAccepted4,
        cvGraus: g.cvGraus, grauMin: g.grauMin, grauMax: g.grauMax, grauMedio: g.grauMedio, nUniversais: g.nUniversais,
      });
      if ((r + 1) % 5 === 0) console.log(`  ... ${r + 1}/${N_REALIZACOES_CIRC} realizacoes (${((performance.now() - ts) / 1000).toFixed(1)}s)`);
    }
    const d3 = realizacoes.map(x => x.delta3), d4 = realizacoes.map(x => x.delta4), d5 = realizacoes.map(x => x.delta5);
    const d4med = realizacoes.map(x => x.delta4Mediana), d5med = realizacoes.map(x => x.delta5Mediana);
    const rt = (performance.now() - ts) / 1000;
    const refPaley = b003rec('Paley', q);
    const rec = {
      item: 1, familiaReal: 'circulante', familia: 'circulante', escala: q, vertices: q,
      m: realizacoes[0].m, W: est.W, nullEnsemble: 'swap', swapMultiplier: SWAP_FACTOR,
      realizacoesCirculante: N_REALIZACOES_CIRC, seeds: SEEDS.length,
      // graus do grafo real (circulante e (q-1)/2-regular por construcao)
      cvGraus: mean(realizacoes.map(x => x.cvGraus)), grauMin: realizacoes[0].grauMin,
      grauMax: realizacoes[0].grauMax, grauMedio: realizacoes[0].grauMedio,
      nUniversais: realizacoes[0].nUniversais,
      // ⟨delta_k⟩ ± sigma SOBRE AS 20 REALIZACOES do circulante
      deltaCirculanteMedio3: mean(d3), deltaCirculanteStd3: std(d3),
      deltaCirculanteMedio4: mean(d4), deltaCirculanteStd4: std(d4),
      deltaCirculanteMedio5: mean(d5), deltaCirculanteStd5: std(d5),
      deltaCirculanteMin3: Math.min(...d3), deltaCirculanteMax3: Math.max(...d3),
      deltaCirculanteMin4: Math.min(...d4), deltaCirculanteMax4: Math.max(...d4),
      deltaCirculanteMin5: Math.min(...d5), deltaCirculanteMax5: Math.max(...d5),
      deltaCirculanteMedianoMedio4: mean(d4med), deltaCirculanteMedianoMedio5: mean(d5med),
      // agregados do null (media sobre as 20 realizacoes da quantidade por realizacao)
      null3Mean: mean(realizacoes.map(x => x.null3Mean)),
      null4Mean: mean(realizacoes.map(x => x.null4Mean)),
      null5Mean: mean(realizacoes.map(x => x.null5Mean)),
      null3Median: mean(realizacoes.map(x => x.null3Median)),
      null4Median: mean(realizacoes.map(x => x.null4Median)),
      null5Median: mean(realizacoes.map(x => x.null5Median)),
      null4Std: mean(realizacoes.map(x => x.null4Std)), null5Std: mean(realizacoes.map(x => x.null5Std)),
      delta4Mediana: mean(d4med), delta5Mediana: mean(d5med),
      assimetriaNull4: mean(realizacoes.map(x => x.assimetriaNull4)),
      assimetriaNull5: mean(realizacoes.map(x => x.assimetriaNull5)),
      sigmaRelPorSeed4: mean(realizacoes.map(x => x.sigmaRelPorSeed4)),
      sigmaRelPorSeed5: mean(realizacoes.map(x => x.sigmaRelPorSeed5)),
      erroPadraoMediaRel4: mean(realizacoes.map(x => x.erroPadraoMediaRel4)),
      erroPadraoMediaRel5: mean(realizacoes.map(x => x.erroPadraoMediaRel5)),
      minAccepted4: Math.min(...realizacoes.map(x => x.minAccepted4)),
      targetAccepted4: realizacoes[0].targetAccepted4,
      // comparacao declarada: P_q contra o MESMO null de swap (B-003 item 3)
      delta3_Paley_swap_B003: refPaley ? refPaley.delta3 : null,
      delta4_Paley_swap_B003: refPaley ? refPaley.delta4 : null,
      delta5_Paley_swap_B003: refPaley ? refPaley.delta5 : null,
      wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt, obrigatoria: obrig,
      realizacoes,
    };
    state.item1_circulanteReal.push(rec);
    console.log(`[I1 circulante q=${q}] <d3>=${rec.deltaCirculanteMedio3.toFixed(6)}+/-${rec.deltaCirculanteStd3.toFixed(6)} <d4>=${rec.deltaCirculanteMedio4.toFixed(6)}+/-${rec.deltaCirculanteStd4.toFixed(6)} <d5>=${rec.deltaCirculanteMedio5.toFixed(6)}+/-${rec.deltaCirculanteStd5.toFixed(6)}`);
    console.log(`      P_${q} vs MESMO null (B-003): d3=${rec.delta3_Paley_swap_B003} d4=${rec.delta4_Paley_swap_B003} d5=${rec.delta5_Paley_swap_B003}`);
    console.log(`      mediana: <d4med>=${rec.delta4Mediana.toFixed(6)} <d5med>=${rec.delta5Mediana.toFixed(6)} | assimetria null4=${rec.assimetriaNull4.toFixed(3)} null5=${rec.assimetriaNull5.toFixed(3)} | ${rt.toFixed(1)}s`);
    checkpoint();
  }
}

// ================================================================ ITEM 3
function item3() {
  console.log('\n=== ITEM 3 — CELULA VAZIA DO D-001: PORTAO DE cvGraus ANTES DE QUALQUER DELTA ===');

  // ---------- PORTAO: graus de TODAS as familias, ANTES de contar um unico clique
  const portao = [];
  for (const n of NS_INTERVALO) {
    const vI = valoresINT(n), eI = coprimeEdgesPorFatoracao(vI);
    const gI = grausDe(vI.length, eI);
    portao.push({ familiaReal: 'INT_n_2n', familia: 'INT_n_2n', escala: n, vertices: vI.length, m: eI.length, cvGraus: gI.cvGraus, grauMin: gI.grauMin, grauMax: gI.grauMax, grauMedio: gI.grauMedio, nUniversais: gI.nUniversais, densidade: eI.length / C2(vI.length) });
    const vC = valoresCOMP(n), eC = coprimeEdgesPorFatoracao(vC);
    const gC = grausDe(vC.length, eC);
    portao.push({ familiaReal: 'COMP_n_2n', familia: 'COMP_n_2n', escala: n, vertices: vC.length, m: eC.length, cvGraus: gC.cvGraus, grauMin: gC.grauMin, grauMax: gC.grauMax, grauMedio: gC.grauMedio, nUniversais: gC.nUniversais, densidade: eC.length / C2(vC.length) });
    const eT = tcgEdges(n);
    const gT = grausDe(n, eT);
    portao.push({ familiaReal: 'TCG', familia: 'TCG', escala: n, vertices: n, m: eT.length, cvGraus: gT.cvGraus, grauMin: gT.grauMin, grauMax: gT.grauMax, grauMedio: gT.grauMedio, nUniversais: gT.nUniversais, densidade: eT.length / C2(n) });
  }
  for (const q of QS_PALEY_REF) {
    const eP = paleyEdges(q);
    const gP = grausDe(q, eP);
    portao.push({ familiaReal: 'Paley', familia: 'Paley', escala: q, vertices: q, m: eP.length, cvGraus: gP.cvGraus, grauMin: gP.grauMin, grauMax: gP.grauMax, grauMedio: gP.grauMedio, nUniversais: gP.nUniversais, densidade: eP.length / C2(q) });
  }
  state.item3_portaoGraus = portao;
  console.log('\n  PORTAO (cvGraus, medido ANTES de qualquer contagem de clique):');
  console.log('  familiaReal      escala  |V|   m     grauMedio  grauMin  grauMax  cvGraus    nUniversais');
  for (const p of portao) {
    console.log(`  ${p.familiaReal.padEnd(16)} ${String(p.escala).padStart(6)} ${String(p.vertices).padStart(4)} ${String(p.m).padStart(6)} ${p.grauMedio.toFixed(2).padStart(10)} ${String(p.grauMin).padStart(8)} ${String(p.grauMax).padStart(8)} ${p.cvGraus.toFixed(6).padStart(10)} ${String(p.nUniversais).padStart(12)}`);
  }
  // veredito do portao por escala
  const veredito = [];
  for (const n of NS_INTERVALO) {
    const t = portao.find(p => p.familiaReal === 'TCG' && p.escala === n);
    for (const fam of ['INT_n_2n', 'COMP_n_2n']) {
      const f = portao.find(p => p.familiaReal === fam && p.escala === n);
      const razao = f.cvGraus / t.cvGraus;
      veredito.push({
        familiaReal: fam, escala: n, cvGraus: f.cvGraus, cvGraus_TCG: t.cvGraus,
        razaoCv_familia_sobre_TCG: razao,
        nUniversais: f.nUniversais, nUniversais_TCG: t.nUniversais,
        fracaoUniversais: f.nUniversais / f.vertices, fracaoUniversais_TCG: t.nUniversais / t.vertices,
        passouPortao: razao < 1,          // "materialmente menor" — avaliado na nota, nao negociado aqui
      });
    }
  }
  state.item3_vereditoPortao = veredito;
  console.log('\n  VEREDITO DO PORTAO (cvGraus da familia / cvGraus do TCG na mesma escala):');
  for (const v of veredito) console.log(`  ${v.familiaReal.padEnd(12)} n=${v.escala}: cv=${v.cvGraus.toFixed(6)} vs TCG ${v.cvGraus_TCG.toFixed(6)} -> razao=${v.razaoCv_familia_sobre_TCG.toFixed(4)} | universais ${v.nUniversais}/${v.nUniversais_TCG} (frac ${(100 * v.fracaoUniversais).toFixed(1)}% vs ${(100 * v.fracaoUniversais_TCG).toFixed(1)}%) -> ${v.passouPortao ? 'cv MENOR' : 'cv NAO menor: NAO preenche a celula'}`);
  checkpoint();

  // ---------- deltas: INT, COMP, TCG (comparacao na mesma tabela)
  console.log('\n  --- deltas (null de swap grau-preservado, 20 seeds, 20*m aceitos) ---');
  const plano = [];
  for (const n of NS_INTERVALO) plano.push({ familiaReal: 'INT_n_2n', escala: n, vals: valoresINT(n) });
  for (const n of NS_INTERVALO) plano.push({ familiaReal: 'COMP_n_2n', escala: n, vals: valoresCOMP(n) });
  for (const n of NS_INTERVALO) plano.push({ familiaReal: 'TCG', escala: n, vals: null });

  for (const it of plano) {
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ item: 3, familiaReal: it.familiaReal, escala: it.escala, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
      state.parouPor = 'teto de tempo de parede';
      checkpoint(); continue;
    }
    const edges = it.familiaReal === 'TCG' ? tcgEdges(it.escala) : coprimeEdgesPorFatoracao(it.vals);
    const nv = it.familiaReal === 'TCG' ? it.escala : it.vals.length;
    const est = estimaWordOps(nv, edges, 1 + SEEDS.length);
    console.log(`\n  [ESTIMATIVA I3 ${it.familiaReal} n=${it.escala}] |V|=${nv} m=${edges.length} W=${est.W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)}`);
    if (est.wordOpsEstimadas > WORDOPS_CAP) {
      const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
      console.log(`    >> PULADA: ${motivo}`);
      state.puladas.push({ item: 3, familiaReal: it.familiaReal, escala: it.escala, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
      checkpoint(); continue;
    }
    const ts = performance.now();
    const med = medirContraSwap(nv, edges, it.escala * 104729);
    const g = grausDe(nv, edges);
    const rt = (performance.now() - ts) / 1000;
    const refB003 = it.familiaReal === 'TCG' ? b003rec('TCG', it.escala) : null;
    const rec = {
      item: 3, familiaReal: it.familiaReal, familia: it.familiaReal, escala: it.escala,
      vertices: nv, m: med.m, W: med.W, nullEnsemble: 'swap', swapMultiplier: SWAP_FACTOR,
      valoresVertices: it.vals ? it.vals : null,
      cvGraus: g.cvGraus, grauMin: g.grauMin, grauMax: g.grauMax, grauMedio: g.grauMedio, nUniversais: g.nUniversais,
      N3: med.N3, N4: med.N4, N5: med.N5,
      null3Mean: med.null3Mean, null4Mean: med.null4Mean, null5Mean: med.null5Mean,
      null3Std: med.null3Std, null4Std: med.null4Std, null5Std: med.null5Std,
      null4Min: med.null4Min, null4Max: med.null4Max, null5Min: med.null5Min, null5Max: med.null5Max,
      null3Median: med.null3Median, null4Median: med.null4Median, null5Median: med.null5Median,
      delta3: med.delta3, delta4: med.delta4, delta5: med.delta5,
      delta3Mediana: med.delta3Mediana, delta4Mediana: med.delta4Mediana, delta5Mediana: med.delta5Mediana,
      assimetriaNull3: med.assimetriaNull3, assimetriaNull4: med.assimetriaNull4, assimetriaNull5: med.assimetriaNull5,
      absDev4: med.absDev4, absDev5: med.absDev5,
      sigmaRelPorSeed4: med.sigmaRelPorSeed4, sigmaRelPorSeed5: med.sigmaRelPorSeed5,
      erroPadraoMedia4: med.erroPadraoMedia4, erroPadraoMedia5: med.erroPadraoMedia5,
      erroPadraoMediaRel4: med.erroPadraoMediaRel4, erroPadraoMediaRel5: med.erroPadraoMediaRel5,
      minAccepted4: med.minAccepted4, targetAccepted4: med.targetAccepted4,
      minAccepted5: med.minAccepted5, targetAccepted5: med.targetAccepted5,
      seeds: SEEDS.length, wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt, obrigatoria: true,
      reproduzB003_delta4: refB003 ? Math.abs(med.delta4 - refB003.delta4) < 1e-12 : null,
      reproduzB003_delta5: refB003 ? Math.abs(med.delta5 - refB003.delta5) < 1e-12 : null,
    };
    state.item3_familias.push(rec);
    console.log(`  [I3 ${it.familiaReal} n=${it.escala}] |V|=${nv} m=${med.m} cv=${g.cvGraus.toFixed(4)} univ=${g.nUniversais} | d3=${fmtn(rec.delta3)} d4=${fmtn(rec.delta4)} d5=${fmtn(rec.delta5)} | d4med=${fmtn(rec.delta4Mediana)} d5med=${fmtn(rec.delta5Mediana)} | skew4=${fmtn(rec.assimetriaNull4, 3)} skew5=${fmtn(rec.assimetriaNull5, 3)} | N5=${rec.N5} <null5>=${rec.null5Mean.toFixed(1)} | ${rec.reproduzB003_delta4 === null ? '' : (rec.reproduzB003_delta4 && rec.reproduzB003_delta5 ? '=B003' : 'DIVERGE-B003')} ${rt.toFixed(1)}s`);
    checkpoint();
  }
}
function fmtn(x, d = 6) { return x === null || x === undefined ? 'n/d' : Number(x).toFixed(d); }

// ================================================================ ITEM 4 — beta-model
function item4() {
  console.log('\n=== ITEM 4 — SEGUNDO NULL DO TCG: ensemble canonico de maxima entropia (beta-model) ===');
  console.log('RESSALVA REGISTRADA: o beta-model NAO e teste independente do mesmo tipo que o circulante');
  console.log('foi para o Paley. Ele mede CANONICO vs MICROCANONICO, nao aritmetica vs acaso.\n');

  for (const n of NS_INTERVALO) {
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ item: 4, familiaReal: 'TCG', escala: n, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
      checkpoint(); continue;
    }
    const ts = performance.now();
    const edges = tcgEdges(n);                 // vertices 0..n-1 <-> inteiros 1..n
    const { rows, W } = rowsFromEdges(n, edges);
    const real = countK3K4K5Bitset(rows, n, W);
    const est = estimaWordOps(n, edges, 1 + SEEDS.length);
    console.log(`\n  [ESTIMATIVA I4 TCG n=${n}] m=${edges.length} W=${W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)}`);
    if (est.wordOpsEstimadas > WORDOPS_CAP) {
      const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
      console.log(`    >> PULADA: ${motivo}`);
      state.puladas.push({ item: 4, familiaReal: 'TCG', escala: n, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
      checkpoint(); continue;
    }

    // graus indexados 1..n (convencao do exp07)
    const deg1 = new Int32Array(n + 1);
    for (const [a, b] of edges) { deg1[a + 1]++; deg1[b + 1]++; }
    const { U, core, rounds } = peelUniversals(deg1, n);   // UNIVERSAIS TRATADOS EXATAMENTE
    const u = U.length, nc = core.length;
    const dp = core.map(v => deg1[v] - u);                 // graus do CORE
    const sol = betaSolve(dp);

    // GT4: erro relativo maximo do ajuste, recomputado a partir do x devolvido
    let maxErrRel = 0, maxErrAbs = 0;
    const P = [];
    for (let i = 0; i < nc; i++) {
      const row = new Float64Array(nc);
      for (let j = 0; j < nc; j++) { if (i === j) continue; const v = sol.x[i] * sol.x[j]; row[j] = v / (1 + v); }
      P.push(row);
    }
    for (let i = 0; i < nc; i++) {
      let s = 0; for (let j = 0; j < nc; j++) if (j !== i) s += P[i][j];
      const errAbs = Math.abs(s - dp[i]);
      const errRel = dp[i] > 0 ? errAbs / dp[i] : errAbs;
      if (errRel > maxErrRel) maxErrRel = errRel;
      if (errAbs > maxErrAbs) maxErrAbs = errAbs;
    }
    const gt4ok = maxErrRel < 1e-6;
    console.log(`    [GT4] TCG n=${n}: u=${u} nc=${nc} rounds=${rounds} betaFitIteracoes=${sol.iters} betaFitMaxErroGrauRel=${maxErrRel.toExponential(3)} (abs ${maxErrAbs.toExponential(3)}) -> ${gt4ok ? 'PASSOU' : 'FALHOU'}`);
    if (!gt4ok) {
      state.puladas.push({ item: 4, familiaReal: 'TCG', escala: n, motivo: `GT4 FALHOU: betaFitMaxErroGrauRel=${maxErrRel.toExponential(3)} >= 1e-6`, betaFitMaxErroGrauRel: maxErrRel });
      state.item4_gt4Falhou = true;
      checkpoint();
      console.log('    >> ITEM 4 PARADO nesta escala por GT4 (briefing: "o ajuste falhou: pare este item e escreva isso")');
      continue;
    }

    // amostragem: 20 realizacoes do ensemble canonico
    const isU = new Uint8Array(n + 1); for (const v of U) isU[v] = 1;
    const Ts = [], K4s = [], K5s = [];
    const grausAmostrados = [];
    for (const s of SEEDS) {
      const rand = mulberry32(s + n * 104729);
      const eList = [];
      // universais: ligados a TODOS (exato, em toda realizacao — nunca probabilistico)
      for (let a = 0; a < U.length; a++) for (let b = a + 1; b < U.length; b++) eList.push([U[a] - 1, U[b] - 1]);
      for (const uu of U) for (const cv of core) eList.push([uu - 1, cv - 1]);
      // core: arestas independentes com p_ij = x_i x_j/(1+x_i x_j)
      let mCore = 0;
      for (let i = 0; i < nc; i++) for (let j = i + 1; j < nc; j++) {
        if (rand() < P[i][j]) { eList.push([core[i] - 1, core[j] - 1]); mCore++; }
      }
      const rr = rowsFromEdges(n, eList);
      const c = countK3K4K5Bitset(rr.rows, n, rr.W);
      Ts.push(c.T); K4s.push(c.K4); K5s.push(c.K5);
      grausAmostrados.push(2 * mCore / nc);
    }
    const n3m = mean(Ts), n4m = mean(K4s), n5m = mean(K5s);
    const n3md = median(Ts), n4md = median(K4s), n5md = median(K5s);
    const n3s = std(Ts), n4s = std(K4s), n5s = std(K5s);
    const rt = (performance.now() - ts) / 1000;
    const refB003 = b003rec('TCG', n);
    const g = grausDe(n, edges);
    const rec = {
      item: 4, familiaReal: 'TCG', familia: 'TCG', escala: n, vertices: n, m: edges.length, W,
      nullEnsemble: 'beta', swapMultiplier: null,
      betaFitMaxErroGrauRel: maxErrRel, betaFitMaxErroGrauAbs: maxErrAbs, betaFitIteracoes: sol.iters,
      betaSolveResid: sol.resid, universais: u, coreSize: nc, peelRounds: rounds,
      cvGraus: g.cvGraus, grauMin: g.grauMin, grauMax: g.grauMax, grauMedio: g.grauMedio, nUniversais: g.nUniversais,
      N3: real.T, N4: real.K4, N5: real.K5,
      null3Mean: n3m, null4Mean: n4m, null5Mean: n5m,
      null3Std: n3s, null4Std: n4s, null5Std: n5s,
      null4Min: Math.min(...K4s), null4Max: Math.max(...K4s),
      null5Min: Math.min(...K5s), null5Max: Math.max(...K5s),
      null3Median: n3md, null4Median: n4md, null5Median: n5md,
      delta3: real.T / n3m, delta4: real.K4 / n4m, delta5: n5m > 0 ? real.K5 / n5m : null,
      delta3Mediana: real.T / n3md, delta4Mediana: real.K4 / n4md, delta5Mediana: n5md > 0 ? real.K5 / n5md : null,
      assimetriaNull3: skewness(Ts), assimetriaNull4: skewness(K4s), assimetriaNull5: skewness(K5s),
      absDev4: Math.abs(real.K4 / n4m - 1), absDev5: n5m > 0 ? Math.abs(real.K5 / n5m - 1) : null,
      sigmaRelPorSeed4: n4s / n4m, sigmaRelPorSeed5: n5m > 0 ? n5s / n5m : null,
      erroPadraoMedia4: n4s / Math.sqrt(SEEDS.length), erroPadraoMedia5: n5s / Math.sqrt(SEEDS.length),
      erroPadraoMediaRel4: (n4s / Math.sqrt(SEEDS.length)) / n4m,
      erroPadraoMediaRel5: n5m > 0 ? (n5s / Math.sqrt(SEEDS.length)) / n5m : null,
      // o mesmo TCG contra o null MICROCANONICO (swap) — B-003, para comparacao lado a lado
      delta3_swap_B003: refB003 ? refB003.delta3 : null,
      delta4_swap_B003: refB003 ? refB003.delta4 : null,
      delta5_swap_B003: refB003 ? refB003.delta5 : null,
      null3Mean_swap_B003: refB003 ? refB003.null3Mean : null,
      null4Mean_swap_B003: refB003 ? refB003.null4Mean : null,
      null5Mean_swap_B003: refB003 ? refB003.null5Mean : null,
      grauMedioCoreAmostrado: mean(grausAmostrados), grauMedioCoreAlvo: mean(dp),
      seeds: SEEDS.length, wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt, obrigatoria: true,
    };
    state.item4_beta.push(rec);
    console.log(`  [I4 TCG n=${n} beta] u=${u} nc=${nc} | d3=${rec.delta3.toFixed(6)} (swap ${fmtn(rec.delta3_swap_B003)}) d4=${rec.delta4.toFixed(6)} (swap ${fmtn(rec.delta4_swap_B003)}) d5=${fmtn(rec.delta5)} (swap ${fmtn(rec.delta5_swap_B003)}) | d4med=${fmtn(rec.delta4Mediana)} d5med=${fmtn(rec.delta5Mediana)} skew4=${fmtn(rec.assimetriaNull4, 3)} skew5=${fmtn(rec.assimetriaNull5, 3)} | sigmaRel4=${(100 * rec.sigmaRelPorSeed4).toFixed(2)}% | ${rt.toFixed(1)}s`);
    checkpoint();
  }
}

// ================================================================ main
function main() {
  console.log('=== B-004 :: heterogeneidade vs exclusao + segundo null do TCG (scratch) ===');
  console.log(`node ${process.version}; teto de parede efetivo ${WALL_CAP_SECONDS / 60} min\n`);

  console.log('--- GROUND TRUTH (§30) — antes de qualquer numero novo ---');
  const gt = groundTruth();
  state.groundTruth = gt;
  checkpoint();
  console.log(`--- GROUND TRUTH: ${gt.status} (${elapsed().toFixed(1)}s) ---`);
  if (gt.status !== 'PASSOU') {
    state.parouPor = 'ground truth FALHOU — nenhum numero novo produzido';
    state.finished = new Date().toISOString();
    state.wallSecondsTotal = elapsed();
    checkpoint();
    console.log(`PARANDO: ${state.parouPor}`);
    console.log(JSON.stringify(gt.items.flatMap(i => i.failures), null, 2));
    return;
  }

  item1();
  item3();
  item4();

  state.finished = new Date().toISOString();
  state.wallSecondsTotal = elapsed();
  if (!state.parouPor) state.parouPor = 'plano concluido dentro do orcamento';
  checkpoint();

  console.log('\n=== RESUMO ===');
  console.log('-- item 1 (circulante REAL vs swap) --');
  for (const r of state.item1_circulanteReal)
    console.log(`circulante\tq=${r.escala}\t<d3>=${r.deltaCirculanteMedio3.toFixed(6)}+/-${r.deltaCirculanteStd3.toFixed(6)}\t<d4>=${r.deltaCirculanteMedio4.toFixed(6)}+/-${r.deltaCirculanteStd4.toFixed(6)}\t<d5>=${r.deltaCirculanteMedio5.toFixed(6)}+/-${r.deltaCirculanteStd5.toFixed(6)}\t| P_q swap: ${fmtn(r.delta3_Paley_swap_B003)} / ${fmtn(r.delta4_Paley_swap_B003)} / ${fmtn(r.delta5_Paley_swap_B003)}`);
  console.log('-- item 3 (portao cvGraus) --');
  for (const p of state.item3_portaoGraus) console.log(`${p.familiaReal}\t${p.escala}\t|V|=${p.vertices}\tcv=${p.cvGraus.toFixed(6)}\tuniv=${p.nUniversais}`);
  console.log('-- item 3 (deltas) --');
  for (const r of state.item3_familias) console.log(`${r.familiaReal}\t${r.escala}\tcv=${r.cvGraus.toFixed(4)}\tuniv=${r.nUniversais}\td3=${fmtn(r.delta3)}\td4=${fmtn(r.delta4)}\td5=${fmtn(r.delta5)}\td4med=${fmtn(r.delta4Mediana)}\td5med=${fmtn(r.delta5Mediana)}`);
  console.log('-- item 4 (beta) --');
  for (const r of state.item4_beta) console.log(`TCG\t${r.escala}\td3=${r.delta3.toFixed(6)}\td4=${r.delta4.toFixed(6)}\td5=${fmtn(r.delta5)}\t| swap: ${fmtn(r.delta3_swap_B003)}\t${fmtn(r.delta4_swap_B003)}\t${fmtn(r.delta5_swap_B003)}\t| GT4 rel=${r.betaFitMaxErroGrauRel.toExponential(2)}`);
  console.log(`\nescalas puladas: ${state.puladas.length}`);
  for (const p of state.puladas) console.log(`  item${p.item} ${p.familiaReal} ${p.escala}: ${p.motivo}`);
  console.log(`\nparede total: ${state.wallSecondsTotal.toFixed(1)}s; parou por: ${state.parouPor}`);
  console.log(`checkpoint: ${CHECKPOINT}`);
}

main();
