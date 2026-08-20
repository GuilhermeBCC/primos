const fs = require('fs');

/**
 * Script Inicial: Tradução de Curvas Elípticas para Primos
 * Curva base de exemplo (Condutor 37a1): y^2 = x^3 - x
 * Ou a curva mais famosa (Condutor 11a1): y^2 + y = x^3 - x^2 - 10x - 20
 * Vamos usar uma curva de Weierstrass simplificada genérica:
 * E: y^2 = x^3 + Ax + B
 */

const A = -1n;
const B = 1n; // Curva y^2 = x^3 - x + 1

// Função para verificar se um número é primo
function isPrime(num) {
    if (num <= 1n) return false;
    if (num <= 3n) return true;
    if (num % 2n === 0n || num % 3n === 0n) return false;
    for (let i = 5n; i * i <= num; i += 6n) {
        if (num % i === 0n || num % (i + 2n) === 0n) return false;
    }
    return true;
}

// Calcula o rastro de Frobenius a_p para a curva y^2 = x^3 + Ax + B mod p
function calculateAp(A, B, p) {
    let N_p = 1n; // O ponto no infinito (O)

    // Calculamos o número de pontos (x,y)
    for (let x = 0n; x < p; x++) {
        let rhs = (x * x * x + A * x + B) % p;
        if (rhs < 0n) rhs += p;
        
        // Verifica se rhs é resíduo quadrático mod p usando o critério de Euler
        // rhs^((p-1)/2) = 1 mod p (se resíduo), 0 (se 0), -1 mod p (se não)
        if (rhs === 0n) {
            N_p += 1n; // Um ponto (x, 0)
        } else {
            let euler = powerMod(rhs, (p - 1n) / 2n, p);
            if (euler === 1n) {
                N_p += 2n; // Dois pontos (x, y) e (x, -y)
            }
        }
    }
    // a_p = p + 1 - N_p
    return p + 1n - N_p;
}

// Exponenciação modular: base^exp mod p
function powerMod(base, exp, mod) {
    let res = 1n;
    base = base % mod;
    while (exp > 0n) {
        if (exp % 2n === 1n) res = (res * base) % mod;
        base = (base * base) % mod;
        exp = exp / 2n;
    }
    return res;
}

// Geração de Dados para a Bacia Primorial
const LIMIT = 1000n; // Analisar para os primeiros primos até 1000
const resultados = [];

console.log(`Gerando a_p para E: y^2 = x^3 ${A >= 0 ? '+' : ''}${A}x ${B >= 0 ? '+' : ''}${B}`);

for (let p = 2n; p <= LIMIT; p++) {
    if (isPrime(p)) {
        // Ignora os primos de má redução (onde o discriminante é 0 mod p)
        let delta = (4n * A * A * A + 27n * B * B) % p;
        if (delta < 0n) delta += p;
        if (delta === 0n) {
            console.log(`Primo p=${p}: Má redução (Discriminante = 0 mod p). Ignorando...`);
            continue;
        }

        let ap = calculateAp(A, B, p);
        
        // Limite de Hasse: |a_p| <= 2 * sqrt(p)
        // Verificamos com aproximação float
        let hasseLimit = 2 * Math.sqrt(Number(p));
        let valid = Math.abs(Number(ap)) <= hasseLimit;

        resultados.push({
            p: Number(p),
            a_p: Number(ap),
            N_p: Number(p + 1n - ap),
            hasse_valid: valid,
            // Adicionamos classe primorial mod 30 para correlação
            mod30: Number(p % 30n)
        });
    }
}

// Salvando em CSV para análise de correlação
const csvHeader = "p,a_p,N_p,mod30\n";
const csvRows = resultados.map(r => `${r.p},${r.a_p},${r.N_p},${r.mod30}`).join('\n');
fs.writeFileSync('analise_ap_mod30.csv', csvHeader + csvRows);

console.log(`Análise concluída. ${resultados.length} primos processados.`);
console.log(`Dados salvos em analise_ap_mod30.csv para cruzar com a Roda Primorial.`);
