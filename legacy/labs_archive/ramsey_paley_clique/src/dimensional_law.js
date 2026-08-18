#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// Teste: R_k como lei dimensional única
// Hipótese: R_k = 2^{k(k-2)/2}
//
// Derivação:
//   c_k(Paley) ≈ C(p,k) / 2^C(k,2)  (quasi-random)
//   C(m,k)     ≈ m^k / k!           (target K_m)
//   R_k = C(m,k)/c_k = (m/p)^k · 2^C(k,2)
//       = (1/√2)^k · 2^{k(k-1)/2}
//       = 2^{k(k-2)/2}
// ═══════════════════════════════════════════════════════════

function buildPaley(p) {
    const QR = new Set();
    for (let i = 1; i < p; i++) QR.add((i * i) % p);
    const adj = [];
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint8Array(p);
        for (let j = 0; j < p; j++)
            if (i !== j && QR.has(((i - j) % p + p) % p)) adj[i][j] = 1;
    }
    return adj;
}

function countCliques(adj, n, k) {
    let count = 0;
    const stack = [[]];
    while (stack.length) {
        const current = stack.pop();
        if (current.length === k) { count++; continue; }
        const start = current.length ? current[current.length - 1] + 1 : 0;
        for (let v = start; v < n; v++) {
            let ok = true;
            for (const u of current) if (!adj[u][v]) { ok = false; break; }
            if (ok) stack.push([...current, v]);
        }
    }
    return count;
}

function maxTargetSize(edges) {
    let m = 2;
    while (m * (m - 1) / 2 <= edges) m++;
    return m - 1;
}

function choose(n, k) {
    if (k > n) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

// === MAIN ===
const primes = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97];
const MAX_K = 6;

console.log(`╔════════════════════════════════════════════════════════════════╗`);
console.log(`║  HIPÓTESE: R_k = 2^{k(k-2)/2}  — objeto dimensional único   ║`);
console.log(`╚════════════════════════════════════════════════════════════════╝`);
console.log();

// Predicted values
console.log(`Predições teóricas:`);
for (let k = 1; k <= MAX_K; k++) {
    const exp = k * (k - 2) / 2;
    const R = Math.pow(2, exp);
    console.log(`  k=${k}: R_${k} = 2^{${exp.toFixed(1)}} = ${R.toFixed(4)}`);
}
console.log();

// Compute actual R_k for each prime
console.log(`${'═'.repeat(90)}`);
console.log(`  p    │ R₂ (pred=1)  │ R₃ (pred=2√2) │ R₄ (pred=16) │ R₅ (pred=128) │ c_k quasi-random?`);
console.log(`${'─'.repeat(90)}`);

const allRatios = {};

for (const p of primes) {
    const adj = buildPaley(p);
    const edges = p * (p - 1) / 4;
    const m = maxTargetSize(edges);

    const row = [`  ${String(p).padStart(4)}`];
    const ratios = {};

    for (let k = 2; k <= 5; k++) {
        if (k >= 5 && p > 41) {
            row.push('  skip    ');
            continue;
        }

        const ck = countCliques(adj, p, k);
        const ck_target = choose(m, k);
        const R_actual = ck > 0 ? ck_target / ck : Infinity;
        const exp_pred = k * (k - 2) / 2;
        const R_pred = Math.pow(2, exp_pred);
        const err = ((R_actual - R_pred) / R_pred * 100);

        // Also compute quasi-random prediction
        const ck_qr = choose(p, k) / Math.pow(2, k * (k - 1) / 2);
        const qr_ratio = ck / ck_qr;

        ratios[k] = { R_actual, R_pred, err, ck, ck_target, ck_qr, qr_ratio };

        const Rstr = R_actual === Infinity ? '    ∞' : R_actual.toFixed(2).padStart(7);
        const errStr = R_actual === Infinity ? '' : `(${err >= 0 ? '+' : ''}${err.toFixed(0)}%)`;
        row.push(` ${Rstr} ${errStr.padEnd(7)}`);
    }

    allRatios[p] = ratios;
    console.log(row.join(' │'));
}

console.log(`${'═'.repeat(90)}`);

// Detailed analysis of quasi-random accuracy
console.log(`\n${'═'.repeat(70)}`);
console.log(`  QUASI-RANDOM: c_k(Paley) vs C(p,k)/2^C(k,2)`);
console.log(`${'═'.repeat(70)}`);
console.log(`  p    │ c₂/QR₂  │ c₃/QR₃  │ c₄/QR₄  │ c₅/QR₅`);
console.log(`${'─'.repeat(70)}`);

for (const p of primes) {
    const r = allRatios[p];
    const vals = [];
    for (let k = 2; k <= 5; k++) {
        if (r[k]) {
            vals.push(r[k].qr_ratio.toFixed(4).padStart(7));
        } else {
            vals.push('  skip ');
        }
    }
    console.log(`  ${String(p).padStart(4)} │ ${vals.join(' │ ')}`);
}
console.log(`${'─'.repeat(70)}`);
console.log(`  QR perfeito = 1.0000. Desvio mostra correção de Paley vs aleatório.`);

// The dimensional law
console.log(`\n${'═'.repeat(70)}`);
console.log(`  LEI DIMENSIONAL: log₂(R_k) vs k(k-2)/2`);
console.log(`${'═'.repeat(70)}`);
console.log(`  k │ Predito k(k-2)/2 │ log₂(R_k) médio │ Erro`);
console.log(`${'─'.repeat(70)}`);

for (let k = 2; k <= 4; k++) {
    const pred = k * (k - 2) / 2;
    const logs = [];
    for (const p of primes) {
        if (allRatios[p][k] && allRatios[p][k].R_actual !== Infinity) {
            logs.push(Math.log2(allRatios[p][k].R_actual));
        }
    }
    const avg = logs.reduce((a, b) => a + b) / logs.length;
    const err = ((avg - pred) / pred * 100);
    console.log(`  ${k} │      ${pred.toFixed(1).padStart(5)}        │    ${avg.toFixed(4).padStart(7)}       │ ${pred === 0 ? 'N/A' : (err >= 0 ? '+' : '') + err.toFixed(1) + '%'}`);
}

// Decomposition: density gain × volume loss
console.log(`\n${'═'.repeat(70)}`);
console.log(`  DECOMPOSIÇÃO: R_k = (ganho densidade) × (perda volume)`);
console.log(`${'═'.repeat(70)}`);
console.log(`  k │ 2^C(k,2) │ (1/√2)^k │ Produto │ = 2^{k(k-2)/2}`);
console.log(`${'─'.repeat(70)}`);
for (let k = 1; k <= 6; k++) {
    const density = Math.pow(2, k * (k - 1) / 2);
    const volume = Math.pow(1 / Math.sqrt(2), k);
    const product = density * volume;
    const predicted = Math.pow(2, k * (k - 2) / 2);
    console.log(`  ${k} │ ${String(density.toFixed(1)).padStart(7)}  │ ${volume.toFixed(5).padStart(8)}  │ ${product.toFixed(3).padStart(8)} │ ${predicted.toFixed(3)}`);
}

console.log(`\n${'═'.repeat(70)}`);
console.log(`  INTERPRETAÇÃO GEOMÉTRICA`);
console.log(`${'═'.repeat(70)}`);
console.log(`
  O objeto único é o COMPLEXO SIMPLICIAL DE CLIQUES K(G).

  Dimensão 0: vértices        → c₁ = p
  Dimensão 1: arestas         → c₂ = p(p-1)/4
  Dimensão 2: triângulos      → c₃ = p(p-1)(p-5)/48
  Dimensão 3: tetraedros      → c₄ = ...
  Dimensão k-1: k-simplexos   → c_k

  A compressão Paley → K_m é uma DILATAÇÃO SIMPLICIAL:

    R_k = 2^{k(k-2)/2} = [ganho de densidade]^{arestas} × [perda de volume]^{vértices}
                        = 2^{C(k,2)} × (1/√2)^k

  O expoente k(k-2)/2 é QUADRÁTICO em k:
    k=1: -0.5  (contração)
    k=2:  0    (invariante!)
    k=3:  1.5  → 2√2
    k=4:  4    → 16
    k=5:  7.5  → 181
    k=6: 12    → 4096

  Cresce SUPER-EXPONENCIALMENTE. É por isso que cliques grandes
  são tão sensíveis à distribuição: cada dimensão amplifica
  mais que a anterior.
`);
