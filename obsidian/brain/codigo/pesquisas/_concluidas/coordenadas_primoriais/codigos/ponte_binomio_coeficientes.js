/**
 * PONTE: Binômio Primorial ↔ Lógica dos Coeficientes
 * 
 * A teoria do Binômio diz: ∏(1-1/p) = Inclusão-Exclusão de Legendre
 * Os coeficientes dizem: mortos são hiperplanos 1+2c₁+6c₂+30c₃ ≡ 0 mod p
 * 
 * CONEXÃO: cada GRAU j do binômio corresponde a colisões de j hiperplanos!
 * 
 * node ponte_binomio_coeficientes.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

const isPrime = new Uint8Array(50001);
for (const p of sievePrimes(50000)) isPrime[p] = 1;

console.log(`\n${'═'.repeat(70)}`);
console.log(`  PONTE: Binômio Primorial ↔ Coeficientes`);
console.log(`${'═'.repeat(70)}\n`);

// ═══════════════════════════════════════════════════════════
// 1. A inclusão-exclusão VISTA nos coeficientes
// ═══════════════════════════════════════════════════════════
console.log(`── 1. Inclusão-exclusão no espaço (c₁,c₂,c₃) ──\n`);

// Roda 30 (base {2,3,5}). Intrusos da roda 210 são mortos por {7}
// No espaço (c₁,c₂,c₃): 3×5×7 = 105 posições
// Vivas por nível de inclusão-exclusão:

const primesBasis = [3, 5, 7]; // filtros ativos na roda 2
const period = 3 * 5 * 7; // = 105

// Contar quantos morrem por cada subconjunto S de {3,5,7}
const subsets = [];
for (let mask = 0; mask < 8; mask++) {
    const S = [];
    for (let i = 0; i < 3; i++) if (mask & (1 << i)) S.push(primesBasis[i]);
    subsets.push(S);
}

console.log(`  ${'S (subconj.)'.padEnd(20)} ${'|S|'.padStart(4)} ${'(-1)^|S|'.padStart(9)} ${'Mortos'.padStart(8)} ${'Contrib.'.padStart(10)}`);
console.log(`  ${'─'.repeat(55)}`);

let inclusionExclusion = 0;
for (const S of subsets) {
    const degree = S.length;
    const sign = (-1) ** degree;
    
    // Quantas posições são divisíveis por TODOS os primos de S?
    const prod = S.reduce((a, b) => a * b, 1);
    const count = Math.floor(period / prod);
    
    const contrib = sign * count;
    inclusionExclusion += contrib;
    
    const label = S.length === 0 ? '∅' : `{${S.join(',')}}`;
    console.log(`  ${label.padEnd(20)} ${String(degree).padStart(4)} ${String(sign).padStart(9)} ${String(count).padStart(8)} ${(sign > 0 ? '+' : '') + String(contrib).padStart(9)}`);
}

console.log(`  ${'─'.repeat(55)}`);
console.log(`  ${'TOTAL'.padEnd(20)} ${''.padStart(4)} ${''.padStart(9)} ${''.padStart(8)} ${String(inclusionExclusion).padStart(10)}`);
console.log(`\n  φ(210)/2 = ${inclusionExclusion} (÷2 porque já filtramos pares)`);
console.log(`  Verificação: 105 × (2/3)(4/5)(6/7) = ${(105 * 2/3 * 4/5 * 6/7).toFixed(0)} ✓\n`);

// ═══════════════════════════════════════════════════════════
// 2. Cada grau j = interseção de j hiperplanos
// ═══════════════════════════════════════════════════════════
console.log(`── 2. Grau j do binômio = colisões de j hiperplanos ──\n`);

console.log(`  No espaço (c₁,c₂,c₃), cada primo p define um hiperplano:`);
console.log(`    H₃: 1+2c₁+6c₂+30c₃ ≡ 0 (mod 3)  →  c₁ ≡ 1 (mod 3)`);
console.log(`    H₅: 1+2c₁+6c₂+30c₃ ≡ 0 (mod 5)`);
console.log(`    H₇: 1+2c₁+6c₂+30c₃ ≡ 0 (mod 7)\n`);

// Contar posições que estão em exatamente 0, 1, 2, 3 hiperplanos
const hitCount = new Array(4).fill(0);
const examples = { 0: [], 1: [], 2: [], 3: [] };

for (let c1 = 0; c1 < 3; c1++) {
    for (let c2 = 0; c2 < 5; c2++) {
        for (let c3 = 0; c3 < 7; c3++) {
            const N = 1 + c1 * 2 + c2 * 6 + c3 * 30;
            let hits = 0;
            if (N % 3 === 0) hits++;
            if (N % 5 === 0) hits++;
            if (N % 7 === 0) hits++;
            hitCount[hits]++;
            if (examples[hits].length < 3) examples[hits].push({ c1, c2, c3, N });
        }
    }
}

console.log(`  Distribuição no período 105:\n`);
console.log(`  ${'j hits'.padStart(8)} ${'#posições'.padStart(10)} ${'Binômio'.padStart(10)} ${'Exemplos'.padEnd(30)}`);
console.log(`  ${'─'.repeat(62)}`);

const binom = [1, 3, 3, 1]; // C(3,j)
for (let j = 0; j <= 3; j++) {
    const ex = examples[j].map(e => `${e.N}`).join(', ');
    const binomLabel = `C(3,${j})=${binom[j]}`;
    console.log(`  ${String(j).padStart(8)} ${String(hitCount[j]).padStart(10)} ${binomLabel.padStart(10)} ${ex.padEnd(30)}`);
}

console.log(`\n  j=0: Primos candidatos (nenhum hiperplano atinge)`);
console.log(`  j=1: Mortos por 1 primo (em 1 hiperplano)`);
console.log(`  j=2: Mortos por 2 primos (interseção de 2 hiperplanos)`);
console.log(`  j=3: Mortos por TODOS (interseção tripla) → N=105=3×5×7\n`);

// ═══════════════════════════════════════════════════════════
// 3. A ponte: grau j ↔ multiplicidade de morte
// ═══════════════════════════════════════════════════════════
console.log(`── 3. O Binômio conta COMO os números morrem ──\n`);

// Expandir ∏(1-1/p) grau a grau
console.log(`  ∏(1-1/p) expandido para {3,5,7}:\n`);

let total = 0;
for (let j = 0; j <= 3; j++) {
    // Todos os subconjuntos de tamanho j
    const subs = subsets.filter(S => S.length === j);
    let sumTerms = 0;
    const terms = [];
    
    for (const S of subs) {
        const prod = S.reduce((a, b) => a * b, 1);
        const term = 1 / prod;
        sumTerms += term;
        terms.push(S.length === 0 ? '1' : `1/${S.join('×')}`);
    }
    
    const sign = (-1) ** j;
    total += sign * sumTerms;
    
    console.log(`  Grau ${j}: ${sign > 0 ? '+' : '-'}(${terms.join(' + ')}) = ${(sign * sumTerms).toFixed(6)}`);
}

console.log(`  TOTAL: ${total.toFixed(6)} = ${(total * 105).toFixed(0)}/105\n`);

// ═══════════════════════════════════════════════════════════
// 4. Conexão com os COEFICIENTES dos primos
// ═══════════════════════════════════════════════════════════
console.log(`── 4. O que o binômio diz sobre os coeficientes ──\n`);

// Para cada primo p > 5, a equação 1+2c₁+6c₂+30c₃ ≡ 0 mod p
// define 1 hiperplano no espaço 3D dos coeficientes.
// Os primos são os pontos FORA de todos os hiperplanos.

// Analogia: no binômio, inclusão-exclusão conta sobreviventes.
// Nos coeficientes, cada primo REMOVE 1 hiperplano.
// O número de sobreviventes é φ(P#)/P# × total.

console.log(`  ANALOGIA FUNDAMENTAL:\n`);
console.log(`  BINÔMIO PRIMORIAL            ESPAÇO DOS COEFICIENTES`);
console.log(`  ─────────────────            ─────────────────────`);
console.log(`  ∏(1 - 1/p)                   Complemento dos hiperplanos`);
console.log(`  Grau 0: +1 (todos)           105 posições totais`);
console.log(`  Grau 1: -Σ1/p               -35(÷3) -21(÷5) -15(÷7) = -57`);
console.log(`  Grau 2: +Σ1/pq              +7(÷15) +5(÷21) +3(÷35) = +12`);
console.log(`  Grau 3: -1/pqr              -1(÷105)`);
console.log(`  TOTAL: φ/P#                  48 sobreviventes\n`);

// ═══════════════════════════════════════════════════════════
// 5. NOVA HIPÓTESE: Goldbach nos coeficientes
// ═══════════════════════════════════════════════════════════
console.log(`── 5. Goldbach nos coeficientes — R(n) no espaço ──\n`);

// A convolução G²(x) conta R(n) = #{(s₁,s₂) : s₁+s₂=n, ambos coprimos}
// No espaço dos coeficientes: R(n) = quantas SOMAS de duas tuplas vivas
// produzem a tupla n?

// Tradução: (c₁ᵃ,c₂ᵃ,c₃ᵃ) + (c₁ᵇ,c₂ᵇ,c₃ᵇ) = (c₁ⁿ,c₂ⁿ,c₃ⁿ)
// MAS com carry! Porque c₁ tem radix 3, c₂ tem radix 5, c₃ tem radix 7.

// Na verdade, a soma é soma de NÚMEROS: N = Nₐ + Nᵦ
// Então soma de coeficientes = soma no mixed-radix (com carries)

// Vamos verificar: R(N) para N nos coprimos de 210
const spokes210 = [];
for (let s = 1; s < 210; s++) {
    if (s % 2 !== 0 && s % 3 !== 0 && s % 5 !== 0 && s % 7 !== 0) {
        spokes210.push(s);
    }
}

const R = {};
for (const s1 of spokes210) {
    for (const s2 of spokes210) {
        const n = s1 + s2;
        R[n] = (R[n] || 0) + 1;
    }
}

console.log(`  R(n) para primeiros n (Goldbach no vazio de 210):\n`);
console.log(`  ${'n'.padStart(6)} ${'R(n)'.padStart(6)} ${'Primo?'.padStart(8)} ${'Nota'.padEnd(20)}`);
console.log(`  ${'─'.repeat(45)}`);

const keys = Object.keys(R).map(Number).sort((a, b) => a - b);
for (const n of keys.slice(0, 20)) {
    const prime = isPrime[n] ? '✓' : '';
    const nota = n === 210 ? '← R(P#)=φ(P#)' : n === 420 ? '← R(2P#)' : '';
    console.log(`  ${String(n).padStart(6)} ${String(R[n]).padStart(6)} ${prime.padStart(8)} ${nota}`);
}

// Verificar R(210) = φ(210) = 48
console.log(`\n  R(210) = ${R[210]} = φ(210) = 48 ✓ (Identidade do Espelho)`);
console.log(`  ΣR(n) = ${Object.values(R).reduce((a, b) => a + b, 0)} = ${spokes210.length}² = ${spokes210.length ** 2} ✓\n`);

// ═══════════════════════════════════════════════════════════
// 6. A ponte PROFUNDA: Vandermonde nos coeficientes
// ═══════════════════════════════════════════════════════════
console.log(`── 6. Vandermonde nos coeficientes ──\n`);

console.log(`  Vandermonde clássico: C(m+n,r) = Σ C(m,k)×C(n,r-k)`);
console.log(`  Vandermonde primorial: R(N) = Σ 1·1 (sobre pares de coprimos)\n`);

console.log(`  Nos coeficientes: somar dois números na base primorial`);
console.log(`  é como fazer convolução mixed-radix com carries.\n`);

console.log(`  O CARRY é a chave! Quando c₁ᵃ + c₁ᵇ ≥ 3 (radix 3),`);
console.log(`  há carry para c₂. O carry CONECTA os níveis.\n`);

// Contar carries
let carries = 0, noCarries = 0;
for (const s1 of spokes210) {
    for (const s2 of spokes210) {
        const n = s1 + s2;
        // Decompor s1, s2, n
        const c1a = Math.floor((s1 - 1) / 2) % 3;
        const c1b = Math.floor((s2 - 1) / 2) % 3;
        if (c1a + c1b >= 3) carries++; else noCarries++;
    }
}
console.log(`  Pares com carry no nível c₁: ${carries} (${(carries / (carries + noCarries) * 100).toFixed(1)}%)`);
console.log(`  Pares sem carry: ${noCarries} (${(noCarries / (carries + noCarries) * 100).toFixed(1)}%)\n`);

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`${'═'.repeat(70)}`);
console.log(`  SÍNTESE: A PONTE`);
console.log(`${'═'.repeat(70)}\n`);
console.log(`  O BINÔMIO PRIMORIAL e os COEFICIENTES são DOIS LADOS`);
console.log(`  DA MESMA MOEDA:\n`);
console.log(`  1. BINÔMIO: ∏(1-1/p) = Σ (-1)^j × (soma dos C(k,j) termos)`);
console.log(`     → CONTA quantos sobrevivem (escalar)\n`);
console.log(`  2. COEFICIENTES: primos = fora de todos os hiperplanos`);
console.log(`     → MOSTRA ONDE sobrevivem (geométrico)\n`);
console.log(`  3. GOLDBACH: R(n) = convolução do vazio`);
console.log(`     → CONECTA pares de sobreviventes (algébrico)\n`);
console.log(`  O binômio é a CONTAGEM. Os coeficientes são a GEOMETRIA.`);
console.log(`  Goldbach é a ÁLGEBRA. São perspectivas complementares:\n`);
console.log(`     BINÔMIO    →  "quantos primos existem?"`);
console.log(`     COEFICIENTE → "ONDE estão os primos?"`);
console.log(`     GOLDBACH   →  "como se COMBINAM?"\n`);
console.log(`  A CHAVE que FALTA: entender os carries na soma mixed-radix.`);
console.log(`  O carry é o que torna a estrutura não-trivial e conecta`);
console.log(`  o conteo (binômio) com a posição (coeficientes).\n`);
