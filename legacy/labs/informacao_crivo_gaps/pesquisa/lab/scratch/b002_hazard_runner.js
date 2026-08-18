'use strict';

// B-002: disposable numerical runner. No fitted parameters.

const os = require('os');
const { performance } = require('perf_hooks');

const WINDOWS = [
  { id: '1e6', start: 1_000_000, end: 2_000_000 },
  { id: '1e8', start: 100_000_000, end: 102_000_000 },
  { id: '1e10', start: 10_000_000_000, end: 10_002_000_000 },
];
const Y_VALUES = [31, 211, 2311, 11701, 30047];
const PI_GT = new Map([
  [1_000_000, 78_498],
  [10_000_000, 664_579],
  [100_000_000, 5_761_455],
  [1_000_000_000, 50_847_534],
]);
const MARGIN = 5000;
const NULL_SEEDS = Array.from({ length: 20 }, (_, i) => i + 1);
const NULL_SAMPLE_MAX = 12_000;
const LN2 = Math.log(2);

function simpleSieve(limit) {
  const flags = new Uint8Array(limit + 1);
  flags.fill(1);
  flags[0] = flags[1] = 0;
  for (let p = 2; p * p <= limit; p++) {
    if (!flags[p]) continue;
    for (let m = p * p; m <= limit; m += p) flags[m] = 0;
  }
  const primes = [];
  for (let n = 2; n <= limit; n++) if (flags[n]) primes.push(n);
  return { flags, primes };
}

// Lucy_Hedgehog exact prime-counting transform, reused as an independent
// ground-truth gate. It uses only O(sqrt(x)) table entries.
function piLucy(x) {
  if (x < 2) return 0;
  const root = Math.floor(Math.sqrt(x));
  const small = new Float64Array(root + 1);
  const large = new Float64Array(root + 1);
  for (let i = 1; i <= root; i++) {
    small[i] = i - 1;
    large[i] = Math.floor(x / i) - 1;
  }
  for (let p = 2; p <= root; p++) {
    if (small[p] === small[p - 1]) continue;
    const piPrev = small[p - 1];
    const p2 = p * p;
    const lim = Math.min(root, Math.floor(x / p2));
    for (let i = 1; i <= lim; i++) {
      const v = Math.floor(x / i);
      const vp = Math.floor(v / p);
      const svp = vp <= root ? small[vp] : large[Math.floor(x / vp)];
      large[i] -= svp - piPrev;
    }
    for (let i = root; i >= p2; i--) {
      small[i] -= small[Math.floor(i / p)] - piPrev;
    }
  }
  return Math.round(large[1]);
}

function segmentedPrimeFlags(start, endInclusive, basePrimes) {
  const len = endInclusive - start + 1;
  const flags = new Uint8Array(len);
  flags.fill(1);
  for (const p of basePrimes) {
    if (p * p > endInclusive) break;
    let first = Math.max(p * p, Math.ceil(start / p) * p);
    for (let n = first; n <= endInclusive; n += p) flags[n - start] = 0;
  }
  if (start === 0) { flags[0] = 0; if (len > 1) flags[1] = 0; }
  if (start === 1) flags[0] = 0;
  return flags;
}

function roughFlags(start, endInclusive, primesUpToY) {
  const flags = new Uint8Array(endInclusive - start + 1);
  flags.fill(1);
  for (const p of primesUpToY) {
    const first = Math.ceil(start / p) * p;
    for (let n = first; n <= endInclusive; n += p) flags[n - start] = 0;
  }
  return flags;
}

function positionsFromFlags(flags, start) {
  const out = [];
  for (let i = 0; i < flags.length; i++) if (flags[i]) out.push(start + i);
  return out;
}

function lowerBound(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (a[mid] < x) lo = mid + 1; else hi = mid;
  }
  return lo;
}

function upperBound(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (a[mid] <= x) lo = mid + 1; else hi = mid;
  }
  return lo;
}

function buildBuchstab(maxU = 8.0, step = 0.0001) {
  const count = Math.ceil((maxU - 1) / step) + 1;
  const omega = new Float64Array(count);
  const atIndex = i => 1 + i * step;
  const interpKnown = u => {
    if (u <= 1) return 1;
    const z = (u - 1) / step;
    const i = Math.floor(z);
    const f = z - i;
    if (i + 1 >= omega.length) return omega[omega.length - 1];
    return omega[i] * (1 - f) + omega[i + 1] * f;
  };
  for (let i = 0; i < count; i++) {
    const u = atIndex(i);
    if (u <= 2 + 0.5 * step) {
      omega[i] = 1 / u;
    } else {
      const prevU = atIndex(i - 1);
      const delayedMid = (prevU + 0.5 * step) - 1;
      const vPrev = prevU * omega[i - 1];
      omega[i] = (vPrev + step * interpKnown(delayedMid)) / u;
    }
  }
  function evalOmega(u) {
    if (u <= 1) return 1;
    if (u <= 2) return 1 / u;
    if (u >= maxU) return omega[omega.length - 1];
    return interpKnown(u);
  }
  return { omega: evalOmega, step, maxU };
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fisherYates(values, rand) {
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
}

function summarize(values) {
  const finite = values.filter(Number.isFinite);
  if (!finite.length) return { mean: null, sd: null, min: null, max: null };
  const mean = finite.reduce((a, b) => a + b, 0) / finite.length;
  const variance = finite.reduce((s, x) => s + (x - mean) ** 2, 0) / finite.length;
  return { mean, sd: Math.sqrt(variance), min: Math.min(...finite), max: Math.max(...finite) };
}

function infoForY(primes) {
  let bits = 0;
  for (const p of primes) bits += -Math.log2((p - 1) / p);
  return bits;
}

function modelEval(x, target, trueRank, candidateAt, hazard) {
  let logSurvival = 0;
  let medianGap = null;
  let trueLogP = -Infinity;
  let previousP = Infinity;
  let monotoneViolations = 0;
  const candidates = [];
  const minimumProbe = Math.max(trueRank, 64);
  const hardMax = Math.max(minimumProbe, 4096);
  for (let rank = 1; rank <= hardMax; rank++) {
    const n = candidateAt(rank);
    if (n === undefined) break;
    let h = hazard(n);
    if (!(h >= 0 && h <= 1)) throw new Error(`hazard outside [0,1]: ${h}`);
    h = Math.max(0, Math.min(1, h));
    const logP = h === 0 ? -Infinity : logSurvival + Math.log(h);
    const prob = logP < -745 ? 0 : Math.exp(logP);
    if (prob > previousP + 1e-14) monotoneViolations++;
    previousP = prob;
    candidates.push({ rank, n, gap: n - x, prob });
    if (n === target) trueLogP = logP;
    if (h === 1) logSurvival = -Infinity;
    else if (Number.isFinite(logSurvival)) logSurvival += Math.log1p(-h);
    const cdf = logSurvival === -Infinity ? 1 : 1 - Math.exp(logSurvival);
    if (medianGap === null && cdf >= 0.5) medianGap = n - x;
    if (rank >= minimumProbe && medianGap !== null) break;
  }
  if (medianGap === null) throw new Error(`median not reached for x=${x}`);
  const top = [...candidates].sort((a, b) => b.prob - a.prob || a.rank - b.rank);
  const truePmfRank = 1 + top.filter(c => c.prob > Math.exp(trueLogP) + 1e-15).length;
  return {
    lossBits: Number.isFinite(trueLogP) ? -trueLogP / LN2 : Infinity,
    medianGap,
    absError: Math.abs(medianGap - (target - x)),
    top1: top[0]?.n === target ? 1 : 0,
    top3: top.slice(0, 3).some(c => c.n === target) ? 1 : 0,
    top5: top.slice(0, 5).some(c => c.n === target) ? 1 : 0,
    truePmfRank,
    candidateRank: trueRank,
    modeIsFirst: top[0]?.rank === 1 ? 1 : 0,
    monotoneViolations,
  };
}

function logLossForRank(x, rank, candidateAt, hazard) {
  let logSurvival = 0;
  for (let k = 1; k <= rank; k++) {
    const n = candidateAt(k);
    if (n === undefined) return Infinity;
    const h = Math.max(0, Math.min(1, hazard(n)));
    if (k === rank) {
      if (h === 0 || !Number.isFinite(logSurvival)) return Infinity;
      return -(logSurvival + Math.log(h)) / LN2;
    }
    if (h === 1) return Infinity;
    logSurvival += Math.log1p(-h);
  }
  return Infinity;
}

function makeAggregate() {
  return {
    n: 0, loss: 0, mae: 0, top1: 0, top3: 0, top5: 0,
    pmfRank: 0, candidateRank: 0, modeFirst: 0, monotoneViolations: 0,
    infiniteLosses: 0,
  };
}

function addAggregate(agg, r) {
  agg.n++;
  if (Number.isFinite(r.lossBits)) agg.loss += r.lossBits; else agg.infiniteLosses++;
  agg.mae += r.absError;
  agg.top1 += r.top1;
  agg.top3 += r.top3;
  agg.top5 += r.top5;
  agg.pmfRank += r.truePmfRank;
  agg.candidateRank += r.candidateRank;
  agg.modeFirst += r.modeIsFirst;
  agg.monotoneViolations += r.monotoneViolations;
}

function finishAggregate(a) {
  return {
    n: a.n,
    logloss_bits: a.infiniteLosses ? Infinity : a.loss / a.n,
    median_gap_mae: a.mae / a.n,
    top1_pct: 100 * a.top1 / a.n,
    top3_pct: 100 * a.top3 / a.n,
    top5_pct: 100 * a.top5 / a.n,
    mean_pmf_rank: a.pmfRank / a.n,
    mean_candidate_cost: a.candidateRank / a.n,
    mode_first_pct: 100 * a.modeFirst / a.n,
    monotone_violations: a.monotoneViolations,
    infinite_losses: a.infiniteLosses,
  };
}

function firstSurvivorMetrics(rows) {
  let mae = 0, hits = 0, cost = 0;
  for (const r of rows) {
    const predicted = r.positions[r.firstIdx];
    mae += Math.abs((predicted - r.x) - r.gap);
    if (predicted === r.target) hits++;
    cost += r.trueRank;
  }
  return {
    n: rows.length,
    mae: mae / rows.length,
    top1_pct: 100 * hits / rows.length,
    mean_survivors_tested: cost / rows.length,
  };
}

function nullControl(cellRows, positions, hazardP, hazardK, hazardB, seedBase) {
  const sampleN = Math.min(NULL_SAMPLE_MAX, cellRows.length);
  const sample = [];
  for (let i = 0; i < sampleN; i++) sample.push(cellRows[Math.floor(i * cellRows.length / sampleN)]);
  const groups = new Map();
  for (let i = 0; i < sample.length; i++) {
    const spoke = sample[i].spoke;
    if (!groups.has(spoke)) groups.set(spoke, []);
    groups.get(spoke).push(i);
  }

  function scoreAssigned(assignedRanks) {
    let n = 0, dKB = 0, dPB = 0, dMaePB = 0;
    for (let i = 0; i < sample.length; i++) {
      const r = sample[i];
      const rank = assignedRanks[i];
      const targetIdx = r.firstIdx + rank - 1;
      if (targetIdx >= positions.length) continue;
      const target = positions[targetIdx];
      const gap = target - r.x;
      const candY = k => positions[r.firstIdx + k - 1];
      const lossK = logLossForRank(r.x, rank, candY, hazardK);
      const lossB = logLossForRank(r.x, rank, candY, hazardB);
      const oddRank = gap / 2;
      const lossP = Number.isInteger(oddRank)
        ? logLossForRank(r.x, oddRank, k => r.x + 2 * k, hazardP)
        : Infinity;
      if (![lossK, lossB, lossP].every(Number.isFinite)) continue;
      dKB += lossK - lossB;
      dPB += lossP - lossB;
      dMaePB += Math.abs(r.medianGapP - gap) - Math.abs(r.medianGapB - gap);
      n++;
    }
    return { n, delta_ll_k_minus_b: dKB / n, delta_ll_p_minus_b: dPB / n, delta_mae_p_minus_b: dMaePB / n };
  }

  const realRanks = Int32Array.from(sample.map(r => r.trueRank));
  const real = scoreAssigned(realRanks);
  const seedRows = [];
  for (const seed of NULL_SEEDS) {
    const assigned = new Int32Array(sample.length);
    for (const idxs of groups.values()) {
      const values = idxs.map(i => sample[i].trueRank);
      fisherYates(values, mulberry32(seedBase + seed * 1_000_003));
      for (let j = 0; j < idxs.length; j++) assigned[idxs[j]] = values[j];
    }
    seedRows.push(scoreAssigned(assigned));
  }
  return {
    sample_n: sampleN,
    seeds: 20,
    paired_by: 'x mod 30; shuffle of true survivor rank',
    real,
    null_delta_ll_k_minus_b: summarize(seedRows.map(r => r.delta_ll_k_minus_b)),
    null_delta_ll_p_minus_b: summarize(seedRows.map(r => r.delta_ll_p_minus_b)),
    null_delta_mae_p_minus_b: summarize(seedRows.map(r => r.delta_mae_p_minus_b)),
  };
}

function fmt(x, digits = 6) {
  if (x === null || x === undefined) return 'NA';
  if (!Number.isFinite(x)) return String(x);
  return x.toFixed(digits);
}

const started = performance.now();
const environment = {
  node: process.version,
  platform: `${os.platform()} ${os.release()} ${os.arch()}`,
  cpu: os.cpus()[0]?.model,
  logical_cpus: os.cpus().length,
  total_memory_gib: os.totalmem() / 2 ** 30,
};
console.log('[AMBIENTE]', JSON.stringify(environment));

console.log('\n[GROUND_TRUTH]');
for (const [x, expected] of PI_GT) {
  const t0 = performance.now();
  const got = piLucy(x);
  const ok = got === expected;
  console.log(`pi(${x}) esperado=${expected} obtido=${got} status=${ok ? 'PASSOU' : 'FALHOU'} tempo_ms=${fmt(performance.now() - t0, 2)}`);
  if (!ok) process.exit(1);
}

const maxEnd = WINDOWS[WINDOWS.length - 1].end + MARGIN;
const baseLimit = Math.ceil(Math.sqrt(maxEnd)) + 100;
const base = simpleSieve(baseLimit);
const buchstab = buildBuchstab(8.0, 0.0001);
const omegaChecks = {
  omega_1_5: buchstab.omega(1.5),
  omega_2: buchstab.omega(2),
  omega_3: buchstab.omega(3),
  omega_3_exact: (1 + Math.log(2)) / 3,
};
omegaChecks.error_omega_3 = Math.abs(omegaChecks.omega_3 - omegaChecks.omega_3_exact);
console.log('\n[BUCHSTAB_CHECK]', JSON.stringify(omegaChecks));
if (omegaChecks.error_omega_3 > 2e-4) process.exit(2);

const yInfo = [];
console.log('\n[TABELA_Y]');
for (const y of Y_VALUES) {
  const primesY = base.primes.filter(p => p <= y);
  const qIdx = upperBound(base.primes, y);
  const qNext = base.primes[qIdx];
  const q2 = qNext * qNext;
  const q2Rough = primesY.every(p => q2 % p !== 0);
  const q2Composite = qNext > 1 && q2 % qNext === 0;
  const exactGate = q2Rough && q2Composite;
  const info = { y, prime_count: primesY.length, I_bits: infoForY(primesY), q_next: qNext, exact_below: q2, exact_gate: exactGate, primesY };
  yInfo.push(info);
  console.log(`y=${y} pi_y=${info.prime_count} I_bits=${fmt(info.I_bits)} q_next=${qNext} q_next_sq=${q2} gate=${exactGate ? 'PASSOU' : 'FALHOU'}`);
  if (!exactGate) process.exit(3);
}

const allResults = [];
let peakRss = process.memoryUsage().rss;

for (let wi = 0; wi < WINDOWS.length; wi++) {
  const w = WINDOWS[wi];
  const segmentEnd = w.end + MARGIN;
  const primeFlags = segmentedPrimeFlags(w.start, segmentEnd, base.primes);
  const primePositions = positionsFromFlags(primeFlags, w.start);
  const rows = [];
  for (let i = 0; i + 1 < primePositions.length; i++) {
    const x = primePositions[i];
    if (x < w.start || x >= w.end) continue;
    const target = primePositions[i + 1];
    rows.push({ x, target, gap: target - x, spoke: x % 30 });
  }

  const hazardP = n => Math.min(1, 2 / Math.log(n));
  const poissonAgg = makeAggregate();
  const baseRows = [];
  for (const r of rows) {
    const trueRank = r.gap / 2;
    const ev = modelEval(r.x, r.target, trueRank, k => r.x + 2 * k, hazardP);
    addAggregate(poissonAgg, ev);
    baseRows.push({ ...r, poisson: ev });
  }
  const poisson = finishAggregate(poissonAgg);
  console.log(`\n[WINDOW] id=${w.id} faixa=[${w.start},${w.end}) starts=${rows.length} poisson_ll=${fmt(poisson.logloss_bits)} poisson_mae=${fmt(poisson.median_gap_mae)}`);

  for (let yi = 0; yi < yInfo.length; yi++) {
    const info = yInfo[yi];
    const rough = roughFlags(w.start, segmentEnd, info.primesY);
    const positions = positionsFromFlags(rough, w.start);
    const twoPowI = 2 ** info.I_bits;
    const hazardK = n => Math.min(1, twoPowI / Math.log(n));
    const hazardB = n => {
      const u = Math.log(n) / Math.log(info.y);
      return Math.min(1, 1 / (u * buchstab.omega(u)));
    };

    let survivors = 0, survivorPrimes = 0, sumK = 0, sumB = 0;
    for (let off = 0; off < w.end - w.start; off++) {
      if (!rough[off]) continue;
      const n = w.start + off;
      survivors++;
      survivorPrimes += primeFlags[off];
      sumK += hazardK(n);
      sumB += hazardB(n);
    }
    const observedRate = survivorPrimes / survivors;
    const predictedK = sumK / survivors;
    const predictedB = sumB / survivors;

    const aggK = makeAggregate();
    const aggB = makeAggregate();
    const cellRows = [];
    for (let ri = 0; ri < baseRows.length; ri++) {
      const r = baseRows[ri];
      const firstIdx = upperBound(positions, r.x);
      const targetIdx = lowerBound(positions, r.target);
      if (targetIdx >= positions.length || positions[targetIdx] !== r.target) {
        throw new Error(`prime target is not y-rough: x=${r.x} target=${r.target} y=${info.y}`);
      }
      const trueRank = targetIdx - firstIdx + 1;
      const candidateAt = k => positions[firstIdx + k - 1];
      const evK = modelEval(r.x, r.target, trueRank, candidateAt, hazardK);
      const evB = modelEval(r.x, r.target, trueRank, candidateAt, hazardB);
      addAggregate(aggK, evK);
      addAggregate(aggB, evB);
      cellRows.push({
        ...r,
        positions,
        firstIdx,
        trueRank,
        medianGapP: r.poisson.medianGap,
        medianGapK: evK.medianGap,
        medianGapB: evB.medianGap,
        evK,
        evB,
      });
    }
    const kMetrics = finishAggregate(aggK);
    const bMetrics = finishAggregate(aggB);
    const first = firstSurvivorMetrics(cellRows);
    const nullResult = nullControl(cellRows, positions, hazardP, hazardK, hazardB, (wi + 1) * 10_000_000 + (yi + 1) * 100_000);
    const mid = 0.5 * (w.start + w.end);
    const exactCeiling = w.end + MARGIN < info.exact_below;
    const result = {
      window: w.id,
      start: w.start,
      end: w.end,
      starts: rows.length,
      y: info.y,
      prime_count_y: info.prime_count,
      I_bits: info.I_bits,
      y_over_sqrt_mid: info.y / Math.sqrt(mid),
      regime: exactCeiling ? 'teto_exato' : 'probabilistico',
      exact_below: info.exact_below,
      poisson,
      first_survivor: first,
      hK: kMetrics,
      hB: bMetrics,
      calibration: {
        survivors,
        survivor_primes: survivorPrimes,
        observed_rate: observedRate,
        predicted_hK: predictedK,
        predicted_hB: predictedB,
        ratio_K_over_observed: predictedK / observedRate,
        ratio_B_over_observed: predictedB / observedRate,
      },
      null_control: nullResult,
    };
    allResults.push(result);
    console.log([
      '[CELL]', `w=${w.id}`, `y=${info.y}`, `reg=${result.regime}`, `y_sqrt=${fmt(result.y_over_sqrt_mid, 4)}`,
      `I=${fmt(info.I_bits, 4)}`, `llP=${fmt(poisson.logloss_bits, 4)}`, `llK=${fmt(kMetrics.logloss_bits, 4)}`,
      `llB=${fmt(bMetrics.logloss_bits, 4)}`, `maeP=${fmt(poisson.median_gap_mae, 3)}`,
      `maeK=${fmt(kMetrics.median_gap_mae, 3)}`, `maeB=${fmt(bMetrics.median_gap_mae, 3)}`,
      `top1B=${fmt(bMetrics.top1_pct, 2)}`, `top3B=${fmt(bMetrics.top3_pct, 2)}`,
      `top5B=${fmt(bMetrics.top5_pct, 2)}`, `rankB=${fmt(bMetrics.mean_pmf_rank, 3)}`,
      `cost=${fmt(bMetrics.mean_candidate_cost, 3)}`, `calB=${fmt(predictedB / observedRate, 4)}`,
      `nullRealDKB=${fmt(nullResult.real.delta_ll_k_minus_b, 5)}`,
      `nullMeanDKB=${fmt(nullResult.null_delta_ll_k_minus_b.mean, 5)}`,
    ].join(' '));
    peakRss = Math.max(peakRss, process.memoryUsage().rss);
  }
}

const probabilistic = allResults.filter(r => r.regime === 'probabilistico');
const byWindow = new Map(WINDOWS.map(w => [w.id, probabilistic.filter(r => r.window === w.id)]));
const success = {
  c1_each_window_has_B_better_than_both: WINDOWS.every(w => byWindow.get(w.id).some(r => r.hB.logloss_bits < r.hK.logloss_bits && r.hB.logloss_bits < r.poisson.logloss_bits)),
  c1_all_probabilistic_cells_B_better_than_both: probabilistic.every(r => r.hB.logloss_bits < r.hK.logloss_bits && r.hB.logloss_bits < r.poisson.logloss_bits),
  c2_windows_with_some_B_median_better_than_P: WINDOWS.filter(w => byWindow.get(w.id).some(r => r.hB.median_gap_mae < r.poisson.median_gap_mae)).map(w => w.id),
  c3_low_ratio_positive_cells: probabilistic.filter(r => r.y_over_sqrt_mid < 0.10 && r.hB.logloss_bits < r.hK.logloss_bits && r.hB.logloss_bits < r.poisson.logloss_bits).map(r => `${r.window}:${r.y}`),
  c4_prequential_features_only: true,
};

const deaths = {
  gain_only_near_complete: !probabilistic.some(r => r.y_over_sqrt_mid < 0.5 && r.hB.logloss_bits < r.hK.logloss_bits && r.hB.logloss_bits < r.poisson.logloss_bits),
  windows_where_B_loses_all_cuts_to_K_or_P: WINDOWS.filter(w => byWindow.get(w.id).every(r => r.hB.logloss_bits >= r.hK.logloss_bits || r.hB.logloss_bits >= r.poisson.logloss_bits)).map(w => w.id),
  calibration_cells_over_10pct: probabilistic.filter(r => Math.abs(r.calibration.ratio_B_over_observed - 1) > 0.10).map(r => `${r.window}:${r.y}`),
  null_indistinguishable_cells: probabilistic.filter(r => {
    const real = r.null_control.real.delta_ll_k_minus_b;
    const s = r.null_control.null_delta_ll_k_minus_b;
    return real >= s.min && real <= s.max;
  }).map(r => `${r.window}:${r.y}`),
};

const anomalies = {
  monotonicity_violations_hK: allResults.reduce((s, r) => s + r.hK.monotone_violations, 0),
  monotonicity_violations_hB: allResults.reduce((s, r) => s + r.hB.monotone_violations, 0),
  infinite_losses_hK: allResults.reduce((s, r) => s + r.hK.infinite_losses, 0),
  infinite_losses_hB: allResults.reduce((s, r) => s + r.hB.infinite_losses, 0),
  cells_mode_not_always_first_hK: allResults.filter(r => r.hK.mode_first_pct < 100).map(r => `${r.window}:${r.y}`),
  cells_mode_not_always_first_hB: allResults.filter(r => r.hB.mode_first_pct < 100).map(r => `${r.window}:${r.y}`),
  exact_cells_calibration_not_one: allResults.filter(r => r.regime === 'teto_exato' && Math.abs(r.calibration.ratio_B_over_observed - 1) > 1e-9).map(r => `${r.window}:${r.y}`),
};

const runtime = {
  seconds: (performance.now() - started) / 1000,
  peak_rss_mib: peakRss / 2 ** 20,
};
console.log('\n[SUCCESS]', JSON.stringify(success));
console.log('[DEATH]', JSON.stringify(deaths));
console.log('[ANOMALIES]', JSON.stringify(anomalies));
console.log('[RUNTIME]', JSON.stringify(runtime));
console.log('\n[RESULTS_JSON]');
console.log(JSON.stringify({ environment, omegaChecks, y: yInfo.map(({ primesY, ...x }) => x), results: allResults, success, deaths, anomalies, runtime }));
