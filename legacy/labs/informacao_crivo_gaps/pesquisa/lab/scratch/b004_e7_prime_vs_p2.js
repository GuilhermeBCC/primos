'use strict';

/*
 * B-004 / E7: out-of-sample prime-versus-P2 discrimination.
 *
 * Disposable R1 runner. The preregistered design is in:
 *   pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md
 *
 * No factor, cofactor, factorization timing, or primality-derived value is used
 * as a feature. Direct factorization is restricted to the validation sample.
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { performance } = require('perf_hooks');

const START = 700_000_000;
const END = 1_000_000_000;
const WINDOW_SIZE = 10_000_000;
const WINDOW_COUNT = 30;
const TEST_WINDOWS = Array.from({ length: 10 }, (_, i) => 20 + i);
const TRAIN_HORIZONS = [5, 10];
const BIN_COUNTS = [5, 10, 20, 50, 100];
const Y = 11_691;
const LAMBDA = 20;
const PRIOR_ALPHA = 1;
const NULL_SEEDS = Array.from({ length: 20 }, (_, i) => i + 1);
const SPOKES = [1, 7, 11, 13, 17, 19, 23, 29];
const LN2 = Math.log(2);
const PI_GT = new Map([
  [1_000_000, 78_498],
  [10_000_000, 664_579],
  [100_000_000, 5_761_455],
  [1_000_000_000, 50_847_534],
]);
const REPORT_PATH = path.resolve(
  'obsidian/labs/informacao_crivo_gaps/pesquisa/relatorios/e7_prime_vs_p2_2026-08-02.json',
);

const POPCOUNT = new Uint8Array(256);
for (let x = 1; x < 256; x++) POPCOUNT[x] = POPCOUNT[x >>> 1] + (x & 1);

function simpleSieve(limit) {
  const flags = new Uint8Array(limit + 1);
  flags.fill(1);
  flags[0] = 0;
  if (limit >= 1) flags[1] = 0;
  for (let p = 2; p * p <= limit; p++) {
    if (!flags[p]) continue;
    for (let n = p * p; n <= limit; n += p) flags[n] = 0;
  }
  const primes = [];
  for (let n = 2; n <= limit; n++) if (flags[n]) primes.push(n);
  return { flags, primes };
}

// Exact Lucy-Hedgehog prime-counting transform, independent of the segmented
// sieve used for labels.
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
    const limit = Math.min(root, Math.floor(x / p2));
    for (let i = 1; i <= limit; i++) {
      const v = Math.floor(x / i);
      const vp = Math.floor(v / p);
      const piVp = vp <= root ? small[vp] : large[Math.floor(x / vp)];
      large[i] -= piVp - piPrev;
    }
    for (let i = root; i >= p2; i--) {
      small[i] -= small[Math.floor(i / p)] - piPrev;
    }
  }
  return Math.round(large[1]);
}

function segmentedPrimeFlags(start, endExclusive, basePrimes) {
  const flags = new Uint8Array(endExclusive - start);
  flags.fill(1);
  for (const p of basePrimes) {
    if (p * p >= endExclusive) break;
    let first = Math.max(p * p, Math.ceil(start / p) * p);
    for (let n = first; n < endExclusive; n += p) flags[n - start] = 0;
  }
  if (start <= 1) {
    for (let n = start; n <= Math.min(1, endExclusive - 1); n++) flags[n - start] = 0;
  }
  return flags;
}

function modInverse(a, m) {
  let oldR = a, r = m;
  let oldS = 1, s = 0;
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  if (oldR !== 1) throw new Error(`no inverse for ${a} mod ${m}`);
  return ((oldS % m) + m) % m;
}

function buildMasks(tStart, tEnd, activePrimes) {
  const masks = new Uint8Array(tEnd - tStart + 1);
  for (const q of activePrimes) {
    const inv30 = modInverse(30, q);
    for (let spoke = 0; spoke < SPOKES.length; spoke++) {
      const r = SPOKES[spoke];
      const residue = ((-r * inv30) % q + q) % q;
      const globalMin = Math.ceil((q * q - r) / 30);
      const firstAllowed = Math.max(tStart, globalMin);
      let t = residue;
      if (t < firstAllowed) t += Math.ceil((firstAllowed - t) / q) * q;
      for (; t <= tEnd; t += q) masks[t - tStart] |= 1 << spoke;
    }
  }
  return masks;
}

function validateMaskAgainstC26(activePrimes) {
  // Literal transcription of C26.mark_q versus the segmented/global-offset
  // implementation. A low range keeps the independent brute-force check cheap.
  const tStart = 0;
  const tEnd = 600;
  const optimized = buildMasks(tStart, tEnd, activePrimes);
  const literal = new Uint8Array(tEnd + 1);
  for (let t = tStart; t <= tEnd; t++) {
    for (let s = 0; s < SPOKES.length; s++) {
      const n = 30 * t + SPOKES[s];
      for (const q of activePrimes) {
        if (n >= q * q && n % q === 0) {
          literal[t] |= 1 << s;
          break;
        }
      }
    }
  }
  let mismatches = 0;
  let firstMismatch = null;
  for (let t = tStart; t <= tEnd; t++) {
    if (optimized[t] !== literal[t]) {
      mismatches++;
      if (!firstMismatch) firstMismatch = { t, optimized: optimized[t], literal: literal[t] };
    }
  }
  return {
    reference: 'literal semantics of c26_alpha_fixo_10m_50m.py::mark_q',
    turns_checked: tEnd - tStart + 1,
    mismatches,
    first_mismatch: firstMismatch,
    passed: mismatches === 0,
  };
}

function isPrimeTrial(n, basePrimes) {
  if (n < 2) return false;
  for (const p of basePrimes) {
    if (p * p > n) break;
    if (n % p === 0) return n === p;
  }
  return true;
}

function factorP2(n, basePrimes) {
  for (const p of basePrimes) {
    if (p * p > n) break;
    if (n % p === 0) {
      const q = n / p;
      return { p, q, exact_two_primes: isPrimeTrial(q, basePrimes) };
    }
  }
  return null;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function summarize(values) {
  if (!values.length) return { mean: null, sd: null, min: null, max: null };
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((s, x) => s + (x - mean) ** 2, 0) / values.length;
  return { mean, sd: Math.sqrt(variance), min: Math.min(...values), max: Math.max(...values) };
}

function addArray(target, source, sign = 1) {
  if (sign === 1) {
    for (let i = 0; i < target.length; i++) target[i] += source[i];
  } else {
    for (let i = 0; i < target.length; i++) target[i] -= source[i];
  }
}

function modelFoldLoss(trainTotal, trainPositive, testTotal, testPositive, prior) {
  let loss = 0;
  let testN = 0;
  let unseenStates = 0;
  let unseenCandidates = 0;
  for (let state = 0; state < testTotal.length; state++) {
    const n = testTotal[state];
    if (n === 0) continue;
    const k = testPositive[state];
    const nt = trainTotal[state];
    let probability;
    if (nt > 0) probability = (trainPositive[state] + LAMBDA * prior) / (nt + LAMBDA);
    else {
      probability = prior;
      unseenStates++;
      unseenCandidates += n;
    }
    loss -= k * Math.log2(probability) + (n - k) * Math.log2(1 - probability);
    testN += n;
  }
  return {
    loss_bits: loss / testN,
    test_candidates: testN,
    unseen_states: unseenStates,
    unseen_candidates: unseenCandidates,
  };
}

function evaluateRealModel(windows, binIndex, horizon, modelName) {
  const first = windows[0].models[binIndex][`${modelName}Total`];
  const trainTotal = new Uint32Array(first.length);
  const trainPositive = new Uint32Array(first.length);
  for (let w = 20 - horizon; w < 20; w++) {
    const model = windows[w].models[binIndex];
    addArray(trainTotal, model[`${modelName}Total`]);
    addArray(trainPositive, model[`${modelName}Positive`]);
  }
  const folds = [];
  for (const testWindow of TEST_WINDOWS) {
    let trainN = 0;
    let trainK = 0;
    for (let i = 0; i < trainTotal.length; i++) {
      trainN += trainTotal[i];
      trainK += trainPositive[i];
    }
    const prior = (trainK + PRIOR_ALPHA) / (trainN + 2 * PRIOR_ALPHA);
    const test = windows[testWindow].models[binIndex];
    folds.push({
      test_window: testWindow,
      prior,
      ...modelFoldLoss(
        trainTotal,
        trainPositive,
        test[`${modelName}Total`],
        test[`${modelName}Positive`],
        prior,
      ),
    });
    if (testWindow < TEST_WINDOWS[TEST_WINDOWS.length - 1]) {
      const leaving = windows[testWindow - horizon].models[binIndex];
      const entering = windows[testWindow].models[binIndex];
      addArray(trainTotal, leaving[`${modelName}Total`], -1);
      addArray(trainPositive, leaving[`${modelName}Positive`], -1);
      addArray(trainTotal, entering[`${modelName}Total`]);
      addArray(trainPositive, entering[`${modelName}Positive`]);
    }
  }
  return { folds, loss_bits: summarize(folds.map(f => f.loss_bits)) };
}

function evaluateNullMask(windows, nullNegatives, binIndex, horizon) {
  const first = windows[0].models[binIndex].bmTotal;
  const trainTotal = new Uint32Array(first.length);
  const trainNegative = new Uint32Array(first.length);
  for (let w = 20 - horizon; w < 20; w++) {
    addArray(trainTotal, windows[w].models[binIndex].bmTotal);
    addArray(trainNegative, nullNegatives[w][binIndex]);
  }
  const folds = [];
  for (const testWindow of TEST_WINDOWS) {
    let trainN = 0;
    let trainNeg = 0;
    for (let i = 0; i < trainTotal.length; i++) {
      trainN += trainTotal[i];
      trainNeg += trainNegative[i];
    }
    const prior = (trainN - trainNeg + PRIOR_ALPHA) / (trainN + 2 * PRIOR_ALPHA);
    const trainPositive = new Uint32Array(trainTotal.length);
    const testTotal = windows[testWindow].models[binIndex].bmTotal;
    const testNeg = nullNegatives[testWindow][binIndex];
    const testPositive = new Uint32Array(testTotal.length);
    for (let i = 0; i < trainTotal.length; i++) trainPositive[i] = trainTotal[i] - trainNegative[i];
    for (let i = 0; i < testTotal.length; i++) testPositive[i] = testTotal[i] - testNeg[i];
    folds.push({
      test_window: testWindow,
      prior,
      ...modelFoldLoss(trainTotal, trainPositive, testTotal, testPositive, prior),
    });
    if (testWindow < TEST_WINDOWS[TEST_WINDOWS.length - 1]) {
      const leaving = testWindow - horizon;
      const entering = testWindow;
      addArray(trainTotal, windows[leaving].models[binIndex].bmTotal, -1);
      addArray(trainNegative, nullNegatives[leaving][binIndex], -1);
      addArray(trainTotal, windows[entering].models[binIndex].bmTotal);
      addArray(trainNegative, nullNegatives[entering][binIndex]);
    }
  }
  return { folds, loss_bits: summarize(folds.map(f => f.loss_bits)) };
}

function allocateModels() {
  return BIN_COUNTS.map(bins => ({
    bins,
    b0Total: new Uint32Array(bins * 8),
    b0Positive: new Uint32Array(bins * 8),
    bdTotal: new Uint32Array(bins * 8 * 8),
    bdPositive: new Uint32Array(bins * 8 * 8),
    bmTotal: new Uint32Array(bins * 8 * 256),
    bmPositive: new Uint32Array(bins * 8 * 256),
  }));
}

function buildWindow(windowIndex, activePrimes, basePrimes) {
  const start = START + windowIndex * WINDOW_SIZE;
  const end = start + WINDOW_SIZE;
  const tStart = Math.floor((start - 29) / 30);
  const tEnd = Math.floor((end - 1) / 30);
  const masks = buildMasks(tStart, tEnd, activePrimes);
  const primeFlags = segmentedPrimeFlags(start, end, basePrimes);
  const models = allocateModels();
  const packed = new Uint32Array(Math.ceil(WINDOW_SIZE * 0.08));
  let packedUsed = 0;
  let candidates = 0;
  let primes = 0;
  let composites = 0;
  let squares = 0;
  let ownBitViolations = 0;
  const validation = [];

  for (let t = tStart; t <= tEnd; t++) {
    const mask = masks[t - tStart];
    const dead = POPCOUNT[mask];
    const base = 30 * t;
    for (let spoke = 0; spoke < SPOKES.length; spoke++) {
      const n = base + SPOKES[spoke];
      if (n < start || n >= end || (mask & (1 << spoke)) !== 0) continue;
      candidates++;
      const positive = primeFlags[n - start] === 1 ? 1 : 0;
      if (positive) primes++;
      else {
        composites++;
        const root = Math.round(Math.sqrt(n));
        if (root * root === n && isPrimeTrial(root, basePrimes)) squares++;
        if (validation.length < 100) {
          const factor = factorP2(n, basePrimes);
          validation.push({ n, ...factor });
        }
      }
      if (mask & (1 << spoke)) ownBitViolations++;
      const relative = n - start;
      const pos100 = Math.min(99, Math.floor(relative * 100 / WINDOW_SIZE));
      if (packedUsed >= packed.length) throw new Error(`candidate buffer exceeded in window ${windowIndex}`);
      packed[packedUsed++] = mask | (spoke << 8) | (pos100 << 11) | (positive << 18);
      for (let bi = 0; bi < BIN_COUNTS.length; bi++) {
        const bins = BIN_COUNTS[bi];
        const pos = Math.floor(pos100 * bins / 100);
        const model = models[bi];
        const b0 = pos * 8 + spoke;
        const bd = b0 * 8 + dead;
        const bm = b0 * 256 + mask;
        model.b0Total[b0]++;
        model.bdTotal[bd]++;
        model.bmTotal[bm]++;
        if (positive) {
          model.b0Positive[b0]++;
          model.bdPositive[bd]++;
          model.bmPositive[bm]++;
        }
      }
    }
  }

  const groupCount = new Uint32Array(100 * 8 * 8);
  const groupNegCount = new Uint32Array(groupCount.length);
  for (let i = 0; i < packedUsed; i++) {
    const value = packed[i];
    const mask = value & 255;
    const spoke = (value >>> 8) & 7;
    const pos100 = (value >>> 11) & 127;
    const positive = (value >>> 18) & 1;
    const group = (pos100 * 8 + spoke) * 8 + POPCOUNT[mask];
    groupCount[group]++;
    if (!positive) groupNegCount[group]++;
  }
  const groupOffsets = new Uint32Array(groupCount.length + 1);
  let maxGroupSize = 0;
  for (let g = 0; g < groupCount.length; g++) {
    groupOffsets[g + 1] = groupOffsets[g] + groupCount[g];
    if (groupCount[g] > maxGroupSize) maxGroupSize = groupCount[g];
  }
  const cursors = groupOffsets.slice(0, -1);
  const sorted = new Uint32Array(packedUsed);
  for (let i = 0; i < packedUsed; i++) {
    const value = packed[i];
    const mask = value & 255;
    const spoke = (value >>> 8) & 7;
    const pos100 = (value >>> 11) & 127;
    const group = (pos100 * 8 + spoke) * 8 + POPCOUNT[mask];
    sorted[cursors[group]++] = value & ((1 << 18) - 1);
  }

  const factorFailures = validation.filter(v => (
    !v.p || v.p <= Y || v.q <= Y || !v.exact_two_primes || v.p * v.q !== v.n
  ));
  if (validation.length < 100 || factorFailures.length) {
    throw new Error(`P2 validation failed in window ${windowIndex}: sample=${validation.length}, failures=${factorFailures.length}`);
  }
  if (ownBitViolations !== 0 || primes !== primeFlags.reduce((a, b) => a + b, 0)) {
    throw new Error(`population invariant failed in window ${windowIndex}`);
  }
  return {
    start,
    end,
    models,
    packedSorted: sorted,
    groupOffsets,
    groupNegCount,
    maxGroupSize,
    stats: {
      window: windowIndex,
      start,
      end,
      candidates,
      primes,
      composites,
      prevalence_prime: primes / candidates,
      p2_factorizations_checked: validation.length,
      p2_factorization_failures: factorFailures.length,
      prime_squares: squares,
      own_bit_violations: ownBitViolations,
    },
  };
}

function makeEmptyNullNegatives(windows) {
  return windows.map(window => window.models.map(model => new Uint32Array(model.bmTotal.length)));
}

function fillNullNegatives(windows, nullNegatives, seed) {
  for (const windowArrays of nullNegatives) for (const array of windowArrays) array.fill(0);
  const random = mulberry32(0xE7000000 ^ seed);
  let selectedNegatives = 0;
  let epoch = 1;
  let marks = new Uint32Array(Math.max(...windows.map(w => w.maxGroupSize)) + 1);
  for (let w = 0; w < windows.length; w++) {
    const window = windows[w];
    for (let group = 0; group < window.groupNegCount.length; group++) {
      const negatives = window.groupNegCount[group];
      if (negatives === 0) continue;
      const begin = window.groupOffsets[group];
      const size = window.groupOffsets[group + 1] - begin;
      epoch++;
      if (epoch === 0xffffffff) {
        marks.fill(0);
        epoch = 1;
      }
      // Floyd's exact uniform subset sampler: choose precisely `negatives`
      // positions without replacement from this finest-position stratum.
      for (let j = size - negatives; j < size; j++) {
        const trial = Math.floor(random() * (j + 1));
        const chosen = marks[trial] === epoch ? j : trial;
        marks[chosen] = epoch;
        const value = window.packedSorted[begin + chosen];
        const mask = value & 255;
        const spoke = (value >>> 8) & 7;
        const pos100 = (value >>> 11) & 127;
        for (let bi = 0; bi < BIN_COUNTS.length; bi++) {
          const pos = Math.floor(pos100 * BIN_COUNTS[bi] / 100);
          nullNegatives[w][bi][(pos * 8 + spoke) * 256 + mask]++;
        }
        selectedNegatives++;
      }
    }
  }
  const expected = windows.reduce((s, w) => s + w.stats.composites, 0);
  if (selectedNegatives !== expected) {
    throw new Error(`null allocation invariant failed: ${selectedNegatives} != ${expected}`);
  }
  return selectedNegatives;
}

function checkpoint(report) {
  fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
  fs.writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

function verdictFromResults(real, nullResults) {
  const lookup = (bins, horizon) => real[String(bins)][String(horizon)];
  const nullLookup = (bins, horizon) => nullResults.summary[String(bins)][String(horizon)];
  const combos = BIN_COUNTS.flatMap(bins => TRAIN_HORIZONS.map(horizon => ({ bins, horizon })));
  const enriched = combos.map(({ bins, horizon }) => {
    const observed = lookup(bins, horizon).delta_bd_minus_bm.mean;
    const control = nullLookup(bins, horizon);
    return { bins, horizon, observed, control, excess: observed - control.mean };
  });
  const primary = enriched.filter(x => x.bins === 20);
  const allPositive = enriched.every(x => x.observed > 0);
  const primaryAnomaly = primary.every(x => (
    x.observed >= 0.001 && x.observed > x.control.max &&
    lookup(x.bins, x.horizon).delta_bd_minus_bm_folds.every(v => v > 0)
  ));
  const supportNull = enriched.every(x => (
    Math.abs(x.excess) < 0.001 && x.observed >= x.control.min && x.observed <= x.control.max
  ));
  let monotoneUnsaturated = false;
  for (const horizon of TRAIN_HORIZONS) {
    const values = BIN_COUNTS.map(b => lookup(b, horizon).delta_bd_minus_bm.mean);
    const monotone = values.slice(1).every((v, i) => v > values[i]);
    const denominator = Math.max(Math.abs(values[0]), 1e-15);
    if (monotone && Math.abs(values[values.length - 1]) / denominator > 1.5) monotoneUnsaturated = true;
  }
  const signCollapse = primary.some(x => x.observed > 0) && !allPositive;
  let status;
  let reason;
  if (primaryAnomaly && allPositive) {
    status = 'ANOMALIA_POSITIVA_R1';
    reason = 'Primary effect clears 0.001 bit and all 20 nulls in both horizons, with positive folds and resolutions.';
  } else if (supportNull) {
    status = 'APOIO_EXPLORATORIO_AO_BASELINE';
    reason = 'Observed excess is below 0.001 bit and inside the null range for every horizon and resolution.';
  } else if (monotoneUnsaturated || signCollapse) {
    status = 'ARTEFATO';
    reason = monotoneUnsaturated ? 'Effect grows monotonically without saturation across bins.' : 'Effect changes sign outside the primary resolution.';
  } else {
    status = 'INCONCLUSIVO';
    reason = 'The preregistered positive, baseline-support, and artifact branches were not all satisfied.';
  }
  return { status, reason, primary, all_positive_across_resolutions: allPositive, monotone_unsaturated: monotoneUnsaturated, sign_collapse: signCollapse, all_combinations: enriched };
}

function main() {
  const started = performance.now();
  const report = {
    validation_header: '[VALIDACAO]',
    hypothesis: 'mask8 fine layout has no operational OOS gain beyond position+spoke+dead_count for prime versus y-rough P2',
    theoretical_file: 'pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md',
    test_file: 'pesquisa/lab/scratch/b004_e7_prime_vs_p2.js',
    parameters: {
      range: [START, END], window_size: WINDOW_SIZE, windows: WINDOW_COUNT,
      y: Y, bins: BIN_COUNTS, train_horizons: TRAIN_HORIZONS,
      test_windows: TEST_WINDOWS, lambda: LAMBDA, prior_alpha: PRIOR_ALPHA,
      null_seeds: NULL_SEEDS,
      null_design: 'exact label subset shuffle within (window,pos100,spoke,dead_count); pos100 is a common nested refinement of every reported position bin',
    },
    environment: { node: process.version, platform: process.platform, arch: process.arch, cpus_reported: os.cpus().length, threads_used: 1 },
    status: 'EM_EXECUCAO',
    ground_truth: {},
    windows: [],
  };

  console.log('[VALIDACAO] B-004/E7');
  console.log('hypothesis:', report.hypothesis);
  const { flags: baseFlags, primes: basePrimes } = simpleSieve(Math.floor(Math.sqrt(END)) + 1);
  const activePrimes = basePrimes.filter(p => p <= Y && 30 % p !== 0);
  const pNext = basePrimes.find(p => p > Y);
  for (const [x, expected] of PI_GT) {
    const observed = piLucy(x);
    report.ground_truth[`pi_${x}`] = { expected, observed, passed: observed === expected };
    console.log(`ground_truth pi(${x})=${observed} expected=${expected} ${observed === expected ? 'PASSOU' : 'FALHOU'}`);
    if (observed !== expected) throw new Error(`pi ground truth failed at ${x}`);
  }
  report.ground_truth.mask_vs_c26 = validateMaskAgainstC26(activePrimes);
  report.ground_truth.p2_theorem = {
    p_next_y: pNext,
    p_next_cubed: pNext ** 3,
    max_n: END - 1,
    passed: END - 1 < pNext ** 3,
    implication: 'every composite y-rough candidate in the range has Omega(n)=2',
  };
  report.ground_truth.features_exclude_factors = true;
  if (!report.ground_truth.mask_vs_c26.passed || !report.ground_truth.p2_theorem.passed) {
    throw new Error('mask or P2 theorem ground truth failed');
  }
  console.log(`ground_truth mask_vs_C26 mismatches=${report.ground_truth.mask_vs_c26.mismatches} PASSOU`);
  console.log(`ground_truth p_next(y)^3=${pNext ** 3} > maxN PASSOU`);
  checkpoint(report);

  const windows = [];
  for (let w = 0; w < WINDOW_COUNT; w++) {
    const t0 = performance.now();
    const window = buildWindow(w, activePrimes, basePrimes);
    windows.push(window);
    report.windows.push({ ...window.stats, elapsed_seconds: (performance.now() - t0) / 1000 });
    report.runtime_seconds = (performance.now() - started) / 1000;
    report.peak_rss_bytes_so_far = process.memoryUsage().rss;
    checkpoint(report);
    console.log(`window=${w} candidates=${window.stats.candidates} prime=${window.stats.primes} P2=${window.stats.composites} squares=${window.stats.prime_squares} seconds=${report.windows[w].elapsed_seconds.toFixed(2)} rssMiB=${(process.memoryUsage().rss / 2 ** 20).toFixed(1)}`);
  }

  const observedPrimeCount = windows.reduce((s, w) => s + w.stats.primes, 0);
  const exactPrimeCount = piLucy(END - 1) - piLucy(START - 1);
  report.ground_truth.segmented_prime_count = { expected: exactPrimeCount, observed: observedPrimeCount, passed: exactPrimeCount === observedPrimeCount };
  report.ground_truth.own_bit_zero_population = { violations: windows.reduce((s, w) => s + w.stats.own_bit_violations, 0), passed: windows.every(w => w.stats.own_bit_violations === 0) };
  report.ground_truth.p2_factorizations = { checked: windows.reduce((s, w) => s + w.stats.p2_factorizations_checked, 0), failures: windows.reduce((s, w) => s + w.stats.p2_factorization_failures, 0), passed: windows.every(w => w.stats.p2_factorization_failures === 0) };
  if (!report.ground_truth.segmented_prime_count.passed) throw new Error('segmented prime total failed');

  report.real = {};
  for (let bi = 0; bi < BIN_COUNTS.length; bi++) {
    const bins = BIN_COUNTS[bi];
    report.real[String(bins)] = {};
    for (const horizon of TRAIN_HORIZONS) {
      const b0 = evaluateRealModel(windows, bi, horizon, 'b0');
      const bd = evaluateRealModel(windows, bi, horizon, 'bd');
      const bm = evaluateRealModel(windows, bi, horizon, 'bm');
      const deltaDead = b0.folds.map((f, i) => f.loss_bits - bd.folds[i].loss_bits);
      const deltaMask = bd.folds.map((f, i) => f.loss_bits - bm.folds[i].loss_bits);
      report.real[String(bins)][String(horizon)] = {
        b0, bd, bm,
        delta_b0_minus_bd: summarize(deltaDead),
        delta_b0_minus_bd_folds: deltaDead,
        delta_bd_minus_bm: summarize(deltaMask),
        delta_bd_minus_bm_folds: deltaMask,
      };
      console.log(`real bins=${bins} h=${horizon} delta(Bd-Bm)=${summarize(deltaMask).mean}`);
    }
    report.runtime_seconds = (performance.now() - started) / 1000;
    checkpoint(report);
  }

  const nullNegatives = makeEmptyNullNegatives(windows);
  report.null_control = { seeds: {}, summary: {} };
  for (const seed of NULL_SEEDS) {
    const t0 = performance.now();
    const selected = fillNullNegatives(windows, nullNegatives, seed);
    const seedResult = {};
    for (let bi = 0; bi < BIN_COUNTS.length; bi++) {
      const bins = BIN_COUNTS[bi];
      seedResult[String(bins)] = {};
      for (const horizon of TRAIN_HORIZONS) {
        const nullBm = evaluateNullMask(windows, nullNegatives, bi, horizon);
        const realBd = report.real[String(bins)][String(horizon)].bd;
        const deltas = realBd.folds.map((fold, i) => fold.loss_bits - nullBm.folds[i].loss_bits);
        seedResult[String(bins)][String(horizon)] = {
          delta_bd_minus_bm_mean: summarize(deltas).mean,
          delta_bd_minus_bm_folds: deltas,
          bm_loss_mean: nullBm.loss_bits.mean,
        };
      }
    }
    report.null_control.seeds[String(seed)] = seedResult;
    report.runtime_seconds = (performance.now() - started) / 1000;
    report.peak_rss_bytes_so_far = Math.max(report.peak_rss_bytes_so_far || 0, process.memoryUsage().rss);
    checkpoint(report);
    console.log(`null seed=${seed} selected_negatives=${selected} seconds=${((performance.now() - t0) / 1000).toFixed(2)} total_minutes=${(report.runtime_seconds / 60).toFixed(2)}`);
  }

  for (const bins of BIN_COUNTS) {
    report.null_control.summary[String(bins)] = {};
    for (const horizon of TRAIN_HORIZONS) {
      const values = NULL_SEEDS.map(seed => report.null_control.seeds[String(seed)][String(bins)][String(horizon)].delta_bd_minus_bm_mean);
      report.null_control.summary[String(bins)][String(horizon)] = summarize(values);
    }
  }
  report.verdict = verdictFromResults(report.real, report.null_control);
  report.anomaly_scan = {
    values_that_should_not_be_there: 'see verdict and per-window prevalence/squares',
    unexpected_symmetry: null,
    suspiciously_fast_convergence: null,
    region_specific_divergence: report.verdict.all_combinations.filter(x => Math.sign(x.observed) !== Math.sign(report.verdict.primary[0].observed)),
    residual_structure: report.verdict.all_combinations,
  };
  report.runtime_seconds = (performance.now() - started) / 1000;
  report.peak_rss_bytes = Math.max(report.peak_rss_bytes_so_far || 0, process.memoryUsage().rss);
  report.result_obtained = report.verdict;
  report.status = report.verdict.status;
  report.rigor_level = 'R1';
  report.observations = [
    'Twenty null seeds are an implementation/exploration control, not a p99 test.',
    'The common pos100 refinement preserves more positional information than each coarser bin; every shuffle remains inside the preregistered coarse stratum.',
    'A positive result would be finite predictive association of a compressed residue function, not information beyond residues, a parity-barrier result, RH evidence, or a primality test.',
  ];
  checkpoint(report);
  console.log(`status=${report.status}`);
  console.log(`runtime_seconds=${report.runtime_seconds.toFixed(2)} peak_rss_MiB=${(report.peak_rss_bytes / 2 ** 20).toFixed(1)}`);
  console.log('output=', REPORT_PATH);
}

try {
  main();
} catch (error) {
  console.error('[FALHOU]', error && error.stack ? error.stack : error);
  process.exitCode = 1;
}

