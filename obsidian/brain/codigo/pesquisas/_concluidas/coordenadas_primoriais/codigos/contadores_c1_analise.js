/**
 * Por que c₁ nunca é 1 nos primos? E análise comparativa roda 6 vs roda 30.
 * 
 * node contadores_c1_analise.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

const LIMIT = 100000;
const primes = sievePrimes(LIMIT);
const isPrime = new Uint8Array(LIMIT + 1);
for (const p of primes) isPrime[p] = 1;

const primorials = [1, 2, 6, 30, 210, 2310];

function decompose(N) {
    let rest = N;
    const digits = [];
    for (let k = primorials.length - 1; k >= 1; k--) {
        digits[k - 1] = Math.floor(rest / primorials[k]);
        rest = rest % primorials[k];
    }
    return { seed: rest, c1: digits[0], c2: digits[1], c3: digits[2], c4: digits[3], digits };
}

console.log(`\n${'═'.repeat(78)}`);
console.log(`  POR QUE c₁ NUNCA É 1 NOS PRIMOS?`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: O que c₁ significa aritmeticamente?
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: O significado aritmético de c₁ ──\n`);
console.log(`  N = seed + c₁×2 + c₂×6 + c₃×30 + ...`);
console.log(`  seed = N mod 2`);
console.log(`  c₁ = ⌊(N mod 6) / 2⌋\n`);
console.log(`  Para primos > 2: seed = 1 (são ímpares)`);
console.log(`  Logo: N mod 6 = seed + c₁×2 = 1 + c₁×2\n`);

console.log(`  ${'c₁'.padStart(4)}  ${'N mod 6'.padStart(8)}  ${'Valor'.padStart(8)}  ${'Significado'.padStart(30)}`);
console.log(`  ${'─'.repeat(55)}`);
console.log(`     0         1       1 + 0×2 = 1   N ≡ 1 mod 6  → COPRIMO com 2 e 3 ✅`);
console.log(`     1         3       1 + 1×2 = 3   N ≡ 3 mod 6  → DIVISÍVEL por 3 ⛔`);
console.log(`     2         5       1 + 2×2 = 5   N ≡ 5 mod 6  → COPRIMO com 2 e 3 ✅`);

console.log(`\n  ╔══════════════════════════════════════════════════════════════╗`);
console.log(`  ║  RESPOSTA: c₁=1 significa N ≡ 3 mod 6, ou seja,           ║`);
console.log(`  ║  N é divisível por 3! Nenhum primo > 3 pode ter c₁=1.    ║`);
console.log(`  ║                                                            ║`);
console.log(`  ║  c₁ NÃO é "sempre 2" — ele é 0 ou 2, NUNCA 1.           ║`);
console.log(`  ║  c₁ indica em qual SPOKE da roda de 6 o primo está:      ║`);
console.log(`  ║    c₁=0 → spoke 1 (N ≡ 1 mod 6)                          ║`);
console.log(`  ║    c₁=2 → spoke 5 (N ≡ 5 mod 6)                          ║`);
console.log(`  ╚══════════════════════════════════════════════════════════════╝\n`);

// Verificar com os primeiros primos
console.log(`  Verificação nos primeiros primos:\n`);
console.log(`  ${'Primo'.padStart(7)}  ${'N%6'.padStart(4)}  ${'c₁'.padStart(3)}  ${'Spoke6'.padStart(7)}  ${'Spoke30'.padStart(8)}`);
for (const p of primes.slice(2, 30)) { // skip 2,3
    const { c1 } = decompose(p);
    console.log(`  ${String(p).padStart(7)}  ${String(p % 6).padStart(4)}  ${String(c1).padStart(3)}  ${String(p % 6 === 1 ? 'sp1' : 'sp5').padStart(7)}  ${String(p % 30).padStart(8)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 2: c₁ separa os spokes da roda 30 em dois grupos
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 2: c₁ divide os 8 spokes de mod 30 em 2 famílias ──\n`);

const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];

const family0 = spokes30.filter(s => s % 6 === 1);
const family2 = spokes30.filter(s => s % 6 === 5);

console.log(`  c₁=0 (N ≡ 1 mod 6): spokes ${JSON.stringify(family0)}`);
console.log(`  c₁=2 (N ≡ 5 mod 6): spokes ${JSON.stringify(family2)}\n`);

// Contar primos por família
let count0 = 0, count2 = 0;
for (const p of primes) {
    if (p <= 5) continue;
    if (p % 6 === 1) count0++;
    else count2++;
}
console.log(`  Primos com c₁=0: ${count0}`);
console.log(`  Primos com c₁=2: ${count2}`);
console.log(`  Razão: ${(count0/count2).toFixed(4)} (esperado ~1.0 pelo Dirichlet)\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 3: ANÁLISE COMPARATIVA — Roda de 6 (2 spokes)
// ═══════════════════════════════════════════════════════════
console.log(`${'═'.repeat(78)}`);
console.log(`  ANÁLISE COMPARATIVA: RODA DE 6 vs RODA DE 30`);
console.log(`${'═'.repeat(78)}\n`);

console.log(`── RODA DE 6: 2 spokes {1, 5} ──\n`);
console.log(`  Decomposição: N = seed + c₁×2 + c₂×6`);
console.log(`  c₁ ∈ [0,2], ciclo 3. c₂ é o "número da volta" dentro de mod 6.\n`);

// Na roda de 6, c₂ É a volta do odômetro (repetição de 6)
// Cada volta de 6 tem 2 candidatos: 6k+1 e 6k+5

console.log(`  ${'Volta'.padStart(6)} ${'6k+1'.padStart(6)} ${'primo?'.padStart(7)} ${'6k+5'.padStart(6)} ${'primo?'.padStart(7)} ${'Primos/volta'.padStart(12)}`);
console.log(`  ${'─'.repeat(50)}`);

for (let k = 0; k <= 30; k++) {
    const n1 = 6 * k + 1;
    const n5 = 6 * k + 5;
    const p1 = n1 > 1 && isPrime[n1] ? '★' : '·';
    const p5 = n5 <= LIMIT && isPrime[n5] ? '★' : '·';
    const count = (p1 === '★' ? 1 : 0) + (p5 === '★' ? 1 : 0);
    console.log(`  ${String(k).padStart(6)} ${String(n1).padStart(6)} ${p1.padStart(7)} ${String(n5).padStart(6)} ${p5.padStart(7)} ${String(count).padStart(12)}`);
}

// Histograma: quantas voltas têm 0, 1 ou 2 primos
const voltaCounts6 = [0, 0, 0]; // [0 primos, 1 primo, 2 primos]
const maxK = Math.floor(LIMIT / 6);
for (let k = 0; k <= maxK; k++) {
    const n1 = 6 * k + 1;
    const n5 = 6 * k + 5;
    let c = 0;
    if (n1 > 1 && n1 <= LIMIT && isPrime[n1]) c++;
    if (n5 > 1 && n5 <= LIMIT && isPrime[n5]) c++;
    voltaCounts6[c]++;
}

console.log(`\n  Histograma — primos por volta da roda de 6 (até ${LIMIT}):\n`);
console.log(`    0 primos: ${voltaCounts6[0]} voltas (${(100*voltaCounts6[0]/maxK).toFixed(1)}%) ← "volta vazia"`);
console.log(`    1 primo:  ${voltaCounts6[1]} voltas (${(100*voltaCounts6[1]/maxK).toFixed(1)}%)`);
console.log(`    2 primos: ${voltaCounts6[2]} voltas (${(100*voltaCounts6[2]/maxK).toFixed(1)}%) ← "twin primes!"\n`);

// Evolução da densidade por blocos de voltas
console.log(`  Densidade por bloco de 100 voltas:\n`);
console.log(`  ${'Bloco'.padStart(8)} ${'Voltas'.padStart(8)} ${'Primos'.padStart(8)} ${'Pr/volta'.padStart(9)} ${'~2/ln(N)'.padStart(9)}`);

for (let b = 0; b < 50; b++) {
    const startK = b * 100;
    const endK = startK + 100;
    let primeCount = 0;
    for (let k = startK; k < endK && k <= maxK; k++) {
        const n1 = 6 * k + 1;
        const n5 = 6 * k + 5;
        if (n1 > 1 && n1 <= LIMIT && isPrime[n1]) primeCount++;
        if (n5 > 1 && n5 <= LIMIT && isPrime[n5]) primeCount++;
    }
    const centro = (startK + 50) * 6;
    const predicted = centro > 0 ? 2 / Math.log(centro) : 0; // ~2 candidatos × 1/ln(N)
    console.log(`  ${String(b).padStart(3)}00-${String(b).padStart(1)}99  ${String(100).padStart(8)} ${String(primeCount).padStart(8)} ${(primeCount/100).toFixed(3).padStart(9)} ${predicted.toFixed(3).padStart(9)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 4: Roda de 30 — mesma análise
// ═══════════════════════════════════════════════════════════
console.log(`\n── RODA DE 30: 8 spokes {1,7,11,13,17,19,23,29} ──\n`);

const voltaCounts30 = new Array(9).fill(0); // [0..8 primos por volta]
const maxK30 = Math.floor(LIMIT / 30);

for (let k = 0; k <= maxK30; k++) {
    let c = 0;
    for (const sp of spokes30) {
        const n = 30 * k + sp;
        if (n > 1 && n <= LIMIT && isPrime[n]) c++;
    }
    if (c < voltaCounts30.length) voltaCounts30[c]++;
}

console.log(`  Histograma — primos por volta da roda de 30:\n`);
for (let i = 0; i < 9; i++) {
    if (voltaCounts30[i] === 0) continue;
    const bar = '█'.repeat(Math.round(voltaCounts30[i] / (maxK30/50)));
    console.log(`    ${i} primos: ${String(voltaCounts30[i]).padStart(5)} voltas (${(100*voltaCounts30[i]/maxK30).toFixed(1)}%)  ${bar}`);
}

// Mostrar primeiras voltas visualmente
console.log(`\n  Primeiras 20 voltas — 8 spokes por volta (★=primo, ·=lixo):\n`);
console.log(`  ${'Volta'.padStart(6)}  ${'sp1'.padStart(4)} ${'sp7'.padStart(4)} ${'s11'.padStart(4)} ${'s13'.padStart(4)} ${'s17'.padStart(4)} ${'s19'.padStart(4)} ${'s23'.padStart(4)} ${'s29'.padStart(4)}  ${'#P'.padStart(3)} ${'c₁'.padStart(8)}`);

for (let k = 0; k < 20; k++) {
    let line = `  ${String(k).padStart(6)}  `;
    let pc = 0;
    const c1vals = [];
    for (const sp of spokes30) {
        const n = 30 * k + sp;
        const isp = n > 1 && n <= LIMIT && isPrime[n];
        line += (isp ? '  ★ ' : '  · ');
        if (isp) {
            pc++;
            c1vals.push(decompose(n).c1);
        }
    }
    line += ` ${String(pc).padStart(3)}`;
    line += `  c₁=[${c1vals.join(',')}]`;
    console.log(line);
}

// ═══════════════════════════════════════════════════════════
// PARTE 5: Tabela comparativa — a hierarquia dos contadores
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 5: Hierarquia — como c₁ se encaixa em cada roda ──\n`);

console.log(`  ┌────────────────────────────────────────────────────────────────────┐`);
console.log(`  │                    RODA DE 6 (2 spokes)                           │`);
console.log(`  │                                                                    │`);
console.log(`  │  c₁=0 → spoke 1 (N ≡ 1 mod 6)     c₁=1 → MORTO (3|N)           │`);
console.log(`  │  c₁=2 → spoke 5 (N ≡ 5 mod 6)                                   │`);
console.log(`  │                                                                    │`);
console.log(`  │  c₁ É o seletor de spoke!                                         │`);
console.log(`  │  O odômetro começa em c₂ (volta = N÷6)                           │`);
console.log(`  ├────────────────────────────────────────────────────────────────────┤`);
console.log(`  │                    RODA DE 30 (8 spokes)                          │`);
console.log(`  │                                                                    │`);
console.log(`  │  c₁=0 → spokes {1, 7, 13, 19}  (todos ≡ 1 mod 6)               │`);
console.log(`  │  c₁=1 → MORTO (3|N)                                              │`);
console.log(`  │  c₁=2 → spokes {11, 17, 23, 29} (todos ≡ 5 mod 6)              │`);
console.log(`  │                                                                    │`);
console.log(`  │  c₁ divide os 8 spokes em 2 famílias de 4!                       │`);
console.log(`  │  c₂ refina: seleciona 1 de 4 spokes dentro da família.           │`);
console.log(`  │  O odômetro começa em c₃ (volta = N÷30)                          │`);
console.log(`  └────────────────────────────────────────────────────────────────────┘\n`);

// Mostrar como c₂ separa dentro de cada família
console.log(`  c₂ como seletor DENTRO de cada família c₁:\n`);

for (const c1val of [0, 2]) {
    const familySpokes = spokes30.filter(s => decompose(s).c1 === c1val);
    console.log(`  Família c₁=${c1val} (N ≡ ${c1val === 0 ? 1 : 5} mod 6):`);
    for (const sp of familySpokes) {
        const { c2 } = decompose(sp);
        console.log(`    spoke ${String(sp).padStart(2)} mod 30 → c₂=${c2}  (${sp} = 1 + ${c1val}×2 + ${c2}×6)`);
    }
    console.log();
}

// ═══════════════════════════════════════════════════════════
// PARTE 6: A revelação — contadores = coordenadas hierárquicas
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 6: Os contadores como endereço hierárquico ──\n`);

console.log(`  Um primo P tem o "endereço" (c₁, c₂, c₃, c₄, ...):`);
console.log(`  ┌──────────┬───────────────────────┬──────────────────────────────┐`);
console.log(`  │ Contador │ O que seleciona        │ Ciclo                        │`);
console.log(`  ├──────────┼───────────────────────┼──────────────────────────────┤`);
console.log(`  │ seed=1   │ Ímpar (vazio de 2)    │ 2 (par/ímpar)                │`);
console.log(`  │ c₁∈{0,2}│ Spoke mod 6           │ 3 (família 1 ou 5 mod 6)     │`);
console.log(`  │ c₂       │ Spoke mod 30          │ 5 (refina de 4→1 spoke)      │`);
console.log(`  │ c₃       │ Spoke mod 210         │ 7 (refina mod 7)             │`);
console.log(`  │ c₄       │ Spoke mod 2310        │ 11 (refina mod 11)           │`);
console.log(`  │ c₅       │ "Volta" do odômetro   │ 13                           │`);
console.log(`  └──────────┴───────────────────────┴──────────────────────────────┘\n`);

console.log(`  Na RODA DE 6:  (c₁) define o spoke → c₂ é a 1ª volta do odômetro`);
console.log(`  Na RODA DE 30: (c₁, c₂) define o spoke → c₃ é a 1ª volta\n`);

// Demonstrar: para a roda de 6, c₂ é o contador de voltas
console.log(`  RODA DE 6 — c₂ como contador de voltas:\n`);
console.log(`  ${'c₂'.padStart(4)} ${'sp1(c₁=0)'.padStart(12)} ${'P?'.padStart(3)} ${'sp5(c₁=2)'.padStart(12)} ${'P?'.padStart(3)}`);
for (let c2 = 0; c2 < 20; c2++) {
    const n1 = 1 + 0 * 2 + c2 * 6; // c₁=0
    const n5 = 1 + 2 * 2 + c2 * 6; // c₁=2
    const p1 = n1 > 1 && isPrime[n1] ? '★' : '·';
    const p5 = isPrime[n5] ? '★' : '·';
    console.log(`  ${String(c2).padStart(4)} ${String(n1).padStart(12)} ${p1.padStart(3)} ${String(n5).padStart(12)} ${p5.padStart(3)}`);
}

// Para roda de 30, c₃ é o contador de voltas
console.log(`\n  RODA DE 30 — c₃ como contador de voltas:\n`);
console.log(`  ${'c₃'.padStart(4)}  ${spokes30.map(s => `sp${s}`.padStart(5)).join('')}  #P`);
for (let c3 = 0; c3 < 15; c3++) {
    let line = `  ${String(c3).padStart(4)}  `;
    let pc = 0;
    for (const sp of spokes30) {
        const n = sp + c3 * 30;
        const isp = n > 1 && n <= LIMIT && isPrime[n];
        line += (isp ? '    ★' : '    ·');
        if (isp) pc++;
    }
    line += `  ${pc}`;
    console.log(line);
}

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(78)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(78)}\n`);
console.log(`  1. c₁ NÃO é "sempre 2" — é 0 ou 2, NUNCA 1.`);
console.log(`     c₁=1 ⟹ N ≡ 3 mod 6 ⟹ 3|N ⟹ composto. MORTO por definição.\n`);
console.log(`  2. Na RODA DE 6: c₁ É o spoke (0→spoke1, 2→spoke5).`);
console.log(`     O odômetro real começa em c₂.\n`);
console.log(`  3. Na RODA DE 30: c₁ divide os 8 spokes em 2 famílias:`);
console.log(`     c₁=0: {1,7,13,19} (≡1 mod 6), c₁=2: {11,17,23,29} (≡5 mod 6)`);
console.log(`     c₂ refina o spoke dentro da família. O odômetro começa em c₃.\n`);
console.log(`  4. HIERARQUIA GERAL: os contadores (c₁,c₂,...,cₖ) formam`);
console.log(`     o ENDEREÇO do spoke em mod P_{k+1}#. O primeiro contador`);
console.log(`     "livre" (não usado para endereçar spokes) é o odômetro.\n`);
console.log(`  5. Para a roda de P#, os contadores c₁..cₖ₋₁ endereçam`);
console.log(`     φ(P#) spokes, e cₖ é a primeira "volta" do odômetro.\n`);
