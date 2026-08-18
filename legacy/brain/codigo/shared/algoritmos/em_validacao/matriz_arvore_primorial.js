const fs = require('fs');

// Primes and their primorials
const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
const primorials = [1];
let currentP = 1;
for (let p of primes) {
    currentP *= p;
    primorials.push(currentP);
}
// primorials: [1, 2, 6, 30, 210, 2310, 30030, ...]

/**
 * Constrói a árvore de combinações da Tabela 4
 * Nível 0: Semente (1)
 * Nível 1: Base 2 (k1 * 2 + semente), k1 em [0, 1, 2] (P_next=3)
 * Nível 2: Base 6 (k2 * 6 + nó_anterior), k2 em [0..4] (P_next=5)
 */
function buildPrimorialTree(maxLevel) {
    // Matriz que armazenará os nós de cada nível
    // matriz[nivel] = array de valores
    const tree = [];
    
    // Nível 0: semente = 1
    tree[0] = [{ value: 1, path: [1] }];
    
    for (let level = 1; level <= maxLevel; level++) {
        const base = primorials[level]; // ex: primorials[1] = 2
        const nextPrime = primes[level]; // ex: primes[1] = 3
        const kMax = nextPrime - 1;
        
        tree[level] = [];
        
        // Cada nó do nível anterior atua como um nó "pai"
        for (const parent of tree[level - 1]) {
            // Gera os filhos
            for (let k = 0; k <= kMax; k++) {
                const childValue = parent.value + k * base;
                tree[level].push({
                    value: childValue,
                    k: k,
                    base: base,
                    parentValue: parent.value,
                    path: [...parent.path, childValue]
                });
            }
        }
    }
    
    return tree;
}

// Analisando a árvore até o nível 3 (Base 30, gerando até P_4# - 1 = 209)
const maxLevel = 3;
const arvore = buildPrimorialTree(maxLevel);

console.log(`=== Árvore Primorial (Tabela 4) até o nível ${maxLevel} ===\n`);

for (let i = 0; i <= maxLevel; i++) {
    console.log(`Nível ${i} (Base ${primorials[i]}): ${arvore[i].length} nós gerados`);
}

console.log('\n--- Amostra do Nível 2 (Base 6) ---');
console.log('A base 6 (k * 6) se soma aos valores do Nível 1 (1, 3, 5)');
console.log('P_next = 5, então k varia de 0 a 4');
for (const node of arvore[2].slice(0, 10)) {
    console.log(`Pai: ${node.parentValue.toString().padStart(2)} | k: ${node.k} | k*Base: ${node.k * 6} | Valor gerado: ${node.value.toString().padStart(2)} | Caminho: ${node.path.join(' -> ')}`);
}

// Transformando a árvore em uma Matriz de Transição
console.log('\n=== Matriz de Construção dos Valores ===');
// Vamos mapear os coeficientes (k_n, ..., k_1) que formam cada número
// Para isso, faremos uma função que, dado N, retorna sua "linha na matriz"
function decomporTabela4(N, maxBaseIndex) {
    let curr = N;
    let coeficientes = {};
    for (let i = maxBaseIndex; i >= 1; i--) {
        const base = primorials[i];
        const k = Math.floor(curr / base);
        coeficientes[`Base_${base}`] = k;
        curr = curr % base;
    }
    coeficientes['Semente'] = curr; // Deve ser 1 para ímpares puros, mas N pode ser par
    return coeficientes;
}

console.log('Testando a decomposição (Matriz de Coeficientes) para os primeiros primos:');
const primosTeste = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const table = [];
for (let p of primosTeste) {
    table.push({
        Primo: p,
        ...decomporTabela4(p, 3)
    });
}
console.table(table);

// Extraindo estatísticas
let oddNumbersCount = 0;
let primeCount = 0;

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

arvore[maxLevel].forEach(node => {
    if (node.value % 2 !== 0) oddNumbersCount++;
    if (isPrime(node.value)) primeCount++;
});

console.log(`\nNo Nível ${maxLevel} (Base ${primorials[maxLevel]}), o valor máximo gerado é ${arvore[maxLevel][arvore[maxLevel].length-1].value}`);
console.log(`Isso corresponde exatamente a ${primorials[maxLevel+1] - 1}`);
console.log(`Quantidade de valores ímpares gerados na árvore de base mista: ${oddNumbersCount}`);
console.log(`Quantidade de primos gerados: ${primeCount}`);

