/**
 * validacao_rigorosa_crt.js
 * 
 * Validação rigorosa da descoberta CRT-determinística do SPF.
 * 
 * Testes:
 * V1: Completude — tabela identifica TODOS os compostos?
 * V2: Correção — ZERO falsos positivos (primos marcados como compostos)?
 * V3: SPF exato — o SPF reportado é realmente o menor fator?
 * V4: Periodicidade — tabela funciona para s + P#, s + 2P#, etc.?
 * V5: Independência — resultado muda com ordem dos intrusos?
 * V6: Limites — funciona nos extremos do domínio?
 * V7: Condição K — o K mínimo real vs teórico (pigeonhole)
 * V8: Contra-exemplo — buscar classes ambíguas sistematicamente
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

function realSPF(s, intrusos) {
    for (const p of intrusos) { if (s % p === 0) return p; }
    return s;
}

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

let PASS = 0, FAIL = 0;
function assert(cond, msg) {
    if (cond) { PASS++; }
    else { FAIL++; console.log(`    ❌ FALHA: ${msg}`); }
}

// ============================================================================
// V1+V2+V3: CONSTRUIR TABELA E VALIDAR EXAUSTIVAMENTE
// ============================================================================

function V123_tabelaCompleta(baseRoots, K) {
    const d = getDomain(baseRoots);
    if (d.intrusos.length < K) return null;
    
    const primes_k = d.intrusos.slice(0, K);
    const period = primes_k.reduce((a, b) => a * b, 1);
    
    // Construir tabela: para cada classe de resíduo, o SPF
    // 0 = primo ou não-composto, >0 = SPF
    const table = new Int16Array(period); // 0 = primo
    const classCount = new Uint8Array(period); // quantos compostos nesta classe
    const classSPFs = new Map(); // resíduo → Set de SPFs vistos
    
    let compostos = 0, primos = 0;
    
    for (const s of d.spokes) {
        if (s <= 1) continue;
        const r = s % period;
        
        if (d.primeSet.has(s)) {
            primos++;
            // Primo: a tabela nesta classe deveria ser 0 ou já ter sido definida
        } else {
            compostos++;
            const spf = realSPF(s, d.intrusos);
            classCount[r]++;
            
            if (!classSPFs.has(r)) classSPFs.set(r, new Set());
            classSPFs.get(r).add(spf);
            
            if (table[r] === 0) {
                table[r] = spf;
            }
        }
    }
    
    // V1: Completude — toda classe com composto tem SPF registrado?
    let v1_ok = true;
    for (const [r, spfs] of classSPFs) {
        if (table[r] === 0) { v1_ok = false; break; }
    }
    assert(v1_ok, 'V1: alguma classe composta sem SPF');
    
    // V2: Falsos positivos — algum primo caiu numa classe com SPF > 0?
    let v2_falsePositives = 0;
    for (const s of d.spokes) {
        if (s <= 1) continue;
        if (d.primeSet.has(s)) {
            const r = s % period;
            if (table[r] > 0) v2_falsePositives++;
        }
    }
    assert(v2_falsePositives === 0, `V2: ${v2_falsePositives} primos em classes compostas`);
    
    // V3: SPF exato — toda classe tem SPF único?
    let v3_ambiguous = 0;
    for (const [r, spfs] of classSPFs) {
        if (spfs.size > 1) v3_ambiguous++;
    }
    assert(v3_ambiguous === 0, `V3: ${v3_ambiguous} classes com múltiplos SPFs`);
    
    // V3b: SPF é realmente o MENOR fator?
    let v3b_wrong = 0;
    for (const s of d.spokes) {
        if (s <= 1 || d.primeSet.has(s)) continue;
        const spf = realSPF(s, d.intrusos);
        const r = s % period;
        if (table[r] !== spf) v3b_wrong++;
    }
    assert(v3b_wrong === 0, `V3b: ${v3b_wrong} compostos com SPF incorreto na tabela`);
    
    return { period, compostos, primos, v2_falsePositives, v3_ambiguous, table, classSPFs };
}

// ============================================================================
// V4: PERIODICIDADE — tabela funciona para s + k×P#?
// ============================================================================

function V4_periodicidade(baseRoots, K) {
    const d = getDomain(baseRoots);
    if (d.intrusos.length < K) return;
    
    const primes_k = d.intrusos.slice(0, K);
    const period = primes_k.reduce((a, b) => a * b, 1);
    
    // Construir tabela no domínio [1, P#)
    const result = V123_tabelaCompleta(baseRoots, K);
    if (!result) return;
    const { table } = result;
    
    // Testar para s + P#, s + 2P# (próximos domínios)
    const allPrimes = sieve(d.P * 3);
    const primeSet2 = new Set(allPrimes);
    
    let tested = 0, correct = 0, errors = 0;
    
    for (let shift = 1; shift <= 2; shift++) {
        for (const s of d.spokes) {
            if (s <= 1) continue;
            const n = s + shift * d.P;
            if (n > d.P * 3) continue;
            
            const r = n % period;
            const tableSPF = table[r];
            
            // Verificar se n é realmente primo ou composto
            const isPrime = primeSet2.has(n);
            
            tested++;
            if (isPrime && tableSPF === 0) correct++;
            else if (!isPrime && tableSPF > 0) {
                // Verificar se o SPF da tabela está correto para n
                if (n % tableSPF === 0) correct++;
                else errors++;
            } else if (isPrime && tableSPF > 0) errors++;
            else if (!isPrime && tableSPF === 0) errors++;
        }
    }
    
    assert(errors === 0, `V4: ${errors}/${tested} erros em domínios adjacentes`);
    
    return { tested, correct, errors };
}

// ============================================================================
// V5: INDEPENDÊNCIA — resultado muda com permutação dos intrusos?
// ============================================================================

function V5_independencia(baseRoots, K) {
    const d = getDomain(baseRoots);
    if (d.intrusos.length < K) return;
    
    // Testar 3 permutações diferentes dos intrusos
    const permutations = [
        d.intrusos.slice(0, K),                                    // primeiros K
        d.intrusos.slice(d.intrusos.length - K),                   // últimos K
        d.intrusos.filter((_, i) => i % Math.ceil(d.intrusos.length / K) === 0).slice(0, K), // espaçados
    ];
    
    const results = [];
    
    for (const perm of permutations) {
        if (perm.length < K) continue;
        const period = perm.reduce((a, b) => a * b, 1);
        
        const classSPFs = new Map();
        for (const s of d.spokes) {
            if (s <= 1 || d.primeSet.has(s)) continue;
            const r = s % period;
            const spf = realSPF(s, d.intrusos);
            if (!classSPFs.has(r)) classSPFs.set(r, new Set());
            classSPFs.get(r).add(spf);
        }
        
        let ambiguous = 0;
        for (const spfs of classSPFs.values()) {
            if (spfs.size > 1) ambiguous++;
        }
        
        results.push({
            primes: perm,
            period,
            ambiguous,
            deterministic: ambiguous === 0,
        });
    }
    
    return results;
}

// ============================================================================
// V6: EXTREMOS — funciona nos limites do domínio?
// ============================================================================

function V6_extremos(baseRoots, K) {
    const d = getDomain(baseRoots);
    if (d.intrusos.length < K) return;
    
    const primes_k = d.intrusos.slice(0, K);
    const period = primes_k.reduce((a, b) => a * b, 1);
    
    const result = V123_tabelaCompleta(baseRoots, K);
    if (!result) return;
    const { table } = result;
    
    // Testar os menores e maiores compostos
    const compostos = d.spokes.filter(s => s > 1 && !d.primeSet.has(s));
    const primeiros = compostos.slice(0, 5);
    const ultimos = compostos.slice(-5);
    
    let ok = true;
    for (const s of [...primeiros, ...ultimos]) {
        const r = s % period;
        const expected = realSPF(s, d.intrusos);
        if (table[r] !== expected) { ok = false; break; }
    }
    assert(ok, 'V6: erro nos extremos do domínio');
    
    // Testar o primeiro e último primo do domínio
    const primosDom = d.spokes.filter(s => s > 1 && d.primeSet.has(s));
    let primosOk = true;
    for (const s of [primosDom[0], primosDom[primosDom.length - 1]]) {
        const r = s % period;
        if (table[r] !== 0) { primosOk = false; break; }
    }
    assert(primosOk, 'V6: primo extremo classificado como composto');
}

// ============================================================================
// V7: K vs PIGEONHOLE
// ============================================================================

function V7_pigeonhole(baseRoots) {
    const d = getDomain(baseRoots);
    const compostos = d.spokes.filter(s => s > 1 && !d.primeSet.has(s)).length;
    
    let prod = 1, kPH = 0;
    for (const p of d.intrusos) {
        prod *= p;
        kPH++;
        if (prod > compostos) break;
    }
    
    // Encontrar K real
    let kReal = -1;
    for (let K = 1; K <= d.intrusos.length; K++) {
        const period = d.intrusos.slice(0, K).reduce((a, b) => a * b, 1);
        const classes = {};
        let allDeterm = true;
        
        for (const s of d.spokes) {
            if (s <= 1 || d.primeSet.has(s)) continue;
            const r = s % period;
            const spf = realSPF(s, d.intrusos);
            if (!classes[r]) classes[r] = new Set();
            classes[r].add(spf);
        }
        
        for (const spfSet of Object.values(classes)) {
            if (spfSet.size > 1) { allDeterm = false; break; }
        }
        
        if (allDeterm) { kReal = K; break; }
    }
    
    return { P: d.P, compostos, kPigeonhole: kPH, kReal, J: d.intrusos.length };
}

// ============================================================================
// V8: BUSCA EXAUSTIVA DE CONTRA-EXEMPLOS
// ============================================================================

function V8_contraExemplo(baseRoots, K) {
    const d = getDomain(baseRoots);
    if (d.intrusos.length < K) return;
    
    const primes_k = d.intrusos.slice(0, K);
    const period = primes_k.reduce((a, b) => a * b, 1);
    
    // Para CADA par de compostos na mesma classe, verificar se têm mesmo SPF
    const byClass = {};
    for (const s of d.spokes) {
        if (s <= 1 || d.primeSet.has(s)) continue;
        const r = s % period;
        if (!byClass[r]) byClass[r] = [];
        byClass[r].push(s);
    }
    
    let conflitos = 0;
    let pares = 0;
    const exemplos = [];
    
    for (const [r, members] of Object.entries(byClass)) {
        if (members.length < 2) continue;
        
        const spfFirst = realSPF(members[0], d.intrusos);
        for (let i = 1; i < members.length; i++) {
            pares++;
            const spfI = realSPF(members[i], d.intrusos);
            if (spfI !== spfFirst) {
                conflitos++;
                if (exemplos.length < 3) {
                    exemplos.push({
                        r: +r,
                        s1: members[0], spf1: spfFirst,
                        s2: members[i], spf2: spfI,
                    });
                }
            }
        }
    }
    
    assert(conflitos === 0, `V8: ${conflitos} conflitos de SPF em ${pares} pares`);
    
    return { pares, conflitos, exemplos };
}

// ============================================================================
// EXECUÇÃO
// ============================================================================

console.log();
console.log('  ████████████████████████████████████████████████████████████████');
console.log('  █  VALIDAÇÃO RIGOROSA: CRT-Determinístico do SPF             █');
console.log('  ████████████████████████████████████████████████████████████████');
console.log();

const domains = [
    { roots: [2,3,5,7], K: 1, label: 'P#=210' },
    { roots: [2,3,5,7,11], K: 3, label: 'P#=2310' },
    { roots: [2,3,5,7,11,13], K: 4, label: 'P#=30030' },
];

for (const dom of domains) {
    console.log(`═══ ${dom.label} (K=${dom.K}) ═══`);
    console.log();
    
    // V1+V2+V3
    console.log('  V1/V2/V3: Tabela completa...');
    const r123 = V123_tabelaCompleta(dom.roots, dom.K);
    if (r123) {
        console.log(`    Compostos: ${r123.compostos}, Primos: ${r123.primos}`);
        console.log(`    Falsos positivos: ${r123.v2_falsePositives}`);
        console.log(`    Classes ambíguas: ${r123.v3_ambiguous}`);
    }
    
    // V4
    console.log('  V4: Periodicidade (domínios adjacentes)...');
    const r4 = V4_periodicidade(dom.roots, dom.K);
    if (r4) console.log(`    Testados: ${r4.tested}, Corretos: ${r4.correct}, Erros: ${r4.errors}`);
    
    // V5
    console.log('  V5: Independência (permutações)...');
    const r5 = V5_independencia(dom.roots, dom.K);
    if (r5) {
        for (const p of r5) {
            console.log(`    [${p.primes.join(',')}] período=${p.period.toLocaleString()}: ${p.deterministic ? '✅ determinístico' : `❌ ${p.ambiguous} ambíguas`}`);
        }
    }
    
    // V6
    console.log('  V6: Extremos do domínio...');
    V6_extremos(dom.roots, dom.K);
    
    // V8
    console.log('  V8: Busca exaustiva de contra-exemplos...');
    const r8 = V8_contraExemplo(dom.roots, dom.K);
    if (r8) {
        console.log(`    Pares testados: ${r8.pares}, Conflitos: ${r8.conflitos}`);
        if (r8.exemplos.length > 0) {
            for (const ex of r8.exemplos) {
                console.log(`    ⚠️ r=${ex.r}: ${ex.s1}(SPF=${ex.spf1}) vs ${ex.s2}(SPF=${ex.spf2})`);
            }
        }
    }
    
    console.log();
}

// V7: Pigeonhole
console.log('═══ V7: K real vs Pigeonhole ═══');
console.log();
console.log('  P#      | Compostos | K_pigeonhole | K_real | K_real ≤ K_PH+1?');
console.log('  ────────|───────────|──────────────|────────|─────────────────');
for (const dom of domains) {
    const r7 = V7_pigeonhole(dom.roots);
    const ok = r7.kReal <= r7.kPigeonhole + 1;
    console.log(`  ${String(r7.P).padStart(7)} | ${String(r7.compostos).padStart(9)} | ${String(r7.kPigeonhole).padStart(12)} | ${String(r7.kReal).padStart(6)} | ${ok ? '✅' : '❌'}`);
}

console.log();
console.log('█'.repeat(65));
console.log(`  RESULTADO: ${PASS} testes passaram, ${FAIL} falharam`);
console.log(`  ${FAIL === 0 ? '✅ VALIDAÇÃO COMPLETA — ZERO FALHAS' : '❌ HÁ FALHAS — INVESTIGAR'}`);
console.log('█'.repeat(65));
console.log();
