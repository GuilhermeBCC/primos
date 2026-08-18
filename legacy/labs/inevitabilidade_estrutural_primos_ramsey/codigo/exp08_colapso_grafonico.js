/**
 * exp08_colapso_grafonico.js
 *
 * Testa H5f (ver hipoteses/H5f_colapso_grafonico_beta.md, registrada ANTES):
 * os multiplicadores x_i do beta-model (Exp07) colapsam numa funcao de g_i=phi(i)/i?
 * Se sim, delta_inf(3) reduz a uma integral 1D na distribuicao de g, sem matriz n x n.
 *
 * Metodo:
 *  1. TCG_n -> peeling de universais -> core; beta-solve -> x_i (reproduz Exp07).
 *  2. g_i = phi(i)/i (via crivo do menor fator primo).
 *  3. Colapso: bins de g; CV intra-bin de x (e do grau) -> x e funcao de g?
 *  4. Aplicar colapso: xi(g)=media de x no bin; recomputar E[T_core] com x_colapsado;
 *     delta_colapso = N3/(parte_exata+E[T_core]_colapsado) vs delta_beta (Exp07).
 *
 * Artefatos:
 * - validacoes/exp08_colapso_grafonico_resultado.json
 * - validacoes/exp08_colapso_grafonico_resultado.md
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const LAB_DIR = path.resolve(__dirname, '..');
const OUT_JSON = path.join(LAB_DIR, 'validacoes', 'exp08_colapso_grafonico_resultado.json');
const OUT_MD = path.join(LAB_DIR, 'validacoes', 'exp08_colapso_grafonico_resultado.md');

const NS = [200, 400, 800];
const NBINS = 40;

function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function C2(u) { return u * (u - 1) / 2; }
function C3(u) { return u * (u - 1) * (u - 2) / 6; }
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
function median(xs) { if (!xs.length) return null; const s = xs.slice().sort((a, b) => a - b); const h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; }
function isPrime(x) { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }
function popcount32(x) { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); x = (x + (x >>> 4)) & 0x0f0f0f0f; return (Math.imul(x, 0x01010101) >>> 24); }

// phi(i)/i via crivo do menor fator primo (SPF) -> radical -> produto (1-1/p)
function totientRatios(n) {
  const spf = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) if (!spf[i]) for (let j = i; j <= n; j += i) if (!spf[j]) spf[j] = i;
  const g = new Float64Array(n + 1); g[1] = 1;
  for (let i = 2; i <= n; i++) {
    let m = i, r = 1;
    while (m > 1) { const p = spf[m]; r *= (1 - 1 / p); while (m % p === 0) m = (m / p) | 0; }
    g[i] = r;
  }
  return g;
}

function tcgData(n) {
  const W = (n >> 5) + 1;
  const rows = []; for (let i = 0; i <= n; i++) rows.push(new Uint32Array(W));
  const deg = new Int32Array(n + 1);
  let m = 0;
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) {
    rows[i][j >> 5] |= (1 << (j & 31)); rows[j][i >> 5] |= (1 << (i & 31)); deg[i]++; deg[j]++; m++;
  }
  return { n, m, rows, deg, W };
}
function hasEdge(rows, i, j) { return (rows[i][j >> 5] >>> (j & 31)) & 1; }
function countTrianglesBitset(rows, verts, W) {
  const inSet = new Uint32Array(W); for (const v of verts) inSet[v >> 5] |= (1 << (v & 31));
  let T = 0;
  for (let a = 0; a < verts.length; a++) {
    const i = verts[a]; const ri = rows[i];
    for (let b = a + 1; b < verts.length; b++) {
      const j = verts[b]; if (!hasEdge(rows, i, j)) continue;
      const rj = rows[j]; let cnt = 0; const sW = j >> 5;
      let first = ri[sW] & rj[sW] & inSet[sW];
      if (((j & 31) + 1) >= 32) first = 0; else first &= (~((1 << ((j & 31) + 1)) - 1)) >>> 0;
      cnt += popcount32(first);
      for (let w = sW + 1; w < W; w++) cnt += popcount32(ri[w] & rj[w] & inSet[w]);
      T += cnt;
    }
  }
  return T;
}
function peelUniversals(deg, n) {
  const universal = new Uint8Array(n + 1);
  let removed = 0, changed = true, rounds = 0;
  const curDeg = Int32Array.from(deg);
  while (changed) {
    changed = false; rounds++;
    const curSize = n - removed;
    for (let v = 1; v <= n; v++) if (!universal[v] && curDeg[v] === curSize - 1) {
      universal[v] = 1; removed++;
      for (let w = 1; w <= n; w++) if (!universal[w]) curDeg[w]--;
      changed = true;
    }
    if (rounds > n) break;
  }
  const U = [], core = [];
  for (let v = 1; v <= n; v++) (universal[v] ? U : core).push(v);
  return { U, core };
}
// beta-solve para graus alvo dp[]; retorna x[]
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
      const xi = x[i]; let Si = 0, gi = 0;
      for (let j = 0; j < n; j++) { if (j === i) continue; const d = 1 + xi * x[j]; Si += x[j] / d; gi += (xi * x[j]) / d; }
      xn[i] = Si > 0 ? dp[i] / Si : 0;
      const r = Math.abs(gi - dp[i]); if (r > maxres) maxres = r;
    }
    x.set(xn); resid = maxres;
    if (resid < 1e-8) break;
  }
  return { x, resid, iters: it };
}
// E[T] a partir de x[] (core): (1/6) tr(P^3)
function expTrianglesFromX(x) {
  const n = x.length; const P = [];
  for (let i = 0; i < n; i++) { const row = new Float64Array(n); const xi = x[i]; for (let j = 0; j < n; j++) { if (i === j) continue; const v = xi * x[j]; row[j] = v / (1 + v); } P.push(row); }
  let trP3 = 0; const q = new Float64Array(n);
  for (let i = 0; i < n; i++) { q.fill(0); const Pi = P[i]; for (let k = 0; k < n; k++) { const pik = Pi[k]; if (pik === 0) continue; const Pk = P[k]; for (let j = 0; j < n; j++) q[j] += pik * Pk[j]; } for (let j = 0; j < n; j++) trP3 += Pi[j] * q[j]; }
  return trP3 / 6;
}

function analyze(n, gAll) {
  const { m, rows, deg, W } = tcgData(n);
  const all = []; for (let v = 1; v <= n; v++) all.push(v);
  const N3 = countTrianglesBitset(rows, all, W);
  const { U, core } = peelUniversals(deg, n);
  const u = U.length, nc = core.length;
  const mc = m - C2(u) - u * nc;
  const TcoreTCG = countTrianglesBitset(rows, core, W);
  const exactPart = C3(u) + C2(u) * nc + u * mc;
  const dp = core.map(v => deg[v] - u);
  const g = core.map(v => gAll[v]);
  const { x, resid } = betaSolve(dp);

  // colapso: bins de g em [gmin,gmax]; CV intra-bin de x e de grau
  const gmin = Math.min(...g), gmax = Math.max(...g);
  const binOf = gv => Math.min(NBINS - 1, Math.max(0, Math.floor((gv - gmin) / (gmax - gmin) * NBINS)));
  const binX = Array.from({ length: NBINS }, () => []);
  const binD = Array.from({ length: NBINS }, () => []);
  for (let i = 0; i < core.length; i++) { const b = binOf(g[i]); binX[b].push(x[i]); binD[b].push(dp[i]); }
  const cvX = [], cvD = [], binMeanX = new Array(NBINS).fill(null);
  for (let b = 0; b < NBINS; b++) {
    if (binX[b].length >= 5) {
      const mx = mean(binX[b]); binMeanX[b] = mx;
      if (mx > 0) cvX.push(std(binX[b]) / mx);
      const md = mean(binD[b]); if (md > 0) cvD.push(std(binD[b]) / md);
    } else if (binX[b].length >= 1) binMeanX[b] = mean(binX[b]);
  }
  // aplica colapso: x_colapsado[i] = media de x no bin de g_i
  const xCol = new Float64Array(core.length);
  for (let i = 0; i < core.length; i++) { const b = binOf(g[i]); xCol[i] = binMeanX[b] != null ? binMeanX[b] : x[i]; }
  const ETcoreActual = expTrianglesFromX(x);
  const ETcoreCol = expTrianglesFromX(xCol);

  return {
    n, m, N3, u, nc, mc, exactPart, TcoreTCG, solverResid: resid,
    gmin, gmax,
    cvX_median: median(cvX), cvX_max: cvX.length ? Math.max(...cvX) : null, binsUsed: cvX.length,
    cvD_median: median(cvD),
    ETcoreActual, ETcoreCol,
    ratio_col_actual: ETcoreCol / ETcoreActual,
    delta_beta: N3 / (exactPart + ETcoreActual),
    delta_collapse: N3 / (exactPart + ETcoreCol),
  };
}

function groundTruth(gAll) {
  const failures = [];
  // g conferido por fatoracao para i pequenos
  const checks = [[6, (1 / 2) * (2 / 3)], [12, (1 / 2) * (2 / 3)], [30, (1 / 2) * (2 / 3) * (4 / 5)], [7, 6 / 7], [1, 1]];
  for (const [i, val] of checks) if (Math.abs(gAll[i] - val) > 1e-12) failures.push(`g(${i})=${gAll[i]} != ${val}`);
  // delta_beta deve bater Exp07 aproximadamente (n=200:0.9357, 400:0.9304, 800:0.9301)
  return { status: failures.length === 0 ? 'PASSOU' : 'FALHOU', failures };
}

function run() {
  const started = new Date().toISOString();
  const t0 = performance.now();
  const gAll = totientRatios(Math.max(...NS));
  const gt = groundTruth(gAll);
  if (gt.status !== 'PASSOU') {
    fs.writeFileSync(OUT_JSON, JSON.stringify({ validation: 'exp08', started, status: 'FALHOU', groundTruth: gt }, null, 2));
    throw new Error(`Ground truth falhou: ${gt.failures.join('; ')}`);
  }
  // referencia Exp07 para delta_beta
  const ref = { 200: 0.9357, 400: 0.9304, 800: 0.9301 };

  const scales = [];
  for (const n of NS) {
    const gN = totientRatios(n);
    const a = analyze(n, gN);
    a.delta_beta_ref = ref[n] || null;
    a.delta_beta_matchesRef = ref[n] ? Math.abs(a.delta_beta - ref[n]) < 0.002 : null;
    scales.push(a);
    console.log(`[n=${n}] CV_x med=${a.cvX_median.toFixed(3)} max=${a.cvX_max.toFixed(3)} | ET_col/ET_act=${a.ratio_col_actual.toFixed(4)} | d_beta=${a.delta_beta.toFixed(4)} (ref ${ref[n]}) d_colapso=${a.delta_collapse.toFixed(4)} | resid=${a.solverResid.toExponential(1)}`);
  }

  // avaliacao H5f: colapso bom (CV med < 0.10) e integral bate (delta_collapse ~ delta_beta ±0.01)
  const cvMed = scales.map(s => s.cvX_median);
  const collapseTight = cvMed.every(c => c < 0.10);
  const collapseMinimal = cvMed.every(c => c < 0.25);
  const integralOK = scales.every(s => Math.abs(s.delta_collapse - s.delta_beta) < 0.01);
  const refOK = scales.every(s => s.delta_beta_matchesRef !== false);

  let status, summary;
  if (!refOK) {
    status = 'FALHOU';
    summary = `recomputacao de delta_beta NAO bate Exp07 (bug?): ${scales.map(s => `n=${s.n}:${s.delta_beta.toFixed(4)}vs${s.delta_beta_ref}`).join(', ')}.`;
  } else if (collapseTight && integralOK) {
    status = 'PASSOU';
    summary = `COLAPSO CONFIRMADO: x_i e funcao de g=phi/i (CV intra-bin mediano ${median(cvMed).toFixed(3)} < 0.10) e o colapso preserva a contagem de triangulos (delta_colapso ~ delta_beta, dif < 0.01). delta_inf(3) reduz a integral 1D na distribuicao de phi(n)/n.`;
  } else if (collapseMinimal && integralOK) {
    status = 'INCONCLUSIVO';
    summary = `COLAPSO PARCIAL: CV intra-bin mediano ${median(cvMed).toFixed(3)} (em [0.10,0.25]) — x depende de g mas com residuo nao-desprezivel (estrutura do radical). A integral ainda reproduz delta_beta (dif<0.01), entao o residuo quase nao afeta triangulos. Reduzir a integral 1D e defensavel com ressalva.`;
  } else if (!collapseMinimal) {
    status = 'REFUTADO';
    summary = `SEM COLAPSO: CV intra-bin mediano ${median(cvMed).toFixed(3)} > 0.25 — x NAO e funcao de g; delta_inf(3) exige a estrutura fina do radical. Criterio de morte da H5f. delta_inf(3)~0.929 permanece constante numerica (Exp07).`;
  } else {
    status = 'INCONCLUSIVO';
    summary = `colapso ok mas integral nao reproduz delta_beta (dif >= 0.01): o residuo do colapso afeta a contagem de triangulos. Ver tabela.`;
  }

  const result = {
    validation_name: 'exp08_colapso_grafonico',
    hypothesis: 'x_i do beta-model colapsa em xi(g=phi(i)/i); delta_inf(3) reduz a integral 1D em g.',
    theoreticalFile: 'hipoteses/H5f_colapso_grafonico_beta.md',
    testFile: 'codigo/exp08_colapso_grafonico.js',
    started, finished: new Date().toISOString(),
    runtimeSeconds: (performance.now() - t0) / 1000, node: process.version,
    method: `beta-model x_i (Exp07) vs g=phi/i; ${NBINS} bins; colapso xi(g)=media de x no bin; E[T] recomputado com x colapsado`,
    expected: 'CV intra-bin mediano < 0.10 e delta_colapso ~ delta_beta (dif<0.01).',
    obtained: summary, status, rigor: 'R1',
    groundTruth: gt, scales,
    gates: { collapseTight, collapseMinimal, integralOK, refOK, cvMedianOverall: median(cvMed) },
    limitations: [
      'Colapso testado em n<=800; a curva xi(g) e por-n (distribuicao empirica de g).',
      'Vertices de mesmo radical tem grau e x identicos por simetria; o CV intra-bin mede variacao ENTRE radicais de g proximo.',
      'Nao prova forma fechada elementar; testa reducao a integral 1D em g.',
    ],
  };
  fs.writeFileSync(OUT_JSON, JSON.stringify(result, null, 2));
  fs.writeFileSync(OUT_MD, renderMarkdown(result));

  console.log('');
  console.log('[VALIDACAO]');
  console.log(`hipotese: ${result.hypothesis}`);
  console.log(`ground_truth: ${gt.status}`);
  console.log(`resultado_obtido: ${result.obtained}`);
  console.log(`status: ${result.status}`);
  console.log(`saida_md: ${path.relative(LAB_DIR, OUT_MD)}`);
}

function fmt(x, d = 3) { if (x === null || x === undefined) return 'NA'; if (!Number.isFinite(x)) return String(x); return x.toFixed(d); }
function renderMarkdown(r) {
  const L = [];
  L.push('# Exp08 — Colapso grafônico: x_i do β-model é função de φ(i)/i?');
  L.push(''); L.push('## Autor'); L.push(''); L.push('Guilherme Farias Lima'); L.push('');
  L.push('## Status'); L.push('');
  L.push(r.status === 'PASSOU' ? 'Resultado experimental — colapso confirmado; δ_∞(3) reduz a integral 1D em φ(n)/n'
    : r.status === 'REFUTADO' ? 'Resultado experimental — sem colapso; δ_∞(3) exige a estrutura fina do radical'
      : r.status === 'FALHOU' ? 'Resultado experimental — FALHA de ground truth (ver validação)'
        : 'Resultado experimental — colapso parcial (x depende de g com resíduo do radical)');
  L.push(''); L.push('## Nível de Rigor'); L.push(''); L.push(r.rigor); L.push('');
  L.push('## Validação'); L.push(''); L.push('```txt'); L.push('[VALIDACAO]');
  L.push(`hipotese: ${r.hypothesis}`);
  L.push(`arquivo_teorico: ${r.theoreticalFile}`);
  L.push(`arquivo_teste: ${r.testFile}`);
  L.push(`metodo: ${r.method}`);
  L.push(`ground_truth: ${r.groundTruth.status}`);
  L.push(`resultado_esperado: ${r.expected}`);
  L.push(`resultado_obtido: ${r.obtained}`);
  L.push(`status: ${r.status}`);
  L.push(`nivel_rigor: ${r.rigor}`);
  L.push(`node: ${r.node}; runtime: ${r.runtimeSeconds.toFixed(1)}s`);
  L.push('```'); L.push('');
  L.push('## Resultado por escala'); L.push('');
  L.push('| n | u | n_c | CV_x intra-bin (mediano) | CV_x (máx) | CV_grau (med) | E[T_core] colapso/atual | δ_β | δ_β ref (Exp07) | δ_colapso |');
  L.push('|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const s of r.scales) L.push(`| ${s.n} | ${s.u} | ${s.nc} | ${fmt(s.cvX_median)} | ${fmt(s.cvX_max)} | ${fmt(s.cvD_median)} | ${fmt(s.ratio_col_actual, 4)} | ${fmt(s.delta_beta, 4)} | ${s.delta_beta_ref} | ${fmt(s.delta_collapse, 4)} |`);
  L.push('');
  L.push('> **CV_x intra-bin** = dispersão relativa de x_i entre vértices no mesmo bin de g=φ(i)/i. Pequeno ⟹ x é função de g. O resíduo mede quanto x depende de *quais* primos (radical), não só de g.');
  L.push('> **E[T_core] colapso/atual** ≈ 1 ⟹ substituir x_i por ξ(g_i) não muda a contagem de triângulos ⟹ δ_∞(3) reduz a uma integral em g.');
  L.push('');
  L.push('## Red Team'); L.push('');
  L.push('- **Colapso trivial:** o teste é a MAGNITUDE do CV intra-bin e o efeito na contagem (E[T] colapso/atual), não a mera tendência monotônica x↑ com g↑.');
  L.push('- **Ground truth:** δ_β recomputado aqui é conferido contra o Exp07 (n=200/400/800) — se não bater, é bug e o resultado é descartado.');
  L.push('- **Simetria de radical:** vértices de mesmo radical têm grau/x idênticos; o CV mede variação entre radicais distintos com g próximo — exatamente o resíduo aritmético de interesse.');
  L.push('');
  L.push('## Limitações'); L.push('');
  for (const l of r.limitations) L.push(`- ${l}`);
  L.push('');
  L.push('## Próximo Teste'); L.push('');
  L.push(r.status === 'PASSOU' || r.status === 'INCONCLUSIVO'
    ? 'Ajustar ξ(g) e a distribuição-limite de g (Schoenberg) para escrever δ_∞(3) = A_3 / T_β como integral; testar se T_β tem forma fechada via somas sobre primos. Estender a k=4.'
    : 'Aceitar δ_∞(3) ≈ 0.929 como constante numérica (Exp07, R2); documentar que o radical é irredutível a g. Pivotar.');
  L.push('');
  return L.join('\n');
}

run();
