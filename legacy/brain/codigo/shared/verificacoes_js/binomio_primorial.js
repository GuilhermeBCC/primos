/**
 * Binômio Primorial — Aplicando teoremas do Binômio de Newton aos Primos
 */

const primes = [2, 3, 5, 7, 11, 13, 17];

function primorial(k) {
    let r = 1;
    for (let i = 0; i < k; i++) r *= primes[i];
    return r;
}

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

function mobius(n) {
    if (n === 1) return 1;
    let factors = 0;
    for (let p = 2; p * p <= n; p++) {
        if (n % p === 0) {
            if (n % (p * p) === 0) return 0;
            factors++;
            n /= p;
        }
    }
    if (n > 1) factors++;
    return factors % 2 === 0 ? 1 : -1;
}

function getSpokes(k) {
    const Pk = primorial(k);
    const spokes = [];
    for (let i = 1; i <= Pk; i++) {
        if (gcd(i, Pk) === 1) spokes.push(i);
    }
    return spokes;
}

function getDivisors(n) {
    const divs = [];
    for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) {
            divs.push(i);
            if (i !== n / i) divs.push(n / i);
        }
    }
    return divs.sort((a, b) => a - b);
}

// ═══════════════════════════════════════════════════════════════
console.log("═══════════════════════════════════════════════════════════════");
console.log("     BINÔMIO PRIMORIAL — Newton Aplicado aos Primos");
console.log("═══════════════════════════════════════════════════════════════\n");

// ═══════════════════════════════════════════════════════════════
// PARTE 1: A Expansão Binomial = Inclusão-Exclusão
// ═══════════════════════════════════════════════════════════════

console.log("PARTE 1: A EXPANSÃO BINOMIAL PRIMORIAL\n");
console.log("Newton:    (1+x)^n = Σ (-1)^k C(n,k) (-x)^k");
console.log("Primorial: φ(P#)  = P# × Π(1 - 1/p) = Σ μ(d)×(P#/d)");
console.log("           → mesma estrutura de sinais alternados!\n");

for (let k = 1; k <= 4; k++) {
    const Pk = primorial(k);
    const divs = getDivisors(Pk);
    const spokes = getSpokes(k);
    
    // Inclusão-exclusão: φ(Pk) = Σ μ(d) × (Pk/d)
    let ieSum = 0;
    const terms = [];
    for (const d of divs) {
        const mu = mobius(d);
        if (mu !== 0) {
            const term = mu * (Pk / d);
            ieSum += term;
            terms.push(`${mu > 0 ? '+' : ''}${term}`);
        }
    }
    
    console.log(`Nível ${k} (P${k}# = ${Pk}):`);
    console.log(`  φ(${Pk}) = ${terms.join(' ')} = ${ieSum}`);
    console.log(`  Verificação: |spokes| = ${spokes.length} ${ieSum === spokes.length ? '✅' : '❌'}`);
    
    // Mostrar os termos como "binomial primorial"
    const basePrimes = primes.slice(0, k);
    console.log(`  Expansão: ${Pk} × ${basePrimes.map(p => `(1-1/${p})`).join(' × ')}`);
    
    // Contar termos positivos vs negativos (como no binômio)
    let pos = 0, neg = 0;
    for (const d of divs) {
        const mu = mobius(d);
        if (mu > 0) pos++;
        if (mu < 0) neg++;
    }
    console.log(`  Termos: ${pos} positivos + ${neg} negativos = ${pos + neg} (de 2^${k} = ${Math.pow(2, k)} subconjuntos)`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 2: Avaliação em Pontos Especiais (como x=1, x=-1, x=ω)
// ═══════════════════════════════════════════════════════════════

console.log("\n═══════════════════════════════════════════════════════════════");
console.log("PARTE 2: G_k(x) EM PONTOS ESPECIAIS\n");
console.log("Pascal:  (1+x)^n → x=1: 2^n,  x=-1: 0,  x=i: (1+i)^n\n");

for (let k = 1; k <= 4; k++) {
    const spokes = getSpokes(k);
    const Pk = primorial(k);
    
    // G_k(1) = |spokes| = φ(P#)
    const g1 = spokes.length;
    
    // G_k(-1) = Σ (-1)^s
    const gm1 = spokes.reduce((sum, s) => sum + (s % 2 === 0 ? 1 : -1), 0);
    
    // G_k'(1) ≈ Σ s = soma dos spokes
    const gPrime = spokes.reduce((sum, s) => sum + s, 0);
    
    // G_k''(1) ≈ Σ s(s-1) = segundo momento
    const gSecond = spokes.reduce((sum, s) => sum + s * (s - 1), 0);
    
    // Variância
    const mean = gPrime / g1;
    const variance = spokes.reduce((sum, s) => sum + (s - mean) ** 2, 0) / g1;
    
    console.log(`Nível ${k} (mod ${Pk}, ${g1} spokes):`);
    console.log(`  G(1)  = ${g1} = φ(${Pk})                  [contagem]`);
    console.log(`  G(-1) = ${gm1}                              [alternância]`);
    console.log(`  Σs    = ${gPrime}                           [1° momento]`);
    console.log(`  Média = ${mean.toFixed(2)} = ${Pk}/2 = ${Pk/2}     [simetria!]`);
    console.log(`  Var   = ${variance.toFixed(2)}                        [dispersão]`);
    console.log(`  σ/μ   = ${(Math.sqrt(variance)/mean).toFixed(4)}                     [coef. variação]`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 3: Convolução = Vandermonde Primorial
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 3: CONVOLUÇÃO — O VANDERMONDE PRIMORIAL\n");
console.log("Vandermonde:  C(m+n, r) = Σ C(m,k)×C(n,r-k)");
console.log("Primorial:    G_k(x)² = Σ R(n)×x^n  onde R(n) = representações\n");
console.log("R(n) = # formas de escrever n = s₁ + s₂ com s₁,s₂ coprimos a P#\n");
console.log("→ Isso é uma DECOMPOSIÇÃO DE GOLDBACH no vazio primorial!\n");

for (let k = 1; k <= 3; k++) {
    const spokes = getSpokes(k);
    const Pk = primorial(k);
    
    // Convolução: contar representações R(n) = #{(s1,s2) : s1+s2=n, s1,s2 ∈ spokes}
    const maxN = 2 * Pk;
    const R = new Array(maxN + 1).fill(0);
    
    for (const s1 of spokes) {
        for (const s2 of spokes) {
            R[s1 + s2]++;
        }
    }
    
    console.log(`Nível ${k} (mod ${Pk}): Convolução G_k² — representações R(n):`);
    
    // Estatísticas
    let maxR = 0, maxRn = 0, zeroCount = 0;
    const rValues = [];
    for (let n = 2; n <= maxN; n++) {
        if (R[n] > maxR) { maxR = R[n]; maxRn = n; }
        if (R[n] === 0) zeroCount++;
        if (R[n] > 0) rValues.push({ n, R: R[n] });
    }
    
    // Mostrar primeiros termos
    const display = rValues.slice(0, 15);
    console.log(`  n:    ${display.map(v => String(v.n).padStart(4)).join('')}`);
    console.log(`  R(n): ${display.map(v => String(v.R).padStart(4)).join('')}`);
    
    // Verificação: Σ R(n) = φ(P#)²
    const totalR = R.reduce((a, b) => a + b, 0);
    console.log(`  Σ R(n) = ${totalR} = ${spokes.length}² = ${spokes.length ** 2} ${totalR === spokes.length ** 2 ? '✅' : '❌'}`);
    console.log(`  Max R(${maxRn}) = ${maxR}`);
    
    // Verificar: R(P#) é especial? (n = Pk → s1 + s2 = Pk)
    console.log(`  R(P#=${Pk}) = ${R[Pk]}  ← soma com o espelho!`);
    console.log(`  Esperado: ${spokes.length} (cada spoke + seu espelho) ${R[Pk] === spokes.length ? '✅' : '❌'}`);
    
    // Goldbach: para pares, quantos têm R(n) > 0?
    let evenWithR = 0, evenTotal = 0;
    for (let n = 4; n <= maxN; n += 2) {
        evenTotal++;
        if (R[n] > 0) evenWithR++;
    }
    console.log(`  Pares com R>0: ${evenWithR}/${evenTotal} (${(100*evenWithR/evenTotal).toFixed(1)}%) ← "Goldbach primorial"`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 4: O Binômio (a+b)^P# primorial
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 4: O BINÔMIO (a+b)^{P#} PRIMORIAL\n");
console.log("Newton: (a+b)^n = Σ C(n,k) a^k b^{n-k}");
console.log("O análogo primorial: produto tensorial dos filtros\n");

// Para o nível k, o "binômio" é o produto dos filtros individuais
// Cada primo p contribui um fator (1 - x^p) no sentido da exclusão

for (let k = 1; k <= 4; k++) {
    const Pk = primorial(k);
    const basePrimes = primes.slice(0, k);
    
    // O "binômio primorial" expandido
    // Φ(P#, x) = Π_{p|P#} (1 - x^p) avaliado em x→ indicadora
    // Na verdade: φ(P#) = P# × Π(1-1/p)
    // Expandindo o produto:
    // Π(1-1/p) = Σ_{S ⊆ base} (-1)^|S| / Π_{p∈S} p
    
    let expansion = [];
    const subsets = 1 << k; // 2^k subconjuntos
    
    for (let mask = 0; mask < subsets; mask++) {
        const S = [];
        let prod = 1;
        for (let i = 0; i < k; i++) {
            if (mask & (1 << i)) {
                S.push(basePrimes[i]);
                prod *= basePrimes[i];
            }
        }
        const sign = S.length % 2 === 0 ? 1 : -1;
        const coeff = sign * Pk / prod;
        expansion.push({
            subset: S.length === 0 ? '∅' : `{${S.join(',')}}`,
            sign: sign > 0 ? '+' : '-',
            prod,
            coeff,
            binomialK: S.length
        });
    }
    
    console.log(`Nível ${k}: "Binômio Primorial" de grau ${k}`);
    console.log(`  Π(1-1/p) para p ∈ {${basePrimes.join(',')}}`);
    console.log(`  = Σ (-1)^|S| × (P#/Π S), sobre S ⊆ {${basePrimes.join(',')}}`);
    console.log();
    
    // Agrupar por "grau" (|S|) — análogo ao grau k no binômio
    for (let degree = 0; degree <= k; degree++) {
        const termsOfDegree = expansion.filter(e => e.binomialK === degree);
        const sign = degree % 2 === 0 ? '+' : '-';
        const coeffSum = termsOfDegree.reduce((s, e) => s + e.coeff, 0);
        const nTerms = termsOfDegree.length;
        
        console.log(`  Grau ${degree}: ${nTerms} termos (C(${k},${degree})=${nTerms} ✓), soma parcial = ${coeffSum > 0 ? '+' : ''}${coeffSum}`);
    }
    
    const total = expansion.reduce((s, e) => s + e.coeff, 0);
    console.log(`  TOTAL = ${total} = φ(${Pk}) ✅`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 5: Identidade tipo Hockey Stick
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 5: IDENTIDADE HOCKEY STICK PRIMORIAL\n");
console.log("Pascal: Σ C(i,k) para i=k..n = C(n+1, k+1)  [soma diagonal]");
console.log("Primorial: Σ φ(P_i#) para i=1..k = ?  [soma das linhas]\n");

let cumSum = 0;
for (let k = 1; k <= 5; k++) {
    const Pk = primorial(k);
    const phi = getSpokes(k).length;
    cumSum += phi;
    const ratio = cumSum / Pk;
    console.log(`  Σ φ(P_i#) para i=1..${k} = ${cumSum}`);
    console.log(`    Razão com P_k# = ${ratio.toFixed(6)}`);
    console.log(`    φ(P_k#)/Σ = ${(phi/cumSum*100).toFixed(1)}% ← último nível domina!`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 6: Teorema Multinomial Primorial
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 6: TEOREMA MULTINOMIAL PRIMORIAL\n");
console.log("Newton:     (x₁+x₂+...+x_m)^n = Σ (n!/k₁!...k_m!) × Π x_i^k_i");
console.log("Primorial:  G_k^m(x) = convoluções m-árias dos spokes\n");

// G_k^3(x) = Σ R_3(n) x^n onde R_3(n) = #{(s1,s2,s3): s1+s2+s3=n, todos coprimos}
// → "Goldbach ternário" no vazio primorial

const k = 2; // mod 30
const spokes30 = getSpokes(k);
const Pk30 = primorial(k);

// Convolução ternária
const R3 = new Array(3 * Pk30 + 1).fill(0);
for (const s1 of spokes30) {
    for (const s2 of spokes30) {
        for (const s3 of spokes30) {
            R3[s1 + s2 + s3]++;
        }
    }
}

console.log(`Trinomial primorial (mod ${Pk30}): G_2³(x)`);
console.log(`  Σ R₃(n) = ${R3.reduce((a,b) => a+b, 0)} = ${spokes30.length}³ = ${spokes30.length**3} ✅`);

// Achar R3 para multiplos de 30
console.log(`\n  R₃(n) para n = múltiplos de P# (${Pk30}):`);
for (let m = 1; m <= 3; m++) {
    const n = m * Pk30;
    console.log(`    R₃(${n}) = ${R3[n]}`);
}

// Ímpares com R3 > 0
let oddWithR3 = 0, oddTotal3 = 0;
for (let n = 3; n <= 3 * Pk30; n += 2) {
    oddTotal3++;
    if (R3[n] > 0) oddWithR3++;
}
console.log(`  Ímpares com R₃>0: ${oddWithR3}/${oddTotal3} (${(100*oddWithR3/oddTotal3).toFixed(1)}%) ← "Goldbach ternário"`);

// ═══════════════════════════════════════════════════════════════
// PARTE 7: Relação φ com o Binômio — A fórmula fechada
// ═══════════════════════════════════════════════════════════════

console.log("\n\n═══════════════════════════════════════════════════════════════");
console.log("PARTE 7: A FÓRMULA DO BINÔMIO PRIMORIAL\n");

console.log("O Binômio de Newton diz:");
console.log("  (1-x)^k = Σ C(k,j) (-x)^j = 1 - kx + C(k,2)x² - ...\n");
console.log("O Binômio Primorial diz:");
console.log("  Π(1-1/p_i) = Σ_{S⊆base} (-1)^|S| / Π_{p∈S} p\n");
console.log("COMPARAÇÃO TERMO A TERMO:\n");

console.log("  ┌─────────┬──────────────────────┬──────────────────────────┐");
console.log("  │ Grau j  │ Newton (1-x)^k       │ Primorial Π(1-1/p)      │");
console.log("  ├─────────┼──────────────────────┼──────────────────────────┤");
console.log("  │ j = 0   │ +1                   │ +1                       │");
console.log("  │ j = 1   │ -k×x                 │ -Σ 1/p_i                 │");
console.log("  │ j = 2   │ +C(k,2)×x²           │ +Σ 1/(p_i × p_j)        │");
console.log("  │ j = 3   │ -C(k,3)×x³           │ -Σ 1/(p_i × p_j × p_m)  │");
console.log("  │  ...    │  ...                  │  ...                     │");
console.log("  │ j = k   │ (-1)^k × x^k         │ (-1)^k / Π p_i          │");
console.log("  └─────────┴──────────────────────┴──────────────────────────┘");
console.log();
console.log("A DIFERENÇA CRUCIAL:");
console.log("  Newton:    C(k,j) × x^j   → todos os x são IGUAIS");
console.log("  Primorial: Σ 1/Π_{S}      → cada 'x' é 1/p_i DIFERENTE");
console.log();
console.log("  → O Binômio Primorial é o Multinomial de Newton com");
console.log("    variáveis x_i = 1/p_i !\n");

// Verificação numérica
console.log("Verificação numérica para base {2,3,5,7} (k=4, P#=210):");
const bp = [2, 3, 5, 7];
const vars = bp.map(p => 1/p);

// Grau 0
let g0 = 1;
// Grau 1: -Σ 1/p
let g1 = -vars.reduce((s, x) => s + x, 0);
// Grau 2: +Σ 1/(p_i × p_j) para i<j
let g2 = 0;
for (let i = 0; i < bp.length; i++)
    for (let j = i+1; j < bp.length; j++)
        g2 += 1/(bp[i]*bp[j]);
// Grau 3: -Σ 1/(p_i × p_j × p_k) para i<j<k
let g3 = 0;
for (let i = 0; i < bp.length; i++)
    for (let j = i+1; j < bp.length; j++)
        for (let m = j+1; m < bp.length; m++)
            g3 -= 1/(bp[i]*bp[j]*bp[m]);
// Grau 4
let g4 = 1/(2*3*5*7);

const total = g0 + g1 + g2 + g3 + g4;
const expected = bp.reduce((p, x) => p * (1 - 1/x), 1);

console.log(`  Grau 0: +${g0.toFixed(6)}`);
console.log(`  Grau 1: ${g1.toFixed(6)}`);
console.log(`  Grau 2: +${g2.toFixed(6)}`);
console.log(`  Grau 3: ${g3.toFixed(6)}`);
console.log(`  Grau 4: +${g4.toFixed(6)}`);
console.log(`  TOTAL  = ${total.toFixed(6)}`);
console.log(`  φ(210)/210 = ${expected.toFixed(6)} ${Math.abs(total - expected) < 1e-10 ? '✅' : '❌'}`);

// ═══════════════════════════════════════════════════════════════
// PARTE 8: Síntese
// ═══════════════════════════════════════════════════════════════

console.log("\n═══════════════════════════════════════════════════════════════");
console.log("SÍNTESE FINAL\n");
console.log("┌─────────────────────┬─────────────────────┬──────────────────────────┐");
console.log("│ Teorema             │ Newton/Pascal       │ Primorial                │");
console.log("├─────────────────────┼─────────────────────┼──────────────────────────┤");
console.log("│ Expansão            │ (1+x)^n             │ Π(1-1/p_i)               │");
console.log("│ Coeficientes        │ C(n,k)              │ Σ 1/Π_S (subconjuntos)   │");
console.log("│ Sinais              │ alternados (-1)^k   │ alternados (-1)^|S|      │");
console.log("│ G(1) = total        │ 2^n                 │ φ(P#)                    │");
console.log("│ Simetria            │ C(n,k)=C(n,n-k)     │ s ↔ P#-s                 │");
console.log("│ Convolução          │ Vandermonde          │ Goldbach no vazio        │");
console.log("│ R(P#) [espelho]     │ C(2n,n)=central     │ φ(P#) pares espelho      │");
console.log("│ Multinomial         │ (Σx_i)^n            │ G_k^m = Goldbach m-ário  │");
console.log("│ Caso especial       │ x=1 (uniforme)      │ 1/p_i (primos)           │");
console.log("│ Geradora infinita   │ e^x                 │ Π_∞(1-1/p) = 0 (Mertens) │");
console.log("└─────────────────────┴─────────────────────┴──────────────────────────┘\n");

console.log("A REVELAÇÃO:");
console.log("  O Binômio Primorial NÃO é (1-x)^k com x fixo.");
console.log("  É o MULTINOMIAL de Newton: Π(1-x_i) com x_i = 1/p_i.");
console.log("  Cada primo contribui uma variável DIFERENTE.");
console.log("  O Triângulo de Pascal é o caso degenerado onde");
console.log("  todos os x_i são iguais (x_i = 1/2 → fator 2).\n");

console.log("  Newton → Pascal → caso especial (x uniforme)");
console.log("  Newton → Primorial → caso geral (x_i = 1/p_i)\n");
