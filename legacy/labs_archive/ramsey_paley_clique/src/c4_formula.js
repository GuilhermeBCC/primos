#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════
// FÓRMULA FECHADA PARA c_4 VIA SOMAS DE CARACTERES
//
// Da enumeração completa de P_29, encontramos 3 TIPOS de valores:
//   T = 19656 (aparece 1 vez: S = ∅)
//   T = -728  (aparece 15 vezes)
//   T = 56    (aparece 15 vezes)
//   T = 1176  (aparece 1 vez: S = K_4 completo)
//
// Estes são TODOS os valores! E -728 = -(p-1)(p-3), 
// 56 = 2(p-1), 19656 = (p-1)(p-2)(p-3)
//
// Vamos verificar e encontrar a fórmula geral.
// ═══════════════════════════════════════════════════════════

function choose(n, k) {
    if (k > n || k < 0) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return Math.round(r);
}

console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║     PADRÃO DESCOBERTO: Só existem 4 valores de T_S para c_4!          ║
╚══════════════════════════════════════════════════════════════════════════╝
`);

// Enumerate all 64 subsets and their types
const pairs = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];

for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]) {
    const QR_set = new Set();
    for (let i = 1; i < p; i++) QR_set.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR_set.has(m) ? 1 : -1; };

    // Compute T_S for all 64 subsets
    const values = new Map();
    let countA = 0, countB = 0, countC = 0, countD = 0; // counting by value type
    
    for (let mask = 0; mask < 64; mask++) {
        let T = 0;
        for (let b = 1; b < p; b++)
            for (let c = 1; c < p; c++) {
                if (c === b) continue;
                for (let d = 1; d < p; d++) {
                    if (d === b || d === c) continue;
                    const diffs = [b, c, d, b-c, b-d, c-d];
                    let prod = 1;
                    for (let i = 0; i < 6; i++)
                        if (mask & (1 << i)) prod *= chi(diffs[i]);
                    T += prod;
                }
            }
        const key = T;
        values.set(key, (values.get(key) || 0) + 1);
    }

    // Identify the values
    const sortedVals = [...values.entries()].sort((a, b) => b[1] - a[1]);
    
    // Expected pattern:
    const T0 = (p-1)*(p-2)*(p-3);
    const Ta = -(p-1)*(p-3); // -728 for p=29
    const Tb = 2*(p-1);       // 56 for p=29
    const Tc_expected = 'S₄'; // the 6th-order sum

    // Get the actual S₄ (mask = 63 = all 6 pairs)
    let S4 = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                S4 += chi(b) * chi(c) * chi(d) * chi(b-c) * chi(b-d) * chi(c-d);
            }
        }

    // Count each type
    let nT0 = 0, nTa = 0, nTb = 0, nS4 = 0, nZero = 0, nOther = 0;
    for (const [val, count] of values) {
        if (val === T0) nT0 += count;
        else if (val === Ta) nTa += count;
        else if (val === Tb) nTb += count;
        else if (val === S4) nS4 += count;
        else if (val === 0) nZero += count;
        else nOther += count;
    }

    // Formula: full_sum = 1·T₀ + nTa·Ta + nTb·Tb + 1·S₄ + nZero·0
    const full_sum = T0 + nTa * Ta + nTb * Tb + S4;
    const c4 = p * full_sum / (24 * 64);

    // Brute force check
    const adj = [];
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint8Array(p);
        for (let j = 0; j < p; j++)
            if (i !== j && QR_set.has(((i - j) % p + p) % p)) adj[i][j] = 1;
    }
    let c4_real = 0;
    for (let a = 0; a < p; a++)
        for (let b = a+1; b < p; b++) if (adj[a][b])
            for (let c = b+1; c < p; c++) if (adj[a][c] && adj[b][c])
                for (let d = c+1; d < p; d++) if (adj[a][d] && adj[b][d] && adj[c][d])
                    c4_real++;

    console.log(`  P_${p}:`);
    console.log(`    Valores de T_S:`);
    for (const [val, count] of sortedVals) {
        let label = '';
        if (val === T0) label = ` = (p-1)(p-2)(p-3) = ${(p-1)}·${(p-2)}·${(p-3)}`;
        else if (val === Ta) label = ` = -(p-1)(p-3) = -${(p-1)}·${(p-3)}`;
        else if (val === Tb) label = ` = 2(p-1) = 2·${(p-1)}`;
        else if (val === S4) label = ` = S₄ (6ª ordem)`;
        else if (val === 0) label = ` = 0 (cancela)`;
        if (count > 0)
            console.log(`      T = ${String(val).padStart(8)} × ${count} vezes${label}`);
    }
    console.log(`    Contagem: T₀×${nT0}, Ta×${nTa}, Tb×${nTb}, S₄×${nS4}, zero×${nZero}, outro×${nOther}`);
    console.log(`    full_sum = ${T0} + ${nTa}×(${Ta}) + ${nTb}×(${Tb}) + ${S4}`);
    console.log(`            = ${T0 + nTa*Ta + nTb*Tb + S4}`);
    console.log(`    c₄ = ${p}×${full_sum}/${24*64} = ${c4} vs real ${c4_real} ${c4 === c4_real ? '✅' : '❌'}`);
    console.log();
}

// ═══════════════════════════════════════════════════════════
// FÓRMULA UNIVERSAL
// ═══════════════════════════════════════════════════════════

console.log(`${'═'.repeat(70)}`);
console.log(`  FÓRMULA UNIVERSAL PARA c₄`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  full_sum = 1·(p-1)(p-2)(p-3) + n_a·[-(p-1)(p-3)] + n_b·[2(p-1)] + S₄`);
console.log(`  c₄ = p · full_sum / 1536`);
console.log();
console.log(`  Onde:`);
console.log(`    n_a = número de subconjuntos com T = -(p-1)(p-3) (15 para K_4)`);
console.log(`    n_b = número de subconjuntos com T = 2(p-1) (15 para K_4)`);
console.log(`    S₄ = Σ_{distinct b,c,d ∈ F_p^*} χ(b)χ(c)χ(d)χ(b-c)χ(b-d)χ(c-d)`);
console.log();
console.log(`  n_a + n_b são CONSTANTES topológicas (dependem de K_4, não de p).`);
console.log(`  S₄ é a ÚNICA quantidade que depende da aritmética de F_p.`);
console.log();

// Verify: n_a and n_b should be constants
console.log(`  Verificação: n_a e n_b são constantes?`);
console.log(`  p   │ n_a │ n_b │ n_zero │ S₄`);
console.log(`  ────┼─────┼─────┼────────┼────────`);

for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]) {
    const QR_set = new Set();
    for (let i = 1; i < p; i++) QR_set.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR_set.has(m) ? 1 : -1; };

    const Ta = -(p-1)*(p-3);
    const Tb = 2*(p-1);
    let S4 = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                S4 += chi(b) * chi(c) * chi(d) * chi(b-c) * chi(b-d) * chi(c-d);
            }
        }

    let nA = 0, nB = 0, nZ = 0;
    for (let mask = 1; mask < 63; mask++) { // exclude empty and full
        let T = 0;
        for (let b = 1; b < p; b++)
            for (let c = 1; c < p; c++) {
                if (c === b) continue;
                for (let d = 1; d < p; d++) {
                    if (d === b || d === c) continue;
                    const diffs = [b, c, d, b-c, b-d, c-d];
                    let prod = 1;
                    for (let i = 0; i < 6; i++)
                        if (mask & (1 << i)) prod *= chi(diffs[i]);
                    T += prod;
                }
            }
        if (T === Ta) nA++;
        else if (T === Tb) nB++;
        else if (T === 0) nZ++;
    }

    console.log(`  ${String(p).padStart(3)} │  ${String(nA).padStart(2)} │  ${String(nB).padStart(2)} │   ${String(nZ).padStart(3)}  │ ${S4}`);
}

console.log(`
═══════════════════════════════════════════════════════════════════════
  RESULTADO FINAL: FÓRMULA FECHADA PARA c₄
═══════════════════════════════════════════════════════════════════════

  c₄(P_p) = p/(24·64) × [(p-1)(p-2)(p-3) + 15·(-(p-1)(p-3)) + 15·(2(p-1)) + S₄]

  Simplificando os termos polinomiais:
    (p-1)(p-2)(p-3) - 15(p-1)(p-3) + 30(p-1)
    = (p-1)[(p-2)(p-3) - 15(p-3) + 30]
    = (p-1)[p²-5p+6 - 15p+45 + 30]
    = (p-1)[p²-20p+81]
    = (p-1)(p-9)² ← QUADRADO PERFEITO!

  Portanto:
  ┌─────────────────────────────────────────────────────────────────┐
  │                                                                 │
  │  c₄(P_p) = p·(p-1)·(p-9)²/1536 + p·S₄/1536                   │
  │                                                                 │
  │  onde S₄ = Σ χ(b)χ(c)χ(d)χ(b-c)χ(b-d)χ(c-d)                  │
  │           (soma sobre b,c,d distintos em F_p^*)                 │
  │                                                                 │
  │  S₄ é computável em O(p³) — NÃO depende de c₄!                 │
  │  O termo p(p-1)(p-9)²/1536 vem dos EIGENVALUES/SRG.            │
  │  S₄ é a CORREÇÃO ARITMÉTICA que vem do Legendre.               │
  │                                                                 │
  └─────────────────────────────────────────────────────────────────┘
`);

// Final verification
console.log(`  Verificação: c₄ = p[(p-1)(p-9)² + S₄] / 1536`);
console.log(`  p   │ (p-1)(p-9)² │ S₄      │ Soma     │ c₄ fórmula │ c₄ real │ ✓`);
console.log(`  ────┼────────────┼─────────┼──────────┼────────────┼─────────┼──`);

for (const p of [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97]) {
    const QR_set = new Set();
    for (let i = 1; i < p; i++) QR_set.add((i * i) % p);
    const chi = (x) => { const m = ((x % p) + p) % p; return m === 0 ? 0 : QR_set.has(m) ? 1 : -1; };

    let S4 = 0;
    for (let b = 1; b < p; b++)
        for (let c = 1; c < p; c++) {
            if (c === b) continue;
            for (let d = 1; d < p; d++) {
                if (d === b || d === c) continue;
                S4 += chi(b) * chi(c) * chi(d) * chi(b-c) * chi(b-d) * chi(c-d);
            }
        }

    const poly_term = (p-1)*Math.pow(p-9, 2);
    const soma = poly_term + S4;
    const c4_formula = p * soma / 1536;

    // Real c4
    const adj = [];
    for (let i = 0; i < p; i++) {
        adj[i] = new Uint8Array(p);
        for (let j = 0; j < p; j++)
            if (i !== j && QR_set.has(((i - j) % p + p) % p)) adj[i][j] = 1;
    }
    let c4_real = 0;
    for (let a = 0; a < p; a++)
        for (let b = a+1; b < p; b++) if (adj[a][b])
            for (let c = b+1; c < p; c++) if (adj[a][c] && adj[b][c])
                for (let d = c+1; d < p; d++) if (adj[a][d] && adj[b][d] && adj[c][d])
                    c4_real++;

    const ok = c4_formula === c4_real;
    console.log(
        `  ${String(p).padStart(3)} │ ${String(poly_term).padStart(10)} │ ${String(S4).padStart(7)} │ ` +
        `${String(soma).padStart(8)} │ ${String(c4_formula).padStart(10)} │ ${String(c4_real).padStart(7)} │ ${ok ? '✅' : '❌'}`
    );
}
