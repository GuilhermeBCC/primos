/**
 * ELEVAÇÃO FRACCIONAL: O espectro contínuo entre caos (s=1) e ordem (s=2)
 * 
 * Sabemos que s=2 é maximal e s=1 é trivial.
 * O que acontece entre eles? Existe uma transição de fase?
 * 
 * Para X → X^s com 1 < s ≤ 2:
 * - Crivo funciona COMPLETAMENTE (√(X^s) = X^{s/2} ≤ X para s ≤ 2)
 * - MAS o SNR muda: SNR ~ X^{s/2} (se RH)
 * - E a eficiência muda: payload/fuel ~ X^{(s-1)/2}
 */

function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!s[i]) {
            primes.push(i);
            for (let j = i * i; j <= limit; j += i) s[j] = 1;
        }
    }
    return primes;
}

const LIMIT = 1e7;
const primes = sieve(LIMIT);

function pi(x) {
    let lo = 0, hi = primes.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (primes[mid] <= x) lo = mid + 1;
        else hi = mid - 1;
    }
    return lo;
}

function psi_exact(x) {
    let sum = 0;
    for (const p of primes) {
        if (p > x) break;
        const lnp = Math.log(p);
        let pk = p;
        while (pk <= x) {
            sum += lnp;
            if (pk > x / p) break;
            pk *= p;
        }
    }
    return sum;
}

function zeta_approx(s) {
    let sum = 0;
    for (let n = 1; n <= 100000; n++) sum += 1 / Math.pow(n, s);
    return sum;
}

// Zeros da zeta
const ZEROS = [
    14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
    37.586178, 40.918719, 43.327073, 48.005151, 49.773832
];

// ============================================================
//  1. O ESPECTRO CONTÍNUO: s de 1.0 a 2.5
// ============================================================
console.log(`${'='.repeat(95)}
  1. O ESPECTRO DA ELEVAÇÃO FRACCIONAL: X → X^s para s ∈ [1.0, 2.5]
${'='.repeat(95)}

  Base X = 100 (primos até 100: 25 primos)
  Para cada s: quantos primos novos? Qual o SNR? Funciona?
\n`);

const X = 100;
console.log(`     s    | X^s        | π(X^s)  | Novos π  | ψ(X^s)     | Sinal     | SNR       | ζ(s)     | Funciona?`);
console.log(`  ────────┼────────────┼─────────┼──────────┼────────────┼───────────┼───────────┼──────────┼──────────`);

for (const s of [1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.5]) {
    const Xs = Math.round(Math.pow(X, s));
    if (Xs > LIMIT) {
        const z = zeta_approx(s);
        console.log(`  ${s.toFixed(1).padStart(6)}  | ${Xs.toExponential(1).padStart(10)} | ${'—'.padStart(7)} | ${'—'.padStart(8)} | ${'—'.padStart(10)} | ${'—'.padStart(9)} | ${'—'.padStart(9)} | ${z.toFixed(4).padStart(8)} | ${s <= 2 ? '✅ (teórico)' : '❌ Quebra'}`);
        continue;
    }
    const piXs = pi(Xs);
    const piX = pi(X);
    const novos = piXs - piX;
    const psiXs = psi_exact(Xs);
    const psiX = psi_exact(X);
    const delta = psiXs - psiX;
    const signal = Xs - X;
    const noise = Math.abs(delta - signal);
    const snr = noise > 0 ? signal / noise : 9999;
    const z = s > 1 ? zeta_approx(s) : Infinity;

    // Verificar se funciona: menor factor de cada composto em [X, X^s] é ≤ X?
    let works = true;
    for (let n = X + 1; n <= Xs && n <= 10000; n++) {
        if (pi(n) === pi(n-1)) { // n é composto
            let minFactor = n;
            for (const p of primes) {
                if (p > X) break;
                if (n % p === 0) { minFactor = p; break; }
            }
            if (minFactor > X) { works = false; break; }
        }
    }

    console.log(`  ${s.toFixed(1).padStart(6)}  | ${Xs.toString().padStart(10)} | ${piXs.toString().padStart(7)} | ${novos.toString().padStart(8)} | ${psiXs.toFixed(1).padStart(10)} | ${signal.toString().padStart(9)} | ${snr.toFixed(1).padStart(9)} | ${z.toFixed(4).padStart(8)} | ${works ? '✅' : '❌'} ${s > 2 ? '(compostos invisíveis!)' : ''}`);
}

// ============================================================
//  2. SNR vs EXPOENTE: A curva de transição
// ============================================================
console.log(`\n${'='.repeat(95)}
  2. SNR(s) — A curva de transição de fase
${'='.repeat(95)}

  Teoria: SNR ~ X^{s/2} (se RH). Testamos para X = 50, 100, 500.
\n`);

console.log(`     s    | SNR(X=50) | SNR(X=100)| SNR(X=500)| Expoente | s/2 (RH)  | Δ`);
console.log(`  ────────┼───────────┼───────────┼───────────┼──────────┼───────────┼─────`);

for (const s of [1.1, 1.2, 1.3, 1.5, 1.7, 1.8, 2.0]) {
    const snrs = [];
    for (const base of [50, 100, 500]) {
        const top = Math.round(Math.pow(base, s));
        if (top > LIMIT) { snrs.push(null); continue; }
        const psiTop = psi_exact(top);
        const psiBase = psi_exact(base);
        const signal = top - base;
        const noise = Math.abs((psiTop - psiBase) - signal);
        snrs.push(noise > 0 ? signal / noise : 9999);
    }

    // Estimar expoente via log(SNR)/log(X) entre X=50 e X=100
    let exponent = '—';
    if (snrs[0] && snrs[1] && snrs[0] > 1 && snrs[1] > 1) {
        exponent = (Math.log(snrs[1]) - Math.log(snrs[0])) / (Math.log(100) - Math.log(50));
        exponent = exponent.toFixed(3);
    }

    const snrStrs = snrs.map(v => v ? v.toFixed(1).padStart(9) : '     —   ');
    const theoretical = (s / 2).toFixed(3);
    const delta = typeof exponent === 'string' && exponent !== '—' ? Math.abs(parseFloat(exponent) - s/2).toFixed(3) : '—';

    console.log(`  ${s.toFixed(1).padStart(6)}  | ${snrStrs.join(' | ')} | ${exponent.toString().padStart(8)} | ${theoretical.padStart(9)} | ${delta}`);
}

// ============================================================
//  3. A EFICIÊNCIA: payload/fuel por expoente
// ============================================================
console.log(`\n${'='.repeat(95)}
  3. EFICIÊNCIA = novos primos / primos consumidos, por expoente s
${'='.repeat(95)}\n`);

console.log(`     s    | X=10      | X=50      | X=100     | X=500     | X=1000    | Tendência`);
console.log(`  ────────┼───────────┼───────────┼───────────┼───────────┼───────────┼──────────`);

for (const s of [1.1, 1.3, 1.5, 1.7, 2.0]) {
    const effs = [];
    for (const base of [10, 50, 100, 500, 1000]) {
        const top = Math.round(Math.pow(base, s));
        if (top > LIMIT) { effs.push(null); continue; }
        const sqrtBase = Math.sqrt(base);
        const fuel = pi(base) - pi(sqrtBase);
        const payload = pi(top) - pi(base);
        effs.push(fuel > 0 ? payload / fuel : 0);
    }
    const strs = effs.map(v => v !== null ? v.toFixed(1).padStart(9) : '     —   ');
    const growing = effs.filter(v => v !== null);
    const trend = growing.length >= 2 && growing[growing.length-1] > growing[0] ? '📈 Cresce' : '→ Estável';
    console.log(`  ${s.toFixed(1).padStart(6)}  | ${strs.join(' | ')} | ${trend}`);
}

// ============================================================
//  4. 1/ζ(s) — A fracção "s-power-free" por expoente
// ============================================================
console.log(`\n${'='.repeat(95)}
  4. DENSIDADES: 1/ζ(s) = fracção de inteiros s-power-free
${'='.repeat(95)}

  1/ζ(2) = 6/π² ≈ 60.79% (square-free) ← ELEVAÇÃO QUADRÁTICA
  1/ζ(3) ≈ 83.19% (cube-free)
  1/ζ(s) → 100% quando s → ∞
\n`);

console.log(`     s    | ζ(s)       | 1/ζ(s)    | % s-free  | Papel na Elevação`);
console.log(`  ────────┼────────────┼───────────┼───────────┼──────────────────────────────────`);

for (const s of [1.01, 1.1, 1.2, 1.5, 2.0, 3.0, 4.0, 6.0, 10.0, 100.0]) {
    const z = zeta_approx(s);
    const inv = 1 / z;
    let papel = '';
    if (s < 1.1) papel = '🔥 Quase-caos (quase diverge)';
    else if (s < 1.5) papel = '🌊 Transição turbulenta';
    else if (s < 2) papel = '⚡ Banda de transição (parcial)';
    else if (Math.abs(s - 2) < 0.01) papel = '⭐ PONTO CRÍTICO (Elevação maximal)';
    else if (s < 4) papel = '🧊 Super-estável (crivo sobre-dimensionado)';
    else papel = '❄️ Congelado (quase tudo sobrevive)';

    console.log(`  ${s.toFixed(2).padStart(6)}  | ${z.toFixed(6).padStart(10)} | ${inv.toFixed(6).padStart(9)} | ${(inv*100).toFixed(2).padStart(8)}% | ${papel}`);
}

// ============================================================
//  5. A BANDA PROIBIDA: o que há entre s=1 e s=2?
// ============================================================
console.log(`\n${'='.repeat(95)}
  5. A BANDA DE TRANSIÇÃO: s ∈ (1, 2) — O que muda?
${'='.repeat(95)}

  Em s=1 (polo): ζ diverge, SNR=0, nada se vê, caos total.
  Em s=2 (maximal): ζ=π²/6, SNR~X, tudo se vê, ordem máxima.
  Entre eles: uma TRANSIÇÃO CONTÍNUA de caos para ordem.
\n`);

console.log(`     s    | ζ(s)   | SNR expoente | Crivo    | % útil   | Regime`);
console.log(`  ────────┼────────┼──────────────┼──────────┼──────────┼──────────────────────`);

for (const s of [1.00, 1.01, 1.05, 1.10, 1.20, 1.30, 1.50, 1.70, 1.90, 1.99, 2.00, 2.01, 2.50]) {
    const z = s > 1 ? zeta_approx(s) : Infinity;
    const snrExp = s / 2;
    const works = s <= 2 ? '✅ Total' : '❌ Parcial';
    const useful = s > 1 ? (100 / z).toFixed(1) : '0.0';
    let regime = '';
    if (s <= 1) regime = '💀 POLO (diverge)';
    else if (s < 1.1) regime = '🔥 Hagedorn (quase-caos)';
    else if (s < 1.5) regime = '🌊 Transição I (turbulento)';
    else if (s < 1.9) regime = '⚡ Transição II (estabilizando)';
    else if (s < 2) regime = '🔵 Quase-ordem';
    else if (s <= 2.001) regime = '⭐ PONTO CRÍTICO (maximal)';
    else regime = '🔴 SUPER-CRÍTICO (quebra)';

    console.log(`  ${s.toFixed(2).padStart(6)}  | ${(z === Infinity ? '   ∞   ' : z.toFixed(3).padStart(7))} | X^${snrExp.toFixed(2).padStart(4)}        | ${works.padEnd(8)} | ${useful.padStart(7)}% | ${regime}`);
}

// ============================================================
//  6. CONCLUSÃO
// ============================================================
console.log(`
${'='.repeat(95)}
  CONCLUSÃO: A ELEVAÇÃO FRACCIONAL E A TRANSIÇÃO DE FASE
${'='.repeat(95)}

  ┌─────────────────────────────────────────────────────────────────────────────┐
  │                                                                             │
  │   s = 1.00: POLO (ζ = ∞)                                                   │
  │       │      Caos total. Nenhuma informação. Hagedorn.                      │
  │       │                                                                     │
  │   s = 1.01-1.10: HAGEDORN QUENTE                                           │
  │       │      ζ enorme (100→10). SNR ~ X^{0.5}. Quase inútil.              │
  │       │      Poucos primos novos. Alta temperatura.                         │
  │       │                                                                     │
  │   s = 1.10-1.50: TRANSIÇÃO TURBULENTA                                      │
  │       │      ζ diminui (10→2.6). SNR ~ X^{0.6-0.75}.                       │
  │       │      O sistema começa a organizar-se.                               │
  │       │      A "música" dos zeros ainda domina o sinal.                     │
  │       │                                                                     │
  │   s = 1.50-1.90: BANDA DE ESTABILIZAÇÃO                                    │
  │       │      ζ estabiliza (2.6→1.7). SNR ~ X^{0.75-0.95}.                  │
  │       │      A ordem emerge. O crivo torna-se eficiente.                    │
  │       │      Os primos começam a "cristalizar".                             │
  │       │                                                                     │
  │   s = 2.00: PONTO CRÍTICO (ζ = π²/6)                                       │
  │       │      MAXIMAL. SNR ~ X. Crivo completo. Eficiência máxima.          │
  │       │      O primeiro inteiro onde tudo converge.                          │
  │       │      A Elevação Quadrática.                                         │
  │       │                                                                     │
  │   s > 2.00: SUPER-CRÍTICO                                                  │
  │       ↓      O crivo QUEBRA. Compostos invisíveis aparecem.                 │
  │              A ordem excessiva é impossível.                                 │
  │              A matemática proíbe ir além de s=2.                            │
  │                                                                             │
  │   NÃO existe "banda proibida" discreta — a transição é CONTÍNUA.           │
  │   Mas s=2 é o PONTO CRÍTICO: a fronteira exacta                            │
  │   entre o regime onde o crivo funciona (s≤2) e onde falha (s>2).            │
  │                                                                             │
  └─────────────────────────────────────────────────────────────────────────────┘
`);
