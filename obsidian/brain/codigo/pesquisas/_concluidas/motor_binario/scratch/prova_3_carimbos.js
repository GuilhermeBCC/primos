/**
 * Prova Computacional 3: Os Carimbos (Spoke-Bit)
 * Objetivo: Provar que carimbar bytes inteiros com máscaras pré-calculadas
 * oblitera a velocidade da iteração de saltos bit a bit.
 */

const P3 = 30;
const SPOKES = [1, 7, 11, 13, 17, 19, 23, 29];

function getBitPos(rem) {
    return SPOKES.indexOf(rem);
}

function runProof() {
    console.log("=== INICIANDO PROVA 3: A FORJA DOS CARIMBOS ===");
    
    // Escolhemos um primo pequeno ativo para demonstrar o bombardeio denso
    const p = 17; 
    console.log(`\n[+] Prova 3.1: Construindo a Máscara do Primo ${p}`);
    
    // Na Base 30, 1 Byte = 30 números. 
    // O ciclo do primo p se repete a cada p * 30 números = p Bytes!
    const mask = new Uint8Array(p);
    mask.fill(0xFF); // Todos começam como '1' (sobreviventes)
    
    let hits = 0;
    // O primo bate exatamente 1 vez em cada uma das 8 casas (spokes) por ciclo
    for (let i = 0; i < SPOKES.length; i++) {
        const k = SPOKES[i];
        const lixo = p * k;
        
        const byteIndex = Math.floor(lixo / 30);
        const rem = lixo % 30;
        const bitPos = getBitPos(rem);
        
        // Apaga o bit específico (transforma '1' em '0')
        mask[byteIndex] &= ~(1 << bitPos);
        hits++;
    }
    
    console.log(` - Tamanho do Carimbo (Molde): ${p} Bytes.`);
    console.log(` - Total de Lixos no ciclo: ${hits} furos perfeitos.`);
    
    // Visualização da Fita do Carimbo
    console.log(`\n[+] Visualização Binária da Matriz (Carimbo do ${p}):`);
    for (let i = 0; i < p; i++) {
        const binStr = mask[i].toString(2).padStart(8, '0');
        // Substituindo 0 por 'X' para representar o lixo
        const visual = binStr.replace(/0/g, 'X').replace(/1/g, '.');
        console.log(`   Byte [${i.toString().padStart(2, '0')}]: [ ${visual.split('').join(' ')} ]`);
    }
    console.log(`(O padrão acima se repete ao infinito e engloba 100% dos múltiplos de ${p})`);
    
    
    console.log(`\n[+] Prova 3.2: O Duelo de Exclusão (Bitwise vs Iteração)`);
    // Simulando 100.000 Janelas L1 de 32KB
    const WINDOW_SIZE = 32768; // 32 KB
    const ITERATIONS = 100000;
    
    const windowLUT = new Uint8Array(WINDOW_SIZE);
    const windowMASK = new Uint8Array(WINDOW_SIZE);
    
    console.log(` - Cenário: Limpar o lixo do primo ${p} em ${ITERATIONS.toLocaleString()} janelas de 32KB.`);
    console.log(` - Volume total de memória varrida: ${((WINDOW_SIZE * ITERATIONS) / (1024*1024*1024)).toFixed(2)} GB`);
    
    // --- MÉTODO A: ITERAÇÃO COM LUT (O Clássico) ---
    // Pré-calculando os saltos exatos de byte e bit
    const jumps = [];
    for (let i = 0; i < SPOKES.length; i++) {
        const k = SPOKES[i];
        const multiple = p * k;
        jumps.push({
            byteJump: Math.floor(multiple / 30),
            bitPos: getBitPos(multiple % 30)
        });
    }
    
    const t0 = performance.now();
    for (let iter = 0; iter < ITERATIONS; iter++) {
        // Simulando a limpeza da janela
        // Num crivo clássico, nós iteraríamos até o limite da janela
        let currentCycleStart = 0;
        while (currentCycleStart < WINDOW_SIZE) {
            for (let j = 0; j < 8; j++) {
                const targetByte = currentCycleStart + jumps[j].byteJump;
                if (targetByte < WINDOW_SIZE) {
                    windowLUT[targetByte] &= ~(1 << jumps[j].bitPos);
                }
            }
            currentCycleStart += p; // Pula para o próximo ciclo de bytes
        }
    }
    const t1 = performance.now();
    const timeLUT = t1 - t0;
    
    
    // --- MÉTODO B: CARIMBO BITWISE MASK (Spoke-Bit) ---
    const t2 = performance.now();
    for (let iter = 0; iter < ITERATIONS; iter++) {
        // Loop raso, cego e previsível para a CPU
        for (let i = 0; i < WINDOW_SIZE; i++) {
            windowMASK[i] &= mask[i % p];
        }
    }
    const t3 = performance.now();
    const timeMASK = t3 - t2;
    
    
    console.log(`\n[+] Resultados do Benchmark:`);
    console.log(` - Método A (Iteração LUT):  ${timeLUT.toFixed(2)} ms`);
    console.log(` - Método B (Carimbo Mask):  ${timeMASK.toFixed(2)} ms`);
    
    if (timeMASK < timeLUT) {
        console.log(`\n[SUCESSO] O Carimbo Bitwise foi ${((timeLUT / timeMASK)).toFixed(1)}x mais rápido!`);
        console.log(`A eliminação de lixo baseada em geometria de memória esmaga cálculos de loop.`);
    } else {
        console.log(`\n[FALHA] O Carimbo foi mais lento.`);
    }
    
    console.log("\n=== PROVA CONCLUIDA ===");
}

runProof();
