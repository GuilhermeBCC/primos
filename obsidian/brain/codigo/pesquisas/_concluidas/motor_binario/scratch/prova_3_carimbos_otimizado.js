/**
 * Prova Computacional 3.2 B: A Otimização de Hardware
 * Revelando por que a matemática falha quando ignoramos o silício.
 */

const P3 = 30;
const SPOKES = [1, 7, 11, 13, 17, 19, 23, 29];

function getBitPos(rem) { return SPOKES.indexOf(rem); }

function runProof() {
    const p = 17; 
    const mask = new Uint8Array(p);
    mask.fill(0xFF);
    
    for (let i = 0; i < SPOKES.length; i++) {
        mask[Math.floor((p * SPOKES[i]) / 30)] &= ~(1 << getBitPos((p * SPOKES[i]) % 30));
    }
    
    const WINDOW_SIZE = 32768; // 32 KB
    const ITERATIONS = 100000;
    
    const windowLUT = new Uint8Array(WINDOW_SIZE);
    const windowMASK_Mod = new Uint8Array(WINDOW_SIZE);
    const windowMASK_Opt = new Uint8Array(WINDOW_SIZE);
    
    const jumps = SPOKES.map(k => ({ byteJump: Math.floor((p * k) / 30), bitPos: getBitPos((p * k) % 30) }));
    
    console.log(`=== REVANCHE: O DUELO BITWISE VS ITERAÇÃO ===\n`);
    
    // MÉTODO A: ITERAÇÃO LUT
    const t0 = performance.now();
    for (let iter = 0; iter < ITERATIONS; iter++) {
        let currentCycleStart = 0;
        while (currentCycleStart < WINDOW_SIZE) {
            for (let j = 0; j < 8; j++) {
                const targetByte = currentCycleStart + jumps[j].byteJump;
                if (targetByte < WINDOW_SIZE) windowLUT[targetByte] &= ~(1 << jumps[j].bitPos);
            }
            currentCycleStart += p;
        }
    }
    const timeLUT = performance.now() - t0;
    
    // MÉTODO B: CARIMBO COM MÓDULO (O Erro)
    const t2 = performance.now();
    for (let iter = 0; iter < ITERATIONS; iter++) {
        for (let i = 0; i < WINDOW_SIZE; i++) {
            windowMASK_Mod[i] &= mask[i % p]; // O operador '%' paralisa a CPU
        }
    }
    const timeMASK_Mod = performance.now() - t2;

    // MÉTODO C: CARIMBO ALINHADO COM O HARDWARE (Sem Módulo)
    const t4 = performance.now();
    for (let iter = 0; iter < ITERATIONS; iter++) {
        let m = 0;
        for (let i = 0; i < WINDOW_SIZE; i++) {
            windowMASK_Opt[i] &= mask[m];
            m++;
            if (m === p) m = 0; // Reset leve para a CPU (Branch Prediction ama isso)
        }
    }
    const timeMASK_Opt = performance.now() - t4;

    console.log(`[+] Resultados da Revanche (100 mil janelas):`);
    console.log(` - Método A (Iteração LUT):            ${timeLUT.toFixed(2)} ms`);
    console.log(` - Método B (Carimbo Ingênuo c/ '%'):  ${timeMASK_Mod.toFixed(2)} ms  <-- GARGALO DE CPU!`);
    console.log(` - Método C (Carimbo de Alta Perfor.): ${timeMASK_Opt.toFixed(2)} ms`);
    
    if (timeMASK_Opt < timeLUT) {
        console.log(`\n[VITÓRIA ESMAGADORA] O Carimbo Otimizado venceu!`);
        console.log(`Evitar a operação aritmética de Divisão/Resto (%) na RAM foi a chave.`);
    } else {
        console.log(`\n[SURPRESA] A Iteração LUT ainda venceu no JS Engine.`);
    }
}

runProof();
