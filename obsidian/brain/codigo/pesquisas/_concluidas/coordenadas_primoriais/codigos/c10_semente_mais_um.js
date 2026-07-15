/**
 * C10: Investigação — P_k# × c + 1 é sempre primo?
 * 
 * Para cada primorial P_k#, verificar se P_k# × c + 1 é primo
 * para todos os c (ou seja, se os "pontos de roda + 1" são primos)
 */

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6)
        if (n % i === 0 || n % (i + 2) === 0) return false;
    return true;
}

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23];
const primorials = [1];
for (let i = 0; i < primes.length; i++) {
    primorials.push(primorials[i] * primes[i]);
}

console.log(`\n${'═'.repeat(70)}`);
console.log(`  C10: P_k# × c + 1 — SEMPRE PRIMO?`);
console.log(`${'═'.repeat(70)}\n`);

// ── PARTE 1: Para cada primorial, listar P# × c + 1 ──
console.log(`── PARTE 1: Primeiros valores de P_k# × c + 1 ──\n`);

for (let k = 1; k <= 6; k++) {
    const pk = primorials[k];
    const base = primes.slice(0, k);
    console.log(`  P_${k}# = ${pk} (base: ${base.join('×')})`);
    
    let firstComposite = -1;
    let primeCount = 0;
    let compCount = 0;
    const results = [];
    
    const maxC = Math.min(30, Math.floor(1e7 / pk));
    
    for (let c = 0; c <= maxC; c++) {
        const N = pk * c + 1;
        const p = isPrime(N);
        if (p) primeCount++;
        else compCount++;
        
        if (!p && firstComposite < 0) firstComposite = c;
        
        if (c <= 15) {
            results.push({ c, N, prime: p });
        }
    }
    
    // Mostrar tabela
    let line = '    ';
    for (const r of results) {
        const mark = r.prime ? '✅' : '❌';
        line += `${r.N}${mark} `;
    }
    console.log(line);
    
    const rate = (primeCount / (primeCount + compCount) * 100).toFixed(1);
    console.log(`    Primeiro composto: c=${firstComposite} → ${pk * firstComposite + 1} = ${factorize(pk * firstComposite + 1)}`);
    console.log(`    Taxa de primos (c ≤ ${maxC}): ${primeCount}/${primeCount + compCount} = ${rate}%\n`);
}

function factorize(n) {
    if (n <= 1) return String(n);
    if (isPrime(n)) return `${n} (primo)`;
    const factors = [];
    let d = 2;
    let tmp = n;
    while (d * d <= tmp) {
        while (tmp % d === 0) { factors.push(d); tmp /= d; }
        d++;
    }
    if (tmp > 1) factors.push(tmp);
    return factors.join(' × ');
}

// ── PARTE 2: Por que falha? Análise modular ──
console.log(`\n── PARTE 2: Por que P_k# × c + 1 nem sempre é primo? ──\n`);

console.log(`  Se q é primo e q ∤ P_k#, então:`);
console.log(`  P_k# × c + 1 ≡ 0 (mod q)  ⟺  c ≡ -(P_k#)⁻¹ (mod q)`);
console.log(`  Ou seja: a cada q valores de c, um é divisível por q.\n`);

for (let k = 1; k <= 5; k++) {
    const pk = primorials[k];
    console.log(`  P_${k}# = ${pk}:`);
    
    // Primos que podem dividir P_k# × c + 1
    const killers = [];
    for (let q = primes[k]; q <= 30; q++) {
        if (!isPrime(q)) continue;
        if (pk % q === 0) continue; // q divide P_k#, skip
        
        // Encontrar c tal que pk*c + 1 ≡ 0 (mod q)
        // pk*c ≡ -1 (mod q)
        // c ≡ -pk^(-1) (mod q)
        const inv = modInv(pk, q);
        const c0 = ((q - inv) % q + q) % q;
        const N = pk * c0 + 1;
        
        killers.push({ q, c0, N, factors: factorize(N) });
    }
    
    for (const { q, c0, N, factors } of killers) {
        console.log(`    q=${q}: primeiro c morto = ${c0} → ${pk}×${c0}+1 = ${N} = ${factors}`);
    }
    console.log();
}

function modInv(a, m) {
    let [old_r, r] = [a % m, m];
    let [old_s, s] = [1, 0];
    while (r !== 0) {
        const q = Math.floor(old_r / r);
        [old_r, r] = [r, old_r - q * r];
        [old_s, s] = [s, old_s - q * s];
    }
    return ((old_s % m) + m) % m;
}

// ── PARTE 3: O caso especial — primos de Euclides ──
console.log(`── PARTE 3: Números de Euclides — P_k# + 1 (c=1) ──\n`);

console.log(`  Euclides provou que P_k# + 1 NÃO é divisível por nenhum primo ≤ p_k.`);
console.log(`  Mas isso não garante que P_k# + 1 é primo!\n`);

for (let k = 0; k <= 8; k++) {
    const pk = primorials[k];
    const N = pk + 1;
    const p = isPrime(N);
    console.log(`  P_${k}# + 1 = ${pk} + 1 = ${N} → ${p ? '✅ PRIMO' : '❌ COMPOSTO: ' + factorize(N)}`);
}

// ── PARTE 4: Para quais c é P_k# × c + 1 primo? ──
console.log(`\n── PARTE 4: Densidade de primos em P_k# × c + 1 ──\n`);

for (let k = 1; k <= 5; k++) {
    const pk = primorials[k];
    let primeCount = 0;
    let total = 0;
    const maxC = Math.min(10000, Math.floor(1e8 / pk));
    const primeCs = [];
    
    for (let c = 0; c <= maxC; c++) {
        const N = pk * c + 1;
        total++;
        if (isPrime(N)) {
            primeCount++;
            if (primeCs.length < 20) primeCs.push(c);
        }
    }
    
    const rate = (primeCount / total * 100).toFixed(2);
    const expected = (1 / Math.log(pk * maxC / 2) * 100).toFixed(2);
    
    // Calcular fator de correção vs 1/ln(N)
    const avgN = pk * maxC / 2;
    const observedDensity = primeCount / total;
    const pntDensity = 1 / Math.log(avgN);
    const ratio = (observedDensity / pntDensity).toFixed(3);
    
    console.log(`  P_${k}# = ${pk}: ${primeCount}/${total} primos (${rate}%) ≈ ${ratio} × 1/ln(N)`);
    console.log(`    Primeiros c primos: [${primeCs.join(', ')}]`);
    
    // Mostrar por que a densidade é maior que 1/ln(N)
    // P_k# × c + 1 já está filtrado de divisores ≤ p_k!
    const boost = primorials[k] / (k === 0 ? 1 : 
        primes.slice(0, k).reduce((a, p) => a * (p - 1) / p, 1) * primorials[k]);
    
    console.log();
}

// ── PARTE 5: A pergunta real — c primo → P# × c + 1 primo? ──
console.log(`── PARTE 5: Se c é primo, P_k# × c + 1 é primo? ──\n`);

for (let k = 1; k <= 5; k++) {
    const pk = primorials[k];
    let both = 0, cPrimeOnly = 0, nPrimeOnly = 0, neither = 0;
    const maxC = Math.min(1000, Math.floor(1e7 / pk));
    const counterexamples = [];
    
    for (let c = 2; c <= maxC; c++) {
        const cIsPrime = isPrime(c);
        const N = pk * c + 1;
        const nIsPrime = isPrime(N);
        
        if (cIsPrime && nIsPrime) both++;
        else if (cIsPrime && !nIsPrime) {
            cPrimeOnly++;
            if (counterexamples.length < 3) counterexamples.push({ c, N, f: factorize(N) });
        }
        else if (!cIsPrime && nIsPrime) nPrimeOnly++;
        else neither++;
    }
    
    console.log(`  P_${k}# = ${pk} (c = 2..${maxC}):`);
    console.log(`    c primo E N primo: ${both}`);
    console.log(`    c primo mas N composto: ${cPrimeOnly}`);
    if (counterexamples.length > 0) {
        for (const ex of counterexamples) {
            console.log(`      Ex: c=${ex.c} → ${pk}×${ex.c}+1 = ${ex.N} = ${ex.f}`);
        }
    }
    console.log(`    c composto mas N primo: ${nPrimeOnly}`);
    console.log(`    Ambos compostos: ${neither}`);
    console.log();
}

// ── SÍNTESE ──
console.log(`${'═'.repeat(70)}`);
console.log(`  SÍNTESE C10`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  1. P_k# × c + 1 NÃO é sempre primo.`);
console.log(`     Cada primo q > p_k mata exatamente 1 em cada q valores de c.`);
console.log(`     Primeiro "assassino": q = p_{k+1} (o próximo primo da base).`);
console.log(``);
console.log(`  2. P_k# + 1 (c=1) é os "números de Euclides".`);
console.log(`     Euclides provou: gcd(P_k#+1, P_k#) = 1 (não divisível por primos ≤ p_k).`);
console.log(`     Mas NÃO provou que P_k#+1 é primo. Exemplo: P_6#+1 = 30031 = 59×509.`);
console.log(``);
console.log(`  3. A DENSIDADE de primos em P_k#×c+1 é MAIOR que a média,`);
console.log(`     porque esses números já passaram pelo filtro dos primos ≤ p_k.`);
console.log(`     Isso é exatamente o efeito da roda: P_k#×c+1 está no spoke 1.`);
console.log(``);
console.log(`  4. Não há correlação entre "c primo" e "P_k#×c+1 primo".`);
console.log(`     A primalidade de c e de P_k#×c+1 são essencialmente independentes.`);
console.log(``);
console.log(`  5. INSIGHT: P_k#×c+1 é simplesmente o spoke r=1 na roda P_k#.`);
console.log(`     A questão "é primo?" é resolvida pelo Teorema 4 (Doc 1):`);
console.log(`     primo sse nenhum hiperplano H_q com p_k < q ≤ √N atinge c.`);
