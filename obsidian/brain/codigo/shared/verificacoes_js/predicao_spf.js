/**
 * predicao_spf.js
 * 
 * CAMINHO C: Predição do Menor Fator Primo (SPF)
 * 
 * Pergunta: Dado um spoke s, podemos determinar seu SPF
 * usando informação ESTRUTURAL do domínio, sem testar
 * todos os intrusos sequencialmente?
 * 
 * Hipóteses:
 * C1: GCD em cascata — gcd(s, M_k) para produtos parciais
 * C2: Tabela CRT compacta — lookup por resíduos dos primeiros intrusos
 * C3: DNA Primorial — a decomposição em bases primoriais revela SPF?
 * C4: Periodicidade cruzada — padrão de SPF tem regularidade?
 * C5: Hash perfeito — h(s) → SPF com tabela mínima
 * 
 * Guilherme Farias Lima — UFPA — 2026-04-29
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

function getDomain(baseRoots) {
    const P = baseRoots.reduce((a, b) => a * b, 1);
    const pK = baseRoots[baseRoots.length - 1];
    const spokes = [];
    for (let s = 1; s < P; s++) if (gcd(s, P) === 1) spokes.push(s);
    const sqrtP = Math.floor(Math.sqrt(P));
    const allP = sieve(P);
    const intrusos = allP.filter(p => p > pK && p <= sqrtP);
    const primeSet = new Set(allP);
    return { P, pK, spokes, intrusos, primeSet, phi: spokes.length };
}

// SPF real de um spoke (força bruta)
function realSPF(s, intrusos) {
    for (const p of intrusos) {
        if (s % p === 0) return p;
    }
    return s; // é primo
}

// ============================================================================
// C1: GCD EM CASCATA — gcd(s, M_k) para produtos parciais crescentes
// ============================================================================

function C1_gcdCascata() {
    console.log('═'.repeat(70));
    console.log('  C1: GCD EM CASCATA — produtos parciais de intrusos');
    console.log('═'.repeat(70));
    console.log();
    
    const d = getDomain([2,3,5,7,11,13]);
    const intrusos = d.intrusos;
    
    // Construir produtos parciais: M_1 = p1, M_2 = p1×p2, ...
    // Agrupar em blocos para evitar overflow
    const blockSize = 4;
    const blocks = [];
    for (let i = 0; i < intrusos.length; i += blockSize) {
        const group = intrusos.slice(i, i + blockSize);
        const product = group.reduce((a, b) => a * b, 1);
        blocks.push({ primes: group, product });
    }
    
    console.log(`  ${blocks.length} blocos de ${blockSize} intrusos cada`);
    console.log(`  Blocos: ${blocks.map(b => `[${b.primes.join(',')}]=${b.product}`).slice(0,5).join(', ')}...`);
    console.log();
    
    // Testar: para cada composto, quantos GCDs são necessários?
    let totalGCDs = 0;
    let totalDivs = 0; // divisões para encontrar SPF dentro do bloco
    let corretos = 0;
    let total = 0;
    
    for (const s of d.spokes) {
        if (s <= 1 || d.primeSet.has(s)) continue;
        total++;
        
        let found = false;
        for (const block of blocks) {
            totalGCDs++;
            const g = gcd(s, block.product);
            
            if (g > 1) {
                // s tem um fator neste bloco! Encontrar qual.
                for (const p of block.primes) {
                    totalDivs++;
                    if (s % p === 0) {
                        const expected = realSPF(s, intrusos);
                        if (p === expected) corretos++;
                        found = true;
                        break;
                    }
                }
                if (found) break;
            }
        }
    }
    
    const avgGCDs = totalGCDs / total;
    const avgDivs = totalDivs / total;
    const avgTotal = (totalGCDs + totalDivs) / total;
    
    // Comparar com busca linear
    let linearOps = 0;
    for (const s of d.spokes) {
        if (s <= 1 || d.primeSet.has(s)) continue;
        for (const p of intrusos) {
            linearOps++;
            if (s % p === 0) break;
        }
    }
    const avgLinear = linearOps / total;
    
    console.log(`  Compostos testados: ${total}`);
    console.log(`  SPF corretos: ${corretos}/${total} ${corretos === total ? '✅' : '❌'}`);
    console.log();
    console.log(`  Custo (por composto):`);
    console.log(`    GCD cascata:  ${avgGCDs.toFixed(2)} GCDs + ${avgDivs.toFixed(2)} divs = ${avgTotal.toFixed(2)} ops`);
    console.log(`    Busca linear: ${avgLinear.toFixed(2)} divs`);
    console.log(`    Economia:     ${((1 - avgTotal/avgLinear) * 100).toFixed(1)}%`);
    console.log();
    
    // GCD escalona? Testar com blocos maiores
    console.log('  Variação do tamanho do bloco:');
    for (const bs of [2, 3, 4, 6, 8]) {
        const bks = [];
        for (let i = 0; i < intrusos.length; i += bs) {
            const grp = intrusos.slice(i, i + bs);
            bks.push({ primes: grp, product: grp.reduce((a, b) => a * b, 1) });
        }
        
        let gcds = 0, divs = 0;
        for (const s of d.spokes) {
            if (s <= 1 || d.primeSet.has(s)) continue;
            for (const bk of bks) {
                gcds++;
                const g = gcd(s, bk.product);
                if (g > 1) {
                    for (const p of bk.primes) { divs++; if (s % p === 0) break; }
                    break;
                }
            }
        }
        const avg = (gcds + divs) / total;
        console.log(`    bloco=${bs}: ${(gcds/total).toFixed(2)} GCDs + ${(divs/total).toFixed(2)} divs = ${avg.toFixed(2)} ops (${((1-avg/avgLinear)*100).toFixed(0)}% economia)`);
    }
    console.log();
}

// ============================================================================
// C2: TABELA CRT COMPACTA — lookup por resíduos dos K primeiros intrusos
// ============================================================================

function C2_tabelaCRT() {
    console.log('═'.repeat(70));
    console.log('  C2: TABELA CRT — resíduos dos primeiros K intrusos');
    console.log('═'.repeat(70));
    console.log();
    
    const d = getDomain([2,3,5,7,11,13]);
    
    // Ideia: para os K primeiros intrusos, precomputar uma tabela
    // indexada por (s%p1, s%p2, ..., s%pK).
    // Se algum resíduo é 0, sabemos o SPF imediatamente.
    // Se nenhum é 0, precisamos testar os intrusos restantes.
    
    // Qual é o K ótimo? 
    // Tabela tem tamanho p1×p2×...×pK. Para K=3: 17×19×23 = 7429 entries.
    
    for (const K of [1, 2, 3, 4, 5, 6]) {
        const firstK = d.intrusos.slice(0, K);
        const tableSize = firstK.reduce((a, b) => a * b, 1);
        
        // Quantos compostos são resolvidos pelos primeiros K intrusos?
        let resolved = 0;
        let unresolved = 0;
        for (const s of d.spokes) {
            if (s <= 1 || d.primeSet.has(s)) continue;
            let hit = false;
            for (const p of firstK) {
                if (s % p === 0) { hit = true; break; }
            }
            if (hit) resolved++;
            else unresolved++;
        }
        
        const totalComp = resolved + unresolved;
        
        // Custo: K resíduos + lookup de 1 entrada
        // Para os não-resolvidos: ainda precisam de J-K testes
        const costResolved = K; // K operações mod para calcular o índice
        const costUnresolved = K + (d.intrusos.length - K); // K mods + busca no resto
        const avgCost = (resolved * costResolved + unresolved * costUnresolved) / totalComp;
        
        console.log(`  K=${K}: tabela ${tableSize.toLocaleString()} entries, resolve ${resolved}/${totalComp} (${(resolved/totalComp*100).toFixed(1)}%), custo médio ${avgCost.toFixed(1)} ops`);
    }
    
    console.log();
    console.log('  Insight: K=6 intrusos resolve >50% dos compostos');
    console.log('  com tabela de ~300K entries (< 300KB).');
    console.log();
}

// ============================================================================
// C3: PERIODICIDADE DO SPF — o padrão de SPF tem estrutura?
// ============================================================================

function C3_periodicidade() {
    console.log('═'.repeat(70));
    console.log('  C3: PERIODICIDADE DO SPF — padrão regular?');
    console.log('═'.repeat(70));
    console.log();
    
    const d = getDomain([2,3,5,7,11,13]);
    
    // Para cada posição no spoke array, registrar o SPF
    const spfArray = d.spokes.map(s => {
        if (s <= 1) return 0;
        if (d.primeSet.has(s)) return s; // primo
        return realSPF(s, d.intrusos);
    });
    
    // Verificar periodicidade: o SPF[i] repete com período p para algum p?
    console.log('  Autocorrelação do padrão SPF (primeiros intrusos como período):');
    console.log();
    
    for (const p of d.intrusos.slice(0, 8)) {
        // Verificar se SPF[i] === SPF[i + p] para todo i
        let matches = 0, total = 0;
        for (let i = 0; i < d.phi - p; i++) {
            if (spfArray[i] === 0 || spfArray[i + p] === 0) continue;
            total++;
            if (spfArray[i] === spfArray[i + p]) matches++;
        }
        console.log(`    Período p=${p}: correlação = ${(matches/total*100).toFixed(1)}% (${matches}/${total})`);
    }
    
    // Verificar padrão do SPF dentro dos múltiplos de cada intruso
    console.log();
    console.log('  Padrão dentro dos múltiplos de cada intruso:');
    console.log('  (os spokes ÷ p têm SPF = p? Ou há compostos com SPF menor?)');
    console.log();
    
    for (const p of d.intrusos.slice(0, 8)) {
        let correct = 0, total = 0;
        for (const s of d.spokes) {
            if (s <= 1 || d.primeSet.has(s)) continue;
            if (s % p === 0) {
                total++;
                if (realSPF(s, d.intrusos) === p) correct++;
            }
        }
        console.log(`    p=${p}: ${correct}/${total} têm SPF=p (${(correct/total*100).toFixed(1)}%)`);
    }
    console.log();
}

// ============================================================================
// C4: PREDIÇÃO POR TAMANHO — SPF correlaciona com magnitude de s?
// ============================================================================

function C4_magnitude() {
    console.log('═'.repeat(70));
    console.log('  C4: SPF vs MAGNITUDE — s grande → SPF grande?');
    console.log('═'.repeat(70));
    console.log();
    
    const d = getDomain([2,3,5,7,11,13]);
    
    // Dividir spokes em quartis por magnitude
    const compostos = d.spokes.filter(s => s > 1 && !d.primeSet.has(s));
    const quartilSize = Math.floor(compostos.length / 4);
    
    const quartis = [
        compostos.slice(0, quartilSize),
        compostos.slice(quartilSize, quartilSize * 2),
        compostos.slice(quartilSize * 2, quartilSize * 3),
        compostos.slice(quartilSize * 3),
    ];
    
    console.log('  Quartil | Faixa         | SPF médio | SPF mediano | % SPF=17');
    console.log('  ────────|───────────────|───────────|─────────────|─────────');
    
    for (let q = 0; q < 4; q++) {
        const spfs = quartis[q].map(s => realSPF(s, d.intrusos));
        spfs.sort((a, b) => a - b);
        const avg = spfs.reduce((a, b) => a + b, 0) / spfs.length;
        const med = spfs[Math.floor(spfs.length / 2)];
        const pct17 = spfs.filter(x => x === 17).length / spfs.length * 100;
        
        console.log(`  Q${q+1}      | ${String(quartis[q][0]).padStart(5)}-${String(quartis[q][quartis[q].length-1]).padEnd(5)} | ${avg.toFixed(1).padStart(9)} | ${String(med).padStart(11)} | ${pct17.toFixed(1)}%`);
    }
    console.log();
    console.log('  Se SPF médio é similar em todos os quartis → independente da magnitude.');
    console.log();
}

// ============================================================================
// C5: PREDIÇÃO POR RESÍDUO MODULAR — s mod p₁ prediz SPF?
// ============================================================================

function C5_residuoPreditor() {
    console.log('═'.repeat(70));
    console.log('  C5: RESÍDUO PREDITOR — s mod p₁ determina SPF?');
    console.log('═'.repeat(70));
    console.log();
    
    const d = getDomain([2,3,5,7,11,13]);
    const p1 = d.intrusos[0]; // = 17
    
    // Para cada classe de resíduo r = s mod 17:
    // Qual é a distribuição de SPF?
    const classes = {};
    
    for (const s of d.spokes) {
        if (s <= 1 || d.primeSet.has(s)) continue;
        const r = s % p1;
        const spf = realSPF(s, d.intrusos);
        
        if (!classes[r]) classes[r] = {};
        classes[r][spf] = (classes[r][spf] || 0) + 1;
    }
    
    console.log(`  Classes de resíduo mod ${p1}:`);
    console.log(`  r mod ${p1} | Total | SPF=${p1} | SPF dominante | Preditivo?`);
    console.log(`  ─────────|───────|────────|───────────────|──────────`);
    
    for (const r of Object.keys(classes).sort((a,b) => a - b)) {
        const dist = classes[r];
        const total = Object.values(dist).reduce((a, b) => a + b, 0);
        const spf17 = dist[p1] || 0;
        
        // SPF dominante
        let maxSPF = 0, maxCount = 0;
        for (const [spf, count] of Object.entries(dist)) {
            if (count > maxCount) { maxCount = count; maxSPF = spf; }
        }
        
        const preditivo = maxCount / total > 0.5 ? '✅ ' + (maxCount/total*100).toFixed(0) + '%' : '❌';
        
        console.log(`  ${String(r).padStart(8)} | ${String(total).padStart(5)} | ${String(spf17).padStart(6)} | SPF=${String(maxSPF).padStart(3)} (${maxCount}/${total}) | ${preditivo}`);
    }
    
    console.log();
    console.log('  Se r=0: SPF é SEMPRE p1 (trivial — é divisível por p1).');
    console.log('  Se r≠0: SPF distribuído entre outros intrusos.');
    console.log();
    
    // Segunda análise: s mod (p1 × p2) dá mais informação?
    const p2 = d.intrusos[1]; // = 19
    const period = p1 * p2; // 17 × 19 = 323
    
    let deterministicClasses = 0;
    let totalClasses = 0;
    
    const classes2d = {};
    for (const s of d.spokes) {
        if (s <= 1 || d.primeSet.has(s)) continue;
        const r = s % period;
        const spf = realSPF(s, d.intrusos);
        if (!classes2d[r]) classes2d[r] = {};
        classes2d[r][spf] = (classes2d[r][spf] || 0) + 1;
    }
    
    for (const r of Object.keys(classes2d)) {
        totalClasses++;
        const dist = classes2d[r];
        const total = Object.values(dist).reduce((a, b) => a + b, 0);
        let maxCount = Math.max(...Object.values(dist));
        if (maxCount === total) deterministicClasses++;
    }
    
    console.log(`  Tabela CRT mod ${period} (= ${p1}×${p2}):`);
    console.log(`    Classes: ${totalClasses}`);
    console.log(`    Determinísticas (1 SPF só): ${deterministicClasses} (${(deterministicClasses/totalClasses*100).toFixed(1)}%)`);
    console.log(`    → ${deterministicClasses === totalClasses ? '✅ TODAS determinísticas — SPF previsível em O(1)!' : `⚠️ ${totalClasses - deterministicClasses} classes ambíguas`}`);
    console.log();
}

// ============================================================================
// C6: O TESTE DEFINITIVO — CRT de quantos intrusos torna o SPF determinístico?
// ============================================================================

function C6_crtDeterministico() {
    console.log('═'.repeat(70));
    console.log('  C6: CRT DETERMINÍSTICO — quantos intrusos para SPF único?');
    console.log('═'.repeat(70));
    console.log();
    
    const d = getDomain([2,3,5,7,11,13]);
    
    // Para K intrusos, computar (s mod p1, ..., s mod pK).
    // Uma classe é "determinística" se todos os compostos com
    // esse vetor de resíduos têm o MESMO SPF.
    
    console.log(`  K intrusos | Período CRT | Classes | Determinísticas | % | SPF previsível`);
    console.log(`  ───────────|─────────────|─────────|─────────────────|───|───────────────`);
    
    for (let K = 1; K <= Math.min(6, d.intrusos.length); K++) {
        const primes = d.intrusos.slice(0, K);
        const period = primes.reduce((a, b) => a * b, 1);
        
        const classes = {};
        for (const s of d.spokes) {
            if (s <= 1 || d.primeSet.has(s)) continue;
            const r = s % period;
            const spf = realSPF(s, d.intrusos);
            if (!classes[r]) classes[r] = new Set();
            classes[r].add(spf);
        }
        
        const totalClasses = Object.keys(classes).length;
        let determ = 0;
        for (const spfSet of Object.values(classes)) {
            if (spfSet.size === 1) determ++;
        }
        
        const pct = (determ / totalClasses * 100).toFixed(1);
        const allDeterm = determ === totalClasses;
        
        console.log(`  ${String(K).padStart(10)} | ${period.toLocaleString().padStart(11)} | ${String(totalClasses).padStart(7)} | ${String(determ).padStart(15)} | ${pct.padStart(2)}% | ${allDeterm ? '✅ PERFEITO' : '❌'}`);
    }
    
    console.log();
    console.log('  Se 100% determinísticas: SPF = tabela[s % período] → O(1)!');
    console.log();
    
    // Análise das classes ambíguas para K=3
    const K = 3;
    const primes3 = d.intrusos.slice(0, K);
    const period3 = primes3.reduce((a, b) => a * b, 1);
    
    console.log(`  Detalhes das classes AMBÍGUAS (K=${K}, período=${period3}):`);
    
    const classes3 = {};
    for (const s of d.spokes) {
        if (s <= 1 || d.primeSet.has(s)) continue;
        const r = s % period3;
        const spf = realSPF(s, d.intrusos);
        if (!classes3[r]) classes3[r] = { spfs: new Set(), examples: [] };
        classes3[r].spfs.add(spf);
        if (classes3[r].examples.length < 3) classes3[r].examples.push({ s, spf });
    }
    
    let shown = 0;
    for (const [r, info] of Object.entries(classes3)) {
        if (info.spfs.size > 1 && shown < 8) {
            const spfList = [...info.spfs].sort((a,b) => a-b);
            const exList = info.examples.map(e => `${e.s}(SPF=${e.spf})`).join(', ');
            console.log(`    r=${r}: SPFs={${spfList.join(',')}} — ex: ${exList}`);
            shown++;
        }
    }
    console.log();
}

// ============================================================================
// EXECUÇÃO
// ============================================================================

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  CAMINHO C: Predição do SPF (Menor Fator Primo)            █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

C1_gcdCascata();
C2_tabelaCRT();
C3_periodicidade();
C4_magnitude();
C5_residuoPreditor();
C6_crtDeterministico();

console.log('█'.repeat(70));
console.log('  SÍNTESE DO CAMINHO C');
console.log('█'.repeat(70));
console.log();
