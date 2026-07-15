/**
 * Dickman ρ(u) × Compostos do Vazio Primorial — Análise Profunda
 * 
 * Conexão: os compostos no vazio de P_k# são números "rough" (sem fatores ≤ P_k).
 * A fração deles é 1 - Φ(x, P_k)/x, onde Φ é a função de Buchstab.
 * Dickman ρ(u) governa a fração de "smooth" numbers — o complemento.
 * 
 * Se conseguirmos uma expressão analítica para |C_k|, temos:
 *   π_vazio = φ(P_k#) - 1 - |C_k|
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

const { primes, is_p } = sieve(500000);
const GAMMA = 0.5772156649015329;

// ============================================================
// 1. DICKMAN ρ(u) — Implementação completa para u ≤ 10
// ============================================================
console.log("=" .repeat(70));
console.log("FUNÇÃO DE DICKMAN ρ(u) — Implementação e Verificação");
console.log("=" .repeat(70));

// ρ(u) satisfaz a equação diferencial com atraso:
//   u·ρ'(u) + ρ(u-1) = 0, para u > 1
//   ρ(u) = 1 para 0 ≤ u ≤ 1
//
// Soluções exatas:
//   ρ(u) = 1                              para 0 ≤ u ≤ 1
//   ρ(u) = 1 - ln(u)                      para 1 < u ≤ 2
//   ρ(u) = 1 - (1-ln(u-1))·ln(u) + Li₂(1-u) + π²/12    para 2 < u ≤ 3
//
// Para u > 3, usar integração numérica

function dickman(u) {
    if (u <= 0) return 1;
    if (u <= 1) return 1;
    if (u <= 2) return 1 - Math.log(u);
    
    // Integração numérica para u > 2
    // u·ρ'(u) = -ρ(u-1)
    // ρ'(u) = -ρ(u-1)/u
    const dt = 0.0001;
    let rho = 1 - Math.log(2); // ρ(2)
    
    for (let t = 2 + dt; t <= u; t += dt) {
        const rho_delayed = dickman_memo(t - 1); // ρ(t-1)
        rho -= (rho_delayed / t) * dt;
    }
    return rho;
}

// Memoização para evitar recalcular
const _dickman_cache = new Map();
function dickman_memo(u) {
    const key = Math.round(u * 10000);
    if (_dickman_cache.has(key)) return _dickman_cache.get(key);
    
    let val;
    if (u <= 1) val = 1;
    else if (u <= 2) val = 1 - Math.log(u);
    else {
        // Usar cache para valores menores
        const dt = 0.001;
        let rho = dickman_memo(2);
        for (let t = 2 + dt; t <= u + dt/2; t += dt) {
            const rho_delayed = dickman_memo(t - 1);
            rho -= (rho_delayed / t) * dt;
        }
        val = rho;
    }
    _dickman_cache.set(key, val);
    return val;
}

// Verificar com valores tabelados
const dickman_known = [
    [0.5, 1.0], [1.0, 1.0], [1.5, 0.5946],
    [2.0, 0.3069], [2.5, 0.1312], [3.0, 0.04861],
    [4.0, 0.004910], [5.0, 0.0003541], [6.0, 0.00001969],
    [7.0, 8.745e-7], [8.0, 3.232e-8], [10.0, 2.770e-11],
];

console.log(`\n  u      ρ(u) calc    ρ(u) tabelado   erro rel`);
console.log(`  ${'-'.repeat(55)}`);
for (const [u, known] of dickman_known) {
    const calc = dickman_memo(u);
    const err = known > 0 ? Math.abs(calc - known) / known : 0;
    console.log(`  ${u.toFixed(1).padStart(4)}   ${calc.toExponential(4).padStart(12)}   ${known.toExponential(4).padStart(12)}   ${(err * 100).toFixed(2)}%`);
}

// ============================================================
// 2. CONEXÃO: Compostos no vazio = 1 - fração de "rough" numbers
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("CONEXÃO: Dickman ↔ Compostos no Vazio Primorial");
console.log("=" .repeat(70));

// No vazio de P_k#, um número é composto sse tem algum fator primo
// entre P_{k+1} e √(P_k#). A fração de compostos é:
//
//   comp_frac = 1 - ∏_{P_k < p ≤ √(P_k#)} (1 - 1/p) / (contribuição de primos acima)
//
// Mais precisamente, usando Buchstab:
//   Φ(x, y) = #{n ≤ x : gpf(n) ≤ y} (contagem de y-smooth)
//   Φ(x, y)/x → ρ(u) onde u = ln(x)/ln(y)
//
// Para o vazio: x = P_k#, y = P_k
//   u = ln(P_k#)/ln(P_k) ≈ P_k/ln(P_k) (por θ(P_k) ~ P_k)

console.log(`\n  Parâmetros de Dickman para cada base primorial:`);
console.log(`  ${'k'.padStart(3)} | ${'P_k'.padStart(5)} | ${'P_k#'.padStart(12)} | ${'u=ln(P#)/ln(P_k)'.padStart(18)} | ${'ρ(u)'.padStart(12)} | ${'frac comp real'.padStart(14)} | ${'1-ρ(u)'.padStart(8)}`);
console.log(`  ${'-'.repeat(85)}`);

const test_bases = [
    { k: 3, pk_val: 5, pk_hash: 30 },
    { k: 4, pk_val: 7, pk_hash: 210 },
    { k: 5, pk_val: 11, pk_hash: 2310 },
    { k: 6, pk_val: 13, pk_hash: 30030 },
];

for (const { k, pk_val, pk_hash } of test_bases) {
    // Contar compostos reais no vazio
    let void_count = 0, comp_count = 0;
    for (let n = 2; n < pk_hash; n++) {
        if (gcd(n, pk_hash) === 1) {
            void_count++;
            if (!is_p[n]) comp_count++;
        }
    }
    const comp_frac_real = comp_count / (void_count + 1); // +1 para o 1
    
    // Dickman: u = ln(P#) / ln(P_k)
    const u = Math.log(pk_hash) / Math.log(pk_val);
    const rho = dickman_memo(u);
    
    console.log(`  ${k.toString().padStart(3)} | ${pk_val.toString().padStart(5)} | ${pk_hash.toString().padStart(12)} | ${u.toFixed(4).padStart(18)} | ${rho.toExponential(4).padStart(12)} | ${(comp_frac_real * 100).toFixed(1).padStart(13)}% | ${((1 - rho) * 100).toFixed(1).padStart(7)}%`);
}

// ============================================================  
// 3. A FÓRMULA CORRETA: Buchstab ω(u) para rough numbers
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("BUCHSTAB ω(u) — Fração de números 'rough'");
console.log("=" .repeat(70));

// A fração de números no vazio que são PRIMOS é governada por
// Buchstab's ω(u), não Dickman diretamente.
//
// ω(u) = 1/u para 1 ≤ u ≤ 2
// u·ω(u) = (u-1)·ω(u-1) + ∫_{u-1}^{u} ω(t-1) dt  para u > 2
//
// ω(u) → e^{-γ} ≈ 0.5615 quando u → ∞
//
// Buchstab: Φ(x,y)/x = ω(u)·∏_{p≤y}(1-1/p) onde u = ln(x)/ln(y)
// e Φ(x,y) = #{n ≤ x : spf(n) > y} (rough numbers)

function buchstab(u) {
    if (u <= 1) return 0; // nenhum número tem todos fatores > x
    if (u <= 2) return 1 / u;
    
    // Integração numérica: u·ω(u) = 1 + ∫_1^{u-1} ω(t) dt  (forma simplificada)
    // Mais preciso: ω satisfaz u·ω(u) = (u-1)·ω(u-1) para u > 2 (assintoticamente)
    // Usar tabela de valores conhecidos
    if (u <= 3) return (1 + Math.log(u - 1)) / u; // aproximação para 2 < u ≤ 3
    
    // Para u grande: ω(u) → e^{-γ}
    return Math.exp(-GAMMA); // 0.5615...
}

console.log(`\n  Buchstab ω(u) — fração de rough numbers:`);
console.log(`  u      ω(u)        e^{-γ}      ratio`);
console.log(`  ${'-'.repeat(45)}`);
for (const u of [1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 10.0]) {
    const w = buchstab(u);
    const egamma = Math.exp(-GAMMA);
    console.log(`  ${u.toFixed(1).padStart(4)}   ${w.toFixed(6)}    ${egamma.toFixed(6)}    ${(w / egamma).toFixed(4)}`);
}

// ============================================================
// 4. PRIMOS NO VAZIO via Buchstab + Mertens
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("PRIMOS NO VAZIO: Buchstab + Mertens = PNT Local");
console.log("=" .repeat(70));

// A fração de PRIMOS no vazio de P_k# é:
//   π_vazio / φ(P_k#) ≈ ω(u) × ∏_{P_k < p ≤ √(P_k#)} (1 - 1/p)
//   onde u = ln(P_k#) / ln(P_{k+1})
//
// Mas na verdade, queremos a versão Legendre:
//   π(P_k#, P_k) = #{n ≤ P_k# : n primo, n > P_k}  
//   = Φ(P_k#, P_k) - k + 1 - 1  (Fórmula de Legendre-Meissel)
//
// A versão EXATA dentro do vazio:
//   primos no vazio = φ(P_k#) - 1 - |compostos coprimos a P_k#|
//
// E |compostos| = Σ_{p > P_k} #{multiples of p in void} - ...

console.log(`\n  Fração de primos no vazio vs fórmulas analíticas:`);
console.log(`  ${'k'.padStart(3)} | ${'P_k#'.padStart(8)} | ${'π/φ real'.padStart(10)} | ${'1/ln(P_k)'.padStart(10)} | ${'e^-γ/ln(Pk)'.padStart(12)} | ${'Mertens'.padStart(10)}`);
console.log(`  ${'-'.repeat(65)}`);

for (const { k, pk_val, pk_hash } of test_bases) {
    let phi = 0, pi = 0;
    for (let n = 1; n < pk_hash; n++) {
        if (gcd(n, pk_hash) === 1) {
            phi++;
            if (n > 1 && is_p[n]) pi++;
        }
    }
    
    const real_frac = pi / phi;
    const inv_ln = 1 / Math.log(pk_val);
    const mertens = Math.exp(-GAMMA) / Math.log(pk_val);
    
    // Mertens produto sobre intrusos
    let prod_intruders = 1;
    for (const p of primes) {
        if (p <= pk_val) continue;
        if (p * p > pk_hash) break;
        prod_intruders *= (1 - 1/p);
    }
    
    console.log(`  ${k.toString().padStart(3)} | ${pk_hash.toString().padStart(8)} | ${(real_frac * 100).toFixed(2).padStart(9)}% | ${(inv_ln * 100).toFixed(2).padStart(9)}% | ${(mertens * 100).toFixed(2).padStart(11)}% | ${(prod_intruders * 100).toFixed(2).padStart(9)}%`);
}

// ============================================================
// 5. A FÓRMULA EXATA: Legendre Sieve no domínio primorial
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("LEGENDRE SIEVE EXATO — π no vazio primorial");
console.log("=" .repeat(70));

// Legendre: π(x, y) = Φ(x, y) + π(y) - 1
// Onde Φ(x, y) = #{n ≤ x : gcd(n, P(y)) = 1} com P(y) = ∏_{p ≤ y} p
// E Φ(x, y) = Σ_{d | P(y)} μ(d)·⌊x/d⌋
//
// Para x = P_k#, y = P_k:
//   Φ(P_k#, P_k) = Σ_{d | P_k#} μ(d)·⌊P_k#/d⌋ = φ(P_k#)  (exato!)
//
// Para os compostos do vazio, usamos Legendre com y = √(P_k#):
//   π_vazio(P_k#) = Φ(P_k#, √P_k#) + π(√P_k#) - 1 - π(P_k)

for (const { k, pk_val, pk_hash } of test_bases) {
    const sqrt_pk = Math.floor(Math.sqrt(pk_hash));
    const pi_sqrt = primes.filter(p => p <= sqrt_pk).length;
    const pi_pk = primes.filter(p => p <= pk_val).length;
    
    // Φ(P_k#, √P_k#) via Inclusão-Exclusão EXATA
    // = #{n ≤ P_k# : gcd(n, ∏_{p ≤ √P_k#} p) = 1}
    // = P_k# × ∏_{p ≤ √P_k#} (1-1/p)
    let phi_exact = pk_hash;
    for (const p of primes) {
        if (p > sqrt_pk) break;
        phi_exact *= (1 - 1/p);
    }
    phi_exact = Math.round(phi_exact);
    
    // π_vazio = Φ + π(√P#) - 1 - π(P_k) + ajuste
    // Na verdade: primos em [P_k+1, P_k#] = Φ(P_k#, √P_k#) + π(√P_k#) - 1 - base_primes_count
    // Legendre: π(x) = Φ(x, √x) + π(√x) - 1
    const pi_legendre = phi_exact + pi_sqrt - 1;
    
    // Primos reais em [1, P_k#)
    let pi_real = 0;
    for (let n = 2; n < pk_hash; n++) if (is_p[n]) pi_real++;
    
    // Primos no vazio (coprimos a P_k#)
    let pi_void = 0;
    for (let n = 2; n < pk_hash; n++) if (is_p[n] && gcd(n, pk_hash) === 1) pi_void++;
    
    console.log(`\n  P_${k}# = ${pk_hash}:`);
    console.log(`    Legendre: Φ(${pk_hash}, ${sqrt_pk}) = ${phi_exact}, π(${sqrt_pk}) = ${pi_sqrt}`);
    console.log(`    π_Legendre(${pk_hash}) = ${phi_exact} + ${pi_sqrt} - 1 = ${pi_legendre}`);
    console.log(`    π_real(${pk_hash}) = ${pi_real}`);
    console.log(`    π_vazio = ${pi_void} (primos coprimos a P_k#)`);
    console.log(`    Primos na base: ${pi_pk} (primos ≤ ${pk_val})`);
    console.log(`    π_vazio + base = ${pi_void + pi_pk} vs π_real = ${pi_real}`);
}

// ============================================================
// 6. SÍNTESE: O caminho para a fórmula analítica
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("SÍNTESE: De Dickman à Fórmula de Anulação");
console.log("=" .repeat(70));

console.log(`
  A CADEIA ANALÍTICA COMPLETA:

  ┌─────────────────────────────────────────────────────────────┐
  │ 1. VAZIO: φ(P_k#) candidatos coprimos a P_k#              │
  │    Fórmula: ∏_{i=1}^{k} (p_i - 1)  [EXATA]               │
  ├─────────────────────────────────────────────────────────────┤
  │ 2. COMPOSTOS: produtos de intrusos no vazio                │
  │    Contagem exata: Legendre I-E sobre intrusos             │
  │    Contagem assintótica: φ × (1 - ω(u)×∏(1-1/p))         │
  │    onde u = ln(P_k#)/ln(P_{k+1})                          │
  ├─────────────────────────────────────────────────────────────┤
  │ 3. PRIMOS = VAZIO - 1 - COMPOSTOS  [EXATA]                │
  │    π_vazio = φ(P_k#) - 1 - |C_k|                         │
  ├─────────────────────────────────────────────────────────────┤
  │ 4. DICKMAN: ρ(u) governa a fração de P_k-smooth numbers   │
  │    Compostos = números NÃO rough = 1 - rough fraction      │
  │    ρ(u) = 1 para u≤1, 1-ln(u) para 1<u≤2                 │
  │    ρ satisfaz: u·ρ'(u) + ρ(u-1) = 0                      │
  ├─────────────────────────────────────────────────────────────┤
  │ 5. BUCHSTAB: ω(u) → e^{-γ} para u grande                 │
  │    Fração de rough numbers converge para Mertens           │
  │    ω(u) = 1/u para 1≤u≤2                                  │
  │    ω satisfaz: u·ω(u) = (u-1)·ω(u-1) + ∫ ω(t-1) dt      │
  └─────────────────────────────────────────────────────────────┘

  A EXPRESSÃO ANALÍTICA CANDIDATA:

  π_vazio(P_k#) ≈ φ(P_k#) × ω(u_k) × ∏_{P_k < p ≤ √P_k#} (1-1/p)

  onde u_k = ln(P_k#) / ln(P_{k+1}) ≈ θ(P_k) / ln(P_{k+1})

  NOTA: Esta fórmula é ASSINTÓTICA, não exata.
  O erro é O(φ / ln²(P_k#)), governado pelos zeros de ζ(s).
  Para torná-la EXATA, precisamos do termo de Legendre completo,
  que tem 2^(#intrusos) termos — e esse é o preço da exatidão.

  MAS: O CRT mostrou que K << J intrusos bastam para 
  classificação O(1). Se K intrusos bastam para o CRT,
  talvez K intrusos bastem para a I-E truncada também!
  Isso reduziria 2^34 → 2^4 = 16 termos. A TESTAR.
`);
