const fs = require('fs');

// Primes and their primorials
const primes = [2, 3, 5, 7, 11, 13, 17, 19];
const primorials = [1];
let currentP = 1;
for (let p of primes) {
    currentP *= p;
    primorials.push(currentP);
}

/**
 * Constrói a Árvore da Matriz Primorial com Poda (Pruning)
 * Os ramos que se tornam múltiplos do `nextPrime` são identificados como sub-árvores de "Lixo",
 * pois todos os seus descendentes herdarão esse fator.
 */
function buildPrunedTree(maxLevel) {
    const tree = [];
    // Nível 0: semente = 1
    tree[0] = [{ value: 1, path: [1], factor: null, isPruned: false }];
    
    for (let level = 1; level <= maxLevel; level++) {
        const base = primorials[level];
        const prevPrime = primes[level - 1]; // O primo que testamos neste nível para poda
        const nextPrime = primes[level]; 
        const kMax = nextPrime - 1;
        
        tree[level] = [];
        
        for (const parent of tree[level - 1]) {
            // Se o pai já foi podado (é raiz de uma sub-árvore de lixo), não precisamos gerar os filhos,
            // ou podemos gerar para mostrar que TODOS serão lixo. Vamos gerar mas marcar como podados.
            for (let k = 0; k <= kMax; k++) {
                const childValue = parent.value + k * base;
                
                let isPruned = parent.isPruned;
                let factor = parent.factor;
                let isPrimeRoot = false;

                // Se o nó ainda não foi podado, verificamos se ele é divisível pelo prime anterior
                // Exemplo: No nível 1 (Base 2), verificamos divisibilidade por 3 (prevPrime no nível 2, mas aqui é base 2, nextPrime=3).
                // Na verdade, a divisibilidade que quebra no nível `level` (Base P#) é por `primes[level]`.
                // Vamos testar se childValue é divisível por `nextPrime`.
                if (!isPruned) {
                    if (childValue % nextPrime === 0) {
                        isPruned = true;
                        factor = nextPrime;
                        if (childValue === nextPrime) {
                            isPrimeRoot = true; // É o próprio primo, então ele é válido, mas seus FILHOS serão lixo
                        }
                    }
                }

                tree[level].push({
                    value: childValue,
                    k: k,
                    base: base,
                    parentValue: parent.value,
                    path: [...parent.path, childValue],
                    isPruned: isPruned,
                    factor: factor,
                    isPrimeRoot: isPrimeRoot
                });
            }
        }
    }
    
    return tree;
}

const maxLvl = 3; // Base 30
const arvore = buildPrunedTree(maxLvl);

console.log(`=== Árvore Matriz Primorial com Poda de Ramos (Nível ${maxLvl}) ===\n`);

let stats = [];

for (let i = 1; i <= maxLvl; i++) {
    const nodes = arvore[i];
    const total = nodes.length;
    const pruned = nodes.filter(n => n.isPruned && !n.isPrimeRoot).length;
    const roots = nodes.filter(n => n.isPrimeRoot).length;
    const active = total - pruned - roots; // Ramos que continuam limpos
    
    stats.push({
        Nível: i,
        Base: primorials[i],
        P_next: primes[i],
        'Total de Nós': total,
        'Ramos Ativos (Coprimos)': active,
        'Sub-árvores Isoladas': roots,
        'Nós Lixo (Múltiplos)': pruned
    });
}
console.table(stats);

console.log('\n--- Detalhamento do Nível 1 (Base 2) ---');
console.log('Aqui vemos o nó "3" sendo isolado. Ele é o Prime Root (Válido), mas todos os seus futuros filhos serão múltiplos de 3.');
arvore[1].forEach(n => {
    let status = n.isPrimeRoot ? "🌟 Prime Root (Pai Lixo)" : (n.isPruned ? `❌ Lixo (fator ${n.factor})` : "✅ Ativo");
    console.log(`Valor: ${n.value.toString().padStart(2)} | k: ${n.k} | Status: ${status}`);
});

console.log('\n--- Detalhamento do Nível 2 (Base 6) ---');
console.log('Os filhos do "3" herdam a divisibilidade por 3. E novos nós divisíveis por 5 (P_next=5) são isolados.');
arvore[2].forEach(n => {
    let status = "";
    if (n.parentValue === 3) {
        status = `💀 Herdou Lixo do pai (3)`;
    } else if (n.isPrimeRoot) {
        status = `🌟 Prime Root (Pai Lixo)`;
    } else if (n.isPruned) {
        status = `❌ Novo Lixo (fator ${n.factor})`;
    } else {
        status = `✅ Ativo`;
    }
    console.log(`Pai: ${n.parentValue.toString().padStart(2)} | k: ${n.k} | k*6 = ${(n.k * 6).toString().padStart(2)} | Valor: ${n.value.toString().padStart(2)} | Status: ${status}`);
});

// Vamos criar um relatório e salvar num arquivo txt na mesma pasta
let report = `RELATÓRIO: A ÁRVORE/MATRIZ PRIMORIAL (Tabela 4)\n`;
report += `\nA Matriz Primorial gera todas as combinações de números ímpares usando as bases P#.\n`;
report += `No entanto, ao invés de usar divisão para encontrar os primos, a Árvore estrutura os primos isolando os "ramos corrompidos".\n`;
report += `Quando um valor atinge a divisibilidade do próximo primo da base, a sub-árvore daquele nó passa a gerar APENAS múltiplos daquele primo!\n`;

fs.writeFileSync(__dirname + '/arvore_relatorio.txt', report);
console.log('\nRelatório salvo em: ' + __dirname + '/arvore_relatorio.txt');
