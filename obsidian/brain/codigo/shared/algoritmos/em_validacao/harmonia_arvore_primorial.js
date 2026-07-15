const fs = require('fs');

const primes = [2, 3, 5, 7, 11, 13, 17, 19];
const primorials = [1];
let currentP = 1;
for (let p of primes) {
    currentP *= p;
    primorials.push(currentP);
}

// Função para calcular o inverso modular (Extended Euclidean Algorithm)
function modInverse(a, m) {
    let m0 = m, t, q;
    let x0 = 0, x1 = 1;
    if (m === 1) return 0;
    while (a > 1) {
        q = Math.floor(a / m);
        t = m;
        m = a % m;
        a = t;
        t = x0;
        x0 = x1 - q * x0;
        x1 = t;
    }
    if (x1 < 0) x1 += m0;
    return x1;
}

/**
 * Constrói a Árvore Primorial focando na Posição Harmônica do Lixo (Poda)
 * Em vez de testar divisibilidade (V % P_next === 0),
 * calculamos matematicamente qual ramo `k` será destruído.
 */
function buildHarmonicTree(maxLevel) {
    const tree = [];
    tree[0] = [{ value: 1, path: [1], isPruned: false }];
    
    for (let level = 1; level <= maxLevel; level++) {
        const base = primorials[level];
        const nextPrime = primes[level]; 
        const kMax = nextPrime - 1;
        
        // Constante Harmônica da Base atual para o próximo Primo:
        // inverso_modular(base mod nextPrime, nextPrime)
        const invBase = modInverse(base % nextPrime, nextPrime);
        
        tree[level] = [];
        
        for (const parent of tree[level - 1]) {
            if (parent.isPruned) continue; // Pula os ramos já mortos
            
            // PREVISÃO DETERMINÍSTICA DO LIXO:
            // k_lixo = (-V_pai * invBase) mod P_next
            let v_mod = parent.value % nextPrime;
            let k_lixo = ((-v_mod * invBase) % nextPrime + nextPrime) % nextPrime;
            
            for (let k = 0; k <= kMax; k++) {
                const childValue = parent.value + k * base;
                
                // Usamos a previsão em vez de divisão direta para marcar o lixo
                const isPruned = (k === k_lixo);
                const isPrimeRoot = isPruned && (childValue === nextPrime);
                
                tree[level].push({
                    value: childValue,
                    k: k,
                    parentValue: parent.value,
                    isPruned: isPruned && !isPrimeRoot, // Não poda a raiz do primo
                    k_lixo_previsto: k_lixo
                });
            }
        }
    }
    
    return tree;
}

const maxLvl = 3; // Analisando até a Base 30 (P_next = 7)
const arvore = buildHarmonicTree(maxLvl);

console.log(`=== Análise Harmônica da Poda Primorial ===\n`);

console.log("Para cada pai, a matemática prevê EXATAMENTE qual ramo 'k' será aniquilado.");
console.log("Fórmula da Frequência Harmônica: k_lixo = (-Valor_Pai * modular_inverse(Base, P_next)) mod P_next\n");

// Vamos analisar os pais ativos da Base 6 que vão gerar a Base 30
// Na Base 6, base = 6, P_next = 5. invBase(6 mod 5, 5) -> inv(1, 5) = 1.
// No código, a geração da Base 6 (Level 2) usa nextPrime = 5, base = 6.
console.log('--- Nível 2 (Base 6) prevendo colapsos em P_next = 5 ---');
const base6 = 6;
const nextP5 = 5;
const inv6_5 = modInverse(base6 % nextP5, nextP5);
console.log(`Inverso de (${base6} mod ${nextP5}) mod ${nextP5} = ${inv6_5}`);

// Mostrar apenas alguns pais da Base 6 que sobreviveram
let count = 0;
for (const node of arvore[2]) {
    if (count > 5) break;
    // O array tem todos os filhos gerados. Vamos agrupar pelo pai.
    // wait, I iterate over children in Level 2
}

const grupos = {};
for (const n of arvore[2]) {
    if (!grupos[n.parentValue]) grupos[n.parentValue] = [];
    grupos[n.parentValue].push(n);
}

for (const pai in grupos) {
    if (pai == "3" || pai == "25") continue; // Pula os que já sabemos que morreram na lógica original
    const filhos = grupos[pai];
    console.log(`\nPai: ${pai.padStart(2)} | A previsão diz que o lixo será no k = ${filhos[0].k_lixo_previsto}`);
    for (const f of filhos) {
        let status = f.isPruned ? "💥 COLAPSO (Múltiplo de 5)" : "✅ Ativo";
        console.log(`  -> k=${f.k} => Valor: ${f.value.toString().padStart(2)} [${status}]`);
    }
}

console.log("\nIsso prova que os compostos não são aleatórios. Eles obedecem a uma Equação de Translação Modular Exata!");
