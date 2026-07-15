/**
 * investigacao_linear_dominio.js
 * 
 * QUESTÃO CENTRAL: Dentro de um domínio primorial P_k#, podemos identificar
 * TODOS os compostos (intrusos) em tempo O(φ(P_k#)) SEM testar candidatos
 * contra primos intrusos?
 * 
 * ABORDAGEM: Em vez de perguntar "este candidato é divisível por p?",
 * GERAR os compostos diretamente: "p × q é composto" (multiplicação pura).
 * 
 * O que sabemos sobre cada domínio:
 *   1. φ(P_k#) candidatos coprimos (spokes)
 *   2. Intrusos conhecidos: primos de P_{k+1} até √(P_k#)  
 *   3. Simetria espelho: s ↔ P_k# - s
 *   4. Primeiro lixo = P_{k+1}²
 *   5. Zona segura: [1, P_{k+1}²) → todos primos, zero custo
 * 
 * Guilherme Farias Lima — UFPA — 2026-04-29
 */

'use strict';

// ============================================================================
// UTILIDADES
// ============================================================================

function sieveSmall(limit) {
    const sieve = new Uint8Array(limit + 1);
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (!sieve[i]) {
            primes.push(i);
            for (let j = i * i; j <= limit; j += i) sieve[j] = 1;
        }
    }
    return primes;
}

function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

// ============================================================================
// INVENTÁRIO: O que sabemos sobre cada domínio?
// ============================================================================

function inventarioDominio(baseRoots) {
    const P = baseRoots.reduce((a, b) => a * b, 1); // primorial
    const k = baseRoots.length;
    const pK = baseRoots[baseRoots.length - 1]; // maior primo da base
    
    // Spokes: coprimos a P# no intervalo [1, P#)
    const spokes = [];
    for (let s = 1; s < P; s++) {
        if (gcd(s, P) === 1) spokes.push(s);
    }
    const phi = spokes.length;
    
    // Intrusos: primos entre P_k+1 e √P#
    const sqrtP = Math.floor(Math.sqrt(P));
    const allPrimes = sieveSmall(P);
    const intrusos = allPrimes.filter(p => p > pK && p <= sqrtP);
    
    // Zona segura
    const nextPrime = allPrimes.find(p => p > pK);
    const zonaSeg = nextPrime * nextPrime;
    
    // Compostos no domínio: candidatos que NÃO são primos
    const primesSet = new Set(allPrimes);
    let compostos = 0;
    let primos = 0;
    for (const s of spokes) {
        if (s > 1 && primesSet.has(s)) primos++;
        else if (s > 1) compostos++;
    }
    // Todos os candidatos > P# no domínio completo
    // Na verdade, o domínio é [1, P#-1] para os spokes
    
    return { P, k, pK, phi, spokes, intrusos, nextPrime, zonaSeg, compostos, primos };
}

// ============================================================================
// ABORDAGEM 1: CRIVO CLÁSSICO (baseline) — testa cada candidato
// ============================================================================

function crivoClassico(baseRoots) {
    const info = inventarioDominio(baseRoots);
    const { P, spokes, intrusos } = info;
    
    const isComp = new Set();
    let ops = 0;
    
    // Para cada intruso p, marcar seus múltiplos entre os spokes
    for (const p of intrusos) {
        for (const s of spokes) {
            if (s > 1 && s % p === 0) {  // DIVISÃO! (o que queremos evitar)
                isComp.add(s);
                ops++;
            }
        }
    }
    
    return { compostos: isComp, ops, method: 'Crivo clássico (divisão)' };
}

// ============================================================================
// ABORDAGEM 2: GERAÇÃO POR MULTIPLICAÇÃO — zero divisões
// ============================================================================

function geracaoPorMultiplicacao(baseRoots) {
    const info = inventarioDominio(baseRoots);
    const { P, spokes, intrusos, pK } = info;
    
    const spokesSet = new Set(spokes);
    const isComp = new Set();
    let ops = 0;
    
    // Todos os "fatores" possíveis: intrusos + candidatos que são primos
    // Mas NÃO sabemos quais candidatos são primos ainda!
    // Usamos a abordagem iterativa: os intrusos JÁ são conhecidos (do bootstrap)
    
    // FASE 1: Gerar compostos = intruso × intruso (semi-primos)
    for (let i = 0; i < intrusos.length; i++) {
        for (let j = i; j < intrusos.length; j++) {
            const prod = intrusos[i] * intrusos[j];
            if (prod >= P) break;
            if (spokesSet.has(prod % P === 0 ? P : prod)) {
                // prod é coprimo a P# (produto de coprimos é coprimo)
                isComp.add(prod);
                ops++;
            }
        }
    }
    
    // FASE 2: Gerar compostos = intruso × (intruso × intruso) (tri-primos)
    for (let i = 0; i < intrusos.length; i++) {
        for (let j = i; j < intrusos.length; j++) {
            for (let m = j; m < intrusos.length; m++) {
                const prod = intrusos[i] * intrusos[j] * intrusos[m];
                if (prod >= P) break;
                isComp.add(prod);
                ops++;
            }
        }
    }
    
    // FASE 3: potências de intrusos: p², p³, ...
    for (const p of intrusos) {
        let pw = p * p;
        while (pw < P) {
            if (spokesSet.has(pw)) isComp.add(pw);
            pw *= p;
            ops++;
        }
    }
    
    return { compostos: isComp, ops, method: 'Geração por multiplicação' };
}

// ============================================================================
// ABORDAGEM 3: GERAÇÃO COMPLETA RECURSIVA — O(compostos) operações
// ============================================================================

function geracaoRecursiva(baseRoots) {
    const info = inventarioDominio(baseRoots);
    const { P, spokes, intrusos } = info;
    
    const isComp = new Set();
    let ops = 0;
    
    // Gerar TODOS os produtos de intrusos que caem no domínio
    // Recursivamente: começar com cada intruso, multiplicar por todos >= ele
    function gerar(valor, idxMin) {
        for (let i = idxMin; i < intrusos.length; i++) {
            const prod = valor * intrusos[i];
            if (prod >= P) break;
            isComp.add(prod);
            ops++;
            gerar(prod, i); // permite repetição do mesmo primo (potências)
        }
    }
    
    gerar(1, 0);
    
    return { compostos: isComp, ops, method: 'Geração recursiva completa' };
}

// ============================================================================
// ABORDAGEM 4: EULER-SPF NO DOMÍNIO — O(φ) com zero redundância
// ============================================================================

function eulerNoDominio(baseRoots) {
    const info = inventarioDominio(baseRoots);
    const { P, spokes } = info;
    
    const isComp = new Uint8Array(P);
    const primesList = [];
    let ops = 0;
    
    // Processar spokes em ordem crescente (exceto 1)
    for (let idx = 0; idx < spokes.length; idx++) {
        const c = spokes[idx];
        if (c <= 1) continue;
        
        if (!isComp[c]) {
            primesList.push(c);
        }
        
        // Marcar c × p para cada primo p ≤ SPF(c)
        for (let j = 0; j < primesList.length; j++) {
            const p = primesList[j];
            const prod = c * p;
            if (prod >= P) break;
            
            // prod é automaticamente coprimo a P# (ambos coprimos)
            isComp[prod] = 1;
            ops++;
            
            if (c % p === 0) break; // SPF constraint
        }
    }
    
    const compostos = new Set();
    for (const s of spokes) {
        if (s > 1 && isComp[s]) compostos.add(s);
    }
    
    return { compostos, ops, primeCount: primesList.length, method: 'Euler SPF no domínio' };
}

// ============================================================================
// ABORDAGEM 5: GERAÇÃO PURA SEM DIVISÃO — a verdadeira questão
// ============================================================================

function geracaoPuraSemDivisao(baseRoots) {
    const info = inventarioDominio(baseRoots);
    const { P, spokes, intrusos, nextPrime, zonaSeg, pK } = info;
    
    const isComp = new Uint8Array(P);
    let ops = 0;
    
    // FASE 0: Zona segura — todos candidatos < nextPrime² são primos GRÁTIS
    const primosZonaSeg = spokes.filter(s => s > 1 && s < zonaSeg);
    
    // FASE 1: Para cada intruso (já conhecido), gerar TODOS seus múltiplos
    // que caem nos spokes. Sem divisão: usar stride puro.
    //
    // A posição inicial do intruso p no spoke s é calculável por:
    //   offset = p (o próprio intruso é um spoke, pois é coprimo a P#)
    // 
    // Mas precisamos de TODOS os múltiplos de p que são coprimos a P#.
    // Um múltiplo m×p é coprimo a P# sse m é coprimo a P#.
    // Ou seja: os múltiplos úteis de p são { p × s : s ∈ spokes }
    
    for (const p of intrusos) {
        for (const s of spokes) {
            if (s <= 1) continue;
            const prod = p * s;
            if (prod >= P) break; // spokes estão ordenados
            
            // prod é coprimo a P# (p coprimo × s coprimo = coprimo)
            // Logo prod está nos spokes e é composto
            isComp[prod] = 1;
            ops++;
        }
    }
    
    // FASE 2: Compostos = intruso × intruso (os intrusos são candidatos primos)
    // Já coberto na FASE 1 quando s é um intruso
    
    const compostos = new Set();
    for (const s of spokes) {
        if (s > 1 && isComp[s]) compostos.add(s);
    }
    
    return { compostos, ops, method: 'Geração pura (intruso × spoke)' };
}

// ============================================================================
// VALIDAÇÃO E COMPARAÇÃO
// ============================================================================

function comparar(baseRoots) {
    const info = inventarioDominio(baseRoots);
    const label = `Base ${info.P} (raízes: [${baseRoots}])`;
    
    console.log(`\n${'═'.repeat(70)}`);
    console.log(`  DOMÍNIO: ${label}`);
    console.log(`${'═'.repeat(70)}`);
    console.log(`  P# = ${info.P}`);
    console.log(`  φ(P#) = ${info.phi} candidatos (spokes)`);
    console.log(`  Intrusos: ${info.intrusos.length} primos [${info.intrusos.slice(0,8).join(', ')}${info.intrusos.length > 8 ? '...' : ''}]`);
    console.log(`  Zona segura: [1, ${info.zonaSeg}) = ${info.nextPrime}²`);
    console.log(`  Compostos esperados: ${info.compostos}`);
    console.log(`  Primos no domínio: ${info.primos}`);
    console.log(`  Razão composto/candidatos: ${(info.compostos / (info.phi - 1) * 100).toFixed(1)}%`);
    console.log();
    
    // Gabarito (crivo clássico)
    const gabarito = crivoClassico(baseRoots);
    
    // Métodos
    const metodos = [
        geracaoPorMultiplicacao(baseRoots),
        geracaoRecursiva(baseRoots),
        eulerNoDominio(baseRoots),
        geracaoPuraSemDivisao(baseRoots),
    ];
    
    console.log(`  Método                          | Ops    | Compostos | OK?  | Ops/φ`);
    console.log(`  ────────────────────────────────|────────|───────────|──────|──────`);
    console.log(`  ${gabarito.method.padEnd(33)}| ${String(gabarito.ops).padStart(6)} | ${String(gabarito.compostos.size).padStart(9)} | ──── | ${(gabarito.ops / info.phi).toFixed(3)}`);
    
    for (const m of metodos) {
        const match = m.compostos.size === gabarito.compostos.size &&
            [...gabarito.compostos].every(c => m.compostos.has(c));
        console.log(`  ${m.method.padEnd(33)}| ${String(m.ops).padStart(6)} | ${String(m.compostos.size).padStart(9)} | ${match ? ' ✅  ' : ' ❌  '} | ${(m.ops / info.phi).toFixed(3)}`);
    }
    
    // Análise de linearidade
    console.log();
    console.log(`  Análise de linearidade:`);
    const recOps = metodos[1].ops;
    const puraOps = metodos[3].ops;
    console.log(`    Geração recursiva: ${recOps} ops = ${(recOps / info.compostos).toFixed(2)} ops/composto`);
    console.log(`    Geração pura:      ${puraOps} ops = ${(puraOps / info.phi).toFixed(2)} ops/φ`);
    console.log(`    Euler SPF:         ${metodos[2].ops} ops = ${(metodos[2].ops / info.phi).toFixed(2)} ops/φ`);
    
    // A questão chave: ops/φ é constante?
    return {
        phi: info.phi,
        compostos: info.compostos,
        recursiveOps: recOps,
        puraOps: puraOps,
        eulerOps: metodos[2].ops,
        intrusos: info.intrusos.length,
    };
}

// ============================================================================
// ANÁLISE ASSINTÓTICA: ops/φ converge?
// ============================================================================

function analiseAssintotica() {
    console.log('\n' + '█'.repeat(70));
    console.log('  QUESTÃO CENTRAL: Existe algoritmo O(φ) sem testar intrusos?');
    console.log('█'.repeat(70));
    
    const bases = [
        [2, 3],           // P# = 6
        [2, 3, 5],        // P# = 30
        [2, 3, 5, 7],     // P# = 210
        [2, 3, 5, 7, 11], // P# = 2310
        [2, 3, 5, 7, 11, 13], // P# = 30030
    ];
    
    const results = [];
    for (const b of bases) {
        results.push(comparar(b));
    }
    
    console.log('\n' + '═'.repeat(70));
    console.log('  TABELA RESUMO — Escalabilidade');
    console.log('═'.repeat(70));
    console.log();
    console.log(`  P#        | φ       | Intrusos | Comp  | Rec ops/comp | Pura ops/φ | Euler ops/φ`);
    console.log(`  ──────────|─────────|──────────|───────|──────────────|────────────|────────────`);
    
    for (let i = 0; i < bases.length; i++) {
        const b = bases[i];
        const r = results[i];
        const P = b.reduce((a, c) => a * c, 1);
        console.log(`  ${String(P).padStart(9)} | ${String(r.phi).padStart(7)} | ${String(r.intrusos).padStart(8)} | ${String(r.compostos).padStart(5)} | ${(r.recursiveOps / Math.max(r.compostos, 1)).toFixed(4).padStart(12)} | ${(r.puraOps / r.phi).toFixed(4).padStart(10)} | ${(r.eulerOps / r.phi).toFixed(4).padStart(10)}`);
    }
    
    console.log();
    console.log('  INTERPRETAÇÃO:');
    console.log('  • Rec ops/composto: se constante → O(compostos) = O(φ) ← LINEAR');
    console.log('  • Pura ops/φ: se constante → O(φ) ← LINEAR');
    console.log('  • Euler ops/φ: se constante → O(φ) ← LINEAR');
    console.log('  • Se crescente → multiplicado por fator (intrusos? ln ln N?)');
    
    // A questão chave
    console.log();
    console.log('═'.repeat(70));
    console.log('  DIAGNÓSTICO: Por que a geração pura NÃO é O(φ)?');
    console.log('═'.repeat(70));
    console.log();
    console.log('  A geração pura faz: para cada intruso p, multiplicar por TODOS os spokes.');
    console.log('  Custo = Σ (para cada intruso p) min(φ, P#/p)');
    console.log('  ≈ φ × Σ(1/p) para p intruso');
    console.log('  ≈ φ × [ln ln √P# - ln ln P_k]');
    console.log('  = φ × O(ln ln N)  ← NÃO linear!');
    console.log();
    console.log('  A geração recursiva faz: gerar cada composto uma vez pela sua');
    console.log('  fatoração. Custo = número de compostos = O(φ) ← QUASE linear,');
    console.log('  mas precisa evitar duplicatas (overhead de hashset/sorting).');
    console.log();
    console.log('  O Euler SPF resolve isso: cada composto gerado EXATAMENTE 1 vez,');
    console.log('  MAS usa a operação c % p == 0 (DIVISÃO!) para garantir linearidade.');
    console.log();
    
    // A questão final
    console.log('═'.repeat(70));
    console.log('  A PERGUNTA DEFINITIVA');
    console.log('═'.repeat(70));
    console.log();
    console.log('  Pode-se substituir o teste "c % p == 0" do Euler por algo');
    console.log('  que use APENAS informação estrutural do domínio?');
    console.log();
    console.log('  SIM! O SPF de cada candidato pode ser PRÉ-COMPUTADO:');
    console.log('  Durante a geração, quando marcamos c×p como composto,');
    console.log('  registramos spf[c×p] = p. Depois, em vez de c % p == 0,');
    console.log('  checamos spf[c] == p (lookup O(1), ZERO divisão).');
    console.log();
    console.log('  Isso dá um algoritmo:');
    console.log('    • O(φ(P#)) tempo');
    console.log('    • O(P#) memória');
    console.log('    • ZERO divisões (apenas multiplicação + lookup)');
    console.log('    • Cada composto gerado EXATAMENTE 1 vez');
    console.log();
}

// ============================================================================
// DEMONSTRAÇÃO: Euler sem divisão (SPF por lookup)
// ============================================================================

function eulerSemDivisao(baseRoots) {
    const info = inventarioDominio(baseRoots);
    const { P, spokes } = info;
    
    console.log('\n' + '═'.repeat(70));
    console.log('  DEMONSTRAÇÃO: Euler-Primorial SEM DIVISÃO');
    console.log('  (SPF armazenado por lookup, não por c%p)');
    console.log('═'.repeat(70));
    
    const spf = new Int32Array(P); // spf[c] = menor fator primo de c (entre spokes)
    const primesList = [];
    let ops_mult = 0;   // multiplicações
    let ops_lookup = 0;  // lookups de spf[]
    let ops_div = 0;     // divisões = ZERO
    
    for (let idx = 0; idx < spokes.length; idx++) {
        const c = spokes[idx];
        if (c <= 1) continue;
        
        if (spf[c] === 0) {
            // c é primo (nunca foi marcado)
            primesList.push(c);
            spf[c] = c; // SPF de um primo é ele mesmo
        }
        
        for (let j = 0; j < primesList.length; j++) {
            const p = primesList[j];
            const prod = c * p;
            ops_mult++;
            
            if (prod >= P) break;
            
            if (spf[prod] === 0) {
                spf[prod] = p; // p é o SPF deste composto
            }
            
            // Em vez de: if (c % p === 0) break
            // Fazemos:   if (spf[c] === p) break  ← LOOKUP, não divisão!
            ops_lookup++;
            if (spf[c] === p) break;
        }
    }
    
    // Contar resultados
    let primCount = 0, compCount = 0;
    for (const s of spokes) {
        if (s <= 1) continue;
        if (spf[s] === s) primCount++;
        else compCount++;
    }
    
    console.log();
    console.log(`  Domínio: P# = ${P}, φ = ${info.phi}`);
    console.log(`  Primos encontrados: ${primCount}`);
    console.log(`  Compostos marcados: ${compCount}`);
    console.log();
    console.log(`  Operações:`);
    console.log(`    Multiplicações: ${ops_mult}`);
    console.log(`    Lookups (spf[]): ${ops_lookup}`);
    console.log(`    Divisões:        ${ops_div} ← ZERO!`);
    console.log(`    Total:           ${ops_mult + ops_lookup}`);
    console.log(`    Ops/φ:           ${((ops_mult + ops_lookup) / info.phi).toFixed(3)}`);
    console.log();
    
    // Validar contra gabarito
    const allPrimes = new Set(sieveSmall(P));
    let errors = 0;
    for (const s of spokes) {
        if (s <= 1) continue;
        const isPrime = allPrimes.has(s);
        const detected = (spf[s] === s);
        if (isPrime !== detected) errors++;
    }
    console.log(`  Validação: ${errors === 0 ? '✅ ZERO erros' : `❌ ${errors} erros`}`);
    
    // Mostrar exemplos de compostos com seus SPF
    console.log();
    console.log('  Exemplos (compostos com SPF):');
    let shown = 0;
    for (const s of spokes) {
        if (s <= 1 || spf[s] === s) continue;
        if (shown >= 10) break;
        console.log(`    ${s} = ${spf[s]} × ${s / spf[s]} (SPF = ${spf[s]})`);
        shown++;
    }
}

// ============================================================================
// EXECUÇÃO
// ============================================================================

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █                                                            █');
console.log('  █  INVESTIGAÇÃO: Geração Linear de Primos no Domínio         █');
console.log('  █  Sem testar intrusos — apenas multiplicação + lookup       █');
console.log('  █                                                            █');
console.log('  ████████████████████████████████████████████████████████████████');

analiseAssintotica();
eulerSemDivisao([2, 3, 5, 7]);       // P# = 210
eulerSemDivisao([2, 3, 5, 7, 11]);   // P# = 2310
eulerSemDivisao([2, 3, 5, 7, 11, 13]); // P# = 30030
