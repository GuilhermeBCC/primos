/**
 * Roda de 2 (1 spoke) — padrões na estrutura comprimida
 * 
 * Com 1 spoke, TODOS os contadores são odômetro.
 * g₀(p) = (p-1)/2 — a fórmula mais simples possível.
 * 
 * node roda2_estrutura_comprimida.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

const LIMIT = 1000;
const isPrime = new Uint8Array(LIMIT + 1);
for (const p of sievePrimes(LIMIT)) isPrime[p] = 1;

console.log(`\n${'═'.repeat(70)}`);
console.log(`  RODA DE 2 — Estrutura Comprimida (1 spoke)`);
console.log(`${'═'.repeat(70)}\n`);

// ══════════════════════════════════════════════
// 1. A fórmula simplificada: g₀ = (p-1)/2
// ══════════════════════════════════════════════
console.log(`── 1. Posição morta de cada primo: g₀ = (p-1)/2 ──\n`);
console.log(`  ${'p'.padStart(4)} ${'g₀=(p-1)/2'.padStart(12)} ${'N=2g₀+1'.padStart(10)} ${'= p?'.padStart(6)}`);
console.log(`  ${'─'.repeat(36)}`);

for (const p of [3, 5, 7, 11, 13, 17, 19, 23, 29, 31]) {
    const g0 = (p - 1) / 2;
    const N = 2 * g0 + 1;
    console.log(`  ${String(p).padStart(4)} ${String(g0).padStart(12)} ${String(N).padStart(10)} ${(N === p ? '  ✓' : '').padStart(6)}`);
}
console.log(`\n  → g₀ = (p-1)/2 significa que N = 2×(p-1)/2 + 1 = p.`);
console.log(`    A posição morta de p é... O PRÓPRIO p! (e depois p, 3p, 5p...)\n`);

// ══════════════════════════════════════════════
// 2. Mapa dos contadores — quais tuplas sobrevivem?
// ══════════════════════════════════════════════
console.log(`── 2. Mapa 2D dos contadores c₁ × c₂ ──\n`);

// g = c₁ + 3×c₂, N = 2g + 1
console.log(`  c₁\\c₂  ${[0,1,2,3,4].map(c => String(c).padStart(6)).join('')}    Legenda: P=primo .=comp X=morto(3)`);
console.log(`  ${'─'.repeat(50)}`);

for (let c1 = 0; c1 < 3; c1++) {
    let row = `  ${c1}     `;
    for (let c2 = 0; c2 < 5; c2++) {
        const g = c1 + 3 * c2;
        const N = 2 * g + 1;
        if (c1 === 1) row += '     X'; // dead by 3
        else if (N <= LIMIT && isPrime[N]) row += '     P';
        else row += '     .';
    }
    row += `   │ N = ${[0,1,2,3,4].map(c2 => 2*(c1+3*c2)+1).join(',')}`;
    console.log(row);
}

console.log(`\n  Padrão: c₁=1 é TODA uma linha morta (÷3).`);
console.log(`  Das posições vivas, p=5 mata uma por linha.\n`);

// ══════════════════════════════════════════════
// 3. Mapa 3D: c₁ × c₂ × c₃
// ══════════════════════════════════════════════
console.log(`── 3. Quais tuplas (c₁,c₂,c₃) são vivas? ──\n`);

let alive = 0, dead = 0, total = 0;
const deadBy = {};

for (let c1 = 0; c1 < 3; c1++) {
    for (let c2 = 0; c2 < 5; c2++) {
        for (let c3 = 0; c3 < 7; c3++) {
            total++;
            const g = c1 + 3 * c2 + 15 * c3;
            const N = 2 * g + 1;
            
            let killer = null;
            if (N % 3 === 0) killer = 3;
            else if (N % 5 === 0) killer = 5;
            else if (N % 7 === 0) killer = 7;
            
            if (killer) {
                dead++;
                deadBy[killer] = (deadBy[killer] || 0) + 1;
            } else {
                alive++;
            }
        }
    }
}

console.log(`  Total tuplas: ${total} (3×5×7 = 105)`);
console.log(`  Vivas: ${alive} = φ(210) = ${alive}`);
console.log(`  Mortas: ${dead}`);
for (const k of [3, 5, 7]) console.log(`    Mortas por ${k}: ${deadBy[k] || 0}`);
console.log(`\n  → ${alive} tuplas vivas = φ(2×3×5×7) = φ(210) = 48 ✓`);
console.log(`    MESMO número que na roda 30 com 8 spokes!\n`);

// ══════════════════════════════════════════════
// 4. Padrão: cascata nos contadores puros
// ══════════════════════════════════════════════
console.log(`── 4. Cascata pura nos contadores ──\n`);

console.log(`  Com 1 spoke, a cascata é uma sequência de filtros INDEPENDENTES:`);
console.log(`    Filtro 1: c₁ ≠ 1         (remove 1/3 = 33.3%)`);
console.log(`    Filtro 2: g ≢ 2 (mod 5)  (remove 1/5 = 20.0% dos restantes)`);
console.log(`    Filtro 3: g ≢ 3 (mod 7)  (remove 1/7 = 14.3% dos restantes)`);
console.log(`    ...\n`);

// Visualização da cascata para g=0..104
console.log(`  g:  ${'0123456789'.repeat(5).substring(0, 50)}`);

let line1 = '  3:  ';
let line2 = '  5:  ';
let line3 = '  7:  ';
let lineP = '  P:  ';

for (let g = 0; g < 50; g++) {
    const N = 2 * g + 1;
    line1 += (g % 3 === 1) ? 'X' : '.';
    line2 += (g % 5 === 2) ? 'X' : '.';
    line3 += (g % 7 === 3) ? 'X' : '.';
    lineP += (N > 1 && isPrime[N]) ? '█' : ' ';
}
console.log(line1 + '  ← c₁=1 (÷3)');
console.log(line2 + '  ← g≡2 mod 5');
console.log(line3 + '  ← g≡3 mod 7');
console.log(lineP + '  ← PRIMOS');

console.log(`\n  Os primos são as posições onde NENHUM X aparece acima.\n`);

// ══════════════════════════════════════════════
// 5. A beleza: padrão de Moiré
// ══════════════════════════════════════════════
console.log(`── 5. Interferência de ciclos — padrão de Moiré ──\n`);

console.log(`  Ciclos sobrepostos com períodos 3, 5, 7 criam padrão de Moiré:`);
console.log(`  O lcm(3,5,7) = 105 é o período completo.\n`);

// Contar quantos filtros (3,5,7) atingem cada posição
let pattern = '';
const hitHist = {};
for (let g = 0; g < 105; g++) {
    let hits = 0;
    if (g % 3 === 1) hits++;
    if (g % 5 === 2) hits++;
    if (g % 7 === 3) hits++;
    hitHist[hits] = (hitHist[hits] || 0) + 1;
    pattern += hits;
}

console.log(`  ${pattern.substring(0, 53)}`);
console.log(`  ${pattern.substring(53)}\n`);

console.log(`  Distribuição de hits por posição (período 105):`);
for (let h = 0; h <= 3; h++) {
    const count = hitHist[h] || 0;
    const pct = (count / 105 * 100).toFixed(1);
    const bar = '█'.repeat(Math.round(count / 2));
    const label = h === 0 ? 'candidato a primo' : h === 1 ? 'morto por 1 primo' : `morto por ${h} primos`;
    console.log(`    ${h} hits: ${String(count).padStart(3)} (${pct.padStart(5)}%) ${bar}  ← ${label}`);
}

const survivors = hitHist[0] || 0;
console.log(`\n  Sobreviventes: ${survivors}/105 = ${(survivors/105*100).toFixed(1)}%`);
console.log(`  Teórico: 105 × (2/3)(4/5)(6/7) = ${(105 * 2/3 * 4/5 * 6/7).toFixed(0)} = φ(210)/2 = 48/2... `);
console.log(`  Na verdade: ${survivors} = 105 × (1-1/3)(1-1/5)(1-1/7) = ${(105 * 2/3 * 4/5 * 6/7).toFixed(1)}`);

// ══════════════════════════════════════════════
// 6. Padrão emergente: "DNA" comprimido
// ══════════════════════════════════════════════
console.log(`\n── 6. O "DNA" comprimido — sequência de sobrevivência ──\n`);

// Mostrar quais giros sobrevivem aos 3 primeiros filtros
const dna = [];
for (let g = 0; g < 105; g++) {
    if (g % 3 !== 1 && g % 5 !== 2 && g % 7 !== 3) dna.push(g);
}

console.log(`  Giros sobreviventes (de 105): [${dna.join(', ')}]`);
console.log(`  Total: ${dna.length}\n`);

// Gaps entre sobreviventes
const gaps = [];
for (let i = 1; i < dna.length; i++) gaps.push(dna[i] - dna[i - 1]);
const gapSet = [...new Set(gaps)].sort((a, b) => a - b);
console.log(`  Gaps entre sobreviventes: {${gapSet.join(', ')}}`);
console.log(`  (compare com gaps da roda 30: {1,2,3,4} em spokes)`);

// Esses gaps na roda de 2 correspondem a diferenças de N:
console.log(`  Em termos de N (×2): {${gapSet.map(g => g * 2).join(', ')}}`);
console.log(`  (compare com gaps de spokes mod 30: {2,4,6,8})\n`);

// ══════════════════════════════════════════════
// 7. Conexão: roda 2 ↔ roda 30
// ══════════════════════════════════════════════
console.log(`── 7. Equivalência: roda 2 com 3 filtros = roda 30 ──\n`);

// Na roda 30, os 8 spokes são os coprimos de 30
// Na roda 2 com filtros de 3,5,7: os 48 sobreviventes do período 105
// são exatamente os coprimos de 210!
// Cada 15 giros da roda 2 = 30 números = 1 giro da roda 30

console.log(`  Roda 2 + filtros {3,5,7} sobre período 105:`);
console.log(`    → 48 sobreviventes por período`);
console.log(`    → Período de 105 giros = 210 números`);
console.log(`    → 48 coprimos de 210 = φ(210) ✓\n`);

console.log(`  Roda 30 (8 spokes) × 7 giros:`);
console.log(`    → 8×7 = 56 posições, menos 8 mortas por p=7 = 48 ✓\n`);

console.log(`  SÃO O MESMO OBJETO visto de perspectivas diferentes!`);
console.log(`  Roda 2: 1 spoke × filtros explícitos`);
console.log(`  Roda 30: 8 spokes × filtros implícitos (já incorporados)\n`);

// ══════════════════════════════════════════════
// SÍNTESE
// ══════════════════════════════════════════════
console.log(`${'═'.repeat(70)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(70)}\n`);
console.log(`  1. g₀ = (p-1)/2 — a fórmula mais limpa possível.`);
console.log(`     A posição morta do primo p é o próprio p!\n`);
console.log(`  2. PADRÃO DE MOIRÉ: 3 ciclos (3,5,7) criam interferência`);
console.log(`     com período lcm = 105. Sobrevivem 48 = φ(210).\n`);
console.log(`  3. EQUIVALÊNCIA FUNDAMENTAL: roda 2 + cascata de k filtros`);
console.log(`     = roda P_{k+1}# com spokes pré-filtrados.\n`);
console.log(`  4. A RODA É A CASCATA CONGELADA: cada roda maior é a roda 2`);
console.log(`     com mais camadas da cascata já "embutidas".\n`);
console.log(`  5. IMPLICAÇÃO: não existe diferença fundamental entre rodas.`);
console.log(`     Roda 2, roda 30, roda 2310 — são a MESMA estrutura`);
console.log(`     em diferentes estágios de "cristalização" da cascata.\n`);
