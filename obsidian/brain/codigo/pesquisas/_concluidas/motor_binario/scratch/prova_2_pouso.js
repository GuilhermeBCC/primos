/**
 * Prova Computacional 2.1: Cálculo Modular do Pouso (A Embreagem)
 * Objetivo: Calcular exatamente em qual bit da Janela L1 o primo vai cair,
 * sem fazer varredura. Tempo O(1) usando matemática de coordenadas.
 */

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

const P6 = 30030;
const P6_SPOKES = 5760;

// Pré-computação rápida da matriz do Domínio (O Molde Mestre)
const coprimes = [];
const bitIndexMap = new Int32Array(P6);
let currentBit = 0;

for (let i = 0; i < P6; i++) {
    if (gcd(i, P6) === 1) {
        coprimes.push(i);
        currentBit++;
    }
    // Armazena a quantidade de bits sobreviventes até o número 'i'
    bitIndexMap[i] = currentBit;
}

/**
 * Função O(1): Converte qualquer número inteiro do universo para o seu
 * índice de Bit absoluto na Fita Primorial Infinita.
 */
function getAbsoluteBitIndex(number) {
    const fullWheels = Math.floor(number / P6);
    const remainder = number % P6;
    
    // Total de bits = (Rodas completas * 5760) + Bits no resto da roda
    const remainderBits = remainder === 0 ? 0 : bitIndexMap[remainder];
    return (fullWheels * P6_SPOKES) + remainderBits;
}

/**
 * Função utilitária: Acha o próximo número coprimo >= n
 */
function getNextCoprime(n) {
    let remainder = n % P6;
    let base = n - remainder;
    
    // Busca na roda P6 o próximo sobrevivente
    while (gcd(remainder, P6) !== 1) {
        remainder++;
    }
    return base + remainder;
}

function runProof() {
    console.log("=== INICIANDO PROVA 2.1: O CÁLCULO MODULAR DO POUSO ===");
    
    // Cenário Extremo: Janela começa no 10 Bilhões
    const WINDOW_START_NUM = 10_000_000_000;
    const WINDOW_START_BIT = getAbsoluteBitIndex(WINDOW_START_NUM);
    
    console.log(`- Início da Janela (Espaço Real): ${WINDOW_START_NUM.toLocaleString()}`);
    console.log(`- O Universo até 10 Bilhões foi comprimido para ${WINDOW_START_BIT.toLocaleString()} bits!`);
    
    // Primo Atacante
    const p = 1_000_003; 
    console.log(`\n[+] Primo Atacante: ${p.toLocaleString()}`);
    
    // PASSO 1: Encontrar qual o primeiro lixo (múltiplo) >= 10 Bilhões
    // O lixo é sempre da forma X = p * k, onde 'k' é um coprimo sobrevivente.
    const start_k = Math.ceil(WINDOW_START_NUM / p);
    const k_valido = getNextCoprime(start_k);
    
    const lixo_alvo = p * k_valido;
    console.log(` - Lixo Alvo: ${p} * ${k_valido} = ${lixo_alvo.toLocaleString()}`);
    
    // PASSO 2: O CÁLCULO O(1) DA COORDENADA DA JANELA
    const t0 = performance.now();
    const lixo_bit_absoluto = getAbsoluteBitIndex(lixo_alvo);
    const BIT_ALVO_NA_JANELA = lixo_bit_absoluto - WINDOW_START_BIT;
    const t1 = performance.now();
    
    console.log(`\n[+] Coordenada Calculada por Matemática Modular O(1):`);
    console.log(` - Índice do Bit na Janela L1: Bit nº ${BIT_ALVO_NA_JANELA.toLocaleString()}`);
    console.log(` - Tempo de Cálculo: ${(t1 - t0).toFixed(4)} milissegundos`);
    
    // PASSO 3: A PROVA (CÁLCULO ITERATIVO BURRO)
    console.log(`\n[+] Iniciando Prova Real (Iteração Força Bruta)...`);
    const t2 = performance.now();
    let contador_bits_burro = 0;
    
    // Vamos varrer todos os números desde o inicio da Janela até o Lixo e contar os sobreviventes
    for (let i = WINDOW_START_NUM + 1; i <= lixo_alvo; i++) {
        if (gcd(i, P6) === 1) {
            contador_bits_burro++;
        }
    }
    const t3 = performance.now();
    
    console.log(` - Bits contados na Força Bruta: ${contador_bits_burro.toLocaleString()}`);
    console.log(` - Tempo de Cálculo: ${(t3 - t2).toFixed(4)} milissegundos`);
    
    // VEREDICTO
    if (BIT_ALVO_NA_JANELA === contador_bits_burro) {
        console.log(`\n[SUCESSO ABSOLUTO] A equação acertou no mosquito!`);
        console.log(`A matemática modular é ${((t3-t2)/(t1-t0) || 1).toFixed(0)}x mais rápida que varrer a memória.`);
    } else {
        console.log(`\n[FALHA] Os cálculos não bateram.`);
    }
    console.log("\n=== PROVA CONCLUIDA ===");
}

runProof();
