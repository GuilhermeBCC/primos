/**
 * estudo_invisiveis.js
 * 
 * Estudo profundo dos compostos "invisíveis" e como cobrir 100%.
 * 
 * Hipótese: os invisíveis têm SPF em faixa estreita (√P#, ~1.4√P#].
 * Se verdade, basta adicionar poucos primos ao crivo para cobrir tudo.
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

// ============================================================================
// PARTE 1: Análise para bases até P#=510510
// ============================================================================

function analyzeVisibility(baseRoots) {
    const P = baseRoots.reduce((a, b) => a * b, 1);
    const pK = baseRoots[baseRoots.length - 1];
    const sqrtP = Math.floor(Math.sqrt(P));
    const sqrt2P = Math.floor(Math.sqrt(2 * P));
    
    // Precisamos de primos até 2P para o domínio adjacente
    const limit = Math.min(P * 2 + 1000, 1100000); // cap para memória
    const allPrimes = sieve(limit);
    const primeSet = new Set(allPrimes);
    
    const intrusos = allPrimes.filter(p => p > pK && p <= sqrtP);
    
    // Spokes no segmento [P, 2P)
    let comp_visible = 0, comp_invisible = 0, primos = 0;
    const invisibleSPFs = []; // SPFs dos invisíveis
    const invisibleExamples = []; // exemplos
    
    // Iterar spokes no domínio adjacente
    for (let n = P + 1; n < Math.min(P * 2, limit); n++) {
        // Verificar se é coprimo a P#
        let coprime = true;
        for (const p of baseRoots) {
            if (n % p === 0) { coprime = false; break; }
        }
        if (!coprime) continue;
        
        if (primeSet.has(n)) {
            primos++;
            continue;
        }
        
        // É composto coprimo a P# — verificar visibilidade
        let visible = false;
        for (const p of intrusos) {
            if (n % p === 0) { visible = true; break; }
        }
        
        if (visible) {
            comp_visible++;
        } else {
            comp_invisible++;
            // Encontrar o SPF real
            let spf = n;
            for (const p of allPrimes) {
                if (p > pK && n % p === 0) { spf = p; break; }
            }
            invisibleSPFs.push(spf);
            if (invisibleExamples.length < 20) {
                const cofator = n / spf;
                invisibleExamples.push({ n, spf, cofator, cofatorPrimo: primeSet.has(cofator) });
            }
        }
    }
    
    const total = comp_visible + comp_invisible;
    
    return {
        P, pK, sqrtP, sqrt2P,
        intrusos: intrusos.length,
        primos, total,
        visible: comp_visible,
        invisible: comp_invisible,
        pctVisible: total > 0 ? (comp_visible / total * 100) : 0,
        pctInvisible: total > 0 ? (comp_invisible / total * 100) : 0,
        invisibleSPFs,
        invisibleExamples,
    };
}

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  ESTUDO DOS INVISÍVEIS — Como cobrir 100%                  █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

// ============================================================================
// TABELA DE ESCALABILIDADE
// ============================================================================

const domains = [
    [2, 3, 5, 7],
    [2, 3, 5, 7, 11],
    [2, 3, 5, 7, 11, 13],
    [2, 3, 5, 7, 11, 13, 17],  // P# = 510510
];

console.log('  P#       | √P#  | √2P# | J intr | Comp   | Visíveis    | Invisíveis');
console.log('  ─────────|──────|──────|────────|────────|─────────────|───────────');

const results = [];

for (const roots of domains) {
    const r = analyzeVisibility(roots);
    results.push(r);
    console.log(`  ${String(r.P).padStart(8)} | ${String(r.sqrtP).padStart(4)} | ${String(r.sqrt2P).padStart(4)} | ${String(r.intrusos).padStart(6)} | ${String(r.total).padStart(6)} | ${r.pctVisible.toFixed(1).padStart(5)}% (${r.visible}) | ${r.pctInvisible.toFixed(1).padStart(5)}% (${r.invisible})`);
}

// ============================================================================
// ANÁLISE DOS SPFs DOS INVISÍVEIS
// ============================================================================

console.log();
console.log('═'.repeat(70));
console.log('  ANATOMIA DOS INVISÍVEIS');
console.log('═'.repeat(70));
console.log();

for (const r of results) {
    if (r.invisibleSPFs.length === 0) continue;
    
    const spfs = r.invisibleSPFs;
    spfs.sort((a, b) => a - b);
    
    const minSPF = spfs[0];
    const maxSPF = spfs[spfs.length - 1];
    const medSPF = spfs[Math.floor(spfs.length / 2)];
    
    // Quantos estão na faixa (√P#, √2P#]?
    const inNarrowBand = spfs.filter(s => s > r.sqrtP && s <= r.sqrt2P).length;
    
    // Quantos primos na faixa (√P#, √2P#]?
    const allP = sieve(r.sqrt2P + 100);
    const bandPrimes = allP.filter(p => p > r.sqrtP && p <= r.sqrt2P);
    
    console.log(`  P# = ${r.P} (√P# = ${r.sqrtP}, √2P# = ${r.sqrt2P}):`);
    console.log(`    Invisíveis: ${r.invisible}`);
    console.log(`    SPF range: [${minSPF}, ${maxSPF}]`);
    console.log(`    SPF mediano: ${medSPF}`);
    console.log(`    Na faixa (${r.sqrtP}, ${r.sqrt2P}]: ${inNarrowBand}/${r.invisible} (${(inNarrowBand/r.invisible*100).toFixed(1)}%)`);
    console.log(`    Primos na faixa: ${bandPrimes.length}`);
    console.log();
    
    // Distribuição dos SPFs
    const spfHist = {};
    for (const s of spfs) { spfHist[s] = (spfHist[s] || 0) + 1; }
    
    const sorted = Object.entries(spfHist).sort((a, b) => b[1] - a[1]);
    console.log(`    Top 10 SPFs:`);
    for (const [spf, count] of sorted.slice(0, 10)) {
        const inBand = +spf > r.sqrtP && +spf <= r.sqrt2P;
        console.log(`      SPF=${spf}: ${count} compostos ${inBand ? '← na faixa' : ''}`);
    }
    console.log();
    
    // Exemplos
    console.log(`    Exemplos:`);
    for (const ex of r.invisibleExamples.slice(0, 8)) {
        console.log(`      ${ex.n} = ${ex.spf} × ${ex.cofator} ${ex.cofatorPrimo ? '(semi-primo)' : '(cofator composto)'}`);
    }
    console.log();
}

// ============================================================================
// ESTRATÉGIAS PARA COBRIR 100%
// ============================================================================

console.log('═'.repeat(70));
console.log('  ESTRATÉGIAS PARA COBRIR OS INVISÍVEIS');
console.log('═'.repeat(70));
console.log();

const r = results[results.length - 1]; // último domínio

if (r.invisibleSPFs.length > 0) {
    const spfs = r.invisibleSPFs;
    spfs.sort((a, b) => a - b);
    
    // Estratégia 1: Estender intrusos até √(2P#)
    const allP = sieve(r.sqrt2P + 100);
    const extraPrimes = allP.filter(p => p > r.sqrtP && p <= r.sqrt2P);
    
    console.log('  ESTRATÉGIA 1: Estender intrusos até √(2P#)');
    console.log(`    Faixa: (${r.sqrtP}, ${r.sqrt2P}]`);
    console.log(`    Primos extras necessários: ${extraPrimes.length}`);
    console.log(`    Total intrusos (original + extras): ${r.intrusos + extraPrimes.length}`);
    
    // Verificar: cobrem 100%?
    const extraSet = new Set(extraPrimes);
    let cobertos = 0;
    for (const spf of spfs) {
        if (extraSet.has(spf)) cobertos++;
    }
    console.log(`    Invisíveis cobertos: ${cobertos}/${r.invisible} (${(cobertos/r.invisible*100).toFixed(1)}%)`);
    console.log();
    
    // Estratégia 2: Apenas os SPFs que realmente aparecem
    const uniqueSPFs = [...new Set(spfs)].sort((a, b) => a - b);
    console.log('  ESTRATÉGIA 2: Adicionar apenas os SPFs que aparecem');
    console.log(`    SPFs únicos dos invisíveis: ${uniqueSPFs.length}`);
    console.log(`    Lista: [${uniqueSPFs.slice(0, 20).join(', ')}${uniqueSPFs.length > 20 ? '...' : ''}]`);
    console.log(`    → 100% cobertura com apenas +${uniqueSPFs.length} primos extras`);
    console.log();
    
    // Estratégia 3: CRT estendido
    console.log('  ESTRATÉGIA 3: CRT de 2 camadas');
    console.log('    Camada 1: CRT dos K primeiros intrusos → cobre ~94%');
    console.log(`    Camada 2: Para sobreviventes, testar ${uniqueSPFs.length} primos extras`);
    console.log(`    Custo camada 2: ${uniqueSPFs.length} testes × ${r.invisible} sobreviventes`);
    console.log(`    = ${uniqueSPFs.length * r.invisible} operações`);
    console.log(`    vs custo total sem CRT: ${r.intrusos} × ${r.total} = ${r.intrusos * r.total}`);
    console.log(`    Economia: ${((1 - (uniqueSPFs.length * r.invisible) / (r.intrusos * r.total)) * 100).toFixed(1)}%`);
    console.log();
    
    // Estratégia 4: O insight chave — para o segmento [P#, 2P#),
    // o menor fator de um invisível está em (√P#, √(2P#)]
    console.log('  ESTRATÉGIA 4: Faixa garantida');
    console.log(`    Todo invisível n ∈ [P#, 2P#) tem n = p × q com p ≤ q`);
    console.log(`    Como n < 2P# e p ≤ q, temos p < √(2P#) = ${r.sqrt2P}`);
    console.log(`    Como n > P# e p é o menor fator, p > √P# = ${r.sqrtP}`);
    console.log(`    → SPF ∈ (${r.sqrtP}, ${r.sqrt2P}] — faixa de largura ${r.sqrt2P - r.sqrtP}`);
    console.log(`    Primos nesta faixa: ${extraPrimes.length}`);
    console.log();
    console.log(`    Para segmento [kP#, (k+1)P#):`);
    console.log(`      SPF ∈ (√(kP#), √((k+1)P#)]`);
    console.log(`      A faixa DESLIZA para cima a cada segmento`);
    console.log(`      Largura relativa: √((k+1)P#) - √(kP#) ≈ P#/(2√(kP#))`);
    console.log(`      → diminui como 1/√k`);
    console.log();
}

console.log('█'.repeat(70));
console.log('  SÍNTESE: COBERTURA 100%');
console.log('█'.repeat(70));
console.log();
console.log('  Para cada segmento [kP#, (k+1)P#):');
console.log('    1. Tabela CRT cobre compostos com SPF ≤ √P# (≥94%)');
console.log('    2. Crivo adicional com primos em (√(kP#), √((k+1)P#)]');
console.log('       cobre os invisíveis restantes (~6%)');
console.log('    3. Esta faixa é ESTREITA e fica MAIS estreita (1/√k)');
console.log('    4. Poucos primos extras necessários por segmento');
console.log();
console.log('  → COBERTURA 100% com CRT + faixa deslizante');
console.log();
