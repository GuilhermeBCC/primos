/**
 * AVALANCHA ANALÍTICA: Crescimento Quadrático da Zona Segura
 * 
 * Este algoritmo prova que podemos gerar todos os primos até o infinito
 * dando saltos quadráticos (X -> X²), usando apenas a estrutura de 
 * uma roda primorial e multiplicação, SEM TESTE DE DIVISÃO.
 * 
 * Saltos:
 * Iteração 1: Primos até 7 -> Gera até 49
 * Iteração 2: Primos até 47 -> Gera até 2.209
 * Iteração 3: Primos até 2.207 -> Gera até 4.870.849
 */

const fs = require('fs');

function gcd(a, b) {
    while (b) { [a, b] = [b, a % b]; }
    return a;
}

// Configuração da Roda Primorial Base
// Usaremos P_4# = 210 para máxima eficiência
const BASE_PRIMES = [2, 3, 5, 7];
const PK_HASH = 210;

// Pré-calcular os spokes da roda 210
const SPOKES_210 = [];
for (let i = 1; i < PK_HASH; i++) {
    if (gcd(i, PK_HASH) === 1) SPOKES_210.push(i);
}

// Array global para guardar TODOS os primos gerados pela Avalanche
// Iniciamos apenas com a semente
let known_primes = [2, 3, 5, 7];

console.log("=".repeat(70));
console.log("🚀 AVALANCHA ANALÍTICA: Saltos Quadráticos de Primorialidade");
console.log("=".repeat(70));
console.log(`Roda Base: P_4# = 210 (${SPOKES_210.length} spokes)`);
console.log(`Semente inicial: [${known_primes.join(', ')}]`);

// Função para gerar todos os spokes válidos até um dado limite
// Usando a periodicidade da roda (zero divisões)
function getSpokesUpTo(limit) {
    const result = [];
    let base = 0;
    while (base <= limit) {
        for (const s of SPOKES_210) {
            const val = base + s;
            if (val > limit) break;
            if (val > 1) result.push(val); // ignorar o 1
        }
        base += PK_HASH;
    }
    return result;
}

// A função da Avalancha
function performAvalancheJump(jumpNumber, currentPrimes) {
    // O maior primo conhecido define o nosso limite
    const P_max = currentPrimes[currentPrimes.length - 1];
    const nextLimit = P_max * P_max;
    
    console.log(`\n[ SALTO ${jumpNumber} ] ================================================`);
    console.log(`  Maior primo conhecido: ${P_max}`);
    console.log(`  Novo Domínio Seguro (X²): ${nextLimit.toLocaleString('pt-BR')}`);
    
    const t0 = performance.now();
    
    // 1. Gerar todo o universo de candidatos (spokes) até o limite
    // Isso é puramente aditivo (base + s)
    const universe = getSpokesUpTo(nextLimit - 1);
    
    // 2. Criar um BitArray para marcar os compostos do universo
    // Vamos mapear os spokes para índices contíguos para rapidez
    const isComposite = new Uint8Array(universe.length);
    
    // Para mapear o valor para índice:
    // indice = floor(val / 210) * 48 + index_in_spokes(val % 210)
    // Para otimizar, criamos um lookup inverso dos spokes
    const spokeLookup = new Int32Array(PK_HASH);
    spokeLookup.fill(-1);
    for (let i = 0; i < SPOKES_210.length; i++) {
        spokeLookup[SPOKES_210[i]] = i;
    }
    
    function markComposite(val) {
        if (val >= nextLimit) return;
        const q = Math.floor(val / PK_HASH);
        const r = val - q * PK_HASH;
        const s_idx = spokeLookup[r];
        if (s_idx !== -1) {
            isComposite[q * SPOKES_210.length + s_idx] = 1;
        }
    }
    
    // 3. Os "Intrusos" são todos os primos conhecidos > 7
    // Os fatores de base (2, 3, 5, 7) já foram expurgados pela roda!
    const intruders = currentPrimes.filter(p => p > 7);
    
    // 4. Multiplicar os intrusos por todos os spokes (Eratóstenes na Roda)
    let markedCount = 0;
    for (const p of intruders) {
        // Multiplicar 'p' por todos os spokes 'm' onde m >= p
        // para encontrar compostos. Como a roda é de 210, geramos os 'm'
        const max_m = Math.floor(nextLimit / p);
        
        let m_base = 0;
        while (m_base <= max_m) {
            for (const s of SPOKES_210) {
                const m = m_base + s;
                if (m < p) continue; // m >= p para não marcar em duplicado
                if (m > max_m) break;
                
                // Temos a garantia analítica que p*m cai num spoke,
                // pois p e m são coprimos a 210.
                markComposite(p * m);
                markedCount++;
            }
            m_base += PK_HASH;
        }
    }
    
    // 5. Coletar os sobreviventes (que são analiticamente PRIMOS!)
    const newPrimes = [...BASE_PRIMES];
    let primeCount = BASE_PRIMES.length;
    for (let i = 0; i < universe.length; i++) {
        if (isComposite[i] === 0) {
            newPrimes.push(universe[i]);
            primeCount++;
        }
    }
    
    const t1 = performance.now();
    
    console.log(`  Universo gerado (candidatos): ${universe.length.toLocaleString('pt-BR')}`);
    console.log(`  Intrusos ativos (multiplicadores): ${intruders.length.toLocaleString('pt-BR')}`);
    console.log(`  Total de primos descobertos: ${primeCount.toLocaleString('pt-BR')}`);
    console.log(`  Tempo do salto: ${(t1 - t0).toFixed(2)} ms`);
    
    return newPrimes;
}

// EXECUTAR OS SALTOS DA AVALANCHA
let lastCount = known_primes.length;

// Salto 1: de 7 para 49
known_primes = performAvalancheJump(1, known_primes);
console.log(`  Verificação: ${known_primes.join(', ')}`);

// Salto 2: de 47 para 2.209
known_primes = performAvalancheJump(2, known_primes);
console.log(`  Verificação: ..., ${known_primes.slice(-5).join(', ')}`);

// Salto 3: de 2.207 para 4.870.849
known_primes = performAvalancheJump(3, known_primes);
console.log(`  Verificação: ..., ${known_primes.slice(-5).join(', ')}`);

// Verificação de segurança (validar se funcionou comparando a contagem de Eratóstenes pura)
// Em x = 4.870.849, π(x) deve ser conhecido (podemos checar depois com Eratostenes).
console.log(`\nO último primo encontrado foi ${known_primes[known_primes.length - 1]}`);
