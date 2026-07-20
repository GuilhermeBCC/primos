/**
 * exp06b_configmodel_denso.js
 *
 * Continuacao do Exp06 (H5d, predicao corrigida registrada ANTES no arquivo teorico):
 * a fluxo esparso de Newman E[T]=S^3/(48m^3) tem vies crescente no TCG (densidade
 * constante ~6/pi^2). Aqui usamos a forma DENSA (Chung-Lu com saturacao):
 *
 *   p_ij = 1 - exp(-d_i d_j / (2m))         (satura em 1 para hubs; = d_i d_j/2m no limite esparso)
 *   E[T]_dense = sum_{i<j<k} p_ij p_jk p_ki = (1/6) tr(P^3),  P_ij=p_ij, P_ii=0
 *
 * Predicao: (1) E[T]_dense/<null> ~ 1 SEM deriva; (2) delta_dense(3,n)=N_3/E[T]_dense
 * converge para ~0.94 (nao 0.82), consistente com o deficit empirico.
 *
 * Artefatos:
 * - validacoes/exp06b_configmodel_denso_resultado.json
 * - validacoes/exp06b_configmodel_denso_resultado.md
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const LAB_DIR = path.resolve(__dirname, '..');
const OUT_JSON = path.join(LAB_DIR, 'validacoes', 'exp06b_configmodel_denso_resultado.json');
const OUT_MD = path.join(LAB_DIR, 'validacoes', 'exp06b_configmodel_denso_resultado.md');

const NS_EMPIRICAL = [30, 35, 40, 45, 50, 55, 60];
const NS_ANALYTIC = [50, 100, 200, 400, 800];   // tr(P^3) e O(n^3); 800 ~ segundos
const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;

function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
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

// TCG: graus (Float64Array), m, N_3 exato via bitset
function tcgData(n) {
  const W = (n >> 5) + 1;
  const rows = []; for (let i = 0; i <= n; i++) rows.push(new Uint32Array(W));
  const deg = new Float64Array(n + 1);
  let m = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = i + 1; j <= n; j++) {
      if (gcd(i, j) === 1) {
        rows[i][j >> 5] |= (1 << (j & 31));
        rows[j][i >> 5] |= (1 << (i & 31));
        deg[i]++; deg[j]++; m++;
      }
    }
  }
  let N3 = 0;
  for (let i = 1; i <= n; i++) {
    const ri = rows[i];
    for (let j = i + 1; j <= n; j++) {
      if (!(ri[j >> 5] & (1 << (j & 31)))) continue;
      const rj = rows[j];
      let cnt = 0; const startW = j >> 5;
      let maskFirst = ri[startW] & rj[startW];
      if (((j & 31) + 1) >= 32) maskFirst = 0;
      else maskFirst &= (~((1 << ((j & 31) + 1)) - 1)) >>> 0;
      cnt += popcount32(maskFirst);
      for (let w = startW + 1; w < W; w++) cnt += popcount32(ri[w] & rj[w]);
      N3 += cnt;
    }
  }
  return { n, m, N3, deg: Array.from(deg.slice(1)) }; // deg[0..n-1] = graus de 1..n
}
function popcount32(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  x = (x + (x >>> 4)) & 0x0f0f0f0f;
  return (Math.imul(x, 0x01010101) >>> 24);
}

// E[T]_dense = (1/6) tr(P^3) com P_ij = 1 - exp(-d_i d_j/2m), P_ii=0.
// tr(P^3) = sum_{i,j} P_ij (P^2)_ij  (P simetrica). Calcula P^2 por linhas: O(n^2) memoria, O(n^3) tempo.
function expTrianglesDense(deg, m) {
  const n = deg.length;
  const twoM = 2 * m;
  // matriz P por linhas (Float64Array)
  const P = [];
  for (let i = 0; i < n; i++) {
    const row = new Float64Array(n);
    for (let j = 0; j < n; j++) {
      if (i === j) { row[j] = 0; continue; }
      row[j] = 1 - Math.exp(-deg[i] * deg[j] / twoM);
    }
    P.push(row);
  }
  // tr(P^3) = sum_i sum_k P[i][k] * (P^2)[k][i]; usa (P^2)[k][i] = sum_j P[k][j] P[j][i]
  // Melhor: tr(P^3) = sum_{i,j,k} P_ij P_jk P_ki. Calcula Q = P^2 (linha a linha) e soma P.*Q.
  let trP3 = 0;
  const q = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    q.fill(0);
    const Pi = P[i];
    for (let k = 0; k < n; k++) {
      const pik = Pi[k];
      if (pik === 0) continue;
      const Pk = P[k];
      for (let j = 0; j < n; j++) q[j] += pik * Pk[j]; // q = (P^2)[i][*]
    }
    for (let j = 0; j < n; j++) trP3 += Pi[j] * q[j];   // sum_j P_ij (P^2)_ij
  }
  return trP3 / 6;
}

// null empirico (double-edge swap) para triangulos
function nullTriangles(n, seed, targetAccepted) {
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) edges.push([i - 1, j - 1]);
  const rand = mulberry32(seed);
  const adj = []; for (let i = 0; i < n; i++) adj.push(new Uint8Array(n));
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
  let T = 0;
  for (let u = 0; u < n; u++) { const au = adj[u]; for (let v = u + 1; v < n; v++) { if (!au[v]) continue; const av = adj[v]; for (let w = v + 1; w < n; w++) if (au[w] && av[w]) T++; } }
  return T;
}

function groundTruth() {
  const failures = [];
  const t40 = tcgData(40), t50 = tcgData(50);
  if (t40.N3 !== 2968) failures.push(`N_3(40)=${t40.N3} != 2968`);
  if (t50.N3 !== 6106) failures.push(`N_3(50)=${t50.N3} != 6106`);
  if (t40.m !== 489) failures.push(`m(40)=${t40.m} != 489`);
  // sanidade da forma densa: no limite esparso p~d_i d_j/2m, E[T]_dense ~ S^3/(48m^3).
  // Aqui checamos so positividade e ordem de grandeza num caso pequeno.
  const ET = expTrianglesDense(t40.deg, t40.m);
  if (!(ET > 0 && ET < 1e9)) failures.push(`E[T]_dense(40)=${ET} fora de faixa sana`);
  return { status: failures.length === 0 ? 'PASSOU' : 'FALHOU', failures };
}

function run() {
  const started = new Date().toISOString();
  const t0 = performance.now();
  const gt = groundTruth();
  if (gt.status !== 'PASSOU') {
    fs.writeFileSync(OUT_JSON, JSON.stringify({ validation: 'exp06b', started, status: 'FALHOU', groundTruth: gt }, null, 2));
    throw new Error(`Ground truth falhou: ${gt.failures.join('; ')}`);
  }

  // (A) validacao vs null empirico
  const validation = [];
  for (const n of NS_EMPIRICAL) {
    const d = tcgData(n);
    const ET = expTrianglesDense(d.deg, d.m);
    const target = SWAP_FACTOR * d.m;
    const nulls = SEEDS.map(s => nullTriangles(n, s + n * 104729, target));
    const nm = mean(nulls), ns = std(nulls);
    validation.push({ n, m: d.m, N3: d.N3, ETdense: ET, nullMean: nm, nullStd: ns, ratio_ET_null: ET / nm, delta_dense: d.N3 / ET, delta_emp: d.N3 / nm });
    console.log(`[val n=${n}] N3=${d.N3} E[T]dense=${ET.toFixed(1)} <null>=${nm.toFixed(1)} | E/null=${(ET / nm).toFixed(3)} d_dense=${(d.N3 / ET).toFixed(3)} d_emp=${(d.N3 / nm).toFixed(3)}`);
  }
  const ratios = validation.map(v => v.ratio_ET_null);
  const ratioDrift = ratios[ratios.length - 1] - ratios[0];
  const noDrift = Math.abs(ratioDrift) < 0.02;
  const inBand = ratios.every(r => r >= 0.95 && r <= 1.05);

  // (B) convergencia analitica delta_dense
  const convergence = [];
  for (const n of NS_ANALYTIC) {
    const ts = performance.now();
    const d = tcgData(n);
    const ET = expTrianglesDense(d.deg, d.m);
    convergence.push({ n, m: d.m, N3: d.N3, ETdense: ET, delta_dense: d.N3 / ET, runtimeSeconds: (performance.now() - ts) / 1000 });
    console.log(`[conv n=${n}] N3=${d.N3} delta_dense=${(d.N3 / ET).toFixed(4)} (${((performance.now() - ts) / 1000).toFixed(1)}s)`);
  }
  const doublings = [];
  for (let i = 1; i < convergence.length; i++) if (convergence[i].n === 2 * convergence[i - 1].n) doublings.push({ from: convergence[i - 1].n, to: convergence[i].n, dDelta: convergence[i].delta_dense - convergence[i - 1].delta_dense });
  const last = doublings[doublings.length - 1];
  const dInf = convergence[convergence.length - 1].delta_dense;
  const converges = last && Math.abs(last.dDelta) < 0.01;
  const inTarget = dInf >= 0.92 && dInf <= 0.96;
  const dEmpMean = mean(validation.map(v => v.delta_emp));

  let status, summary;
  if (inBand && noDrift && converges && inTarget) {
    status = 'PASSOU';
    summary = `SUCESSO: a forma densa remove a deriva (E[T]/<null> em [${Math.min(...ratios).toFixed(3)},${Math.max(...ratios).toFixed(3)}], deriva ${ratioDrift.toFixed(3)}) e delta_dense(3,n) converge para ${dInf.toFixed(3)} (alvo [0.92,0.96]), consistente com o deficit empirico ${dEmpMean.toFixed(3)}. Forma fechada de delta_inf(3) via configuration model denso APOIADA.`;
  } else if (noDrift && Math.abs(dInf - dEmpMean) < 0.03) {
    status = 'INCONCLUSIVO';
    summary = `PARCIAL: sem deriva e delta_dense (${dInf.toFixed(3)}) proximo de delta_emp (${dEmpMean.toFixed(3)}), mas fora dos limiares estritos (banda E/null=[${Math.min(...ratios).toFixed(3)},${Math.max(...ratios).toFixed(3)}], converge=${converges}, alvo=${inTarget}). Sinal a favor de delta_inf(3)~0.94.`;
  } else {
    status = 'REFUTADO';
    summary = `a forma densa NAO resolve: E/null=[${Math.min(...ratios).toFixed(3)},${Math.max(...ratios).toFixed(3)}] (deriva ${ratioDrift.toFixed(3)}), delta_dense->${dInf.toFixed(3)} vs delta_emp ${dEmpMean.toFixed(3)}. Via configuration model analitico refutada para o TCG; medir delta_inf so empiricamente.`;
  }

  const result = {
    validation_name: 'exp06b_configmodel_denso',
    hypothesis: 'A forma densa p_ij=1-exp(-d_i d_j/2m) remove o vies de Newman e da delta_dense(3,n)->~0.94.',
    theoreticalFile: 'hipoteses/H5d_deficit_limite_pontual_beta.md',
    testFile: 'codigo/exp06b_configmodel_denso.js',
    started, finished: new Date().toISOString(),
    runtimeSeconds: (performance.now() - t0) / 1000,
    node: process.version,
    method: `E[T]_dense=(1/6)tr(P^3), P_ij=1-exp(-d_i d_j/2m); N_3 exato; null=double-edge swap (alvo ${SWAP_FACTOR}*m aceitos, ${SEEDS.length} seeds) so n<=60`,
    expected: 'E[T]_dense/<null> em [0.95,1.05] sem deriva; delta_dense(3,n) converge em [0.92,0.96], ~delta_emp.',
    obtained: summary, status, rigor: 'R1',
    groundTruth: gt, ratioDrift, noDrift, inBand, converges, inTarget, deltaInf: dInf, deltaEmpMean: dEmpMean,
    validation, convergence, doublings,
    limitations: [
      'Chung-Lu preserva grau ESPERADO, nao exato (o swap preserva exato); a parte A mede a diferenca.',
      `Convergencia analitica ate n=${NS_ANALYTIC[NS_ANALYTIC.length - 1]} (tr(P^3) e O(n^3)).`,
      'p_ij=1-exp(-.) e uma escolha; outras saturacoes (min(1,.)) dariam valores proximos mas nao identicos.',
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
  L.push('# Exp06b — Configuration model DENSO: δ_dense(3,n) resolve o viés de Newman?');
  L.push(''); L.push('## Autor'); L.push(''); L.push('Guilherme Farias Lima'); L.push('');
  L.push('## Status'); L.push('');
  L.push(r.status === 'PASSOU' ? 'Resultado experimental — δ_∞(3)≈0.94 apoiado por forma densa validada (sem viés, convergente)'
    : r.status === 'REFUTADO' ? 'Resultado experimental — configuration model analítico refutado para o TCG denso'
      : 'Resultado experimental — sinal parcial a favor de δ_∞(3)≈0.94 (fora dos limiares estritos)');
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
  L.push('## Parte A — Validação vs null empírico (p_ij = 1 − exp(−d_i d_j/2m))'); L.push('');
  L.push('| n | m | N₃(TCG) | E[T]_dense | ⟨N₃(null)⟩ ± σ | E[T]/⟨null⟩ | δ_dense=N₃/E[T] | δ_emp=N₃/⟨null⟩ |');
  L.push('|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const v of r.validation) L.push(`| ${v.n} | ${v.m} | ${v.N3} | ${fmt(v.ETdense, 1)} | ${fmt(v.nullMean, 1)} ± ${fmt(v.nullStd, 1)} | ${fmt(v.ratio_ET_null)} | ${fmt(v.delta_dense)} | ${fmt(v.delta_emp)} |`);
  L.push('');
  L.push(`**Deriva de E[T]/⟨null⟩:** ${fmt(r.ratioDrift, 3)} (${r.noDrift ? 'estável ✓' : 'ainda deriva'}); banda [0.95,1.05]: ${r.inBand ? '✓' : '✗'}.`);
  L.push('');
  L.push('> Comparar com o Exp06 (Newman esparso), onde a razão subia 1.013→1.075. A saturação exp(·) corrige o excesso de contagem nos hubs (vértice 1 e primos), onde d_i d_j/2m ≳ 1.');
  L.push('');
  L.push('## Parte B — Convergência analítica de δ_dense(3,n)'); L.push('');
  L.push('| n | m | N₃(TCG) | E[T]_dense | δ_dense(3,n) | t (s) |');
  L.push('|---:|---:|---:|---:|---:|---:|');
  for (const c of r.convergence) L.push(`| ${c.n} | ${c.m} | ${c.N3} | ${fmt(c.ETdense, 1)} | ${fmt(c.delta_dense, 4)} | ${fmt(c.runtimeSeconds, 1)} |`);
  L.push('');
  L.push('**Variação ao dobrar n:**'); L.push('');
  L.push('| n → 2n | Δδ_dense |'); L.push('|---|---:|');
  for (const d of r.doublings) L.push(`| ${d.from} → ${d.to} | ${fmt(d.dDelta, 4)} |`);
  L.push('');
  L.push(`**Limite numérico:** δ_dense → ${fmt(r.deltaInf, 3)} (alvo [0.92,0.96]: ${r.inTarget ? '✓' : '✗'}); déficit empírico médio ${fmt(r.deltaEmpMean, 3)}.`);
  L.push('');
  L.push('## Red Team'); L.push('');
  L.push('- **Chung-Lu ≠ swap exato:** preserva grau esperado, não exato; a Parte A mede a diferença diretamente contra o swap.');
  L.push('- **Escolha de saturação:** p=1−exp(−μ) vs min(1,μ) diferem em O(μ²) para μ grande; ambas removem o excesso dos hubs. Reportado qual foi usada.');
  L.push('- **Sem seleção:** limiares (banda, alvo, convergência) declarados na predição corrigida da H5d antes de rodar.');
  L.push('');
  L.push('## Limitações'); L.push('');
  for (const l of r.limitations) L.push(`- ${l}`);
  L.push('');
  L.push('## Próximo Teste'); L.push('');
  L.push(r.status === 'PASSOU' || r.status === 'INCONCLUSIVO'
    ? 'Derivar δ_∞(3) em forma fechada: no limite denso, E[T]_dense/C(n,3) e N₃/C(n,3)=A_3(n) têm limites; δ_∞(3)=A_3 / lim E[T]_dense-densidade. Estender a k=4 (E[K_4]_dense = soma sobre tetraedros de ∏ p). '
    : 'Abandonar a via analítica e medir δ_∞(3) por amostragem Monte Carlo de trios sobre nulls de n≫60.');
  L.push('');
  return L.join('\n');
}

run();
