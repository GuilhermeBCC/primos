/**
 * Prova Computacional 5: O Juízo Final (Motor V1)
 * Benchmark Single-Thread do Crivo Segmentado de Janela L1.
 * Gera todos os primos até 1 Bilhão.
 */

const LIMIT = 1_000_000_000;
const SEGMENT_SIZE_BYTES = 32760; // Múltiplo perfeito de 15 bytes (Cristal 30) -> ~32KB
const SEGMENT_BITS = SEGMENT_SIZE_BYTES * 8; // 262.144 bits
const SEGMENT_NUMBERS = SEGMENT_BITS * 2; // 524.288 números reais por janela

function buildMolde30() {
    // Roda 30 (Múltiplos de 2, 3, 5 removidos).
    // Num array de ímpares, o padrão se repete a cada 15 ímpares (30 inteiros).
    // 15 bits não encaixam num Byte. O Mínimo Múltiplo Comum entre 15 bits e 8 bits é 120 bits = 15 Bytes!
    const molde = new Uint8Array(15);
    for (let i = 0; i < 120; i++) {
        const num = 1 + i * 2;
        if (num % 3 !== 0 && num % 5 !== 0) {
            molde[i >> 3] |= (1 << (i & 7));
        }
    }
    return molde;
}

function runEngine() {
    console.log("=== INICIANDO FASE 5: MOTOR V1 (O JUÍZO FINAL) ===");
    console.log(`- Limite Alvo: ${LIMIT.toLocaleString()}`);
    console.log(`- Janela de Memória: ${SEGMENT_SIZE_BYTES / 1024} KB`);
    
    const t0 = performance.now();
    
    // 1. Gerar os Primos Base até sqrt(LIMIT)
    const sqrtLimit = Math.floor(Math.sqrt(LIMIT));
    const basePrimes = [];
    const isBasePrime = new Uint8Array(sqrtLimit + 1);
    isBasePrime.fill(1);
    isBasePrime[0] = 0; isBasePrime[1] = 0;
    
    for (let p = 2; p <= sqrtLimit; p++) {
        if (isBasePrime[p]) {
            basePrimes.push(p);
            for (let i = p * p; i <= sqrtLimit; i += p) {
                isBasePrime[i] = 0;
            }
        }
    }
    
    // Filtra 2, 3 e 5 da lista de ativos, pois eles já estão no Molde de Clonagem
    const activePrimes = basePrimes.filter(p => p >= 7);
    const numActivePrimes = activePrimes.length;
    
    // Arrays para manter o "Pouso" (offset de onde o lixo do primo caiu) de janela em janela
    const primeOffsets = new Int32Array(numActivePrimes);
    for (let i = 0; i < numActivePrimes; i++) {
        const p = activePrimes[i];
        // Pouso inicial: (p^2 - 1) / 2 (Índice no array de ímpares)
        primeOffsets[i] = (p * p - 1) >>> 1;
    }
    
    const window = new Uint8Array(SEGMENT_SIZE_BYTES);
    const molde30 = buildMolde30();
    
    let totalPrimesCount = 3; // Contando o 2, 3 e 5 previamente removidos
    
    const numSegments = Math.ceil(LIMIT / SEGMENT_NUMBERS);
    
    for (let s = 0; s < numSegments; s++) {
        const lowNum = s * SEGMENT_NUMBERS;
        const highNum = Math.min((s + 1) * SEGMENT_NUMBERS, LIMIT);
        const segmentMaxBit = (highNum - lowNum) >>> 1;
        
        // FASE 1: CLONAGEM DO CRISTAL
        // Encher os 32KB instantaneamente com o molde de 15 bytes
        for (let i = 0; i < SEGMENT_SIZE_BYTES; i += 15) {
            if (i + 15 > SEGMENT_SIZE_BYTES) {
                window.set(molde30.subarray(0, SEGMENT_SIZE_BYTES - i), i);
            } else {
                window.set(molde30, i);
            }
        }
        
        // FASE 2 & 3: POUSO E ITERAÇÃO LUT
        for (let i = 0; i < numActivePrimes; i++) {
            const p = activePrimes[i];
            let offset = primeOffsets[i]; // Bit atual de queda do primo
            
            // Apaga os múltiplos (lixos) dentro da janela atual
            while (offset < segmentMaxBit) {
                window[offset >>> 3] &= ~(1 << (offset & 7));
                offset += p; // Pula P ímpares = P*2 números (só ímpares na fita)
            }
            
            // Recalcula o pouso subtraindo o tamanho da janela, para acoplar na próxima!
            primeOffsets[i] = offset - SEGMENT_BITS;
        }
        
        // FASE 4: POPCOUNT (CONTAGEM FINAL DA JANELA)
        if (lowNum === 0) {
            window[0] &= ~1; // O número 1 não é primo (Zera o bit 0)
        }
        
        // Count bits
        for (let i = 0; i <= (segmentMaxBit >>> 3) && i < SEGMENT_SIZE_BYTES; i++) {
            let byte = window[i];
            // Se excedeu o highNum no último byte, limpar os bits além do limite
            if (i === (segmentMaxBit >>> 3)) {
                const limitBit = segmentMaxBit & 7;
                byte &= (1 << limitBit) - 1;
            }
            // Algoritmo Kernighan para popcount
            while (byte > 0) {
                byte &= (byte - 1);
                totalPrimesCount++;
            }
        }
    }
    
    const t1 = performance.now();
    const timeMs = t1 - t0;
    
    console.log(`\n[+] Resultados do Benchmark (Single-Thread JS V8):`);
    console.log(` - Primos Encontrados:  ${totalPrimesCount.toLocaleString()}`);
    console.log(` - Tempo Total de CPU:  ${timeMs.toFixed(2)} ms (${(timeMs/1000).toFixed(3)} segundos)`);
    console.log(` - Throughput de Crivo: ${(LIMIT / (timeMs/1000) / 1000000).toFixed(2)} Milhões de Nums/segundo`);
    
    if (totalPrimesCount === 50847534) {
        console.log(`\n[VITÓRIA] Validação Matemática: 100% EXATA.`);
        console.log(`(O número total oficial de primos até 1 Bilhão é 50.847.534)`);
    } else {
        console.log(`\n[ERRO] A contagem não bateu. Esperado: 50.847.534`);
    }
    
    console.log("\n=== PROVA CONCLUIDA ===");
}

runEngine();
