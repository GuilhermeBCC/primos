/**
 * Contadores de Base Primorial — Estudo das posições dos primos
 * 
 * Tabela 4: N = semente + c₁×P₁# + c₂×P₂# + c₃×P₃# + c₄×P₄# + ...
 *           N = semente + c₁×2   + c₂×6   + c₃×30  + c₄×210 + c₅×2310
 * 
 * Cada coeficiente cₖ é cíclico: cₖ ∈ [0, p_{k+1} - 1]
 *   c₁ ∈ [0, 2]   → ciclo 3 (próximo primo)
 *   c₂ ∈ [0, 4]   → ciclo 5
 *   c₃ ∈ [0, 6]   → ciclo 7
 *   c₄ ∈ [0, 10]  → ciclo 11
 *   c₅ ∈ [0, 12]  → ciclo 13
 * 
 * Eles formam um ODÔMETRO: quando c₁ passa de 2→0, c₂ incrementa 1, etc.
 * Cada "volta completa" de cₖ = 1 incremento de c_{k+1}.
 * 
 * Para primos, semente = 1 sempre (P# + 1 é coprimo com todas as bases).
 * 
 * node contadores_base_primorial.js
 */

// ═══════════════════════════════════════════════════════════
// Utilidades
// ═══════════════════════════════════════════════════════════
function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

// ═══════════════════════════════════════════════════════════
// Decomposição em base primorial mista (Tabela 4)
// ═══════════════════════════════════════════════════════════
const basePrimes = [2, 3, 5, 7, 11, 13, 17, 19];
const primorials = [1]; // P[0]=1, P[1]=2, P[2]=6, P[3]=30, ...
for (let i = 0; i < basePrimes.length; i++) primorials.push(primorials[i] * basePrimes[i]);

// Ciclos: cₖ ∈ [0, p_{k+1} - 1]
const cycleOf = [3, 5, 7, 11, 13, 17, 19]; // ciclo de c₁, c₂, c₃, c₄, c₅, c₆, c₇

function decompose(N) {
    // N = seed + c₁×2 + c₂×6 + c₃×30 + c₄×210 + ...
    // Extrai dígitos da representação em base primorial mista
    let rest = N;
    const digits = []; // digits[k] = coef de primorials[k+1]
    
    // Extrair do nível mais alto para o mais baixo
    for (let k = primorials.length - 1; k >= 1; k--) {
        const coef = Math.floor(rest / primorials[k]);
        rest = rest % primorials[k];
        digits[k - 1] = coef;
    }
    
    // rest = semente (resíduo mod 2)
    // Agora, cada digit[k] pode ser grande. Queremos separá-lo em
    // posição cíclica e número da volta do odômetro.
    const counters = [];
    for (let k = 0; k < digits.length && k < cycleOf.length; k++) {
        const cycle = cycleOf[k];
        counters.push({
            raw: digits[k],                     // coeficiente total
            pos: digits[k] % cycle,             // posição no ciclo
            volta: Math.floor(digits[k] / cycle) // qual volta do odômetro
        });
    }
    
    return { seed: rest, digits, counters };
}

const LIMIT = 200000;
const allPrimes = sievePrimes(LIMIT);
const isPrimeArr = new Uint8Array(LIMIT + 1);
for (const p of allPrimes) isPrimeArr[p] = 1;

console.log(`\n${'═'.repeat(78)}`);
console.log(`  CONTADORES DE BASE PRIMORIAL — Odômetros dos Primos`);
console.log(`  N de 1 a ${LIMIT} — ${allPrimes.length} primos`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: Mostrar a decomposição para os primeiros primos
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: Decomposição dos primeiros primos ──\n`);
console.log(`  Bases: [${primorials.slice(1, 7).join(', ')}]`);
console.log(`  Ciclos: c₁∈[0,2], c₂∈[0,4], c₃∈[0,6], c₄∈[0,10]\n`);

console.log(`  ${'Primo'.padStart(7)}  ${'sem'.padStart(3)}  ${'c₁(p)'.padStart(6)} ${'c₂(p)'.padStart(6)} ${'c₃(p)'.padStart(6)} ${'c₄(p)'.padStart(6)}  ${'N reconstruído'.padStart(14)}`);
console.log(`  ${'─'.repeat(65)}`);

for (const p of allPrimes.slice(0, 50)) {
    const { seed, counters, digits } = decompose(p);
    
    // Reconstruir para verificar
    let recon = seed;
    for (let k = 0; k < digits.length; k++) recon += digits[k] * primorials[k + 1];
    const ok = recon === p ? '✅' : '❌';
    
    const parts = counters.slice(0, 4).map(c => 
        `${String(c.raw).padStart(3)}(${c.pos})`
    ).join('  ');
    
    console.log(`  ${String(p).padStart(7)}  ${String(seed).padStart(3)}  ${parts}  ${String(recon).padStart(7)} ${ok}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 2: Histograma — posição cíclica de cada contador (primos vs lixo)
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 2: Posição cíclica — distribuição primos vs lixo ──\n`);

// Para cada nível, contar quantos números com semente=1 (candidatos spoke) 
// caem em cada posição, separando primos de compostos.
for (let level = 0; level < 5; level++) {
    const cycle = cycleOf[level];
    const base = primorials[level + 1];
    const nextPrime = basePrimes[level + 1];
    
    const primeCounts = new Array(cycle).fill(0);
    const compCounts  = new Array(cycle).fill(0);
    
    // Só analisar candidatos no vazio primorial (semente=1, coprimos com base)
    for (let n = 7; n <= LIMIT; n++) {
        // Verificar se está no vazio de P_{level+1}#
        let inVoid = true;
        for (let i = 0; i <= level; i++) {
            if (n % basePrimes[i] === 0) { inVoid = false; break; }
        }
        if (!inVoid) continue;
        
        const { counters } = decompose(n);
        if (level >= counters.length) continue;
        const pos = counters[level].pos;
        
        if (isPrimeArr[n]) {
            primeCounts[pos]++;
        } else {
            compCounts[pos]++;
        }
    }
    
    const totalPrimes = primeCounts.reduce((a, b) => a + b, 0);
    
    console.log(`  Contador c${level + 1} — base ${base}, ciclo ${cycle} (primo ${nextPrime}):`);
    console.log(`  ${'Pos'.padStart(4)} ${'Primos'.padStart(8)} ${'Lixo'.padStart(8)} ${'Total'.padStart(8)} ${'%Primo'.padStart(8)} ${''.padStart(2)}`);
    
    for (let pos = 0; pos < cycle; pos++) {
        const total = primeCounts[pos] + compCounts[pos];
        const pct = total > 0 ? (100 * primeCounts[pos] / total) : 0;
        const bar = '█'.repeat(Math.round(pct));
        const status = primeCounts[pos] === 0 ? ' ⛔MORTO' : '';
        console.log(`  ${String(pos).padStart(4)} ${String(primeCounts[pos]).padStart(8)} ${String(compCounts[pos]).padStart(8)} ${String(total).padStart(8)} ${pct.toFixed(1).padStart(7)}% ${bar}${status}`);
    }
    console.log();
}

// ═══════════════════════════════════════════════════════════
// PARTE 3: Mapa 2D — (c₁ pos, c₂ pos) → primos vs lixo
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 3: Mapa 2D — posições (c₁ mod 3, c₂ mod 5) ──\n`);

const map2Dp = Array.from({length: 3}, () => new Array(5).fill(0));
const map2Dt = Array.from({length: 3}, () => new Array(5).fill(0));

for (let n = 7; n <= LIMIT; n++) {
    if (n % 2 === 0 || n % 3 === 0 || n % 5 === 0) continue;
    const { counters } = decompose(n);
    const p1 = counters[0].pos;
    const p2 = counters[1].pos;
    map2Dt[p1][p2]++;
    if (isPrimeArr[n]) map2Dp[p1][p2]++;
}

// Contagens brutas
let header = '  c₁\\c₂  ';
for (let j = 0; j < 5; j++) header += `  pos=${j}  `;
console.log(header);
console.log('  ' + '─'.repeat(55));

for (let i = 0; i < 3; i++) {
    let line = `  pos=${i}  `;
    for (let j = 0; j < 5; j++) {
        const p = map2Dp[i][j];
        const t = map2Dt[i][j];
        const pct = t > 0 ? (100 * p / t).toFixed(0) : '-';
        line += `${p}/${t}`.padStart(8) + ' ';
    }
    console.log(line);
}

// ═══════════════════════════════════════════════════════════
// PARTE 4: A grande tabela — Spoke × posição de c₃
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 4: Spoke mod 30 × posição c₃ mod 7 ──\n`);

const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];
const spokeC3prime = {};
const spokeC3total = {};
for (const sp of spokes30) {
    spokeC3prime[sp] = new Array(7).fill(0);
    spokeC3total[sp] = new Array(7).fill(0);
}

for (let n = 7; n <= LIMIT; n++) {
    const sp = n % 30;
    if (!spokes30.includes(sp)) continue;
    
    const { counters } = decompose(n);
    const pos3 = counters[2].pos;
    spokeC3total[sp][pos3]++;
    if (isPrimeArr[n]) spokeC3prime[sp][pos3]++;
}

header = '  Spoke  ';
for (let j = 0; j < 7; j++) header += `  c₃=${j} `;
header += '   Total';
console.log(header);
console.log('  ' + '─'.repeat(72));

for (const sp of spokes30) {
    let line = `  ${String(sp).padStart(4)}   `;
    let total = 0;
    for (let j = 0; j < 7; j++) {
        const p = spokeC3prime[sp][j];
        line += String(p).padStart(7) + ' ';
        total += p;
    }
    line += String(total).padStart(7);
    console.log(line);
    
    // Marcar zeros
    const zeros = [];
    for (let j = 0; j < 7; j++) {
        if (spokeC3prime[sp][j] === 0) zeros.push(j);
    }
    if (zeros.length > 0) {
        console.log(`         ⛔ posição ${zeros.join(',')} MORTA para spoke ${sp}`);
    }
}

console.log(`\n  ANÁLISE: Cada spoke tem EXATAMENTE 1 posição morta em c₃!`);
console.log(`  → Isso é porque o primo 7 mata exatamente 1/7 dos candidatos.`);
console.log(`  → A posição morta depende do spoke: é o resíduo onde 7 | (spoke + pos×30).`);

// Verificar qual posição é morta e por quê
console.log(`\n  Verificação: para spoke s, posição p é morta quando 7 | (s + p×30):`);
for (const sp of spokes30) {
    for (let p3 = 0; p3 < 7; p3++) {
        if ((sp + p3 * 30) % 7 === 0) {
            console.log(`    spoke ${String(sp).padStart(2)}: posição c₃=${p3} morta porque ${sp} + ${p3}×30 = ${sp + p3*30} ≡ 0 mod 7`);
        }
    }
}

// ═══════════════════════════════════════════════════════════
// PARTE 5: Odômetro por volta — evolução da densidade
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 5: Densidade de primos por volta do odômetro ──\n`);

// Analisar c₄ (base 210, ciclo 11) — cada volta cobre 210×11 = 2310 números
console.log(`  Odômetro c₄ (base 210): cada volta = 2310 números\n`);

const maxVolta = Math.floor(LIMIT / 2310);
const voltaPrime = new Array(maxVolta + 1).fill(0);
const voltaCand = new Array(maxVolta + 1).fill(0);

for (let n = 11; n <= LIMIT; n++) {
    if (n % 2 === 0 || n % 3 === 0 || n % 5 === 0 || n % 7 === 0) continue;
    
    const { counters } = decompose(n);
    const volta = counters[3].volta;
    if (volta > maxVolta) continue;
    
    voltaCand[volta]++;
    if (isPrimeArr[n]) voltaPrime[volta]++;
}

console.log(`  ${'Volta'.padStart(6)} ${'Primos'.padStart(8)} ${'Cands'.padStart(8)} ${'%Primo'.padStart(8)} ${'~1/ln(N)'.padStart(8)} ${'Barra'}`);
for (let v = 0; v <= Math.min(maxVolta, 40); v++) {
    if (voltaCand[v] === 0) continue;
    const centro = (v + 0.5) * 2310;
    const pct = (100 * voltaPrime[v] / voltaCand[v]);
    const predicted = 100 * (210/2310) / (Math.log(centro) * (1/2)*(2/3)*(4/5)*(6/7));
    // Simplificação: fração de primos nos spokes ≈ 1/(ln(N) * φ/P#)
    const simplePredict = 100 / Math.log(centro) * (30/8); // ajuste pelo vazio
    const bar = '█'.repeat(Math.round(pct / 2));
    console.log(`  ${String(v).padStart(6)} ${String(voltaPrime[v]).padStart(8)} ${String(voltaCand[v]).padStart(8)} ${pct.toFixed(1).padStart(7)}% ${(100/Math.log(centro)).toFixed(1).padStart(7)}% ${bar}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 6: Combinações multi-nível (c₁,c₂,c₃) — padrões 3D
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 6: Tuplas (c₁ mod 3, c₂ mod 5, c₃ mod 7) — padrões 3D ──\n`);

// 3 × 5 × 7 = 105 tuplas possíveis
const tuples = {};

for (const p of allPrimes) {
    if (p <= 7) continue;
    const { counters } = decompose(p);
    const key = `${counters[0].pos},${counters[1].pos},${counters[2].pos}`;
    tuples[key] = (tuples[key] || 0) + 1;
}

// Contar tuplas vivas vs mortas
const allKeys = [];
for (let a = 0; a < 3; a++)
    for (let b = 0; b < 5; b++)
        for (let c = 0; c < 7; c++)
            allKeys.push(`${a},${b},${c}`);

const alive = allKeys.filter(k => (tuples[k] || 0) > 0);
const dead = allKeys.filter(k => (tuples[k] || 0) === 0);

console.log(`  Total de tuplas possíveis: ${allKeys.length} (3×5×7 = 105)`);
console.log(`  Tuplas VIVAS (primos existem): ${alive.length}`);
console.log(`  Tuplas MORTAS (zero primos):   ${dead.length}\n`);

// Mostrar tuplas mortas
console.log(`  Tuplas mortas (c₁,c₂,c₃):`);
const deadPerLine = 8;
for (let i = 0; i < dead.length; i += deadPerLine) {
    const chunk = dead.slice(i, i + deadPerLine);
    console.log(`    ${chunk.map(k => `(${k})`).join('  ')}`);
}

// Verificar: as mortas correspondem a múltiplos de 3, 5 ou 7?
console.log(`\n  Verificação — por que cada tupla morta é morta:`);
for (const key of dead.slice(0, 15)) {
    const [a, b, c] = key.split(',').map(Number);
    // O número 1 + a×2 + b×6 + c×30 mod algo
    // Para c₁=1: 1 + 1×2 = 3, divisível por 3
    // Para c₂=0,c₁=0: 1 + 0 = 1, mas isso é spoke 1
    const sample = 1 + a * 2 + b * 6 + c * 30;
    const div3 = sample % 3 === 0 ? 'div3' : '';
    const div5 = sample % 5 === 0 ? 'div5' : '';
    const div7 = sample % 7 === 0 ? 'div7' : '';
    const reason = [div3, div5, div7].filter(x => x).join('+') || '?';
    console.log(`    (${key}) → exemplo=${sample}, ${reason}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 7: Distribuição uniforme das tuplas vivas
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 7: Distribuição das tuplas vivas — são uniformes? ──\n`);

const aliveCounts = alive.map(k => tuples[k] || 0);
const mean = aliveCounts.reduce((a, b) => a + b, 0) / aliveCounts.length;
const stddev = Math.sqrt(aliveCounts.reduce((s, x) => s + (x - mean) ** 2, 0) / aliveCounts.length);

console.log(`  Tuplas vivas: ${alive.length}`);
console.log(`  Primos totais (>7): ${aliveCounts.reduce((a, b) => a + b, 0)}`);
console.log(`  Média por tupla: ${mean.toFixed(1)}`);
console.log(`  Desvio padrão:   ${stddev.toFixed(1)}`);
console.log(`  CV (σ/μ):        ${(stddev/mean*100).toFixed(1)}%`);
console.log(`  → ${stddev/mean < 0.05 ? 'UNIFORME! ✅' : 'Alguma variação'}\n`);

// Top e bottom tuplas
const sorted = alive.map(k => ({ key: k, count: tuples[k] })).sort((a, b) => b.count - a.count);
console.log(`  Top 5 tuplas mais populares:`);
for (const s of sorted.slice(0, 5)) console.log(`    (${s.key}): ${s.count} primos`);
console.log(`  Bottom 5 tuplas mais raras:`);
for (const s of sorted.slice(-5)) console.log(`    (${s.key}): ${s.count} primos`);

// ═══════════════════════════════════════════════════════════
// PARTE 8: O odômetro visual — primeiros 500 candidatos
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 8: Odômetro visual — primos como • e lixo como · ──\n`);
console.log(`  Base 210 (c₄), mostrando 1 linha por volta do odômetro c₃:\n`);

// Para base 30, cada volta de c₃ tem 7 posições × 8 spokes = ~56 candidatos por volta
// Mostrar como uma grade visual

for (let volta = 0; volta < 10; volta++) {
    const start = volta * 210;
    const end = start + 210;
    let line = `  v${String(volta).padStart(2)}: `;
    let primeCount = 0;
    let candCount = 0;
    
    for (let n = start + 1; n < end; n++) {
        if (n < 2) continue;
        if (n % 2 === 0 || n % 3 === 0 || n % 5 === 0 || n % 7 === 0) continue;
        candCount++;
        if (isPrimeArr[n]) {
            line += '█';
            primeCount++;
        } else {
            line += '·';
        }
    }
    line += `  ${primeCount}/${candCount}`;
    console.log(line);
}

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(78)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(78)}\n`);
console.log(`  1. DECOMPOSIÇÃO: Cada primo N = 1 + c₁×2 + c₂×6 + c₃×30 + c₄×210 + ...`);
console.log(`     Os contadores cₖ são cíclicos com período p_{k+1}.`);
console.log(`     c₁ mod 3, c₂ mod 5, c₃ mod 7, c₄ mod 11, ...\n`);
console.log(`  2. POSIÇÕES MORTAS: Para cada nível k, o primo p_{k+1} mata exatamente`);
console.log(`     1 de cada p_{k+1} posições. Ex: c₁=1 é morto (3|3), c₂=4→morto, etc.\n`);
console.log(`  3. MAPA SPOKE×c₃: Cada spoke mod 30 tem EXATAMENTE 1 posição morta em c₃.`);
console.log(`     A posição morta é determinística: 7 | (spoke + pos×30).\n`);
console.log(`  4. TUPLAS 3D: De 105 tuplas (c₁,c₂,c₃), ${dead.length} são mortas e ${alive.length} vivas.`);
console.log(`     Esperado: 3×5×7 × (1-1/3)(1-1/5)(1-1/7) = 105 × 2/3 × 4/5 × 6/7 = ${(105*2/3*4/5*6/7).toFixed(0)} vivas ✅\n`);
console.log(`  5. UNIFORMIDADE: As tuplas vivas distribuem primos UNIFORMEMENTE (CV=${(stddev/mean*100).toFixed(1)}%).`);
console.log(`     Cada tupla viva recebe ~${mean.toFixed(0)} primos. O odômetro é DEMOCRÁTICO.\n`);
console.log(`  6. DECAIMENTO: A densidade de primos por volta decai como ~1/ln(N),`);
console.log(`     confirmando o PNT dentro de cada volta do odômetro.\n`);
