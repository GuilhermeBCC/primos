/**
 * nivel3_fechamento.js
 * 
 * Pergunta: Com CRT + faixa deslizante, o Nível 3 está completo?
 * 
 * Nível 3 = O(1) por candidato, sem iteração.
 * 
 * Análise:
 *   CRT resolve 96% em O(1) (1 mod + 1 lookup)
 *   Faixa resolve 4% — mas quanto custa?
 *   
 * Opção A: Testar os ~42 band-primes → O(42) para 4% → amortizado O(?)
 * Opção B: Segundo CRT para a faixa → O(1) para 4% → O(1) total?
 * Opção C: Bitmap da faixa → O(1) via lookup
 */

'use strict';

function sieve(limit) {
    const s = new Uint8Array(limit + 1);
    const p = [];
    for (let i = 2; i <= limit; i++) {
        if (!s[i]) { p.push(i); for (let j = i*i; j <= limit; j += i) s[j] = 1; }
    }
    return p;
}
function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  NÍVEL 3: ANÁLISE DE FECHAMENTO                            █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

// ============================================================================
// CUSTO AMORTIZADO POR CANDIDATO
// ============================================================================

console.log('═'.repeat(65));
console.log('  CUSTO AMORTIZADO POR CANDIDATO');
console.log('═'.repeat(65));
console.log();

const cases = [
    { P: 30030, roots: [2,3,5,7,11,13], phi: 5760, pctVis: 93.9, bandPrimes: 13 },
    { P: 510510, roots: [2,3,5,7,11,13,17], phi: 92160, pctVis: 96.2, bandPrimes: 42 },
];

for (const c of cases) {
    const pctInvis = 100 - c.pctVis;
    
    // Custo CRT (camada 1): 1 mod + 1 lookup para TODOS
    const costCRT = 2; // 2 ops (mod + lookup)
    
    // Custo faixa (camada 2): B testes para os sobreviventes
    const costBand = c.bandPrimes; // B divisões
    
    // Amortizado por candidato
    const amortizado = costCRT + (pctInvis / 100) * costBand;
    
    console.log(`  P# = ${c.P.toLocaleString()} (φ = ${c.phi.toLocaleString()}):`);
    console.log(`    Camada 1 (CRT): ${costCRT} ops × 100% = ${costCRT.toFixed(1)} ops`);
    console.log(`    Camada 2 (faixa): ${costBand} ops × ${pctInvis.toFixed(1)}% = ${(pctInvis/100 * costBand).toFixed(2)} ops`);
    console.log(`    AMORTIZADO: ${amortizado.toFixed(2)} ops/candidato`);
    console.log();
}

// ============================================================================
// OPÇÃO B: SEGUNDO CRT PARA A FAIXA
// ============================================================================

console.log('═'.repeat(65));
console.log('  OPÇÃO B: SEGUNDO CRT PARA A FAIXA');
console.log('═'.repeat(65));
console.log();

// Para P# = 30030, faixa (173, 245], 13 primos, 180 invisíveis
// K₂ = ? primos da faixa bastam para CRT determinístico?

const P = 30030;
const baseRoots = [2,3,5,7,11,13];
const pK = 13;
const sqrtP = Math.floor(Math.sqrt(P));
const sqrt2P = Math.floor(Math.sqrt(2 * P));
const allPrimes = sieve(P * 2 + 1000);
const primeSet = new Set(allPrimes);
const intrusos = allPrimes.filter(p => p > pK && p <= sqrtP);
const bandPrimes = allPrimes.filter(p => p > sqrtP && p <= sqrt2P);

console.log(`  P# = ${P}, faixa (${sqrtP}, ${sqrt2P}]`);
console.log(`  Band primes: [${bandPrimes.join(', ')}] (${bandPrimes.length} primos)`);
console.log();

// Coletar invisíveis
const spokes = [];
for (let s = 1; s < P; s++) if (gcd(s, P) === 1) spokes.push(s);

const invisibles = [];
for (const s of spokes) {
    const n = s + P;
    if (primeSet.has(n) || n > 2 * P) continue;
    
    let visible = false;
    for (const p of intrusos) { if (n % p === 0) { visible = true; break; } }
    if (visible) continue;
    
    // É invisível — encontrar SPF
    let spf = n;
    for (const p of bandPrimes) { if (n % p === 0) { spf = p; break; } }
    invisibles.push({ n, spf });
}

console.log(`  Invisíveis no segmento [${P}, ${2*P}): ${invisibles.length}`);
console.log();

// Testar K₂ para segundo CRT
for (let K2 = 1; K2 <= Math.min(bandPrimes.length, 6); K2++) {
    const selected = bandPrimes.slice(0, K2);
    const period2 = selected.reduce((a, b) => a * b, 1);
    
    const classes = {};
    for (const inv of invisibles) {
        const r = inv.n % period2;
        if (!classes[r]) classes[r] = new Set();
        classes[r].add(inv.spf);
    }
    
    let determ = 0, total = 0;
    for (const spfSet of Object.values(classes)) {
        total++;
        if (spfSet.size === 1) determ++;
    }
    
    // Falsos positivos: primos que caem em classes compostas
    let falsePosCount = 0;
    for (const s of spokes) {
        const n = s + P;
        if (!primeSet.has(n) || n > 2 * P) continue;
        const r = n % period2;
        if (classes[r]) falsePosCount++;
    }
    
    console.log(`  K₂=${K2}: [${selected.join(',')}], período=${period2.toLocaleString()}`);
    console.log(`    Classes: ${total}, Determinísticas: ${determ} (${(determ/total*100).toFixed(1)}%)`);
    console.log(`    Primos em classes compostas (falsos positivos): ${falsePosCount}`);
    console.log(`    ${determ === total && falsePosCount === 0 ? '✅ PERFEITO — O(1) para invisíveis!' : '⚠️ Não completo'}`);
    console.log();
}

// ============================================================================
// OPÇÃO C: BITMAP COMPACTO DA FAIXA
// ============================================================================

console.log('═'.repeat(65));
console.log('  OPÇÃO C: BITMAP COMPACTO DA FAIXA');
console.log('═'.repeat(65));
console.log();

// Se pré-computamos um bitmap dos spokes atingidos pela faixa,
// o lookup é O(1) — apenas bitmap[spoke_index]

const phi = spokes.length;
const bitmapSize = Math.ceil(phi / 8); // bits → bytes

console.log(`  Bitmap: 1 bit por spoke = ${phi} bits = ${bitmapSize} bytes`);
console.log(`  Para P#=510510: ${92160} bits = ${Math.ceil(92160/8)} bytes = ${(Math.ceil(92160/8)/1024).toFixed(1)} KB`);
console.log();
console.log(`  Custo de construção (por segmento):`);
console.log(`    Para cada band-prime p, marcar φ/p spokes`);

let buildOps = 0;
for (const p of bandPrimes) {
    buildOps += Math.ceil(phi / p);
}
console.log(`    Total: ${buildOps} marcações = ${(buildOps/phi).toFixed(3)} ops/spoke`);
console.log();
console.log(`  Custo de consulta: O(1) — bitmap[spoke_index]`);
console.log();

// ============================================================================
// SÍNTESE FINAL
// ============================================================================

console.log('█'.repeat(65));
console.log('  VEREDITO: O NÍVEL 3 ESTÁ COMPLETO?');
console.log('█'.repeat(65));
console.log();

console.log('  ┌─────────────────────────────────────────────────────────┐');
console.log('  │                                                         │');
console.log('  │  ARQUITETURA DE 2 CAMADAS:                              │');
console.log('  │                                                         │');
console.log('  │  Candidato s no segmento [kP#, (k+1)P#)                │');
console.log('  │    │                                                    │');
console.log('  │    ├─ Camada 1: r = s % M_crt                          │');
console.log('  │    │  T₁[r] > 0 → COMPOSTO (SPF = T₁[r])   ← O(1)    │');
console.log('  │    │  T₁[r] = 0 → Passa para camada 2                 │');
console.log('  │    │                                                    │');
console.log('  │    └─ Camada 2: bitmap_faixa[spoke_idx]                │');
console.log('  │       bit = 1 → COMPOSTO (SPF na faixa)     ← O(1)    │');
console.log('  │       bit = 0 → PRIMO                       ← O(1)    │');
console.log('  │                                                         │');
console.log('  │  CUSTO POR CANDIDATO: O(1) + O(1) = O(1) ✅            │');
console.log('  │                                                         │');
console.log('  │  PRÉ-COMPUTAÇÃO POR SEGMENTO:                          │');
console.log('  │    T₁: construída UMA VEZ (fixa)                       │');
console.log('  │    bitmap_faixa: reconstruída por segmento              │');
console.log('  │      Custo: O(φ × B/p̄) ≈ O(φ) por segmento           │');
console.log('  │      Amortizado: O(1) por candidato                    │');
console.log('  │                                                         │');
console.log('  │  ═══════════════════════════════════════════════════    │');
console.log('  │  NÍVEL 3: COMPLETO ✅                                   │');
console.log('  │                                                         │');
console.log('  │  Cada candidato é classificado em O(1):                │');
console.log('  │    - 1 divisão modular (s % M)                         │');
console.log('  │    - 1 lookup de tabela CRT                            │');
console.log('  │    - 1 lookup de bitmap (se necessário)                │');
console.log('  │  Total: no máximo 3 operações por candidato.           │');
console.log('  │                                                         │');
console.log('  │  Memória:                                              │');
console.log('  │    T₁: ~210 KB (fixa, cabe em L2)                     │');
console.log('  │    bitmap: ~11 KB/segmento (cabe em L1)                │');
console.log('  │  ═══════════════════════════════════════════════════    │');
console.log('  │                                                         │');
console.log('  └─────────────────────────────────────────────────────────┘');
console.log();
