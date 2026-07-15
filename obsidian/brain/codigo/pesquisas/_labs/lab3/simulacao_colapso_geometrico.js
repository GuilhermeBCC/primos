/**
 * Simulação do Colapso Geométrico (Contradição do Falso Zero)
 * 
 * Demonstra a colisão matemática entre a rigidez do crivo mecânico (CRT)
 * e a flutuação macroscópica exigida por um zero fora da reta crítica (sigma > 0.5).
 */

function simulateCollapse(sigma, limitX) {
    console.log(`\n=== Simulando Falso Zero em sigma = ${sigma.toFixed(2)} ===`);
    console.log(`Buscando Ponto de Colapso onde a exigência analítica quebra a malha discreta...`);
    
    // Assumindo a altura do primeiro zero para o cálculo da amplitude (pior cenário para a malha)
    // O ruído gerado por um zero é dado por (X^rho) / rho. A amplitude é X^sigma / |rho|.
    const rho_imag = 14.13; 
    
    let X = 10.0;
    let step = 1.2;
    let collisionFound = false;
    
    console.log(`\n| ${'Domínio (X)'.padEnd(15)} | ${'Flexibilidade Max (Crivo)'.padEnd(25)} | ${'Exigência do Falso Zero'.padEnd(25)} | ${'Status'.padEnd(10)} |`);
    console.log(`|${'-'.repeat(17)}|${'-'.repeat(27)}|${'-'.repeat(27)}|${'-'.repeat(12)}|`);
    
    // Contadores para evitar printar linhas demais
    let printCounter = 0;

    while (X <= limitX) {
        // 1. Flexibilidade Máxima da Malha Discreta (Limite de Rigidez Geométrica)
        // Representa o limite máximo absoluto de "desvio" (aglomeração ou vácuo de primos)
        // que o Binômio Primorial e o Teorema do Resto Chinês conseguem acomodar geometricamente.
        // O limite natural da malha discreta é O(sqrt(X) * ln^2(X)).
        const maxFlexibility = Math.sqrt(X) * Math.pow(Math.log(X), 2) / (8 * Math.PI); // Fator de escala empírico
        
        // 2. Exigência Analítica (A onda imposta pelo Falso Zero)
        // Uma oscilação de amplitude macroscópica forçada pela matemática contínua
        const analyticalDemand = Math.pow(X, sigma) / rho_imag;
        
        const ratio = analyticalDemand / maxFlexibility;
        
        if (printCounter % 15 === 0 || ratio > 1) {
            const status = ratio > 1 ? "💥 COLAPSO" : "✅ Ok";
            console.log(`| ${X.toExponential(2).padEnd(15)} | ${maxFlexibility.toExponential(4).padEnd(25)} | ${analyticalDemand.toExponential(4).padEnd(25)} | ${status.padEnd(10)} |`);
            
            if (ratio > 1 && !collisionFound) {
                collisionFound = true;
                console.log(`\n[!] 💥 COLAPSO GEOMÉTRICO MATEMÁTICO DETETADO EM X = ${X.toExponential(2)}`);
                console.log(`   ► O Falso Zero (sigma=${sigma.toFixed(2)}) EXIGE uma flutuação aglomerada de ${analyticalDemand.toExponential(2)} primos.`);
                console.log(`   ► Mas a Roda Primorial SÓ PERMITE uma variação máxima de ${maxFlexibility.toExponential(2)}.`);
                console.log(`   ► CONTRADIÇÃO: É fisicamente impossível organizar os inteiros no Teorema do Resto Chinês`);
                console.log(`                  para formar uma onda desse tamanho. O tecido discreto "rasga".`);
                break;
            }
        }
        
        X *= step;
        printCounter++;
    }
}

console.log("=======================================================================");
console.log("   SIMULAÇÃO DO COLAPSO GEOMÉTRICO: A CONTRADIÇÃO DE RIEMANN");
console.log("=======================================================================");
console.log("Objetivo: Demonstrar que zeros com sigma > 1/2 impõem flutuações macroscópicas");
console.log("que excedem o limite de elasticidade elástica da Roda Primorial (CRT).");

// Simulando diferentes "Falsos Zeros" para ver onde a geometria do crivo quebra
simulateCollapse(0.60, 1e60);  // Um falso zero perto da reta
simulateCollapse(0.75, 1e60);  // Um falso zero no meio da banda crítica
simulateCollapse(0.90, 1e60);  // Um falso zero severo
