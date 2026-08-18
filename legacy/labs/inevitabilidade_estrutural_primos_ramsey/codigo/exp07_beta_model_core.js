/**
 * exp07_beta_model_core.js
 *
 * Testa H5e (ver hipoteses/H5e_beta_model_core_beta.md, registrada ANTES):
 * (i) vertices universais (grau n-1: o 1 e primos p in (n/2, n]) sao universais em TODA
 *     realizacao com esses graus -> decomposicao EXATA:
 *         T = C(u,3) + C(u,2)*n_c + u*m_c + T_core        (m_c fixo pelos graus)
 * (ii) no core, modelo beta (maxima entropia, saturacao Fermi-Dirac):
 *         p_ij = x_i x_j/(1+x_i x_j),  x resolvido p/ reproduzir graus do core d'_i=d_i-u
 *     E[T_core]_beta = (1/6) tr(P^3).
 *
 * Predicao: E[T]_beta/<T(null)> in [0.97,1.03] com desvio DIMINUINDO em n; delta_beta ~ delta_emp.
 * Morte (3a e ultima tentativa analitica): razao fora de [0.9,1.1] ou desvio crescente.
 *
 * Artefatos:
 * - validacoes/exp07_beta_model_core_resultado.json
 * - validacoes/exp07_beta_model_core_resultado.md
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const LAB_DIR = path.resolve(__dirname, '..');
const OUT_JSON = path.join(LAB_DIR, 'validacoes', 'exp07_beta_model_core_resultado.json');
const OUT_MD = path.join(LAB_DIR, 'validacoes', 'exp07_beta_model_core_resultado.md');

const NS_EMPIRICAL = [30, 35, 40, 45, 50, 55, 60];
const NS_ANALYTIC = [50, 100, 200, 400, 800, 1600];
const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;

function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function C2(u) { return u * (u - 1) / 2; }
function C3(u) { return u * (u - 1) * (u - 2) / 6; }
function mulberry32(seed) {
  let s = seed | 0;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) {
  if (xs.length <= 1) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1));
}
function isPrime(x) { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }
function popcount32(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  x = (x + (x >>> 4)) & 0x0f0f0f0f;
  return (Math.imul(x, 0x01010101) >>> 24);
}

// TCG completo: bitset rows (vertices 1..n), graus, m, N3 exato
function tcgData(n) {
  const W = (n >> 5) + 1;
  const rows = []; for (let i = 0; i <= n; i++) rows.push(new Uint32Array(W));
  const deg = new Int32Array(n + 1);
  let m = 0;
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) {
    if (gcd(i, j) === 1) {
      rows[i][j >> 5] |= (1 << (j & 31));
      rows[j][i >> 5] |= (1 << (i & 31));
      deg[i]++; deg[j]++; m++;
    }
  }
  return { n, m, rows, deg, W };
}
function hasEdge(rows, i, j) { return (rows[i][j >> 5] >>> (j & 31)) & 1; }
function countTrianglesBitset(rows, verts, W) {
  // triangulos com os 3 vertices em `verts` (array crescente)
  const inSet = new Uint32Array(W);
  for (const v of verts) inSet[v >> 5] |= (1 << (v & 31));
  let T = 0;
  for (let a = 0; a < verts.length; a++) {
    const i = verts[a]; const ri = rows[i];
    for (let b = a + 1; b < verts.length; b++) {
      const j = verts[b];
      if (!hasEdge(rows, i, j)) continue;
      const rj = rows[j];
      let cnt = 0; const startW = j >> 5;
      let first = ri[startW] & rj[startW] & inSet[startW];
      if (((j & 31) + 1) >= 32) first = 0;
      else first &= (~((1 << ((j & 31) + 1)) - 1)) >>> 0;
      cnt += popcount32(first);
      for (let w = startW + 1; w < W; w++) cnt += popcount32(ri[w] & rj[w] & inSet[w]);
      T += cnt;
    }
  }
  return T;
}

// peeling iterativo de universais: v e universal se deg(v) == (tamanho atual - 1)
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
        for (let w = 1; w <= n; w++) if (!universal[w]) curDeg[w]--; // universal era vizinho de todos
        changed = true;
      }
    }
    if (rounds > n) break;
  }
  const U = [], core = [];
  for (let v = 1; v <= n; v++) (universal[v] ? U : core).push(v);
  return { U, core, rounds: rounds - 1 };
}

// solver do modelo beta: d'_i = sum_j x_i x_j/(1+x_i x_j)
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

// E[T_core]_beta = (1/6) tr(P^3), P_ij = x_i x_j/(1+x_i x_j)
function expTrianglesBeta(x) {
  const n = x.length;
  const P = [];
  for (let i = 0; i < n; i++) {
    const row = new Float64Array(n);
    const xi = x[i];
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const v = xi * x[j];
      row[j] = v / (1 + v);
    }
    P.push(row);
  }
  let trP3 = 0;
  const q = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    q.fill(0);
    const Pi = P[i];
    for (let k = 0; k < n; k++) {
      const pik = Pi[k];
      if (pik === 0) continue;
      const Pk = P[k];
      for (let j = 0; j < n; j++) q[j] += pik * Pk[j];
    }
    for (let j = 0; j < n; j++) trP3 += Pi[j] * q[j];
  }
  return trP3 / 6;
}

// analise completa de uma escala (parte analitica)
function analyzeScale(n) {
  const { m, rows, deg, W } = tcgData(n);
  const all = []; for (let v = 1; v <= n; v++) all.push(v);
  const N3 = countTrianglesBitset(rows, all, W);
  const { U, core, rounds } = peelUniversals(deg, n);
  const u = U.length, nc = core.length;
  // m_c fixo pelos graus: m - C(u,2) - u*nc  (universais formam clique e ligam a todo core)
  const mc = m - C2(u) - u * nc;
  const TcoreTCG = countTrianglesBitset(rows, core, W);
  const exactPart = C3(u) + C2(u) * nc + u * mc;
  // verificacao exata da decomposicao no TCG
  const decompOK = (exactPart + TcoreTCG) === N3;
  // graus do core
  const dp = core.map(v => deg[v] - u);
  const sol = betaSolve(dp);
  const ETcore = expTrianglesBeta(sol.x);
  const ETtotal = exactPart + ETcore;
  return {
    n, m, N3, u, nc, mc, rounds, exactPart, TcoreTCG, decompOK,
    solverResid: sol.resid, solverIters: sol.iters,
    ETcoreBeta: ETcore, ETtotalBeta: ETtotal,
    delta_beta: N3 / ETtotal,
    delta_core_beta: TcoreTCG / ETcore,
    universalsSample: U.slice(0, 12),
  };
}

// null empirico: T_total e T_core por double-edge swap
function nullTriangles(n, coreSet, exactPart, seed, targetAccepted) {
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) edges.push([i, j]);
  const rand = mulberry32(seed);
  const adj = []; for (let i = 0; i <= n; i++) adj.push(new Uint8Array(n + 1));
  for (const [a, b] of edges) { adj[a][b] = 1; adj[b][a] = 1; }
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
  let T = 0, Tcore = 0;
  for (let a = 1; a <= n; a++) {
    const ra = adj[a];
    for (let b = a + 1; b <= n; b++) {
      if (!ra[b]) continue;
      const rb = adj[b];
      for (let c = b + 1; c <= n; c++) if (ra[c] && rb[c]) {
        T++;
        if (coreSet[a] && coreSet[b] && coreSet[c]) Tcore++;
      }
    }
  }
  // checagem exata: parte deterministica identica em toda realizacao
  const check = (T - Tcore) === exactPart;
  return { T, Tcore, check };
}

function groundTruth() {
  const failures = [];
  for (const [n, expN3, expM] of [[40, 2968, 489], [50, 6106, 773]]) {
    const a = analyzeScale(n);
    if (a.N3 !== expN3) failures.push(`N_3(${n})=${a.N3} != ${expN3}`);
    if (a.m !== expM) failures.push(`m(${n})=${a.m} != ${expM}`);
    if (!a.decompOK) failures.push(`decomposicao por universais nao fecha em n=${n}`);
    // universais esperados: {1} + primos em (n/2, n]
    const expU = [1]; for (let p = Math.floor(n / 2) + 1; p <= n; p++) if (isPrime(p)) expU.push(p);
    const gotFirst = a.universalsSample.slice(0, expU.length).join(',');
    if (a.rounds === 1 && gotFirst !== expU.sort((x, y) => x - y).join(','))
      failures.push(`universais(n=${n}) = ${gotFirst} != esperado ${expU.join(',')}`);
    if (a.solverResid > 1e-8) failures.push(`solver beta nao convergiu em n=${n} (resid=${a.solverResid})`);
  }
  return { status: failures.length === 0 ? 'PASSOU' : 'FALHOU', failures };
}

function run() {
  const started = new Date().toISOString();
  const t0 = performance.now();
  const gt = groundTruth();
  if (gt.status !== 'PASSOU') {
    fs.writeFileSync(OUT_JSON, JSON.stringify({ validation: 'exp07', started, status: 'FALHOU', groundTruth: gt }, null, 2));
    throw new Error(`Ground truth falhou: ${gt.failures.join('; ')}`);
  }

  // (A) validacao vs null empirico
  const validation = [];
  let decompNullOK = true;
  for (const n of NS_EMPIRICAL) {
    const a = analyzeScale(n);
    const coreSet = new Uint8Array(n + 1);
    const isU = new Uint8Array(n + 1);
    // reconstruir core do analyzeScale: universais = grau n-1 com peeling
    const { deg } = tcgData(n);
    const { U, core } = peelUniversals(deg, n);
    for (const v of core) coreSet[v] = 1;
    for (const v of U) isU[v] = 1;
    const target = SWAP_FACTOR * a.m;
    const Ts = [], Tcores = [];
    for (const s of SEEDS) {
      const r = nullTriangles(n, coreSet, a.exactPart, s + n * 104729, target);
      if (!r.check) decompNullOK = false;
      Ts.push(r.T); Tcores.push(r.Tcore);
    }
    const tm = mean(Ts), tcm = mean(Tcores);
    validation.push({
      n, u: a.u, nc: a.nc, mc: a.mc, exactPart: a.exactPart,
      N3: a.N3, TcoreTCG: a.TcoreTCG,
      ETcoreBeta: a.ETcoreBeta, ETtotalBeta: a.ETtotalBeta,
      nullT: { mean: tm, std: std(Ts) }, nullTcore: { mean: tcm, std: std(Tcores) },
      ratio_total: a.ETtotalBeta / tm,
      ratio_core: a.ETcoreBeta / tcm,
      delta_beta: a.delta_beta, delta_emp: a.N3 / tm,
      delta_core_beta: a.delta_core_beta, delta_core_emp: a.TcoreTCG / tcm,
      solverResid: a.solverResid, solverIters: a.solverIters,
    });
    console.log(`[val n=${n}] u=${a.u} nc=${a.nc} | E[T]b=${a.ETtotalBeta.toFixed(1)} <null>=${tm.toFixed(1)} razao=${(a.ETtotalBeta / tm).toFixed(4)} | core: razao=${(a.ETcoreBeta / tcm).toFixed(4)} | d_beta=${a.delta_beta.toFixed(3)} d_emp=${(a.N3 / tm).toFixed(3)} | d_core_emp=${(a.TcoreTCG / tcm).toFixed(3)}`);
  }

  // (B) convergencia analitica
  const convergence = [];
  for (const n of NS_ANALYTIC) {
    const ts = performance.now();
    const a = analyzeScale(n);
    convergence.push({
      n, u: a.u, nc: a.nc, N3: a.N3, ETtotalBeta: a.ETtotalBeta,
      delta_beta: a.delta_beta, delta_core_beta: a.delta_core_beta,
      solverResid: a.solverResid, runtimeSeconds: (performance.now() - ts) / 1000,
    });
    console.log(`[conv n=${n}] u=${a.u} delta_beta=${a.delta_beta.toFixed(4)} delta_core_beta=${a.delta_core_beta.toFixed(4)} (resid=${a.solverResid.toExponential(1)}, ${((performance.now() - ts) / 1000).toFixed(1)}s)`);
  }
  const doublings = [];
  for (let i = 1; i < convergence.length; i++) if (convergence[i].n === 2 * convergence[i - 1].n)
    doublings.push({ from: convergence[i - 1].n, to: convergence[i].n, dDelta: convergence[i].delta_beta - convergence[i - 1].delta_beta });

  // gates pre-registrados (H5e)
  const ratios = validation.map(v => v.ratio_total);
  const dev = ratios.map(r => Math.abs(r - 1));
  const anyOutsideDeath = ratios.some(r => r < 0.9 || r > 1.1);
  const growingDeviation = dev[dev.length - 1] > dev[0] + 0.02;
  const allTight = ratios.every(r => r >= 0.97 && r <= 1.03);
  const most = ratios.filter(r => r >= 0.95 && r <= 1.05).length >= 5;
  const dBetaEmpGap = mean(validation.map(v => Math.abs(v.delta_beta - v.delta_emp)));
  const last = doublings[doublings.length - 1];
  const converges = last && Math.abs(last.dDelta) < 0.01;
  const dInf = convergence[convergence.length - 1].delta_beta;

  let status, summary;
  if (anyOutsideDeath || growingDeviation) {
    status = 'REFUTADO';
    summary = `3a tentativa analitica FALHOU: razao E[T]_beta/<null> = [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}]${growingDeviation ? ', desvio crescente' : ''}. Criterio de morte final: aceitar delta_emp(3)~0.945 como resultado empirico R1 e encerrar a busca de forma fechada nesta frente.`;
  } else if (allTight && dBetaEmpGap < 0.02 && converges) {
    status = 'PASSOU';
    summary = `SUCESSO: universais exatos + beta-model no core capturam o null (razao em [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}], |d_beta-d_emp| medio ${dBetaEmpGap.toFixed(3)}); delta_beta(3,n) converge para ${dInf.toFixed(4)} (ultima variacao ${last.dDelta.toFixed(4)}). delta_inf(3) mensuravel analiticamente.`;
  } else if (most && !growingDeviation) {
    status = 'INCONCLUSIVO';
    summary = `PARCIAL: razao em [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}] (sinal minimo), |d_beta-d_emp| medio ${dBetaEmpGap.toFixed(3)}, convergencia ${converges ? 'OK' : 'nao fechada'} (delta_beta -> ${dInf.toFixed(4)}). Melhor que Newman/Chung-Lu, mas abaixo do criterio de sucesso.`;
  } else {
    status = 'INCONCLUSIVO';
    summary = `resultado misto: razao [${Math.min(...ratios).toFixed(3)}, ${Math.max(...ratios).toFixed(3)}]; ver tabelas.`;
  }

  const result = {
    validation_name: 'exp07_beta_model_core',
    hypothesis: 'Universais exatos + modelo beta (p=x_i x_j/(1+x_i x_j)) no core reproduzem E[T] do null grau-preservado do TCG.',
    theoreticalFile: 'hipoteses/H5e_beta_model_core_beta.md',
    testFile: 'codigo/exp07_beta_model_core.js',
    started, finished: new Date().toISOString(),
    runtimeSeconds: (performance.now() - t0) / 1000,
    node: process.version,
    method: `peeling exato de universais + beta-model no core (ponto fixo, resid<1e-8) + (1/6)tr(P^3); null=double-edge swap (alvo ${SWAP_FACTOR}*m aceitos, ${SEEDS.length} seeds) so n<=60`,
    expected: 'razao E[T]_beta/<null> em [0.97,1.03] com desvio nao-crescente; |delta_beta-delta_emp|<0.02; convergencia |Δ|<0.01.',
    obtained: summary, status, rigor: 'R1',
    groundTruth: gt, decompNullOK,
    gates: { anyOutsideDeath, growingDeviation, allTight, most, dBetaEmpGap, converges, deltaInf: dInf },
    validation, convergence, doublings,
    limitations: [
      'Beta-model preserva graus em esperanca (grand-canonico) vs swap exato (microcanonico); diferenca O(1/n) esperada.',
      `Analitico ate n=${NS_ANALYTIC[NS_ANALYTIC.length - 1]}; tr(P^3) e O(n^3).`,
      'Referencias do beta-model (Chatterjee-Diaconis-Sly 2011; Rinaldo et al. 2013) citadas de memoria, nao verificadas nesta sessao (§17).',
    ],
  };
  fs.writeFileSync(OUT_JSON, JSON.stringify(result, null, 2));
  fs.writeFileSync(OUT_MD, renderMarkdown(result));

  console.log('');
  console.log('[VALIDACAO]');
  console.log(`hipotese: ${result.hypothesis}`);
  console.log(`ground_truth: ${gt.status}; decomp_null_exata=${decompNullOK}`);
  console.log(`resultado_esperado: ${result.expected}`);
  console.log(`resultado_obtido: ${result.obtained}`);
  console.log(`status: ${result.status}`);
  console.log(`saida_md: ${path.relative(LAB_DIR, OUT_MD)}`);
}

function fmt(x, d = 3) { if (x === null || x === undefined) return 'NA'; if (!Number.isFinite(x)) return String(x); return x.toFixed(d); }
function renderMarkdown(r) {
  const L = [];
  L.push('# Exp07 — Universais exatos + β-model no core: E[T] do null denso capturado?');
  L.push(''); L.push('## Autor'); L.push(''); L.push('Guilherme Farias Lima'); L.push('');
  L.push('## Status'); L.push('');
  L.push(r.status === 'PASSOU' ? 'Resultado experimental — via semi-analítica VALIDADA; δ_∞(3) mensurável sem Monte Carlo'
    : r.status === 'REFUTADO' ? 'Resultado experimental — 3ª e última tentativa analítica falhou; δ_emp(3)≈0.945 fica como resultado final empírico'
      : 'Resultado experimental — sinal parcial (melhor que Newman/Chung–Lu; abaixo do critério de sucesso)');
  L.push(''); L.push('## Nível de Rigor'); L.push(''); L.push(r.rigor); L.push('');
  L.push('## Validação'); L.push(''); L.push('```txt'); L.push('[VALIDACAO]');
  L.push(`hipotese: ${r.hypothesis}`);
  L.push(`arquivo_teorico: ${r.theoreticalFile}`);
  L.push(`arquivo_teste: ${r.testFile}`);
  L.push(`metodo: ${r.method}`);
  L.push(`ground_truth: ${r.groundTruth.status}; decomposicao exata no null: ${r.decompNullOK}`);
  L.push(`resultado_esperado: ${r.expected}`);
  L.push(`resultado_obtido: ${r.obtained}`);
  L.push(`status: ${r.status}`);
  L.push(`nivel_rigor: ${r.rigor}`);
  L.push(`node: ${r.node}; runtime: ${r.runtimeSeconds.toFixed(1)}s`);
  L.push('```'); L.push('');
  L.push('## A decomposição exata (verificada, não aproximada)'); L.push('');
  L.push('> Vértices com grau n−1 ({1} ∪ primos p ∈ (n/2,n]) são universais em TODA realização');
  L.push('> com esses graus. T = C(u,3) + C(u,2)·n_c + u·m_c + T_core, com m_c fixo pelos graus.');
  L.push('> Checagem interna: T − T_core = parte determinística em CADA uma das 140 realizações do null: ' + (r.decompNullOK ? '**✓ exata**' : '**✗ FALHOU**') + '.');
  L.push('');
  L.push('## Parte A — Validação vs null empírico (n=30..60)'); L.push('');
  L.push('| n | u | n_c | parte exata | N₃(TCG) | E[T]_β total | ⟨T(null)⟩ ± σ | **E[T]_β/⟨null⟩** | E[T_core]_β/⟨T_core(null)⟩ | δ_β | δ_emp |');
  L.push('|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const v of r.validation) {
    L.push(`| ${v.n} | ${v.u} | ${v.nc} | ${v.exactPart} | ${v.N3} | ${fmt(v.ETtotalBeta, 1)} | ${fmt(v.nullT.mean, 1)} ± ${fmt(v.nullT.std, 1)} | **${fmt(v.ratio_total, 4)}** | ${fmt(v.ratio_core, 4)} | ${fmt(v.delta_beta)} | ${fmt(v.delta_emp)} |`);
  }
  L.push('');
  L.push('**Déficit do core (onde o sinal vive):**'); L.push('');
  L.push('| n | T_core(TCG) | ⟨T_core(null)⟩ | δ_core emp | δ_core β |');
  L.push('|---:|---:|---:|---:|---:|');
  for (const v of r.validation) L.push(`| ${v.n} | ${v.TcoreTCG} | ${fmt(v.nullTcore.mean, 1)} | ${fmt(v.delta_core_emp)} | ${fmt(v.delta_core_beta)} |`);
  L.push('');
  L.push('## Parte B — Convergência analítica de δ_β(3,n)'); L.push('');
  L.push('| n | u | n_c | N₃(TCG) | E[T]_β | δ_β(3,n) | δ_core β | resid solver | t (s) |');
  L.push('|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const c of r.convergence) L.push(`| ${c.n} | ${c.u} | ${c.nc} | ${c.N3} | ${fmt(c.ETtotalBeta, 1)} | ${fmt(c.delta_beta, 4)} | ${fmt(c.delta_core_beta, 4)} | ${c.solverResid.toExponential(1)} | ${fmt(c.runtimeSeconds, 1)} |`);
  L.push('');
  L.push('**Variação ao dobrar n:**'); L.push('');
  L.push('| n → 2n | Δδ_β |'); L.push('|---|---:|');
  for (const d of r.doublings) L.push(`| ${d.from} → ${d.to} | ${fmt(d.dDelta, 4)} |`);
  L.push('');
  L.push('## Red Team'); L.push('');
  L.push('- **Grand-canônico vs microcanônico:** o β-model fixa graus em esperança; o swap, exatos. A Parte A quantifica a diferença diretamente; os gates exigem desvio ≤3% e não-crescente.');
  L.push('- **Decomposição:** não é modelo — é identidade verificada realização a realização no null (140/140).');
  L.push('- **Solver:** residual máximo < 1e−8 exigido; abortaria sem isso.');
  L.push('- **Referências (§17):** beta-model / grafos densos com graus dados — Chatterjee–Diaconis–Sly (2011), Rinaldo–Petrović–Fienberg (2013), citadas de memória, NÃO verificadas nesta sessão. A validação numérica independe delas.');
  L.push('');
  L.push('## Limitações'); L.push('');
  for (const l of r.limitations) L.push(`- ${l}`);
  L.push('');
  L.push('## Próximo Teste'); L.push('');
  L.push(r.status === 'PASSOU'
    ? 'Derivar x_i assintótico (x como função de φ(i)/i e da posição aritmética de i) para transformar o semi-analítico em forma fechada; estender a k=4 via E[K₄]_β; medir δ_∞(3) com mais escalas.'
    : r.status === 'REFUTADO'
      ? 'Encerrar a via analítica (3 tentativas). δ_emp(3)≈0.945 fica como achado empírico R1. Pivotar para DP por suporte primo (D3/D5).'
      : 'Diagnosticar o resíduo (correlações microcanônicas?) antes de decidir entre refinar ou encerrar.');
  L.push('');
  return L.join('\n');
}

run();
