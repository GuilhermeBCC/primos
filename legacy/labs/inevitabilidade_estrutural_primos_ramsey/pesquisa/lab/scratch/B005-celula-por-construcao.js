/**
 * B005-celula-por-construcao.js — SCRATCH (descartavel). Briefing B-005.
 *
 * Item 1: CALIBRACAO DO ZERO — uma realizacao do null de swap grau-preservado do TCG_n
 *         e o grafo REAL; um null de swap FRESCO (seeds da familia pre-registrada) e o
 *         null. n in {30,40,50,60}, 20 realizacoes (seeds 3001+7919*j + escala*104729).
 * Item 2: LITERATURA — custo zero de computacao, registrado em pesquisa/direcoes.md (L-003).
 * Item 3: A CELULA DO D-001 POR CONSTRUCAO — grafo de Kneser K(P,2), P in {9,10,11,12}.
 * Item 4: DESCONFUNDIR DENSIDADE — grafo de Kneser K(P,3), P in {10,11,12}.
 * Item 5: COMP[61,122] — a unica escala nova autorizada; predicao N5 > 0.
 *
 * Ground truth (AGENTS.md §30) ANTES de qualquer numero novo:
 *   GT1 contador countK3K4K5Bitset contra K_10 (120/210/252) e K_12 (220/495/792)
 *   GT2 reproducao BIT-EXATA de delta3/delta4/delta5 contra B004-parcial.json em
 *       TCG n=60 e COMP n=60 -> reproduzB004_delta3/4/5
 *   GT3 construtor de Kneser por 3 caminhos independentes:
 *       (i) K(5,2) = Petersen (|V|=10,|E|=15,3-regular,N3=0) -> petersenOK
 *       (ii) regularidade exata grau = C(P-r,r)             -> grauRegularOK
 *       (iii) oraculo fechado N_k = P!/((P-rk)!*(r!)^k*k!)  -> formulaMatchingN3/4/5
 *       -> gt3KneserOK
 *   GT4 grausIdenticosAoTCG = true em toda escala do item 1 (bloqueia SO o item 1)
 *
 * PROIBICOES respeitadas: nenhum laco quintuplo sobre adjacencia (countK3K4K5Bitset);
 * nenhum configuration model; nenhum ajuste de curva; null pre-registrado INALTERADO
 * (seeds 1009+7919*i, alvo 20*m aceitos, offset escala*104729); mediana/assimetria sao
 * SENSIBILIDADE DECLARADA ao lado, nunca baseline; universais nunca probabilisticos;
 * nenhuma rotina de clique maxima (maiorKComN_kPositivo substitui omega medido);
 * nenhuma faixa proibida tocada (INT/COMP n in 62..79 e n in {80,100,120}; TCG n>60;
 * qualquer Paley; NS_ANALYTIC do exp07).
 *
 * Checkpoint: B005-parcial.json apos CADA (item, familia, escala).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const SCRATCH_DIR = __dirname;
const CHECKPOINT = path.join(SCRATCH_DIR, 'B005-parcial.json');
const B004 = JSON.parse(fs.readFileSync(path.join(SCRATCH_DIR, 'B004-parcial.json'), 'utf8'));

// ---- protocolo do NULL: pre-registrado, INALTERADO
const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;
// ---- familia de seeds do GRAFO REAL do item 1: DISJUNTA da do null (3001 vs 1009; dif 1992 mod 7919)
const SEEDS_REALIZACAO = Array.from({ length: 20 }, (_, j) => 3001 + 7919 * j);
const N_REALIZACOES = 20;

const NS_ITEM1 = [30, 40, 50, 60];
const PS_KNESER2 = [9, 10, 11, 12];
const PS_KNESER3 = [10, 11, 12];
const N_ITEM5 = 61;

const WALL_CAP_SECONDS = 80 * 60;          // margem sobre o teto de 90 min do briefing
const WORDOPS_CAP = 1e9;                   // por escala
const SCALE_CAP_SECONDS = 600;             // aborto por escala (informativo)

const T0 = performance.now();
function elapsed() { return (performance.now() - T0) / 1000; }

// ---------------------------------------------------------------- utilitarios
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
function median(xs) { const s = [...xs].sort((a, b) => a - b); const n = s.length; if (!n) return null; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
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
function fmtn(x, d = 6) { return x === null || x === undefined ? 'n/d' : Number(x).toFixed(d); }

// -------------------------------------------------- bitset: rows a partir de arestas
// COPIA LITERAL de B004-heterogeneidade-vs-exclusao.js (linha 88)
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
 * countK3K4K5Bitset — COPIA LITERAL de B004-heterogeneidade-vs-exclusao.js (linha 102).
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
// COPIA LITERAL de B004 (linha 168)
function tcgEdges(n) {
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) edges.push([i - 1, j - 1]);
  return edges;
}
// COPIA LITERAL de B004 (linhas 184-207)
function valoresCOMP(n) { const v = []; for (let a = n; a <= 2 * n; a++) if (!isPrime(a)) v.push(a); return v; }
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
function coprimeEdgesPorGcd(vals) {
  const edges = [];
  for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (gcd(vals[i], vals[j]) === 1) edges.push([i, j]);
  return edges;
}

// --- FAMILIA NOVA: grafo de Kneser K(P,r) -------------------------------------
// vertices = r-subconjuntos de [P] em ordem lexicografica, codificados em bitmask;
// aresta <=> conjuntos DISJUNTOS.
function subconjuntosR(P, r) {
  const out = []; const cur = [];
  (function rec(start) {
    if (cur.length === r) { let mask = 0; for (const x of cur) mask |= (1 << x); out.push(mask); return; }
    for (let x = start; x < P; x++) { cur.push(x); rec(x + 1); cur.pop(); }
  })(0);
  return out;
}
function kneserEdges(P, r) {
  const V = subconjuntosR(P, r);
  const edges = [];
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) if ((V[i] & V[j]) === 0) edges.push([i, j]);
  return { edges, V };
}
function binom(n, k) { if (k < 0 || k > n) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r); }
function fatorialBig(n) { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; }
/**
 * Oraculo fechado (GT3-iii): numero de familias de k r-conjuntos dois a dois disjuntos
 * em [P] = P!/((P-rk)! * (r!)^k * k!). IDENTIDADE COMBINATORIA (nao e formula empirica
 * sobre quantidade aritmetica; o gate do §44 nao dispara).
 */
function kneserNkFormula(P, r, k) {
  if (r * k > P) return 0;
  const num = fatorialBig(P);
  const den = fatorialBig(P - r * k) * (fatorialBig(r) ** BigInt(k)) * fatorialBig(k);
  return Number(num / den);
}

// ------------------------------------------------ null: double-edge swap grau-preservado
// COPIA LITERAL de B004-heterogeneidade-vs-exclusao.js (linha 217). NADA alterado.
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

/**
 * swapRealizacaoEdges — MESMO corpo de swapNull, sem a contagem, devolvendo as ARESTAS.
 * Usada SO para gerar o GRAFO REAL do item 1 (uma realizacao do null de swap).
 * O null de medicao continua sendo swapNull, copia literal e inalterada.
 */
function swapRealizacaoEdges(baseEdges, n, seed, targetAccepted) {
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
  return { edges, accepted: acc, attempts: att };
}

// ---------------------------------------------------------------- graus / portao
// COPIA LITERAL de B004 (linha 309)
function grausDe(nv, edges) {
  const deg = new Int32Array(nv);
  for (const [a, b] of edges) { deg[a]++; deg[b]++; }
  const arr = Array.from(deg);
  const gm = mean(arr);
  return {
    grauMedio: gm,
    grauMin: Math.min(...arr),
    grauMax: Math.max(...arr),
    cvGraus: gm > 0 ? std(arr) / gm : null,
    nUniversais: arr.filter(d => d === nv - 1).length,
    graus: arr,
  };
}

// ---------------------------------------------------------- medicao padrao (real vs null)
// COPIA LITERAL de B004 (linha 329)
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

// COPIA LITERAL de B004 (linha 372)
function estimaWordOps(nv, edges, nRealizacoes) {
  const W = (nv >> 5) + 1;
  const { rows } = rowsFromEdges(nv, edges);
  const c = countK3K4K5Bitset(rows, nv, W);
  return { wordOpsEstimadas: Math.round((edges.length + c.T + c.K4) * W * nRealizacoes), K3: c.T, K4: c.K4, K5: c.K5, W };
}

// extrai da medicao o registro padrao (sem os vetores brutos)
function recDeMedicao(med) {
  return {
    m: med.m, W: med.W, vertices: med.vertices,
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
    seeds: med.seeds,
    maiorKComN_kPositivo: med.N5 > 0 ? 5 : (med.N4 > 0 ? 4 : (med.N3 > 0 ? 3 : 0)),
  };
}

// ================================================================ estado / checkpoint
const state = {
  briefing: 'B-005',
  script: 'pesquisa/lab/scratch/B005-celula-por-construcao.js',
  started: new Date().toISOString(),
  node: process.version,
  seedsFormulaNull: '1009 + 7919*i, i=0..19 (mais offset escala*104729) — PRE-REGISTRADO, INALTERADO',
  seedsFormulaRealizacaoItem1: '3001 + 7919*j, j=0..19 (mais offset escala*104729) — familia DISJUNTA da do null',
  swapFactorBaseline: SWAP_FACTOR,
  observacaoMediana: 'null_kMedian / delta_kMediana / assimetriaNull_k sao SENSIBILIDADE DECLARADA reportada ao lado. O baseline pre-registrado continua sendo delta_k = N_k/<N_k(null)> pela MEDIA.',
  groundTruth: null,
  item1_calibracaoZero: [],
  item2_literatura: 'custo zero de computacao; registrado por extenso em pesquisa/direcoes.md, secao "Levantamentos bibliograficos", entrada L-003',
  item3_portaoGraus: [],
  item3_kneser2: [],
  item4_portaoGraus: [],
  item4_kneser3: [],
  item5_comp61: [],
  puladas: [],
  finished: null,
  wallSecondsTotal: null,
  parouPor: null,
};
function checkpoint() { fs.writeFileSync(CHECKPOINT, JSON.stringify(state, null, 2)); }

function b004rec(familia, escala) {
  return B004.item3_familias.find(r => r.familiaReal === familia && r.escala === escala) || null;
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
  items.push({ id: 'GT1', desc: 'contador countK3K4K5Bitset contra K_10 (120/210/252) e K_12 (220/495/792)', status: gt1fail.length ? 'FALHOU' : 'PASSOU', failures: gt1fail, detail: gt1detail });

  // ---- GT2: reproducao BIT-EXATA de delta3/delta4/delta5 vs B004-parcial.json
  const gt2fail = []; const gt2detail = [];
  for (const [familiaB004, rotulo, escala] of [['TCG', 'TCG', 60], ['COMP_n_2n', 'COMP', 60]]) {
    const ref = b004rec(familiaB004, escala);
    if (!ref) { gt2fail.push(`referencia ausente em B004-parcial.json: ${familiaB004} ${escala}`); continue; }
    const edges = familiaB004 === 'TCG' ? tcgEdges(escala) : coprimeEdgesPorFatoracao(valoresCOMP(escala));
    const nv = familiaB004 === 'TCG' ? escala : valoresCOMP(escala).length;
    const r = medirContraSwap(nv, edges, escala * 104729);
    const ok3 = Math.abs(r.delta3 - ref.delta3) < 1e-12 && r.N3 === ref.N3 && Math.abs(r.null3Mean - ref.null3Mean) < 1e-9;
    const ok4 = Math.abs(r.delta4 - ref.delta4) < 1e-12 && r.N4 === ref.N4 && Math.abs(r.null4Mean - ref.null4Mean) < 1e-9;
    const ok5 = (ref.delta5 === 0 || ref.delta5 === null)
      ? (r.N5 === ref.N5 && r.delta5 === ref.delta5 && Math.abs(r.null5Mean - ref.null5Mean) < 1e-9)
      : (Math.abs(r.delta5 - ref.delta5) < 1e-12 && r.N5 === ref.N5 && Math.abs(r.null5Mean - ref.null5Mean) < 1e-9);
    if (!(ok3 && ok4 && ok5)) gt2fail.push(`${rotulo} ${escala}: d3=${r.delta3}/${ref.delta3} d4=${r.delta4}/${ref.delta4} d5=${r.delta5}/${ref.delta5}`);
    gt2detail.push({
      familia: rotulo, escala,
      N3_repro: r.N3, N3_B004: ref.N3, N4_repro: r.N4, N4_B004: ref.N4, N5_repro: r.N5, N5_B004: ref.N5,
      null3Mean_repro: r.null3Mean, null3Mean_B004: ref.null3Mean,
      null4Mean_repro: r.null4Mean, null4Mean_B004: ref.null4Mean,
      null5Mean_repro: r.null5Mean, null5Mean_B004: ref.null5Mean,
      delta3_repro: r.delta3, delta3_B004: ref.delta3,
      delta4_repro: r.delta4, delta4_B004: ref.delta4,
      delta5_repro: r.delta5, delta5_B004: ref.delta5,
      reproduzB004_delta3: ok3, reproduzB004_delta4: ok4, reproduzB004_delta5: ok5,
    });
    console.log(`  [GT2] ${rotulo} ${escala}: d3=${fmtn(r.delta3, 14)} (B004 ${fmtn(ref.delta3, 14)}) d4=${fmtn(r.delta4, 14)} (${fmtn(ref.delta4, 14)}) d5=${fmtn(r.delta5, 14)} (${fmtn(ref.delta5, 14)}) -> ${ok3 && ok4 && ok5 ? 'BIT-EXATO' : 'DIVERGE'}`);
  }
  items.push({ id: 'GT2', desc: 'reproducao bit-exata de delta3/delta4/delta5 vs B004-parcial.json (TCG n=60, COMP n=60)', status: gt2fail.length ? 'FALHOU' : 'PASSOU', failures: gt2fail, detail: gt2detail });

  // ---- GT3: construtor de Kneser por 3 caminhos independentes
  const gt3fail = []; const gt3detail = [];
  // (i) K(5,2) = Petersen
  const pet = kneserEdges(5, 2);
  const gPet = grausDe(pet.V.length, pet.edges);
  const rPet = rowsFromEdges(pet.V.length, pet.edges);
  const cPet = countK3K4K5Bitset(rPet.rows, pet.V.length, rPet.W);
  const petersenOK = pet.V.length === 10 && pet.edges.length === 15 && gPet.grauMin === 3 && gPet.grauMax === 3 && cPet.T === 0;
  if (!petersenOK) gt3fail.push(`Petersen: |V|=${pet.V.length} |E|=${pet.edges.length} grau=[${gPet.grauMin},${gPet.grauMax}] N3=${cPet.T}`);
  console.log(`  [GT3-i] K(5,2): |V|=${pet.V.length}(esp 10) |E|=${pet.edges.length}(esp 15) grau=[${gPet.grauMin},${gPet.grauMax}](esp 3,3) N3=${cPet.T}(esp 0) -> petersenOK=${petersenOK}`);
  gt3detail.push({ checagem: 'petersen', kneserP: 5, kneserR: 2, vertices: pet.V.length, m: pet.edges.length, grauMin: gPet.grauMin, grauMax: gPet.grauMax, N3: cPet.T, petersenOK });

  // (ii) regularidade exata + (iii) oraculo fechado, em TODAS as escalas dos itens 3 e 4
  let formulaMatchingOK = true;
  const escalasGT3 = [];
  for (const P of PS_KNESER2) escalasGT3.push([P, 2]);
  for (const P of PS_KNESER3) escalasGT3.push([P, 3]);
  for (const [P, r] of escalasGT3) {
    const { edges, V } = kneserEdges(P, r);
    const nv = V.length;
    const g = grausDe(nv, edges);
    const grauTeorico = binom(P - r, r);
    const grauRegularOK = g.grauMin === grauTeorico && g.grauMax === grauTeorico && g.cvGraus === 0;
    const { rows, W } = rowsFromEdges(nv, edges);
    const c = countK3K4K5Bitset(rows, nv, W);
    const f3 = kneserNkFormula(P, r, 3), f4 = kneserNkFormula(P, r, 4), f5 = kneserNkFormula(P, r, 5);
    const formulaMatchingN3 = c.T === f3, formulaMatchingN4 = c.K4 === f4, formulaMatchingN5 = c.K5 === f5;
    const okEscala = grauRegularOK && formulaMatchingN3 && formulaMatchingN4 && formulaMatchingN5;
    if (!okEscala) {
      formulaMatchingOK = false;
      gt3fail.push(`K(${P},${r}): grauRegularOK=${grauRegularOK} (grau [${g.grauMin},${g.grauMax}] vs teorico ${grauTeorico}); N3=${c.T}/${f3} N4=${c.K4}/${f4} N5=${c.K5}/${f5}`);
    }
    console.log(`  [GT3-ii/iii] K(${P},${r}): |V|=${nv}(esp ${binom(P, r)}) grau=[${g.grauMin},${g.grauMax}] teorico=${grauTeorico} cv=${g.cvGraus} | N3=${c.T}/${f3} N4=${c.K4}/${f4} N5=${c.K5}/${f5} -> ${okEscala ? 'OK' : 'DIVERGE'}`);
    gt3detail.push({
      checagem: 'regularidade+formula', kneserP: P, kneserR: r, vertices: nv, m: edges.length,
      grauMin: g.grauMin, grauMax: g.grauMax, grauTeorico, cvGraus: g.cvGraus, grauRegularOK,
      N3: c.T, N4: c.K4, N5: c.K5, formulaN3: f3, formulaN4: f4, formulaN5: f5,
      formulaMatchingN3, formulaMatchingN4, formulaMatchingN5,
    });
  }
  const gt3KneserOK = gt3fail.length === 0;
  items.push({
    id: 'GT3', desc: 'construtor de Kneser por 3 caminhos independentes (Petersen / regularidade exata / oraculo fechado N_k = P!/((P-rk)!(r!)^k k!))',
    status: gt3KneserOK ? 'PASSOU' : 'FALHOU', failures: gt3fail, detail: gt3detail,
    petersenOK, formulaMatchingOK, gt3KneserOK,
  });

  const status = items.every(i => i.status === 'PASSOU') ? 'PASSOU' : 'FALHOU';
  return { status, items, nota: 'GT4 (grausIdenticosAoTCG) e verificado dentro do item 1 e bloqueia SO o item 1.' };
}

// ================================================================ ITEM 1 — CALIBRACAO DO ZERO
function item1() {
  console.log('\n=== ITEM 1 — CALIBRACAO DO ZERO: realizacao do null de swap do TCG_n COMO GRAFO REAL vs null de swap FRESCO ===');
  console.log('Papeis (LD-005): grafo REAL = uma realizacao do null de swap grau-preservado do TCG_n;');
  console.log('                 null      = swap grau-preservado fresco, seeds 1009+7919*i (familia DISJUNTA).');
  console.log('Leitura declarada ANTES de rodar: <d_k> a <=1 erro-padrao da media de 1 => o zero esta no lugar;');
  console.log('afastado por >2 erros-padrao com sinal consistente => o estimador tem VIES (escrever o numero, nao interpretar).\n');

  for (const n of NS_ITEM1) {
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ item: 1, familiaReal: 'swapNullRealizacao', escala: n, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
      state.parouPor = 'teto de tempo de parede'; checkpoint(); continue;
    }
    const baseEdges = tcgEdges(n);
    const grausTCG = grausDe(n, baseEdges).graus;
    const target = SWAP_FACTOR * baseEdges.length;

    // estimativa de custo com UMA realizacao representativa
    const r0 = swapRealizacaoEdges(baseEdges, n, SEEDS_REALIZACAO[0] + n * 104729, target);
    const est = estimaWordOps(n, r0.edges, (1 + SEEDS.length) * N_REALIZACOES);
    console.log(`[ESTIMATIVA I1 TCG n=${n}] |V|=${n} m=${r0.edges.length} W=${est.W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)} (${N_REALIZACOES} realizacoes x 21 contagens)`);
    if (est.wordOpsEstimadas > WORDOPS_CAP) {
      const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ item: 1, familiaReal: 'swapNullRealizacao', escala: n, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
      checkpoint(); continue;
    }

    const ts = performance.now();
    const realizacoes = [];
    let grausIdenticosAoTCG = true;
    for (let j = 0; j < N_REALIZACOES; j++) {
      const seedReal = SEEDS_REALIZACAO[j] + n * 104729;
      const rz = swapRealizacaoEdges(baseEdges, n, seedReal, target);
      const gR = grausDe(n, rz.edges);
      const iguais = gR.graus.length === grausTCG.length && gR.graus.every((d, i) => d === grausTCG[i]);
      if (!iguais) grausIdenticosAoTCG = false;
      const med = medirContraSwap(n, rz.edges, n * 104729);
      realizacoes.push({
        realizacao: j, seedRealizacao: seedReal, acceptedRealizacao: rz.accepted, targetRealizacao: target,
        grausIdenticosAoTCG: iguais,
        m: med.m, N3: med.N3, N4: med.N4, N5: med.N5,
        null3Mean: med.null3Mean, null4Mean: med.null4Mean, null5Mean: med.null5Mean,
        null3Median: med.null3Median, null4Median: med.null4Median, null5Median: med.null5Median,
        null3Std: med.null3Std, null4Std: med.null4Std, null5Std: med.null5Std,
        null4Min: med.null4Min, null4Max: med.null4Max, null5Min: med.null5Min, null5Max: med.null5Max,
        delta3: med.delta3, delta4: med.delta4, delta5: med.delta5,
        delta3Mediana: med.delta3Mediana, delta4Mediana: med.delta4Mediana, delta5Mediana: med.delta5Mediana,
        assimetriaNull3: med.assimetriaNull3, assimetriaNull4: med.assimetriaNull4, assimetriaNull5: med.assimetriaNull5,
        sigmaRelPorSeed4: med.sigmaRelPorSeed4, sigmaRelPorSeed5: med.sigmaRelPorSeed5,
        erroPadraoMediaRel4: med.erroPadraoMediaRel4, erroPadraoMediaRel5: med.erroPadraoMediaRel5,
        minAccepted4: med.minAccepted4, targetAccepted4: med.targetAccepted4,
        cvGraus: gR.cvGraus, grauMin: gR.grauMin, grauMax: gR.grauMax, grauMedio: gR.grauMedio, nUniversais: gR.nUniversais,
      });
      if ((j + 1) % 5 === 0) console.log(`  ... ${j + 1}/${N_REALIZACOES} realizacoes (${((performance.now() - ts) / 1000).toFixed(1)}s)`);
    }

    // GT4 — bloqueia SO o item 1
    if (!grausIdenticosAoTCG) {
      console.log(`  [GT4] TCG n=${n}: grausIdenticosAoTCG = FALSE -> ITEM 1 PARADO nesta escala (briefing: PARE o item e diga por que)`);
      state.puladas.push({ item: 1, familiaReal: 'swapNullRealizacao', escala: n, motivo: 'GT4 FALHOU: grausIdenticosAoTCG = false' });
      state.item1_gt4Falhou = true;
      checkpoint();
      continue;
    }
    console.log(`  [GT4] TCG n=${n}: grausIdenticosAoTCG = true nas ${N_REALIZACOES} realizacoes -> PASSOU`);

    const d3 = realizacoes.map(x => x.delta3), d4 = realizacoes.map(x => x.delta4), d5 = realizacoes.map(x => x.delta5);
    const d3med = realizacoes.map(x => x.delta3Mediana), d4med = realizacoes.map(x => x.delta4Mediana), d5med = realizacoes.map(x => x.delta5Mediana);
    const rt = (performance.now() - ts) / 1000;
    const sqrtN = Math.sqrt(N_REALIZACOES);
    const refTCG = b004rec('TCG', n);
    const rec = {
      item: 1, familiaReal: 'swapNullRealizacao', nullEnsemble: 'swap', escala: n, vertices: n,
      m: realizacoes[0].m, W: est.W, swapMultiplier: SWAP_FACTOR,
      nRealizacoes: N_REALIZACOES, seeds: SEEDS.length,
      grausIdenticosAoTCG,
      densidade: realizacoes[0].m / C2(n),
      cvGraus: realizacoes[0].cvGraus, grauMedio: realizacoes[0].grauMedio,
      grauMin: realizacoes[0].grauMin, grauMax: realizacoes[0].grauMax, nUniversais: realizacoes[0].nUniversais,
      deltaCalibMedio_3: mean(d3), deltaCalibStd_3: std(d3),
      deltaCalibMedio_4: mean(d4), deltaCalibStd_4: std(d4),
      deltaCalibMedio_5: mean(d5), deltaCalibStd_5: std(d5),
      deltaCalibMin_3: Math.min(...d3), deltaCalibMax_3: Math.max(...d3),
      deltaCalibMin_4: Math.min(...d4), deltaCalibMax_4: Math.max(...d4),
      deltaCalibMin_5: Math.min(...d5), deltaCalibMax_5: Math.max(...d5),
      erroPadraoMediaCalib_3: std(d3) / sqrtN, erroPadraoMediaCalib_4: std(d4) / sqrtN, erroPadraoMediaCalib_5: std(d5) / sqrtN,
      desvioEmErrosPadrao_3: std(d3) > 0 ? (mean(d3) - 1) / (std(d3) / sqrtN) : null,
      desvioEmErrosPadrao_4: std(d4) > 0 ? (mean(d4) - 1) / (std(d4) / sqrtN) : null,
      desvioEmErrosPadrao_5: std(d5) > 0 ? (mean(d5) - 1) / (std(d5) / sqrtN) : null,
      // sensibilidade declarada (LT-011)
      delta3Mediana: mean(d3med), delta4Mediana: mean(d4med), delta5Mediana: mean(d5med),
      null3Mean: mean(realizacoes.map(x => x.null3Mean)),
      null4Mean: mean(realizacoes.map(x => x.null4Mean)),
      null5Mean: mean(realizacoes.map(x => x.null5Mean)),
      null3Median: mean(realizacoes.map(x => x.null3Median)),
      null4Median: mean(realizacoes.map(x => x.null4Median)),
      null5Median: mean(realizacoes.map(x => x.null5Median)),
      null3Std: mean(realizacoes.map(x => x.null3Std)),
      null4Std: mean(realizacoes.map(x => x.null4Std)),
      null5Std: mean(realizacoes.map(x => x.null5Std)),
      assimetriaNull3: mean(realizacoes.map(x => x.assimetriaNull3)),
      assimetriaNull4: mean(realizacoes.map(x => x.assimetriaNull4)),
      assimetriaNull5: mean(realizacoes.map(x => x.assimetriaNull5)),
      sigmaRelPorSeed4: mean(realizacoes.map(x => x.sigmaRelPorSeed4)),
      sigmaRelPorSeed5: mean(realizacoes.map(x => x.sigmaRelPorSeed5)),
      erroPadraoMediaRel4: mean(realizacoes.map(x => x.erroPadraoMediaRel4)),
      erroPadraoMediaRel5: mean(realizacoes.map(x => x.erroPadraoMediaRel5)),
      minAccepted4: Math.min(...realizacoes.map(x => x.minAccepted4)),
      targetAccepted4: realizacoes[0].targetAccepted4,
      // referencia declarada (o MESMO TCG contra o MESMO null, B-004) — comparacao, nao baseline novo
      delta3_TCG_B004: refTCG ? refTCG.delta3 : null,
      delta4_TCG_B004: refTCG ? refTCG.delta4 : null,
      delta5_TCG_B004: refTCG ? refTCG.delta5 : null,
      wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt, obrigatoria: true,
      realizacoes,
    };
    state.item1_calibracaoZero.push(rec);
    console.log(`[I1 n=${n}] <d3>=${fmtn(rec.deltaCalibMedio_3)}+/-${fmtn(rec.deltaCalibStd_3)} [${fmtn(rec.deltaCalibMin_3)},${fmtn(rec.deltaCalibMax_3)}] (${fmtn(rec.desvioEmErrosPadrao_3, 2)} epm)`);
    console.log(`         <d4>=${fmtn(rec.deltaCalibMedio_4)}+/-${fmtn(rec.deltaCalibStd_4)} [${fmtn(rec.deltaCalibMin_4)},${fmtn(rec.deltaCalibMax_4)}] (${fmtn(rec.desvioEmErrosPadrao_4, 2)} epm)`);
    console.log(`         <d5>=${fmtn(rec.deltaCalibMedio_5)}+/-${fmtn(rec.deltaCalibStd_5)} [${fmtn(rec.deltaCalibMin_5)},${fmtn(rec.deltaCalibMax_5)}] (${fmtn(rec.desvioEmErrosPadrao_5, 2)} epm) | ${rt.toFixed(1)}s`);
    checkpoint();
  }
}

// ================================================================ ITENS 3 e 4 — KNESER
function itemKneser(itemNum, r, Ps, chavePortao, chaveDados) {
  console.log(`\n=== ITEM ${itemNum} — GRAFO DE KNESER K(P,${r}), P in {${Ps.join(', ')}} ===`);
  if (itemNum === 3) {
    console.log('Leitura declarada ANTES de rodar: d_k ~ 1 => Explicacao A (heterogeneidade) confirmada;');
    console.log('d_k < 1 com separacao clara => Explicacao B viavel. RESTRICAO OBRIGATORIA: a MAGNITUDE de');
    console.log('d_k(K(P,2)) NAO e comparavel a do TCG_n. O entregavel e a resposta BINARIA + sinal.');
  } else {
    console.log('Leitura declarada ANTES de rodar: comparar d3(K(11,3)) com d3(COMP[n,2n]) (0,613-0,629, N-003)');
    console.log('como OBSERVACAO, nao decisao. O item e sobre k=3; N5=0 nas 3 escalas e N4=0 em P in {10,11} sao');
    console.log('DEGENERADOS declarados ANTES.');
  }

  // ---------- PORTAO: graus ANTES de qualquer contagem de clique
  const portao = [];
  for (const P of Ps) {
    const { edges, V } = kneserEdges(P, r);
    const nv = V.length;
    const g = grausDe(nv, edges);
    const grauTeorico = binom(P - r, r);
    const grauRegularOK = g.grauMin === grauTeorico && g.grauMax === grauTeorico && g.cvGraus === 0;
    portao.push({
      familiaReal: 'kneser', kneserP: P, kneserR: r, escala: P, vertices: nv, m: edges.length,
      cvGraus: g.cvGraus, grauMedio: g.grauMedio, grauMin: g.grauMin, grauMax: g.grauMax,
      nUniversais: g.nUniversais, densidade: edges.length / C2(nv),
      grauTeorico, grauRegularOK, omegaTeorico: Math.floor(P / r),
    });
  }
  state[chavePortao] = portao;
  console.log('\n  PORTAO (cvGraus e regularidade, medidos ANTES de qualquer contagem de clique):');
  console.log('  familiaReal  P   r  |V|   m      grauMedio  grauMin  grauMax  grauTeorico  cvGraus   nUniversais  densidade  grauRegularOK  omegaTeorico');
  for (const p of portao) {
    console.log(`  ${p.familiaReal.padEnd(11)} ${String(p.kneserP).padStart(2)}  ${p.kneserR}  ${String(p.vertices).padStart(3)} ${String(p.m).padStart(6)} ${p.grauMedio.toFixed(2).padStart(10)} ${String(p.grauMin).padStart(8)} ${String(p.grauMax).padStart(8)} ${String(p.grauTeorico).padStart(12)} ${String(p.cvGraus).padStart(8)} ${String(p.nUniversais).padStart(12)} ${p.densidade.toFixed(4).padStart(10)} ${String(p.grauRegularOK).padStart(14)} ${String(p.omegaTeorico).padStart(13)}`);
  }
  const portaoFalhou = portao.filter(p => !(p.cvGraus === 0 && p.grauRegularOK === true));
  checkpoint();
  if (portaoFalhou.length) {
    console.log(`  >> PORTAO REPROVADO em ${portaoFalhou.length} escala(s): o construtor esta errado. ITEM ${itemNum} PARADO.`);
    state.puladas.push({ item: itemNum, familiaReal: 'kneser', escala: portaoFalhou.map(p => p.kneserP).join(','), motivo: 'PORTAO: cvGraus != 0 ou grauRegularOK = false — construtor errado' });
    state[`item${itemNum}_portaoReprovado`] = true;
    checkpoint();
    return;
  }
  console.log('  >> PORTAO APROVADO: cvGraus = 0 EXATO e grauRegularOK = true em todas as escalas.');

  // ---------- deltas
  console.log(`\n  --- deltas (null de swap grau-preservado INALTERADO, 20 seeds, 20*m aceitos) ---`);
  for (const P of Ps) {
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ item: itemNum, familiaReal: 'kneser', escala: P, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
      state.parouPor = 'teto de tempo de parede'; checkpoint(); continue;
    }
    const { edges, V } = kneserEdges(P, r);
    const nv = V.length;
    const est = estimaWordOps(nv, edges, 1 + SEEDS.length);
    console.log(`\n  [ESTIMATIVA I${itemNum} K(${P},${r})] |V|=${nv} m=${edges.length} W=${est.W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)}`);
    if (est.wordOpsEstimadas > WORDOPS_CAP) {
      const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
      console.log(`    >> PULADA: ${motivo}`);
      state.puladas.push({ item: itemNum, familiaReal: 'kneser', escala: P, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
      checkpoint(); continue;
    }
    const ts = performance.now();
    const med = medirContraSwap(nv, edges, P * 104729);
    const g = grausDe(nv, edges);
    const rt = (performance.now() - ts) / 1000;
    const grauTeorico = binom(P - r, r);
    const omegaTeorico = Math.floor(P / r);
    const rec = Object.assign({
      item: itemNum, familiaReal: 'kneser', nullEnsemble: 'swap', kneserP: P, kneserR: r, escala: P,
      swapMultiplier: SWAP_FACTOR,
      densidade: edges.length / C2(nv), grauTeorico, grauRegularOK: g.grauMin === grauTeorico && g.grauMax === grauTeorico && g.cvGraus === 0,
      omegaTeorico,
      cvGraus: g.cvGraus, grauMedio: g.grauMedio, grauMin: g.grauMin, grauMax: g.grauMax, nUniversais: g.nUniversais,
      formulaMatchingN3: med.N3 === kneserNkFormula(P, r, 3),
      formulaMatchingN4: med.N4 === kneserNkFormula(P, r, 4),
      formulaMatchingN5: med.N5 === kneserNkFormula(P, r, 5),
      degeneradoK3: omegaTeorico < 3, degeneradoK4: omegaTeorico < 4, degeneradoK5: omegaTeorico < 5,
      wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt, obrigatoria: true,
    }, recDeMedicao(med));
    rec.formulaMatchingOK = rec.formulaMatchingN3 && rec.formulaMatchingN4 && rec.formulaMatchingN5;
    state[chaveDados].push(rec);
    console.log(`  [I${itemNum} K(${P},${r})] |V|=${nv} m=${med.m} rho=${rec.densidade.toFixed(4)} cv=${g.cvGraus} omegaTeorico=${omegaTeorico} maiorK+=${rec.maiorKComN_kPositivo}`);
    console.log(`      N3=${med.N3} N4=${med.N4} N5=${med.N5} | <null3>=${med.null3Mean.toFixed(1)} <null4>=${med.null4Mean.toFixed(1)} <null5>=${med.null5Mean.toFixed(1)}`);
    console.log(`      d3=${fmtn(rec.delta3)}${rec.degeneradoK3 ? ' [DEGEN]' : ''} d4=${fmtn(rec.delta4)}${rec.degeneradoK4 ? ' [DEGEN]' : ''} d5=${fmtn(rec.delta5)}${rec.degeneradoK5 ? ' [DEGEN]' : ''} | d3med=${fmtn(rec.delta3Mediana)} d4med=${fmtn(rec.delta4Mediana)} d5med=${fmtn(rec.delta5Mediana)}`);
    console.log(`      skew3=${fmtn(rec.assimetriaNull3, 3)} skew4=${fmtn(rec.assimetriaNull4, 3)} skew5=${fmtn(rec.assimetriaNull5, 3)} | minAcc=${rec.minAccepted4}/${rec.targetAccepted4} | formulaMatchingOK=${rec.formulaMatchingOK} | ${rt.toFixed(1)}s`);
    checkpoint();
  }
}

// ================================================================ ITEM 5 — COMP[61,122]
function item5() {
  console.log('\n=== ITEM 5 — COMP[61,122] (unica escala nova autorizada; n in 62..79 e {80,100,120} PROIBIDOS) ===');
  console.log('Predicao pre-registrada: omega(COMP[n,2n]) <= pi(sqrt(2n)); em n=61, sqrt(122)=11,045 => pi=5,');
  console.log('limite ATINGIVEL por {64,111,115,119,121}. Predicao: N5 > 0 e maiorKComN_kPositivo >= 5.\n');

  const n = N_ITEM5;
  if (elapsed() > WALL_CAP_SECONDS) {
    state.puladas.push({ item: 5, familiaReal: 'COMP', escala: n, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
    state.parouPor = 'teto de tempo de parede'; checkpoint(); return;
  }
  const vals = valoresCOMP(n);
  const edges = coprimeEdgesPorFatoracao(vals);
  const edgesBrut = coprimeEdgesPorGcd(vals);   // caminho independente (mesma checagem do GT3 do B-004)
  const construtorOK = edges.length === edgesBrut.length;
  const nv = vals.length;
  const g = grausDe(nv, edges);
  console.log(`  PORTAO DE GRAUS COMP[61,122]: |V|=${nv} m=${edges.length} (gcd independente: ${edgesBrut.length}, iguais=${construtorOK})`);
  console.log(`    grauMedio=${g.grauMedio.toFixed(2)} grauMin=${g.grauMin} grauMax=${g.grauMax} cvGraus=${g.cvGraus.toFixed(6)} nUniversais=${g.nUniversais} densidade=${(edges.length / C2(nv)).toFixed(4)}`);
  const est = estimaWordOps(nv, edges, 1 + SEEDS.length);
  console.log(`  [ESTIMATIVA I5 COMP n=${n}] W=${est.W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)}`);
  if (est.wordOpsEstimadas > WORDOPS_CAP) {
    const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
    console.log(`    >> PULADA: ${motivo}`);
    state.puladas.push({ item: 5, familiaReal: 'COMP', escala: n, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
    checkpoint(); return;
  }
  const ts = performance.now();
  const med = medirContraSwap(nv, edges, n * 104729);
  const rt = (performance.now() - ts) / 1000;
  const rec = Object.assign({
    item: 5, familiaReal: 'COMP', nullEnsemble: 'swap', escala: n, intervalo: [n, 2 * n],
    swapMultiplier: SWAP_FACTOR, construtorConferidoPorGcd: construtorOK,
    densidade: edges.length / C2(nv),
    cvGraus: g.cvGraus, grauMedio: g.grauMedio, grauMin: g.grauMin, grauMax: g.grauMax, nUniversais: g.nUniversais,
    grauTeorico: null, grauRegularOK: false,
    omegaTeorico: 5,   // limite superior pre-registrado pi(sqrt(122)) = pi(11,045) = 5 (nao e omega medido)
    valoresVertices: vals,
    wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt, obrigatoria: true,
  }, recDeMedicao(med));
  rec.predicaoN5Positivo = rec.N5 > 0;
  rec.predicaoMaiorKMaiorIgual5 = rec.maiorKComN_kPositivo >= 5;
  rec.predicaoBateu = rec.predicaoN5Positivo && rec.predicaoMaiorKMaiorIgual5;
  state.item5_comp61.push(rec);
  console.log(`  [I5 COMP n=61] N3=${rec.N3} N4=${rec.N4} N5=${rec.N5} | maiorKComN_kPositivo=${rec.maiorKComN_kPositivo}`);
  console.log(`      <null3>=${rec.null3Mean.toFixed(1)} <null4>=${rec.null4Mean.toFixed(1)} <null5>=${rec.null5Mean.toFixed(1)}`);
  console.log(`      d3=${fmtn(rec.delta3)} d4=${fmtn(rec.delta4)} d5=${fmtn(rec.delta5)} | d3med=${fmtn(rec.delta3Mediana)} d4med=${fmtn(rec.delta4Mediana)} d5med=${fmtn(rec.delta5Mediana)}`);
  console.log(`      skew3=${fmtn(rec.assimetriaNull3, 3)} skew4=${fmtn(rec.assimetriaNull4, 3)} skew5=${fmtn(rec.assimetriaNull5, 3)} | PREDICAO ${rec.predicaoBateu ? 'BATEU' : 'NAO BATEU'} | ${rt.toFixed(1)}s`);
  checkpoint();
}

// ================================================================ main
function main() {
  console.log('=== B-005 :: a celula do D-001 por construcao (Kneser) + calibracao do zero de delta (scratch) ===');
  console.log(`node ${process.version}; teto de parede efetivo ${WALL_CAP_SECONDS / 60} min; teto por escala ${WORDOPS_CAP.toExponential(0)} word ops / ${SCALE_CAP_SECONDS}s\n`);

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
  itemKneser(3, 2, PS_KNESER2, 'item3_portaoGraus', 'item3_kneser2');
  itemKneser(4, 3, PS_KNESER3, 'item4_portaoGraus', 'item4_kneser3');
  item5();

  state.finished = new Date().toISOString();
  state.wallSecondsTotal = elapsed();
  if (!state.parouPor) state.parouPor = 'plano concluido dentro do orcamento';
  checkpoint();

  console.log('\n=== RESUMO ===');
  console.log('-- item 1 (calibracao do zero: realizacao do null como REAL vs null fresco) --');
  for (const r of state.item1_calibracaoZero)
    console.log(`n=${r.escala}\tGT4=${r.grausIdenticosAoTCG}\t<d3>=${fmtn(r.deltaCalibMedio_3)}+/-${fmtn(r.deltaCalibStd_3)}\t<d4>=${fmtn(r.deltaCalibMedio_4)}+/-${fmtn(r.deltaCalibStd_4)}\t<d5>=${fmtn(r.deltaCalibMedio_5)}+/-${fmtn(r.deltaCalibStd_5)}\tepm=${fmtn(r.desvioEmErrosPadrao_3, 2)}/${fmtn(r.desvioEmErrosPadrao_4, 2)}/${fmtn(r.desvioEmErrosPadrao_5, 2)}`);
  console.log('-- item 3 (Kneser K(P,2)) --');
  for (const r of state.item3_kneser2) console.log(`K(${r.kneserP},2)\t|V|=${r.vertices}\trho=${r.densidade.toFixed(4)}\tcv=${r.cvGraus}\tN3=${r.N3}\tN4=${r.N4}\tN5=${r.N5}\td3=${fmtn(r.delta3)}\td4=${fmtn(r.delta4)}\td5=${fmtn(r.delta5)}${r.degeneradoK5 ? ' [d5 DEGEN]' : ''}`);
  console.log('-- item 4 (Kneser K(P,3)) --');
  for (const r of state.item4_kneser3) console.log(`K(${r.kneserP},3)\t|V|=${r.vertices}\trho=${r.densidade.toFixed(4)}\tcv=${r.cvGraus}\tN3=${r.N3}\tN4=${r.N4}\tN5=${r.N5}\td3=${fmtn(r.delta3)}\td4=${fmtn(r.delta4)}${r.degeneradoK4 ? ' [DEGEN]' : ''}\td5=${fmtn(r.delta5)}${r.degeneradoK5 ? ' [DEGEN]' : ''}`);
  console.log('-- item 5 (COMP[61,122]) --');
  for (const r of state.item5_comp61) console.log(`COMP\tn=61\t|V|=${r.vertices}\tN3=${r.N3}\tN4=${r.N4}\tN5=${r.N5}\tmaiorK+=${r.maiorKComN_kPositivo}\td3=${fmtn(r.delta3)}\td4=${fmtn(r.delta4)}\td5=${fmtn(r.delta5)}\tpredicaoBateu=${r.predicaoBateu}`);
  console.log(`\nescalas puladas: ${state.puladas.length}`);
  for (const p of state.puladas) console.log(`  item${p.item} ${p.familiaReal} ${p.escala}: ${p.motivo}`);
  console.log(`\nparede total: ${state.wallSecondsTotal.toFixed(1)}s; parou por: ${state.parouPor}`);
  console.log(`checkpoint: ${CHECKPOINT}`);
}

main();
