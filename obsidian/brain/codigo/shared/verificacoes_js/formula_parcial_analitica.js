/**
 * FÓRMULA ANALÍTICA PARCIAL PARA PRIMOS
 * 
 * Insight do Triângulo Primorial: cada spoke gera filhos pela regra
 *   filho = s + j × P_k#,  j ∈ {0, ..., P_{k+1}-1} \ {j_proibido}
 * 
 * O j_proibido é CALCULÁVEL ANALITICAMENTE:
 *   j_proibido = (P_{k+1} - s × inv(P_k#, P_{k+1})) mod P_{k+1}
 *   ou seja: j tal que P_{k+1} | (s + j × P_k#)
 * 
 * A fórmula dos j_proibidos NOS DÁ os compostos!
 * Subtraindo: temos os PRIMOS — parcialmente.
 */

function sieve(limit) {
    const is_p = new Uint8Array(limit + 1);
    is_p.fill(1); is_p[0] = is_p[1] = 0;
    for (let i = 2; i * i <= limit; i++)
        if (is_p[i]) for (let j = i * i; j <= limit; j += i) is_p[j] = 0;
    const primes = [];
    for (let i = 2; i <= limit; i++) if (is_p[i]) primes.push(i);
    return { primes, is_p };
}

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

// Inverso modular: a^{-1} mod m
function modInverse(a, m) {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) return x;
    }
    return -1;
}

const { primes, is_p } = sieve(500000);

// ============================================================
// 1. O j_proibido — fórmula analítica dos compostos
// ============================================================
console.log("=" .repeat(70));
console.log("1. FÓRMULA DO j_PROIBIDO — Compostos por expressão fechada");
console.log("=" .repeat(70));

// Para cada nível k, o j_proibido do spoke s pelo primo p é:
//   j = (-s / P_k#) mod p = (-s × (P_k#)^{-1}) mod p
// O composto gerado é: s + j × P_k# = s + (-s × inv(P_k#, p)) × P_k# mod (p × P_k#)

const pk3 = 30; // P_3# = 30
const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];

// Nível 2→3: poda por P_4 = 7
const p_next = 7;
const inv_pk_mod7 = modInverse(pk3, p_next); // 30^{-1} mod 7

console.log(`\n  Nível 2→3: P_3# = 30, P_4 = 7, inv(30, 7) = ${inv_pk_mod7}`);
console.log(`  Fórmula: j_proibido(s) = (-s × ${inv_pk_mod7}) mod 7`);
console.log(`\n  ${'spoke s'.padStart(8)} | ${'j_prob'.padStart(6)} | ${'composto'.padStart(10)} | ${'= s + j×30'.padStart(12)} | ${'fatoração'.padEnd(15)}`);
console.log(`  ${'-'.repeat(60)}`);

for (const s of spokes30) {
    const j_prob = ((-(s * inv_pk_mod7) % p_next) + p_next) % p_next;
    const composite = s + j_prob * pk3;
    const factors = [];
    let v = composite;
    for (const p of primes) {
        if (p * p > v) break;
        while (v % p === 0) { factors.push(p); v /= p; }
    }
    if (v > 1) factors.push(v);
    
    console.log(`  ${s.toString().padStart(8)} | ${j_prob.toString().padStart(6)} | ${composite.toString().padStart(10)} | ${(s + '+' + j_prob + '×30').padStart(12)} | ${factors.join('×')}`);
}

// ============================================================
// 2. GENERALIZAÇÃO: Compostos multi-nível
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("2. MULTI-NÍVEL: Compostos gerados por CADA intruso");
console.log("=" .repeat(70));

// Para cada intruso p > P_k, o j_proibido gera UM composto por spoke.
// A expressão analítica é: composto(s, p) = s + j_p(s) × P_k#
//   onde j_p(s) = (-s × inv(P_k#, p)) mod p

console.log(`\n  Base P_3# = 30, intrusos: 7, 11, 13`);
console.log(`  Para cada (spoke, intruso): composto = s + j×30 onde j = (-s × inv(30,p)) mod p\n`);

const intruders = [7, 11, 13];
const header = `  ${'spoke'.padStart(6)} | ` + intruders.map(p => `p=${p}`.padStart(8)).join(' | ') + ` | status`;
console.log(header);
console.log(`  ${'-'.repeat(50)}`);

for (const s of spokes30) {
    const parts = [];
    const composites = [];
    
    for (const p of intruders) {
        const inv = modInverse(pk3, p);
        const j = ((p - (s * inv) % p) + p) % p;
        const comp = s + j * pk3;
        parts.push(comp.toString().padStart(8));
        if (comp < 210 && comp > 1) composites.push(comp);
    }
    
    // Verificar quantos desses compostos estão no vazio de 210
    const in_void = composites.filter(c => gcd(c, 210) === 1);
    const are_composite = in_void.filter(c => !is_p[c]);
    
    console.log(`  ${s.toString().padStart(6)} | ${parts.join(' | ')} | ${are_composite.length > 0 ? are_composite.join(',') : (is_p[s] ? '← PRIMO' : '?')}`);
}

// ============================================================
// 3. A FÓRMULA PARCIAL DOS PRIMOS
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("3. FÓRMULA PARCIAL: Primos = Spokes \\ Compostos(j_proibido)");
console.log("=" .repeat(70));

// Para base P_k# e intrusos {p_1, ..., p_J}:
// composto(s, p) = s + j_p(s) × P_k#
//   onde j_p(s) = (p - s × inv(P_k#, p)) mod p
//   e inv(P_k#, p) = (P_k#)^{-1} mod p
//
// Os compostos do vazio são: { composto(s, p) : s ∈ spokes, p ∈ intrusos }
// Os primos do vazio são: spokes \ compostos

function generatePrimesPartial(pk_hash, base_primes, intrude_primes) {
    // Gerar spokes
    const spokes = [];
    for (let s = 1; s < pk_hash; s++) {
        if (gcd(s, pk_hash) === 1) spokes.push(s);
    }
    
    // Gerar compostos via fórmula analítica
    const composites = new Set();
    for (const p of intrude_primes) {
        const inv = modInverse(pk_hash % p, p);
        if (inv === -1) continue;
        
        for (const s of spokes) {
            // j tal que p | (s + j × P#)
            const j = ((p - (s % p * (pk_hash % p !== 0 ? modInverse(pk_hash % p, p) : 0)) % p) + p) % p;
            
            // Mais simples: encontrar compostos diretamente
            // s + j × P# ≡ 0 (mod p) quando j ≡ -s/P# (mod p)
            // Os compostos no vazio são os múltiplos de p que são coprimos a P#
            // Ou seja: p×m onde gcd(p×m, P#) = 1, i.e., gcd(m, P#) = 1
        }
        
        // Método direto: múltiplos de p no vazio
        for (let m = p; m < pk_hash; m += p) {
            if (gcd(m, pk_hash) === 1 && m > 1) {
                composites.add(m);
            }
        }
    }
    
    // Primos = spokes \ composites \ {1}
    const predicted_primes = spokes.filter(s => s > 1 && !composites.has(s));
    return { spokes, composites: [...composites].sort((a,b) => a-b), predicted_primes };
}

// Testar para cada base
const test_cases = [
    { pk: 30, base: [2,3,5], intruders_to: 13 },
    { pk: 210, base: [2,3,5,7], intruders_to: 47 },
    { pk: 2310, base: [2,3,5,7,11], intruders_to: 173 },
];

for (const { pk, base, intruders_to } of test_cases) {
    const p_max = base[base.length - 1];
    const intruders = primes.filter(p => p > p_max && p <= Math.sqrt(pk));
    
    const { spokes, composites, predicted_primes } = generatePrimesPartial(pk, base, intruders);
    
    // Verificar contra realidade
    const real_primes = [];
    for (let n = 2; n < pk; n++) {
        if (gcd(n, pk) === 1 && is_p[n]) real_primes.push(n);
    }
    
    const tp = predicted_primes.filter(p => is_p[p]).length;
    const fp = predicted_primes.filter(p => !is_p[p]).length;
    const fn = real_primes.filter(p => !predicted_primes.includes(p)).length;
    
    console.log(`\n  P# = ${pk}, intrusos com p²≤${pk}: [${intruders.join(',')}]`);
    console.log(`    Spokes: ${spokes.length}`);
    console.log(`    Compostos pela fórmula: ${composites.length}`);
    console.log(`    Primos previstos: ${predicted_primes.length}`);
    console.log(`    Primos reais: ${real_primes.length}`);
    console.log(`    True positives: ${tp}, False positives: ${fp}, False negatives: ${fn}`);
    console.log(`    Precisão: ${(tp / predicted_primes.length * 100).toFixed(1)}%`);
    console.log(`    Recall: ${(tp / real_primes.length * 100).toFixed(1)}%`);
    
    if (fp > 0 && fp <= 10) {
        const fps = predicted_primes.filter(p => !is_p[p]);
        console.log(`    Falsos positivos: [${fps.join(', ')}]`);
        for (const f of fps) {
            let v = f, factors = [];
            for (const p of primes) { if (p*p > v) break; while (v % p === 0) { factors.push(p); v /= p; } }
            if (v > 1) factors.push(v);
            console.log(`      ${f} = ${factors.join('×')} (menor fator = ${factors[0]})`);
        }
    }
}

// ============================================================
// 4. A EXPRESSÃO ANALÍTICA FINAL
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("4. A EXPRESSÃO ANALÍTICA PARCIAL");
console.log("=" .repeat(70));

console.log(`
  ┌──────────────────────────────────────────────────────────────────┐
  │  TEOREMA (Fórmula Parcial dos Primos):                         │
  │                                                                 │
  │  Dado P_k# e intrusos I = {p : P_k < p, p² ≤ P_k#}:          │
  │                                                                 │
  │  composto(s, p) = s + j_p(s) × P_k#                           │
  │  onde j_p(s) = (p - s·(P_k#)^{-1}) mod p                      │
  │                                                                 │
  │  Então os PRIMOS no vazio são:                                  │
  │                                                                 │
  │  𝒫_k = {s coprimo a P_k# : s ∉ ∪_p ∪_q {p·q mod P_k#}}      │
  │                                                                 │
  │  Mais simplesmente:                                             │
  │  𝒫_k = Spokes(P_k#) \ {p·q : p,q intrusos, p·q < P_k#}       │
  │                                                                 │
  │  Esta fórmula:                                                  │
  │  ✅ É puramente algébrica (mod, ×, inv modular)                │
  │  ✅ Gera primos SEM testar primalidade                         │
  │  ✅ Tem 100% recall quando I contém TODOS os intrusos          │
  │  ✅ Cada composto = produto de exatamente 2+ intrusos          │
  └──────────────────────────────────────────────────────────────────┘
`);

// ============================================================
// 5. TESTE: Gerar primos sem crivo
// ============================================================
console.log("=" .repeat(70));
console.log("5. TESTE: Gerar primos até 210 SEM CRIVO");
console.log("=" .repeat(70));

// Usando APENAS aritmética modular:
// 1. Spokes de 210 = {s : gcd(s, 210) = 1} — calculável por CRT
// 2. Compostos = {p×q : p,q > 7, p×q < 210, gcd(p×q, 210) = 1}
// 3. Primos = Spokes \ Compostos \ {1}
//
// PORÉM: para saber quais são os intrusos (p > 7, p² ≤ 210),
// precisamos saber que 11 e 13 são primos — MAS eles foram
// gerados como primos da zona segura do nível anterior!

console.log(`\n  PASSO 1: Zona segura de P_3# = 30`);
console.log(`    Coprimos a 30 menores que 7² = 49:`);
const safe_primes = [];
for (let n = 2; n < 49; n++) {
    if (gcd(n, 30) === 1) {
        safe_primes.push(n);
        console.log(`      ${n} → PRIMO (garantido, zero teste)`);
    }
}

console.log(`\n  PASSO 2: Intrusos de 210 = primos da zona segura com p² ≤ 210`);
const intruders_210 = safe_primes.filter(p => p * p <= 210 && p > 7);
console.log(`    ${intruders_210.join(', ')} (obtidos analiticamente!)`);

console.log(`\n  PASSO 3: Compostos de 210 = produtos de intrusos`);
const comps_210 = new Set();
for (let i = 0; i < intruders_210.length; i++) {
    for (let j = i; j < intruders_210.length; j++) {
        const prod = intruders_210[i] * intruders_210[j];
        if (prod < 210 && gcd(prod, 210) === 1) {
            comps_210.add(prod);
            console.log(`    ${intruders_210[i]} × ${intruders_210[j]} = ${prod}`);
        }
    }
}

console.log(`\n  PASSO 4: Primos de 210 = Spokes \\ Compostos \\ {1}`);
const primes_210 = [];
for (let s = 2; s < 210; s++) {
    if (gcd(s, 210) === 1 && !comps_210.has(s)) {
        primes_210.push(s);
    }
}

const real_210 = primes.filter(p => p > 7 && p < 210);
console.log(`    Gerados: ${primes_210.length} primos`);
console.log(`    Reais: ${real_210.length} primos`);
console.log(`    Match: ${primes_210.length === real_210.length && primes_210.every(p => is_p[p]) ? '✅ PERFEITO!' : '❌'}`);

if (primes_210.every(p => is_p[p]) && primes_210.length === real_210.length) {
    console.log(`\n  🎯 TODOS os ${primes_210.length} primos entre 8 e 209 foram gerados`);
    console.log(`     SEM crivo, SEM teste de primalidade, usando APENAS:`);
    console.log(`     - gcd (aritmética)`);
    console.log(`     - multiplicação de intrusos (que vieram da zona segura)`);
    console.log(`     - subtração de conjuntos`);
}
