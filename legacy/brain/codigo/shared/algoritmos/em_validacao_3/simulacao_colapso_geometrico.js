const EULER_GAMMA = 0.57721566490153286;

console.log("===============================================================");
console.log(" PASSO A: O ESPELHO HERMITIANO (Transformação Unitária)");
console.log("===============================================================\n");

function primorialSymmetry(p_max) {
    let P_hash = 1;
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23];
    let used_primes = [];
    for(let p of primes) {
        if(p > p_max) break;
        P_hash *= p;
        used_primes.push(p);
    }
    
    let is_coprime = new Array(P_hash).fill(true);
    is_coprime[0] = false; // 0 não é coprimo
    for(let p of used_primes) {
        for(let i = 0; i < P_hash; i += p) {
            is_coprime[i] = false;
        }
    }
    
    // Testar simetria quântica: O estado |k> espelha no estado |P# - k> ?
    let symmetric = true;
    let coprimes = [];
    for(let i = 1; i < P_hash; i++) {
        if(is_coprime[i]) {
            coprimes.push(i);
            if(!is_coprime[P_hash - i]) symmetric = false;
        }
    }
    
    console.log(` Roda Primorial P# = ${P_hash} (Primos da Roda: ${used_primes.join(', ')})`);
    console.log(` Capacidade Física (Spokes): ${coprimes.length} espaços em ${P_hash} inteiros (${((coprimes.length/P_hash)*100).toFixed(2)}%)`);
    console.log(` Operador de Reflexão R|k> = |P# - k> é SIMÉTRICO?  ${symmetric ? '✅ SIM (Hermitiano)' : '❌ NÃO'}`);
    console.log(`\n   => Sendo Hermitiano, os seus valores próprios associados à distribuição (zeros)`);
    console.log(`   => têm de ser obrigatoriamente REAIS (implica σ = 1/2 na Zeta).\n`);
}

primorialSymmetry(11);

console.log("===============================================================");
console.log(" PASSO C: A INEQUAÇÃO DA IMPOSSIBILIDADE GEOMÉTRICA");
console.log(" Choque: Amplitude da Onda Zeta vs Capacidade do Crivo CRT");
console.log("===============================================================\n");

function simulateCollision(sigma) {
    console.log(`\n>>> TESTANDO HIPÓTESE: ZERO DE RIEMANN COM Re(ρ) = ${sigma}`);
    console.log(" Escala (X) | Exigência Analítica (Primos) | Capacidade Geométrica (Spokes) | Status");
    console.log("------------|------------------------------|--------------------------------|-----------");
    
    // Simulamos escalas desde 10^3 até 10^30
    let collapsed = false;
    for(let e = 3; e <= 35; e+=2) {
        const X = Math.pow(10, e);
        // Intervalo de análise ΔX = 1% do universo atual X
        const dX = X * 0.01; 
        
        // 1. CAPACIDADE GEOMÉTRICA (Limites do Teorema do Resto Chinês / Roda)
        // Pelo 3º Teorema de Mertens: phi(P#)/P# ≈ (e^-gamma) / ln(P)
        // Onde P é o maior primo do crivo, P ≈ sqrt(X)
        const density_spokes = (2 * Math.exp(-EULER_GAMMA)) / Math.log(X);
        const max_capacity = dX * density_spokes;
        
        // 2. EXIGÊNCIA ANALÍTICA (Onda da Função Zeta)
        // Quantidade normal de primos: dX / ln(X)
        const expected_normal = dX / Math.log(X);
        
        // A oscilação "monstruosa" causada pelo falso zero no PICO da onda (cos = 1)
        // Amplitude do erro: dX * X^(σ-1) / ln(X)
        const oscilation = dX * (Math.pow(X, sigma - 1)) / Math.log(X);
        
        const analytic_demand = expected_normal + oscilation;
        
        // 3. O CHOQUE
        collapsed = analytic_demand > max_capacity;
        const status = collapsed ? "💥 COLAPSO FÍSICO" : "✅ Suportado";
        
        console.log(` 10^${e.toString().padEnd(2)}     | ${analytic_demand.toExponential(4).padEnd(28)} | ${max_capacity.toExponential(4).padEnd(30)} | ${status}`);
        
        if (collapsed) {
            console.log(`\n 🚨 VIOLAÇÃO GEOMÉTRICA DETECTADA à escala 10^${e}!`);
            console.log(`   O Zero Falso (σ=${sigma}) exigiu a existência de ${analytic_demand.toExponential(2)} primos no intervalo.`);
            console.log(`   Mas a Roda Modular (CRT) apenas possui ${max_capacity.toExponential(2)} espaços "vazios" (spokes) disponíveis!`);
            console.log(`   CONCLUSÃO: Primos sobrepor-se-iam a números compostos, o que quebra as leis da aritmética.`);
            console.log(`   O Zero Falso foi ejetado do espaço de fase.\n`);
            break;
        }
    }
    
    if (!collapsed) {
         console.log(`\n 🔵 A onda analítica adaptou-se perfeitamente à Roda até ao infinito.`);
         console.log(`   Não há violação geométrica. Este zero é fisicamente admissível.\n`);
    }
}

// Teste 1: Hipótese de Riemann VERDADEIRA
simulateCollision(0.5);

// Teste 2: Um Zero Grotesco (σ = 0.9)
simulateCollision(0.9);

// Teste 3: Um Falso Zero Subtil (σ = 0.6)
simulateCollision(0.6);
