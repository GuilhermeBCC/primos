/**
 * BIJEÇÃO INTRUSO ↔ SPOKE: Prever posição de intrusos entre níveis
 * 
 * Descoberta: cada intruso ocupa exatamente 1 spoke (desvio = 0).
 * 
 * Pergunta: ao passar do nível k → k+1, podemos prever QUAIS spokes
 * do nível k+1 conterão intrusos, usando apenas informação do nível k?
 * 
 * Se sim → fórmula parcial para gerar intrusos sem crivo.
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

const { primes, is_p } = sieve(2000000);

// ============================================================
// 1. MAPEAMENTO: Intruso → Spoke em cada nível
// ============================================================
console.log("=" .repeat(70));
console.log("1. BIJEÇÃO INTRUSO ↔ SPOKE: Mapeamento por nível");
console.log("=" .repeat(70));

const levels = [
    { k: 3, pk: 30, base: [2,3,5] },
    { k: 4, pk: 210, base: [2,3,5,7] },
    { k: 5, pk: 2310, base: [2,3,5,7,11] },
    { k: 6, pk: 30030, base: [2,3,5,7,11,13] },
];

// Para cada nível, encontrar intrusos e seus spokes
const level_data = [];

for (const { k, pk, base } of levels) {
    const p_max = base[base.length - 1];
    const p_next = primes[k]; // P_{k+1}
    
    // Intrusos: primos > P_k e ≤ √(P_{k+1}#)
    const sqrt_next = Math.floor(Math.sqrt(pk * p_next));
    const intruders = primes.filter(p => p > p_max && p <= sqrt_next);
    
    // Spoke de cada intruso
    const spoke_map = intruders.map(p => ({
        prime: p,
        spoke: p % pk,  // posição na roda de P_k#
        spoke_prev: k > 3 ? p % levels[levels.indexOf(levels.find(l => l.k === k)) - 1]?.pk : p,
    }));
    
    level_data.push({ k, pk, base, p_max, p_next, intruders, spoke_map, sqrt_next });
    
    console.log(`\n  Nível ${k}: P_${k}# = ${pk}, P_${k+1} = ${p_next}, intrusos até ${sqrt_next}`);
    if (intruders.length <= 15) {
        console.log(`  ${'primo'.padStart(6)} | ${'spoke (mod ' + pk + ')'.padStart(15)} | ${'spoke (mod ' + (levels.find(l => l.k === k - 1)?.pk || '-') + ')'.padStart(15)}`);
        console.log(`  ${'-'.repeat(45)}`);
        for (const { prime, spoke } of spoke_map) {
            const prev_pk = levels.find(l => l.k === k - 1)?.pk;
            const prev_spoke = prev_pk ? prime % prev_pk : '-';
            console.log(`  ${prime.toString().padStart(6)} | ${spoke.toString().padStart(15)} | ${prev_spoke.toString().padStart(15)}`);
        }
    }
}

// ============================================================
// 2. TRANSIÇÃO k → k+1: Como os spokes se transformam?
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("2. TRANSIÇÃO: Como os intrusos migram entre níveis");
console.log("=" .repeat(70));

// Quando passamos de P_k# → P_{k+1}#:
// Cada spoke s da roda P_k# gera P_{k+1} novos spokes:
//   s, s + P_k#, s + 2·P_k#, ..., s + (P_{k+1}-1)·P_k#
// menos o que é ÷ P_{k+1}

// Para cada intruso no nível k+1, rastrear de qual spoke do nível k ele veio
for (let li = 1; li < level_data.length; li++) {
    const prev = level_data[li - 1];
    const curr = level_data[li];
    
    console.log(`\n  Transição P_${prev.k}# = ${prev.pk} → P_${curr.k}# = ${curr.pk}`);
    console.log(`  Fator de expansão: P_${curr.k} = ${curr.base[curr.base.length - 1]} → cada spoke gera ${curr.base[curr.base.length - 1] - 1} filhos`);
    
    // Para cada intruso no nível atual, encontrar o spoke pai no nível anterior
    const parent_map = {};
    for (const intr of curr.intruders) {
        const parent_spoke = intr % prev.pk;
        if (!parent_map[parent_spoke]) parent_map[parent_spoke] = [];
        parent_map[parent_spoke].push(intr);
    }
    
    console.log(`\n  Intrusos do nível ${curr.k} agrupados por spoke pai (mod ${prev.pk}):`);
    const sorted_parents = Object.entries(parent_map).sort((a, b) => Number(a[0]) - Number(b[0]));
    
    for (const [parent, children] of sorted_parents) {
        const is_parent_prime = is_p[Number(parent)];
        const is_parent_intruso = prev.intruders.includes(Number(parent));
        const label = is_parent_intruso ? '🔴 intruso' : (is_parent_prime ? '🟢 primo base' : '⚪ composto');
        console.log(`    spoke ${parent.padStart(4)} (${label}): [${children.join(', ')}] (${children.length} intrusos)`);
    }
    
    // Estatísticas
    const from_intruder = sorted_parents.filter(([s]) => prev.intruders.includes(Number(s)));
    const from_prime = sorted_parents.filter(([s]) => is_p[Number(s)] && !prev.intruders.includes(Number(s)));
    const from_other = sorted_parents.filter(([s]) => !is_p[Number(s)]);
    
    const count_from_intr = from_intruder.reduce((s, [, c]) => s + c.length, 0);
    const count_from_prime = from_prime.reduce((s, [, c]) => s + c.length, 0);
    const count_from_other = from_other.reduce((s, [, c]) => s + c.length, 0);
    
    console.log(`\n  Origem dos ${curr.intruders.length} intrusos:`);
    console.log(`    De spokes-intruso (nível anterior): ${count_from_intr} (${(count_from_intr/curr.intruders.length*100).toFixed(1)}%)`);
    console.log(`    De spokes-primo-base:               ${count_from_prime} (${(count_from_prime/curr.intruders.length*100).toFixed(1)}%)`);
    console.log(`    De spokes-composto:                  ${count_from_other} (${(count_from_other/curr.intruders.length*100).toFixed(1)}%)`);
}

// ============================================================
// 3. PREVISÃO: Fórmula para posição dos intrusos
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("3. PREVISÃO: Posição dos intrusos é previsível?");
console.log("=" .repeat(70));

// Hipótese: a posição do intruso p no nível k é dada por:
//   spoke(p, k) = p mod P_k#
// E p = P_k# × q + spoke(p, k) para algum q ≥ 0
// Como p < P_{k+1}# = P_k# × P_{k+1}, temos q < P_{k+1}
// Ou seja: q ∈ {0, 1, ..., P_{k+1}-1}

// Para cada intruso, calcular q = (p - spoke) / P_k#
console.log(`\n  Decomposição dos intrusos: p = P_k# × q + spoke`);

for (const { k, pk, intruders } of level_data.slice(0, 3)) {
    console.log(`\n  Nível ${k} (P# = ${pk}):`);
    console.log(`  ${'p'.padStart(6)} | ${'spoke'.padStart(6)} | ${'q'.padStart(4)} | ${'q prime?'.padStart(9)} | ${'spoke prime?'.padStart(12)}`);
    console.log(`  ${'-'.repeat(50)}`);
    
    let q_prime_count = 0;
    
    for (const p of intruders) {
        const spoke = p % pk;
        const q = Math.floor(p / pk);
        const q_is_prime = q > 1 && is_p[q];
        const s_is_prime = is_p[spoke];
        if (q_is_prime) q_prime_count++;
        
        console.log(`  ${p.toString().padStart(6)} | ${spoke.toString().padStart(6)} | ${q.toString().padStart(4)} | ${q_is_prime ? '✅ primo' : (q === 0 ? '  q=0' : '  ❌')} | ${s_is_prime ? '✅ primo' : '  ❌'}`);
    }
    
    console.log(`\n  q primo: ${q_prime_count}/${intruders.length} (${(q_prime_count / intruders.length * 100).toFixed(1)}%)`);
}

// ============================================================
// 4. O PADRÃO CRUCIAL: Intrusos são primos nos spokes primos
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("4. PADRÃO: Intrusos = Primos em progressões aritméticas");
console.log("=" .repeat(70));

// Cada intruso p satisfaz: p ≡ s (mod P_k#) onde s é um spoke
// Pelo Teorema de Dirichlet: a PA {P_k# × n + s} contém ∞ primos
// A questão é QUANTOS primos dessa PA estão no range de intrusos

for (const { k, pk, base, intruders, sqrt_next } of level_data) {
    const p_max = base[base.length - 1];
    
    // Para cada spoke, contar primos na PA até sqrt_next
    const spoke_primes = {};
    for (let s = 1; s < pk; s++) {
        if (gcd(s, pk) !== 1) continue;
        let count = 0;
        for (let n = 0; n * pk + s <= sqrt_next; n++) {
            const val = n * pk + s;
            if (val > p_max && is_p[val]) count++;
        }
        if (count > 0) spoke_primes[s] = count;
    }
    
    const total_spokes = Object.keys(spoke_primes).length;
    const spokes_with_1 = Object.values(spoke_primes).filter(c => c === 1).length;
    const spokes_with_2plus = Object.values(spoke_primes).filter(c => c >= 2).length;
    
    console.log(`\n  Nível ${k}: ${intruders.length} intrusos em ${total_spokes} spokes`);
    console.log(`    Spokes com 1 intruso: ${spokes_with_1}`);
    console.log(`    Spokes com 2+ intrusos: ${spokes_with_2plus}`);
    console.log(`    Spokes vazios: ${(() => { let t = 0; for (let s = 1; s < pk; s++) if (gcd(s, pk) === 1 && !spoke_primes[s]) t++; return t; })()}`);
    
    if (spokes_with_2plus > 0 && intruders.length <= 50) {
        console.log(`    Spokes com 2+ intrusos:`);
        for (const [s, c] of Object.entries(spoke_primes).filter(([, c]) => c >= 2)) {
            const vals = [];
            for (let n = 0; n * pk + Number(s) <= sqrt_next; n++) {
                const val = n * pk + Number(s);
                if (val > p_max && is_p[val]) vals.push(val);
            }
            console.log(`      spoke ${s}: ${vals.join(', ')}`);
        }
    }
}

// ============================================================
// 5. FÓRMULA GERADORA DE INTRUSOS
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("5. FÓRMULA GERADORA: Intrusos via PA primorial");
console.log("=" .repeat(70));

// Para nível k=4 (P# = 210), intrusos são primos em [11, 47]
// que são coprimos a 210. Todos eles SÃO eles mesmos (< 210).
// Mas para nível k=5 (P# = 2310), intrusos vão até √(30030) ≈ 173
// Alguns são < 2310 (na primeira cópia da roda)

// A fórmula é: intrusos do nível k = {p primo : P_k < p ≤ √(P_{k+1}#)}
// E esses primos estão nos spokes da roda P_k# como:
//   p = P_k# × 0 + p   (quando p < P_k#, que é sempre para k ≤ 6)

// Quando p > P_k#, o intruso está na 2ª+ cópia da roda:
//   p = P_k# × q + (p mod P_k#)

console.log(`\n  Para níveis pequenos (k ≤ 6), TODOS os intrusos estão na 1ª cópia`);
console.log(`  da roda (q = 0), então spoke = p mesmo.`);
console.log(`  Isso muda quando √(P_{k+2}#) > P_{k+1}#, que ocorre para k ≥ ?`);

// Encontrar quando √(P_{k+2}#) > P_{k+1}#
let primorial = 1;
for (let k = 0; k < 20; k++) {
    primorial *= primes[k];
    const next_primorial = primorial * primes[k + 1];
    const sqrt_next2 = Math.sqrt(next_primorial * primes[k + 2]);
    if (sqrt_next2 > next_primorial) {
        console.log(`  k=${k+1}: √(P_${k+3}#) = ${sqrt_next2.toExponential(2)} > P_${k+2}# = ${next_primorial} → NUNCA`);
    }
    if (k < 8) {
        console.log(`  k=${k+1}: P_${k+1}# = ${primorial}, √(P_${k+2}#×P_${k+2}) ≈ ${Math.floor(Math.sqrt(primorial * primes[k+1]))}`);
    }
}

console.log(`\n  CONCLUSÃO: √(P_{k+1}# × P_{k+1}) << P_k# para todo k ≥ 3.`);
console.log(`  Os intrusos SEMPRE estão na 1ª cópia da roda (q = 0).`);
console.log(`  Portanto: intrusos = primos no intervalo (P_k, √(P_k# × P_{k+1})]`);

// ============================================================
// 6. A FÓRMULA RECURSIVA DOS INTRUSOS
// ============================================================
console.log("\n" + "=" .repeat(70));
console.log("6. FÓRMULA RECURSIVA DOS INTRUSOS");
console.log("=" .repeat(70));

console.log(`
  TEOREMA (Recursão dos Intrusos):

  Os intrusos do nível k são exatamente:

    I_k = { p primo : P_k < p ≤ √(P_k# × P_{k+1}) }

  E eles satisfazem:
    I_{k+1} ⊃ I_k \ {P_{k+1}}   (herança: quase todos os intrusos
                                   do nível k persistem no k+1)

  Verificação:`);

for (let li = 0; li < level_data.length - 1; li++) {
    const curr = level_data[li];
    const next = level_data[li + 1];
    
    const curr_set = new Set(curr.intruders);
    const next_set = new Set(next.intruders);
    
    // curr \ {P_{k+1}} deveria estar contido em next
    const inherited = curr.intruders.filter(p => p !== next.base[next.base.length - 1] && next_set.has(p));
    const lost = curr.intruders.filter(p => p !== next.base[next.base.length - 1] && !next_set.has(p));
    const new_intruders = next.intruders.filter(p => !curr_set.has(p));
    
    console.log(`\n    Nível ${curr.k} → ${next.k}:`);
    console.log(`      I_${curr.k} = ${curr.intruders.length}, I_${next.k} = ${next.intruders.length}`);
    console.log(`      Herdados: ${inherited.length} (${(inherited.length / next.intruders.length * 100).toFixed(1)}%)`);
    console.log(`      Perdidos: ${lost.length} [${lost.join(',')}]`);
    console.log(`      Novos: ${new_intruders.length} [${new_intruders.slice(0, 10).join(',')}${new_intruders.length > 10 ? '...' : ''}]`);
    console.log(`      P_{k+1} = ${next.base[next.base.length - 1]} (promovido a base)`);
}

console.log(`
  ┌──────────────────────────────────────────────────────────────────┐
  │ RESULTADO: Os intrusos formam uma CADEIA CRESCENTE             │
  │                                                                 │
  │   I_3 ⊂ I_4 ⊂ I_5 ⊂ I_6 ⊂ ...  (módulo promoção à base)     │
  │                                                                 │
  │ A cada nível:                                                   │
  │   - O menor intruso (P_{k+1}) é promovido a primo da base     │
  │   - Novos intrusos aparecem no intervalo expandido             │
  │   - A quantidade cresce como π(√P_{k+1}#) - k                 │
  │                                                                 │
  │ FÓRMULA PARCIAL PARA INTRUSOS:                                │
  │                                                                 │
  │   I_{k+1} = (I_k ∪ Novos_k) \ {P_{k+1}}                      │
  │                                                                 │
  │   Novos_k = primos em (√(P_k# × P_k), √(P_{k+1}# × P_{k+2})]│
  │                                                                 │
  │ Mas precisamos ENCONTRAR esses primos — circularidade parcial. │
  │ PORÉM: os intrusos do nível k já foram ENCONTRADOS como primos │
  │ do vazio do nível k-1 (zona segura). A cadeia é AUTO-SUFICIENTE│
  └──────────────────────────────────────────────────────────────────┘
`);
