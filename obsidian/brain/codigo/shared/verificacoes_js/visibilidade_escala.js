/**
 * visibilidade_escala.js
 * 
 * Como a fração de compostos "visíveis" (com fator ≤ √P#) vs 
 * "invisíveis" (todos fatores > √P#) muda conforme P# cresce?
 * 
 * Medimos no domínio ADJACENTE [P#, 2P#) para cada nível.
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

function analyze(baseRoots) {
    const P = baseRoots.reduce((a, b) => a * b, 1);
    const pK = baseRoots[baseRoots.length - 1];
    const sqrtP = Math.floor(Math.sqrt(P));
    
    // Primos até 2P# para validação
    const allPrimes = sieve(P * 2 + 1000);
    const primeSet = new Set(allPrimes);
    
    // Intrusos do domínio: primos entre pK+1 e √P#
    const intrusos = allPrimes.filter(p => p > pK && p <= sqrtP);
    
    // Spokes (offsets coprimos a P#)
    const spokes = [];
    for (let s = 1; s < P; s++) if (gcd(s, P) === 1) spokes.push(s);
    
    // === DOMÍNIO ORIGINAL [1, P#) ===
    let dom1_primos = 0, dom1_comp = 0;
    for (const s of spokes) {
        if (s <= 1) continue;
        if (primeSet.has(s)) dom1_primos++;
        else dom1_comp++;
    }
    
    // === DOMÍNIO ADJACENTE [P#, 2P#) ===
    let dom2_comp_total = 0;
    let dom2_comp_visible = 0;   // tem fator ≤ √P#
    let dom2_comp_invisible = 0; // todos fatores > √P#
    let dom2_primos = 0;
    
    for (const s of spokes) {
        const n = s + P;
        if (n > P * 2) continue;
        
        if (primeSet.has(n)) {
            dom2_primos++;
            continue;
        }
        
        dom2_comp_total++;
        
        // Verificar se algum intruso divide n
        let visible = false;
        for (const p of intrusos) {
            if (n % p === 0) { visible = true; break; }
        }
        
        if (visible) dom2_comp_visible++;
        else dom2_comp_invisible++;
    }
    
    // === ANÁLISE TEÓRICA ===
    // Fração teórica de "invisíveis" usando Dickman
    // Para n ~ P#, SPF(n) > √P# = P#^(1/2) → u = 2, ρ(2) = 1 - ln 2 ≈ 0.307
    // Mas nos já removemos fatores ≤ pK, então o u efetivo é diferente
    
    return {
        P, pK, sqrtP,
        phi: spokes.length,
        intrusos: intrusos.length,
        dom1: { primos: dom1_primos, comp: dom1_comp },
        dom2: {
            primos: dom2_primos,
            comp_total: dom2_comp_total,
            visible: dom2_comp_visible,
            invisible: dom2_comp_invisible,
            pct_visible: dom2_comp_total > 0 ? (dom2_comp_visible / dom2_comp_total * 100) : 0,
            pct_invisible: dom2_comp_total > 0 ? (dom2_comp_invisible / dom2_comp_total * 100) : 0,
        }
    };
}

// ============================================================================
// EXECUÇÃO
// ============================================================================

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  VISIBILIDADE: Compostos visíveis vs invisíveis por escala █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

const domains = [
    [2, 3],
    [2, 3, 5],
    [2, 3, 5, 7],
    [2, 3, 5, 7, 11],
    [2, 3, 5, 7, 11, 13],
];

console.log('  P#      | √P#  | J intr | Comp adj | Visíveis   | Invisíveis | Tendência');
console.log('  ────────|──────|────────|──────────|────────────|────────────|──────────');

let prevPct = null;

for (const roots of domains) {
    const r = analyze(roots);
    
    let tendencia = '—';
    if (prevPct !== null) {
        const diff = r.dom2.pct_invisible - prevPct;
        if (diff > 0.5) tendencia = '↑ +' + diff.toFixed(1) + '%';
        else if (diff < -0.5) tendencia = '↓ ' + diff.toFixed(1) + '%';
        else tendencia = '≈ ' + (diff >= 0 ? '+' : '') + diff.toFixed(1) + '%';
    }
    prevPct = r.dom2.pct_invisible;
    
    console.log(`  ${String(r.P).padStart(7)} | ${String(r.sqrtP).padStart(4)} | ${String(r.intrusos).padStart(6)} | ${String(r.dom2.comp_total).padStart(8)} | ${r.dom2.pct_visible.toFixed(1).padStart(5)}% (${r.dom2.visible}) | ${r.dom2.pct_invisible.toFixed(1).padStart(5)}% (${r.dom2.invisible}) | ${tendencia}`);
}

console.log();

// Análise teórica
console.log('═'.repeat(65));
console.log('  ANÁLISE TEÓRICA');
console.log('═'.repeat(65));
console.log();
console.log('  Os "invisíveis" são compostos cujo menor fator > √P#.');
console.log('  Eles são necessariamente da forma p × q com p, q > √P#.');
console.log();
console.log('  Para n ~ P#, coprimo a P#:');
console.log('    - Fatores possíveis: primos > P_k');
console.log('    - "Visível" se ∃ fator ∈ (P_k, √P#]');
console.log('    - "Invisível" se todos fatores > √P#');
console.log();

// Calcular: quantos primos há em cada faixa?
for (const roots of domains.slice(2)) {
    const P = roots.reduce((a, b) => a * b, 1);
    const pK = roots[roots.length - 1];
    const sqrtP = Math.floor(Math.sqrt(P));
    const allP = sieve(P * 2);
    
    const intrusos = allP.filter(p => p > pK && p <= sqrtP);
    const grandes = allP.filter(p => p > sqrtP && p <= P);
    
    const sumInv_intrusos = intrusos.reduce((a, p) => a + 1/p, 0);
    const sumInv_grandes = grandes.reduce((a, p) => a + 1/p, 0);
    
    console.log(`  P# = ${P}:`);
    console.log(`    Intrusos (${pK+1}..${sqrtP}): ${intrusos.length} primos, Σ(1/p) = ${sumInv_intrusos.toFixed(4)}`);
    console.log(`    Grandes (${sqrtP+1}..${P}):  ${grandes.length} primos, Σ(1/p) = ${sumInv_grandes.toFixed(4)}`);
    console.log(`    Cobertura intrusos: ${(sumInv_intrusos / (sumInv_intrusos + sumInv_grandes) * 100).toFixed(1)}%`);
    console.log(`    Prob teórica de "invisível" ≈ ∏(1 - 1/p) para p intruso`);
    
    const prodSobrevivencia = intrusos.reduce((a, p) => a * (1 - 1/p), 1);
    console.log(`    = ${(prodSobrevivencia * 100).toFixed(1)}% da fração coprima`);
    console.log(`    Mas nem todo sobrevivente é composto — muitos são primos!`);
    
    // Fração de compostos entre os sobreviventes
    // Sobreviventes = primos + invisíveis
    const r = analyze(roots);
    const sobreviventes = r.dom2.primos + r.dom2.invisible;
    console.log(`    Sobreviventes (primos + invisíveis) = ${sobreviventes}`);
    console.log(`    Primos entre eles: ${r.dom2.primos} (${(r.dom2.primos/sobreviventes*100).toFixed(1)}%)`);
    console.log(`    Invisíveis: ${r.dom2.invisible} (${(r.dom2.invisible/sobreviventes*100).toFixed(1)}%)`);
    console.log();
}

// Tendência projetada
console.log('═'.repeat(65));
console.log('  PROJEÇÃO TEÓRICA');
console.log('═'.repeat(65));
console.log();
console.log('  A fração de "invisíveis" depende de:');
console.log('    1. Quantos primos há entre P_k e √P# (intrusos)');
console.log('    2. Quantos primos há acima de √P# (criadores de invisíveis)');
console.log();
console.log('  Pelo PNT: π(√P#) ∝ √P#/ln(√P#) e π(P#) ∝ P#/ln(P#)');
console.log('  A razão π(√P#)/π(P#) → 0 (os intrusos são minoria)');
console.log('  MAS: a cobertura Σ(1/p) dos intrusos cresce como ln ln √P#');
console.log('  enquanto Σ(1/p) dos grandes cresce como ln ln P# - ln ln √P#');
console.log();
console.log('  Como ln ln √P# = ln(½ ln P#) = ln ln P# - ln 2:');
console.log('    Σ(1/p intrusos) / Σ(1/p todos) → (ln ln √P# - ln ln P_k) / (ln ln P# - ln ln P_k)');
console.log('    → (ln ln P# - ln 2) / ln ln P# → 1 - ln 2/ln ln P#');
console.log('    → 1 como P# → ∞');
console.log();
console.log('  ┌──────────────────────────────────────────────────────────┐');
console.log('  │ CONCLUSÃO TEÓRICA:                                      │');
console.log('  │ A fração de "invisíveis" DIMINUI conforme P# cresce!    │');
console.log('  │ Os intrusos cobrem fração Σ(1/p) crescente → 1.         │');
console.log('  │ A tabela CRT fica MAIS eficaz em domínios maiores.      │');
console.log('  └──────────────────────────────────────────────────────────┘');
console.log();
