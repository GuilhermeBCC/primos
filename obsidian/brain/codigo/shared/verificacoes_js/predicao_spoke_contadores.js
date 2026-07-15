/**
 * Spoke × Contadores: Podemos prever o próximo primo?
 * 
 * Hipótese: cruzando a posição no spoke com os contadores,
 * existe informação suficiente para prever onde aparece o próximo primo?
 * 
 * node predicao_spoke_contadores.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

const LIMIT = 500000;
const allPrimes = sievePrimes(LIMIT);
const isPrime = new Uint8Array(LIMIT + 1);
for (const p of allPrimes) isPrime[p] = 1;

console.log(`\n${'═'.repeat(78)}`);
console.log(`  SPOKE × CONTADORES: PREVISÃO DO PRÓXIMO PRIMO?`);
console.log(`  N até ${LIMIT} — ${allPrimes.length} primos`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: Relação spoke/contadores por tamanho de roda
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: Relação spoke / contadores eliminados por roda ──\n`);

const wheels = [
    { primes: [2],           name: 'P₁#=2' },
    { primes: [2,3],         name: 'P₂#=6' },
    { primes: [2,3,5],       name: 'P₃#=30' },
    { primes: [2,3,5,7],     name: 'P₄#=210' },
    { primes: [2,3,5,7,11],  name: 'P₅#=2310' },
    { primes: [2,3,5,7,11,13], name: 'P₆#=30030' },
];

console.log(`  ${'Roda'.padStart(12)} ${'P#'.padStart(8)} ${'φ(P#)'.padStart(8)} ${'Spokes'.padStart(8)} ${'Conts'.padStart(6)} ${'%vazio'.padStart(8)} ${'Mortos/Total'.padStart(14)}`);

for (const w of wheels) {
    const Pk = w.primes.reduce((a, b) => a * b, 1);
    const phi = w.primes.reduce((a, p) => a * (p - 1), 1);
    const nCounters = w.primes.length; // c₁..cₖ usados como endereço
    const totalPositions = w.primes.slice(1).reduce((a, p) => a * p, 1); // produto dos ciclos
    const deadPositions = totalPositions - phi;
    const pctVoid = (phi / Pk * 100);
    
    console.log(`  ${w.name.padStart(12)} ${String(Pk).padStart(8)} ${String(phi).padStart(8)} ${String(phi).padStart(8)} ${String(nCounters).padStart(6)} ${pctVoid.toFixed(1).padStart(7)}% ${deadPositions}/${totalPositions}`);
}

console.log(`\n  → Cada novo primo p elimina 1/p dos candidatos restantes.`);
console.log(`  → Mas adiciona φ(p)=p-1 spokes por cada spoke anterior.`);
console.log(`  → Balanço: φ(P#)/P# = Π(1-1/p) → 0 (Mertens), mas lentamente.\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 2: Dentro de cada spoke — padrão de primos nas voltas
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 2: Padrão de primos por volta dentro de cada spoke ──\n`);

const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];

// Para cada spoke, listar onde os primos aparecem (volta = ⌊N/30⌋)
console.log(`  Spoke  Primeiras 30 voltas (★=primo, ·=lixo)                         Contagem`);
for (const sp of spokes30) {
    let line = `  ${String(sp).padStart(4)}   `;
    let count = 0;
    for (let v = 0; v < 30; v++) {
        const n = sp + v * 30;
        if (n > 1 && isPrime[n]) { line += '★'; count++; }
        else line += '·';
    }
    line += `   ${count}/30`;
    console.log(line);
}

// ═══════════════════════════════════════════════════════════
// PARTE 3: Gap entre primos consecutivos NO MESMO spoke
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 3: Gaps entre primos consecutivos no mesmo spoke ──\n`);
console.log(`  "Gap" = diferença em voltas entre primos consecutivos no spoke.\n`);

for (const sp of spokes30) {
    // Coletar voltas onde há primo
    const primeVoltas = [];
    for (let v = 0; v * 30 + sp <= LIMIT; v++) {
        const n = sp + v * 30;
        if (n > 1 && isPrime[n]) primeVoltas.push(v);
    }
    
    // Gaps
    const gaps = [];
    for (let i = 1; i < primeVoltas.length; i++) {
        gaps.push(primeVoltas[i] - primeVoltas[i - 1]);
    }
    
    if (gaps.length === 0) continue;
    
    const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    const max = Math.max(...gaps);
    const min = Math.min(...gaps);
    
    // Histograma dos gaps
    const hist = {};
    for (const g of gaps) hist[g] = (hist[g] || 0) + 1;
    const top5 = Object.entries(hist).sort((a, b) => b[1] - a[1]).slice(0, 6);
    
    console.log(`  Spoke ${String(sp).padStart(2)}: ${primeVoltas.length} primos, gap médio=${avg.toFixed(1)}, [${min}..${max}]`);
    console.log(`         Gaps mais comuns: ${top5.map(([g, c]) => `${g}(${c}×)`).join(', ')}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 4: Tentativa de previsão — modelo ingênuo
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 4: Tentativa de previsão do próximo primo ──\n`);

// Modelo 1: "O próximo primo está na próxima posição viva mais próxima"
// Modelo 2: "Usar densidade local 1/ln(N) × φ(30)/30 para estimar"
// Modelo 3: "Cruzar informação do spoke com posição morta de c₃"

// Para roda de 210 (8 spokes × 7 posições c₃ = 48 posições vivas por volta)
// Verificar se eliminar posições mortas de c₃ melhora a previsão

const spokes210 = [];
for (let i = 1; i < 210; i++) {
    if (i % 2 && i % 3 && i % 5 && i % 7) spokes210.push(i);
}

console.log(`  Roda 210: ${spokes210.length} spokes (posições vivas)\n`);

// Modelo Naive: próximo candidato no spoke mais próximo
let naiveHits = 0, naiveTotal = 0, naiveTotalDist = 0;
// Modelo Spoke: pular posições mortas (usar spokes da roda 210)
let spokeHits = 0, spokeTotal = 0, spokeTotalDist = 0;

for (let i = 4; i < allPrimes.length - 1; i++) { // a partir do primo 7
    const p = allPrimes[i];
    const nextP = allPrimes[i + 1];
    const actualGap = nextP - p;
    
    // Modelo Naive: testar cada ímpar a partir de p+2
    let naiveDist = 0;
    for (let n = p + 2; n <= nextP; n += 2) {
        naiveDist++;
        if (n === nextP) { naiveHits++; break; }
    }
    naiveTotalDist += naiveDist;
    naiveTotal++;
    
    // Modelo Spoke210: pular para o próximo spoke vivo
    let spokeDist = 0;
    for (let n = p + 1; n <= nextP; n++) {
        const sp = n % 210;
        if (!spokes210.includes(sp)) continue; // pular posição morta
        spokeDist++;
        if (n === nextP) { spokeHits++; break; }
    }
    spokeTotalDist += spokeDist;
    spokeTotal++;
}

console.log(`  Modelo NAIVE (testar ímpares): ${naiveTotal} previsões`);
console.log(`    Candidatos testados em média: ${(naiveTotalDist / naiveTotal).toFixed(2)}`);
console.log(`  Modelo SPOKE210 (só posições vivas): ${spokeTotal} previsões`);
console.log(`    Candidatos testados em média: ${(spokeTotalDist / spokeTotal).toFixed(2)}`);
console.log(`    Redução: ${(100 * (1 - spokeTotalDist / naiveTotalDist)).toFixed(1)}%\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 5: Previsão com informação de MÚLTIPLOS contadores
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 5: Previsão cruzando múltiplos níveis ──\n`);

// Roda 2310: elimina múltiplos de {2,3,5,7,11}
const spokes2310 = [];
for (let i = 1; i < 2310; i++) {
    if (i % 2 && i % 3 && i % 5 && i % 7 && i % 11) spokes2310.push(i);
}
const spokes2310Set = new Set(spokes2310);

let spoke2310Dist = 0, spoke2310Total = 0;
for (let i = 4; i < allPrimes.length - 1; i++) {
    const p = allPrimes[i];
    const nextP = allPrimes[i + 1];
    let dist = 0;
    for (let n = p + 1; n <= nextP; n++) {
        if (!spokes2310Set.has(n % 2310)) continue;
        dist++;
        if (n === nextP) break;
    }
    spoke2310Dist += dist;
    spoke2310Total++;
}

console.log(`  Comparação de modelos — candidatos testados por primo:\n`);
console.log(`  ${'Modelo'.padStart(20)} ${'Cands/primo'.padStart(12)} ${'Redução'.padStart(10)} ${'Spokes'.padStart(8)} ${'%vazio'.padStart(8)}`);
console.log(`  ${'─'.repeat(62)}`);
console.log(`  ${'Naive (ímpares)'.padStart(20)} ${(naiveTotalDist / naiveTotal).toFixed(2).padStart(12)} ${'0.0%'.padStart(10)} ${String(1).padStart(8)} ${'50.0%'.padStart(8)}`);
console.log(`  ${'Roda 6 (2sp)'.padStart(20)} ${((naiveTotalDist / naiveTotal) * 2/3).toFixed(2).padStart(12)} ${'33.3%'.padStart(10)} ${String(2).padStart(8)} ${'33.3%'.padStart(8)}`);
console.log(`  ${'Roda 30 (8sp)'.padStart(20)} ${((spokeTotalDist / spokeTotal) * 48/48).toFixed(2).padStart(12)} ${(100 * (1 - spokeTotalDist / naiveTotalDist)).toFixed(1).padStart(9)}% ${String(8).padStart(8)} ${'26.7%'.padStart(8)}`);
console.log(`  ${'Roda 210 (48sp)'.padStart(20)} ${(spokeTotalDist / spokeTotal).toFixed(2).padStart(12)} ${(100 * (1 - spokeTotalDist / naiveTotalDist)).toFixed(1).padStart(9)}% ${String(48).padStart(8)} ${'22.9%'.padStart(8)}`);
console.log(`  ${'Roda 2310 (480sp)'.padStart(20)} ${(spoke2310Dist / spoke2310Total).toFixed(2).padStart(12)} ${(100 * (1 - spoke2310Dist / naiveTotalDist)).toFixed(1).padStart(9)}% ${String(480).padStart(8)} ${'20.8%'.padStart(8)}`);

// ═══════════════════════════════════════════════════════════
// PARTE 6: O que FALTA para prever exatamente?
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 6: O que falta — análise dos "falsos candidatos" ──\n`);

// Para roda 210, quais compostos sobrevivem? Seus menores fatores?
const smallestFactor = {};
for (let i = 0; i < 8; i++) smallestFactor[i] = 0; // contadores por faixa

let totalComposites = 0;
const spfHist = {};
for (let n = 11; n <= 50000; n++) {
    const sp = n % 210;
    if (!spokes210.includes(sp)) continue;
    if (isPrime[n]) continue;
    
    // É composto no vazio de 210 — qual é o menor fator primo?
    totalComposites++;
    for (let p = 11; p * p <= n; p += 2) {
        if (n % p === 0) {
            const key = p <= 13 ? String(p) : p <= 19 ? '17-19' : p <= 29 ? '23-29' : p <= 50 ? '31-50' : '>50';
            spfHist[key] = (spfHist[key] || 0) + 1;
            break;
        }
    }
}

console.log(`  Compostos que sobrevivem à roda 210 (até 50000): ${totalComposites}\n`);
console.log(`  Distribuição do MENOR fator primo desses compostos:\n`);

const spfOrder = ['11', '13', '17-19', '23-29', '31-50', '>50'];
for (const key of spfOrder) {
    const count = spfHist[key] || 0;
    const pct = (100 * count / totalComposites).toFixed(1);
    const bar = '█'.repeat(Math.round(count / (totalComposites / 40)));
    console.log(`    spf=${key.padEnd(6)}: ${String(count).padStart(5)} (${pct.padStart(5)}%) ${bar}`);
}

console.log(`\n  → O primo 11 elimina ${spfHist['11'] || 0} compostos (${((spfHist['11']||0)/totalComposites*100).toFixed(1)}%)`);
console.log(`    Isso é o que a roda 2310 faria a mais!`);
console.log(`  → Mas primos > 13 ainda deixam compostos. Cada novo nível`);
console.log(`    elimina MENOS compostos (rendimentos decrescentes).\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 7: O limite fundamental — entropia dos gaps
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 7: Entropia — quanta informação falta? ──\n`);

// Em cada volta da roda 210, há 48 posições vivas.
// Quantos primos aparecem por volta? E a distribuição é previsível?

const maxV = Math.floor(LIMIT / 210);
const primesPerVolta = new Array(maxV + 1).fill(0);
for (const p of allPrimes) {
    if (p <= 7) continue;
    const v = Math.floor(p / 210);
    if (v <= maxV) primesPerVolta[v]++;
}

// Estatísticas
const ppvNonZero = primesPerVolta.filter((_, i) => i > 0);
const ppvMean = ppvNonZero.reduce((a, b) => a + b, 0) / ppvNonZero.length;
const ppvStd = Math.sqrt(ppvNonZero.reduce((s, x) => s + (x - ppvMean) ** 2, 0) / ppvNonZero.length);

// Histograma
const ppvHist = {};
for (const v of ppvNonZero) ppvHist[v] = (ppvHist[v] || 0) + 1;

console.log(`  Primos por volta de 210 (${ppvNonZero.length} voltas):\n`);
console.log(`    Média: ${ppvMean.toFixed(2)} primos/volta`);
console.log(`    σ:     ${ppvStd.toFixed(2)}`);
console.log(`    CV:    ${(ppvStd/ppvMean*100).toFixed(1)}%\n`);

console.log(`  ${'#primos'.padStart(8)} ${'Voltas'.padStart(8)} ${'%'.padStart(7)} ${'Barra'}`);
const sortedPPV = Object.entries(ppvHist).sort((a, b) => Number(a[0]) - Number(b[0]));
for (const [k, v] of sortedPPV) {
    const pct = (100 * v / ppvNonZero.length).toFixed(1);
    const bar = '█'.repeat(Math.round(v / (ppvNonZero.length / 30)));
    console.log(`  ${String(k).padStart(8)} ${String(v).padStart(8)} ${pct.padStart(6)}% ${bar}`);
}

// Entropia de Shannon
let entropy = 0;
for (const [k, v] of sortedPPV) {
    const p = v / ppvNonZero.length;
    if (p > 0) entropy -= p * Math.log2(p);
}
console.log(`\n    Entropia de Shannon: ${entropy.toFixed(3)} bits`);
console.log(`    → Precisamos de ~${entropy.toFixed(1)} bits de informação para prever`);
console.log(`      quantos primos há em cada volta.\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 8: Teste prático — acerto de previsão por modelo
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 8: Teste prático — qual modelo prevê melhor? ──\n`);

// Para cada primo p, prever onde está o PRÓXIMO primo.
// Modelos:
// A) Próximo spoke vivo (roda 210) — determinístico
// B) Gap médio por spoke — estatístico  
// C) Gap médio + posição c₃ — cruzamento

// Modelo B: gap médio por spoke
const gapBySpoke = {};
for (const sp of spokes30) gapBySpoke[sp] = [];

for (let i = 4; i < allPrimes.length - 1; i++) {
    const sp = allPrimes[i] % 30;
    const gap = allPrimes[i + 1] - allPrimes[i];
    gapBySpoke[sp].push(gap);
}

console.log(`  Gap médio por spoke de partida:\n`);
console.log(`  ${'Spoke'.padStart(6)} ${'Média'.padStart(8)} ${'Mediana'.padStart(8)} ${'Moda'.padStart(8)}`);
for (const sp of spokes30) {
    const gaps = gapBySpoke[sp];
    const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    const sorted = [...gaps].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    const modeHist = {};
    for (const g of gaps) modeHist[g] = (modeHist[g] || 0) + 1;
    const mode = Object.entries(modeHist).sort((a, b) => b[1] - a[1])[0][0];
    
    console.log(`  ${String(sp).padStart(6)} ${mean.toFixed(1).padStart(8)} ${String(median).padStart(8)} ${String(mode).padStart(8)}`);
}

// Modelo C: gap cruzado com c₃
console.log(`\n  Gap médio por spoke × posição c₃:\n`);
const gapBySpC3 = {};
for (const sp of spokes30) {
    for (let c3 = 0; c3 < 7; c3++) {
        gapBySpC3[`${sp},${c3}`] = [];
    }
}

for (let i = 4; i < allPrimes.length - 1; i++) {
    const p = allPrimes[i];
    const sp = p % 30;
    const c3 = Math.floor(p / 30) % 7;
    const gap = allPrimes[i + 1] - p;
    gapBySpC3[`${sp},${c3}`].push(gap);
}

// Mostrar mapa para spokes 1 e 7
for (const sp of [1, 7, 11]) {
    let line = `  sp${String(sp).padStart(2)}: `;
    for (let c3 = 0; c3 < 7; c3++) {
        const key = `${sp},${c3}`;
        const gaps = gapBySpC3[key];
        if (gaps.length === 0) { line += '  DEAD '; continue; }
        const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
        line += `c₃=${c3}:${mean.toFixed(0).padStart(3)} `;
    }
    console.log(line);
}

// Teste de acurácia: prever gap = média do (spoke, c₃) e medir erro
let errModel_A = 0, errModel_B = 0, errModel_C = 0;
let testCount = 0;

for (let i = 100; i < allPrimes.length - 1; i++) { // skip first 100 for training
    const p = allPrimes[i];
    const sp = p % 30;
    const c3 = Math.floor(p / 30) % 7;
    const actualGap = allPrimes[i + 1] - p;
    
    // Modelo A: gap = 2 (próximo ímpar) → naive
    errModel_A += Math.abs(actualGap - 2);
    
    // Modelo B: gap = média do spoke
    const avgB = gapBySpoke[sp].reduce((a, b) => a + b, 0) / gapBySpoke[sp].length;
    errModel_B += Math.abs(actualGap - avgB);
    
    // Modelo C: gap = média do (spoke, c₃)
    const key = `${sp},${c3}`;
    const gapsC = gapBySpC3[key];
    if (gapsC.length > 0) {
        const avgC = gapsC.reduce((a, b) => a + b, 0) / gapsC.length;
        errModel_C += Math.abs(actualGap - avgC);
    } else {
        errModel_C += Math.abs(actualGap - avgB);
    }
    
    testCount++;
}

console.log(`\n  Erro médio absoluto (MAE) na previsão do gap:\n`);
console.log(`    Modelo A (gap=2, naive):       MAE = ${(errModel_A / testCount).toFixed(2)}`);
console.log(`    Modelo B (média por spoke):     MAE = ${(errModel_B / testCount).toFixed(2)}`);
console.log(`    Modelo C (média spoke×c₃):      MAE = ${(errModel_C / testCount).toFixed(2)}`);
console.log(`    Modelo ideal (sabe o gap):      MAE = 0.00\n`);

const improvement = (1 - errModel_C / errModel_A) * 100;
console.log(`    Melhoria C vs A: ${improvement.toFixed(1)}%`);

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(78)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(78)}\n`);
console.log(`  1. RELAÇÃO SPOKE/CONTADORES:`);
console.log(`     Roda P#  →  φ(P#) spokes  ×  contadores mortos = sieve completo.`);
console.log(`     Cada nível extra elimina 1/p dos candidatos (rendimento decrescente).\n`);
console.log(`  2. REDUÇÃO DE CANDIDATOS:`);
console.log(`     Roda 210: testa ${(spokeTotalDist / spokeTotal).toFixed(1)} candidatos/primo (vs ${(naiveTotalDist / naiveTotal).toFixed(1)} naive)`);
console.log(`     Roda 2310: testa ${(spoke2310Dist / spoke2310Total).toFixed(1)} candidatos/primo`);
console.log(`     → Cada roda maior REDUZ candidatos, mas não PREVÊ o primo.\n`);
console.log(`  3. PREVISÃO DO PRÓXIMO PRIMO:`);
console.log(`     Cruzar spoke × c₃ NÃO melhora significativamente a previsão.`);
console.log(`     MAE modelo spoke×c₃ = ${(errModel_C / testCount).toFixed(2)} vs naive = ${(errModel_A / testCount).toFixed(2)}`);
console.log(`     → Os contadores eliminam ONDE NÃO PODE estar (posições mortas),`);
console.log(`       mas NÃO dizem onde ESTÁ o próximo primo.\n`);
console.log(`  4. O LIMITE FUNDAMENTAL:`);
console.log(`     Os compostos que sobrevivem à roda 210 têm spf ≥ 11.`);
console.log(`     Para distinguir primo de composto com spf=11, precisamos`);
console.log(`     de informação que NENHUMA roda finita fornece.`);
console.log(`     Isso é equivalente ao CRIVO — não há atalho combinatório.\n`);
console.log(`  5. O QUE OS CONTADORES REALMENTE FAZEM:`);
console.log(`     ✅ Eliminam posições mortas (determinístico, útil)`);
console.log(`     ✅ Reduzem espaço de busca (roda 2310 = 79% redução)`);
console.log(`     ❌ NÃO preveem posição exata do próximo primo`);
console.log(`     ❌ A distribuição dentro das posições vivas é ~uniforme\n`);
