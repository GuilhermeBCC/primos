/**
 * Prova Computacional 1.2: Benchmark da Máquina de Cópia (Windowing)
 * Testa o limite de bandwidth de memória clonando o molde de 720 Bytes
 * para preencher blocos de 32KB.
 */

const MOLDE_SIZE = 720; // 720 Bytes (A roda de 30.030)
const REPETITIONS = 45; // 45 cópias perfeitas
const WINDOW_SIZE = MOLDE_SIZE * REPETITIONS; // 32.400 Bytes (~32 KB)

// O Molde Mestre (Preenchido de '1's para simular candidatos sobreviventes)
const moldeMestre = new Uint8Array(MOLDE_SIZE);
moldeMestre.fill(0xFF);

// A Janela que vai residir na Memória Cache L1
const janelaL1 = new Uint8Array(WINDOW_SIZE);

console.log("=== INICIANDO PROVA 1.2: O BENCHMARK DE CLONAGEM ===");
console.log(`- Tamanho do Molde: ${MOLDE_SIZE} Bytes`);
console.log(`- Tamanho da Janela: ${WINDOW_SIZE} Bytes`);
console.log(`- Cópias por Janela: ${REPETITIONS}`);

// Aquecimento da VM (Evitar latência do JIT Compiler)
for (let i = 0; i < REPETITIONS; i++) {
    janelaL1.set(moldeMestre, i * MOLDE_SIZE);
}

const ITERATIONS = 100000; // Simulando a geração de 100 mil janelas!
console.log(`- Total de Janelas a gerar: ${ITERATIONS.toLocaleString()}`);

const startTime = performance.now();

// O Loop Industrial de Clonagem
for (let j = 0; j < ITERATIONS; j++) {
    // Clonando o molde na janela inteira
    for (let i = 0; i < REPETITIONS; i++) {
        janelaL1.set(moldeMestre, i * MOLDE_SIZE);
    }
}

const endTime = performance.now();
const totalTimeMs = endTime - startTime;

// Cálculos de Performance
const totalBytesCopied = WINDOW_SIZE * ITERATIONS; // Bytes
const totalGbCopied = totalBytesCopied / (1024 * 1024 * 1024); // GB
const throughputGbps = totalGbCopied / (totalTimeMs / 1000); // GB/s

console.log(`\n[+] Resultados de Performance:`);
console.log(` - Tempo Total: ${totalTimeMs.toFixed(2)} ms`);
console.log(` - Volume Copiado: ${totalGbCopied.toFixed(3)} GB`);
console.log(` - Throughput (Velocidade): ${throughputGbps.toFixed(2)} Gigabytes por Segundo (GB/s)`);

const maxNumbersPerWindow = 30030 * REPETITIONS; // Cada molde representa o espaço matemático de 30 mil inteiros
const totalNumbersScanned = maxNumbersPerWindow * ITERATIONS;

console.log(`\n[+] O que isso significa em Geração de Candidatos?`);
console.log(` O sistema alocou o espaço para minerar candidatos`);
console.log(` num Universo equivalente a ${totalNumbersScanned.toLocaleString()} números inteiros`);
console.log(` na velocidade absurda de ${(totalTimeMs / 1000).toFixed(4)} segundos, com 0 cálculos.`);

console.log("\n=== PROVA CONCLUIDA COM SUCESSO ===");
