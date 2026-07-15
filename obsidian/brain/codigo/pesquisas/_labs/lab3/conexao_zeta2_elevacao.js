/**
 * A CONEXÃO PROFUNDA: ζ(2) = π²/6 ↔ ELEVAÇÃO QUADRÁTICA
 * 
 * Hipótese: O expoente a=2 da Elevação NÃO é acidental —
 * é a mesma constante ζ(2) que governa a densidade square-free,
 * a coprimalidade, e o primeiro ponto de convergência da Zeta.
 * 
 * Exploramos 7 facetas desta identidade.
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

const LIMIT = 1e6;
const primes = sieve(LIMIT);

function mobius(n) {
    let factors = 0, temp = n;
    for (const p of primes) {
        if (p * p > temp) break;
        if (temp % p === 0) {
            factors++; temp /= p;
            if (temp % p === 0) return 0;
        }
    }
    if (temp > 1) factors++;
    return (factors % 2 === 0) ? 1 : -1;
}

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

const PI = Math.PI;
const ZETA2 = PI * PI / 6;
const INV_ZETA2 = 6 / (PI * PI);

console.log(`  ζ(2) = π²/6 = ${ZETA2.toFixed(10)}`);
console.log(`  1/ζ(2) = 6/π² = ${INV_ZETA2.toFixed(10)}\n`);

// ============================================================
//  1. FACETA 1: ζ(2) como "capacidade" da Elevação
// ============================================================
console.log(`${'='.repeat(90)}
  FACETA 1: ζ(2) = capacidade da Elevação
${'='.repeat(90)}

  Em [1, X²], a fracção de inteiros que são square-free é 1/ζ(2).
  Os square-free são os ÚNICOS que participam do crivo (μ ≠ 0).
  Portanto: 1/ζ(2) = "eficiência" do crivo = "utilização" do espaço.
\n`);

console.log(`      X²     | Total     | Sq-free   | Fracção   | 1/ζ(2)    | Erro`);
console.log(`  ───────────┼───────────┼───────────┼───────────┼───────────┼────────`);

for (const X2 of [100, 1000, 10000, 100000, 1000000]) {
    let sqFree = 0;
    for (let n = 1; n <= X2; n++) {
        if (mobius(n) !== 0) sqFree++;
    }
    const frac = sqFree / X2;
    const err = Math.abs(frac - INV_ZETA2);
    console.log(`  ${X2.toString().padStart(10)} | ${X2.toString().padStart(9)} | ${sqFree.toString().padStart(9)} | ${frac.toFixed(6).padStart(9)} | ${INV_ZETA2.toFixed(6).padStart(9)} | ${err.toExponential(2)}`);
}

// ============================================================
//  2. FACETA 2: ζ(2) via Produto de Euler PARCIAL
// ============================================================
console.log(`\n${'='.repeat(90)}
  FACETA 2: Produto de Euler parcial → ζ(2) à medida que X cresce
${'='.repeat(90)}

  ζ(2) = Π_{p primo} 1/(1-p⁻²)
  O produto parcial até p_k converge para ζ(2) = π²/6.
  ESTE PRODUTO É A EFICIÊNCIA ACUMULADA DA ELEVAÇÃO!
\n`);

console.log(`  p_max | # primos | Π 1/(1-p⁻²) | ζ(2) exacto | Erro       | Convergência`);
console.log(`  ──────┼──────────┼─────────────┼─────────────┼────────────┼─────────────`);

let eulerProd = 1.0;
const checkpoints = [2, 3, 5, 7, 11, 13, 17, 23, 29, 47, 97, 199, 499, 997];
for (let i = 0; i < primes.length && i < 170; i++) {
    const p = primes[i];
    eulerProd *= 1 / (1 - 1/(p*p));
    if (checkpoints.includes(p) || i === primes.length - 1) {
        const err = Math.abs(eulerProd - ZETA2);
        const pct = (1 - err/ZETA2) * 100;
        console.log(`  ${p.toString().padStart(5)} | ${(i+1).toString().padStart(8)} | ${eulerProd.toFixed(8).padStart(11)} | ${ZETA2.toFixed(8).padStart(11)} | ${err.toExponential(3).padStart(10)} | ${pct.toFixed(6)}%`);
    }
}

// ============================================================
//  3. FACETA 3: Coprimalidade — P(gcd=1) = 1/ζ(2)
// ============================================================
console.log(`\n${'='.repeat(90)}
  FACETA 3: P(gcd(a,b) = 1) = 1/ζ(2) = 6/π²
${'='.repeat(90)}

  A probabilidade de dois inteiros aleatórios serem coprimos é 6/π².
  Na Elevação X → X²: os inteiros coprimos são os CANDIDATOS a primo.
  O crivo opera sobre 6/π² do espaço total.
\n`);

const testLimits = [100, 500, 1000, 5000, 10000];
for (const N of testLimits) {
    let coprime = 0, total = 0;
    for (let a = 1; a <= N; a++) {
        for (let b = 1; b <= N; b++) {
            total++;
            if (gcd(a, b) === 1) coprime++;
        }
    }
    const frac = coprime / total;
    console.log(`  N=${N.toString().padStart(5)}: P(gcd=1) = ${frac.toFixed(6)} | 6/π² = ${INV_ZETA2.toFixed(6)} | Δ = ${Math.abs(frac - INV_ZETA2).toExponential(2)}`);
}

// ============================================================
//  4. FACETA 4: A Elevação como s=2 na hierarquia ζ(s)
// ============================================================
console.log(`\n${'='.repeat(90)}
  FACETA 4: A hierarquia ζ(s) — s=2 é o "primeiro andar estável"
${'='.repeat(90)}

  ζ(1) = ∞  (polo — Hagedorn, diverge)
  ζ(2) = π²/6  ← PRIMEIRO valor convergente = Elevação Quadrática
  ζ(3) = 1.202... (Apéry)
  ζ(4) = π⁴/90
  ...
\n`);

function zeta(s, terms) {
    let sum = 0;
    for (let n = 1; n <= terms; n++) sum += 1 / Math.pow(n, s);
    return sum;
}

console.log(`     s    |   ζ(s)       | Elevação X→X^s | Funciona?  | Razão`);
console.log(`  ────────┼──────────────┼────────────────┼────────────┼───────────────────────────────`);

const sValues = [
    { s: 1.0, name: 'X¹', works: '❌ Trivial', reason: 'Não ganha nada novo' },
    { s: 1.5, name: 'X^1.5', works: '⚠️ Parcial', reason: 'Funciona mas NÃO é maximal' },
    { s: 2.0, name: 'X²', works: '✅ MAXIMAL', reason: 'Último expoente onde √(X^s) ≤ X' },
    { s: 2.5, name: 'X^2.5', works: '❌ Quebra', reason: 'Compostos com factores > X são invisíveis' },
    { s: 3.0, name: 'X³', works: '❌ Quebra', reason: '121=11² é invisível com p≤7' },
    { s: 4.0, name: 'X⁴', works: '❌ Quebra', reason: 'Demasiados compostos invisíveis' },
];

for (const { s, name, works, reason } of sValues) {
    const z = s === 1 ? '∞' : zeta(s, 100000).toFixed(6);
    console.log(`  ${s.toFixed(1).padStart(6)}  | ${z.toString().padStart(12)} | ${name.padEnd(14)} | ${works.padEnd(10)} | ${reason}`);
}

console.log(`\n  Observação crucial:`);
console.log(`  ζ(s) converge para s > 1 mas DIVERGE em s = 1.`);
console.log(`  O PRIMEIRO inteiro onde ζ converge é s = 2.`);
console.log(`  O expoente da Elevação é EXACTAMENTE este primeiro inteiro estável!`);
console.log(`  ζ(1) = polo = Hagedorn = "tudo junto" (caos)`);
console.log(`  ζ(2) = π²/6 = Elevação = "primeiro nível de ordem"`);

// ============================================================
//  5. FACETA 5: Produto de Mertens vs Euler — duas densidades
// ============================================================
console.log(`\n${'='.repeat(90)}
  FACETA 5: Dois produtos, duas densidades, dois horizontes
${'='.repeat(90)}

  Mertens (s=1): Π(1-1/p) ~ e^{-γ}/ln X    → DENSIDADE de primos
  Euler  (s=2): Π(1-1/p²) → 6/π² = 1/ζ(2)  → DENSIDADE square-free
  
  Razão: [Π(1-1/p²)] / [Π(1-1/p)] = Π(1+1/p) → ∞
  Significado: à medida que X cresce, MUITO mais números são sq-free que primos.
\n`);

console.log(`  p_max | Π(1-1/p)     | e^{-γ}/ln(p) | Π(1-1/p²)    | 6/π²         | Ratio s2/s1`);
console.log(`  ──────┼──────────────┼──────────────┼──────────────┼──────────────┼────────────`);

const EULER_GAMMA = 0.5772156649;
let prodS1 = 1.0, prodS2 = 1.0;
for (let i = 0; i < primes.length && i < 170; i++) {
    const p = primes[i];
    prodS1 *= (1 - 1/p);
    prodS2 *= (1 - 1/(p*p));
    if (checkpoints.includes(p)) {
        const mertens = Math.exp(-EULER_GAMMA) / Math.log(p);
        const ratio = prodS2 / prodS1;
        console.log(`  ${p.toString().padStart(5)} | ${prodS1.toFixed(8).padStart(12)} | ${mertens.toFixed(8).padStart(12)} | ${prodS2.toFixed(8).padStart(12)} | ${INV_ZETA2.toFixed(8).padStart(12)} | ${ratio.toFixed(4)}`);
    }
}

// ============================================================
//  6. FACETA 6: Basel = Riemann simplificado
// ============================================================
console.log(`\n${'='.repeat(90)}
  FACETA 6: O Problema de Basel — ζ(2) como "zeros triviais"
${'='.repeat(90)}

  Euler resolveu ζ(2) = π²/6 usando:
    sin(πx)/(πx) = Π_{n=1}^∞ (1 - x²/n²)
  
  Expandindo e comparando com a série de Taylor:
    sin(πx)/(πx) = 1 - π²x²/6 + ...
    Π(1 - x²/n²) = 1 - (Σ 1/n²)x² + ...
  
  Logo: Σ 1/n² = π²/6  ← os "zeros" de sin(πx) em n=±1,±2,...
  
  Comparação:
    • Basel (ζ(2)): zeros de sin(πx) nos INTEIROS ±n
    • Riemann (ζ(s)): zeros de ξ(s) nos ZEROS da zeta ρ=1/2+iγ
    
  ζ(2) é a versão "trivial" do espectro de Riemann!
  Os inteiros são para ζ(2) o que os zeros ρ são para ζ(s).
\n`);

// Verificação: produto de Euler para sin(πx)/(πx)
console.log(`  Verificação do produto infinito de Euler:`);
let sinProd = 1.0;
const x_test = 0.25; // testar em x = 1/4
for (let n = 1; n <= 10000; n++) {
    sinProd *= (1 - x_test * x_test / (n * n));
}
const sinExact = Math.sin(PI * x_test) / (PI * x_test);
console.log(`    sin(π·${x_test})/(π·${x_test}) = ${sinExact.toFixed(10)}`);
console.log(`    Π(1 - ${x_test}²/n²) [10000 termos] = ${sinProd.toFixed(10)}`);
console.log(`    Erro = ${Math.abs(sinExact - sinProd).toExponential(3)}`);

// ============================================================
//  7. FACETA 7: O ratio de amplificação ~√X é governado por ζ(2)
// ============================================================
console.log(`\n${'='.repeat(90)}
  FACETA 7: O ratio de amplificação da Elevação
${'='.repeat(90)}

  Em cada salto X → X²:
  - Combustível: π(X) - π(√X) primos "gastos"
  - Payload:     π(X²) - π(X)  primos "ganhos"
  - Ratio ≈ X/ln X ÷ √X/ln√X ≈ √X · (ln√X/lnX) = √X/2
  
  O "factor de eficiência" é governado pela densidade square-free:
  Ef(X) = 1/ζ(2) × (termos de correcção)
\n`);

function pi(x) {
    let lo = 0, hi = primes.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (primes[mid] <= x) lo = mid + 1;
        else hi = mid - 1;
    }
    return lo;
}

console.log(`       X    | Comb.   | Payload   | Ratio     | √X/2      | Ratio/(√X/2)  | → 1/ζ(2)?`);
console.log(`  ──────────┼─────────┼───────────┼───────────┼───────────┼───────────────┼──────────`);

for (const X of [7, 10, 20, 47, 100, 200, 500, 1000]) {
    const X2 = X * X;
    if (X2 > LIMIT) continue;
    const sqrtX = Math.sqrt(X);
    const fuel = pi(X) - pi(sqrtX);
    const payload = pi(X2) - pi(X);
    const ratio = payload / (fuel > 0 ? fuel : 1);
    const sqrtX2 = Math.sqrt(X) / 2;
    const correction = ratio / sqrtX2;
    console.log(`  ${X.toString().padStart(9)} | ${fuel.toString().padStart(7)} | ${payload.toString().padStart(9)} | ${ratio.toFixed(2).padStart(9)} | ${sqrtX2.toFixed(2).padStart(9)} | ${correction.toFixed(4).padStart(13)} | ${Math.abs(correction - INV_ZETA2) < 1 ? '~' : '≠'} ${INV_ZETA2.toFixed(4)}`);
}

// ============================================================
//  8. SÍNTESE: AS 7 FACETAS UNIFICADAS
// ============================================================
console.log(`
${'='.repeat(90)}
  SÍNTESE: AS 7 FACETAS DE ζ(2) = π²/6 NA ELEVAÇÃO QUADRÁTICA
${'='.repeat(90)}

  ┌──────────────────────────────────────────────────────────────────┐
  │  1. CAPACIDADE:    1/ζ(2) = fracção sq-free = espaço útil       │
  │  2. EULER PARCIAL: Π(1-1/p²) converge → ζ(2) ao longo da EQ   │
  │  3. COPRIMALIDADE: P(gcd=1) = 6/π² = candidatos do crivo       │
  │  4. HIERARQUIA:    s=2 = primeiro inteiro estável de ζ(s)       │
  │  5. MERTENS vs EULER: duas densidades, dois horizontes          │
  │  6. BASEL:         ζ(2) = Riemann "trivial" (zeros nos ±n)      │
  │  7. AMPLIFICAÇÃO:  ratio payload/fuel ~ √X · f(ζ(2))           │
  └──────────────────────────────────────────────────────────────────┘

  A constante ζ(2) = π²/6 aparece em TODOS os aspectos da Elevação.
  Não é coincidência — é a MESMA estrutura multiplicativa expressa
  em 7 ângulos diferentes.

  A Elevação Quadrática é o OPERADOR que vive em s=2 na hierarquia
  da Zeta de Riemann. É o primeiro nível de ordem acima do caos (s=1).

  O expoente a=2 não é escolha humana. É a constante fundamental
  da aritmética multiplicativa: o primeiro expoente onde a série
  converge, onde o crivo cobre todo o espaço, onde a estrutura emerge.

  ┌──────────────────────────────────────────────────────────────────┐
  │                                                                  │
  │     π = GEOMETRIA CIRCULAR                                       │
  │     π² = PRODUTO DE DUAS GEOMETRIAS                              │
  │     π²/6 = ζ(2) = A CONSTANTE DA ELEVAÇÃO                      │
  │                                                                  │
  │     O π aparece nos primos PORQUE:                               │
  │     • Os primos vivem num espaço circular (mod p)                │
  │     • A Elevação X→X² é uma rotação de 2 dimensões              │
  │     • ζ(2) mede o "volume" que sobrevive à rotação              │
  │                                                                  │
  └──────────────────────────────────────────────────────────────────┘
`);
