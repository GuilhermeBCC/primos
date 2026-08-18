/**
 * fronteira_impossivel.js
 * 
 * "Não sabendo que era impossível, foi lá e fez."
 * 
 * Investigação sistemática: hipóteses para atravessar as barreiras
 * Nível 1: ✅ Sem divisão (Euler-SPF lookup)
 * Nível 2: ⚠️ Sem iterar intrusos
 * Nível 3: ❌ O(1) por candidato
 * 
 * HIPÓTESES TESTÁVEIS:
 * H1: Cascata com early-exit → média O(1) testes por candidato?
 * H2: Máscara bitmap combinada → O(φ) via bitwise OR?
 * H3: Herança de padrão → domínio k predito por k-1?
 * H4: Correlação espelho → composto ↔ espelho composto?
 * H5: Tabela residual compacta → lookup O(1) com pré-computação O(φ)?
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
    const status = spokes.map(s => s > 1 && primeSet.has(s) ? 1 : 0); // 1=primo, 0=composto/1
    return { P, pK, spokes, intrusos, primeSet, status, phi: spokes.length };
}

// ============================================================================
// H1: CASCATA COM EARLY-EXIT
// Hipótese: Testando intrusos em ordem, a MÉDIA de testes por candidato é O(1)
// ============================================================================

function H1_cascata(baseRoots) {
    const d = getDomain(baseRoots);
    let totalTests = 0;
    let totalCandidates = 0;
    const testsHist = new Array(d.intrusos.length + 1).fill(0);
    
    for (const s of d.spokes) {
        if (s <= 1) continue;
        totalCandidates++;
        let tests = 0;
        let isComp = false;
        
        for (const p of d.intrusos) {
            tests++;
            if (s % p === 0) { isComp = true; break; } // early exit!
        }
        
        totalTests += tests;
        testsHist[tests]++;
    }
    
    const avg = totalTests / totalCandidates;
    
    // Previsão teórica: E[tests] = Σ ∏(1-1/p_i) para i < j
    let theoretical = 0;
    let prod = 1;
    for (const p of d.intrusos) {
        theoretical += prod;
        prod *= (1 - 1/p);
    }
    theoretical += prod; // os que sobrevivem todos os testes (primos)
    
    console.log(`  H1 — Cascata Early-Exit (P# = ${d.P})`);
    console.log(`    Candidatos: ${totalCandidates}, Intrusos: ${d.intrusos.length}`);
    console.log(`    Total testes: ${totalTests}`);
    console.log(`    MÉDIA testes/candidato: ${avg.toFixed(3)}`);
    console.log(`    Teórico (Σ∏(1-1/p)):   ${theoretical.toFixed(3)}`);
    console.log(`    Se intrusos = ${d.intrusos.length}, razão média/máx: ${(avg / d.intrusos.length * 100).toFixed(1)}%`);
    
    // Distribuição: quantos candidatos foram resolvidos em 1, 2, 3... testes
    console.log(`    Distribuição (primeiros 8):`);
    let cumul = 0;
    for (let t = 1; t <= Math.min(8, d.intrusos.length); t++) {
        cumul += testsHist[t];
        console.log(`      ${t} teste(s): ${testsHist[t]} candidatos (${(cumul/totalCandidates*100).toFixed(1)}% acumulado)`);
    }
    if (d.intrusos.length > 0) {
        console.log(`      ${d.intrusos.length} (todos): ${testsHist[d.intrusos.length]} candidatos (= primos)`);
    }
    console.log();
    
    return avg;
}

// ============================================================================
// H2: MÁSCARA BITMAP — OR de padrões periódicos
// Custo = φ × |intrusos| / wordsize
// ============================================================================

function H2_bitmap(baseRoots) {
    const d = getDomain(baseRoots);
    const phi = d.phi;
    
    // Criar bitmap: 1 = composto, 0 = primo candidato
    const bitmap = new Uint8Array(phi);
    let opsOR = 0;
    
    // Para cada intruso, marcar as posições dos spokes divisíveis por ele
    for (const p of d.intrusos) {
        for (let i = 0; i < phi; i++) {
            if (d.spokes[i] > 1 && d.spokes[i] % p === 0) {
                bitmap[i] = 1;
            }
            opsOR++;
        }
    }
    
    // Contar usando palavras de 32 bits (simulação de bitwise OR)
    const wordSize = 32;
    const words = Math.ceil(phi / wordSize);
    const bitmapOpsSimulated = words * d.intrusos.length;
    
    // Validar
    let errors = 0;
    for (let i = 0; i < phi; i++) {
        const s = d.spokes[i];
        if (s <= 1) continue;
        const isPrime = d.primeSet.has(s);
        const detected = (bitmap[i] === 0);
        if (isPrime !== detected) errors++;
    }
    
    console.log(`  H2 — Bitmap OR (P# = ${d.P})`);
    console.log(`    Ops naive: ${opsOR} = φ × intrusos = ${phi} × ${d.intrusos.length}`);
    console.log(`    Ops com word-32: ${bitmapOpsSimulated} = ${words} words × ${d.intrusos.length} intrusos`);
    console.log(`    Ops/φ naive: ${(opsOR / phi).toFixed(2)}`);
    console.log(`    Ops/φ word-32: ${(bitmapOpsSimulated / phi).toFixed(2)}`);
    console.log(`    Validação: ${errors === 0 ? '✅' : '❌ ' + errors + ' erros'}`);
    console.log();
    
    return bitmapOpsSimulated / phi;
}

// ============================================================================
// H3: HERANÇA DE PADRÃO — prever compostos do domínio k a partir de k-1
// ============================================================================

function H3_heranca(baseRoots) {
    if (baseRoots.length < 3) { console.log('  H3 — Precisa base ≥ [2,3,5]\n'); return; }
    
    const prevRoots = baseRoots.slice(0, -1);
    const newPrime = baseRoots[baseRoots.length - 1];
    const dPrev = getDomain(prevRoots);
    const dCurr = getDomain(baseRoots);
    
    // O padrão do domínio k é: replicar k-1 × newPrime vezes, remover ÷newPrime
    // Mas os INTRUSOS mudam! Domínio k-1 tinha intrusos A, domínio k tem intrusos B
    
    // Quais intrusos são NOVOS? (não existiam no domínio anterior)
    const prevIntSet = new Set(dPrev.intrusos);
    const newIntrusos = dCurr.intrusos.filter(p => !prevIntSet.has(p));
    const sharedIntrusos = dCurr.intrusos.filter(p => prevIntSet.has(p));
    
    // Quantos compostos do domínio atual são explicados APENAS pelos intrusos herdados?
    let explicadosPorHeranca = 0;
    let novos = 0;
    
    for (const s of dCurr.spokes) {
        if (s <= 1) continue;
        if (dCurr.primeSet.has(s)) continue; // é primo, não composto
        
        let hitByShared = false;
        for (const p of sharedIntrusos) {
            if (s % p === 0) { hitByShared = true; break; }
        }
        if (hitByShared) explicadosPorHeranca++;
        else novos++;
    }
    
    const totalComp = dCurr.phi - 1 - (dCurr.spokes.filter(s => s > 1 && dCurr.primeSet.has(s)).length);
    
    console.log(`  H3 — Herança de Padrão (${dPrev.P} → ${dCurr.P})`);
    console.log(`    Intrusos anteriores: ${dPrev.intrusos.length} [${dPrev.intrusos.join(',')}]`);
    console.log(`    Intrusos atuais:     ${dCurr.intrusos.length}`);
    console.log(`    Intrusos herdados:   ${sharedIntrusos.length}`);
    console.log(`    Intrusos NOVOS:      ${newIntrusos.length} [${newIntrusos.slice(0,8).join(',')}${newIntrusos.length > 8 ? '...' : ''}]`);
    console.log(`    Compostos total:     ${totalComp}`);
    console.log(`    Explicados por herança: ${explicadosPorHeranca} (${(explicadosPorHeranca/totalComp*100).toFixed(1)}%)`);
    console.log(`    NOVOS (precisam crivo): ${novos} (${(novos/totalComp*100).toFixed(1)}%)`);
    console.log();
}

// ============================================================================
// H4: CORRELAÇÃO ESPELHO — se s é composto, P#-s também é?
// ============================================================================

function H4_espelho(baseRoots) {
    const d = getDomain(baseRoots);
    
    let bothComp = 0, bothPrime = 0, mixed = 0;
    let pairs = 0;
    
    for (const s of d.spokes) {
        if (s <= 1) continue;
        const mirror = d.P - s;
        if (mirror <= s) continue; // evitar contar duas vezes
        pairs++;
        
        const sIsPrime = d.primeSet.has(s);
        const mIsPrime = d.primeSet.has(mirror);
        
        if (sIsPrime && mIsPrime) bothPrime++;
        else if (!sIsPrime && !mIsPrime) bothComp++;
        else mixed++;
    }
    
    console.log(`  H4 — Correlação Espelho (P# = ${d.P})`);
    console.log(`    Pares espelho: ${pairs}`);
    console.log(`    Ambos primos:    ${bothPrime} (${(bothPrime/pairs*100).toFixed(1)}%)`);
    console.log(`    Ambos compostos: ${bothComp} (${(bothComp/pairs*100).toFixed(1)}%)`);
    console.log(`    Mistos:          ${mixed} (${(mixed/pairs*100).toFixed(1)}%)`);
    
    // Se independentes: P(ambos primos) = π² onde π = fração de primos
    const primeFrac = d.spokes.filter(s => s > 1 && d.primeSet.has(s)).length / (d.phi - 1);
    const expectedBothPrime = primeFrac * primeFrac * pairs;
    const expectedBothComp = (1 - primeFrac) * (1 - primeFrac) * pairs;
    
    console.log(`    Se independentes: ambos primos = ${expectedBothPrime.toFixed(1)}, ambos comp = ${expectedBothComp.toFixed(1)}`);
    console.log(`    Correlação: ${bothPrime > expectedBothPrime * 1.05 ? '↑ POSITIVA (primos se atraem)' : bothPrime < expectedBothPrime * 0.95 ? '↓ NEGATIVA' : '≈ INDEPENDENTE'}`);
    console.log();
}

// ============================================================================
// H5: TABELA RESIDUAL — lookup direto com hash dos resíduos
// ============================================================================

function H5_tabelaResidual(baseRoots) {
    const d = getDomain(baseRoots);
    if (d.intrusos.length === 0) { console.log('  H5 — Sem intrusos\n'); return; }
    
    // Ideia: para cada candidato s, computar um "hash" baseado nos resíduos
    // h(s) = (s mod p1, s mod p2, ..., s mod pJ)
    // Se QUALQUER resíduo é 0, s é composto.
    // Com poucos intrusos, podemos precomputar TUDO numa tabela.
    
    // Custo 1: Quantos bits preciso por candidato?
    const bitsPerCandidate = d.intrusos.length; // 1 bit por intruso (0 = não divide, 1 = divide)
    
    // Custo 2: Posso reduzir testando APENAS os intrusos menores?
    // Quantos candidatos são resolvidos pelo primeiro intruso? Pelos 2 primeiros? etc.
    let unresolved = d.spokes.filter(s => s > 1).length;
    const resolvedByLevel = [];
    const remainingComps = new Set(
        d.spokes.filter(s => s > 1 && !d.primeSet.has(s))
    );
    const found = new Set();
    
    for (let level = 0; level < d.intrusos.length; level++) {
        const p = d.intrusos[level];
        let resolvedThisLevel = 0;
        
        for (const s of d.spokes) {
            if (s <= 1 || found.has(s)) continue;
            if (s % p === 0) {
                found.add(s);
                resolvedThisLevel++;
            }
        }
        
        resolvedByLevel.push({
            primo: p,
            resolved: resolvedThisLevel,
            remaining: remainingComps.size - found.size,
            fracResolved: resolvedThisLevel / unresolved,
        });
        unresolved -= resolvedThisLevel;
    }
    
    console.log(`  H5 — Tabela Residual Incremental (P# = ${d.P})`);
    console.log(`    Intrusos: ${d.intrusos.length}, Candidatos: ${d.phi - 1}`);
    console.log(`    Compostos total: ${remainingComps.size}`);
    console.log();
    console.log(`    Nível | Intruso | Resolvidos | Restam comp | Frac. resolvida`);
    console.log(`    ──────|─────────|────────────|─────────────|────────────────`);
    
    let cumResolved = 0;
    for (let i = 0; i < Math.min(resolvedByLevel.length, 12); i++) {
        const r = resolvedByLevel[i];
        cumResolved += r.resolved;
        console.log(`    ${String(i+1).padStart(5)} | ${String(r.primo).padStart(7)} | ${String(r.resolved).padStart(10)} | ${String(remainingComps.size - cumResolved).padStart(11)} | ${(cumResolved / remainingComps.size * 100).toFixed(1)}%`);
    }
    
    // Quantos intrusos são necessários para resolver 90%, 95%, 99%?
    cumResolved = 0;
    const thresholds = [0.5, 0.75, 0.9, 0.95, 0.99, 1.0];
    const intrusosNeeded = {};
    for (let i = 0; i < resolvedByLevel.length; i++) {
        cumResolved += resolvedByLevel[i].resolved;
        for (const t of thresholds) {
            if (!(t in intrusosNeeded) && cumResolved >= remainingComps.size * t) {
                intrusosNeeded[t] = i + 1;
            }
        }
    }
    
    console.log();
    console.log(`    Intrusos necessários para cobrir X% dos compostos:`);
    for (const t of thresholds) {
        if (t in intrusosNeeded) {
            console.log(`      ${(t*100).toFixed(0)}%: ${intrusosNeeded[t]} intrusos (de ${d.intrusos.length})`);
        }
    }
    console.log();
}

// ============================================================================
// H6: PREDIÇÃO LOCAL — vizinhos preveem status?
// ============================================================================

function H6_predicaoLocal(baseRoots) {
    const d = getDomain(baseRoots);
    
    // Para cada candidato, olhar os K vizinhos mais próximos no espaço dos spokes
    // e ver se a MAIORIA dos vizinhos prevê corretamente o status
    const K = 4;
    let correct = 0, total = 0;
    
    for (let i = K; i < d.spokes.length - K; i++) {
        const s = d.spokes[i];
        if (s <= 1) continue;
        
        // Contar primos entre os K vizinhos de cada lado
        let primosVizinhos = 0;
        for (let j = -K; j <= K; j++) {
            if (j === 0) continue;
            const viz = d.spokes[i + j];
            if (viz > 1 && d.primeSet.has(viz)) primosVizinhos++;
        }
        
        // Prever: se maioria vizinhos é primo, prever primo
        const predicted = (primosVizinhos > K); // mais da metade
        const actual = d.primeSet.has(s);
        
        if (predicted === actual) correct++;
        total++;
    }
    
    console.log(`  H6 — Predição Local (P# = ${d.P}, K=${K} vizinhos cada lado)`);
    console.log(`    Acertos: ${correct}/${total} = ${(correct/total*100).toFixed(1)}%`);
    console.log(`    Baseline (sempre "primo"): ${(d.spokes.filter(s=>s>1&&d.primeSet.has(s)).length/(d.phi-1)*100).toFixed(1)}%`);
    console.log(`    Ganho: ${((correct/total) / (d.spokes.filter(s=>s>1&&d.primeSet.has(s)).length/(d.phi-1)) * 100 - 100).toFixed(1)}% acima do baseline`);
    console.log();
}

// ============================================================================
// EXECUÇÃO
// ============================================================================

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  FRONTEIRA DO IMPOSSÍVEL — 6 Hipóteses Testáveis           █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

const bases = [
    { roots: [2,3,5], label: 'P#=30' },
    { roots: [2,3,5,7], label: 'P#=210' },
    { roots: [2,3,5,7,11], label: 'P#=2310' },
    { roots: [2,3,5,7,11,13], label: 'P#=30030' },
];

// ═══ H1: Cascata ═══
console.log('═'.repeat(70));
console.log('  H1: CASCATA COM EARLY-EXIT — Média de testes é O(1)?');
console.log('═'.repeat(70));
console.log();
const h1results = [];
for (const b of bases) h1results.push(H1_cascata(b.roots));

console.log('  RESUMO H1:');
console.log('  P#      | Intrusos | Média testes | Média/Intrusos');
for (let i = 0; i < bases.length; i++) {
    const d = getDomain(bases[i].roots);
    console.log(`  ${String(d.P).padStart(7)} | ${String(d.intrusos.length).padStart(8)} | ${h1results[i].toFixed(3).padStart(12)} | ${(h1results[i] / Math.max(d.intrusos.length, 1)).toFixed(3)}`);
}
console.log();

// ═══ H2: Bitmap ═══
console.log('═'.repeat(70));
console.log('  H2: BITMAP OR — Custo em operações de palavra');
console.log('═'.repeat(70));
console.log();
for (const b of bases) H2_bitmap(b.roots);

// ═══ H3: Herança ═══
console.log('═'.repeat(70));
console.log('  H3: HERANÇA DE PADRÃO — Quanto do domínio k vem de k-1?');
console.log('═'.repeat(70));
console.log();
for (const b of bases) H3_heranca(b.roots);

// ═══ H4: Espelho ═══
console.log('═'.repeat(70));
console.log('  H4: CORRELAÇÃO ESPELHO — Compostos se espelham?');
console.log('═'.repeat(70));
console.log();
for (const b of bases) H4_espelho(b.roots);

// ═══ H5: Tabela Residual ═══
console.log('═'.repeat(70));
console.log('  H5: TABELA RESIDUAL — Poucos intrusos resolvem quase tudo?');
console.log('═'.repeat(70));
console.log();
for (const b of bases.slice(2)) H5_tabelaResidual(b.roots); // só domínios grandes

// ═══ H6: Predição Local ═══
console.log('═'.repeat(70));
console.log('  H6: PREDIÇÃO LOCAL — Vizinhos preveem status?');
console.log('═'.repeat(70));
console.log();
for (const b of bases.slice(1)) H6_predicaoLocal(b.roots);

// ═══ VEREDICTO ═══
console.log('█'.repeat(70));
console.log('  VEREDICTO FINAL');
console.log('█'.repeat(70));
console.log();
console.log('  Nível 1 (sem divisão):     ✅ RESOLVIDO — Euler-SPF lookup');
console.log('  Nível 2 (sem iterar):      Resultado das hipóteses acima');
console.log('  Nível 3 (O(1)/candidato):  Resultado das hipóteses acima');
console.log();
