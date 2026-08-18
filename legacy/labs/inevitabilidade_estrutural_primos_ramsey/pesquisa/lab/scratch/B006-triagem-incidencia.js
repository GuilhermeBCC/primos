/**
 * B006-triagem-incidencia.js — SCRATCH (descartavel). Briefing B-006.
 *
 * A triagem LT-012 do TCG_n: randomizar a aritmetica preservando a incidencia.
 *
 * Item 1: ENSEMBLE R (o nulo certo pela LT-002) — double-edge swap BIPARTIDO na matriz de
 *         incidencia B(n) (linhas = inteiros 1..n, colunas = primos p <= n, B[i][p]=1 <=> p|i),
 *         preservando AS DUAS margens: omega(i) vertice a vertice e multiplicidade floor(n/p)
 *         primo a primo. Grafo real = disjuncao das linhas da matriz sorteada.
 *         n in {30,40,50,60}, 20 realizacoes, seeds 5003+7919*j + escala*104729.
 * Item 2: LITERATURA — custo zero de computacao (L-004, por extenso na nota N-005).
 * Item 3: ENSEMBLE F — igual ao R mais a restricao de VIABILIDADE: rejeitar troca que faca
 *         o produto dos primos de qualquer vertice exceder n. Mesmos seeds 5003+7919*j.
 * Item 4: ENSEMBLE W — o nulo FRACO declarado como tal: cada primo p recebe floor(n/p)
 *         vertices sorteados uniformemente e independentemente entre primos; preserva a
 *         margem de COLUNA e QUEBRA omega(i) de proposito. Seeds 6007+7919*j.
 *
 * PAPEIS (LD-005), e eles nao se invertem: em cada item, uma REALIZACAO DO ENSEMBLE e o
 * grafo REAL; o NULL e o swap grau-preservado PRE-REGISTRADO, INALTERADO (medirContraSwap,
 * seeds 1009+7919*i, alvo 20*m aceitos, offset escala*104729) aplicado sobre esse grafo real.
 * O TCG_n entra so como VALOR DE REFERENCIA, medido pelo mesmo protocolo.
 *
 * Ground truth (AGENTS.md §30) ANTES de qualquer numero novo:
 *   GT1 countK3K4K5Bitset contra K_10 (120/210/252) e K_12 (220/495/792)   [ABORTA]
 *   GT2 reproducao BIT-EXATA de delta3/delta4/delta5 contra B004-parcial.json em TCG n=60
 *       -> reproduzB004_delta3/4/5 (criterio: 5 variaveis por k — delta_k a 1e-12,
 *       N_k igualdade inteira exata, null_kMean a 1e-9)                     [ABORTA]
 *   GT3 incidenciaReproduzTCG: disjuncao das linhas de B(n) SEM swap identica a tcgEdges(n),
 *       aresta por aresta, nas 4 escalas (mesmo m E mesma lista ordenada). Terceiro
 *       cruzamento por coprimeEdgesPorGcd.                                  [ABORTA]
 *   GT4 margensPreservadas (itens 1 e 3): omega(i) vertice a vertice e multiplicidade primo
 *       a primo identicas as de B(n), comparacao POSICIONAL. Bloqueia so o item a que pertence.
 *   GT5 (item 4): multiplicidadesPreservadasW = true e omegaNaoPreservadoW reportado
 *       (esperado true). Bloqueia so o item 4.
 *
 * §44 — o gate NAO dispara: nenhum item produz formula fechada nem ajusta parametro.
 * floor(n/p) e a contagem exata de multiplos de p em [1,n], usada como MARGEM DE CONSTRUCAO.
 *
 * PROIBICOES respeitadas: nenhum laco quintuplo sobre adjacencia (countK3K4K5Bitset);
 * nenhum configuration model DE GRAFO (Newman/Chung-Lu) — o swap deste script e BIPARTIDO,
 * sobre a matriz de incidencia; nenhum ajuste de curva em delta_k contra k/n/densidade/
 * cvGraus/zTriagem; null pre-registrado INALTERADO; mediana/assimetria sao SENSIBILIDADE
 * DECLARADA ao lado, nunca baseline; universais nunca probabilisticos; nenhuma rotina de
 * clique maxima; nenhuma faixa proibida tocada (INT/COMP n in 62..79 e {80,100,120};
 * COMP[61,122]; TCG n>60; qualquer Paley; K(P,2)/K(P,3); NS_ANALYTIC do exp07);
 * as familias de seeds 1009+7919*i e 3001+7919*j NAO sao reusadas pelos ensembles novos.
 *
 * Checkpoint: B006-parcial.json apos CADA (item, ensemble, escala).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const SCRATCH_DIR = __dirname;
const CHECKPOINT = path.join(SCRATCH_DIR, 'B006-parcial.json');
const B004 = JSON.parse(fs.readFileSync(path.join(SCRATCH_DIR, 'B004-parcial.json'), 'utf8'));

// ---- protocolo do NULL: pre-registrado, INALTERADO
const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;
// ---- familias de seeds das REALIZACOES (novas, DISJUNTAS das duas ja usadas)
//      null: 1009+7919*i ; realizacao do B-005 item 1: 3001+7919*j
//      diferencas 5003-1009=3994, 5003-3001=2002, 6007-1009=4998, 6007-3001=3006,
//      6007-5003=1004 — nenhuma e multiplo de 7919 => NENHUM seed colide.
const SEEDS_R = Array.from({ length: 20 }, (_, j) => 5003 + 7919 * j);
const SEEDS_W = Array.from({ length: 20 }, (_, j) => 6007 + 7919 * j);
const N_REALIZACOES = 20;

const NS = [30, 40, 50, 60];

const WALL_CAP_SECONDS = 80 * 60;          // margem sobre o teto de 90 min do briefing
const WORDOPS_CAP = 1e9;                   // por escala
const SCALE_CAP_SECONDS = 600;             // aborto por escala (informativo)

const T0 = performance.now();
function elapsed() { return (performance.now() - T0) / 1000; }

// ---------------------------------------------------------------- utilitarios
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
// COPIA LITERAL de B005-celula-por-construcao.js (linha 67)
function median(xs) { const s = [...xs].sort((a, b) => a - b); const n = s.length; if (!n) return null; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
// COPIA LITERAL de B005-celula-por-construcao.js (linha 68)
function skewness(xs) {
  const N = xs.length; if (N < 3) return null;
  const m = mean(xs);
  const m2 = xs.reduce((a, b) => a + (b - m) ** 2, 0) / N;
  const m3 = xs.reduce((a, b) => a + (b - m) ** 3, 0) / N;
  return m2 > 0 ? m3 / Math.pow(m2, 1.5) : 0;
}
// COPIA LITERAL de B005-celula-por-construcao.js (linha 75)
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
function cvDe(xs) { const m = mean(xs); return m > 0 ? std(xs) / m : null; }

// -------------------------------------------------- bitset: rows a partir de arestas
// COPIA LITERAL de B005-celula-por-construcao.js (linha 96)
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
 * countK3K4K5Bitset — COPIA LITERAL de B005-celula-por-construcao.js (linha 110).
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
// COPIA LITERAL de B005-celula-por-construcao.js (linha 176)
function tcgEdges(n) {
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) edges.push([i - 1, j - 1]);
  return edges;
}
// COPIA LITERAL de B005-celula-por-construcao.js (linha 183)
function primosDistintos(x) {
  const ps = []; let m = x;
  for (let d = 2; d * d <= m; d++) if (m % d === 0) { ps.push(d); while (m % d === 0) m /= d; }
  if (m > 1) ps.push(m);
  return ps;
}
// COPIA LITERAL de B005-celula-por-construcao.js (linha 203) — terceiro cruzamento do GT3
function coprimeEdgesPorGcd(vals) {
  const edges = [];
  for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (gcd(vals[i], vals[j]) === 1) edges.push([i, j]);
  return edges;
}

// ------------------------------------------------ null: double-edge swap grau-preservado
// COPIA LITERAL de B005-celula-por-construcao.js (linha 242). NADA alterado.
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

// ---------------------------------------------------------------- graus / portao
// COPIA LITERAL de B005-celula-por-construcao.js (linha 293)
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
// COPIA LITERAL de B005-celula-por-construcao.js (linha 310). NADA alterado.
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

// COPIA LITERAL de B005-celula-por-construcao.js (linha 354)
function estimaWordOps(nv, edges, nRealizacoes) {
  const W = (nv >> 5) + 1;
  const { rows } = rowsFromEdges(nv, edges);
  const c = countK3K4K5Bitset(rows, nv, W);
  return { wordOpsEstimadas: Math.round((edges.length + c.T + c.K4) * W * nRealizacoes), K3: c.T, K4: c.K4, K5: c.K5, W };
}

// COPIA LITERAL de B005-celula-por-construcao.js (linha 362)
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

// ================================================================ A MATRIZ DE INCIDENCIA
function primosAte(n) { const ps = []; for (let x = 2; x <= n; x++) if (isPrime(x)) ps.push(x); return ps; }

/**
 * incidenciaB(n) — matriz bipartida B(n): linhas = inteiros 1..n (indice i-1),
 * colunas = primos p <= n (indice na lista crescente), B[i][p] = 1 <=> p | i.
 * A margem de coluna e floor(n/p) EXATAMENTE (contagem de multiplos de p em [1,n]).
 */
function incidenciaB(n) {
  const primes = primosAte(n);
  const np = primes.length;
  const idxOf = new Map(primes.map((p, k) => [p, k]));
  const pres = []; for (let i = 0; i < n; i++) pres.push(new Uint8Array(np));
  const inc = [];
  for (let i = 1; i <= n; i++) {
    for (const p of primosDistintos(i)) { const k = idxOf.get(p); pres[i - 1][k] = 1; inc.push([i - 1, k]); }
  }
  return { n, primes, np, pres, inc };
}
function omegaDe(pres, n, np) { const o = new Array(n).fill(0); for (let i = 0; i < n; i++) { let c = 0; for (let k = 0; k < np; k++) c += pres[i][k]; o[i] = c; } return o; }
function multiplicidadesDe(pres, n, np) { const mu = new Array(np).fill(0); for (let k = 0; k < np; k++) { let c = 0; for (let i = 0; i < n; i++) c += pres[i][k]; mu[k] = c; } return mu; }
function radicaisDe(pres, n, np, primes) { const r = new Array(n).fill(1); for (let i = 0; i < n; i++) { let pr = 1; for (let k = 0; k < np; k++) if (pres[i][k]) pr *= primes[k]; r[i] = pr; } return r; }
function masksDe(pres, n, np) {
  if (np > 31) throw new Error(`np=${np} > 31: mascara de 32 bits insuficiente`);
  const m = new Int32Array(n);
  for (let i = 0; i < n; i++) { let x = 0; for (let k = 0; k < np; k++) if (pres[i][k]) x |= (1 << k); m[i] = x; }
  return m;
}
/** disjuncao das linhas: aresta (i,j) <=> conjuntos de primos DISJUNTOS. Ordem lexicografica i<j. */
function arestasDisjuncao(masks, n) {
  const e = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if ((masks[i] & masks[j]) === 0) e.push([i, j]);
  return e;
}
function arestasIguais(e1, e2) {
  if (e1.length !== e2.length) return false;
  for (let t = 0; t < e1.length; t++) if (e1[t][0] !== e2[t][0] || e1[t][1] !== e2[t][1]) return false;
  return true;
}

/**
 * swapBipartido — double-edge swap BIPARTIDO preservando AS DUAS margens de B(n).
 * Sorteia dois pares (i,p) e (j,q) presentes com i != j, p != q, e troca para (i,q),(j,p)
 * SOMENTE SE nenhum dos dois ja existir. Alvo = 20 * (numero de incidencias de B(n)).
 * Se restringirProduto = true (ensemble F), rejeita a troca que faca o produto dos primos
 * de qualquer vertice EXCEDER n.
 * NAO e o configuration model DE GRAFO (Newman/Chung-Lu) proibido pelo LOG item 2.
 */
function swapBipartido(base, seed, targetAccepted, restringirProduto) {
  const { n, np, primes } = base;
  const pres = base.pres.map(r => Uint8Array.from(r));
  const inc = base.inc.map(e => [e[0], e[1]]);
  const prod = radicaisDe(pres, n, np, primes);
  const rand = mulberry32(seed);
  const M = inc.length;
  const cap = targetAccepted * 3000;
  let acc = 0, att = 0, rejProd = 0;
  while (acc < targetAccepted && att < cap) {
    att++;
    const a = (rand() * M) | 0; const b = (rand() * M) | 0; if (a === b) continue;
    const i = inc[a][0], p = inc[a][1];
    const j = inc[b][0], q = inc[b][1];
    if (i === j) continue;
    if (p === q) continue;
    if (pres[i][q] || pres[j][p]) continue;
    const prodI = prod[i] / primes[p] * primes[q];
    const prodJ = prod[j] / primes[q] * primes[p];
    if (restringirProduto && (prodI > n || prodJ > n)) { rejProd++; continue; }
    pres[i][p] = 0; pres[i][q] = 1; pres[j][q] = 0; pres[j][p] = 1;
    prod[i] = prodI; prod[j] = prodJ;
    inc[a] = [i, q]; inc[b] = [j, p];
    acc++;
  }
  return { pres, prod, accepted: acc, attempts: att, trocasRejeitadasPorProduto: rejProd };
}

/**
 * ensembleW — o NULO FRACO, declarado como tal. Cada primo p recebe floor(n/p) vertices
 * sorteados uniformemente (sem reposicao dentro da coluna) e INDEPENDENTEMENTE entre primos.
 * Preserva a margem de COLUNA; QUEBRA omega(i) de proposito.
 */
function ensembleW(base, seed) {
  const { n, np } = base;
  const mu = multiplicidadesDe(base.pres, n, np);
  const rand = mulberry32(seed);
  const pres = []; for (let i = 0; i < n; i++) pres.push(new Uint8Array(np));
  const idx = new Int32Array(n);
  for (let k = 0; k < np; k++) {
    for (let i = 0; i < n; i++) idx[i] = i;
    for (let t = 0; t < mu[k]; t++) {
      const r = t + ((rand() * (n - t)) | 0);
      const tmp = idx[t]; idx[t] = idx[r]; idx[r] = tmp;
      pres[idx[t]][k] = 1;
    }
  }
  return { pres };
}

// ================================================================ estado / checkpoint
const state = {
  briefing: 'B-006',
  script: 'pesquisa/lab/scratch/B006-triagem-incidencia.js',
  started: new Date().toISOString(),
  node: process.version,
  nullEnsemble: 'swap',
  seedsFormulaNull: '1009 + 7919*i, i=0..19 (mais offset escala*104729) — PRE-REGISTRADO, INALTERADO',
  seedsFormulaRealizacaoRF: '5003 + 7919*j, j=0..19 (mais offset escala*104729) — ensembles R e F',
  seedsFormulaRealizacaoW: '6007 + 7919*j, j=0..19 (mais offset escala*104729) — ensemble W',
  swapFactorBaseline: SWAP_FACTOR,
  observacaoMediana: 'null_kMedian / delta_kMediana / assimetriaNull_k sao SENSIBILIDADE DECLARADA reportada ao lado. O baseline pre-registrado continua sendo delta_k = N_k/<N_k(null)> pela MEDIA.',
  observacaoPapeis: 'LD-005: uma REALIZACAO DO ENSEMBLE e o grafo REAL; o NULL e o swap grau-preservado pre-registrado sobre esse grafo real. O TCG_n e VALOR DE REFERENCIA.',
  groundTruth: null,
  referenciaTCG: [],
  item1_ensembleR: [],
  item2_literatura: 'custo zero de computacao; L-004 por extenso na nota N-005 (o executor de exploracao nao escreve em pesquisa/direcoes.md)',
  item3_ensembleF: [],
  item4_ensembleW: [],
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
  items.push({
    id: 'GT1', desc: 'countK3K4K5Bitset (copia literal de B005 linha 110) contra K_10 (120/210/252) e K_12 (220/495/792)',
    criterioPASS: 'igualdade INTEIRA EXATA nas 6 contagens (K3,K4,K5 de K_10 e K_12)',
    status: gt1fail.length ? 'FALHOU' : 'PASSOU', failures: gt1fail, detail: gt1detail, bloqueante: true,
  });

  // ---- GT3 (o construtor novo): incidenciaReproduzTCG, nas 4 escalas
  //      rodado ANTES do GT2 porque o GT2 e o mais caro; ambos abortam o script.
  const gt3fail = []; const gt3detail = [];
  for (const n of NS) {
    const base = incidenciaB(n);
    const masks = masksDe(base.pres, n, base.np);
    const eInc = arestasDisjuncao(masks, n);
    const eTcg = tcgEdges(n);
    const vals = Array.from({ length: n }, (_, t) => t + 1);
    const eGcd = coprimeEdgesPorGcd(vals);   // terceiro cruzamento, caminho independente
    const incidenciaReproduzTCG = arestasIguais(eInc, eTcg);
    const terceiroCruzamentoOK = arestasIguais(eInc, eGcd);
    const mu = multiplicidadesDe(base.pres, n, base.np);
    const muTeorica = base.primes.map(p => Math.floor(n / p));
    const margemColunaExata = mu.every((v, k) => v === muTeorica[k]);
    const ok = incidenciaReproduzTCG && terceiroCruzamentoOK && margemColunaExata;
    if (!ok) gt3fail.push(`n=${n}: incidenciaReproduzTCG=${incidenciaReproduzTCG} terceiroCruzamentoOK=${terceiroCruzamentoOK} margemColunaExata=${margemColunaExata} (mIncidencia=${eInc.length} mTcg=${eTcg.length})`);
    console.log(`  [GT3] n=${n}: mIncidencia=${eInc.length} mTcg=${eTcg.length} mGcd=${eGcd.length} nPrimos=${base.np} incidencias=${base.inc.length} -> incidenciaReproduzTCG=${incidenciaReproduzTCG} (3o cruzamento=${terceiroCruzamentoOK}, floor(n/p) exato=${margemColunaExata})`);
    gt3detail.push({
      escala: n, mIncidencia: eInc.length, mTcg: eTcg.length, mGcd: eGcd.length,
      nPrimos: base.np, nIncidencias: base.inc.length,
      incidenciaReproduzTCG, terceiroCruzamentoOK, margemColunaExata,
      multiplicidades: mu, multiplicidadesTeoricas: muTeorica,
      omegaMax: Math.max(...omegaDe(base.pres, n, base.np)),
      radicalMaximoTCG: Math.max(...radicaisDe(base.pres, n, base.np, base.primes)),
    });
  }
  items.push({
    id: 'GT3', desc: 'incidenciaReproduzTCG: grafo de disjuncao das linhas de B(n) SEM swap identico a tcgEdges(n), aresta por aresta, nas 4 escalas',
    criterioPASS: 'para cada n in {30,40,50,60}: (a) mIncidencia == mTcg; (b) lista ORDENADA de arestas identica posicao por posicao (arestasIguais); (c) mesma lista identica ao caminho independente coprimeEdgesPorGcd; (d) margem de coluna == floor(n/p) exatamente para todo primo p <= n',
    status: gt3fail.length ? 'FALHOU' : 'PASSOU', failures: gt3fail, detail: gt3detail, bloqueante: true,
  });

  // ---- GT2: reproducao BIT-EXATA de delta3/delta4/delta5 vs B004-parcial.json (TCG n=60)
  //      Aproveito a mesma passada para produzir a REFERENCIA do TCG nas 4 escalas.
  const gt2fail = []; const gt2detail = [];
  for (const n of NS) {
    const ref = b004rec('TCG', n);
    const edges = tcgEdges(n);
    const r = medirContraSwap(n, edges, n * 104729);
    const g = grausDe(n, edges);
    const base = incidenciaB(n);
    const omegaTCG = omegaDe(base.pres, n, base.np);
    state.referenciaTCG.push({
      familiaReal: 'TCG', nullEnsemble: 'swap', escala: n, vertices: n,
      densidade: edges.length / C2(n),
      grauMedio: g.grauMedio, grauMin: g.grauMin, grauMax: g.grauMax, cvGraus: g.cvGraus, nUniversais: g.nUniversais,
      cvOmegaTCG: cvDe(omegaTCG), omegaMedioTCG: mean(omegaTCG), omegaMaxTCG: Math.max(...omegaTCG),
      radicalMaximoTCG: Math.max(...radicaisDe(base.pres, n, base.np, base.primes)),
      deltaTcgReferencia_3: r.delta3, deltaTcgReferencia_4: r.delta4, deltaTcgReferencia_5: r.delta5,
      ...recDeMedicao(r),
    });
    const ok3 = !!ref && Math.abs(r.delta3 - ref.delta3) < 1e-12 && r.N3 === ref.N3 && Math.abs(r.null3Mean - ref.null3Mean) < 1e-9;
    const ok4 = !!ref && Math.abs(r.delta4 - ref.delta4) < 1e-12 && r.N4 === ref.N4 && Math.abs(r.null4Mean - ref.null4Mean) < 1e-9;
    const ok5 = !!ref && Math.abs(r.delta5 - ref.delta5) < 1e-12 && r.N5 === ref.N5 && Math.abs(r.null5Mean - ref.null5Mean) < 1e-9;
    const bloqueante = (n === 60);   // o briefing exige a reproducao bit-exata em TCG n=60
    if (bloqueante && !(ok3 && ok4 && ok5)) gt2fail.push(`TCG ${n}: d3=${r.delta3}/${ref && ref.delta3} d4=${r.delta4}/${ref && ref.delta4} d5=${r.delta5}/${ref && ref.delta5}`);
    gt2detail.push({
      familia: 'TCG', escala: n, bloqueante,
      N3_repro: r.N3, N3_B004: ref && ref.N3, N4_repro: r.N4, N4_B004: ref && ref.N4, N5_repro: r.N5, N5_B004: ref && ref.N5,
      null3Mean_repro: r.null3Mean, null3Mean_B004: ref && ref.null3Mean,
      null4Mean_repro: r.null4Mean, null4Mean_B004: ref && ref.null4Mean,
      null5Mean_repro: r.null5Mean, null5Mean_B004: ref && ref.null5Mean,
      delta3_repro: r.delta3, delta3_B004: ref && ref.delta3,
      delta4_repro: r.delta4, delta4_B004: ref && ref.delta4,
      delta5_repro: r.delta5, delta5_B004: ref && ref.delta5,
      reproduzB004_delta3: ok3, reproduzB004_delta4: ok4, reproduzB004_delta5: ok5,
    });
    console.log(`  [GT2${bloqueante ? '*' : ' '}] TCG ${n}: d3=${fmtn(r.delta3, 14)} (B004 ${fmtn(ref && ref.delta3, 14)}) d4=${fmtn(r.delta4, 14)} (${fmtn(ref && ref.delta4, 14)}) d5=${fmtn(r.delta5, 14)} (${fmtn(ref && ref.delta5, 14)}) -> ${ok3 && ok4 && ok5 ? 'BIT-EXATO' : 'DIVERGE'}`);
  }
  items.push({
    id: 'GT2', desc: 'reproducao bit-exata de delta3/delta4/delta5 vs B004-parcial.json em TCG n=60 (bloqueante); n in {30,40,50} conferidos tambem, como reforco',
    criterioPASS: 'CINCO variaveis por k entram no PASS, e nao o rotulo delta_k: (i) |delta_k(repro) - delta_k(B004)| < 1e-12; (ii) N_k(repro) == N_k(B004) por IGUALDADE INTEIRA EXATA; (iii) |null_kMean(repro) - null_kMean(B004)| < 1e-9. Isso confere numerador E denominador, e garante que swapNull, os seeds 1009+7919*i, o offset escala*104729 e o alvo 20*m aceitos estao INALTERADOS.',
    status: gt2fail.length ? 'FALHOU' : 'PASSOU', failures: gt2fail, detail: gt2detail, bloqueante: true,
  });

  const bloqueantes = items.filter(i => i.bloqueante);
  const status = bloqueantes.every(i => i.status === 'PASSOU') ? 'PASSOU' : 'FALHOU';
  return {
    status, items,
    nota: 'GT4 (margensPreservadas) e verificado dentro dos itens 1 e 3 e bloqueia SO o item a que pertence. GT5 (multiplicidadesPreservadasW / omegaNaoPreservadoW) e verificado dentro do item 4 e bloqueia SO o item 4.',
  };
}

// ================================================================ o corpo comum da triagem
/**
 * triagem — roda um ensemble (R, F ou W) nas 4 escalas.
 * PAPEIS: a realizacao do ensemble e o grafo REAL; o null e medirContraSwap (inalterado).
 */
function triagem(itemNum, ensemble, chaveDados) {
  const rotulo = { R: 'incidenciaR', F: 'incidenciaF', W: 'incidenciaW' }[ensemble];
  const seedsFam = ensemble === 'W' ? SEEDS_W : SEEDS_R;
  const restringirProduto = (ensemble === 'F');

  console.log(`\n=== ITEM ${itemNum} — TRIAGEM LT-012, ENSEMBLE ${ensemble} (familiaReal="${rotulo}", nullEnsemble="swap") ===`);
  if (ensemble === 'R') {
    console.log('R absorve as multiplicidades floor(n/p) E omega(i) vertice a vertice. Em disputa: so qual primo cai em qual inteiro.');
    console.log('Leitura declarada ANTES de rodar: tcgDentroDaFaixa_k=true na maioria das celulas com |zTriagem_k|<2 =>');
    console.log('  o deficit do TCG_n e o que um sistema de conjuntos generico de mesma incidencia produz (nenhum residuo detectado).');
    console.log('  tcgDentroDaFaixa_k=false com |zTriagem_k|>2 e sinal consistente nas 4 escalas => RESIDUO detectado (escrever o numero,');
    console.log('  NAO interpretar como "aritmetica" antes do item 3). Misto entre k ou escalas => declarar por celula, NAO agregar (LT-010).');
  } else if (ensemble === 'F') {
    console.log('F = R MAIS viabilidade: produto dos primos de cada vertice <= n. Em disputa: a aritmetica MENOS a restricao de tamanho.');
    console.log('Escada declarada ANTES: (R dentro, F dentro)=sem residuo; (R fora, F dentro)=residuo e a VIABILIDADE DE PRODUTO;');
    console.log('  (R fora, F fora)=residuo sobrevive ao nulo mais forte; (R dentro, F fora)=INCOERENTE com a escada => BUG de construtor, PARE.');
  } else {
    console.log('W (NULO FRACO, declarado como tal) preserva SO as multiplicidades por primo e QUEBRA omega(i) de proposito.');
    console.log('Leitura declarada: este item NAO decide nada sobre o TCG_n. PROIBIDO usar W como evidencia (LT-004).');
  }

  for (const n of NS) {
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ item: itemNum, ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
      state.parouPor = 'teto de tempo de parede'; checkpoint(); continue;
    }
    const base = incidenciaB(n);
    const omegaBase = omegaDe(base.pres, n, base.np);
    const muBase = multiplicidadesDe(base.pres, n, base.np);
    const alvoSwapsBipartido = SWAP_FACTOR * base.inc.length;

    // ---- estimativa de custo com UMA realizacao representativa
    const seed0 = seedsFam[0] + n * 104729;
    const p0 = ensemble === 'W' ? ensembleW(base, seed0) : swapBipartido(base, seed0, alvoSwapsBipartido, restringirProduto);
    const e0 = arestasDisjuncao(masksDe(p0.pres, n, base.np), n);
    const est = estimaWordOps(n, e0, (1 + SEEDS.length) * N_REALIZACOES);
    console.log(`\n[ESTIMATIVA I${itemNum} ${rotulo} n=${n}] |V|=${n} nPrimos=${base.np} incidencias=${base.inc.length} alvoSwapsBipartido=${alvoSwapsBipartido} m(realizacao 0)=${e0.length} W=${est.W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)} (${N_REALIZACOES} realizacoes x 21 contagens)`);
    if (est.wordOpsEstimadas > WORDOPS_CAP) {
      const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ item: itemNum, ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
      checkpoint(); continue;
    }

    const ts = performance.now();
    const realizacoes = [];
    let margensPreservadasTodas = true;
    let multiplicidadesPreservadasWTodas = true;
    let omegaNaoPreservadoWTodas = true;
    let produtoViavelOKTodas = true;
    let radicalMaximoEnsemble = 0;
    let totalRejProd = 0;
    let minSwapsAceitos = Infinity;

    for (let j = 0; j < N_REALIZACOES; j++) {
      const seedReal = seedsFam[j] + n * 104729;
      const gen = ensemble === 'W' ? ensembleW(base, seedReal) : swapBipartido(base, seedReal, alvoSwapsBipartido, restringirProduto);
      const pres = gen.pres;
      const om = omegaDe(pres, n, base.np);
      const mu = multiplicidadesDe(pres, n, base.np);
      const rad = radicaisDe(pres, n, base.np, base.primes);
      // comparacao POSICIONAL, nao de multiconjunto
      const omegaIgualPosicional = om.every((v, i) => v === omegaBase[i]);
      const multIgualPosicional = mu.every((v, k) => v === muBase[k]);
      const radMax = Math.max(...rad);
      radicalMaximoEnsemble = Math.max(radicalMaximoEnsemble, radMax);
      const produtoViavelOK = radMax <= n;
      if (!produtoViavelOK) produtoViavelOKTodas = false;
      if (ensemble === 'W') {
        if (!multIgualPosicional) multiplicidadesPreservadasWTodas = false;
        if (omegaIgualPosicional) omegaNaoPreservadoWTodas = false;
      } else {
        if (!(omegaIgualPosicional && multIgualPosicional)) margensPreservadasTodas = false;
        if (gen.accepted !== undefined) minSwapsAceitos = Math.min(minSwapsAceitos, gen.accepted);
        totalRejProd += gen.trocasRejeitadasPorProduto || 0;
      }
      const edges = arestasDisjuncao(masksDe(pres, n, base.np), n);
      const g = grausDe(n, edges);
      const med = medirContraSwap(n, edges, n * 104729);
      realizacoes.push({
        realizacao: j, seedRealizacao: seedReal,
        swapsAceitosBipartido: gen.accepted === undefined ? null : gen.accepted,
        alvoSwapsBipartido: ensemble === 'W' ? null : alvoSwapsBipartido,
        tentativasBipartido: gen.attempts === undefined ? null : gen.attempts,
        trocasRejeitadasPorProduto: gen.trocasRejeitadasPorProduto === undefined ? null : gen.trocasRejeitadasPorProduto,
        margensPreservadas: omegaIgualPosicional && multIgualPosicional,
        omegaPreservadoPosicional: omegaIgualPosicional,
        multiplicidadesPreservadas: multIgualPosicional,
        produtoViavelOK, radicalMaximo: radMax, cvOmega: cvDe(om), omegaMax: Math.max(...om),
        m: med.m, densidade: med.m / C2(n),
        N3: med.N3, N4: med.N4, N5: med.N5,
        null3Mean: med.null3Mean, null4Mean: med.null4Mean, null5Mean: med.null5Mean,
        null3Median: med.null3Median, null4Median: med.null4Median, null5Median: med.null5Median,
        null3Std: med.null3Std, null4Std: med.null4Std, null5Std: med.null5Std,
        delta3: med.delta3, delta4: med.delta4, delta5: med.delta5,
        delta3Mediana: med.delta3Mediana, delta4Mediana: med.delta4Mediana, delta5Mediana: med.delta5Mediana,
        assimetriaNull3: med.assimetriaNull3, assimetriaNull4: med.assimetriaNull4, assimetriaNull5: med.assimetriaNull5,
        sigmaRelPorSeed4: med.sigmaRelPorSeed4, sigmaRelPorSeed5: med.sigmaRelPorSeed5,
        erroPadraoMediaRel4: med.erroPadraoMediaRel4, erroPadraoMediaRel5: med.erroPadraoMediaRel5,
        minAccepted4: med.minAccepted4, targetAccepted4: med.targetAccepted4,
        grauMedio: g.grauMedio, grauMin: g.grauMin, grauMax: g.grauMax, cvGraus: g.cvGraus, nUniversais: g.nUniversais,
      });
      if ((j + 1) % 5 === 0) console.log(`  ... ${j + 1}/${N_REALIZACOES} realizacoes (${((performance.now() - ts) / 1000).toFixed(1)}s)`);
    }

    // ---- GT4 / GT5 — bloqueiam SO o item a que pertencem
    if (ensemble !== 'W') {
      if (!margensPreservadasTodas) {
        console.log(`  [GT4] ${rotulo} n=${n}: margensPreservadas = FALSE -> ITEM ${itemNum} PARADO nesta escala`);
        state.puladas.push({ item: itemNum, ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, motivo: 'GT4 FALHOU: margensPreservadas = false' });
        state[`item${itemNum}_gt4Falhou`] = true; checkpoint(); continue;
      }
      console.log(`  [GT4] ${rotulo} n=${n}: margensPreservadas = true nas ${N_REALIZACOES} realizacoes (omega POSICIONAL + multiplicidade POSICIONAL) -> PASSOU`);
      console.log(`        swapsAceitosBipartido(min)=${minSwapsAceitos} / alvoSwapsBipartido=${alvoSwapsBipartido}${minSwapsAceitos < alvoSwapsBipartido ? '  << AQUEM DO ALVO' : ''}`);
      if (ensemble === 'F') {
        console.log(`        produtoViavelOK = ${produtoViavelOKTodas} | trocasRejeitadasPorProduto (total nas 20) = ${totalRejProd} | radicalMaximoEnsemble = ${radicalMaximoEnsemble} (n = ${n})`);
        if (!produtoViavelOKTodas) {
          console.log(`  >> produtoViavelOK = FALSE: o construtor esta errado. ITEM ${itemNum} PARADO nesta escala (briefing: PARE o item e diga).`);
          state.puladas.push({ item: itemNum, ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, motivo: 'produtoViavelOK = false — construtor do ensemble F errado' });
          state.item3_produtoViavelFalhou = true; checkpoint(); continue;
        }
      }
    } else {
      console.log(`  [GT5] ${rotulo} n=${n}: multiplicidadesPreservadasW = ${multiplicidadesPreservadasWTodas} | omegaNaoPreservadoW = ${omegaNaoPreservadoWTodas} (esperado true)`);
      if (!multiplicidadesPreservadasWTodas) {
        state.puladas.push({ item: itemNum, ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, motivo: 'GT5 FALHOU: multiplicidadesPreservadasW = false' });
        state.item4_gt5Falhou = true; checkpoint(); continue;
      }
    }

    // ---- estatistica da triagem
    const refTCG = state.referenciaTCG.find(r => r.escala === n);
    const d3 = realizacoes.map(x => x.delta3), d4 = realizacoes.map(x => x.delta4), d5 = realizacoes.map(x => x.delta5);
    const dens = realizacoes.map(x => x.densidade), ms = realizacoes.map(x => x.m);
    const cvg = realizacoes.map(x => x.cvGraus), gmed = realizacoes.map(x => x.grauMedio);
    const rt = (performance.now() - ts) / 1000;

    function faixa(dd, ref) {
      const mu2 = mean(dd), sd = std(dd), mn = Math.min(...dd), mx = Math.max(...dd);
      return {
        medio: mu2, sd, min: mn, max: mx,
        z: sd > 0 && ref !== null && ref !== undefined ? (ref - mu2) / sd : null,
        dentro: ref !== null && ref !== undefined ? (ref >= mn && ref <= mx) : null,
      };
    }
    const f3 = faixa(d3, refTCG.deltaTcgReferencia_3);
    const f4 = faixa(d4, refTCG.deltaTcgReferencia_4);
    const f5 = faixa(d5, refTCG.deltaTcgReferencia_5);

    const densidadeMediaEnsemble = mean(dens);
    const desvioRelDensidade = Math.abs(densidadeMediaEnsemble - refTCG.densidade) / refTCG.densidade;

    const rec = {
      item: itemNum, ensembleTriagem: ensemble, familiaReal: rotulo, nullEnsemble: 'swap',
      escala: n, vertices: n, nRealizacoes: N_REALIZACOES, seeds: SEEDS.length,
      nPrimos: base.np, nIncidencias: base.inc.length,
      alvoSwapsBipartido: ensemble === 'W' ? null : alvoSwapsBipartido,
      swapsAceitosBipartido: ensemble === 'W' ? null : (minSwapsAceitos === Infinity ? null : minSwapsAceitos),
      swapsAceitosAtingiramAlvo: ensemble === 'W' ? null : (minSwapsAceitos >= alvoSwapsBipartido),
      margensPreservadas: ensemble === 'W' ? null : margensPreservadasTodas,
      multiplicidadesPreservadasW: ensemble === 'W' ? multiplicidadesPreservadasWTodas : null,
      omegaNaoPreservadoW: ensemble === 'W' ? omegaNaoPreservadoWTodas : null,
      cvOmegaW: ensemble === 'W' ? mean(realizacoes.map(x => x.cvOmega)) : null,
      cvOmegaWStd: ensemble === 'W' ? std(realizacoes.map(x => x.cvOmega)) : null,
      cvOmegaWMin: ensemble === 'W' ? Math.min(...realizacoes.map(x => x.cvOmega)) : null,
      cvOmegaWMax: ensemble === 'W' ? Math.max(...realizacoes.map(x => x.cvOmega)) : null,
      cvOmegaTCG: refTCG.cvOmegaTCG,
      cvOmegaEnsemble: mean(realizacoes.map(x => x.cvOmega)),
      produtoViavelOK: ensemble === 'F' ? produtoViavelOKTodas : null,
      trocasRejeitadasPorProduto: ensemble === 'W' ? null : totalRejProd,
      radicalMaximoEnsemble, radicalMaximoTCG: refTCG.radicalMaximoTCG,
      // ---- portao de comparabilidade (emitido ANTES de qualquer leitura de delta)
      mMedioEnsemble: mean(ms), mStdEnsemble: std(ms), mMinEnsemble: Math.min(...ms), mMaxEnsemble: Math.max(...ms),
      densidadeMediaEnsemble, densidadeStdEnsemble: std(dens),
      densidadeMinEnsemble: Math.min(...dens), densidadeMaxEnsemble: Math.max(...dens),
      grauMedioEnsemble: mean(gmed), grauMedioStdEnsemble: std(gmed),
      grauMinEnsemble: Math.min(...realizacoes.map(x => x.grauMin)), grauMaxEnsemble: Math.max(...realizacoes.map(x => x.grauMax)),
      cvGrausMedioEnsemble: mean(cvg), cvGrausStdEnsemble: std(cvg),
      nUniversaisMedioEnsemble: mean(realizacoes.map(x => x.nUniversais)),
      nUniversaisMaxEnsemble: Math.max(...realizacoes.map(x => x.nUniversais)),
      // TCG na MESMA tabela
      m: refTCG.m, densidade: refTCG.densidade, grauMedio: refTCG.grauMedio, grauMin: refTCG.grauMin,
      grauMax: refTCG.grauMax, cvGraus: refTCG.cvGraus, nUniversais: refTCG.nUniversais,
      desvioRelDensidade, comparacaoConfundidaComDensidade: desvioRelDensidade > 0.05,
      // ---- estatistica da triagem
      deltaTriagemMedio_3: f3.medio, deltaTriagemStd_3: f3.sd, deltaTriagemMin_3: f3.min, deltaTriagemMax_3: f3.max,
      deltaTriagemMedio_4: f4.medio, deltaTriagemStd_4: f4.sd, deltaTriagemMin_4: f4.min, deltaTriagemMax_4: f4.max,
      deltaTriagemMedio_5: f5.medio, deltaTriagemStd_5: f5.sd, deltaTriagemMin_5: f5.min, deltaTriagemMax_5: f5.max,
      zTriagem_3: f3.z, zTriagem_4: f4.z, zTriagem_5: f5.z,
      tcgDentroDaFaixa_3: f3.dentro, tcgDentroDaFaixa_4: f4.dentro, tcgDentroDaFaixa_5: f5.dentro,
      deltaTcgReferencia_3: refTCG.deltaTcgReferencia_3,
      deltaTcgReferencia_4: refTCG.deltaTcgReferencia_4,
      deltaTcgReferencia_5: refTCG.deltaTcgReferencia_5,
      erroPadraoMediaTriagem_3: f3.sd / Math.sqrt(N_REALIZACOES),
      erroPadraoMediaTriagem_4: f4.sd / Math.sqrt(N_REALIZACOES),
      erroPadraoMediaTriagem_5: f5.sd / Math.sqrt(N_REALIZACOES),
      // sensibilidade declarada ao lado (LT-011 / LOG item 13)
      deltaTriagemMedioMediana_3: mean(realizacoes.map(x => x.delta3Mediana)),
      deltaTriagemMedioMediana_4: mean(realizacoes.map(x => x.delta4Mediana)),
      deltaTriagemMedioMediana_5: mean(realizacoes.map(x => x.delta5Mediana)),
      assimetriaNull3: mean(realizacoes.map(x => x.assimetriaNull3)),
      assimetriaNull4: mean(realizacoes.map(x => x.assimetriaNull4)),
      assimetriaNull5: mean(realizacoes.map(x => x.assimetriaNull5)),
      sigmaRelPorSeed4: mean(realizacoes.map(x => x.sigmaRelPorSeed4)),
      sigmaRelPorSeed5: mean(realizacoes.map(x => x.sigmaRelPorSeed5)),
      minAccepted4: Math.min(...realizacoes.map(x => x.minAccepted4)),
      targetAccepted4: realizacoes[0].targetAccepted4,
      wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt, obrigatoria: true,
      realizacoes,
    };
    state[chaveDados].push(rec);

    console.log(`  PORTAO DE COMPARABILIDADE ${rotulo} n=${n} (ANTES de qualquer leitura de delta):`);
    console.log(`    TCG_n     : m=${refTCG.m} rho=${refTCG.densidade.toFixed(4)} grauMedio=${refTCG.grauMedio.toFixed(2)} [${refTCG.grauMin},${refTCG.grauMax}] cvGraus=${refTCG.cvGraus.toFixed(6)} nUniversais=${refTCG.nUniversais} cvOmega=${fmtn(refTCG.cvOmegaTCG)} radicalMax=${refTCG.radicalMaximoTCG}`);
    console.log(`    ensemble  : m=${rec.mMedioEnsemble.toFixed(1)}+/-${rec.mStdEnsemble.toFixed(1)} rho=${rec.densidadeMediaEnsemble.toFixed(4)}+/-${rec.densidadeStdEnsemble.toFixed(4)} grauMedio=${rec.grauMedioEnsemble.toFixed(2)} [${rec.grauMinEnsemble},${rec.grauMaxEnsemble}] cvGraus=${rec.cvGrausMedioEnsemble.toFixed(6)}+/-${rec.cvGrausStdEnsemble.toFixed(6)} nUniversais=${rec.nUniversaisMedioEnsemble.toFixed(2)} cvOmega=${fmtn(rec.cvOmegaEnsemble)} radicalMaximoEnsemble=${radicalMaximoEnsemble}`);
    console.log(`    desvio relativo de densidade = ${(desvioRelDensidade * 100).toFixed(2)} % -> comparacaoConfundidaComDensidade=${rec.comparacaoConfundidaComDensidade}${rec.comparacaoConfundidaComDensidade ? '  << >5 %: DIZER EM NEGRITO NA NOTA' : ''}`);
    for (const k of [3, 4, 5]) {
      const f = k === 3 ? f3 : (k === 4 ? f4 : f5);
      const ref = refTCG[`deltaTcgReferencia_${k}`];
      console.log(`  [I${itemNum} ${rotulo} n=${n} k=${k}] <dTriagem>=${fmtn(f.medio)}+/-${fmtn(f.sd)} faixa=[${fmtn(f.min)},${fmtn(f.max)}] | delta_${k}(TCG)=${fmtn(ref)} -> zTriagem_${k}=${fmtn(f.z, 3)} tcgDentroDaFaixa_${k}=${f.dentro}`);
    }
    console.log(`  ${rt.toFixed(1)}s${rt > SCALE_CAP_SECONDS ? '  << ACIMA DO GATILHO DE 600s POR ESCALA' : ''}`);
    checkpoint();
  }
}

// ================================================================ main
function main() {
  console.log('=== B-006 :: a triagem LT-012 do TCG_n — randomizar a aritmetica preservando a incidencia (scratch) ===');
  console.log(`node ${process.version}; teto de parede efetivo ${WALL_CAP_SECONDS / 60} min; teto por escala ${WORDOPS_CAP.toExponential(0)} word ops / ${SCALE_CAP_SECONDS}s`);
  console.log('Faixas autorizadas: TCG_n n in {30,40,50,60} (todas ja contaminadas) + ground truth K_10, K_12. NENHUMA faixa nova.\n');

  console.log('--- GROUND TRUTH (§30) — antes de qualquer numero novo ---');
  const gt = groundTruth();
  state.groundTruth = gt;
  checkpoint();
  console.log(`--- GROUND TRUTH: ${gt.status} (${elapsed().toFixed(1)}s) ---`);
  if (gt.status !== 'PASSOU') {
    state.parouPor = 'ground truth bloqueante (GT1/GT2/GT3) FALHOU — nenhum numero novo produzido';
    state.finished = new Date().toISOString();
    state.wallSecondsTotal = elapsed();
    checkpoint();
    console.log(`PARANDO: ${state.parouPor}`);
    console.log(JSON.stringify(gt.items.flatMap(i => i.failures), null, 2));
    return;
  }

  triagem(1, 'R', 'item1_ensembleR');
  console.log('\n=== ITEM 2 — LITERATURA: custo zero de computacao. L-004 por extenso na nota N-005. ===');
  triagem(3, 'F', 'item3_ensembleF');
  triagem(4, 'W', 'item4_ensembleW');

  state.finished = new Date().toISOString();
  state.wallSecondsTotal = elapsed();
  if (!state.parouPor) state.parouPor = 'plano concluido dentro do orcamento';
  checkpoint();

  console.log('\n=== RESUMO ===');
  console.log('-- referencia TCG_n (mesmo caminho de codigo, mesmo null) --');
  for (const r of state.referenciaTCG)
    console.log(`TCG n=${r.escala}\tm=${r.m}\trho=${r.densidade.toFixed(4)}\td3=${fmtn(r.deltaTcgReferencia_3)}\td4=${fmtn(r.deltaTcgReferencia_4)}\td5=${fmtn(r.deltaTcgReferencia_5)}`);
  for (const [itemNum, ens, chave] of [[1, 'R', 'item1_ensembleR'], [3, 'F', 'item3_ensembleF'], [4, 'W', 'item4_ensembleW']]) {
    console.log(`-- item ${itemNum} (ensemble ${ens}) --`);
    for (const r of state[chave]) {
      for (const k of [3, 4, 5]) {
        console.log(`n=${r.escala} k=${k}\t<dT>=${fmtn(r[`deltaTriagemMedio_${k}`])}+/-${fmtn(r[`deltaTriagemStd_${k}`])}\t[${fmtn(r[`deltaTriagemMin_${k}`])},${fmtn(r[`deltaTriagemMax_${k}`])}]\tdTCG=${fmtn(r[`deltaTcgReferencia_${k}`])}\tz=${fmtn(r[`zTriagem_${k}`], 3)}\tdentro=${r[`tcgDentroDaFaixa_${k}`]}`);
      }
    }
  }
  console.log(`\nescalas puladas: ${state.puladas.length}`);
  for (const p of state.puladas) console.log(`  item${p.item} ${p.familiaReal} ${p.escala}: ${p.motivo}`);
  console.log(`\nparede total: ${state.wallSecondsTotal.toFixed(1)}s; parou por: ${state.parouPor}`);
  console.log(`checkpoint: ${CHECKPOINT}`);
}

main();
