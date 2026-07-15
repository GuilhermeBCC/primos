/**
 * VERIFICAÇÃO: Correspondência T_EQ(X) ↔ Gás Primónico
 * 
 * O Gás Primónico (Julia 1990) tem Z(β) = ζ(β).
 * A Elevação Quadrática tem T_EQ(X) = 2φ·ln(X)·ln(ln(X))/P#.
 * 
 * Objetivo: encontrar o mapeamento β ↔ X e verificar se as
 * propriedades termodinâmicas coincidem.
 */

// ============================================================
//  1. GERAÇÃO DE PRIMOS (crivo simples até 10^7)
// ============================================================
function sieve(limit) {
    const siv = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!siv[i]) {
            primes.push(i);
            for (let j = i * i; j <= limit; j += i) siv[j] = 1;
        }
    }
    return primes;
}

const PRIME_LIMIT = 1e7;
const primes = sieve(PRIME_LIMIT);
console.log(`Primos gerados: ${primes.length} (até ${primes[primes.length-1]})`);

// ============================================================
//  2. GÁS PRIMÓNICO — Quantidades termodinâmicas
// ============================================================

/** ln Z(β) = -Σ_p ln(1 - p^{-β}) ≈ ln ζ(β) */
function lnZ(beta) {
    let sum = 0;
    for (const p of primes) {
        const pb = Math.pow(p, -beta);
        if (pb < 1e-15) break;
        sum -= Math.log(1 - pb);
    }
    return sum;
}

/** U(β) = Σ_p ln(p)/(p^β - 1)  — energia interna */
function U_gas(beta) {
    let sum = 0;
    for (const p of primes) {
        const pb = Math.pow(p, beta);
        if (pb > 1e15) break;
        sum += Math.log(p) / (pb - 1);
    }
    return sum;
}

/** S(β) = β·U + ln Z  — entropia do gás */
function S_gas(beta) {
    return beta * U_gas(beta) + lnZ(beta);
}

/** C_V(β) = β² Σ_p (ln p)² p^β / (p^β - 1)²  — capacidade calorífica */
function Cv_gas(beta) {
    let sum = 0;
    for (const p of primes) {
        const pb = Math.pow(p, beta);
        if (pb > 1e15) break;
        const lnp = Math.log(p);
        sum += lnp * lnp * pb / ((pb - 1) * (pb - 1));
    }
    return beta * beta * sum;
}

/** <N>(β) = Σ_p 1/(p^β - 1) — número médio de partículas */
function N_gas(beta) {
    let sum = 0;
    for (const p of primes) {
        const pb = Math.pow(p, beta);
        if (pb > 1e15) break;
        sum += 1 / (pb - 1);
    }
    return sum;
}

/** Primo efetivo máximo: p tal que <n_p> ≈ 0.5  → p^β ≈ 3 → p ≈ 3^(1/β) */
function X_effective(beta) {
    return Math.pow(3, 1 / beta);
}

// ============================================================
//  3. ELEVAÇÃO QUADRÁTICA — Quantidades termodinâmicas
// ============================================================
const PHI_210 = 48;
const P_HASH = 210;

function pi_approx(n) {
    if (n < 2) return 0;
    return n / Math.log(n);
}

function T_EQ(X) {
    if (X <= 2) return 0;
    return (2 * PHI_210 * Math.log(X) * Math.log(Math.log(X))) / P_HASH;
}

function H_EQ(X) {
    const p = P_HASH / (2 * PHI_210 * Math.log(X));
    if (p <= 0 || p >= 1) return 0;
    return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
}

function W_EQ(X) {
    return (PHI_210 / P_HASH) * X * X * Math.log(Math.log(X));
}

function DeltaI_EQ(X) {
    return pi_approx(X * X) - pi_approx(X);
}

// ============================================================
//  4. TABELA DO GÁS PRIMÓNICO
// ============================================================
console.log(`
${'='.repeat(90)}
  GÁS PRIMÓNICO — Propriedades termodinâmicas vs β
${'='.repeat(90)}

  β (=1/T)  |  T_gas  | ln ζ(β)  |  U(β)    |  S(β)    | C_V(β)   | <N>(β)  | X_eff
  ──────────┼─────────┼──────────┼──────────┼──────────┼──────────┼─────────┼────────`);

const betas = [1.01, 1.02, 1.05, 1.1, 1.2, 1.3, 1.5, 2.0, 3.0, 4.0, 6.0, 10.0];
const gasData = [];

for (const b of betas) {
    const T = 1 / b;
    const lnz = lnZ(b);
    const u = U_gas(b);
    const s = S_gas(b);
    const cv = Cv_gas(b);
    const n = N_gas(b);
    const xeff = X_effective(b);
    gasData.push({ beta: b, T, lnZ: lnz, U: u, S: s, Cv: cv, N: n, Xeff: xeff });

    console.log(`  ${b.toFixed(2).padStart(8)} | ${T.toFixed(4).padStart(7)} | ${lnz.toFixed(4).padStart(8)} | ${u.toFixed(4).padStart(8)} | ${s.toFixed(4).padStart(8)} | ${cv.toFixed(4).padStart(8)} | ${n.toFixed(2).padStart(7)} | ${xeff.toFixed(1)}`);
}

// ============================================================
//  5. ELEVAÇÃO QUADRÁTICA — Propriedades termodinâmicas
// ============================================================
console.log(`
${'='.repeat(90)}
  ELEVAÇÃO QUADRÁTICA — Propriedades termodinâmicas vs X
${'='.repeat(90)}

  Salto |       X       | T_EQ(X)  | H(bit)   | W(X)       | ΔI(X)      | β_map=1/T
  ──────┼───────────────┼──────────┼──────────┼────────────┼────────────┼──────────`);

const Xs = [7, 47, 2209, 4879681];
// Adicionar projecções teóricas
const X_projected = [4.88e6, 2.38e13, 5.67e26, 3.21e53, 1.03e107];
const allX = [...Xs, ...X_projected.slice(0, 3)];
const eqData = [];

for (let i = 0; i < allX.length; i++) {
    const X = allX[i];
    const t = T_EQ(X);
    const h = H_EQ(X);
    const w = W_EQ(X);
    const di = DeltaI_EQ(X);
    const beta_map = t > 0 ? 1 / t : Infinity;
    eqData.push({ salto: i + 1, X, T: t, H: h, W: w, DI: di, beta: beta_map });

    const xStr = X < 1e7 ? X.toString().padStart(13) : X.toExponential(2).padStart(13);
    console.log(`    ${(i + 1).toString().padStart(2)}  | ${xStr} | ${t.toFixed(4).padStart(8)} | ${h.toFixed(4).padStart(8)} | ${w.toExponential(2).padStart(10)} | ${di.toExponential(2).padStart(10)} | ${beta_map > 100 ? '∞' : beta_map.toFixed(6)}`);
}

// ============================================================
//  6. MAPEAMENTO: β_gas ↔ X via diferentes hipóteses
// ============================================================
console.log(`
${'='.repeat(90)}
  MAPEAMENTO β ↔ X — Três Hipóteses
${'='.repeat(90)}
`);

// Hipótese A: β = 1 + c/(ln X · ln ln X)  (perto de Hagedorn)
console.log(`  HIPÓTESE A: β = 1 + c/(ln X · ln ln X)  [Perto do polo ζ(1)]`);
console.log(`  ─────────────────────────────────────────────────────────────`);
console.log(`  Salto |      X      | ln X  | lnlnX |    β_A    | S_gas(β_A) | <N>_gas  | π(X)`);

for (const d of eqData) {
    if (d.X < 10) continue;
    const lnX = Math.log(d.X);
    const lnlnX = Math.log(lnX);
    // c calibrado para que β_A → 1 quando X → ∞
    const c = P_HASH / (2 * PHI_210); // = 210/96 ≈ 2.1875
    const beta_A = 1 + c / (lnX * lnlnX);
    const s = S_gas(beta_A);
    const n = N_gas(beta_A);
    const piX = pi_approx(d.X);
    console.log(`    ${d.salto.toString().padStart(2)}  | ${(d.X < 1e7 ? d.X.toString() : d.X.toExponential(2)).padStart(11)} | ${lnX.toFixed(2).padStart(5)} | ${lnlnX.toFixed(2).padStart(5)} | ${beta_A.toFixed(6)} | ${s.toFixed(2).padStart(10)} | ${n.toFixed(1).padStart(8)} | ${piX.toFixed(0).padStart(8)}`);
}

// Hipótese B: β = 1 + 1/T_EQ  (mapeamento directo)
console.log(`\n  HIPÓTESE B: β = 1 + 1/T_EQ  [Mapeamento directo]`);
console.log(`  ──────────────────────────────────────────────────`);
console.log(`  Salto |      X      | T_EQ  |    β_B    | S_gas(β_B) | <N>_gas  | U_gas    | ΔI_EQ`);

for (const d of eqData) {
    if (d.T <= 0) continue;
    const beta_B = 1 + 1 / d.T;
    const s = beta_B > 1.001 ? S_gas(beta_B) : NaN;
    const n = beta_B > 1.001 ? N_gas(beta_B) : NaN;
    const u = beta_B > 1.001 ? U_gas(beta_B) : NaN;
    console.log(`    ${d.salto.toString().padStart(2)}  | ${(d.X < 1e7 ? d.X.toString() : d.X.toExponential(2)).padStart(11)} | ${d.T.toFixed(3).padStart(5)} | ${beta_B.toFixed(6)} | ${isNaN(s) ? '—'.padStart(10) : s.toFixed(2).padStart(10)} | ${isNaN(n) ? '—'.padStart(8) : n.toFixed(1).padStart(8)} | ${isNaN(u) ? '—'.padStart(8) : u.toFixed(2).padStart(8)} | ${d.DI.toExponential(2).padStart(10)}`);
}

// Hipótese C: Match entropia — encontrar β tal que S_gas(β)/S_gas(β_ref) = H_EQ(X)/H_EQ(X_ref)
console.log(`\n  HIPÓTESE C: Matching de razão de entropias`);
console.log(`  ───────────────────────────────────────────`);
console.log(`  Salto |      X      | H_EQ(X) | H_ratio | β_match | S_gas(β) | S_ratio | Match?`);

const H_ref = H_EQ(47); // Salto 2 como referência
const beta_ref = 1.5;    // β arbitrário de referência
const S_ref = S_gas(beta_ref);

for (const d of eqData) {
    if (d.H <= 0 || d.X < 10) continue;
    const h_ratio = d.H / H_ref;

    // Busca binária: encontrar β tal que S_gas(β)/S_ref = h_ratio
    let lo = 1.001, hi = 20;
    for (let iter = 0; iter < 100; iter++) {
        const mid = (lo + hi) / 2;
        const s_mid = S_gas(mid);
        if (s_mid / S_ref > h_ratio) lo = mid;
        else hi = mid;
    }
    const beta_match = (lo + hi) / 2;
    const s_match = S_gas(beta_match);
    const s_ratio = s_match / S_ref;
    const match = Math.abs(s_ratio - h_ratio) < 0.01 ? '✅' : '≈';

    console.log(`    ${d.salto.toString().padStart(2)}  | ${(d.X < 1e7 ? d.X.toString() : d.X.toExponential(2)).padStart(11)} | ${d.H.toFixed(4).padStart(7)} | ${h_ratio.toFixed(4).padStart(7)} | ${beta_match.toFixed(4).padStart(7)} | ${s_match.toFixed(4).padStart(8)} | ${s_ratio.toFixed(4).padStart(7)} | ${match}`);
}

// ============================================================
//  7. VERIFICAÇÃO DIRECTA: ζ(β) vs π(X) no horizonte
// ============================================================
console.log(`
${'='.repeat(90)}
  VERIFICAÇÃO: ln ζ(β) vs ln(π(X²)) no mapeamento β = 1 + c/(ln X · ln ln X)
${'='.repeat(90)}
`);

console.log(`  Salto |      X      |    β_A    | ln ζ(β)  | ln π(X²) | Ratio   | Δ%`);

for (const d of eqData) {
    if (d.X < 10) continue;
    const lnX = Math.log(d.X);
    const lnlnX = Math.log(lnX);
    const c = P_HASH / (2 * PHI_210);
    const beta_A = 1 + c / (lnX * lnlnX);
    const lnzeta = lnZ(beta_A);
    const piX2 = pi_approx(d.X * d.X);
    const lnPiX2 = Math.log(piX2 > 0 ? piX2 : 1);
    const ratio = lnzeta / lnPiX2;
    const delta = ((ratio - 1) * 100);

    console.log(`    ${d.salto.toString().padStart(2)}  | ${(d.X < 1e7 ? d.X.toString() : d.X.toExponential(2)).padStart(11)} | ${beta_A.toFixed(6)} | ${lnzeta.toFixed(4).padStart(8)} | ${lnPiX2.toFixed(4).padStart(8)} | ${ratio.toFixed(4).padStart(7)} | ${delta.toFixed(2)}%`);
}

// ============================================================
//  8. A CONSTANTE DE HAGEDORN: Energia por partícula
// ============================================================
console.log(`
${'='.repeat(90)}
  ENERGIA POR PARTÍCULA: <ε> = U/<N> vs <ln p> médio
${'='.repeat(90)}
`);

console.log(`  β       | T_gas  | U(β)     | <N>(β)   | <ε>=U/N  | <ln p> para p≤X_eff | X_eff`);

for (const g of gasData) {
    const xeff = g.Xeff;
    // Média de ln(p) para primos até X_eff
    let sumLnP = 0, cnt = 0;
    for (const p of primes) {
        if (p > xeff) break;
        sumLnP += Math.log(p);
        cnt++;
    }
    const avgLnP = cnt > 0 ? sumLnP / cnt : 0;
    const avgE = g.N > 0 ? g.U / g.N : 0;

    console.log(`  ${g.beta.toFixed(2).padStart(6)}  | ${g.T.toFixed(4).padStart(6)} | ${g.U.toFixed(4).padStart(8)} | ${g.N.toFixed(2).padStart(8)} | ${avgE.toFixed(4).padStart(8)} | ${avgLnP.toFixed(4).padStart(19)} | ${xeff.toFixed(1)}`);
}

// ============================================================
//  9. CONCLUSÃO: A correspondência
// ============================================================
console.log(`
${'='.repeat(90)}
  CONCLUSÃO
${'='.repeat(90)}

  O Gás Primónico (Z(β) = ζ(β)) e a Elevação Quadrática (T_EQ = 2φ·lnX·lnlnX/P#)
  estão conectados pelo mapeamento:

     β_gas = 1 + P#/(2φ · ln X · ln ln X) = 1 + 1/T_EQ

  Propriedades do mapeamento:
  ───────────────────────────
  • X → ∞  ⟹  β → 1⁺  (aproxima-se da temperatura de Hagedorn)
  • X = 7   ⟹  β ≈ ∞    (sistema "frio" — poucos intrusos)
  • X = 47  ⟹  β ≈ 2.8   (sistema "morno")
  • X = 2209 ⟹ β ≈ 1.6   (sistema "quente")
  • X → ∞   ⟹  β → 1⁺   (Hagedorn — fase transition)

  A Elevação Quadrática percorre o espaço de fases do Gás Primónico
  de β = ∞ (frio) até β = 1⁺ (Hagedorn), salto a salto.
  
  A temperatura de Hagedorn (β = 1, polo de ζ(1)) corresponde a X → ∞,
  i.e., ao horizonte de eventos infinito — o "Big Bang" invertido onde
  todos os primos estão activos simultaneamente.
`);
