/**
 * Tabela comparativa: Harmônica vs Geométrica para cada primo
 * node comparacao_harmonicas.js
 */

const GAMMA = 0.5772156649015329;
const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

console.log(`${'═'.repeat(90)}`);
console.log(`  COMPARAÇÃO: Harmônica Total vs Série Geométrica de cada primo`);
console.log(`${'═'.repeat(90)}\n`);

console.log(`  Harmônica H(N) = 1 + 1/2 + 1/3 + 1/4 + ... + 1/N         → diverge (∞)`);
console.log(`  Geométrica G_p(k) = 1 + 1/p + 1/p² + ... + 1/p^k        → converge para p/(p-1)\n`);

// Para cada primo, calcular:
// 1. Harmônica: quantos termos para H(N) ≥ p, e o erro H(N)-p
// 2. Geométrica de p: converge para p/(p-1). Quantos termos para chegar "perto"?
//    E o limite alcança o valor p? (só para p=2)

const results = [];

// Calcular harmônica
let H = 0;
let pi = 0;
const harmonicData = {};
for (let n = 1; n <= 200000000 && pi < primes.length; n++) {
    H += 1/n;
    while (pi < primes.length && H >= primes[pi]) {
        harmonicData[primes[pi]] = { N: n, H: H, err: H - primes[pi] };
        pi++;
    }
}

// Calcular geométrica de cada primo
for (const p of primes) {
    const limite = p / (p - 1);
    const alcancaP = limite >= p;
    
    // Quantos termos para G(k) ≥ p?  Só possível se limite ≥ p (só p=2)
    let termos_para_p = '∞ (impossível)';
    let err_geom_p = limite - p;  // negativo = nunca alcança
    
    if (alcancaP) {
        // p=2: limite = 2 = p. Mas nunca alcança EXATAMENTE, converge assintoticamente
        // Quantos termos para |G(k) - 2| < 10^-6?
        let g = 0;
        for (let k = 0; k <= 100; k++) {
            g += 1 / Math.pow(p, k);
            if (g >= p - 1e-6) {
                termos_para_p = `${k+1} (≈p)`;
                err_geom_p = g - p;
                break;
            }
        }
    }
    
    // Quantos termos para G(k) ≈ p/(p-1) (seu próprio limite)?
    let g = 0, termos_99 = 0, termos_999 = 0, termos_6dec = 0;
    for (let k = 0; k <= 100; k++) {
        g += 1 / Math.pow(p, k);
        const err = limite - g;
        if (err < limite * 0.01 && !termos_99) termos_99 = k + 1;
        if (err < limite * 0.001 && !termos_999) termos_999 = k + 1;
        if (err < 1e-6 && !termos_6dec) termos_6dec = k + 1;
    }
    
    const hd = harmonicData[p];
    results.push({
        p,
        // Harmônica
        h_N: hd ? hd.N : '?',
        h_H: hd ? hd.H : 0,
        h_err: hd ? hd.err : 0,
        // Geométrica
        g_limite: limite,
        g_alcanca: alcancaP,
        g_gap: p - limite,
        g_termos99: termos_99,
        g_termos999: termos_999,
        g_termos6: termos_6dec,
        termos_para_p,
    });
}

// TABELA PRINCIPAL
console.log(`  ┌───────────────────────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ Primo │    HARMÔNICA 1+1/2+1/3+...+1/N     │   GEOMÉTRICA 1+1/p+1/p²+...         │`);
console.log(`  │   p   │  N termos │   H(N)   │   Erro      │ Limite p/(p-1) │ Gap p-limite │ k→99% │`);
console.log(`  ├───────┼───────────┼──────────┼─────────────┼────────────────┼──────────────┼───────┤`);

for (const r of results) {
    const nStr = typeof r.h_N === 'number' ? String(r.h_N).padStart(9) : '        ?';
    const hStr = r.h_H ? r.h_H.toFixed(6).padStart(10) : '         ?';
    const errStr = r.h_err ? r.h_err.toExponential(2).padStart(11) : '          ?';
    const limStr = r.g_limite.toFixed(6).padStart(14);
    const gapStr = r.g_gap.toFixed(4).padStart(12);
    const k99Str = String(r.g_termos99).padStart(5);
    
    console.log(`  │ ${String(r.p).padStart(5)} │ ${nStr} │ ${hStr} │ ${errStr} │ ${limStr} │ ${gapStr} │ ${k99Str} │`);
}
console.log(`  └───────┴───────────┴──────────┴─────────────┴────────────────┴──────────────┴───────┘\n`);

// TABELA DETALHADA: termos para diferentes precisões
console.log(`  Geométrica: termos para diferentes precisões do PRÓPRIO limite p/(p-1):\n`);
console.log(`  ${'p'.padStart(4)} ${'Limite'.padStart(10)} ${'99%'.padStart(6)} ${'99.9%'.padStart(6)} ${'10⁻⁶'.padStart(6)} ${'Alcança p?'.padStart(12)} ${'Gap (p - limite)'.padStart(18)}`);
for (const r of results) {
    const alc = r.g_alcanca ? `SIM (p=2)` : `NÃO (falta ${r.g_gap.toFixed(4)})`;
    console.log(`  ${String(r.p).padStart(4)} ${r.g_limite.toFixed(6).padStart(10)} ${String(r.g_termos99).padStart(6)} ${String(r.g_termos999).padStart(6)} ${String(r.g_termos6).padStart(6)} ${alc.padStart(12)} ${r.g_gap.toFixed(6).padStart(18)}`);
}

console.log(`\n\n  DESCOBERTA CRUCIAL:\n`);
console.log(`  A série geométrica de p NUNCA alcança o valor p (exceto p=2).`);
console.log(`  Seu limite é p/(p-1), que está sempre ABAIXO de p:\n`);
console.log(`  • p=2:  limite = 2/1 = 2.000  → ALCANÇA p ✅ (único caso!)`);
console.log(`  • p=3:  limite = 3/2 = 1.500  → falta 1.5 para chegar em 3`);
console.log(`  • p=5:  limite = 5/4 = 1.250  → falta 3.75 para chegar em 5`);
console.log(`  • p=7:  limite = 7/6 = 1.167  → falta 5.83 para chegar em 7`);
console.log(`  • p=47: limite = 47/46= 1.022 → falta 45.98 para chegar em 47\n`);
console.log(`  A harmônica TOTAL alcança qualquer valor (diverge para ∞).`);
console.log(`  A geométrica de p só alcança p/(p-1) — precisa de TODAS as`);
console.log(`  geométricas multiplicadas (Euler product) para reconstruir a harmônica.\n`);

// O PRODUTO acumulado
console.log(`  MAS: o PRODUTO das geométricas:\n`);
let prod = 1;
console.log(`  ${'Primos na base'.padStart(20)} ${'Produto'.padStart(12)} ${'= P#/φ'.padStart(10)} ${'Primo seguinte'.padStart(16)}`);
for (let i = 0; i < 10; i++) {
    prod *= primes[i] / (primes[i] - 1);
    const nextP = i + 1 < primes.length ? primes[i+1] : '...';
    console.log(`  ${`{${primes.slice(0,i+1).join(',')}}`.padStart(20)} ${prod.toFixed(6).padStart(12)} ${prod.toFixed(6).padStart(10)} ${String(nextP).padStart(16)}`);
}
console.log(`\n  → O PRODUTO cresce sem limite (→ ζ(1) = ∞), e é = P#/φ(P#).`);
console.log(`  → Cada geométrica SOZINHA é finita, mas JUNTAS divergem.\n`);
