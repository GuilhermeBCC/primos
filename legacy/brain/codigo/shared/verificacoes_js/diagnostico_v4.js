/**
 * diagnostico_v4.js — Por que a tabela CRT não funciona fora do domínio?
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

const baseRoots = [2,3,5,7,11,13];
const P = baseRoots.reduce((a,b) => a*b, 1); // 30030
const pK = 13;
const allP = sieve(P * 3);
const primeSet = new Set(allP);
const intrusos = allP.filter(p => p > pK && p <= Math.floor(Math.sqrt(P)));

const primes_k = intrusos.slice(0, 4); // [17,19,23,29]
const period = primes_k.reduce((a,b) => a*b, 1); // 215441

function realSPF(n) {
    // SPF REAL usando TODOS os primos, não só intrusos do domínio P#
    for (const p of allP) {
        if (p > 1 && n % p === 0) return p;
    }
    return n;
}

function realSPF_intrusos(n) {
    // SPF entre intrusos apenas
    for (const p of intrusos) {
        if (n % p === 0) return p;
    }
    return n;
}

console.log('  DIAGNÓSTICO: Por que V4 falha?\n');
console.log('  A tabela CRT foi construída com intrusos do domínio P#=30030.');
console.log('  Intrusos: primos entre 14 e √30030 ≈ 173');
console.log('  Mas para n > 30030, o VERDADEIRO SPF pode ser um primo > 173!');
console.log();

// Mostrar exemplos concretos de falha
const spokes = [];
for (let s = 1; s < P; s++) if (gcd(s, P) === 1) spokes.push(s);

// Construir tabela no domínio original
const table = {};
for (const s of spokes) {
    if (s <= 1 || primeSet.has(s)) continue;
    const r = s % period;
    const spf = realSPF_intrusos(s);
    table[r] = spf;
}

console.log('  Exemplos de falha em domínios adjacentes:');
console.log('  n (no dom 2) | r = n%period | Tabela SPF | SPF real | Causa');
console.log('  ─────────────|──────────────|────────────|──────────|──────');

let shown = 0;
for (const s of spokes) {
    if (s <= 1) continue;
    const n = s + P; // no domínio adjacente
    if (n > P * 3) continue;
    
    const r = n % period;
    const tableSPF = table[r] || 0;
    const trueIsPrime = primeSet.has(n);
    const trueSPF = trueIsPrime ? n : realSPF(n);
    
    // Identificar erros
    let isError = false;
    if (trueIsPrime && tableSPF > 0) isError = true;
    else if (!trueIsPrime && tableSPF === 0) isError = true;
    else if (!trueIsPrime && tableSPF > 0 && n % tableSPF !== 0) isError = true;
    
    if (isError && shown < 15) {
        const causa = trueIsPrime ? 'PRIMO marcado composto' 
            : tableSPF === 0 ? 'COMPOSTO marcado primo'
            : `SPF errado (${tableSPF}∤${n})`;
        console.log(`  ${String(n).padStart(13)} | ${String(r).padStart(12)} | ${String(tableSPF).padStart(10)} | ${trueSPF === n ? 'PRIMO'.padStart(8) : String(trueSPF).padStart(8)} | ${causa}`);
        shown++;
    }
}

console.log();
console.log('═'.repeat(65));
console.log('  CONCLUSÃO DO DIAGNÓSTICO');
console.log('═'.repeat(65));
console.log();
console.log('  A tabela CRT-SPF é válida APENAS dentro do domínio [1, P#).');
console.log('  Razão: os intrusos do domínio são primos entre P_k+1 e √P#.');
console.log('  Para n > P#, podem existir fatores primos MAIORES que √P#,');
console.log('  que NÃO são intrusos do domínio original.');
console.log();
console.log('  PORÉM — a tabela É válida para o propósito original:');
console.log('  classificar candidatos DENTRO de um domínio primorial.');
console.log('  A periodicidade da roda garante que o padrão de SPOKES');
console.log('  se repete, mas o padrão de PRIMALIDADE não.');
console.log();

// Verificar: dentro do domínio, a tabela é 100%?
let errorsInDomain = 0;
for (const s of spokes) {
    if (s <= 1) continue;
    const r = s % period;
    const tableSPF = table[r] || 0;
    const isPrime = primeSet.has(s);
    
    if (isPrime && tableSPF > 0) errorsInDomain++;
    else if (!isPrime && tableSPF === 0) errorsInDomain++;
    else if (!isPrime && tableSPF > 0 && s % tableSPF !== 0) errorsInDomain++;
}

console.log(`  Dentro do domínio [1, ${P}): ${errorsInDomain} erros → ${errorsInDomain === 0 ? '✅ PERFEITO' : '❌'}`);
console.log();
console.log('  ESCOPO CORRETO DA DESCOBERTA:');
console.log('  ┌─────────────────────────────────────────────────────┐');
console.log('  │ Para o domínio fixo [1, P#), a tabela CRT-SPF      │');
console.log('  │ classifica TODOS os candidatos em O(1) com ZERO     │');
console.log('  │ erros. Cada domínio precisa da SUA tabela.          │');
console.log('  │                                                     │');
console.log('  │ Para crivos práticos: a roda primorial REPETE       │');
console.log('  │ os spokes, mas o crivo ADICIONAL (intrusos > √P#)  │');
console.log('  │ é necessário para cada segmento.                    │');
console.log('  │                                                     │');
console.log('  │ O que a tabela FAZ: resolve os intrusos PEQUENOS   │');
console.log('  │ (≤ √P#) em O(1), eliminando a maioria dos          │');
console.log('  │ compostos. Os intrusos GRANDES (> √P#) são raros   │');
console.log('  │ e precisam de crivo convencional.                   │');
console.log('  └─────────────────────────────────────────────────────┘');
console.log();

// Quantos compostos no domínio 2 são causados por intrusos do domínio 1?
let comp2_byOld = 0, comp2_byNew = 0, comp2_total = 0;
for (const s of spokes) {
    const n = s + P;
    if (n <= 1 || primeSet.has(n)) continue;
    comp2_total++;
    
    let hitByOld = false;
    for (const p of intrusos) {
        if (n % p === 0) { hitByOld = true; break; }
    }
    if (hitByOld) comp2_byOld++;
    else comp2_byNew++;
}

console.log(`  Compostos no domínio [P#, 2P#):`);
console.log(`    Total: ${comp2_total}`);
console.log(`    Causados por intrusos antigos (≤√P#): ${comp2_byOld} (${(comp2_byOld/comp2_total*100).toFixed(1)}%)`);
console.log(`    Causados por intrusos NOVOS (>√P#):   ${comp2_byNew} (${(comp2_byNew/comp2_total*100).toFixed(1)}%)`);
console.log(`    → A tabela CRT cobre ${(comp2_byOld/comp2_total*100).toFixed(1)}% dos compostos fora do domínio!`);
console.log();
