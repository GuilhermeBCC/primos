#!/usr/bin/env node
"use strict";

// B-005: sanity check numérico da ponte fatoração finita -> escala 1/log(x).
// Somente Node stdlib; não pretende provar PNT, Mertens ou RH.

const fs = require("fs");
const os = require("os");
const path = require("path");

const X_GRID = [10_000, 100_000, 1_000_000, 10_000_000, 100_000_000, 1_000_000_000];
const PI_GROUND_TRUTH = new Map([
  [1_000_000, 78_498],
  [10_000_000, 664_579],
  [100_000_000, 5_761_455],
  [1_000_000_000, 50_847_534],
]);
const DIRECT_GRID = [10_000, 100_000, 1_000_000];
const EULER_GAMMA = 0.5772156649015329;
const TARGETS = {
  pi_over_x_logx: 1,
  S_over_x_logx: 1,
  M_over_x_logx: 2 * Math.exp(-EULER_GAMMA),
  S_over_M: Math.exp(EULER_GAMMA) / 2,
};

const OUTPUT = path.resolve(
  __dirname,
  "..", "..", "relatorios",
  "b005_factorization_log_bridge_2026-08-03.json",
);

let peakRss = process.memoryUsage().rss;
function sampleMemory() {
  peakRss = Math.max(peakRss, process.memoryUsage().rss);
}

function sievePrimes(limit) {
  const composite = new Uint8Array(limit + 1);
  const primes = [];
  for (let p = 2; p <= limit; p += 1) {
    if (composite[p] === 0) {
      primes.push(p);
      if (p * p <= limit) {
        for (let m = p * p; m <= limit; m += p) composite[m] = 1;
      }
    }
  }
  sampleMemory();
  return primes;
}

// Transformada exata Lucy-Hedgehog: calcula pi(n) sem crivar até n.
function primePiLucy(n) {
  const r = Math.floor(Math.sqrt(n));
  const values = [];
  for (let i = 1; i <= r; i += 1) values.push(Math.floor(n / i));
  for (let v = values[values.length - 1] - 1; v >= 1; v -= 1) values.push(v);

  const s = new Map();
  for (const v of values) s.set(v, v - 1);
  for (let p = 2; p <= r; p += 1) {
    if (s.get(p) > s.get(p - 1)) {
      const sp = s.get(p - 1);
      const p2 = p * p;
      for (const v of values) {
        if (v < p2) break;
        s.set(v, s.get(v) - (s.get(Math.floor(v / p)) - sp));
      }
    }
  }
  sampleMemory();
  return s.get(n);
}

function upperBound(sorted, x) {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (sorted[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function directRoughCount(x, zPrimes) {
  const survives = new Uint8Array(x + 1);
  survives.fill(1, 1);
  for (const p of zPrimes) {
    for (let m = p; m <= x; m += p) survives[m] = 0;
  }
  let count = 0;
  for (let n = 1; n <= x; n += 1) count += survives[n];
  sampleMemory();
  return count;
}

function finiteMertensProduct(primes, z) {
  let product = 1;
  for (const p of primes) {
    if (p > z) break;
    product *= 1 - 1 / p;
  }
  return product;
}

function summarizeTrend(rows, field, target) {
  const selected = rows.filter((row) => row.x >= 1_000_000);
  const distances = selected.map((row) => Math.abs(row[field] - target));
  const stepsToward = distances.slice(1).filter((d, i) => d <= distances[i]).length;
  const stepsAway = distances.length - 1 - stepsToward;
  return {
    field,
    target,
    values_from_1e6: selected.map((row) => row[field]),
    absolute_distances_from_target: distances,
    steps_toward_target: stepsToward,
    steps_away_from_target: stepsAway,
    no_three_consecutive_contradictions: stepsAway < 3,
  };
}

function writeJson(payload) {
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
}

function main() {
  const started = process.hrtime.bigint();

  // Gates vêm antes de qualquer tabela interpretativa.
  const piChecks = [];
  const piCache = new Map();
  for (const [x, expected] of PI_GROUND_TRUTH) {
    const obtained = primePiLucy(x);
    piCache.set(x, obtained);
    piChecks.push({ x, expected, obtained, pass: obtained === expected });
  }

  const smallPrimes = sievePrimes(Math.floor(Math.sqrt(Math.max(...X_GRID))));
  const directChecks = [];
  for (const x of DIRECT_GRID) {
    const z = Math.floor(Math.sqrt(x));
    const primesToZ = smallPrimes.slice(0, upperBound(smallPrimes, z));
    const direct = directRoughCount(x, primesToZ);
    const piX = piCache.has(x) ? piCache.get(x) : primePiLucy(x);
    piCache.set(x, piX);
    const piZ = primePiLucy(z);
    const identity = 1 + piX - piZ;
    directChecks.push({ x, z, direct_count: direct, identity_count: identity, pass: direct === identity });
  }

  const gatesPass = piChecks.every((r) => r.pass) && directChecks.every((r) => r.pass);
  const groundTruth = {
    rule: "Nenhum resultado posterior é válido se algum gate falhar.",
    pi_lucy_hedgehog: piChecks,
    direct_S_identity: directChecks,
    all_pass: gatesPass,
  };

  if (!gatesPass) {
    sampleMemory();
    const payload = {
      ground_truth: groundTruth,
      status: "FALHOU_GROUND_TRUTH",
      valid_results: false,
      runtime_seconds: Number(process.hrtime.bigint() - started) / 1e9,
      peak_rss_bytes: peakRss,
    };
    writeJson(payload);
    process.stdout.write(`${JSON.stringify(payload)}\n`);
    process.exitCode = 1;
    return;
  }

  const rows = [];
  for (const x of X_GRID) {
    const z = Math.floor(Math.sqrt(x));
    const piX = piCache.has(x) ? piCache.get(x) : primePiLucy(x);
    piCache.set(x, piX);
    const piZ = primePiLucy(z);
    const S = 1 + piX - piZ;
    const product = finiteMertensProduct(smallPrimes, z);
    const M = x * product;
    const scale = x / Math.log(x);
    rows.push({
      x,
      z,
      pi_x: piX,
      pi_z: piZ,
      S_exact: S,
      mertens_product: product,
      M_marginal: M,
      x_over_ln_x: scale,
      pi_over_x_logx: piX / scale,
      S_over_x_logx: S / scale,
      M_over_x_logx: M / scale,
      S_over_M: S / M,
    });
  }

  const trends = [
    summarizeTrend(rows, "pi_over_x_logx", TARGETS.pi_over_x_logx),
    summarizeTrend(rows, "S_over_x_logx", TARGETS.S_over_x_logx),
    summarizeTrend(rows, "M_over_x_logx", TARGETS.M_over_x_logx),
    summarizeTrend(rows, "S_over_M", TARGETS.S_over_M),
  ];
  const last = rows[rows.length - 1];
  const exactCloserAt1e9 =
    Math.abs(last.S_over_x_logx - 1) < Math.abs(last.M_over_x_logx - 1);
  const marginalHasRightOrder = rows.every((row) =>
    Number.isFinite(row.M_over_x_logx) && row.M_over_x_logx > 0.5 && row.M_over_x_logx < 2,
  );
  const trendGate = trends.every((trend) => trend.no_three_consecutive_contradictions);

  const criteria = {
    ground_truth_and_direct_identity_pass: gatesPass,
    exact_S_closer_to_1_than_M_at_1e9: exactCloserAt1e9,
    marginal_product_has_order_1_over_log_on_grid: marginalHasRightOrder,
    no_target_trend_contradicted_at_three_consecutive_scales: trendGate,
    interpretation_does_not_call_experiment_a_proof: true,
  };

  const anomalies = [];
  for (const trend of trends) {
    if (trend.steps_away_from_target > 0) {
      anomalies.push({
        type: "convergencia_nao_monotona",
        field: trend.field,
        detail: `${trend.steps_away_from_target} passo(s) afastando-se do alvo entre 10^6 e 10^9`,
        level: "leve; convergência lenta era prevista",
      });
    }
  }
  if (anomalies.length === 0) {
    anomalies.push({ type: "nenhuma_anomalia_material", detail: "As quatro razões avançam sem reversão material no recorte a partir de 10^6." });
  }

  sampleMemory();
  const elapsed = Number(process.hrtime.bigint() - started) / 1e9;
  const success = Object.values(criteria).every(Boolean);
  const payload = {
    ground_truth: groundTruth,
    preregistered_targets: TARGETS,
    parameters: {
      x_grid: X_GRID,
      z_definition: "floor(sqrt(x))",
      prime_count_method: "exact Lucy-Hedgehog transform",
      product_method: "finite product over primes p <= z, primes sieved through floor(sqrt(1e9))",
      direct_S_grid: DIRECT_GRID,
    },
    results: rows,
    trend_checks: trends,
    anomalies_before_interpretation: anomalies,
    criteria,
    red_team_circularity: [
      { level: 1, name: "definicao_finita", statement: "Primo não possui divisor primo até sqrt(n); S=1+pi(x)-pi(z) é identidade finita." },
      { level: 2, name: "escala_de_crivo", statement: "Mertens dá ordem 1/ln(x), mas na borda z=sqrt(x) entrega a constante 2e^-gamma, não 1." },
      { level: 3, name: "normalizacao_exata", statement: "A constante assintótica 1 requer o termo principal do PNT (equivalentemente psi(x)~x); este experimento não o demonstra." },
      { level: 4, name: "RH", statement: "RH melhora o termo de erro e não é necessária para o termo principal 1/ln(x)." },
    ],
    conclusion: success
      ? "PASSOU em R1 como sanity check de teoremas conhecidos: a fatoração finita explica a escala 1/ln(x), enquanto a constante 1 exige a normalização global do PNT. Não é prova independente do PNT nem evidência de RH."
      : "INCONCLUSIVO/FALHOU segundo os critérios pré-registrados; não interpretar como evidência sobre PNT ou RH.",
    status: success ? "PASSOU_R1_SANITY_CHECK" : "INCONCLUSIVO_OU_FALHOU",
    valid_results: true,
    environment: {
      node: process.version,
      v8: process.versions.v8,
      platform: `${process.platform}-${process.arch}`,
      os_release: os.release(),
      cpu: os.cpus()[0]?.model ?? "desconhecida",
      logical_cpus: os.cpus().length,
      total_memory_bytes: os.totalmem(),
    },
    runtime_seconds: elapsed,
    peak_rss_bytes: peakRss,
    output_path: OUTPUT,
  };
  writeJson(payload);
  process.stdout.write(`${JSON.stringify({ status: payload.status, runtime_seconds: elapsed, peak_rss_bytes: peakRss, output: OUTPUT })}\n`);
  if (!success) process.exitCode = 2;
}

main();
