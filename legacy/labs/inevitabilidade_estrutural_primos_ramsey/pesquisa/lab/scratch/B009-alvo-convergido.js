/**
 * B009-alvo-convergido.js — SCRATCH (descartavel). Briefing B-009.
 *
 * COPIA de B007-desconfundir-F.js com UMA mudanca de substancia: o LACO DE ALVOS.
 * O construtor (swapBipartido), o null (medirContraSwap / swapNull), o contador de cliques
 * (countK3K4K5Bitset), as familias de seeds e a funcao triagem() sao REUSADOS SEM REESCRITA,
 * exatamente como o B-009 item 1 exige ("Nao reescreva o construtor").
 *
 * Item 0: PORTAO DE LITERATURA (Isaev-McKay, arXiv:2508.18731) — custo ZERO de computacao,
 *         decidido ANTES de rodar este script. Desfecho: NAO COBRE. Por extenso na nota N-008.
 * Item 2: RECONCILIACAO de grauMin(TCG_n) — N-005 §3.1 (8/10/14/16) vs N-006 §5.1 (7/9/11/13),
 *         por RECONTAGEM INTEIRA EXATA, mais uma bateria de convencoes alternativas nomeadas
 *         (vertice 1 dentro/fora, inteiro sem primo nenhum, universais removidos) para dizer
 *         qual das duas notas esta certa E POR QUAL DEFINICAO. Custo ~segundos.
 * Item 1: ALVO DE MISTURA CONVERGIDO do ensemble F em n=60, k in {3,4,5}, nos alvos
 *         fatorAlvo = 500 e 2500, 20 realizacoes por celula, contra o MESMO null pre-registrado.
 *         Cadeia de alvos: 100x (lido do B007-parcial.json, NAO recomputado) -> 500x -> 2500x.
 * Item 1b: o mesmo eixo para o ensemble R. E o ULTIMO da fila: se o teto de parede cortar,
 *         corta-se o R (registrado em `puladas`), nunca seeds, nunca k, nunca o null.
 *
 * CRITERIO DE CONVERGENCIA — PRE-DECLARADO NO BRIEFING B-009 §4, ANTES DE MEDIR:
 *   ALVO DE OPERACAO := o MENOR alvo A da cadeia tal que |driftDeltaEmErrosPadrao_k| < 1
 *   para TODOS os k in {3,4,5} na passagem do alvo ANTERIOR para A.
 * CONVENCAO do denominador (declarada): driftDeltaEmErrosPadrao_k usa
 *   erroPadraoMediaTriagem_k do alvo ANTERIOR — mesma convencao do B007-desconfundir-F.js,
 *   para o numero ser comparavel ao da N-006 §4.2.
 *
 * PAPEIS (LD-005), e eles nao se invertem: a REALIZACAO DO ENSEMBLE e o grafo REAL; o NULL e o
 * swap grau-preservado PRE-REGISTRADO, INALTERADO (medirContraSwap, seeds 1009+7919*i, alvo
 * 20*m aceitos, offset escala*104729). O TCG_n entra so como VALOR DE REFERENCIA.
 *
 * Ground truth (AGENTS.md §30) ANTES de qualquer numero novo:
 *   GT1 countK3K4K5Bitset contra K_10 (120/210/252) e K_12 (220/495/792)          [ABORTA]
 *   GT3 incidenciaReproduzTCG nas 4 escalas + referencia TCG bit-exata vs B004    [ABORTA]
 *   GT2 reproducao BIT-EXATA da celula F, n=60, fatorAlvo=20 contra
 *       B006-parcial.json E B007-parcial.json, pelas TRES variaveis por k
 *       (deltaTriagemMedio_k < 1e-12; deltaTriagemStd_k < 1e-12; zTriagem_k < 1e-9).
 *       R, n=60, fatorAlvo=20 entra como REFORCO declarado (mesma celula ja contaminada,
 *       nenhum seed novo), bloqueante so para a cadeia do R.                      [ABORTA]
 *   GT4 margensPreservadas POSICIONAL em todas as realizacoes, em todos os alvos
 *   (GT5 era do ensemble M do B-007; o M NAO entra neste briefing.)
 *
 * §44 — o gate NAO dispara: nenhum item produz formula fechada nem ajusta parametro.
 *
 * PROIBICOES respeitadas (B-009 §10): null pre-registrado INALTERADO (seeds 1009+7919*i);
 * ZERO seed novo (R e F seguem em 5003+7919*j); NENHUM ensemble novo (M nao entra); NENHUMA
 * invariante nova; NENHUMA escala nova — o eixo e UM SO, o alvo de mistura. Nenhum ajuste de
 * curva e nenhuma extrapolacao em delta_k/zTriagem_k/driftDelta_k. Nenhuma agregacao de k
 * diferentes num numero (LT-010: leitura POR CELULA). A mediana entra so como SENSIBILIDADE
 * declarada, sem substituir o baseline da media (LT-011). Nenhuma faixa proibida: a faixa limpa
 * INT/COMP n in {80,100,120} e o TCG_n com n > 60 continuam INTACTOS e este script nao os abre.
 * Nenhum arquivo em propostas/ e nenhum bloco de criterios.
 *
 * §44 — o gate NAO dispara: nenhum item produz formula fechada nem ajusta parametro.
 *
 * Checkpoint: B009-parcial.json apos CADA (item, ensemble, escala, alvo).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const SCRATCH_DIR = __dirname;
const CHECKPOINT = path.join(SCRATCH_DIR, 'B009-parcial.json');
const B004 = JSON.parse(fs.readFileSync(path.join(SCRATCH_DIR, 'B004-parcial.json'), 'utf8'));
const B006 = JSON.parse(fs.readFileSync(path.join(SCRATCH_DIR, 'B006-parcial.json'), 'utf8'));
const B007 = JSON.parse(fs.readFileSync(path.join(SCRATCH_DIR, 'B007-parcial.json'), 'utf8'));

// ---- protocolo do NULL: pre-registrado, INALTERADO
const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;
// ---- familias de seeds das REALIZACOES
//      R e F: EXATAMENTE 5003+7919*j (e o que torna o braco 20x reproduzivel bit-exato, GT2)
//      M    : 7013+7919*j — diferencas 7013-1009=6004, 7013-3001=4012, 7013-5003=2010,
//             7013-6007=1006; NENHUMA e multiplo de 7919 => nenhum seed colide.
const SEEDS_RF = Array.from({ length: 20 }, (_, j) => 5003 + 7919 * j);
const SEEDS_M = Array.from({ length: 20 }, (_, j) => 7013 + 7919 * j);
const N_REALIZACOES = 20;

const NS = [30, 40, 50, 60];               // so o item 2 (recontagem exata) e o GT usam as 4
const N_ALVO = 60;                         // TODA a medicao nova do item 1/1b e em n=60
const FATOR_LONGO = 100;                   // primeiro elo da cadeia: LIDO do B007-parcial.json
const ALVOS_NOVOS = [500, 2500];           // os dois alvos fixados PELO BRIEFING, antes de rodar
const CADEIA = [100, 500, 2500];           // 100x -> 500x -> 2500x
const ENSEMBLES = ['F', 'R'];              // R e o ULTIMO da fila (item 1b, cortavel)

const WALL_CAP_SECONDS = 1800;             // teto de parede do B-009 §7: 1 800 s (30 min)
const WORDOPS_CAP = 1e9;                   // por escala
const SCALE_CAP_SECONDS = 600;             // aborto por escala (informativo)

const T0 = performance.now();
function elapsed() { return (performance.now() - T0) / 1000; }

// ---------------------------------------------------------------- utilitarios
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
// COPIA LITERAL de B006-triagem-incidencia.js (linha 86)
function median(xs) { const s = [...xs].sort((a, b) => a - b); const n = s.length; if (!n) return null; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
// COPIA LITERAL de B006-triagem-incidencia.js (linha 88)
function skewness(xs) {
  const N = xs.length; if (N < 3) return null;
  const m = mean(xs);
  const m2 = xs.reduce((a, b) => a + (b - m) ** 2, 0) / N;
  const m3 = xs.reduce((a, b) => a + (b - m) ** 3, 0) / N;
  return m2 > 0 ? m3 / Math.pow(m2, 1.5) : 0;
}
// COPIA LITERAL de B006-triagem-incidencia.js (linha 96)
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
// COPIA LITERAL de B006-triagem-incidencia.js (linha 118)
function rowsFromEdges(n, edges) {
  const W = (n >> 5) + 1;
  const rows = []; for (let i = 0; i < n; i++) rows.push(new Uint32Array(W));
  for (const [a, b] of edges) {
    rows[a][b >> 5] |= (1 << (b & 31));
    rows[b][a >> 5] |= (1 << (a & 31));
  }
  return { rows, W };
}

/** countK3K4K5Bitset — COPIA LITERAL de B006-triagem-incidencia.js (linha 132). */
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
// COPIA LITERAL de B006-triagem-incidencia.js (linha 198)
function tcgEdges(n) {
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) edges.push([i - 1, j - 1]);
  return edges;
}
// COPIA LITERAL de B006-triagem-incidencia.js (linha 204)
function primosDistintos(x) {
  const ps = []; let m = x;
  for (let d = 2; d * d <= m; d++) if (m % d === 0) { ps.push(d); while (m % d === 0) m /= d; }
  if (m > 1) ps.push(m);
  return ps;
}
// COPIA LITERAL de B006-triagem-incidencia.js (linha 211) — terceiro cruzamento do GT3
function coprimeEdgesPorGcd(vals) {
  const edges = [];
  for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (gcd(vals[i], vals[j]) === 1) edges.push([i, j]);
  return edges;
}

// ------------------------------------------------ null: double-edge swap grau-preservado
// COPIA LITERAL de B006-triagem-incidencia.js (linha 219). NADA alterado.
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
// COPIA LITERAL de B006-triagem-incidencia.js (linha 244)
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
// COPIA LITERAL de B006-triagem-incidencia.js (linha 261). NADA alterado.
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

// COPIA LITERAL de B006-triagem-incidencia.js (linha 305)
function estimaWordOps(nv, edges, nRealizacoes) {
  const W = (nv >> 5) + 1;
  const { rows } = rowsFromEdges(nv, edges);
  const c = countK3K4K5Bitset(rows, nv, W);
  return { wordOpsEstimadas: Math.round((edges.length + c.T + c.K4) * W * nRealizacoes), K3: c.T, K4: c.K4, K5: c.K5, W };
}

// COPIA LITERAL de B006-triagem-incidencia.js (linha 313)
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

// COPIA LITERAL de B006-triagem-incidencia.js (linha 343)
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
 * fracIncidenciasMudadas — deslocamento da cadeia (item 1), por comparacao POSICIONAL da
 * matriz pres da realizacao contra base.pres. nIncidenciasMudadas = numero de incidencias
 * (i,p) DE B(n) que NAO estao presentes na realizacao (contagem ABSOLUTA);
 * nIncidenciasTotal = numero de incidencias de B(n). Nao e comparacao de multiconjunto.
 */
function deslocamentoPosicional(base, pres) {
  let mudadas = 0;
  for (const [i, k] of base.inc) if (!pres[i][k]) mudadas++;
  return { nIncidenciasMudadas: mudadas, nIncidenciasTotal: base.inc.length, fracIncidenciasMudadas: mudadas / base.inc.length };
}

/**
 * swapBipartido — double-edge swap BIPARTIDO preservando AS DUAS margens de B(n).
 * COPIA de B006-triagem-incidencia.js (linha 383) com UM parametro novo, e a sequencia de
 * chamadas de rand() e IDENTICA a do B-006 quando restringirUniversais = false
 * (nenhuma chamada de rand() nova em nenhum ramo) — e o que torna o GT2 bit-exato possivel.
 *
 * restringirProduto = true  => ensemble F (rejeita troca que faca o produto dos primos de
 *                              qualquer vertice EXCEDER n).
 * restringirUniversais=true => ensemble M (rejeita troca que ALTERE nUniversais do estado
 *                              corrente). Um vertice e universal <=> TODO primo que ele carrega
 *                              tem multiplicidade 1 na sua coluna; o vertice sem primo nenhum e
 *                              universal por vacuidade. As multiplicidades de coluna sao
 *                              INVARIANTES do swap bipartido, logo o conjunto de colunas
 *                              "singleton" e fixo e nUniversais se mantem incrementalmente:
 *                              cntNaoSingleton[i] = #{primos de i em coluna de multiplicidade >1},
 *                              universal <=> cntNaoSingleton[i] == 0. Cada troca mexe em
 *                              exatamente duas linhas e duas colunas.
 */
function swapBipartido(base, seed, targetAccepted, restringirProduto, restringirUniversais) {
  const { n, np, primes } = base;
  const pres = base.pres.map(r => Uint8Array.from(r));
  const inc = base.inc.map(e => [e[0], e[1]]);
  const prod = radicaisDe(pres, n, np, primes);
  const rand = mulberry32(seed);
  const M = inc.length;
  const cap = targetAccepted * 3000;
  let acc = 0, att = 0, rejProd = 0, rejUniv = 0;

  // --- estado incremental dos universais (usado so quando restringirUniversais = true)
  const mu = multiplicidadesDe(pres, n, np);
  const naoSingleton = mu.map(v => (v > 1 ? 1 : 0));
  const cntNS = new Int32Array(n);
  for (let i = 0; i < n; i++) { let c = 0; for (let k = 0; k < np; k++) if (pres[i][k] && naoSingleton[k]) c++; cntNS[i] = c; }
  let nUniv = 0; for (let i = 0; i < n; i++) if (cntNS[i] === 0) nUniv++;
  const nUniversaisInicial = nUniv;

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
    // d = variacao de cntNS[i] (i perde p, ganha q); cntNS[j] varia por -d (j perde q, ganha p)
    const d = naoSingleton[q] - naoSingleton[p];
    if (restringirUniversais && d !== 0) {
      const antes = (cntNS[i] === 0 ? 1 : 0) + (cntNS[j] === 0 ? 1 : 0);
      const depois = ((cntNS[i] + d) === 0 ? 1 : 0) + ((cntNS[j] - d) === 0 ? 1 : 0);
      if (antes !== depois) { rejUniv++; continue; }
    }
    pres[i][p] = 0; pres[i][q] = 1; pres[j][q] = 0; pres[j][p] = 1;
    prod[i] = prodI; prod[j] = prodJ;
    if (d !== 0) {
      const antes = (cntNS[i] === 0 ? 1 : 0) + (cntNS[j] === 0 ? 1 : 0);
      cntNS[i] += d; cntNS[j] -= d;
      const depois = (cntNS[i] === 0 ? 1 : 0) + (cntNS[j] === 0 ? 1 : 0);
      nUniv += depois - antes;
    }
    inc[a] = [i, q]; inc[b] = [j, p];
    acc++;
  }
  return {
    pres, prod, accepted: acc, attempts: att,
    trocasRejeitadasPorProduto: rejProd,
    trocasRejeitadasPorUniversais: rejUniv,
    nUniversaisIncremental: nUniv, nUniversaisInicial,
  };
}

// ================================================================ estado / checkpoint
const state = {
  briefing: 'B-009',
  script: 'pesquisa/lab/scratch/B009-alvo-convergido.js',
  started: new Date().toISOString(),
  node: process.version,
  nullEnsemble: 'swap',
  seedsFormulaNull: '1009 + 7919*i, i=0..19 (mais offset escala*104729) — PRE-REGISTRADO, INALTERADO',
  seedsFormulaRealizacaoRF: '5003 + 7919*j, j=0..19 (mais offset escala*104729) — ensembles R e F, EXATAMENTE os do B-006, nos DOIS alvos',
  seedsFormulaRealizacaoM: '(nao usada neste briefing — o ensemble M NAO entra no B-009)',
  swapFactorBaseline: SWAP_FACTOR,
  fatorLongo: FATOR_LONGO,
  cadeiaDeAlvos: CADEIA,
  escalaDaMedicaoNova: N_ALVO,
  criterioDeConvergenciaPreDeclarado:
    'ALVO DE OPERACAO := o MENOR alvo A da cadeia 100x->500x->2500x tal que '
    + '|driftDeltaEmErrosPadrao_k| < 1 para TODOS os k in {3,4,5} na passagem do alvo ANTERIOR para A. '
    + 'Pre-declarado no briefing B-009 §4, antes de qualquer medida. Se nenhum dos dois satisfizer, '
    + 'declara-se "nao convergiu em 2500x" e reporta-se a sequencia inteira, SEM extrapolar e SEM ajustar curva.',
  convencaoDriftEmErrosPadrao:
    'driftDelta_k = deltaTriagemMedio_k(alvo A) - deltaTriagemMedio_k(alvo ANTERIOR) (uma DIFERENCA, nao razao). '
    + 'driftDeltaEmErrosPadrao_k = driftDelta_k / erroPadraoMediaTriagem_k(alvo ANTERIOR), '
    + 'com erroPadraoMediaTriagem_k = deltaTriagemStd_k / sqrt(20). '
    + 'Denominador do alvo ANTERIOR: MESMA convencao do B007-desconfundir-F.js, para o numero ser '
    + 'diretamente comparavel ao da N-006 §4.2.',
  item0_literatura: null,
  item2_recontagemGrauMin: null,
  cadeiaDrift: [],
  alvoDeOperacao: null,
  observacaoMediana: 'null_kMedian / delta_kMediana / assimetriaNull_k sao SENSIBILIDADE DECLARADA reportada ao lado. O baseline pre-registrado continua sendo delta_k = N_k/<N_k(null)> pela MEDIA.',
  observacaoPapeis: 'LD-005: uma REALIZACAO DO ENSEMBLE e o grafo REAL; o NULL e o swap grau-preservado pre-registrado sobre esse grafo real. O TCG_n e VALOR DE REFERENCIA.',
  groundTruth: null,
  referenciaTCG: [],
  triagens: [],              // um registro por (ensemble, escala, alvo)
  item1_deslocamento: [],    // fracIncidenciasMudadas por (ensemble, escala, alvo)
  item1_drift: [],           // driftDelta_k por (ensemble, escala)
  item3_literatura: '(campo herdado do B-007; no B-009 a literatura e o item 0 e esta em state.item0_literatura)',
  puladas: [],
  finished: null,
  wallSecondsTotal: null,
  parouPor: null,
};
function checkpoint() { fs.writeFileSync(CHECKPOINT, JSON.stringify(state, null, 2)); }

function b004rec(familia, escala) {
  return B004.item3_familias.find(r => r.familiaReal === familia && r.escala === escala) || null;
}
function b006rec(ensemble, escala) {
  const chave = ensemble === 'R' ? 'item1_ensembleR' : 'item3_ensembleF';
  return B006[chave].find(r => r.escala === escala) || null;
}
/** b007rec — celula (ensemble, escala, fatorAlvo) do checkpoint do B-007. */
function b007rec(ensemble, escala, fatorAlvo) {
  return B007.triagens.find(r => r.ensembleTriagem === ensemble && r.escala === escala && r.fatorAlvo === fatorAlvo) || null;
}

// ================================================================ ITEM 2 (B-009 §6)
/**
 * item2Recontagem — RECONTAGEM INTEIRA EXATA de grauMin/grauMax/cvGraus/nUniversais/densidade
 * do TCG_n REAL, para n in {30,40,50,60}, e comparacao contra as DUAS notas que discordam:
 *   N-005 §3.1: grauMin = 8/10/14/16
 *   N-006 §5.1: grauMin = 7/9/11/13
 * Alem do valor canonico, avalia uma bateria de CONVENCOES ALTERNATIVAS NOMEADAS, para dizer
 * nao so QUAL nota esta certa mas POR QUAL DEFINICAO a outra poderia ter surgido.
 * Nenhuma dessas convencoes altera o objeto do lab — sao sondas de reconciliacao.
 */
function item2Recontagem() {
  const linhas = [];
  for (const n of NS) {
    const edges = tcgEdges(n);                       // vertices 0..n-1 <-> inteiros 1..n
    const g = grausDe(n, edges);
    const grausOrd = [...g.graus];
    // vertice de grau minimo, reportado pelo INTEIRO que ele representa (indice+1)
    const argMin = grausOrd.indexOf(g.grauMin) + 1;

    // ---- convencoes alternativas (todas por contagem inteira exata)
    // (A) canonica: {1..n}, aresta <=> gcd = 1. E a do lab.
    // (B) sem o vertice 1: {2..n}, arestas so entre eles.
    const vB = []; for (let i = 2; i <= n; i++) vB.push(i);
    const eB = []; for (let a = 0; a < vB.length; a++) for (let b = a + 1; b < vB.length; b++) if (gcd(vB[a], vB[b]) === 1) eB.push([a, b]);
    const gB = grausDe(vB.length, eB);
    // (C) {1..n} com os UNIVERSAIS removidos (grau n-1 no grafo canonico)
    const univ = g.graus.map((d, i) => (d === n - 1 ? i + 1 : 0)).filter(x => x > 0);
    const vC = []; for (let i = 1; i <= n; i++) if (!univ.includes(i)) vC.push(i);
    const eC = []; for (let a = 0; a < vC.length; a++) for (let b = a + 1; b < vC.length; b++) if (gcd(vC[a], vC[b]) === 1) eC.push([a, b]);
    const gC = grausDe(vC.length, eC);
    // (D) {0..n-1}: o "inteiro sem primo nenhum" vira 0, e gcd(0,j)=j
    const vD = []; for (let i = 0; i <= n - 1; i++) vD.push(i);
    const eD = []; for (let a = 0; a < vD.length; a++) for (let b = a + 1; b < vD.length; b++) if (gcd(vD[a], vD[b]) === 1) eD.push([a, b]);
    const gD = grausDe(vD.length, eD);

    linhas.push({
      escala: n, vertices: n, m: edges.length, densidade: edges.length / C2(n),
      grauMedio: g.grauMedio, grauMin: g.grauMin, grauMax: g.grauMax,
      cvGraus: g.cvGraus, nUniversais: g.nUniversais,
      inteiroDeGrauMinimo: argMin,
      inteirosUniversais: univ,
      grauMin_N005: { 30: 8, 40: 10, 50: 14, 60: 16 }[n],
      grauMin_N006: { 30: 7, 40: 9, 50: 11, 60: 13 }[n],
      convencoes: {
        A_canonica_1aN: g.grauMin,
        B_sem_vertice_1: gB.grauMin,
        C_sem_universais: gC.grauMin,
        D_0aNmenos1: gD.grauMin,
      },
    });
  }
  const bateN005 = linhas.every(r => r.grauMin === r.grauMin_N005);
  const bateN006 = linhas.every(r => r.grauMin === r.grauMin_N006);
  // qual convencao (se alguma) reproduz 7/9/11/13 em 4/4
  const convNomes = ['A_canonica_1aN', 'B_sem_vertice_1', 'C_sem_universais', 'D_0aNmenos1'];
  const convQueDaN006 = convNomes.filter(c => linhas.every(r => r.convencoes[c] === r.grauMin_N006));
  const convQueDaN005 = convNomes.filter(c => linhas.every(r => r.convencoes[c] === r.grauMin_N005));

  const rec = {
    item: 'item2', desc: 'reconciliacao de grauMin(TCG_n) por recontagem INTEIRA EXATA, n in {30,40,50,60}',
    linhas,
    notaCorreta: bateN005 ? 'N-005' : (bateN006 ? 'N-006' : 'NENHUMA das duas'),
    reproduzN005em4de4: bateN005, reproduzN006em4de4: bateN006,
    convencoesQueReproduzemN005: convQueDaN005,
    convencoesQueReproduzemN006: convQueDaN006,
  };
  state.item2_recontagemGrauMin = rec;

  console.log('\n=== ITEM 2 — RECONCILIACAO DE grauMin(TCG_n) (recontagem inteira exata) ===');
  for (const r of linhas) {
    console.log(`  n=${r.escala}: m=${r.m} densidade=${r.densidade.toFixed(6)} grauMedio=${r.grauMedio.toFixed(2)} grauMin=${r.grauMin} (inteiro ${r.inteiroDeGrauMinimo}) grauMax=${r.grauMax} cvGraus=${r.cvGraus.toFixed(6)} nUniversais=${r.nUniversais}`);
    console.log(`         N-005 diz ${r.grauMin_N005} | N-006 diz ${r.grauMin_N006} | convencoes: A(1..n)=${r.convencoes.A_canonica_1aN} B(sem v1)=${r.convencoes.B_sem_vertice_1} C(sem universais)=${r.convencoes.C_sem_universais} D(0..n-1)=${r.convencoes.D_0aNmenos1}`);
    console.log(`         universais = {${r.inteirosUniversais.join(',')}}`);
  }
  console.log(`  >> NOTA CORRETA: ${rec.notaCorreta} (bate N-005 em 4/4 = ${bateN005}; bate N-006 em 4/4 = ${bateN006})`);
  console.log(`  >> convencoes que reproduzem N-005: [${convQueDaN005.join(', ') || 'nenhuma'}] | que reproduzem N-006: [${convQueDaN006.join(', ') || 'nenhuma'}]`);
  checkpoint();
  return rec;
}

// ================================================================ GROUND TRUTH (GT1 + GT3)
function groundTruthInicial() {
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
    id: 'GT1', desc: 'countK3K4K5Bitset (copia literal de B006-triagem-incidencia.js linha 132) contra K_10 (120/210/252) e K_12 (220/495/792)',
    criterioPASS: 'igualdade INTEIRA EXATA nas 6 contagens (K3,K4,K5 de K_10 e K_12)',
    status: gt1fail.length ? 'FALHOU' : 'PASSOU', failures: gt1fail, detail: gt1detail, bloqueante: true,
  });

  // ---- GT3 parte (a): incidenciaReproduzTCG nas 4 escalas
  const gt3fail = []; const gt3detail = [];
  for (const n of NS) {
    const base = incidenciaB(n);
    const masks = masksDe(base.pres, n, base.np);
    const eInc = arestasDisjuncao(masks, n);
    const eTcg = tcgEdges(n);
    const vals = Array.from({ length: n }, (_, t) => t + 1);
    const eGcd = coprimeEdgesPorGcd(vals);
    const incidenciaReproduzTCG = arestasIguais(eInc, eTcg);
    const terceiroCruzamentoOK = arestasIguais(eInc, eGcd);
    const mu = multiplicidadesDe(base.pres, n, base.np);
    const muTeorica = base.primes.map(p => Math.floor(n / p));
    const margemColunaExata = mu.every((v, k) => v === muTeorica[k]);
    const ok = incidenciaReproduzTCG && terceiroCruzamentoOK && margemColunaExata;
    if (!ok) gt3fail.push(`n=${n}: incidenciaReproduzTCG=${incidenciaReproduzTCG} terceiro=${terceiroCruzamentoOK} floor=${margemColunaExata} (mIncidencia=${eInc.length} mTcg=${eTcg.length})`);
    console.log(`  [GT3a] n=${n}: mIncidencia=${eInc.length} mTcg=${eTcg.length} mGcd=${eGcd.length} nPrimos=${base.np} incidencias=${base.inc.length} -> incidenciaReproduzTCG=${incidenciaReproduzTCG} (3o cruzamento=${terceiroCruzamentoOK}, floor(n/p) exato=${margemColunaExata})`);
    gt3detail.push({
      escala: n, mIncidencia: eInc.length, mTcg: eTcg.length, mGcd: eGcd.length,
      nPrimos: base.np, nIncidencias: base.inc.length,
      incidenciaReproduzTCG, terceiroCruzamentoOK, margemColunaExata,
      multiplicidades: mu, multiplicidadesTeoricas: muTeorica,
      colunasSingleton: mu.filter(v => v === 1).length,
      primosSingleton: base.primes.filter((p, k) => mu[k] === 1),
      omegaMax: Math.max(...omegaDe(base.pres, n, base.np)),
      radicalMaximoTCG: Math.max(...radicaisDe(base.pres, n, base.np, base.primes)),
    });
  }

  // ---- GT3 parte (b): referencia TCG bit-exata vs B004-parcial.json
  const gt3bfail = []; const gt3bdetail = [];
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
    const bloqueante = (n === 60);
    if (bloqueante && !(ok3 && ok4 && ok5)) gt3bfail.push(`TCG ${n} nao reproduz B004`);
    gt3bdetail.push({
      familia: 'TCG', escala: n, bloqueante,
      N3_repro: r.N3, N3_B004: ref && ref.N3, N4_repro: r.N4, N4_B004: ref && ref.N4, N5_repro: r.N5, N5_B004: ref && ref.N5,
      delta3_repro: r.delta3, delta3_B004: ref && ref.delta3,
      delta4_repro: r.delta4, delta4_B004: ref && ref.delta4,
      delta5_repro: r.delta5, delta5_B004: ref && ref.delta5,
      null3Mean_repro: r.null3Mean, null3Mean_B004: ref && ref.null3Mean,
      null4Mean_repro: r.null4Mean, null4Mean_B004: ref && ref.null4Mean,
      null5Mean_repro: r.null5Mean, null5Mean_B004: ref && ref.null5Mean,
      reproduzB004_delta3: ok3, reproduzB004_delta4: ok4, reproduzB004_delta5: ok5,
    });
    console.log(`  [GT3b${bloqueante ? '*' : ' '}] TCG ${n}: d3=${fmtn(r.delta3, 14)} (B004 ${fmtn(ref && ref.delta3, 14)}) d4=${fmtn(r.delta4, 14)} d5=${fmtn(r.delta5, 14)} N=(${r.N3},${r.N4},${r.N5}) -> ${ok3 && ok4 && ok5 ? 'BIT-EXATO' : 'DIVERGE'}`);
  }
  items.push({
    id: 'GT3', desc: 'incidenciaReproduzTCG nas 4 escalas (aresta por aresta, 3 cruzamentos) + referencia TCG_n bit-exata contra B004-parcial.json',
    criterioPASS: '(a) por escala: mIncidencia==mTcg, lista ORDENADA identica posicao por posicao, identica ao caminho independente coprimeEdgesPorGcd, e margem de coluna == floor(n/p) exato. (b) TCG n=60 (bloqueante): |delta_k(repro)-delta_k(B004)|<1e-12 E N_k por igualdade INTEIRA EXATA E |null_kMean(repro)-null_kMean(B004)|<1e-9, em k=3,4,5.',
    status: (gt3fail.length || gt3bfail.length) ? 'FALHOU' : 'PASSOU',
    failures: [...gt3fail, ...gt3bfail], detail: { incidencia: gt3detail, referenciaTCG: gt3bdetail }, bloqueante: true,
  });

  const bloqueantes = items.filter(i => i.bloqueante);
  return {
    status: bloqueantes.every(i => i.status === 'PASSOU') ? 'PASSOU' : 'FALHOU',
    items,
    nota: 'GT2 (reproducao bit-exata de R e F do B-006) e avaliado depois do braco 20x de R e F, e ABORTA o script se n=60 falhar — nenhum numero de M nem do braco longo e lido antes disso. GT4 e verificado dentro de cada triagem. GT5 e do item 2.',
  };
}

// ================================================================ o corpo comum da triagem
/**
 * triagem — roda UM ensemble (R, F ou M) em UMA escala, com UM alvo de swaps bipartidos.
 * PAPEIS: a realizacao do ensemble e o grafo REAL; o null e medirContraSwap (INALTERADO).
 */
function triagem(ensemble, n, fatorAlvo) {
  const rotulo = { R: 'incidenciaR', F: 'incidenciaF', M: 'incidenciaM' }[ensemble];
  const seedsFam = ensemble === 'M' ? SEEDS_M : SEEDS_RF;
  const restringirProduto = (ensemble === 'F');
  const restringirUniversais = (ensemble === 'M');
  const alvoRotulo = `${fatorAlvo}x`;

  if (elapsed() > WALL_CAP_SECONDS) {
    state.puladas.push({ ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, alvo: alvoRotulo, motivo: `teto de parede (${elapsed().toFixed(0)}s)` });
    state.parouPor = 'teto de tempo de parede'; checkpoint(); return null;
  }

  const base = incidenciaB(n);
  const omegaBase = omegaDe(base.pres, n, base.np);
  const muBase = multiplicidadesDe(base.pres, n, base.np);
  const alvoSwapsBipartido = fatorAlvo * base.inc.length;
  const refTCG = state.referenciaTCG.find(r => r.escala === n);

  // ---- estimativa de custo com UMA realizacao representativa
  const seed0 = seedsFam[0] + n * 104729;
  const p0 = swapBipartido(base, seed0, alvoSwapsBipartido, restringirProduto, restringirUniversais);
  const e0 = arestasDisjuncao(masksDe(p0.pres, n, base.np), n);
  const est = estimaWordOps(n, e0, (1 + SEEDS.length) * N_REALIZACOES);
  console.log(`\n[ESTIMATIVA ${rotulo} n=${n} alvo=${alvoRotulo}] |V|=${n} nPrimos=${base.np} incidencias=${base.inc.length} alvoSwapsBipartido=${alvoSwapsBipartido} m(realizacao 0)=${e0.length} W=${est.W} K3=${est.K3} K4=${est.K4} -> wordOpsEstimadas=${est.wordOpsEstimadas.toExponential(3)}`);
  if (est.wordOpsEstimadas > WORDOPS_CAP) {
    const motivo = `wordOpsEstimadas ${est.wordOpsEstimadas.toExponential(3)} > teto 1e9/escala`;
    console.log(`  >> PULADA: ${motivo}`);
    state.puladas.push({ ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, alvo: alvoRotulo, motivo, wordOpsEstimadas: est.wordOpsEstimadas });
    checkpoint(); return null;
  }

  const ts = performance.now();
  const realizacoes = [];
  let margensPreservadasTodas = true;
  let produtoViavelOKTodas = true;
  let nUniversaisCasadoTodas = true;
  let radicalMaximoEnsemble = 0;
  let totalRejProd = 0, totalRejUniv = 0;
  let minSwapsAceitos = Infinity;

  for (let j = 0; j < N_REALIZACOES; j++) {
    const seedReal = seedsFam[j] + n * 104729;
    const gen = swapBipartido(base, seedReal, alvoSwapsBipartido, restringirProduto, restringirUniversais);
    const pres = gen.pres;
    const om = omegaDe(pres, n, base.np);
    const mu = multiplicidadesDe(pres, n, base.np);
    const rad = radicaisDe(pres, n, base.np, base.primes);
    const omegaIgualPosicional = om.every((v, i) => v === omegaBase[i]);
    const multIgualPosicional = mu.every((v, k) => v === muBase[k]);
    const radMax = Math.max(...rad);
    radicalMaximoEnsemble = Math.max(radicalMaximoEnsemble, radMax);
    const produtoViavelOK = radMax <= n;
    if (!produtoViavelOK) produtoViavelOKTodas = false;
    if (!(omegaIgualPosicional && multIgualPosicional)) margensPreservadasTodas = false;
    minSwapsAceitos = Math.min(minSwapsAceitos, gen.accepted);
    totalRejProd += gen.trocasRejeitadasPorProduto;
    totalRejUniv += gen.trocasRejeitadasPorUniversais;

    const desl = deslocamentoPosicional(base, pres);
    const edges = arestasDisjuncao(masksDe(pres, n, base.np), n);
    const g = grausDe(n, edges);
    // nUniversaisCasado e conferido no GRAFO (grau n-1), nao no contador incremental (LT-014)
    const nUniversaisCasado = (g.nUniversais === refTCG.nUniversais);
    if (!nUniversaisCasado) nUniversaisCasadoTodas = false;
    const med = medirContraSwap(n, edges, n * 104729);
    realizacoes.push({
      realizacao: j, seedRealizacao: seedReal,
      swapsAceitosBipartido: gen.accepted, alvoSwapsBipartido,
      tentativasBipartido: gen.attempts,
      trocasRejeitadasPorProduto: gen.trocasRejeitadasPorProduto,
      trocasRejeitadasPorUniversais: gen.trocasRejeitadasPorUniversais,
      nUniversaisIncremental: gen.nUniversaisIncremental,
      margensPreservadas: omegaIgualPosicional && multIgualPosicional,
      omegaPreservadoPosicional: omegaIgualPosicional,
      multiplicidadesPreservadas: multIgualPosicional,
      produtoViavelOK, radicalMaximo: radMax, cvOmega: cvDe(om), omegaMax: Math.max(...om),
      fracIncidenciasMudadas: desl.fracIncidenciasMudadas,
      nIncidenciasMudadas: desl.nIncidenciasMudadas,
      nIncidenciasTotal: desl.nIncidenciasTotal,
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
      nUniversaisCasado,
    });
    if ((j + 1) % 5 === 0) console.log(`  ... ${j + 1}/${N_REALIZACOES} realizacoes (${((performance.now() - ts) / 1000).toFixed(1)}s)`);
  }

  // ---- GT4 — bloqueia SO esta celula
  if (!margensPreservadasTodas) {
    console.log(`  [GT4] ${rotulo} n=${n} alvo=${alvoRotulo}: margensPreservadas = FALSE -> CELULA PARADA`);
    state.puladas.push({ ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, alvo: alvoRotulo, motivo: 'GT4 FALHOU: margensPreservadas = false' });
    checkpoint(); return null;
  }
  console.log(`  [GT4] ${rotulo} n=${n} alvo=${alvoRotulo}: margensPreservadas = true nas ${N_REALIZACOES} realizacoes (omega POSICIONAL + multiplicidade POSICIONAL) -> PASSOU`);
  console.log(`        swapsAceitosBipartido(min)=${minSwapsAceitos} / alvoSwapsBipartido=${alvoSwapsBipartido}${minSwapsAceitos < alvoSwapsBipartido ? '  << AQUEM DO ALVO' : ''}`);

  // ---- GT5 — especifico do ensemble M; PARA o item se qualquer condicao falhar
  const viabilidadeNaoRestauradaM = ensemble === 'M' ? (radicalMaximoEnsemble > n) : null;
  if (ensemble === 'M') {
    console.log(`  [GT5] ${rotulo} n=${n} alvo=${alvoRotulo}: nUniversaisCasadoM = ${nUniversaisCasadoTodas} (${realizacoes.filter(x => x.nUniversaisCasado).length}/${N_REALIZACOES}; nUniversais(TCG)=${refTCG.nUniversais})`);
    console.log(`        radicalMaximoEnsemble = ${radicalMaximoEnsemble} (n=${n}, radicalMaximoTCG=${refTCG.radicalMaximoTCG}) -> viabilidadeNaoRestauradaM = ${viabilidadeNaoRestauradaM}`);
    console.log(`        trocasRejeitadasPorUniversais (total nas ${N_REALIZACOES}) = ${totalRejUniv} | por troca aceita = ${(totalRejUniv / (N_REALIZACOES * alvoSwapsBipartido)).toFixed(4)}`);
    if (!nUniversaisCasadoTodas || !viabilidadeNaoRestauradaM) {
      console.log(`  >> GT5 FALHOU (nUniversaisCasadoM=${nUniversaisCasadoTodas}, viabilidadeNaoRestauradaM=${viabilidadeNaoRestauradaM}). Briefing: PARE O ITEM 2 E DIGA.`);
      state.puladas.push({ ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, alvo: alvoRotulo, motivo: `GT5 FALHOU: nUniversaisCasadoM=${nUniversaisCasadoTodas} viabilidadeNaoRestauradaM=${viabilidadeNaoRestauradaM}` });
      state.item2_gt5Falhou = true; checkpoint(); return null;
    }
  }
  if (ensemble === 'F') {
    console.log(`        produtoViavelOK = ${produtoViavelOKTodas} | trocasRejeitadasPorProduto (total nas ${N_REALIZACOES}) = ${totalRejProd} | radicalMaximoEnsemble = ${radicalMaximoEnsemble} (n=${n})`);
    if (!produtoViavelOKTodas) {
      state.puladas.push({ ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, alvo: alvoRotulo, motivo: 'produtoViavelOK = false — construtor do ensemble F errado' });
      checkpoint(); return null;
    }
  }

  // ---- estatistica da triagem
  const d3 = realizacoes.map(x => x.delta3), d4 = realizacoes.map(x => x.delta4), d5 = realizacoes.map(x => x.delta5);
  const dens = realizacoes.map(x => x.densidade), ms = realizacoes.map(x => x.m);
  const cvg = realizacoes.map(x => x.cvGraus), gmed = realizacoes.map(x => x.grauMedio);
  const fim = realizacoes.map(x => x.fracIncidenciasMudadas);
  const nim = realizacoes.map(x => x.nIncidenciasMudadas);
  const rt = (performance.now() - ts) / 1000;

  function faixa(dd, ref) {
    const mu2 = mean(dd), sd = std(dd), mn = Math.min(...dd), mx = Math.max(...dd);
    return { medio: mu2, sd, min: mn, max: mx, z: sd > 0 && ref !== null && ref !== undefined ? (ref - mu2) / sd : null, dentro: ref !== null && ref !== undefined ? (ref >= mn && ref <= mx) : null };
  }
  const f3 = faixa(d3, refTCG.deltaTcgReferencia_3);
  const f4 = faixa(d4, refTCG.deltaTcgReferencia_4);
  const f5 = faixa(d5, refTCG.deltaTcgReferencia_5);

  const densidadeMediaEnsemble = mean(dens);
  const desvioRelDensidade = Math.abs(densidadeMediaEnsemble - refTCG.densidade) / refTCG.densidade;

  const rec = {
    ensembleTriagem: ensemble, familiaReal: rotulo, nullEnsemble: 'swap',
    escala: n, vertices: n, alvo: alvoRotulo, fatorAlvo,
    nRealizacoes: N_REALIZACOES, seeds: SEEDS.length,
    nPrimos: base.np, nIncidencias: base.inc.length,
    alvoSwapsBipartido, alvoLongo: fatorAlvo === FATOR_LONGO ? alvoSwapsBipartido : null,
    swapsAceitosBipartido: minSwapsAceitos === Infinity ? null : minSwapsAceitos,
    swapsAceitosAtingiramAlvo: minSwapsAceitos >= alvoSwapsBipartido,
    margensPreservadas: margensPreservadasTodas,
    // ---- item 1: deslocamento
    fracIncidenciasMudadas: mean(fim), fracIncidenciasMudadasStd: std(fim),
    fracIncidenciasMudadasMin: Math.min(...fim), fracIncidenciasMudadasMax: Math.max(...fim),
    nIncidenciasMudadas: mean(nim), nIncidenciasMudadasStd: std(nim),
    nIncidenciasMudadasMin: Math.min(...nim), nIncidenciasMudadasMax: Math.max(...nim),
    nIncidenciasTotal: base.inc.length,
    // ---- restricoes
    produtoViavelOK: produtoViavelOKTodas,
    trocasRejeitadasPorProduto: totalRejProd,
    trocasRejeitadasPorUniversais: totalRejUniv,
    rejeicoesPorTrocaAceitaProduto: totalRejProd / (N_REALIZACOES * alvoSwapsBipartido),
    rejeicoesPorTrocaAceitaUniversais: totalRejUniv / (N_REALIZACOES * alvoSwapsBipartido),
    nUniversaisCasadoM: ensemble === 'M' ? nUniversaisCasadoTodas : null,
    nUniversaisCasadoContagem: realizacoes.filter(x => x.nUniversaisCasado).length,
    viabilidadeNaoRestauradaM: viabilidadeNaoRestauradaM,
    radicalMaximoEnsemble, radicalMaximoTCG: refTCG.radicalMaximoTCG,
    cvOmegaTCG: refTCG.cvOmegaTCG, cvOmegaEnsemble: mean(realizacoes.map(x => x.cvOmega)),
    // ---- PORTAO de comparabilidade (emitido ANTES de qualquer leitura de delta)
    mMedioEnsemble: mean(ms), mStdEnsemble: std(ms), mMinEnsemble: Math.min(...ms), mMaxEnsemble: Math.max(...ms),
    densidadeMediaEnsemble, densidadeStdEnsemble: std(dens),
    densidadeMinEnsemble: Math.min(...dens), densidadeMaxEnsemble: Math.max(...dens),
    grauMedioEnsemble: mean(gmed), grauMedioStdEnsemble: std(gmed),
    grauMinEnsemble: Math.min(...realizacoes.map(x => x.grauMin)), grauMaxEnsemble: Math.max(...realizacoes.map(x => x.grauMax)),
    cvGrausMedioEnsemble: mean(cvg), cvGrausStdEnsemble: std(cvg),
    nUniversaisMedioEnsemble: mean(realizacoes.map(x => x.nUniversais)),
    nUniversaisMinEnsemble: Math.min(...realizacoes.map(x => x.nUniversais)),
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
    null3MedianMedio: mean(realizacoes.map(x => x.null3Median)),
    null4MedianMedio: mean(realizacoes.map(x => x.null4Median)),
    null5MedianMedio: mean(realizacoes.map(x => x.null5Median)),
    assimetriaNull3: mean(realizacoes.map(x => x.assimetriaNull3)),
    assimetriaNull4: mean(realizacoes.map(x => x.assimetriaNull4)),
    assimetriaNull5: mean(realizacoes.map(x => x.assimetriaNull5)),
    sigmaRelPorSeed4: mean(realizacoes.map(x => x.sigmaRelPorSeed4)),
    sigmaRelPorSeed5: mean(realizacoes.map(x => x.sigmaRelPorSeed5)),
    minAccepted4: Math.min(...realizacoes.map(x => x.minAccepted4)),
    targetAccepted4: realizacoes[0].targetAccepted4,
    wordOpsEstimadas: est.wordOpsEstimadas, runtimeSeconds: rt,
    realizacoes,
  };
  state.triagens.push(rec);
  state.item1_deslocamento.push({
    ensembleTriagem: ensemble, familiaReal: rotulo, escala: n, alvo: alvoRotulo,
    alvoSwapsBipartido, nIncidenciasTotal: base.inc.length,
    fracIncidenciasMudadas: rec.fracIncidenciasMudadas, fracIncidenciasMudadasStd: rec.fracIncidenciasMudadasStd,
    fracIncidenciasMudadasMin: rec.fracIncidenciasMudadasMin, fracIncidenciasMudadasMax: rec.fracIncidenciasMudadasMax,
    nIncidenciasMudadas: rec.nIncidenciasMudadas, nIncidenciasMudadasStd: rec.nIncidenciasMudadasStd,
    nIncidenciasMudadasMin: rec.nIncidenciasMudadasMin, nIncidenciasMudadasMax: rec.nIncidenciasMudadasMax,
    rejeicoesPorTrocaAceitaProduto: rec.rejeicoesPorTrocaAceitaProduto,
    rejeicoesPorTrocaAceitaUniversais: rec.rejeicoesPorTrocaAceitaUniversais,
  });

  console.log(`  PORTAO DE COMPARABILIDADE ${rotulo} n=${n} alvo=${alvoRotulo} (ANTES de qualquer leitura de delta):`);
  console.log(`    TCG_n     : m=${refTCG.m} rho=${refTCG.densidade.toFixed(4)} grauMedio=${refTCG.grauMedio.toFixed(2)} [${refTCG.grauMin},${refTCG.grauMax}] cvGraus=${refTCG.cvGraus.toFixed(6)} nUniversais=${refTCG.nUniversais} cvOmega=${fmtn(refTCG.cvOmegaTCG)} radicalMax=${refTCG.radicalMaximoTCG}`);
  console.log(`    ensemble  : m=${rec.mMedioEnsemble.toFixed(1)}+/-${rec.mStdEnsemble.toFixed(1)} rho=${rec.densidadeMediaEnsemble.toFixed(4)}+/-${rec.densidadeStdEnsemble.toFixed(4)} grauMedio=${rec.grauMedioEnsemble.toFixed(2)} [${rec.grauMinEnsemble},${rec.grauMaxEnsemble}] cvGraus=${rec.cvGrausMedioEnsemble.toFixed(6)}+/-${rec.cvGrausStdEnsemble.toFixed(6)} nUniversais=${rec.nUniversaisMedioEnsemble.toFixed(2)} [${rec.nUniversaisMinEnsemble},${rec.nUniversaisMaxEnsemble}] cvOmega=${fmtn(rec.cvOmegaEnsemble)} radicalMaximoEnsemble=${radicalMaximoEnsemble}`);
  console.log(`    desvio relativo de densidade = ${(desvioRelDensidade * 100).toFixed(2)} % (relativo, nao absoluto) -> comparacaoConfundidaComDensidade=${rec.comparacaoConfundidaComDensidade}`);
  console.log(`    DESLOCAMENTO: fracIncidenciasMudadas=${fmtn(rec.fracIncidenciasMudadas)}+/-${fmtn(rec.fracIncidenciasMudadasStd)} [${fmtn(rec.fracIncidenciasMudadasMin)},${fmtn(rec.fracIncidenciasMudadasMax)}] | nIncidenciasMudadas=${rec.nIncidenciasMudadas.toFixed(2)} de ${base.inc.length}`);
  for (const k of [3, 4, 5]) {
    const f = k === 3 ? f3 : (k === 4 ? f4 : f5);
    console.log(`  [${rotulo} n=${n} ${alvoRotulo} k=${k}] <dTriagem>=${fmtn(f.medio)}+/-${fmtn(f.sd)} faixa=[${fmtn(f.min)},${fmtn(f.max)}] | delta_${k}(TCG)=${fmtn(refTCG[`deltaTcgReferencia_${k}`])} -> zTriagem_${k}=${fmtn(f.z, 3)} tcgDentroDaFaixa_${k}=${f.dentro}`);
  }
  console.log(`  ${rt.toFixed(1)}s${rt > SCALE_CAP_SECONDS ? '  << ACIMA DO GATILHO DE 600s POR ESCALA' : ''}`);
  checkpoint();
  return rec;
}

// ================================================================ GT2 (depois do braco 20x de R e F)
function avaliaGT2() {
  const fails = []; const detail = [];
  for (const ens of ENSEMBLES) {
    for (const n of [N_ALVO]) {
      const repro = state.triagens.find(r => r.ensembleTriagem === ens && r.escala === n && r.fatorAlvo === SWAP_FACTOR);
      const ref = b006rec(ens, n);
      // F, n=60, 20x e BLOQUEANTE (B-009 item 1). R e reforco declarado, bloqueante so para a cadeia do R.
      const bloqueante = (ens === 'F' && n === N_ALVO);
      const ref7 = b007rec(ens, n, SWAP_FACTOR);
      const oks = {};
      for (const k of [3, 4, 5]) {
        const okMed = !!repro && !!ref && Math.abs(repro[`deltaTriagemMedio_${k}`] - ref[`deltaTriagemMedio_${k}`]) < 1e-12;
        const okStd = !!repro && !!ref && Math.abs(repro[`deltaTriagemStd_${k}`] - ref[`deltaTriagemStd_${k}`]) < 1e-12;
        const okZ = !!repro && !!ref && Math.abs(repro[`zTriagem_${k}`] - ref[`zTriagem_${k}`]) < 1e-9;
        const okMed7 = !!repro && !!ref7 && Math.abs(repro[`deltaTriagemMedio_${k}`] - ref7[`deltaTriagemMedio_${k}`]) < 1e-12;
        const okStd7 = !!repro && !!ref7 && Math.abs(repro[`deltaTriagemStd_${k}`] - ref7[`deltaTriagemStd_${k}`]) < 1e-12;
        const okZ7 = !!repro && !!ref7 && Math.abs(repro[`zTriagem_${k}`] - ref7[`zTriagem_${k}`]) < 1e-9;
        oks[`reproduzB006_${ens}_delta${k}`] = okMed && okStd && okZ;
        oks[`reproduzB007_${ens}_delta${k}`] = okMed7 && okStd7 && okZ7;
        oks[`_${k}`] = {
          okMed, okStd, okZ, okMed7, okStd7, okZ7,
          repro: repro && repro[`deltaTriagemMedio_${k}`],
          b006: ref && ref[`deltaTriagemMedio_${k}`],
          b007: ref7 && ref7[`deltaTriagemMedio_${k}`],
          reproStd: repro && repro[`deltaTriagemStd_${k}`], b006Std: ref && ref[`deltaTriagemStd_${k}`],
          reproZ: repro && repro[`zTriagem_${k}`], b006Z: ref && ref[`zTriagem_${k}`],
        };
        if (bloqueante && !(okMed && okStd && okZ && okMed7 && okStd7 && okZ7)) fails.push(`${ens} n=${n} k=${k}: medio ${repro && repro[`deltaTriagemMedio_${k}`]} vs B006 ${ref && ref[`deltaTriagemMedio_${k}`]} / B007 ${ref7 && ref7[`deltaTriagemMedio_${k}`]} (okMedio=${okMed} okStd=${okStd} okZ=${okZ} okMedio7=${okMed7} okStd7=${okStd7} okZ7=${okZ7})`);
      }
      detail.push({ ensembleTriagem: ens, escala: n, fatorAlvo: SWAP_FACTOR, bloqueante, ...oks });
      console.log(`  [GT2${bloqueante ? '*' : ' '}] ${ens} n=${n} 20x: vs B006 -> ${[3, 4, 5].map(k => oks[`reproduzB006_${ens}_delta${k}`] ? 'BIT-EXATO' : 'DIVERGE').join(' / ')} | vs B007 -> ${[3, 4, 5].map(k => oks[`reproduzB007_${ens}_delta${k}`] ? 'BIT-EXATO' : 'DIVERGE').join(' / ')}`);
      for (const k of [3, 4, 5]) {
        const d = detail[detail.length - 1][`_${k}`];
        console.log(`         k=${k}: medio repro=${fmtn(d.repro, 14)} B006=${fmtn(d.b006, 14)} B007=${fmtn(d.b007, 14)} | std repro=${fmtn(d.reproStd, 14)} B006=${fmtn(d.b006Std, 14)} | z repro=${fmtn(d.reproZ, 12)} B006=${fmtn(d.b006Z, 12)}`);
      }
    }
  }
  return {
    id: 'GT2',
    desc: 'reproducao BIT-EXATA da celula F, n=60, fatorAlvo=20 (seeds 5003+7919*j) contra B006-parcial.json E B007-parcial.json. R, n=60, 20x entra como REFORCO declarado (bloqueante so para a cadeia do R).',
    criterioPASS: 'TRES variaveis por k, e nao o rotulo: |deltaTriagemMedio_k(repro) - ref| < 1e-12; |deltaTriagemStd_k(repro) - ref| < 1e-12; |zTriagem_k(repro) - ref| < 1e-9, contra AMBOS os checkpoints. Isso confere a media, a dispersao entre realizacoes e a razao contra a referencia TCG.',
    status: fails.length ? 'FALHOU' : 'PASSOU', failures: fails, detail, bloqueante: true,
  };
}

/** gt2OkParaEnsemble — o R so entra na cadeia se o proprio R reproduziu o 20x. */
function gt2OkParaEnsemble(gt2, ens) {
  const d = gt2.detail.find(x => x.ensembleTriagem === ens);
  return !!d && [3, 4, 5].every(k => d[`reproduzB006_${ens}_delta${k}`] && d[`reproduzB007_${ens}_delta${k}`]);
}

// ================================================================ item 1: drift de mistura
/**
 * celulaDaCadeia — devolve a celula (ens, N_ALVO, fator) medida NESTE script, ou, para o elo
 * 100x, a celula LIDA do B007-parcial.json (o briefing manda NAO recomputar o 100x).
 */
function celulaDaCadeia(ens, fator) {
  const nova = state.triagens.find(r => r.ensembleTriagem === ens && r.escala === N_ALVO && r.fatorAlvo === fator);
  if (nova) return { rec: nova, origem: 'medido neste script (B-009)' };
  const antiga = b007rec(ens, N_ALVO, fator);
  if (antiga) return { rec: antiga, origem: 'lido de B007-parcial.json (NAO recomputado)' };
  return null;
}

/**
 * calculaDrift — monta a cadeia 100x -> 500x -> 2500x por ensemble e aplica o CRITERIO DE
 * CONVERGENCIA PRE-DECLARADO no B-009 §4. Leitura POR CELULA (k=3,4,5 separados; LT-010).
 */
function calculaDrift() {
  for (const ens of ENSEMBLES) {
    const elos = CADEIA.map(f => ({ fator: f, ...(celulaDaCadeia(ens, f) || { rec: null, origem: 'AUSENTE' }) }));
    const transicoes = [];
    for (let t = 1; t < elos.length; t++) {
      const ant = elos[t - 1], cur = elos[t];
      if (!ant.rec || !cur.rec) {
        transicoes.push({ ensembleTriagem: ens, escala: N_ALVO, de: ant.fator, para: cur.fator, status: 'INCOMPLETO', temAnterior: !!ant.rec, temAtual: !!cur.rec });
        continue;
      }
      const rec = {
        ensembleTriagem: ens, familiaReal: cur.rec.familiaReal, escala: N_ALVO, status: 'OK',
        de: ant.fator, para: cur.fator,
        origemAnterior: ant.origem, origemAtual: cur.origem,
        alvoSwapsAnterior: ant.rec.alvoSwapsBipartido, alvoSwapsAtual: cur.rec.alvoSwapsBipartido,
        fracIncidenciasMudadasAnterior: ant.rec.fracIncidenciasMudadas,
        fracIncidenciasMudadasAtual: cur.rec.fracIncidenciasMudadas,
      };
      let todosAbaixoDeUm = true;
      for (const k of [3, 4, 5]) {
        const dd = cur.rec[`deltaTriagemMedio_${k}`] - ant.rec[`deltaTriagemMedio_${k}`];
        const epm = ant.rec[`erroPadraoMediaTriagem_${k}`];   // denominador do alvo ANTERIOR
        const emEp = epm > 0 ? dd / epm : null;
        rec[`deltaTriagemMedio_${k}_anterior`] = ant.rec[`deltaTriagemMedio_${k}`];
        rec[`deltaTriagemMedio_${k}_atual`] = cur.rec[`deltaTriagemMedio_${k}`];
        rec[`erroPadraoMediaTriagem_${k}_anterior`] = epm;
        rec[`driftDelta_${k}`] = dd;
        rec[`driftDeltaEmErrosPadrao_${k}`] = emEp;
        rec[`convergiu_${k}`] = emEp !== null && Math.abs(emEp) < 1;
        rec[`zTriagem_${k}_anterior`] = ant.rec[`zTriagem_${k}`];
        rec[`zTriagem_${k}_atual`] = cur.rec[`zTriagem_${k}`];
        rec[`tcgDentroDaFaixa_${k}_anterior`] = ant.rec[`tcgDentroDaFaixa_${k}`];
        rec[`tcgDentroDaFaixa_${k}_atual`] = cur.rec[`tcgDentroDaFaixa_${k}`];
        if (!rec[`convergiu_${k}`]) todosAbaixoDeUm = false;
      }
      rec.criterioSatisfeitoEm3de3 = todosAbaixoDeUm;
      transicoes.push(rec);
      console.log(`  [CADEIA ${ens} n=${N_ALVO} ${rec.de}x -> ${rec.para}x] ` + [3, 4, 5].map(k => `k=${k}: driftDelta=${fmtn(rec[`driftDelta_${k}`])} (${fmtn(rec[`driftDeltaEmErrosPadrao_${k}`], 3)} e.p., |.|<1 = ${rec[`convergiu_${k}`]})`).join(' | '));
      console.log(`        criterio em 3/3 de k = ${todosAbaixoDeUm}`);
    }
    // ---- ALVO DE OPERACAO: o MENOR alvo A cuja transicao (anterior -> A) satisfaz 3/3
    const okTrans = transicoes.filter(t => t.status === 'OK' && t.criterioSatisfeitoEm3de3);
    const alvo = okTrans.length ? Math.min(...okTrans.map(t => t.para)) : null;
    const entrada = {
      ensembleTriagem: ens, escala: N_ALVO, cadeia: CADEIA, transicoes,
      alvoDeOperacao: alvo,
      convergiu: alvo !== null,
      declaracao: alvo !== null
        ? `ALVO DE OPERACAO = ${alvo}x (menor alvo da cadeia com |driftDeltaEmErrosPadrao_k| < 1 em 3/3 de k)`
        : 'NAO CONVERGIU EM 2500x — nenhum dos dois alvos satisfaz |driftDeltaEmErrosPadrao_k| < 1 em 3/3 de k. NAO se extrapola, NAO se ajusta curva, NAO se escolhe alvo por conveniencia.',
    };
    state.cadeiaDrift.push(entrada);
    state.item1_drift.push(entrada);
    console.log(`  >> ${ens}: ${entrada.declaracao}`);
    checkpoint();
  }
  state.alvoDeOperacao = Object.fromEntries(state.cadeiaDrift.map(c => [c.ensembleTriagem, c.alvoDeOperacao]));
  checkpoint();
}

// ================================================================ main
/** custoEstimado — dimensionamento LINEAR no fatorAlvo a partir dos dois pontos medidos no
 *  B-007 (20x e 100x), n=60. E DIMENSIONAMENTO, NAO LEI (mesma ressalva da N-006 §10). */
function custoEstimado(ens, fator) {
  const a = b007rec(ens, N_ALVO, SWAP_FACTOR), b = b007rec(ens, N_ALVO, FATOR_LONGO);
  if (!a || !b) return null;
  const slope = (b.runtimeSeconds - a.runtimeSeconds) / (FATOR_LONGO - SWAP_FACTOR);
  return a.runtimeSeconds + slope * (fator - SWAP_FACTOR);
}

function main() {
  console.log('=== B-009 :: portao de literatura do denominador + ALVO DE MISTURA CONVERGIDO do ensemble F (scratch) ===');
  console.log(`node ${process.version}; teto de parede ${WALL_CAP_SECONDS}s (${WALL_CAP_SECONDS / 60} min); teto por escala ${WORDOPS_CAP.toExponential(0)} word ops / ${SCALE_CAP_SECONDS}s`);
  console.log('Faixas autorizadas: TCG_n / B(n) com n in {30,40,50,60} (todas JA contaminadas) + ground truth K_10, K_12.');
  console.log('Faixa limpa (INT/COMP n in {80,100,120}; TCG_n com n > 60) NAO e tocada por este script.');
  console.log(`Cadeia de alvos pre-registrada: ${CADEIA.join('x -> ')}x, em n=${N_ALVO}, ensembles ${ENSEMBLES.join(' e ')} (R = ULTIMO da fila, cortavel).`);
  console.log('Item 0 (literatura, custo zero) JA decidido antes deste script: NAO COBRE. Detalhe na nota N-008.\n');

  state.item0_literatura = {
    artigo: 'Isaev & McKay, "Asymptotic enumeration of graph factors by cumulant expansion", arXiv:2508.18731 (26/ago/2025)',
    desfecho: 'NAO COBRE o regime do TCG_n',
    hipoteseQueFalha: 'Assumptions 1.1(b) |beta_j - beta_k| <= C em conjunto com 1.1(e) ||delta||_inf = O(Lambda^{1/2} n^{1/2-sigma/2}); e, na unica rota explicita para verificar (e), a condicao (1.5) do Theorem 1.3: ||d - lambda*g||_inf = O(Lambda^{3/4} n^{3/4-sigma/4}).',
    observacao: 'decidido por leitura do ENUNCIADO e das hipoteses (LT-014), nao do abstract. Por extenso na nota N-008 §item 0.',
  };
  checkpoint();

  // ---- ITEM 2 primeiro (custo ~segundos), conforme a ordem obrigatoria do B-009 §7
  item2Recontagem();

  console.log('\n--- GROUND TRUTH GT1 + GT3 (§30) — antes de qualquer numero novo ---');
  const gt = groundTruthInicial();
  state.groundTruth = gt;
  checkpoint();
  console.log(`--- GT1+GT3: ${gt.status} (${elapsed().toFixed(1)}s) ---`);
  if (gt.status !== 'PASSOU') {
    state.parouPor = 'ground truth bloqueante (GT1/GT3) FALHOU — nenhum numero novo produzido';
    state.finished = new Date().toISOString(); state.wallSecondsTotal = elapsed(); checkpoint();
    console.log(`PARANDO: ${state.parouPor}`);
    console.log(JSON.stringify(gt.items.flatMap(i => i.failures), null, 2));
    return;
  }

  // ---- GT2: ground truth de partida, obrigatorio ANTES de qualquer numero novo (Artigo 4.3, §30)
  console.log(`\n=== GT2 — GROUND TRUTH DE PARTIDA: celula F, n=${N_ALVO}, fatorAlvo=${SWAP_FACTOR} (R como reforco) ===`);
  for (const ens of ENSEMBLES) triagem(ens, N_ALVO, SWAP_FACTOR);

  console.log('\n--- GT2: reproducao bit-exata do B-006 / B-007 ---');
  const gt2 = avaliaGT2();
  state.groundTruth.items.push(gt2);
  state.groundTruth.status = state.groundTruth.items.filter(i => i.bloqueante).every(i => i.status === 'PASSOU') ? 'PASSOU' : 'FALHOU';
  checkpoint();
  console.log(`--- GT2: ${gt2.status} (${elapsed().toFixed(1)}s) ---`);
  if (gt2.status !== 'PASSOU') {
    state.parouPor = 'FORMAL: GT2 (reproducao bit-exata da celula F, n=60, 20x) FALHOU — nenhum numero novo do B-009 vale (desfecho E da tabela do briefing)';
    state.finished = new Date().toISOString(); state.wallSecondsTotal = elapsed(); checkpoint();
    console.log(`PARANDO: ${state.parouPor}`);
    console.log(JSON.stringify(gt2.failures, null, 2));
    return;
  }
  const rOk = gt2OkParaEnsemble(gt2, 'R');
  console.log(`  reforco R n=${N_ALVO} 20x reproduziu = ${rOk}${rOk ? '' : '  << a cadeia do R fica marcada como nao-verificada'}`);

  // ---- confere o PRIMEIRO ELO (100x), lido do B007-parcial.json, SEM recomputar
  console.log(`\n=== PRIMEIRO ELO DA CADEIA (${FATOR_LONGO}x, n=${N_ALVO}) — LIDO do B007-parcial.json, NAO recomputado ===`);
  state.primeiroElo = [];
  for (const ens of ENSEMBLES) {
    const r = b007rec(ens, N_ALVO, FATOR_LONGO);
    const e = {
      ensembleTriagem: ens, escala: N_ALVO, fatorAlvo: FATOR_LONGO, presenteNoB007: !!r,
      deltaTriagemMedio_3: r && r.deltaTriagemMedio_3, deltaTriagemMedio_4: r && r.deltaTriagemMedio_4, deltaTriagemMedio_5: r && r.deltaTriagemMedio_5,
      erroPadraoMediaTriagem_3: r && r.erroPadraoMediaTriagem_3, erroPadraoMediaTriagem_4: r && r.erroPadraoMediaTriagem_4, erroPadraoMediaTriagem_5: r && r.erroPadraoMediaTriagem_5,
      zTriagem_3: r && r.zTriagem_3, zTriagem_4: r && r.zTriagem_4, zTriagem_5: r && r.zTriagem_5,
      tcgDentroDaFaixa_3: r && r.tcgDentroDaFaixa_3, tcgDentroDaFaixa_4: r && r.tcgDentroDaFaixa_4, tcgDentroDaFaixa_5: r && r.tcgDentroDaFaixa_5,
    };
    state.primeiroElo.push(e);
    console.log(`  ${ens} n=${N_ALVO} ${FATOR_LONGO}x: ` + [3, 4, 5].map(k => `k=${k} <dT>=${fmtn(e[`deltaTriagemMedio_${k}`])} z=${fmtn(e[`zTriagem_${k}`], 3)} dentro=${e[`tcgDentroDaFaixa_${k}`]}`).join(' | '));
  }
  checkpoint();

  // ---- ITENS 1 e 1b: os alvos NOVOS, na ordem do barato para o caro, F antes de R
  console.log(`\n=== ITENS 1 e 1b — ALVOS NOVOS ${ALVOS_NOVOS.join('x e ')}x, n=${N_ALVO}, k in {3,4,5} ===`);
  for (const ens of ENSEMBLES) {
    for (const fator of ALVOS_NOVOS) {
      const est = custoEstimado(ens, fator);
      const restante = WALL_CAP_SECONDS - elapsed();
      console.log(`\n[CUSTO ${ens} n=${N_ALVO} ${fator}x] estimativa ${est === null ? 'n/d' : est.toFixed(1) + 's'} (dimensionamento linear nos 2 pontos do B-007, NAO e lei) | parede restante ${restante.toFixed(1)}s`);
      if (est !== null && est > restante) {
        const motivo = `teto de parede: estimativa ${est.toFixed(1)}s > restante ${restante.toFixed(1)}s`;
        console.log(`  >> PULADA: ${motivo}`);
        state.puladas.push({ ensembleTriagem: ens, escala: N_ALVO, alvo: `${fator}x`, motivo });
        checkpoint();
        continue;
      }
      triagem(ens, N_ALVO, fator);
    }
  }

  console.log('\n=== ITEM 1 — CADEIA DE MISTURA E ALVO DE OPERACAO (criterio PRE-DECLARADO no B-009 §4) ===');
  calculaDrift();

  state.finished = new Date().toISOString();
  state.wallSecondsTotal = elapsed();
  if (!state.parouPor) state.parouPor = 'plano concluido dentro do orcamento';
  checkpoint();

  // ================================================================ resumo
  console.log('\n=== RESUMO ===');
  console.log('-- referencia TCG_n (mesmo caminho de codigo, mesmo null) --');
  for (const r of state.referenciaTCG)
    console.log(`TCG n=${r.escala}\tm=${r.m}\trho=${r.densidade.toFixed(4)}\tnUniv=${r.nUniversais}\tradMax=${r.radicalMaximoTCG}\td3=${fmtn(r.deltaTcgReferencia_3)}\td4=${fmtn(r.deltaTcgReferencia_4)}\td5=${fmtn(r.deltaTcgReferencia_5)}`);

  console.log('\n-- ITEM 1: DESLOCAMENTO (fracIncidenciasMudadas, comparacao posicional vs base.pres) --');
  for (const d of state.item1_deslocamento)
    console.log(`${d.ensembleTriagem}\tn=${d.escala}\talvo=${d.alvo}(${d.alvoSwapsBipartido})\tfrac=${fmtn(d.fracIncidenciasMudadas)}+/-${fmtn(d.fracIncidenciasMudadasStd)}\t[${fmtn(d.fracIncidenciasMudadasMin)},${fmtn(d.fracIncidenciasMudadasMax)}]\tnMudadas=${d.nIncidenciasMudadas.toFixed(2)}/${d.nIncidenciasTotal}\trejProd/aceita=${fmtn(d.rejeicoesPorTrocaAceitaProduto, 4)}\trejUniv/aceita=${fmtn(d.rejeicoesPorTrocaAceitaUniversais, 4)}`);

  console.log('\n-- ITEM 1: CADEIA DE MISTURA, POR CELULA (LT-010: k=3,4,5 nunca agregados) --');
  for (const c of state.cadeiaDrift) {
    for (const d of c.transicoes) {
      if (d.status !== 'OK') { console.log(`${d.ensembleTriagem} n=${d.escala} ${d.de}x->${d.para}x: INCOMPLETO`); continue; }
      for (const k of [3, 4, 5])
        console.log(`${d.ensembleTriagem}\tn=${d.escala}\t${d.de}x->${d.para}x\tk=${k}\t<dT>ant=${fmtn(d[`deltaTriagemMedio_${k}_anterior`])}\t<dT>atual=${fmtn(d[`deltaTriagemMedio_${k}_atual`])}\tdriftDelta_${k}=${fmtn(d[`driftDelta_${k}`])}\tep(ant)=${fmtn(d[`erroPadraoMediaTriagem_${k}_anterior`])}\tdriftEmErrosPadrao=${fmtn(d[`driftDeltaEmErrosPadrao_${k}`], 3)}\t|.|<1=${d[`convergiu_${k}`]}\tz ant/atual=${fmtn(d[`zTriagem_${k}_anterior`], 3)}/${fmtn(d[`zTriagem_${k}_atual`], 3)}\tdentro ant/atual=${d[`tcgDentroDaFaixa_${k}_anterior`]}/${d[`tcgDentroDaFaixa_${k}_atual`]}`);
    }
    console.log(`>> ${c.ensembleTriagem}: ${c.declaracao}`);
  }

  console.log('\n-- SENSIBILIDADE DECLARADA (LT-011): mediana e assimetria AO LADO da media, sem trocar o baseline --');
  for (const r of state.triagens)
    for (const k of [3, 4, 5])
      console.log(`${r.ensembleTriagem}\tn=${r.escala}\t${r.alvo}\tk=${k}\t<dT>(media, BASELINE)=${fmtn(r[`deltaTriagemMedio_${k}`])}\t<dT>(mediana, sensib.)=${fmtn(r[`deltaTriagemMedioMediana_${k}`])}\tassimetriaNull${k}=${fmtn(r[`assimetriaNull${k}`], 4)}`);

  console.log('\n-- ITEM 2: grauMin(TCG_n) reconciliado --');
  if (state.item2_recontagemGrauMin) {
    for (const r of state.item2_recontagemGrauMin.linhas)
      console.log(`n=${r.escala}\tgrauMin=${r.grauMin} (inteiro ${r.inteiroDeGrauMinimo})\tgrauMax=${r.grauMax}\tcvGraus=${fmtn(r.cvGraus)}\tnUniversais=${r.nUniversais}\tdensidade=${fmtn(r.densidade)}\tN-005=${r.grauMin_N005}\tN-006=${r.grauMin_N006}`);
    console.log(`>> nota correta: ${state.item2_recontagemGrauMin.notaCorreta}`);
  }

  console.log('\n-- TODAS AS TRIAGENS, LADO A LADO NO MESMO CONJUNTO DE PONTOS --');
  for (const r of state.triagens) {
    for (const k of [3, 4, 5])
      console.log(`${r.ensembleTriagem}\tn=${r.escala}\t${r.alvo}\tk=${k}\t<dT>=${fmtn(r[`deltaTriagemMedio_${k}`])}+/-${fmtn(r[`deltaTriagemStd_${k}`])}\t[${fmtn(r[`deltaTriagemMin_${k}`])},${fmtn(r[`deltaTriagemMax_${k}`])}]\tdTCG=${fmtn(r[`deltaTcgReferencia_${k}`])}\tz=${fmtn(r[`zTriagem_${k}`], 3)}\tdentro=${r[`tcgDentroDaFaixa_${k}`]}`);
  }

  console.log('\n-- PORTAO, LADO A LADO --');
  for (const r of state.triagens)
    console.log(`${r.ensembleTriagem}\tn=${r.escala}\t${r.alvo}\tm=${r.mMedioEnsemble.toFixed(1)}(TCG ${r.m})\trho=${r.densidadeMediaEnsemble.toFixed(4)}(TCG ${r.densidade.toFixed(4)})\tdesvioRelDens=${fmtn(r.desvioRelDensidade, 5)}\tcvGraus=${fmtn(r.cvGrausMedioEnsemble)}(TCG ${fmtn(r.cvGraus)})\tnUniv=${r.nUniversaisMedioEnsemble.toFixed(2)}[${r.nUniversaisMinEnsemble},${r.nUniversaisMaxEnsemble}](TCG ${r.nUniversais})\tradMaxEns=${r.radicalMaximoEnsemble}(TCG ${r.radicalMaximoTCG})\tcasadoM=${r.nUniversaisCasadoM}\tviabNaoRest=${r.viabilidadeNaoRestauradaM}`);

  console.log(`\ncelulas puladas: ${state.puladas.length}`);
  for (const p of state.puladas) console.log(`  ${p.familiaReal} n=${p.escala} alvo=${p.alvo}: ${p.motivo}`);
  console.log(`\nparede total: ${state.wallSecondsTotal.toFixed(1)}s; parou por: ${state.parouPor}`);
  console.log(`checkpoint: ${CHECKPOINT}`);
}

if (require.main === module) main();

module.exports = { incidenciaB, swapBipartido, masksDe, arestasDisjuncao, grausDe, radicaisDe, multiplicidadesDe, omegaDe, deslocamentoPosicional, tcgEdges };
