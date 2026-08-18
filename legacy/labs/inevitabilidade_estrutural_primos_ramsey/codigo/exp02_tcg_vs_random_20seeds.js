/**
 * exp02_tcg_vs_random_20seeds.js
 *
 * Validacao R1/R2 da hipotese H5:
 * TCG_n (grafo de coprimalidade) tem perfil de cliques mais rico que
 * G(n,p) com a mesma densidade de arestas.
 *
 * Artefatos gerados:
 * - validacoes/exp02_tcg_vs_random_20seeds_resultado.json
 * - validacoes/exp02_tcg_vs_random_20seeds_resultado.md
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const LAB_DIR = path.resolve(__dirname, '..');
const OUT_JSON = path.join(LAB_DIR, 'validacoes', 'exp02_tcg_vs_random_20seeds_resultado.json');
const OUT_MD = path.join(LAB_DIR, 'validacoes', 'exp02_tcg_vs_random_20seeds_resultado.md');

const NS = [10, 15, 20, 25, 30, 35, 40];
const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function binom(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

function popcount(x) {
  let c = 0;
  while (x) {
    x &= x - 1n;
    c++;
  }
  return c;
}

function verticesMask(n) {
  return (1n << BigInt(n)) - 1n;
}

function bit(v) {
  return 1n << BigInt(v);
}

function iterBits(mask) {
  const out = [];
  let m = mask;
  while (m) {
    const lsb = m & -m;
    let idx = 0;
    let t = lsb;
    while (t > 1n) {
      t >>= 1n;
      idx++;
    }
    out.push(idx);
    m ^= lsb;
  }
  return out;
}

function mulberry32(seed) {
  let s = seed | 0;
  return function rand() {
    s |= 0;
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeEmptyGraph(n) {
  return Array.from({ length: n }, () => 0n);
}

function addEdge(adj, i, j) {
  adj[i] |= bit(j);
  adj[j] |= bit(i);
}

function edgeCount(adj) {
  let m = 0;
  for (let i = 0; i < adj.length; i++) {
    let after = adj[i] & ~((1n << BigInt(i + 1)) - 1n);
    m += popcount(after);
  }
  return m;
}

function buildCoprimeGraph(n) {
  const adj = makeEmptyGraph(n);
  for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
      if (gcd(i, j) === 1) addEdge(adj, i - 1, j - 1);
    }
  }
  return adj;
}

function buildRandomGraph(n, p, seed) {
  const rand = mulberry32(seed);
  const adj = makeEmptyGraph(n);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (rand() < p) addEdge(adj, i, j);
    }
  }
  return adj;
}

function countKCliques(adj, n, k) {
  if (k === 0) return 1;
  if (k === 1) return n;

  function extend(candidates, need) {
    if (need === 0) return 1;
    if (popcount(candidates) < need) return 0;
    let total = 0;
    let m = candidates;
    while (m) {
      const lsb = m & -m;
      const v = iterBits(lsb)[0];
      m ^= lsb;
      const later = m;
      total += extend(later & adj[v], need - 1);
    }
    return total;
  }

  return extend(verticesMask(n), k);
}

function cliqueProfile(adj, n) {
  const counts = [1];
  const densities = [1];
  let omega = 0;
  let total = 1;
  for (let k = 1; k <= n; k++) {
    const c = countKCliques(adj, n, k);
    counts.push(c);
    densities.push(c / binom(n, k));
    if (c > 0) omega = k;
    total += c;
    if (k > 1 && c === 0) break;
  }
  return { counts, densities, omega, total };
}

function indexedKCliques(adj, n, k) {
  const cliques = [];

  function extend(prefix, candidates, need) {
    if (need === 0) {
      cliques.push(prefix.slice());
      return;
    }
    if (popcount(candidates) < need) return;
    let m = candidates;
    while (m) {
      const lsb = m & -m;
      const v = iterBits(lsb)[0];
      m ^= lsb;
      prefix.push(v + 1);
      extend(prefix, m & adj[v], need - 1);
      prefix.pop();
    }
  }

  extend([], verticesMask(n), k);
  return cliques;
}

function combToIndex(combo, n) {
  const k = combo.length;
  let index = 0;
  let prev = 0;
  for (let i = 0; i < k; i++) {
    const elem = combo[i];
    for (let j = prev + 1; j < elem; j++) {
      index += binom(n - j, k - i - 1);
    }
    prev = elem;
  }
  return index;
}

function gapEntropyForK(adj, n, k) {
  const cliques = indexedKCliques(adj, n, k);
  if (cliques.length < 2) return null;
  const indices = cliques.map(c => combToIndex(c, n)).sort((a, b) => a - b);
  const gaps = [];
  for (let i = 1; i < indices.length; i++) gaps.push(indices[i] - indices[i - 1]);
  const counts = new Map();
  for (const g of gaps) counts.set(g, (counts.get(g) || 0) + 1);
  let entropy = 0;
  for (const c of counts.values()) {
    const p = c / gaps.length;
    entropy -= p * Math.log2(p);
  }
  const maxEntropy = Math.log2(gaps.length);
  return {
    k,
    cliqueCount: cliques.length,
    gapCount: gaps.length,
    meanGap: mean(gaps),
    minGap: Math.min(...gaps),
    maxGap: Math.max(...gaps),
    entropy,
    maxEntropy,
    entropyRatio: maxEntropy > 0 ? entropy / maxEntropy : 0,
    uniqueGaps: counts.size,
  };
}

function mean(xs) {
  if (xs.length === 0) return 0;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

function std(xs) {
  if (xs.length <= 1) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1));
}

function summarize(xs) {
  return {
    mean: mean(xs),
    std: std(xs),
    min: Math.min(...xs),
    max: Math.max(...xs),
  };
}

function zScore(x, sample) {
  const s = summarize(sample);
  if (s.std === 0) return x === s.mean ? 0 : Infinity;
  return (x - s.mean) / s.std;
}

function isPrime(x) {
  if (x < 2) return false;
  for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
  return true;
}

function pi(n) {
  let c = 0;
  for (let i = 2; i <= n; i++) if (isPrime(i)) c++;
  return c;
}

function groundTruthChecks() {
  const failures = [];
  const known = [
    { n: 10, pi: 4 },
    { n: 20, pi: 8 },
    { n: 30, pi: 10 },
    { n: 40, pi: 12 },
  ];
  for (const item of known) {
    const adj = buildCoprimeGraph(item.n);
    const profile = cliqueProfile(adj, item.n);
    const expectedOmega = item.pi + 1;
    if (profile.omega !== expectedOmega) {
      failures.push(`omega(TCG_${item.n})=${profile.omega}, expected ${expectedOmega}`);
    }
    if (pi(item.n) !== item.pi) {
      failures.push(`pi(${item.n})=${pi(item.n)}, expected ${item.pi}`);
    }
  }

  const k4 = makeEmptyGraph(4);
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) addEdge(k4, i, j);
  const k4Profile = cliqueProfile(k4, 4);
  const expectedK4 = [1, 4, 6, 4, 1];
  for (let i = 0; i < expectedK4.length; i++) {
    if (k4Profile.counts[i] !== expectedK4[i]) {
      failures.push(`K4 count k=${i}: got ${k4Profile.counts[i]}, expected ${expectedK4[i]}`);
    }
  }

  return {
    status: failures.length === 0 ? 'PASSOU' : 'FALHOU',
    failures,
  };
}

function run() {
  const started = new Date().toISOString();
  const t0 = performance.now();
  const groundTruth = groundTruthChecks();
  if (groundTruth.status !== 'PASSOU') {
    const failed = {
      validation: 'exp02_tcg_vs_random_20seeds',
      started,
      status: 'FALHOU',
      groundTruth,
    };
    fs.writeFileSync(OUT_JSON, JSON.stringify(failed, null, 2));
    throw new Error(`Ground truth failed: ${groundTruth.failures.join('; ')}`);
  }

  const cases = [];
  for (const n of NS) {
    const coprimeAdj = buildCoprimeGraph(n);
    const m = edgeCount(coprimeAdj);
    const p = m / binom(n, 2);
    const coprime = cliqueProfile(coprimeAdj, n);
    const randomProfiles = [];

    for (const seed of SEEDS) {
      const adj = buildRandomGraph(n, p, seed + n * 104729);
      randomProfiles.push({ seed, ...cliqueProfile(adj, n) });
    }

    const randomTotals = randomProfiles.map(r => r.total);
    const randomOmegas = randomProfiles.map(r => r.omega);
    const maxK = Math.max(coprime.counts.length - 1, ...randomProfiles.map(r => r.counts.length - 1));
    const perK = [];
    for (let k = 1; k <= maxK; k++) {
      const randomCounts = randomProfiles.map(r => r.counts[k] || 0);
      const randomDensities = randomProfiles.map(r => r.densities[k] || 0);
      perK.push({
        k,
        coprimeCount: coprime.counts[k] || 0,
        coprimeDensity: coprime.densities[k] || 0,
        randomCount: summarize(randomCounts),
        randomDensity: summarize(randomDensities),
        zCount: zScore(coprime.counts[k] || 0, randomCounts),
        densityRatio: mean(randomDensities) > 0 ? (coprime.densities[k] || 0) / mean(randomDensities) : null,
      });
    }

    cases.push({
      n,
      edgeCount: m,
      edgeDensity: p,
      pi: pi(n),
      coprime,
      random: {
        seeds: SEEDS,
        total: summarize(randomTotals),
        omega: summarize(randomOmegas),
      },
      totalRatio: coprime.total / mean(randomTotals),
      zTotal: zScore(coprime.total, randomTotals),
      omegaDelta: coprime.omega - mean(randomOmegas),
      perK,
      gapEntropy: {
        k2: gapEntropyForK(coprimeAdj, n, 2),
        k3: gapEntropyForK(coprimeAdj, n, 3),
      },
    });
  }

  const successfulCases = cases.filter(c => c.zTotal > 2).length;
  const status = successfulCases >= Math.ceil(cases.length * 0.7) ? 'PASSOU' : 'INCONCLUSIVO';
  const result = {
    validation: 'exp02_tcg_vs_random_20seeds',
    hypothesis: 'TCG_n tem mais cliques e perfil d_k mais rico que G(n,p_edge) com mesma densidade de arestas.',
    theoreticalFile: 'hipoteses/H5_indexacao_combinadic_cliques.md',
    testFile: 'codigo/exp02_tcg_vs_random_20seeds.js',
    started,
    finished: new Date().toISOString(),
    runtimeSeconds: (performance.now() - t0) / 1000,
    node: process.version,
    input: { nValues: NS, randomSeeds: SEEDS.length, seeds: SEEDS },
    expected: 'zTotal > 2 na maioria das escalas e omega(TCG_n)=pi(n)+1 nos checks.',
    obtained: `${successfulCases}/${cases.length} escalas com zTotal > 2.`,
    status,
    rigor: status === 'PASSOU' ? 'R2' : 'R1',
    groundTruth,
    cases,
    limitations: [
      'Comparacao usa G(n,p) Erdos-Renyi; nao controla sequencia de graus.',
      'n<=40; ainda nao testa regime assintotico.',
      'Gaps analisados apenas para k=2 e k=3 do TCG_n.',
    ],
  };

  fs.writeFileSync(OUT_JSON, JSON.stringify(result, null, 2));
  fs.writeFileSync(OUT_MD, renderMarkdown(result));
  console.log(`[VALIDACAO]`);
  console.log(`hipotese: ${result.hypothesis}`);
  console.log(`arquivo_teorico: ${result.theoreticalFile}`);
  console.log(`arquivo_teste: ${result.testFile}`);
  console.log(`entrada: n=${NS.join(',')}; seeds=${SEEDS.length}`);
  console.log(`resultado_esperado: ${result.expected}`);
  console.log(`resultado_obtido: ${result.obtained}`);
  console.log(`status: ${result.status}`);
  console.log(`nivel_rigor: ${result.rigor}`);
  console.log(`saida_json: ${path.relative(LAB_DIR, OUT_JSON)}`);
  console.log(`saida_md: ${path.relative(LAB_DIR, OUT_MD)}`);
}

function fmt(x, digits = 4) {
  if (x === null || x === undefined) return 'NA';
  if (!Number.isFinite(x)) return String(x);
  return x.toFixed(digits);
}

function renderMarkdown(result) {
  const lines = [];
  lines.push('# Exp02 - TCG vs Random com 20 Seeds');
  lines.push('');
  lines.push('## Autor');
  lines.push('');
  lines.push('Guilherme Farias Lima');
  lines.push('');
  lines.push('## Status');
  lines.push('');
  lines.push(result.status === 'PASSOU' ? 'Resultado experimental promissor' : 'Inconclusivo');
  lines.push('');
  lines.push('## Nivel de Rigor');
  lines.push('');
  lines.push(result.rigor);
  lines.push('');
  lines.push('## Validacao');
  lines.push('');
  lines.push('```txt');
  lines.push('[VALIDACAO]');
  lines.push(`hipotese: ${result.hypothesis}`);
  lines.push(`arquivo_teorico: ${result.theoreticalFile}`);
  lines.push(`arquivo_teste: ${result.testFile}`);
  lines.push(`entrada: n=${result.input.nValues.join(',')}; seeds=${result.input.randomSeeds}`);
  lines.push(`resultado_esperado: ${result.expected}`);
  lines.push(`resultado_obtido: ${result.obtained}`);
  lines.push(`status: ${result.status}`);
  lines.push(`nivel_rigor: ${result.rigor}`);
  lines.push('```');
  lines.push('');
  lines.push('## Ground Truth');
  lines.push('');
  lines.push(`Status: ${result.groundTruth.status}`);
  lines.push('');
  lines.push('## Resultados por Escala');
  lines.push('');
  lines.push('| n | p_edge | omega TCG | <omega rand> +/- sigma | cliques TCG | <cliques rand> +/- sigma | range rand | ratio | zTotal |');
  lines.push('|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const c of result.cases) {
    lines.push(`| ${c.n} | ${fmt(c.edgeDensity)} | ${c.coprime.omega} | ${fmt(c.random.omega.mean, 2)} +/- ${fmt(c.random.omega.std, 2)} | ${c.coprime.total} | ${fmt(c.random.total.mean, 1)} +/- ${fmt(c.random.total.std, 1)} | [${fmt(c.random.total.min, 0)}, ${fmt(c.random.total.max, 0)}] | ${fmt(c.totalRatio, 3)} | ${fmt(c.zTotal, 2)} |`);
  }
  lines.push('');
  lines.push('## Perfil por k');
  for (const c of result.cases) {
    lines.push('');
    lines.push(`### n=${c.n}`);
    lines.push('');
    lines.push('| k | count TCG | <count random> +/- sigma | z | density ratio |');
    lines.push('|---:|---:|---:|---:|---:|');
    for (const row of c.perK) {
      if (row.coprimeCount === 0 && row.randomCount.mean === 0) continue;
      lines.push(`| ${row.k} | ${row.coprimeCount} | ${fmt(row.randomCount.mean, 1)} +/- ${fmt(row.randomCount.std, 1)} | ${fmt(row.zCount, 2)} | ${fmt(row.densityRatio, 3)} |`);
    }
  }
  lines.push('');
  lines.push('## Gaps Combinadic no TCG');
  lines.push('');
  lines.push('| n | k | cliques | gap medio | range gap | entropia/max | gaps unicos |');
  lines.push('|---:|---:|---:|---:|---:|---:|---:|');
  for (const c of result.cases) {
    for (const g of [c.gapEntropy.k2, c.gapEntropy.k3]) {
      if (!g) continue;
      lines.push(`| ${c.n} | ${g.k} | ${g.cliqueCount} | ${fmt(g.meanGap, 3)} | [${g.minGap}, ${g.maxGap}] | ${fmt(g.entropyRatio, 4)} | ${g.uniqueGaps} |`);
    }
  }
  lines.push('');
  lines.push('## Red Team');
  lines.push('');
  lines.push('- Possivel contraexemplo: o excesso de cliques pode ser explicado por heterogeneidade de graus do TCG_n, nao por uma estrutura de enderecos combinadic.');
  lines.push('- Risco de artefato: baixo para contagens exatas em n<=40 por ground truth K4 e omega(TCG_n)=pi(n)+1; medio para interpretacao estatistica por usar apenas G(n,p).');
  lines.push('- Benchmark injusto: parcial, porque G(n,p) preserva densidade de arestas mas nao sequencia de graus.');
  lines.push('- Metrica mede o avanco real? Parcial. Conta riqueza de cliques, mas ainda nao isola a causa aritmetica.');
  lines.push('- Conclusao: manter como R2 se PASSOU; proximo teste deve usar controle com sequencia de graus preservada.');
  lines.push('');
  lines.push('## Limitacoes');
  lines.push('');
  for (const l of result.limitations) lines.push(`- ${l}`);
  lines.push('');
  lines.push('## Proximo Teste');
  lines.push('');
  lines.push('Comparar TCG_n contra configuracao aleatoria que preserve a sequencia de graus, para separar efeito de coprimalidade de efeito de hubs como o vertice 1 e os primos grandes.');
  lines.push('');
  return lines.join('\n');
}

run();
