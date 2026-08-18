/**
 * Verificação Computacional: Série Geométrica ↔ Cascata Primorial
 * 
 * Demonstra que:
 *   1 + 1/p + 1/p² + ... = p/(p-1) = inverso da taxa de sobrevivência
 *   
 * E que o PRODUTO dessas séries = P#/φ(P#) = inverso da fração do vazio
 * 
 * node verificacao_serie_geometrica.js [max_primo]
 */

const maxP = parseInt(process.argv[2]) || 97;

// ══════════════════════════════════════════════════════════════
// 1. Gerar primos até maxP
// ══════════════════════════════════════════════════════════════
function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    for (let i = 2; i * i <= limit; i++)
        if (!s[i]) for (let j = i * i; j <= limit; j += i) s[j] = 1;
    const primes = [];
    for (let i = 2; i <= limit; i++) if (!s[i]) primes.push(i);
    return primes;
}

const primes = sieve(maxP);
console.log(`\n${'═'.repeat(80)}`);
console.log(`  VERIFICAÇÃO: Série Geométrica ↔ Cascata Primorial`);
console.log(`  Primos até ${maxP}: [${primes.slice(0, 15).join(', ')}${primes.length > 15 ? ', ...' : ''}] (${primes.length} primos)`);
console.log(`${'═'.repeat(80)}\n`);

// ══════════════════════════════════════════════════════════════
// 2. PARTE 1: Série geométrica truncada vs fator exato
// ══════════════════════════════════════════════════════════════
console.log(`── PARTE 1: Série Geométrica de cada primo ──\n`);
console.log(`  A série 1 + 1/p + 1/p² + ... converge para p/(p-1)\n`);
console.log(`  ${'Primo'.padStart(6)}  ${'Soma(20 termos)'.padStart(16)}  ${'p/(p-1)'.padStart(12)}  ${'Erro'.padStart(12)}  ${'1-1/p'.padStart(10)}  Papel na cascata`);
console.log(`  ${'─'.repeat(6)}  ${'─'.repeat(16)}  ${'─'.repeat(12)}  ${'─'.repeat(12)}  ${'─'.repeat(10)}  ${'─'.repeat(20)}`);

for (const p of primes.slice(0, 12)) {
    // Soma truncada da série geométrica
    let soma = 0;
    for (let k = 0; k < 20; k++) soma += Math.pow(1 / p, k);

    const exato = p / (p - 1);
    const erro = Math.abs(soma - exato);
    const taxa = 1 - 1 / p;

    console.log(`  ${String(p).padStart(6)}  ${soma.toFixed(12).padStart(16)}  ${exato.toFixed(8).padStart(12)}  ${erro.toExponential(2).padStart(12)}  ${taxa.toFixed(6).padStart(10)}  remove ${(100 / p).toFixed(1)}% do vazio`);
}

// ══════════════════════════════════════════════════════════════
// 3. PARTE 2: Produto acumulado = P#/φ(P#)
// ══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 2: Produto Acumulado = Cascata Primorial ──\n`);
console.log(`  Π(série geom. de p) = Π p/(p-1) = P#/φ(P#)\n`);

let primorial = 1n;
let totient = 1n;
let prodGeom = 1.0;
let prodFiltro = 1.0;

console.log(`  ${'k'.padStart(3)}  ${'Pk'.padStart(5)}  ${'P#'.padStart(14)}  ${'φ(P#)'.padStart(14)}  ${'P#/φ(P#)'.padStart(12)}  ${'Π p/(p-1)'.padStart(12)}  ${'Π(1-1/p)'.padStart(12)}  ${'φ(P#)/P#'.padStart(12)}  Match?`);
console.log(`  ${'─'.repeat(3)}  ${'─'.repeat(5)}  ${'─'.repeat(14)}  ${'─'.repeat(14)}  ${'─'.repeat(12)}  ${'─'.repeat(12)}  ${'─'.repeat(12)}  ${'─'.repeat(12)}  ${'─'.repeat(6)}`);

for (let k = 0; k < primes.length && k < 15; k++) {
    const p = primes[k];
    primorial *= BigInt(p);
    totient *= BigInt(p - 1);

    prodGeom *= p / (p - 1);     // Π série geométrica (anti-filtro)
    prodFiltro *= (1 - 1 / p);   // Π (1-1/p) (filtro)

    const ratioExato = Number(primorial) / Number(totient);
    const match = Math.abs(prodGeom - ratioExato) < 1e-8 ? '✅' : '❌';

    console.log(`  ${String(k + 1).padStart(3)}  ${String(p).padStart(5)}  ${String(primorial).padStart(14)}  ${String(totient).padStart(14)}  ${ratioExato.toFixed(6).padStart(12)}  ${prodGeom.toFixed(6).padStart(12)}  ${prodFiltro.toFixed(8).padStart(12)}  ${(Number(totient) / Number(primorial)).toFixed(8).padStart(12)}  ${match}`);
}

// ══════════════════════════════════════════════════════════════
// 4. PARTE 3: A identidade Filtro × Anti-Filtro = 1
// ══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 3: Identidade Filtro × Anti-Filtro = 1 ──\n`);

primorial = 1n;
totient = 1n;

for (let k = 0; k < Math.min(primes.length, 10); k++) {
    const p = primes[k];
    primorial *= BigInt(p);
    totient *= BigInt(p - 1);

    const filtro = Number(totient) / Number(primorial);     // Π(1-1/p)
    const antiFiltro = Number(primorial) / Number(totient);  // Π p/(p-1)
    const produto = filtro * antiFiltro;

    console.log(`  Base até ${String(p).padStart(3)}: Filtro = ${filtro.toFixed(8)}  ×  Anti-filtro = ${antiFiltro.toFixed(6)}  =  ${produto.toFixed(15)}  ${Math.abs(produto - 1) < 1e-12 ? '✅ = 1' : '❌'}`);
}

// ══════════════════════════════════════════════════════════════
// 5. PARTE 4: Visualização da cascata como "dilatação geométrica"
// ══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 4: A Cascata como Dilatação Geométrica ──\n`);
console.log(`  Cada nível REPLICA o anterior p vezes e REMOVE 1 cópia (a divisível por p)\n`);

let spokes = [1]; // Base: semente = 1
const cascataData = [];

for (let k = 0; k < Math.min(primes.length, 7); k++) {
    const p = primes[k];
    const antes = spokes.length;
    const novos = [];

    // Replicar p vezes e remover os divisíveis por p
    for (let j = 0; j < p; j++) {
        const base = k === 0 ? 0 : Number(primes.slice(0, k).reduce((a, b) => a * BigInt(b), 1n));
        for (const s of spokes) {
            const val = s + j * (base || 1);
            if (k === 0) {
                // Nível 1: filtro por 2
                if (val % 2 !== 0 || val === 0) novos.push(val === 0 ? 1 : val);
            } else {
                if (val % p !== 0) novos.push(val);
            }
        }
    }

    // Para nível 0, simplesmente gerar coprimos de 2
    if (k === 0) {
        spokes = [1]; // Só o 1 sobrevive mod 2
    } else {
        // Gerar spokes do nível correto via coprimalidade
        const primorialK = Number(primes.slice(0, k + 1).reduce((a, b) => a * BigInt(b), 1n));
        spokes = [];
        for (let n = 1; n < primorialK; n += 2) {
            let coprime = true;
            for (let i = 0; i <= k; i++) {
                if (n % primes[i] === 0) { coprime = false; break; }
            }
            if (coprime) spokes.push(n);
        }
    }

    const depois = spokes.length;
    const primorialK = primes.slice(0, k + 1).reduce((a, b) => a * BigInt(b), 1n);
    const fatorGeom = p / (p - 1);
    const serieTermos = `1 + 1/${p} + 1/${p * p} + ...`;

    cascataData.push({ k: k + 1, p, antes, replicas: antes * p, removidos: antes, depois, primorialK, fatorGeom });

    console.log(`  Nível ${k + 1} (primo ${p}):`);
    console.log(`    Antes: ${antes} spokes`);
    console.log(`    × ${p} cópias = ${antes * p} candidatos`);
    console.log(`    - ${k === 0 ? antes : antes} removidos (divisíveis por ${p})`);
    console.log(`    = ${depois} spokes sobreviventes em P${k + 1}# = ${primorialK}`);
    console.log(`    Fator geométrico: ${serieTermos} = ${fatorGeom.toFixed(6)}`);
    console.log(`    Inverso (taxa sobrevivência): ${(1 - 1 / p).toFixed(6)}`);
    if (k <= 3) {
        console.log(`    Spokes: [${spokes.slice(0, 20).join(', ')}${spokes.length > 20 ? ', ...' : ''}]`);
    }
    console.log();
}

// ══════════════════════════════════════════════════════════════
// 6. PARTE 5: A Tabela 4 como "dígitos" da série geométrica
// ══════════════════════════════════════════════════════════════
console.log(`\n── PARTE 5: Decomposição na Tabela 4 = Dígitos do Produto de Euler ──\n`);
console.log(`  Cada coeficiente c_j da Tabela 4 vai de 0 a p_{j+1}-1`);
console.log(`  Isso espelha os termos da série geométrica: potências de 1/p\n`);

function decomporPrimorial(N, bases) {
    let curr = N;
    const coefs = [];
    for (let i = bases.length - 1; i >= 0; i--) {
        const c = Math.floor(curr / bases[i]);
        curr = curr % bases[i];
        coefs.unshift(c);
    }
    return { coefs, semente: curr };
}

// Bases primoriais
const bases = [2, 6, 30, 210];
const primosBase = [2, 3, 5, 7];

// Mostrar decomposição de alguns primos
const testPrimes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 97, 101, 211];

console.log(`  ${'N'.padStart(5)}  ${'Primo?'.padStart(6)}  ${'c₁(B2)'.padStart(7)}  ${'c₂(B6)'.padStart(7)}  ${'c₃(B30)'.padStart(8)}  ${'c₄(B210)'.padStart(9)}  Sem.  ${'Range c_j'.padStart(20)}  ${'Série geom'.padStart(30)}`);
console.log(`  ${'─'.repeat(5)}  ${'─'.repeat(6)}  ${'─'.repeat(7)}  ${'─'.repeat(7)}  ${'─'.repeat(8)}  ${'─'.repeat(9)}  ${'─'.repeat(4)}  ${'─'.repeat(20)}  ${'─'.repeat(30)}`);

for (const N of testPrimes) {
    if (N > 420) continue;
    const { coefs, semente } = decomporPrimorial(N, bases);
    const isPrime = N > 1 && sieve(N + 1).includes(N);

    // Range de cada coeficiente
    const ranges = coefs.map((c, i) => `0..${primosBase[i + 1] ? primosBase[i + 1] - 1 : '?'}`).join(', ');

    // Correspondência com série geométrica
    const serieCorr = coefs.map((c, i) => {
        const p = primosBase[i];
        return `c${i + 1}×${bases[i]}`;
    }).join(' + ');

    console.log(`  ${String(N).padStart(5)}  ${(isPrime ? '  ✓' : '  ✗').padStart(6)}  ${String(coefs[0]).padStart(7)}  ${String(coefs[1]).padStart(7)}  ${String(coefs[2]).padStart(8)}  ${String(coefs[3]).padStart(9)}  ${String(semente).padStart(4)}  [${ranges}]`);
}

// ══════════════════════════════════════════════════════════════
// 7. PARTE 6: Convergência para Mertens vs Divergência da Série
// ══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 6: Convergência (Mertens) vs Divergência (Harmônica) ──\n`);

const EULER_GAMMA = 0.5772156649015329;

primorial = 1n;
totient = 1n;

console.log(`  ${'k'.padStart(3)}  ${'Pk'.padStart(5)}  ${'φ(P#)/P# (filtro)'.padStart(20)}  ${'e^{-γ}/ln(Pk)'.padStart(16)}  ${'Ratio F'.padStart(10)}  ${'P#/φ(P#) (anti)'.padStart(18)}  ${'e^γ·ln(Pk)'.padStart(12)}  ${'Ratio A'.padStart(10)}`);
console.log(`  ${'─'.repeat(3)}  ${'─'.repeat(5)}  ${'─'.repeat(20)}  ${'─'.repeat(16)}  ${'─'.repeat(10)}  ${'─'.repeat(18)}  ${'─'.repeat(12)}  ${'─'.repeat(10)}`);

for (let k = 0; k < Math.min(primes.length, 20); k++) {
    const p = primes[k];
    primorial *= BigInt(p);
    totient *= BigInt(p - 1);

    const filtro = Number(totient) / Number(primorial);
    const antiFiltro = Number(primorial) / Number(totient);
    const mertens = Math.exp(-EULER_GAMMA) / Math.log(p);
    const mertensInv = Math.exp(EULER_GAMMA) * Math.log(p);
    const ratioF = filtro / mertens;
    const ratioA = antiFiltro / mertensInv;

    console.log(`  ${String(k + 1).padStart(3)}  ${String(p).padStart(5)}  ${filtro.toFixed(12).padStart(20)}  ${mertens.toFixed(12).padStart(16)}  ${ratioF.toFixed(6).padStart(10)}  ${antiFiltro.toFixed(8).padStart(18)}  ${mertensInv.toFixed(6).padStart(12)}  ${ratioA.toFixed(6).padStart(10)}`);
}

console.log(`\n  → Filtro (cascata) converge para 0 como e^{-γ}/ln(P) — 3° Teorema de Mertens`);
console.log(`  → Anti-filtro (séries geom.) diverge para ∞ como e^γ·ln(P) — harmônica`);
console.log(`  → São perfeitamente inversos: Ratio F × Ratio A ≈ 1 em todos os níveis`);

// ══════════════════════════════════════════════════════════════
// 8. PARTE 7: A identidade central — soma de smooth numbers
// ══════════════════════════════════════════════════════════════
console.log(`\n\n── PARTE 7: Produto Geométrico = Soma Harmônica Smooth ──\n`);
console.log(`  Π_{p≤B} 1/(1-1/p) = Σ_{n B-smooth} 1/n\n`);

for (const B of [2, 3, 5, 7, 11, 13]) {
    const primesB = primes.filter(p => p <= B);

    // Produto das séries geométricas (truncadas em termos suficientes)
    let prodExato = 1;
    for (const p of primesB) prodExato *= p / (p - 1);

    // Soma harmônica sobre B-smooth numbers até um limite grande
    const limit = 100000;
    let somaSmooth = 0;
    for (let n = 1; n <= limit; n++) {
        let m = n;
        for (const p of primesB) while (m % p === 0) m /= p;
        if (m === 1) somaSmooth += 1 / n; // n é B-smooth
    }

    const erro = Math.abs(prodExato - somaSmooth);
    const prLabel = primesB.join('×');

    console.log(`  B=${String(B).padStart(2)} (primos {${primesB.join(',')}}):  Π p/(p-1) = ${prodExato.toFixed(8)}  Σ 1/n_smooth = ${somaSmooth.toFixed(8)}  erro = ${erro.toExponential(3)}  ${erro < 0.01 ? '✅' : '⚠️ (soma truncada)'}`);
}

console.log(`\n  NOTA: A soma smooth converge LENTAMENTE (como 1/n). Para B pequeno, o limite 100000`);
console.log(`  é suficiente. Para B=11,13, a soma precisa de mais termos para convergir.`);

// ══════════════════════════════════════════════════════════════
// SÍNTESE FINAL
// ══════════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(80)}`);
console.log(`  SÍNTESE: A Isomorfia Série Geométrica ↔ Cascata Primorial`);
console.log(`${'═'.repeat(80)}\n`);
console.log(`  ┌─────────────────────────────────────────────────────────────────┐`);
console.log(`  │  Série Geométrica          Cascata Primorial                   │`);
console.log(`  │  ────────────────          ────────────────                   │`);
console.log(`  │  1 + 1/p + 1/p² + ...      p cópias do nível anterior         │`);
console.log(`  │  = p/(p-1)                  sobrevivem p-1 (taxa = (p-1)/p)    │`);
console.log(`  │  = (1 - 1/p)⁻¹             = inverso da taxa de sobrevivência │`);
console.log(`  │                                                                │`);
console.log(`  │  Π (série de cada primo)    Π (taxa de cada nível)             │`);
console.log(`  │  = P#/φ(P#)                 = φ(P#)/P#                         │`);
console.log(`  │  = ANTI-FILTRO              = FILTRO                           │`);
console.log(`  │                                                                │`);
console.log(`  │  ANTI-FILTRO × FILTRO = 1 (identidade perfeita)               │`);
console.log(`  │                                                                │`);
console.log(`  │  k → ∞:  Anti-filtro → ζ(1) = ∞  (harmônica diverge)         │`);
console.log(`  │          Filtro → 0               (vazio encolhe)              │`);
console.log(`  │          s > 1: Anti-filtro → ζ(s) (Riemann converge)         │`);
console.log(`  └─────────────────────────────────────────────────────────────────┘`);
console.log(`\n  A TABELA 4 é a versão COMBINATÓRIA e FINITA do Produto de Euler.`);
console.log(`  Cada coluna = um fator geométrico. Cada coeficiente = um "dígito".`);
console.log(`  A fração do vazio é o inverso do produto parcial da ζ(1).\n`);
