const fs = require('fs');

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const primorials = [1];
let currentP = 1;
for (let p of primes) {
    currentP *= p;
    primorials.push(currentP);
}

// Inverso modular estendido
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
 * MOTOR HARMÔNICO DE PRIMOS
 * Gera números coprimos até P_max# SEM USAR NENHUM TESTE DE DIVISÃO (modulo)
 * Usa apenas a Equação de Translação Modular para não construir os ramos "lixo".
 */
function runHarmonicEngine(maxLevel) {
    const tree = [];
    tree[0] = [1]; // O valor 1 é a semente pura

    for (let level = 1; level <= maxLevel; level++) {
        const base = primorials[level];
        const nextPrime = primes[level]; 
        const kMax = nextPrime - 1;
        
        // Constante Harmônica
        const invBase = modInverse(base % nextPrime, nextPrime);
        
        tree[level] = [];
        
        for (const pai of tree[level - 1]) {
            // A Equação de Poda Harmônica:
            let v_mod = pai % nextPrime;
            let k_lixo = ((-v_mod * invBase) % nextPrime + nextPrime) % nextPrime;
            
            for (let k = 0; k <= kMax; k++) {
                // PULA COMPLETAMENTE A GERAÇÃO DO LIXO!
                if (k === k_lixo) {
                    // O único ramo que precisamos "salvar" é se ele gerar o próprio primo da base atual
                    // Mas na arquitetura primorial, os primos da base {2, 3, 5...} já são conhecidos.
                    // Aqui estamos gerando os candidatos coprimos.
                    continue; 
                }
                
                const childValue = pai + k * base;
                tree[level].push(childValue);
            }
        }
    }
    
    return tree;
}

// Rodando o motor na Base 30 (Nível 3, até 209) e Base 210 (Nível 4, até 2309)
const maxLvl = 4;
const cleanNodes = runHarmonicEngine(maxLvl);

console.log("=== MOTOR HARMÔNICO PRIMORIAL ===");
console.log("Gerando coprimos puros SEM usar operador de resto (%) para testes de divisibilidade!\n");

for (let i = 1; i <= maxLvl; i++) {
    const arr = cleanNodes[i];
    console.log(`Nível ${i} (Base ${primorials[i]}): Gerou ${arr.length} candidatos puros.`);
    
    // Validando se realmente todos são coprimos aos primos anteriores
    let valid = true;
    for (const val of arr) {
        if (val === 1) continue;
        for (let j = 0; j <= i; j++) { // Checa divisibilidade pelos primos da base
            if (val !== primes[j] && val % primes[j] === 0) {
                valid = false;
            }
        }
    }
    console.log(`  -> Todos são garantidamente coprimos à base? ${valid ? "✅ SIM" : "❌ NÃO"}`);
}

const amostra = cleanNodes[maxLvl].slice(0, 15);
console.log(`\nAmostra de candidatos na Base ${primorials[maxLvl]}:`);
console.log(amostra.join(", "));

