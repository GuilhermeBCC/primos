// Verificação: Binômio Negativo Primorial = Zeta de Riemann
// Prova computacional das identidades
// node prova_binomio_negativo.js

const EULER_GAMMA = 0.5772156649015329;

// Primos base
const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

console.log("═══════════════════════════════════════════════════════════");
console.log("  PROVA: Binômio Negativo Primorial = Função Zeta");
console.log("═══════════════════════════════════════════════════════════\n");

// ═══ PROVA 1: Produto Negativo = P#/φ(P#) ═══
console.log("─── PROVA 1: Produto Negativo Finito ───");
console.log("  Π(p/(p-1)) = P#/φ(P#)\n");

let prodPrimorial = 1;
let prodNeg = 1;
for (let k = 0; k < 10; k++) {
    const p = primes[k];
    prodPrimorial *= p;
    const phi = prodPrimorial;
    let phiVal = 1;
    for (let j = 0; j <= k; j++) phiVal *= (primes[j] - 1);
    prodNeg *= p / (p - 1);
    const expected = prodPrimorial / phiVal;
    const ok = Math.abs(prodNeg - expected) < 1e-10;
    console.log(`  P_${k+1}=${p.toString().padStart(2)}: Π(p/(p-1))=${prodNeg.toFixed(6)}  P#/φ(P#)=${expected.toFixed(6)}  ${ok ? "✅" : "❌"}`);
}

// ═══ PROVA 2: Expansão como soma smooth ═══
console.log("\n─── PROVA 2: Π(1/(1-1/p)) = Σ(1/n) sobre p-smooth ───\n");

function isSmoothUpTo(n, maxPrime) {
    let x = n;
    for (const p of primes) {
        if (p > maxPrime) break;
        while (x % p === 0) x /= p;
    }
    return x === 1;
}

for (let k = 1; k <= 5; k++) {
    const pk = primes[k - 1];
    let prod = 1;
    for (let j = 0; j < k; j++) prod *= primes[j] / (primes[j] - 1);
    
    // Soma smooth (truncada a N termos - a soma infinita = produto)
    let smoothSum = 0;
    const N = 100000;
    for (let n = 1; n <= N; n++) {
        if (isSmoothUpTo(n, pk)) smoothSum += 1 / n;
    }
    
    console.log(`  P_${k}=${pk.toString().padStart(2)}: Produto=${prod.toFixed(6)}  SmoothSum(≤${N})=${smoothSum.toFixed(6)}  diff=${Math.abs(prod-smoothSum).toExponential(2)}`);
}

// ═══ PROVA 3: Convergência para Mertens ═══
console.log("\n─── PROVA 3: P#/φ(P#) vs e^γ·ln(P_k) ───");
console.log("  3° Teorema de Mertens: ratio → 1\n");

let pProd = 1;
console.log("  k    P_k    P#/φ(P#)    e^γ·ln(P_k)   Ratio     Erro");
console.log("  ──   ────   ────────    ───────────   ─────     ────");
for (let k = 0; k < primes.length; k++) {
    const p = primes[k];
    pProd *= p / (p - 1);
    const mertens = Math.exp(EULER_GAMMA) * Math.log(p);
    const ratio = pProd / mertens;
    const err = Math.abs(ratio - 1);
    console.log(`  ${(k+1).toString().padStart(2)}   ${p.toString().padStart(4)}   ${pProd.toFixed(4).padStart(8)}    ${mertens.toFixed(4).padStart(11)}   ${ratio.toFixed(4).padStart(6)}   ${err.toFixed(4)}`);
}

// ═══ PROVA 4: Conexão com ζ(s) ═══
console.log("\n─── PROVA 4: Produto de Euler vs Série Zeta ───\n");

function zetaSeries(s, terms) {
    let sum = 0;
    for (let n = 1; n <= terms; n++) sum += Math.pow(n, -s);
    return sum;
}

function eulerProduct(s, k) {
    let prod = 1;
    for (let i = 0; i < k; i++) prod *= 1 / (1 - Math.pow(primes[i], -s));
    return prod;
}

for (const s of [2, 3, 4, 6]) {
    const zetaExact = {2: Math.PI**2/6, 3: 1.2020569031595942, 4: Math.PI**4/90, 6: Math.PI**6/945};
    const euler25 = eulerProduct(s, 25);
    const series = zetaSeries(s, 1000000);
    const exact = zetaExact[s];
    console.log(`  ζ(${s}):`);
    console.log(`    Exato      = ${exact.toFixed(10)}`);
    console.log(`    Euler(25p) = ${euler25.toFixed(10)}  err=${Math.abs(euler25-exact).toExponential(2)}`);
    console.log(`    Série(1M)  = ${series.toFixed(10)}  err=${Math.abs(series-exact).toExponential(2)}`);
}

// ═══ PROVA 5: Inversão Filtro × Anti-filtro = 1 ═══
console.log("\n─── PROVA 5: Filtro × Anti-filtro = 1 ───\n");

for (let k = 1; k <= 8; k++) {
    let pos = 1, neg = 1;
    for (let j = 0; j < k; j++) {
        pos *= (1 - 1/primes[j]);   // filtro
        neg *= 1/(1 - 1/primes[j]); // anti-filtro
    }
    const product = pos * neg;
    console.log(`  k=${k} (P_k=${primes[k-1].toString().padStart(2)}): filtro=${pos.toFixed(6)} × anti=${neg.toFixed(6)} = ${product.toFixed(10)} ${Math.abs(product-1)<1e-10?"✅":"❌"}`);
}

// ═══ CONCLUSÃO ═══
console.log("\n═══════════════════════════════════════════════════════════");
console.log("  CONCLUSÃO:");
console.log("  ζ(s) = lim[k→∞] Π(1-p_i^{-s})^{-1}");
console.log("  = Binômio Negativo Primorial com variável analítica s");
console.log("  = Anti-filtro primorial regularizado");
console.log("═══════════════════════════════════════════════════════════");
