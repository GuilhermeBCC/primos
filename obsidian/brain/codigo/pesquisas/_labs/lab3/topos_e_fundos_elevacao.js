/**
 * OS TOPOS E OS FUNDOS DA ELEVAÇÃO QUADRÁTICA
 * 
 * Descobrimos que X² é o TOPO — o tecto do que podemos ver.
 * Pergunta: O que são os FUNDOS? Qual é o dual do quadrado?
 * 
 * Hipóteses a testar:
 * H1: Os fundos são os PRIMOS (os pontos irredutíveis)
 * H2: Os fundos são √X (o mínimo necessário para chegar a X)
 * H3: Os fundos são os PRIMORIALS (o "chão" mais dividido)
 * H4: Os fundos são os GAPS (o vazio entre primos)
 * H5: Os fundos são os SQUARE-FREE (μ(n) ≠ 0)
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

// Ω(n) = número total de factores primos (com multiplicidade)
function bigOmega(n) {
    let count = 0;
    let temp = n;
    for (const p of primes) {
        if (p * p > temp) break;
        while (temp % p === 0) { count++; temp /= p; }
    }
    if (temp > 1) count++;
    return count;
}

// μ(n) 
function mobius(n) {
    let factors = 0;
    let temp = n;
    for (const p of primes) {
        if (p * p > temp) break;
        if (temp % p === 0) {
            factors++;
            temp /= p;
            if (temp % p === 0) return 0;
        }
    }
    if (temp > 1) factors++;
    return (factors % 2 === 0) ? 1 : -1;
}

// ============================================================
//  1. O PAISAGEM: Classificar cada inteiro pela "altitude"
// ============================================================
console.log(`${'='.repeat(90)}
  1. A PAISAGEM MULTIPLICATIVA — O que são topos e fundos?
${'='.repeat(90)}

  Altitude de n = Ω(n) (total de factores primos com multiplicidade)
  Topos:   n com Ω(n) alto (muito compostos, muitos factores)
  Fundos:  n com Ω(n) baixo (primos = Ω=1, unidade = Ω=0)
\n`);

console.log(`      n  | Factorização      | Ω(n) | μ(n) | Tipo                  | Altitude`);
console.log(`  ───────┼───────────────────┼──────┼──────┼───────────────────────┼─────────`);

const examples = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 25, 30, 36, 49, 64, 210, 2310];
for (const n of examples) {
    const omega = bigOmega(n);
    const mu = mobius(n);
    let factors = '';
    let temp = n;
    const fs = [];
    for (const p of primes) {
        if (p * p > temp) break;
        let count = 0;
        while (temp % p === 0) { count++; temp /= p; }
        if (count > 0) fs.push(count > 1 ? `${p}^${count}` : `${p}`);
    }
    if (temp > 1) fs.push(`${temp}`);
    factors = n === 1 ? '1' : fs.join('·');

    let tipo = '';
    if (n === 1) tipo = 'Unidade (origem)';
    else if (omega === 1 && mu !== 0) tipo = '🔵 PRIMO (fundo)';
    else if (omega === 2 && mu === 1) tipo = 'Semi-primo sq-free';
    else if (mu === 0 && Math.sqrt(n) === Math.floor(Math.sqrt(n))) tipo = '🔴 QUADRADO PERFEITO (topo)';
    else if (mu === 0) tipo = 'Tem quadrado (μ=0)';
    else tipo = 'Square-free composto';

    const bar = '█'.repeat(omega);
    console.log(`  ${n.toString().padStart(6)} | ${factors.padEnd(17)} | ${omega.toString().padStart(4)} | ${mu.toString().padStart(4)} | ${tipo.padEnd(23)} | ${bar}`);
}

// ============================================================
//  2. A DUALIDADE: Quadrados vs Primos
// ============================================================
console.log(`\n${'='.repeat(90)}
  2. A DUALIDADE FUNDAMENTAL: Quadrados (topos) vs Primos (fundos)
${'='.repeat(90)}\n`);

console.log(`  Propriedade           | Quadrados (n²)           | Primos (p)              `);
console.log(`  ──────────────────────┼──────────────────────────┼─────────────────────────`);
console.log(`  Factores primos       | Ω ≥ 2 (repetidos)       | Ω = 1 (mínimo)          `);
console.log(`  Möbius μ(n)           | μ = 0 (mortos)           | μ = ±1 (vivos)          `);
console.log(`  Divisores             | Máximos locais           | Mínimo = 2 divisores    `);
console.log(`  No espaço N^∞         | Diagonal (a,a,0,0,...)   | Eixo (1,0,0,0,...)      `);
console.log(`  Na Elevação           | TECTO de visão (X²)      | COMBUSTÍVEL do salto    `);
console.log(`  Na Roda               | Marca fim de domínio     | Gera os spokes          `);
console.log(`  Na Zeta               | ζ(2) = π²/6             | Produto de Euler        `);
console.log(`  Liouville λ(n)        | λ = +1 (positivo)        | λ = -1 (negativo)       `);
console.log(`  Informação            | Redundante (repetição)   | Irredutível (nova dim.) `);

// ============================================================
//  3. OS TRÊS NÍVEIS DA ELEVAÇÃO
// ============================================================
console.log(`\n${'='.repeat(90)}
  3. OS TRÊS NÍVEIS: Fundo → Posição → Topo
${'='.repeat(90)}

  Fundo (√X):  O mínimo que precisámos para chegar AQUI
  Posição (X): O horizonte actual
  Topo (X²):   O máximo que podemos alcançar

  Cadeia completa: ... → √X → X → X² → X⁴ → ...
\n`);

console.log(`  Posição X | Fundo √X | Topo X²      | π(fundo→X) | π(X→topo) | Ratio topo/fundo`);
console.log(`  ──────────┼──────────┼──────────────┼────────────┼───────────┼────────────────`);

function pi(x) {
    let count = 0;
    for (const p of primes) {
        if (p > x) break;
        count++;
    }
    return count;
}

for (const X of [7, 10, 20, 47, 100, 200, 500, 1000]) {
    const sqrtX = Math.sqrt(X);
    const X2 = X * X;
    if (X2 > LIMIT) continue;
    const pi_fundo_X = pi(X) - pi(sqrtX);
    const pi_X_topo = pi(X2) - pi(X);
    const ratio = pi_X_topo / (pi_fundo_X > 0 ? pi_fundo_X : 1);

    console.log(`  ${X.toString().padStart(9)} | ${sqrtX.toFixed(1).padStart(8)} | ${X2.toString().padStart(12)} | ${pi_fundo_X.toString().padStart(10)} | ${pi_X_topo.toString().padStart(9)} | ${ratio.toFixed(1)}`);
}

// ============================================================
//  4. A SIMETRIA OCULTA: μ(n) = ±1 vs μ(n) = 0
// ============================================================
console.log(`\n${'='.repeat(90)}
  4. A SIMETRIA OCULTA: Square-free (vivos) vs Squares (mortos)
${'='.repeat(90)}

  μ(n) ≠ 0:  square-free (VIVO no crivo, participa da I-E)
  μ(n) = 0:  divisível por quadrado (MORTO, invisível ao crivo)
  Razão assintótica: 6/π² ≈ 60.79% são square-free
\n`);

let sqFree = 0, sqDiv = 0;
let sqFreeP = 0, sqDivP = 0; // contadores por paridade
for (let n = 1; n <= 10000; n++) {
    const mu = mobius(n);
    if (mu !== 0) { sqFree++; if (mu === 1) sqFreeP++; }
    else sqDiv++;
}

console.log(`  Até 10000:`);
console.log(`    Square-free (μ≠0): ${sqFree} (${(100*sqFree/10000).toFixed(2)}%)  — esperado: ${(600/Math.PI/Math.PI).toFixed(2)}%`);
console.log(`    Com quadrado (μ=0): ${sqDiv} (${(100*sqDiv/10000).toFixed(2)}%)`);
console.log(`    μ=+1: ${sqFreeP}   μ=-1: ${sqFree - sqFreeP}   (quase iguais → simetria!)`);
console.log(`\n    A fracção 6/π² = ${(6/Math.PI/Math.PI).toFixed(6)} é EXACTAMENTE 1/ζ(2)!`);
console.log(`    ζ(2) = π²/6 → os QUADRADOS governam ζ(2) → s=2 é o EXPOENTE da Elevação!`);

// ============================================================
//  5. O SIGNIFICADO PROFUNDO: s=2 na Zeta
// ============================================================
console.log(`\n${'='.repeat(90)}
  5. O EXPOENTE s=2 NA ZETA — Porque X² e não X³ ou X^1.5?
${'='.repeat(90)}

  ζ(s) = Σ 1/n^s

  s=1: polo (Hagedorn — diverge)
  s=2: π²/6 = 1.6449... (primeiro valor finito inteiro relevante)
  
  A fracção de inteiros que são SQUARE-FREE é 1/ζ(2) = 6/π².
  Isto significa: ζ(2) mede a "contaminação" por quadrados.
  
  Na Elevação X → X^a:
  - Se p ≤ X^a é composto, menor factor ≤ X^{a/2}
  - Para crivar X^a com primos até X, precisamos a/2 ≤ 1, i.e., a ≤ 2
  
  a = 2 é MAXIMAL. Não é X³ porque:
  Se n ≤ X³ é composto, menor factor ≤ X^{3/2} = X·√X > X
  Primos até X NÃO BASTAM para crivar até X³!
\n`);

// Demonstração numérica
console.log(`  Demonstração: primos até 7 → alcance máximo`);
const primes7 = [2, 3, 5, 7];
for (const a of [1.5, 2.0, 2.5, 3.0]) {
    const top = Math.round(Math.pow(7, a));
    // Verificar: existe n ≤ top composto cujo menor factor > 7?
    let failures = 0;
    let firstFail = 0;
    for (let n = 2; n <= top; n++) {
        let temp = n;
        let minFactor = n;
        for (const p of primes7) {
            if (temp % p === 0) { minFactor = p; break; }
        }
        if (minFactor > 7 && !primes.includes(n) && n <= top) {
            // n é composto mas menor factor > 7
            failures++;
            if (!firstFail) firstFail = n;
        }
    }
    const ok = failures === 0 ? '✅ Criváveis com p≤7' : `❌ ${failures} compostos invisíveis (1° = ${firstFail})`;
    console.log(`    7^${a} = ${top.toString().padStart(6)} | ${ok}`);
}

// ============================================================
//  6. A DUALIDADE TOPO-FUNDO NA CADEIA
// ============================================================
console.log(`\n${'='.repeat(90)}
  6. O FUNDO DE CADA SALTO: √X é o "passado" de X
${'='.repeat(90)}

  Em cada salto X → X²:
  - O TOPO (X²) é o FUTURO — o que vamos descobrir
  - O FUNDO (√X) é o PASSADO — o que precisámos para chegar aqui
  - O PRESENTE (X) é a fronteira do conhecimento

  A cadeia vista de "baixo para cima":
\n`);

console.log(`  Nível | Fundo (passado) | Presente (fronteira) | Topo (futuro) | Novos primos`);
console.log(`  ──────┼─────────────────┼──────────────────────┼───────────────┼─────────────`);

let chain = [2, 3, 7]; // sementes
let x = 7;
let level = 0;
while (x * x <= LIMIT) {
    const sqrtx = Math.sqrt(x);
    const x2 = x * x;
    const newPrimes = pi(x2) - pi(x);
    console.log(`    ${level.toString().padStart(2)}  | √${x} ≈ ${sqrtx.toFixed(1).padStart(8)}  | ${x.toString().padStart(20)} | ${x2.toString().padStart(13)} | +${newPrimes}`);
    x = x2;
    level++;
}

// ============================================================
//  7. OS FUNDOS SÃO OS PRIMOS — O YIN DO YANG
// ============================================================
console.log(`\n${'='.repeat(90)}
  7. CONCLUSÃO: A DUALIDADE TOPO-FUNDO
${'='.repeat(90)}

  ┌─────────────────────────────────────────────────────────────────────┐
  │                                                                     │
  │   TOPOS (Quadrados):                                                │
  │   ─────────────────                                                 │
  │   • São os TECTOS — o máximo que a Elevação alcança                │
  │   • Ω(n²) ≥ 2 — estrutura repetida, redundância                   │
  │   • μ(n²) = 0 — MORTOS no crivo (invisíveis a I-E)                │
  │   • λ(n²) = +1 — POSITIVOS (estado bosónico)                       │
  │   • Governam ζ(2) = π²/6 — a fronteira do horizonte               │
  │   • Expoente a = 2 é MAXIMAL (provado)                             │
  │                                                                     │
  │   FUNDOS (Primos):                                                  │
  │   ────────────────                                                  │
  │   • São o COMBUSTÍVEL — alimentam o motor da Elevação              │
  │   • Ω(p) = 1 — estrutura mínima, irredutível                      │
  │   • μ(p) = -1 — VIVOS no crivo (geram I-E)                        │
  │   • λ(p) = -1 — NEGATIVOS (estado fermiônico)                      │
  │   • Governam o Produto de Euler — a base de tudo                    │
  │   • O √X do próximo salto = os primos do salto anterior             │
  │                                                                     │
  │   A DUALIDADE:                                                      │
  │   ────────────                                                      │
  │   Quadrados DEFINEM o horizonte.                                    │
  │   Primos ALIMENTAM o motor.                                         │
  │   Sem quadrados, não haveria tecto.                                 │
  │   Sem primos, não haveria combustível.                              │
  │   São yin e yang — F⁻ e F⁺ — as duas forças.                      │
  │                                                                     │
  │   ζ(s) = Π 1/(1-p^{-s}) conecta-os:                               │
  │   Os PRIMOS (produto) geram os INTEIROS (soma).                     │
  │   O expoente s=2 marca o HORIZONTE QUADRÁTICO.                     │
  │   1/ζ(2) = 6/π² é a fracção que SOBREVIVE aos quadrados.          │
  │                                                                     │
  └─────────────────────────────────────────────────────────────────────┘
`);
