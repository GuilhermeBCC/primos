/**
 * Prova Computacional 4: A Física dos Primos
 * Objetivo: Validar empiricamente que a constante de Euler-Mascheroni (γ) 
 * e o Número Pi (π) regem a densidade e a exclusão na malha primorial.
 */

const EULER_MASCHERONI = 0.57721566490153286;
const E_MINUS_GAMMA = Math.exp(-EULER_MASCHERONI); // ~0.56145948

function testMertens(LIMIT) {
    console.log(`\n[+] Prova 4.1: O Verificador de Densidade (Teorema de Mertens)`);
    console.log(` - Analisando primos até Z = ${LIMIT.toLocaleString()}`);
    
    // Crivo básico para pegar os primos
    const isPrime = new Uint8Array(LIMIT + 1);
    isPrime.fill(1);
    isPrime[0] = 0; isPrime[1] = 0;
    
    let product = 1.0;
    
    for (let p = 2; p <= LIMIT; p++) {
        if (isPrime[p]) {
            product *= (1 - 1/p); // A remoção logarítmica
            for (let i = p * p; i <= LIMIT; i += p) {
                isPrime[i] = 0;
            }
        }
    }
    
    const mertensPrediction = E_MINUS_GAMMA / Math.log(LIMIT);
    
    console.log(` - Densidade Real ∏(1 - 1/p):         ${product.toFixed(6)}`);
    console.log(` - Predição da Física (e^(-γ)/ln(z)): ${mertensPrediction.toFixed(6)}`);
    
    const erro = Math.abs((product - mertensPrediction) / product) * 100;
    console.log(` - Margem de Erro Analítico:          ${erro.toFixed(4)}%`);
    
    if (erro < 1.0) {
        console.log(` [SUCESSO] O Universo segue Euler com extrema precisão.`);
    }
}


function testSquareFree(LIMIT) {
    console.log(`\n[+] Prova 4.2: O Filtro Quadrático e o (6 / π²)`);
    console.log(` - Simulando o "carimbo duplo" até ${LIMIT.toLocaleString()} inteiros.`);
    
    const isSquareFree = new Uint8Array(LIMIT + 1);
    isSquareFree.fill(1);
    isSquareFree[0] = 0;
    
    const sqrtLimit = Math.floor(Math.sqrt(LIMIT));
    let numPrimesUsed = 0;
    
    for (let p = 2; p <= sqrtLimit; p++) {
        // Checagem ingênua de primalidade (como limite da raiz é pequeno, é rápido)
        let isPrime = true;
        for (let d = 2; d * d <= p; d++) {
            if (p % d === 0) { isPrime = false; break; }
        }
        
        if (isPrime) {
            numPrimesUsed++;
            const p2 = p * p; // O cruzamento diagonal perfeitamente quadrado
            for (let i = p2; i <= LIMIT; i += p2) {
                isSquareFree[i] = 0; // Removemos APENAS múltiplos de p^2
            }
        }
    }
    
    let count = 0;
    for (let i = 1; i <= LIMIT; i++) {
        if (isSquareFree[i] === 1) count++;
    }
    
    const density = count / LIMIT;
    const piPrediction = 6 / (Math.PI * Math.PI);
    
    console.log(` - Bits limpos (Square-Free): ${count.toLocaleString()}`);
    console.log(` - Densidade Real da Fita:    ${(density * 100).toFixed(5)}%`);
    console.log(` - Predição da Física (6/π²): ${(piPrediction * 100).toFixed(5)}%`);
    
    const erroReal = Math.abs(density - piPrediction);
    console.log(` - Desvio Absoluto:           ${erroReal.toFixed(6)}`);
    
    if (erroReal < 0.0001) {
        console.log(` [SUCESSO] A Geometria da Matriz obedece perfeitamente ao PI.`);
    }
}

function runProof() {
    console.log("=== INICIANDO PROVA 4: A FÍSICA DOS PRIMOS ===");
    
    // Z = 10 Milhões para ter precisão alta na curva
    testMertens(10_000_000); 
    
    // Universo de 100 Milhões para o crivo de Pi
    testSquareFree(100_000_000);
    
    console.log("\n=== PROVA CONCLUIDA ===");
}

runProof();
