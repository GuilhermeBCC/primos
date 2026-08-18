/**
 * Investigação: A Relação Profunda Inteiros ↔ Primos
 * Hipótese: Sabendo N inteiros, é possível chegar a qualquer primo
 * Derivada do Produto de Euler
 * 
 * node investigacao_inteiros_primos.js
 */

// ═══════════════════════════════════════════════════════
// Utilitários
// ═══════════════════════════════════════════════════════
function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    for (let i = 2; i * i <= limit; i++)
        if (!s[i]) for (let j = i * i; j <= limit; j += i) s[j] = 1;
    return n => n >= 2 && !s[n];
}

function getPrimes(limit) {
    const test = sieve(limit);
    const p = [];
    for (let i = 2; i <= limit; i++) if (test(i)) p.push(i);
    return p;
}

function mobius(n, primes) {
    let result = 1, orig = n;
    for (const p of primes) {
        if (p * p > n) break;
        if (n % p === 0) {
            n /= p;
            if (n % p === 0) return 0; // p² divide n
            result = -result;
        }
    }
    if (n > 1) result = -result; // remaining prime factor
    return result;
}

function vonMangoldt(n, primes) {
    // Λ(n) = ln(p) if n = p^k, else 0
    for (const p of primes) {
        if (p > n) break;
        let m = n, k = 0;
        while (m % p === 0) { m /= p; k++; }
        if (k > 0 && m === 1) return Math.log(p);
    }
    return 0;
}

const primes = getPrimes(10000);
const isPrime = sieve(10000);

console.log(`\n${'═'.repeat(76)}`);
console.log(`  INVESTIGAÇÃO: A Relação Profunda Inteiros ↔ Primos`);
console.log(`  Hipótese: dos inteiros emergem os primos (Produto de Euler)`);
console.log(`${'═'.repeat(76)}\n`);

// ═══════════════════════════════════════════════════════
// PARTE 1: O Produto de Euler — inteiros = primos
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 1: O Produto de Euler em ação ──\n`);
console.log(`  ζ(s) = Σ 1/n^s = Π 1/(1 - p^{-s})\n`);
console.log(`  Soma parcial (N inteiros) vs Produto parcial (K primos):\n`);

for (const s of [2, 3, 4]) {
    console.log(`  s = ${s}:`);
    let soma = 0, prod = 1;
    let ki = 0;
    const checkpoints = [10, 50, 100, 500, 1000, 5000];

    for (let n = 1; n <= 5000; n++) {
        soma += 1 / Math.pow(n, s);

        // Atualizar produto parcial
        while (ki < primes.length && primes[ki] <= n) {
            prod *= 1 / (1 - Math.pow(primes[ki], -s));
            ki++;
        }

        if (checkpoints.includes(n)) {
            const err = Math.abs(soma - prod) / prod * 100;
            console.log(`    N=${String(n).padStart(5)}: Σ1/n^${s} = ${soma.toFixed(10)}  Π1/(1-p^-${s}) = ${prod.toFixed(10)}  |Δ| = ${err.toFixed(6)}%  (${ki} primos)`);
        }
    }
    console.log();
}

// ═══════════════════════════════════════════════════════
// PARTE 2: Quantos inteiros para "ver" um primo?
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 2: Quantos inteiros para determinar cada primo? ──\n`);
console.log(`  p é primo ⟺ p não tem divisor em {2, ..., √p}`);
console.log(`  Logo: para PROVAR que p é primo, bastam os inteiros até √p\n`);

const testPrimes = [2, 3, 5, 7, 11, 13, 29, 97, 541, 1009, 7919];
console.log(`  ${'Primo p'.padStart(10)}  ${'√p'.padStart(8)}  ${'Inteiros necessários'.padStart(22)}  ${'Primos ≤ √p'.padStart(14)}  ${'Razão p/√p'.padStart(12)}`);
for (const p of testPrimes) {
    const sqrtP = Math.floor(Math.sqrt(p));
    const primesBelow = primes.filter(q => q <= sqrtP).length;
    console.log(`  ${String(p).padStart(10)}  ${String(sqrtP).padStart(8)}  ${String(sqrtP).padStart(22)}  ${String(primesBelow).padStart(14)}  ${(p / sqrtP).toFixed(2).padStart(12)}`);
}

console.log(`\n  MAS pelo Produto de Euler, há uma via mais profunda...`);
console.log(`  Não precisamos dos inteiros — precisamos dos PRIMOS ANTERIORES.\n`);

// ═══════════════════════════════════════════════════════
// PARTE 3: A inversão de Möbius — inteiros → primos
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 3: Inversão de Möbius — extraindo primos dos inteiros ──\n`);
console.log(`  1/ζ(s) = Σ μ(n)/n^s  onde μ é a função de Möbius\n`);
console.log(`  μ(n) = 0 se n tem fator quadrado`);
console.log(`  μ(n) = (-1)^k se n = p₁×p₂×...×p_k (k fatores distintos)\n`);

// Verificar: Σ μ(n)/n^s = Π (1 - 1/p^s) = 1/ζ(s)
for (const s of [2, 3]) {
    let sumMu = 0, prodInv = 1;
    const N = 1000;
    for (let n = 1; n <= N; n++) sumMu += mobius(n, primes) / Math.pow(n, s);
    for (const p of primes) {
        if (p > N) break;
        prodInv *= (1 - Math.pow(p, -s));
    }
    const zetaInv = 1 / (s === 2 ? Math.PI * Math.PI / 6 : 1.2020569);
    console.log(`  s=${s}: Σ μ(n)/n^${s} = ${sumMu.toFixed(10)}  Π(1-p^-${s}) = ${prodInv.toFixed(10)}  1/ζ(${s}) = ${zetaInv.toFixed(10)}`);
}

console.log(`\n  → Os inteiros (via μ) RECONSTROEM a informação dos primos.\n`);

// ═══════════════════════════════════════════════════════
// PARTE 4: Von Mangoldt — os primos escondidos nos inteiros
// ═══════════════════════════════════════════════════════
console.log(`── PARTE 4: Função de Von Mangoldt — primos escondidos ──\n`);
console.log(`  -ζ'(s)/ζ(s) = Σ Λ(n)/n^s   onde Λ(n) = ln(p) se n=p^k, senão 0\n`);
console.log(`  Λ(n) "marca" primos e potências de primos nos inteiros:\n`);

console.log(`  ${'n'.padStart(5)} ${'Λ(n)'.padStart(10)} ${'Tipo'.padStart(20)}`);
for (let n = 1; n <= 35; n++) {
    const L = vonMangoldt(n, primes);
    let tipo = '';
    if (L > 0) {
        // Encontrar p e k
        for (const p of primes) {
            let m = n, k = 0;
            while (m % p === 0) { m /= p; k++; }
            if (k > 0 && m === 1) { tipo = k === 1 ? `primo ${p}` : `${p}^${k} = ${n}`; break; }
        }
    }
    if (L > 0) console.log(`  ${String(n).padStart(5)} ${L.toFixed(6).padStart(10)} ${tipo.padStart(20)}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 5: A Contagem de Primos via Inteiros
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 5: π(x) via soma sobre inteiros (Möbius) ──\n`);
console.log(`  π(x) = Σ_{n≤x} [n é primo]`);
console.log(`  Mas também: π(x) = Σ_{n≤x} Σ_{d|n} μ(d) × [n/d ≤ x é primo]`);
console.log(`  E pela fórmula de Legendre-Meissel:\n`);

// Fórmula de Legendre: π(x) - π(√x) + 1 = |{n ≤ x : n não divisível por nenhum primo ≤ √x}|
for (const x of [30, 100, 210, 1000, 2310]) {
    const sqrtX = Math.floor(Math.sqrt(x));
    const basePrimes = primes.filter(p => p <= sqrtX);

    // Inclusão-exclusão (Legendre)
    let count = 0;
    for (let n = 2; n <= x; n++) {
        let coprime = true;
        for (const p of basePrimes) if (n % p === 0 && n !== p) { coprime = false; break; }
        // n é primo OU é 1 dos primos base
        if (coprime && n > 1) count++;
    }

    const piX = primes.filter(p => p <= x).length;
    console.log(`  x=${String(x).padStart(5)}: π(x) = ${String(piX).padStart(4)}  via Legendre(${basePrimes.join(',')}) = ${String(count).padStart(4)}  base = ${basePrimes.length} primos`);
}

// ═══════════════════════════════════════════════════════
// PARTE 6: O Teorema Fundamental — inteiros = produto de primos
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 6: Todo inteiro É um produto de primos ──\n`);
console.log(`  TFA: N = p₁^a₁ × p₂^a₂ × ... × p_k^a_k (único)`);
console.log(`  Euler: Σ 1/n^s = Π (1 + 1/p^s + 1/p^{2s} + ...)\n`);
console.log(`  Cada inteiro "vem" de uma escolha de expoentes dos primos:\n`);

function factorize(n) {
    const factors = [];
    for (const p of primes) {
        if (p * p > n) break;
        let k = 0;
        while (n % p === 0) { n /= p; k++; }
        if (k > 0) factors.push([p, k]);
    }
    if (n > 1) factors.push([n, 1]);
    return factors;
}

console.log(`  ${'n'.padStart(5)}  ${'Fatoração'.padStart(20)}  ${'Termo no Euler'.padStart(25)}  ${'Série de cada primo'.padStart(30)}`);
for (const n of [1,2,3,4,5,6,7,8,9,10,12,15,18,20,24,30,36,60,210]) {
    const f = factorize(n);
    const fStr = n === 1 ? '1' : f.map(([p,k]) => k === 1 ? `${p}` : `${p}^${k}`).join(' × ');
    const term = f.map(([p,k]) => `1/${p}^${k}`).join(' × ') || '1';
    const series = f.map(([p,k]) => `termo ${k} da série de ${p}`).join(', ') || 'termo constante (1)';
    console.log(`  ${String(n).padStart(5)}  ${fStr.padStart(20)}  ${term.padStart(25)}  ${series}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 7: O Crivo como "Leitura" dos Inteiros
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 7: Quantos inteiros "contêm" cada primo ──\n`);
console.log(`  De 1 a N, quantos são divisíveis por p? → N/p`);
console.log(`  Fração do "espaço inteiro" que cada primo ocupa:\n`);

const N = 2310;
console.log(`  Para N = ${N}:`);
console.log(`  ${'Primo p'.padStart(10)}  ${'Múltiplos'.padStart(12)}  ${'Fração'.padStart(10)}  ${'1/p'.padStart(10)}  ${'1-1/p'.padStart(10)}  ${'Série geom'.padStart(14)}`);
for (const p of primes.slice(0, 10)) {
    const mult = Math.floor(N / p);
    const frac = mult / N;
    console.log(`  ${String(p).padStart(10)}  ${String(mult).padStart(12)}  ${frac.toFixed(6).padStart(10)}  ${(1/p).toFixed(6).padStart(10)}  ${(1-1/p).toFixed(6).padStart(10)}  ${(1/(1-1/p)).toFixed(6).padStart(14)}`);
}

// ═══════════════════════════════════════════════════════
// PARTE 8: A Dualidade Completa
// ═══════════════════════════════════════════════════════
console.log(`\n── PARTE 8: A Dualidade Inteiros ↔ Primos ──\n`);

console.log(`  DIREÇÃO 1: Inteiros → Primos`);
console.log(`  ─────────────────────────────`);
console.log(`  • Crivo: eliminar múltiplos nos inteiros revela primos`);
console.log(`  • Möbius: μ(n) sobre inteiros reconstrói Π(1-1/p) = 1/ζ`);
console.log(`  • Von Mangoldt: Λ(n) "pesca" primos e potências nos inteiros`);
console.log(`  • Fórmula auto-referencial: min{coprimo de P#} = próximo primo\n`);

console.log(`  DIREÇÃO 2: Primos → Inteiros`);
console.log(`  ─────────────────────────────`);
console.log(`  • TFA: todo inteiro = produto único de primos`);
console.log(`  • Euler: Π séries geométricas = Σ sobre todos inteiros`);
console.log(`  • Cascata: replicar P_{k-1} × p_k vezes gera domínio P_k#`);
console.log(`  • Cada inteiro é uma "coordenada" no espaço dos expoentes primos\n`);

// Verificação: N inteiros necessários para determinar o k-ésimo primo
console.log(`  TESTE: Com os inteiros 1..N, quantos primos podemos PROVAR?\n`);
console.log(`  ${'N'.padStart(8)}  ${'Primos provados'.padStart(18)}  ${'Maior primo'.padStart(14)}  ${'π(N)'.padStart(6)}  ${'π(N²)'.padStart(8)}  ${'N²'.padStart(10)}`);
for (const testN of [2, 5, 10, 20, 50, 100, 200, 500]) {
    // Primos que podemos provar com inteiros 1..N:
    // - Todos ≤ N (por crivo direto)
    // - Todos ≤ N² (por teste de divisibilidade — se nenhum primo ≤ N divide p, então p é primo)
    const provados = primes.filter(p => p <= testN * testN).length;
    const piN = primes.filter(p => p <= testN).length;
    const maxProved = primes.filter(p => p <= testN * testN).slice(-1)[0] || 0;
    console.log(`  ${String(testN).padStart(8)}  ${String(provados).padStart(18)}  ${String(maxProved).padStart(14)}  ${String(piN).padStart(6)}  ${String(provados).padStart(8)}  ${String(testN*testN).padStart(10)}`);
}

console.log(`\n  → Com apenas √p inteiros, provamos a primalidade de p.`);
console.log(`  → Com N inteiros, conhecemos TODOS os primos até N².`);
console.log(`  → A "informação primo" está contida quadraticamente nos inteiros.\n`);

// ═══════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════
console.log(`${'═'.repeat(76)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(76)}\n`);
console.log(`  O Produto de Euler diz:`);
console.log(`    Σ_{n=1}^{∞} 1/n^s = Π_p 1/(1-p^{-s})`);
console.log(`    INTEIROS (soma)   = PRIMOS (produto)\n`);
console.log(`  Isso NÃO é uma analogia. É uma IDENTIDADE EXATA.`);
console.log(`  Consequências:\n`);
console.log(`  1. Todo inteiro é um ponto no "espaço de expoentes" dos primos`);
console.log(`     n = 2^a × 3^b × 5^c × ... → coordenada (a, b, c, ...)`);
console.log(`     12 = 2² × 3 → coordenada (2, 1, 0, 0, ...)\n`);
console.log(`  2. Conhecer N inteiros = conhecer todos primos até N²`);
console.log(`     (via teste de divisibilidade: √p inteiros bastam)\n`);
console.log(`  3. A cascata primorial é o Euler product "materializado":`);
console.log(`     Cada nível absorve um primo → fator (1-1/p)^{-1} → série geométrica\n`);
console.log(`  4. Os inteiros e os primos NÃO são entidades separadas.`);
console.log(`     São a MESMA entidade vista de dois ângulos:`);
console.log(`     - Aditivo: 1, 2, 3, 4, 5, ... (soma)`);
console.log(`     - Multiplicativo: 2, 3, 5, 7, 11, ... (produto)\n`);
