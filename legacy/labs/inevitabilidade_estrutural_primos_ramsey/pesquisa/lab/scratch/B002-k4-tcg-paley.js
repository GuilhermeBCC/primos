/**
 * B002-k4-tcg-paley.js  — SCRATCH (descartavel). Briefing B-002.
 *
 * Mede delta_4 = N_4 / <N_4(null grau-preservado)> nas familias TCG_n e Paley P_q,
 * sob o MESMO protocolo de k=3 (double-edge swap, alvo 20*m aceitos, 20 seeds).
 *
 * Algoritmo obrigatorio (B-002 secao "Algoritmo obrigatorio"):
 *   - PROIBIDO laco quadruplo sobre adjacencia Uint8Array.
 *   - K4 contado por bitset ANCORADO EM TRIANGULO, adaptando popcount32/rows/hasEdge/
 *     countTrianglesBitset de codigo/exp07_beta_model_core.js (linhas ~52-98).
 *   - Null identico ao de exp09.swapNullTriangles (linhas 62-81) / exp07.nullTriangles
 *     (linhas 212-230): so a CONTAGEM muda.
 *
 * Ground truth (AGENTS.md §30) rodado ANTES de qualquer numero novo:
 *   GT1 contador K4 em K_10 (210) e K_12 (495)
 *   GT2 N_4(P_q) vs formula fechada do claim C-074 (c4 = p*[(p-1)(p^2-20p+81)+S4]/1536)
 *       para q in {13,17,29}
 *   GT3 reproducao k=3 do pipeline vs valores publicados do lab
 *       (exp09 delta em q in {29,53}; exp07 delta_emp em n in {50,55})
 *
 * Checkpoint: grava pesquisa/lab/scratch/B002-parcial.json apos CADA (familia, escala).
 * Teto de tempo: 90 min de parede.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

const SCRATCH_DIR = __dirname;
const CHECKPOINT = path.join(SCRATCH_DIR, 'B002-parcial.json');

const SEEDS = Array.from({ length: 20 }, (_, i) => 1009 + 7919 * i);
const SWAP_FACTOR = 20;
const NS_TCG = [30, 35, 40, 45, 50, 55, 60];
const QS_PALEY_OBRIG = [29, 53, 101, 149, 197];
const QS_PALEY_OPC = [293, 389];

const WALL_CAP_SECONDS = 90 * 60;
const WORDOPS_CAP = 1e9;          // por escala
const PREV_SCALE_CAP_SECONDS = 600; // 10 min

const T0 = performance.now();
function elapsed() { return (performance.now() - T0) / 1000; }

// ---------------------------------------------------------------- utilitarios
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
function isPrime(x) { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }
function mean(xs) { return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0; }
function std(xs) { if (xs.length <= 1) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); }
function mulberry32(seed) {
  let s = seed | 0;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// identico a exp07_beta_model_core.js linhas 54-59
function popcount32(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  x = (x + (x >>> 4)) & 0x0f0f0f0f;
  return (Math.imul(x, 0x01010101) >>> 24);
}

// -------------------------------------------------- bitset: rows a partir de arestas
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
 * Contagem EXATA de K3 e K4 por bitset ancorado em triangulo.
 * Para cada aresta i<j: common = rows[i] & rows[j] restrito a >j  -> os triangulos.
 * Para cada k em common: mais um AND (common & rows[k]) restrito a >k -> os K4.
 * Custo ~ (m + #triangulos) * W palavras.
 */
function countK3K4Bitset(rows, n, W) {
  let T = 0, K4 = 0;
  const common = new Uint32Array(W);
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
            cnt += popcount32(common[sk] & rk[sk] & maskK);
          }
          for (let w2 = sk + 1; w2 < W; w2++) cnt += popcount32(common[w2] & rk[w2]);
          K4 += cnt;
        }
      }
    }
  }
  return { T, K4 };
}

// ---------------------------------------------------------------- as familias
// TCG_n: vertices 1..n reindexados para 0..n-1 (bijecao monotona: nao muda a ordem
// da lista de arestas nem a dinamica do swap; so a rotulacao).
function tcgEdges(n) {
  const edges = [];
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (gcd(i, j) === 1) edges.push([i - 1, j - 1]);
  return edges;
}
// Paley P_q: vertices 0..q-1, i~j sse (i-j) e residuo quadratico. Copia de exp09.paleyAdj.
function paleyEdges(q) {
  const isQR = new Uint8Array(q);
  for (let a = 1; a < q; a++) isQR[(a * a) % q] = 1;
  const edges = [];
  for (let i = 0; i < q; i++) for (let j = i + 1; j < q; j++) if (isQR[(j - i) % q]) edges.push([i, j]);
  return edges;
}

// ------------------------------------------------ null: double-edge swap grau-preservado
// Corpo IDENTICO a exp09.swapNullTriangles (linhas 62-81) e exp07.nullTriangles (212-230).
// Nao alterar: LT-001/LT-002 proibem enfraquecer o null.
function swapNull(baseEdges, n, seed, targetAccepted) {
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
  const counts = countK3K4Bitset(rows, n, W);
  return { T: counts.T, K4: counts.K4, accepted: acc };
}

// ------------------------------------------------------- formula fechada C-074
function computeS4(p) {
  const isQR = new Uint8Array(p);
  for (let i = 1; i < p; i++) isQR[(i * i) % p] = 1;
  const chi = new Int8Array(p);
  for (let x = 1; x < p; x++) chi[x] = isQR[x] ? 1 : -1;
  let S4 = 0;
  for (let b = 1; b < p; b++) {
    const cb = chi[b];
    for (let c = 1; c < p; c++) {
      if (c === b) continue;
      const bc = ((b - c) % p + p) % p;
      const cbc = cb * chi[c] * chi[bc];
      if (cbc === 0) continue;
      for (let d = 1; d < p; d++) {
        if (d === b || d === c) continue;
        const bd = ((b - d) % p + p) % p;
        const cd = ((c - d) % p + p) % p;
        S4 += cbc * chi[d] * chi[bd] * chi[cd];
      }
    }
  }
  return S4;
}
function c4Formula(p) {
  const poly = (p - 1) * (p * p - 20 * p + 81);
  const S4 = computeS4(p);
  return { c4: p * (poly + S4) / 1536, S4, poly };
}

// ================================================================ GROUND TRUTH
function groundTruth() {
  const items = [];

  // GT1 — contador de K4 correto em grafos completos K_10 e K_12
  const gt1fail = [];
  for (const [nv, expK4, expK3] of [[10, 210, 120], [12, 495, 220]]) {
    const edges = [];
    for (let i = 0; i < nv; i++) for (let j = i + 1; j < nv; j++) edges.push([i, j]);
    const { rows, W } = rowsFromEdges(nv, edges);
    const c = countK3K4Bitset(rows, nv, W);
    if (c.K4 !== expK4) gt1fail.push(`K4(K_${nv})=${c.K4} != C(${nv},4)=${expK4}`);
    if (c.T !== expK3) gt1fail.push(`K3(K_${nv})=${c.T} != C(${nv},3)=${expK3}`);
    console.log(`  [GT1] K_${nv}: K3=${c.T} (esp ${expK3}) K4=${c.K4} (esp ${expK4})`);
  }
  items.push({ id: 'GT1', desc: 'contador de K4 correto contra K_10 (210) e K_12 (495)', status: gt1fail.length ? 'FALHOU' : 'PASSOU', failures: gt1fail });

  // GT2 — N_4(P_q) vs formula fechada do claim C-074, q in {13,17,29}
  const gt2fail = []; const gt2detail = [];
  for (const q of [13, 17, 29]) {
    const edges = paleyEdges(q);
    const { rows, W } = rowsFromEdges(q, edges);
    const c = countK3K4Bitset(rows, q, W);
    const f = c4Formula(q);
    const ok = c.K4 === f.c4;
    if (!ok) gt2fail.push(`N4(P_${q})=${c.K4} != c4(C-074)=${f.c4}`);
    gt2detail.push({ q, N4_direto: c.K4, c4_formula_C074: f.c4, S4: f.S4, ok });
    console.log(`  [GT2] P_${q}: N4(direto)=${c.K4} c4(C-074)=${f.c4} S4=${f.S4} ${ok ? 'OK' : 'DIVERGE'}`);
  }
  items.push({ id: 'GT2', desc: 'N_4(P_q) contra formula fechada C-074 (q in 13,17,29)', status: gt2fail.length ? 'FALHOU' : 'PASSOU', failures: gt2fail, detail: gt2detail });

  // GT3 — o pipeline reproduz k=3 publicado
  const REF_PALEY = { 29: 0.996319018404908, 53: 0.9998730204799826 };
  const REF_PALEY_NULLMEAN = { 29: 407.5, 53: 2756.35 };
  const REF_TCG = { 50: 0.9469749841033516, 55: 0.9436644132431964 };
  const REF_TCG_NULLMEAN = { 50: 6447.9, 55: 8653.5 };
  const gt3fail = []; const gt3detail = [];
  for (const q of [29, 53]) {
    const edges = paleyEdges(q);
    const { rows, W } = rowsFromEdges(q, edges);
    const real = countK3K4Bitset(rows, q, W);
    const target = SWAP_FACTOR * edges.length;
    const Ts = [];
    for (const s of SEEDS) Ts.push(swapNull(edges, q, s + q * 104729, target).T);
    const nm = mean(Ts), d3 = real.T / nm;
    const okMean = Math.abs(nm - REF_PALEY_NULLMEAN[q]) < 1e-9;
    const okDelta = Math.abs(d3 - REF_PALEY[q]) < 1e-9;
    if (!okMean || !okDelta) gt3fail.push(`Paley q=${q}: delta3=${d3} vs publicado ${REF_PALEY[q]}; nullMean=${nm} vs ${REF_PALEY_NULLMEAN[q]}`);
    gt3detail.push({ familia: 'Paley', escala: q, delta3_repro: d3, delta3_publicado: REF_PALEY[q], nullMean_repro: nm, nullMean_publicado: REF_PALEY_NULLMEAN[q], bitExato: okMean && okDelta });
    console.log(`  [GT3] Paley q=${q}: delta3=${d3.toFixed(12)} (pub ${REF_PALEY[q].toFixed(12)}) nullMean=${nm} (pub ${REF_PALEY_NULLMEAN[q]}) ${okMean && okDelta ? 'BIT-EXATO' : 'DIVERGE'}`);
  }
  for (const n of [50, 55]) {
    const edges = tcgEdges(n);
    const { rows, W } = rowsFromEdges(n, edges);
    const real = countK3K4Bitset(rows, n, W);
    const target = SWAP_FACTOR * edges.length;
    const Ts = [];
    for (const s of SEEDS) Ts.push(swapNull(edges, n, s + n * 104729, target).T);
    const nm = mean(Ts), d3 = real.T / nm;
    const okMean = Math.abs(nm - REF_TCG_NULLMEAN[n]) < 1e-9;
    const okDelta = Math.abs(d3 - REF_TCG[n]) < 1e-9;
    if (!okMean || !okDelta) gt3fail.push(`TCG n=${n}: delta3=${d3} vs publicado ${REF_TCG[n]}; nullMean=${nm} vs ${REF_TCG_NULLMEAN[n]}`);
    gt3detail.push({ familia: 'TCG', escala: n, delta3_repro: d3, delta3_publicado: REF_TCG[n], nullMean_repro: nm, nullMean_publicado: REF_TCG_NULLMEAN[n], bitExato: okMean && okDelta });
    console.log(`  [GT3] TCG n=${n}: delta3=${d3.toFixed(12)} (pub ${REF_TCG[n].toFixed(12)}) nullMean=${nm} (pub ${REF_TCG_NULLMEAN[n]}) ${okMean && okDelta ? 'BIT-EXATO' : 'DIVERGE'}`);
  }
  items.push({ id: 'GT3', desc: 'pipeline reproduz k=3 publicado (exp09 q in 29,53; exp07 n in 50,55)', status: gt3fail.length ? 'FALHOU' : 'PASSOU', failures: gt3fail, detail: gt3detail });

  const status = items.every(i => i.status === 'PASSOU') ? 'PASSOU' : 'FALHOU';
  return { status, items };
}

// ================================================================ estado / checkpoint
const state = {
  briefing: 'B-002',
  script: 'pesquisa/lab/scratch/B002-k4-tcg-paley.js',
  started: new Date().toISOString(),
  node: process.version,
  seedsFormula: '1009 + 7919*i, i=0..19 (mais offset escala*104729, identico a exp07/exp09)',
  swapFactor: SWAP_FACTOR,
  groundTruth: null,
  escalas: [],
  puladas: [],
  finished: null,
  wallSecondsTotal: null,
  parouPor: null,
};
function checkpoint() { fs.writeFileSync(CHECKPOINT, JSON.stringify(state, null, 2)); }

// ================================================================ uma escala
function runScale(familia, escala, edges, nv, estTri) {
  const W = (nv >> 5) + 1;
  const m = edges.length;
  const wordOps = Math.round((m + estTri) * W * (1 + SEEDS.length));
  console.log(`\n[ESTIMATIVA ${familia} escala=${escala}] vertices=${nv} m=${m} W=${W} #triangulos_est=${Math.round(estTri)} -> wordOps=${wordOps.toExponential(2)} (21 realizacoes)`);
  return { W, m, wordOps };
}

function measureScale(familia, escala, edges, nv, W, m, wordOps) {
  const ts = performance.now();
  const { rows } = rowsFromEdges(nv, edges);
  const real = countK3K4Bitset(rows, nv, W);
  const target = SWAP_FACTOR * m;
  const K4s = [], Ts = [];
  let minAcc = Infinity;
  for (const s of SEEDS) {
    const r = swapNull(edges, nv, s + escala * 104729, target);
    K4s.push(r.K4); Ts.push(r.T); minAcc = Math.min(minAcc, r.accepted);
  }
  const n4m = mean(K4s), n4s = std(K4s);
  const n3m = mean(Ts);
  const rt = (performance.now() - ts) / 1000;
  const rec = {
    familia, escala, vertices: nv, m, W,
    N4: real.K4,
    null4Mean: n4m, null4Std: n4s,
    null4Min: Math.min(...K4s), null4Max: Math.max(...K4s),
    delta4: real.K4 / n4m,
    absDev4: Math.abs(real.K4 / n4m - 1),
    minAccepted4: minAcc, targetAccepted4: target,
    formulaOK_c4: null,
    N3: real.T, null3Mean: n3m, null3Std: std(Ts), delta3: real.T / n3m,
    seeds: SEEDS.length,
    wordOpsEstimadas: wordOps,
    runtimeSeconds: rt,
  };
  if (familia === 'Paley') {
    const f = c4Formula(escala);
    rec.c4_formula_C074 = f.c4;
    rec.formulaOK_c4 = (real.K4 === f.c4);
  }
  console.log(`[${familia} ${escala}] N4=${rec.N4}${familia === 'Paley' ? ` (C-074 ${rec.formulaOK_c4 ? 'OK' : 'DIVERGE'})` : ''} <null4>=${n4m.toFixed(1)} +/- ${n4s.toFixed(1)} [min ${rec.null4Min}, max ${rec.null4Max}] | delta4=${rec.delta4.toFixed(5)} |d4-1|=${rec.absDev4.toFixed(5)} | delta3=${rec.delta3.toFixed(5)} | ${rt.toFixed(1)}s`);
  return rec;
}

// ================================================================ main
function main() {
  console.log('=== B-002 :: k=4 em TCG e Paley (script de scratch) ===');
  console.log(`node ${process.version}; teto de parede ${WALL_CAP_SECONDS / 60} min\n`);

  console.log('--- GROUND TRUTH (§30) — antes de qualquer numero novo ---');
  const gt = groundTruth();
  state.groundTruth = gt;
  checkpoint();
  console.log(`--- GROUND TRUTH: ${gt.status} (${elapsed().toFixed(1)}s) ---`);
  if (gt.status !== 'PASSOU') {
    state.parouPor = 'ground truth FALHOU — pipeline suspeito; nenhum numero novo produzido (B-002 GT3: "se k=3 nao reproduzir, pare")';
    state.finished = new Date().toISOString();
    state.wallSecondsTotal = elapsed();
    checkpoint();
    console.log(`PARANDO: ${state.parouPor}`);
    console.log(JSON.stringify(gt.items.flatMap(i => i.failures), null, 2));
    return;
  }

  let prevScaleSeconds = 0;
  const plano = [
    ...NS_TCG.map(n => ({ familia: 'TCG', escala: n, obrig: true })),
    ...QS_PALEY_OBRIG.map(q => ({ familia: 'Paley', escala: q, obrig: true })),
    ...QS_PALEY_OPC.map(q => ({ familia: 'Paley', escala: q, obrig: false })),
  ];

  for (const item of plano) {
    const { familia, escala, obrig } = item;
    if (elapsed() > WALL_CAP_SECONDS) {
      state.puladas.push({ familia, escala, motivo: `teto de parede de ${WALL_CAP_SECONDS / 60} min estourado (${elapsed().toFixed(0)}s decorridos)`, wordOpsEstimadas: null });
      state.parouPor = 'teto de tempo de parede (90 min)';
      checkpoint();
      continue;
    }
    const edges = familia === 'TCG' ? tcgEdges(escala) : paleyEdges(escala);
    const nv = escala; // TCG: n vertices; Paley: q vertices
    const estTri = familia === 'Paley'
      ? escala * (escala - 1) * (escala - 5) / 48
      : (() => { const { rows, W } = rowsFromEdges(nv, edges); return countK3K4Bitset(rows, nv, W).T; })();
    const est = runScale(familia, escala, edges, nv, estTri);

    if (est.wordOps > WORDOPS_CAP) {
      const motivo = `estimativa ${est.wordOps.toExponential(2)} operacoes de palavra > teto ~1e9/escala (B-002 item 4 do algoritmo obrigatorio)`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ familia, escala, obrigatoria: obrig, motivo, wordOpsEstimadas: est.wordOps });
      checkpoint();
      continue;
    }
    if (prevScaleSeconds > PREV_SCALE_CAP_SECONDS) {
      const motivo = `escala anterior levou ${prevScaleSeconds.toFixed(0)}s > 600s (B-002 item 4 do algoritmo obrigatorio)`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ familia, escala, obrigatoria: obrig, motivo, wordOpsEstimadas: est.wordOps });
      checkpoint();
      continue;
    }
    if (!obrig && elapsed() > WALL_CAP_SECONDS * 0.75) {
      const motivo = `escala OPCIONAL e orcamento de parede ja em ${elapsed().toFixed(0)}s (>75% do teto)`;
      console.log(`  >> PULADA: ${motivo}`);
      state.puladas.push({ familia, escala, obrigatoria: obrig, motivo, wordOpsEstimadas: est.wordOps });
      checkpoint();
      continue;
    }

    const rec = measureScale(familia, escala, edges, nv, est.W, est.m, est.wordOps);
    rec.obrigatoria = obrig;
    state.escalas.push(rec);
    prevScaleSeconds = rec.runtimeSeconds;
    checkpoint(); // <<< CHECKPOINT antes de comecar a proxima escala
  }

  state.finished = new Date().toISOString();
  state.wallSecondsTotal = elapsed();
  if (!state.parouPor) state.parouPor = 'plano concluido dentro do orcamento';
  checkpoint();

  console.log('\n=== RESUMO ===');
  for (const r of state.escalas) {
    console.log(`${r.familia}\t${r.escala}\tN4=${r.N4}\t<null4>=${r.null4Mean.toFixed(1)}+/-${r.null4Std.toFixed(1)}\tdelta4=${r.delta4.toFixed(5)}\tdelta3=${r.delta3.toFixed(5)}`);
  }
  console.log(`\nescalas puladas: ${state.puladas.length}`);
  for (const p of state.puladas) console.log(`  ${p.familia} ${p.escala}: ${p.motivo}`);
  console.log(`\nparede total: ${state.wallSecondsTotal.toFixed(1)}s; parou por: ${state.parouPor}`);
  console.log(`checkpoint: ${CHECKPOINT}`);
}

main();
