/**
 * Lixo por giro: quais posições da roda 30 são compostas em cada giro?
 * E POR QUÊ? Qual primo matou cada posição?
 * 
 * node lixo_por_giro.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

const LIMIT = 10000;
const primes = sievePrimes(LIMIT);
const isPrime = new Uint8Array(LIMIT + 1);
for (const p of primes) isPrime[p] = 1;

function smallestPrimeFactor(n) {
    if (n < 2) return 0;
    for (let p = 2; p * p <= n; p++) if (n % p === 0) return p;
    return n;
}

// Spokes da roda de 30 (posições 0-7)
const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];
const spokeIndex = {}; spokes30.forEach((s, i) => spokeIndex[s] = i);

console.log(`\n${'═'.repeat(78)}`);
console.log(`  LIXO POR GIRO — Anatomia dos compostos em cada volta de 30`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: Mapa completo — cada giro, cada spoke
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: Mapa de cada giro (c₃ = volta de 30) ──\n`);
console.log(`  Cada giro tem 8 posições (spokes). ★=primo, número=menor fator primo\n`);

let header = `  ${'Giro'.padStart(5)} ${'Range'.padStart(10)} `;
for (let i = 0; i < 8; i++) header += `  sp${String(spokes30[i]).padStart(2)}`;
header += '  #P  #L  Assassinos';
console.log(header);
console.log(`  ${'─'.repeat(90)}`);

const killersPerGiro = [];

for (let giro = 0; giro < 40; giro++) {
    const start = giro * 30;
    const end = start + 30;
    let line = `  ${String(giro).padStart(5)} ${(start + '-' + end).padStart(10)} `;
    let primeCount = 0, lixoCount = 0;
    const killers = {};
    
    for (const sp of spokes30) {
        const n = start + sp;
        if (n <= 1) { line += '    -'; continue; }
        
        if (isPrime[n]) {
            line += '    ★';
            primeCount++;
        } else {
            const spf = smallestPrimeFactor(n);
            line += String(spf).padStart(5);
            lixoCount++;
            killers[spf] = (killers[spf] || 0) + 1;
        }
    }
    
    const killerStr = Object.entries(killers)
        .sort((a, b) => a[0] - b[0])
        .map(([p, c]) => `${p}×${c}`)
        .join(' ');
    
    line += `  ${String(primeCount).padStart(2)}  ${String(lixoCount).padStart(2)}  ${killerStr}`;
    console.log(line);
    killersPerGiro.push(killers);
}

// ═══════════════════════════════════════════════════════════
// PARTE 2: Decomposição dos compostos — c₁, c₂ e por quê
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 2: Decomposição dos compostos (seed=1) por giro ──\n`);

for (let giro = 1; giro <= 8; giro++) {
    const start = giro * 30;
    console.log(`  Giro ${giro} [${start}–${start + 30}]:`);
    console.log(`  ${'N'.padStart(6)}  ${'Primo?'.padStart(7)}  ${'c₁'.padStart(3)} ${'c₂'.padStart(3)} ${'c₃'.padStart(3)}  ${'N%30'.padStart(5)}  ${'spf'.padStart(4)}  ${'Razão'.padStart(20)}`);
    
    for (let c1 = 0; c1 <= 2; c1++) {
        for (let c2 = 0; c2 <= 4; c2++) {
            const n = 1 + c1 * 2 + c2 * 6 + giro * 30;
            if (n <= 1) continue;
            const ip = isPrime[n];
            const sp = n % 30;
            const spf = ip ? n : smallestPrimeFactor(n);
            
            let reason = '';
            if (c1 === 1) reason = `c₁=1 → 3|N`;
            else if (c1 === 0 && c2 === 4) reason = `c₂=4,c₁=0 → 5|N`;
            else if (c1 === 2 && c2 === 0) reason = `c₂=0,c₁=2 → 5|N`;
            else if (!ip) reason = `${spf}|N (crivo)`;
            else reason = `PRIMO`;
            
            const mark = ip ? '  ★' : '  ·';
            if (!ip || c1 !== 1) { // skip c₁=1 after first giro for brevity
                console.log(`  ${String(n).padStart(6)}  ${mark.padStart(7)}  ${String(c1).padStart(3)} ${String(c2).padStart(3)} ${String(giro).padStart(3)}  ${String(sp).padStart(5)}  ${String(ip ? '-' : spf).padStart(4)}  ${reason}`);
            }
        }
    }
    console.log();
}

// ═══════════════════════════════════════════════════════════
// PARTE 3: Padrão de cada primo assassino — periodicidade
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 3: Periodicidade dos primos assassinos ──\n`);
console.log(`  Cada primo p > 5 mata posições em padrão PERIÓDICO com ciclo p.\n`);

for (const killer of [7, 11, 13, 17, 19, 23]) {
    // Em quais giros e quais spokes este primo mata?
    const kills = [];
    for (let giro = 0; giro < 60; giro++) {
        for (const sp of spokes30) {
            const n = giro * 30 + sp;
            if (n <= 1) continue;
            if (n % killer === 0 && !isPrime[n]) {
                kills.push({ giro, sp, n });
            }
        }
    }
    
    // Mostrar padrão como mapa
    let line = `  p=${String(killer).padStart(2)}: `;
    for (let g = 0; g < 35; g++) {
        const killsInGiro = kills.filter(k => k.giro === g);
        if (killsInGiro.length > 0) {
            line += String(killsInGiro.length);
        } else {
            line += '·';
        }
    }
    
    // Verificar periodicidade
    const giroPattern = kills.map(k => k.giro % killer);
    const uniqueGiros = [...new Set(giroPattern)];
    
    console.log(line + `  ciclo=${killer}`);
    
    // Detalhes dos primeiros hits
    const first = kills.slice(0, 8);
    console.log(`       Primeiros: ${first.map(k => `${k.n}(g${k.giro},sp${k.sp})`).join(', ')}`);
    console.log();
}

// ═══════════════════════════════════════════════════════════
// PARTE 4: Sobreposição — quantos primos atacam cada giro?
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 4: Sobreposição de primos assassinos por giro ──\n`);

// Para cada giro, quais primos > 5 matam pelo menos 1 posição?
console.log(`  ${'Giro'.padStart(5)} ${'#lixo'.padStart(6)} ${'Primos atacando'.padStart(30)} ${'Sobreposição?'.padStart(15)}`);

for (let giro = 1; giro <= 30; giro++) {
    const attackers = new Set();
    let lixoCount = 0;
    
    for (const sp of spokes30) {
        const n = giro * 30 + sp;
        if (isPrime[n]) continue;
        
        // Quais primos > 5 dividem n?
        for (const p of [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]) {
            if (n % p === 0 && n > p) attackers.add(p);
        }
        
        const spf = smallestPrimeFactor(n);
        if (spf > 5) lixoCount++;
    }
    
    const attackerList = [...attackers].sort((a, b) => a - b);
    const overlap = attackerList.length > lixoCount ? 'SIM' : 'não';
    
    console.log(`  ${String(giro).padStart(5)} ${String(lixoCount).padStart(6)} ${attackerList.join(',').padStart(30)} ${overlap.padStart(15)}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 5: O crivo como odômetro — visão unificada
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 5: O Crivo como Odômetro ──\n`);

console.log(`  Cada primo p tem um "ponteiro" que gira com ciclo p no odômetro c₃.`);
console.log(`  Em cada giro, o ponteiro de p aponta para 1 spoke (ou 0 se p²>N).\n`);

// Visualizar: para cada giro, onde os ponteiros de 7, 11, 13 apontam
console.log(`  ${'Giro'.padStart(5)} ${'ptr(7)'.padStart(8)} ${'ptr(11)'.padStart(8)} ${'ptr(13)'.padStart(8)} ${'ptr(17)'.padStart(8)} ${'Resultado'.padStart(10)}`);

for (let giro = 0; giro <= 25; giro++) {
    let line = `  ${String(giro).padStart(5)} `;
    
    for (const killer of [7, 11, 13, 17]) {
        // Quais spokes este primo mata neste giro?
        const killed = [];
        for (const sp of spokes30) {
            const n = giro * 30 + sp;
            if (n > killer && n % killer === 0) killed.push(sp);
        }
        line += (killed.length > 0 ? `sp${killed.join(',')}` : '—').padStart(8);
    }
    
    // Contar primos e lixo no vazio (excluindo mortos por 3 e 5)
    let alive = 0;
    for (const sp of spokes30) {
        const n = giro * 30 + sp;
        if (n > 1 && isPrime[n]) alive++;
    }
    line += `${alive}/8`.padStart(10);
    console.log(line);
}

// ═══════════════════════════════════════════════════════════
// PARTE 6: Previsibilidade — dado o giro, prever lixo
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 6: Previsibilidade — podemos prever quais spokes são lixo? ──\n`);

console.log(`  Para prever se N = giro×30 + spoke é primo, precisamos saber`);
console.log(`  se ALGUM primo p > 5 divide N. Cada p tem ciclo p no giro:\n`);
console.log(`    p=7:  mata spoke s no giro g quando 7|(g×30+s) → g×2+s ≡ 0 mod 7`);
console.log(`    p=11: mata spoke s no giro g quando 11|(g×30+s) → g×8+s ≡ 0 mod 11`);
console.log(`    p=13: mata spoke s no giro g quando 13|(g×30+s) → g×4+s ≡ 0 mod 13\n`);

// Calcular a fórmula exata
for (const p of [7, 11, 13, 17, 19, 23]) {
    const r30 = 30 % p;
    console.log(`  p=${String(p).padStart(2)}: 30 ≡ ${r30} mod ${p}, então g×${r30} + spoke ≡ 0 mod ${p}`);
    
    // Para cada spoke, em quais giros ele é morto por p?
    let spokeKills = '';
    for (const sp of spokes30.slice(0, 4)) {
        // g × r30 ≡ -sp mod p → g ≡ -sp × (r30)^{-1} mod p
        // Encontrar inverso de r30 mod p
        let inv = 1;
        for (let x = 1; x < p; x++) { if ((r30 * x) % p === 0 ? false : (r30 * x) % p === 1) { inv = x; break; } }
        const gMod = (((-sp % p) + p) * inv) % p;
        spokeKills += `sp${sp}→g≡${gMod}(mod ${p}) `;
    }
    console.log(`       ${spokeKills}`);
}

console.log(`\n  CONCLUSÃO SOBRE PREVISIBILIDADE:`);
console.log(`  ╔═══════════════════════════════════════════════════════════════╗`);
console.log(`  ║ SIM, é possível prever se N é primo usando os contadores!   ║`);
console.log(`  ║ MAS isso é EQUIVALENTE ao crivo de Eratóstenes:            ║`);
console.log(`  ║                                                             ║`);
console.log(`  ║ Para cada primo p ≤ √N:                                     ║`);
console.log(`  ║   Verificar se giro×(30 mod p) + spoke ≡ 0 mod p          ║`);
console.log(`  ║                                                             ║`);
console.log(`  ║ Se NENHUM primo p divide N → N é primo.                     ║`);
console.log(`  ║ Isso é exatamente trial division em coordenadas primorial!  ║`);
console.log(`  ║                                                             ║`);
console.log(`  ║ Os contadores NÃO criam atalho — eles são uma RELEITURA   ║`);
console.log(`  ║ do crivo na linguagem do odômetro.                         ║`);
console.log(`  ╚═══════════════════════════════════════════════════════════════╝\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 7: Mas tem algo útil — ELIMINAÇÃO HIERÁRQUICA
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 7: O que os contadores REALMENTE oferecem ──\n`);

// Contar quantos compostos são eliminados por cada "camada"
let total = 0, byBase = 0, by7 = 0, by11 = 0, by13_plus = 0, actualPrimes = 0;

for (let n = 31; n <= 3000; n++) {
    const sp = n % 30;
    if (!spokes30.includes(sp)) { byBase++; total++; continue; }
    total++;
    
    if (isPrime[n]) { actualPrimes++; continue; }
    
    const spf = smallestPrimeFactor(n);
    if (spf === 7) by7++;
    else if (spf === 11) by11++;
    else by13_plus++;
}

const candidates = total - byBase;
console.log(`  Números 31–3000: ${total} total\n`);
console.log(`  Camada 1 (base 2,3,5): ${byBase} eliminados (${(100*byBase/total).toFixed(1)}%)`);
console.log(`     → Posições fora dos spokes. GRÁTIS pelo odômetro.\n`);
console.log(`  Camada 2 (primo 7): ${by7} eliminados (${(100*by7/candidates).toFixed(1)}% dos candidatos)`);
console.log(`     → Padrão PERIÓDICO com ciclo 7 no c₃. Previsível!\n`);
console.log(`  Camada 3 (primo 11): ${by11} eliminados (${(100*by11/candidates).toFixed(1)}% dos candidatos)`);
console.log(`     → Padrão PERIÓDICO com ciclo 11 no c₄. Previsível!\n`);
console.log(`  Camada 4 (primos ≥13): ${by13_plus} eliminados (${(100*by13_plus/candidates).toFixed(1)}% dos candidatos)`);
console.log(`     → Cada primo adicional elimina cada vez MENOS.\n`);
console.log(`  Primos sobreviventes: ${actualPrimes} (${(100*actualPrimes/candidates).toFixed(1)}% dos candidatos)\n`);

console.log(`  ┌────────────────────────────────────────────────────────────────┐`);
console.log(`  │ Os contadores são uma DECOMPOSIÇÃO DO CRIVO em camadas:      │`);
console.log(`  │                                                                │`);
console.log(`  │ c₁ = filtro do primo 3 (elimina 1/3)                         │`);
console.log(`  │ c₂ = filtro do primo 5 (elimina 1/5 dos restantes)           │`);
console.log(`  │ c₃ = filtro do primo 7 (elimina 1/7 dos restantes)           │`);
console.log(`  │ c₄ = filtro do primo 11 (elimina 1/11 dos restantes)         │`);
console.log(`  │ ...                                                            │`);
console.log(`  │ Cada camada é PREVISÍVEL individualmente (periódica).        │`);
console.log(`  │ Mas a SOBREPOSIÇÃO de infinitas camadas = complexidade.      │`);
console.log(`  └────────────────────────────────────────────────────────────────┘\n`);
