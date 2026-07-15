/**
 * analise_crt_vs_v7.js
 * 
 * Pergunta: O CRT potencializa o V7 ou justifica um novo algoritmo?
 * 
 * Análise: Onde o V7 gasta tempo? O CRT ajuda nesse gargalo?
 */

'use strict';

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  ANÁLISE: CRT + V7 vs Novo Algoritmo                       █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

// ============================================================================
// ANATOMIA DO V7: Onde gasta tempo?
// ============================================================================

console.log('═'.repeat(65));
console.log('  1. ANATOMIA DO V7 (Bucket Sieve)');
console.log('═'.repeat(65));
console.log();
console.log('  O V7 tem 3 fases por segmento de 32KB:');
console.log();
console.log('  Fase 1: TILE (primos ≤ 17017 = LCM{7,11,13,17})');
console.log('    → Cópia de tile pré-computado: ~1 memcpy (32KB)');
console.log('    → Custo: ZERO aritmética, puro cache copy');
console.log('    → Cobre: primos ≤ 17 (4 primos)');
console.log();
console.log('  Fase 2: TRACTOR (primos 19..√segment)');
console.log('    → Loop: seg[k>>6] |= 1ULL<<(k&63), k += p');
console.log('    → "Pequenos intrusos": muitas marcações por segmento');
console.log('    → Custo: O(segment/p) por primo, ~1 cache miss/primo');
console.log();
console.log('  Fase 3: BUCKET (primos > √segment)');
console.log('    → Primos grandes: ≤1 hit por segmento');
console.log('    → Bucket pré-sorted: percorrer lista de hits');
console.log('    → Custo: O(1) por primo, mas muitos primos');
console.log();

// Distribuição do trabalho para diferentes escalas
const scales = [
    { N: 1e11, label: '100B', segSize: 32768, wheelSize: 210 },
    { N: 2e11, label: '200B', segSize: 32768, wheelSize: 210 },
    { N: 1e12, label: '1T', segSize: 32768, wheelSize: 210 },
];

console.log('  Distribuição do trabalho por escala:');
console.log();
console.log('  Escala | Tile (≤17) | Tractor (19..√seg) | Bucket (>√seg) | Total primos');
console.log('  ───────|────────────|────────────────────|────────────────|─────────────');

for (const s of scales) {
    const sqrtN = Math.floor(Math.sqrt(s.N));
    const sqrtSeg = Math.floor(Math.sqrt(s.segSize * s.wheelSize));
    
    // Primos por fase (aproximações via PNT)
    const tilePrimes = 4; // {7, 11, 13, 17}
    const tractorPrimes = Math.round(sqrtSeg / Math.log(sqrtSeg)) - 7; // π(√seg) - π(17)
    const bucketPrimes = Math.round(sqrtN / Math.log(sqrtN)) - tractorPrimes - 7;
    
    console.log(`  ${s.label.padStart(6)} | ${String(tilePrimes).padStart(10)} | ${String(tractorPrimes).padStart(18)} | ${String(bucketPrimes).padStart(14)} | ${(tilePrimes + tractorPrimes + bucketPrimes).toLocaleString()}`);
}

console.log();

// ============================================================================
// O QUE O CRT COBRE?
// ============================================================================

console.log('═'.repeat(65));
console.log('  2. O QUE O CRT COBRE?');
console.log('═'.repeat(65));
console.log();
console.log('  Tabela CRT: cobre intrusos com SPF ≤ √P#');
console.log('  Para P# = 30030: SPF ≤ 173 (34 intrusos)');
console.log('  Para P# = 510510: SPF ≤ 714 (120 intrusos)');
console.log();
console.log('  Comparação com o que o V7 já faz:');
console.log();
console.log('  │ Faixa         │ V7 atual          │ CRT              │ Sobreposição │');
console.log('  │───────────────│───────────────────│──────────────────│──────────────│');
console.log('  │ p ≤ 17        │ Tile (memcpy)     │ CRT cobre        │ Redundante   │');
console.log('  │ 19 ≤ p ≤ 173  │ Tractor (loop)    │ CRT cobre        │ CRT GANHA ✅ │');
console.log('  │ 173 < p ≤ √seg│ Tractor (loop)    │ NÃO cobre        │ Tractor      │');
console.log('  │ p > √seg      │ Bucket            │ NÃO cobre        │ Bucket       │');
console.log();
console.log('  O CRT substitui o TRACTOR para primos 19..173.');
console.log('  Mas o tractor no V7 é barato: ~30 primos × segment/p marcações.');
console.log('  O gargalo real é o BUCKET (milhares de primos grandes).');
console.log();

// ============================================================================
// ANÁLISE QUANTITATIVA
// ============================================================================

console.log('═'.repeat(65));
console.log('  3. IMPACTO QUANTITATIVO DO CRT NO V7');
console.log('═'.repeat(65));
console.log();

for (const s of scales) {
    const sqrtN = Math.floor(Math.sqrt(s.N));
    const sqrtSeg = Math.floor(Math.sqrt(s.segSize * s.wheelSize));
    
    // Trabalho por segmento (em marcações)
    const segCandidates = Math.round(s.segSize * 8 * (48/210)); // bits × φ/P#
    
    // Tractor: primos 19..173
    let tractorWork173 = 0;
    let tractorWorkRest = 0;
    // Aproximar: Σ(segCandidates/p) para p em [19,173]
    for (let p = 19; p <= 173; p++) {
        if (isPrime(p)) tractorWork173 += Math.ceil(segCandidates / p);
    }
    for (let p = 179; p <= sqrtSeg; p++) {
        if (isPrime(p)) tractorWorkRest += Math.ceil(segCandidates / p);
    }
    
    // Bucket: primos > √seg
    const bucketPrimes = Math.round(sqrtN / Math.log(sqrtN)) - Math.round(sqrtSeg / Math.log(sqrtSeg));
    const bucketWork = bucketPrimes; // ~1 hit por primo por segmento
    
    const totalWork = tractorWork173 + tractorWorkRest + bucketWork;
    const savings = tractorWork173 / totalWork * 100;
    
    console.log(`  ${s.label}:`);
    console.log(`    Tractor 19..173:  ${tractorWork173.toLocaleString()} marcações (${(tractorWork173/totalWork*100).toFixed(1)}%)`);
    console.log(`    Tractor 179..${sqrtSeg}: ${tractorWorkRest.toLocaleString()} marcações (${(tractorWorkRest/totalWork*100).toFixed(1)}%)`);
    console.log(`    Bucket (>${sqrtSeg}):   ${bucketWork.toLocaleString()} hits (${(bucketWork/totalWork*100).toFixed(1)}%)`);
    console.log(`    → CRT economiza: ${savings.toFixed(1)}% do trabalho`);
    console.log();
}

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i+2) === 0) return false;
    }
    return true;
}

// ============================================================================
// OPÇÃO A vs OPÇÃO B
// ============================================================================

console.log('█'.repeat(65));
console.log('  4. VEREDITO: POTENCIAR V7 vs NOVO ALGORITMO');
console.log('█'.repeat(65));
console.log();
console.log('  ┌─────────────────────────────────────────────────────────┐');
console.log('  │ OPÇÃO A: CRT como pré-filtro no V7 (SpokeBit V8)      │');
console.log('  │                                                         │');
console.log('  │ + Ganho modesto: ~5-14% menos trabalho de tractor       │');
console.log('  │ + Fácil de implementar: 1 lookup antes do loop          │');
console.log('  │ + Não muda a arquitetura                                │');
console.log('  │ − NÃO ataca o gargalo (bucket para large primes)       │');
console.log('  │ − O mod (s % 215441) pode custar mais que o loop       │');
console.log('  │   que substituiria (o tractor é muito cache-friendly)   │');
console.log('  │                                                         │');
console.log('  │ Ganho estimado: ~2-5% em 100B, ~1-3% em 1T             │');
console.log('  └─────────────────────────────────────────────────────────┘');
console.log();
console.log('  ┌─────────────────────────────────────────────────────────┐');
console.log('  │ OPÇÃO B: Novo algoritmo "CRT-Sieve"                    │');
console.log('  │                                                         │');
console.log('  │ Conceito: em vez de marcar compostos num bitmap,        │');
console.log('  │ CONSULTAR cada candidato na tabela CRT.                 │');
console.log('  │                                                         │');
console.log('  │ Arquitetura:                                            │');
console.log('  │   Para cada spoke s em [kP#, (k+1)P#):                 │');
console.log('  │     1. r = s % M → lookup T₁[r]  (elimina ~96%)       │');
console.log('  │     2. Se sobrevive: bitmap B_k[idx]  (elimina ~4%)    │');
console.log('  │     3. Coletar primos                                   │');
console.log('  │                                                         │');
console.log('  │ Problema FATAL:                                         │');
console.log('  │   Para gerar TODOS os primos até N, precisamos         │');
console.log('  │   iterar sobre TODOS os φ(P#) spokes por segmento.     │');
console.log('  │   Custo: O(φ) por segmento × N/P# segmentos = O(N).   │');
console.log('  │                                                         │');
console.log('  │   O V7 também é O(N)... MAS com constante menor        │');
console.log('  │   porque o sieve marca blocos de 64 bits por vez       │');
console.log('  │   (1 write = 64 candidatos) enquanto o CRT-Sieve       │');
console.log('  │   testa 1 candidato por vez (1 mod + 1 lookup).        │');
console.log('  │                                                         │');
console.log('  │ O sieve bate o CRT para geração em lote porque:        │');
console.log('  │   sieve = O(N/ln ln N) com SIMD (256 bits/ciclo)       │');
console.log('  │   CRT  = O(N) com 2 ops/candidato (mod é caro)        │');
console.log('  │                                                         │');
console.log('  │ Ganho estimado: NEGATIVO para geração de primos        │');
console.log('  │ Onde BRILHA: teste de primalidade individual (Obj 2)   │');
console.log('  └─────────────────────────────────────────────────────────┘');
console.log();
console.log('  ┌─────────────────────────────────────────────────────────┐');
console.log('  │ OPÇÃO C: Novo paradigma — "Inverse Sieve"              │');
console.log('  │                                                         │');
console.log('  │ Em vez de "marcar compostos e coletar sobreviventes",   │');
console.log('  │ fazer "gerar primos diretamente da tabela CRT".        │');
console.log('  │                                                         │');
console.log('  │ Conceito:                                               │');
console.log('  │   1. Pré-computar: lista dos r tais que T₁[r] == 0    │');
console.log('  │      (classes CRT que correspondem a primos/invisíveis) │');
console.log('  │   2. Para cada segmento k:                              │');
console.log('  │      a. Para cada r "primo" na lista:                   │');
console.log('  │         s = inverso CRT de r no segmento k             │');
console.log('  │         Se B_k[idx(s)] == 0: emit s como primo        │');
console.log('  │                                                         │');
console.log('  │ Custo: O(primos) — itera APENAS sobre primos!          │');
console.log('  │ vs O(N/ln ln N) do sieve clássico que itera compostos  │');
console.log('  │                                                         │');
console.log('  │ MAS: a lista de "r primos" tem ~56% de φ entries       │');
console.log('  │ (a maioria dos spokes SÃO primos no domínio),          │');
console.log('  │ então iteramos sobre ~56% dos candidatos (vs 100%).    │');
console.log('  │ Economia: ~44% menos iterações.                        │');
console.log('  │                                                         │');
console.log('  │ ⚠️ Problema: em segmentos altos, a fração de primos   │');
console.log('  │ cai (PNT: ~1/ln N), então a lista fica ineficiente.   │');
console.log('  └─────────────────────────────────────────────────────────┘');
console.log();

console.log('  ┌─────────────────────────────────────────────────────────┐');
console.log('  │ RECOMENDAÇÃO FINAL                                      │');
console.log('  │                                                         │');
console.log('  │ Para GERAÇÃO (Objetivo 1):                              │');
console.log('  │   → Manter V7 (bucket sieve). O CRT não ataca o        │');
console.log('  │     gargalo principal. Ganho marginal (~2-5%).          │');
console.log('  │   → Focar em otimizar o bucket sieve (Obj 1 ativo)     │');
console.log('  │                                                         │');
console.log('  │ Para TESTE DE PRIMALIDADE (Objetivo 2):                 │');
console.log('  │   → NOVO ALGORITMO baseado em CRT+bitmap. ✅           │');
console.log('  │     É O(1), determinístico, e já está validado.        │');
console.log('  │     Implementar em C com tabelas otimizadas.           │');
console.log('  │                                                         │');
console.log('  │ Para FATORAÇÃO (Objetivo 3):                            │');
console.log('  │   → CRT dá o SPF em O(1) para fatores ≤ √P#.          │');
console.log('  │     Implementar como primeiro estágio do fator_v2.     │');
console.log('  └─────────────────────────────────────────────────────────┘');
console.log();
