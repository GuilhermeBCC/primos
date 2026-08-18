/**
 * exp05_pressao_exclusao.js
 *
 * Testa H5c (ver hipoteses/H5c_pressao_exclusao_colapso_beta.md, registrada ANTES):
 * o deficit de cliques do TCG_n vs null grau-preservado, tratado como "pressao de
 * exclusao" P(k,n) = -ln delta_graus(k,n) (normalizada por k ou C(k,2)), colapsa
 * numa curva unica quando k e reescalado por omega(n) ou por k*_delta(n) (delta=0.5)?
 *
 * Criterios declarados na hipotese:
 *   SUCESSO: alguma combinacao reescalada com CV medio < 0.15 e reducao >= 2x vs sem reescala.
 *   SINAL MINIMO: CV < 0.25 e reducao >= 1.5x.
 *   MORTE: nenhuma combinacao atinge o sinal minimo.
 *
 * Artefatos:
 * - validacoes/exp05_pressao_exclusao_resultado.json
 * - validacoes/exp05_pressao_exclusao_resultado.md
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const LAB_DIR = path.resolve(__dirname, '..');
const OUT_JSON = path.join(LAB_DIR, 'validacoes', 'exp05_pressao_exclusao_resultado.json');
const OUT_MD = path.join(LAB_DIR, 'validacoes', 'exp05_pressao_exclusao_resultado.md');

const NS = [30, 35, 40, 45, 50, 55, 60];
const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;           // alvo de swaps ACEITOS = 20*m (convergencia sondada no Exp04)
const MIN_COUNT = 5;              // filtro anti-ruido: N_k(TCG) >= 5
const MAX_RELSIG = 0.5;           // filtro: sigma/mu do null < 0.5
const GRID_POINTS = 21;

// ---------- utilitarios ----------
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function binom(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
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
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) {
  if (xs.length <= 1) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1));
}
function isPrime(x) { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }
function pi(n) { let c = 0; for (let i = 2; i <= n; i++) if (isPrime(i)) c++; return c; }
function sortedEqual(a, b) {
  if (a.length !== b.length) return false;
  const x = a.slice().sort((p, q) => p - q), y = b.slice().sort((p, q) => p - q);
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
  return true;
}

// ---------- grafos ----------
function buildCoprimeAdj(n) {
  const adj = []; for (let i = 0; i < n; i++) adj.push(new Uint8Array(n));
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) {
    if (gcd(i, j) === 1) { adj[i - 1][j - 1] = 1; adj[j - 1][i - 1] = 1; edges.push([i - 1, j - 1]); }
  }
  return { adj, edges };
}
function completeAdj(n) {
  const adj = []; for (let i = 0; i < n; i++) adj.push(new Uint8Array(n));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) adj[i][j] = 1;
  return adj;
}
function degreeSeq(adj, n) {
  const d = new Array(n).fill(0);
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < n; j++) s += adj[i][j]; d[i] = s; }
  return d;
}
function cliqueProfile(adj, n) {
  const counts = new Float64Array(n + 2);
  const rec = (cands, k) => {
    for (let idx = 0; idx < cands.length; idx++) {
      const v = cands[idx];
      counts[k + 1]++;
      const av = adj[v];
      const next = [];
      for (let j = idx + 1; j < cands.length; j++) { const u = cands[j]; if (av[u]) next.push(u); }
      if (next.length) rec(next, k + 1);
    }
  };
  const all = []; for (let i = 0; i < n; i++) all.push(i);
  rec(all, 0);
  let omega = 0, total = 0;
  for (let k = 1; k <= n + 1; k++) { if (counts[k] > 0) omega = k; total += counts[k]; }
  return { counts: Array.from(counts), omega, total };
}
function degreePreservedNull(baseEdges, n, seed, targetAccepted) {
  const rand = mulberry32(seed);
  const adj = []; for (let i = 0; i < n; i++) adj.push(new Uint8Array(n));
  const edges = baseEdges.map(e => [e[0], e[1]]);
  for (const [u, v] of edges) { adj[u][v] = 1; adj[v][u] = 1; }
  const m = edges.length;
  const attemptCap = targetAccepted * 3000;
  let accepted = 0, attempts = 0;
  while (accepted < targetAccepted && attempts < attemptCap) {
    attempts++;
    const i = (rand() * m) | 0;
    let j = (rand() * m) | 0;
    if (i === j) continue;
    let [a, b] = edges[i]; if (rand() < 0.5) { const x = a; a = b; b = x; }
    let [c, d] = edges[j]; if (rand() < 0.5) { const x = c; c = d; d = x; }
    if (a === d || c === b) continue;
    if (a === c || b === d) continue;
    if (adj[a][d] || adj[c][b]) continue;
    adj[a][b] = 0; adj[b][a] = 0;
    adj[c][d] = 0; adj[d][c] = 0;
    adj[a][d] = 1; adj[d][a] = 1;
    adj[c][b] = 1; adj[b][c] = 1;
    edges[i] = [a, d];
    edges[j] = [c, b];
    accepted++;
  }
  return { adj, accepted, attempts };
}

// ---------- ground truth (§30) ----------
function groundTruthChecks() {
  const failures = [];
  const k4 = completeAdj(4);
  const p4 = cliqueProfile(k4, 4);
  const expK4 = [0, 4, 6, 4, 1];
  for (let k = 1; k <= 4; k++) if (p4.counts[k] !== expK4[k]) failures.push(`K4 k=${k}: ${p4.counts[k]} != ${expK4[k]}`);
  for (const n of [10, 20, 30, 40]) {
    const { adj } = buildCoprimeAdj(n);
    const prof = cliqueProfile(adj, n);
    if (prof.omega !== pi(n) + 1) failures.push(`omega(TCG_${n})=${prof.omega} != pi+1=${pi(n) + 1}`);
  }
  return { status: failures.length === 0 ? 'PASSOU' : 'FALHOU', failures };
}

// ---------- colapso ----------
function interp(points, x) {
  // points: [[x,y],...] ordenado por x crescente; interpolacao linear
  if (x <= points[0][0]) return null;
  if (x >= points[points.length - 1][0]) return null;
  for (let i = 1; i < points.length; i++) {
    if (x <= points[i][0]) {
      const [x0, y0] = points[i - 1], [x1, y1] = points[i];
      return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
  }
  return null;
}

function collapseScore(curves) {
  // curves: array (uma por n) de [[x,y],...]; retorna CV medio na faixa comum
  const xLo = Math.max(...curves.map(c => c[0][0]));
  const xHi = Math.min(...curves.map(c => c[c.length - 1][0]));
  if (!(xHi > xLo)) return { meanCV: null, xRange: [xLo, xHi], gridUsed: 0 };
  const cvs = [];
  for (let g = 1; g < GRID_POINTS - 1; g++) {
    const x = xLo + (xHi - xLo) * g / (GRID_POINTS - 1);
    const ys = [];
    for (const c of curves) { const y = interp(c, x); if (y !== null) ys.push(y); }
    if (ys.length < curves.length) continue;
    const m = mean(ys);
    if (m > 0) cvs.push(std(ys) / m);
  }
  return { meanCV: cvs.length ? mean(cvs) : null, xRange: [xLo, xHi], gridUsed: cvs.length };
}

// ---------- execucao ----------
function run() {
  const started = new Date().toISOString();
  const t0 = performance.now();

  const groundTruth = groundTruthChecks();
  if (groundTruth.status !== 'PASSOU') {
    fs.writeFileSync(OUT_JSON, JSON.stringify({ validation: 'exp05', started, status: 'FALHOU', groundTruth }, null, 2));
    throw new Error(`Ground truth falhou: ${groundTruth.failures.join('; ')}`);
  }

  const scales = [];
  for (const n of NS) {
    const tScale = performance.now();
    const { adj: cAdj, edges } = buildCoprimeAdj(n);
    const cProf = cliqueProfile(cAdj, n);
    const cDeg = degreeSeq(cAdj, n);
    const m = edges.length;
    const targetAccepted = SWAP_FACTOR * m;

    const nullProfiles = [];
    let degOK = true;
    for (const seed of SEEDS) {
      const { adj } = degreePreservedNull(edges, n, seed + n * 104729, targetAccepted);
      if (!sortedEqual(degreeSeq(adj, n), cDeg)) degOK = false;
      nullProfiles.push(cliqueProfile(adj, n));
    }

    // delta(k), pressoes
    const rows = [];
    const maxK = Math.max(cProf.counts.length, ...nullProfiles.map(p => p.counts.length));
    for (let k = 2; k <= maxK; k++) {
      const cCount = cProf.counts[k] || 0;
      const nullCounts = nullProfiles.map(p => p.counts[k] || 0);
      const mu = mean(nullCounts), sig = std(nullCounts);
      if (cCount === 0 && mu === 0) continue;
      const delta = mu > 0 ? cCount / mu : null;
      const valid = cCount >= MIN_COUNT && mu > 0 && (sig / mu) < MAX_RELSIG && delta > 0;
      rows.push({
        k, cCount, nullMean: mu, nullStd: sig, delta,
        P1: valid && k >= 3 ? -Math.log(delta) / k : null,               // por elemento
        P2: valid && k >= 3 ? -Math.log(delta) / binom(k, 2) : null,     // por par
        valid: valid && k >= 3,
      });
    }

    // sanidade: delta(2) = 1 exato (null preserva m)
    const d2 = rows.find(r => r.k === 2);
    const delta2ok = d2 && Math.abs(d2.delta - 1) < 1e-12;

    // k*_delta: onde delta cruza 0.5 (interpolacao linear em k)
    let kStar = null;
    const seq = rows.filter(r => r.delta !== null && r.k >= 2).sort((a, b) => a.k - b.k);
    for (let i = 1; i < seq.length; i++) {
      if (seq[i - 1].delta >= 0.5 && seq[i].delta < 0.5) {
        const a = seq[i - 1], b = seq[i];
        kStar = a.k + (a.delta - 0.5) / (a.delta - b.delta) * (b.k - a.k);
        break;
      }
    }

    scales.push({
      n, m, pi: pi(n), omega: cProf.omega, totalTCG: cProf.total,
      totalNull: mean(nullProfiles.map(p => p.total)),
      degreePreserved: degOK, delta2ok, kStar, rows,
      runtimeSeconds: (performance.now() - tScale) / 1000,
    });
    console.log(`[escala n=${n}] m=${m} omega=${cProf.omega} k*=${kStar === null ? 'NA' : kStar.toFixed(2)} totalTCG=${cProf.total} <totalNull>=${mean(nullProfiles.map(p => p.total)).toFixed(0)} graus=${degOK} delta2=${delta2ok} (${((performance.now() - tScale) / 1000).toFixed(1)}s)`);
  }

  // curvas para colapso
  const combos = [];
  for (const obs of ['P1', 'P2']) {
    for (const scaling of ['k', 'k/omega', 'k/kstar']) {
      const curves = [];
      let ok = true;
      for (const s of scales) {
        const denom = scaling === 'k' ? 1 : scaling === 'k/omega' ? s.omega : s.kStar;
        if (!denom) { ok = false; break; }
        const pts = s.rows.filter(r => r.valid && r[obs] !== null).map(r => [r.k / denom, r[obs]]).sort((a, b) => a[0] - b[0]);
        if (pts.length < 3) { ok = false; break; }
        curves.push(pts);
      }
      const score = ok ? collapseScore(curves) : { meanCV: null, xRange: null, gridUsed: 0 };
      combos.push({ obs, scaling, ...score });
    }
  }

  // avaliacao pelos criterios da H5c
  const baseline = {};
  for (const c of combos) if (c.scaling === 'k') baseline[c.obs] = c.meanCV;
  let best = null;
  const rescaled = combos.filter(c => c.scaling !== 'k' && c.meanCV !== null);
  for (const c of rescaled) {
    const base = baseline[c.obs];
    c.reduction = base && c.meanCV ? base / c.meanCV : null;
    if (!best || (c.meanCV !== null && c.meanCV < best.meanCV)) best = c;
  }
  let status, summary;
  const success = rescaled.some(c => c.meanCV < 0.15 && c.reduction >= 2);
  const minimal = rescaled.some(c => c.meanCV < 0.25 && c.reduction >= 1.5);
  if (success) {
    const c = rescaled.filter(x => x.meanCV < 0.15 && x.reduction >= 2).sort((a, b) => a.meanCV - b.meanCV)[0];
    status = 'PASSOU';
    summary = `COLAPSO: ${c.obs} vs ${c.scaling} tem CV medio ${c.meanCV.toFixed(3)} (reducao ${c.reduction.toFixed(1)}x vs sem reescala); funcao de escala universal apoiada (R1).`;
  } else if (minimal) {
    const c = rescaled.filter(x => x.meanCV < 0.25 && x.reduction >= 1.5).sort((a, b) => a.meanCV - b.meanCV)[0];
    status = 'INCONCLUSIVO';
    summary = `SINAL PARCIAL: melhor combinacao ${c.obs} vs ${c.scaling} com CV ${c.meanCV.toFixed(3)} (reducao ${c.reduction.toFixed(1)}x) — cruza o sinal minimo mas nao o criterio de sucesso.`;
  } else {
    status = 'REFUTADO';
    summary = `SEM COLAPSO: melhor combinacao ${best ? `${best.obs} vs ${best.scaling} com CV ${best.meanCV.toFixed(3)} (reducao ${best.reduction === null ? 'NA' : best.reduction.toFixed(1)}x)` : 'NA'} — criterio de morte da H5c atingido; analogia termodinamica rebaixada a metafora.`;
  }

  const result = {
    validation: 'exp05_pressao_exclusao',
    hypothesis: 'O deficit delta_graus(k,n) tem funcao de escala universal (pressao de exclusao) sob reescala k/omega(n) ou k/k*_delta(n).',
    theoreticalFile: 'hipoteses/H5c_pressao_exclusao_colapso_beta.md',
    testFile: 'codigo/exp05_pressao_exclusao.js',
    started, finished: new Date().toISOString(),
    runtimeSeconds: (performance.now() - t0) / 1000,
    node: process.version,
    method: `null grau-preservado (double-edge swap, alvo ${SWAP_FACTOR}*m aceitos), ${SEEDS.length} realizacoes; filtros: N_k>=${MIN_COUNT}, sigma/mu<${MAX_RELSIG}; grade de ${GRID_POINTS} pontos na faixa comum`,
    input: { nValues: NS, seeds: SEEDS.length },
    expected: 'alguma combinacao {P1,P2}x{k/omega,k/kstar} com CV<0.15 e reducao>=2x (sucesso) ou CV<0.25 e reducao>=1.5x (sinal minimo).',
    obtained: summary,
    status,
    rigor: 'R1',
    groundTruth,
    sanity: {
      degreePreservedAll: scales.every(s => s.degreePreserved),
      delta2ExactAll: scales.every(s => s.delta2ok),
    },
    combos, scales,
    limitations: [
      `n <= ${NS[NS.length - 1]} (enumeracao exata dos nulls); ${NS.length} pontos de escala — colapso sugestivo, nao prova de limite universal.`,
      'Faixa comum de x pode ser estreita; reportada por combinacao para julgamento honesto.',
      'k*_delta interpolado linearmente entre inteiros.',
    ],
  };

  fs.writeFileSync(OUT_JSON, JSON.stringify(result, null, 2));
  fs.writeFileSync(OUT_MD, renderMarkdown(result));

  console.log('');
  console.log('[VALIDACAO]');
  console.log(`hipotese: ${result.hypothesis}`);
  console.log(`arquivo_teorico: ${result.theoreticalFile}`);
  console.log(`arquivo_teste: ${result.testFile}`);
  console.log(`entrada: n=${NS.join(',')}; seeds=${SEEDS.length}`);
  console.log(`ground_truth: ${groundTruth.status}; graus_preservados=${result.sanity.degreePreservedAll}; delta2_exato=${result.sanity.delta2ExactAll}`);
  console.log(`resultado_esperado: ${result.expected}`);
  console.log(`resultado_obtido: ${result.obtained}`);
  console.log(`status: ${result.status}`);
  console.log(`nivel_rigor: ${result.rigor}`);
  console.log('');
  console.log('Combinacoes (CV medio na faixa comum; menor = melhor colapso):');
  for (const c of combos) {
    console.log(`  ${c.obs} vs ${c.scaling.padEnd(8)} | CV=${c.meanCV === null ? '  NA ' : c.meanCV.toFixed(3)} | faixa x=[${c.xRange ? c.xRange.map(v => v.toFixed(2)).join(', ') : 'NA'}] | grade=${c.gridUsed}${c.reduction ? ` | reducao=${c.reduction.toFixed(1)}x` : ''}`);
  }
  console.log('');
  console.log('k*_delta(n) vs omega(n):');
  for (const s of scales) console.log(`  n=${s.n}: k*=${s.kStar === null ? 'NA' : s.kStar.toFixed(2)}  omega=${s.omega}  k*/omega=${s.kStar === null ? 'NA' : (s.kStar / s.omega).toFixed(3)}  delta(3)=${(s.rows.find(r => r.k === 3) || {}).delta?.toFixed(3)}`);
  console.log('');
  console.log(`saida_json: ${path.relative(LAB_DIR, OUT_JSON)}`);
  console.log(`saida_md: ${path.relative(LAB_DIR, OUT_MD)}`);
}

// ---------- markdown ----------
function fmt(x, d = 3) {
  if (x === null || x === undefined) return 'NA';
  if (!Number.isFinite(x)) return String(x);
  return x.toFixed(d);
}

function renderMarkdown(r) {
  const L = [];
  L.push('# Exp05 — Pressão de exclusão: o déficit δ_graus(k,n) colapsa sob reescala?');
  L.push('');
  L.push('## Autor'); L.push(''); L.push('Guilherme Farias Lima'); L.push('');
  L.push('## Status'); L.push('');
  L.push(r.status === 'PASSOU' ? 'Resultado experimental — colapso de escala observado (função universal apoiada, R1)'
    : r.status === 'INCONCLUSIVO' ? 'Resultado experimental — sinal parcial de colapso (abaixo do critério de sucesso)'
      : 'Resultado experimental — sem colapso (critério de morte da H5c atingido)');
  L.push(''); L.push('## Nível de Rigor'); L.push(''); L.push(r.rigor); L.push('');
  L.push('## Validação'); L.push(''); L.push('```txt'); L.push('[VALIDACAO]');
  L.push(`hipotese: ${r.hypothesis}`);
  L.push(`arquivo_teorico: ${r.theoreticalFile}`);
  L.push(`arquivo_teste: ${r.testFile}`);
  L.push(`metodo: ${r.method}`);
  L.push(`entrada: n=${r.input.nValues.join(',')}; seeds=${r.input.seeds}`);
  L.push(`ground_truth: ${r.groundTruth.status}; graus_preservados=${r.sanity.degreePreservedAll}; delta2_exato=${r.sanity.delta2ExactAll}`);
  L.push(`resultado_esperado: ${r.expected}`);
  L.push(`resultado_obtido: ${r.obtained}`);
  L.push(`status: ${r.status}`);
  L.push(`nivel_rigor: ${r.rigor}`);
  L.push(`node: ${r.node}; runtime: ${r.runtimeSeconds.toFixed(1)}s`);
  L.push('```'); L.push('');
  L.push('## Colapso — CV médio por combinação (menor = melhor)');
  L.push('');
  L.push('> Todas as combinações declaradas na H5c são reportadas (sem seleção a posteriori).');
  L.push('> P1 = −ln δ / k (por elemento); P2 = −ln δ / C(k,2) (por par). Linha de base: x=k (sem reescala).');
  L.push('');
  L.push('| observável | reescala | CV médio | redução vs x=k | faixa comum de x | pontos de grade |');
  L.push('|---|---|---:|---:|---|---:|');
  for (const c of r.combos) {
    L.push(`| ${c.obs} | ${c.scaling} | ${fmt(c.meanCV)} | ${c.reduction ? fmt(c.reduction, 1) + 'x' : '—'} | ${c.xRange ? `[${fmt(c.xRange[0], 2)}, ${fmt(c.xRange[1], 2)}]` : 'NA'} | ${c.gridUsed} |`);
  }
  L.push('');
  L.push('## Escalas características'); L.push('');
  L.push('| n | m | ω(n) | k*_δ (δ=0.5) | k*/ω | δ(3) | total TCG | ⟨total null⟩ | t (s) |');
  L.push('|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const s of r.scales) {
    const d3 = s.rows.find(x => x.k === 3);
    L.push(`| ${s.n} | ${s.m} | ${s.omega} | ${fmt(s.kStar, 2)} | ${s.kStar ? fmt(s.kStar / s.omega) : 'NA'} | ${d3 ? fmt(d3.delta) : 'NA'} | ${s.totalTCG} | ${fmt(s.totalNull, 0)} | ${fmt(s.runtimeSeconds, 1)} |`);
  }
  L.push('');
  L.push('## δ_graus(k,n) — dados brutos (regeneráveis pelo script, §43)'); L.push('');
  for (const s of r.scales) {
    L.push(`### n=${s.n}`); L.push('');
    L.push('| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |');
    L.push('|---:|---:|---:|---:|---:|---:|:---:|');
    for (const row of s.rows) {
      L.push(`| ${row.k} | ${row.cCount} | ${fmt(row.nullMean, 1)} ± ${fmt(row.nullStd, 1)} | ${fmt(row.delta)} | ${fmt(row.P1, 4)} | ${fmt(row.P2, 4)} | ${row.valid ? '✓' : '—'} |`);
    }
    L.push('');
  }
  L.push('## Red Team'); L.push('');
  L.push('- **Colapso trivial?** A linha de base x=k é reportada por observável; o critério exige *redução* de CV, não CV baixo isolado. Faixas comuns de x reportadas por combinação.');
  L.push('- **Seleção a posteriori?** As 4 combinações reescaladas e as 2 linhas de base foram declaradas na H5c ANTES da execução; todas reportadas.');
  L.push('- **k/ω como efeito de suporte?** Comparar na tabela com k/k*, que não é imposto pelo suporte do grafo.');
  L.push('- **Estatística:** 20 realizações do null por escala (§28); filtros anti-ruído declarados antes.');
  L.push('');
  L.push('## Limitações'); L.push('');
  for (const l of r.limitations) L.push(`- ${l}`);
  L.push('');
  L.push('## Próximo Teste'); L.push('');
  L.push(r.status === 'PASSOU'
    ? 'Extrair a forma da função de escala e tentar derivá-la do produto de Euler condicionado aos graus (unificação Exp03+Exp04). Estender a n>60 por amostragem para testar estabilidade do colapso.'
    : r.status === 'INCONCLUSIVO'
      ? 'Refinar: mais escalas (n intermediários), reescalas alternativas (k/√n, k/ln n) SOMENTE mediante nova hipótese registrada antes; ou pivotar para o DP por suporte primo.'
      : 'Registrar como não-universal e pivotar para o DP exato por suporte primo (direção D3/D5 original).');
  L.push('');
  return L.join('\n');
}

run();
