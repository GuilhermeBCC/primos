console.log("=== PARTE 1: A Exponenciação Infinita (Equação de Pell) ===");
// Vamos usar X^2 - 2Y^2 = 1. A solução semente é X=3, Y=2
let k = 2n;
let x1 = 3n, y1 = 2n;
let x = x1, y = y1;

console.log(`Semente inicial (n=1): X=${x}, Y=${y}  =>  X^2 - ${k}Y^2 = ${x*x - k*y*y}`);

for (let n = 2; n <= 15; n++) {
    // Multiplicação de matriz/complexa para a próxima exponenciação:
    // (x + y*sqrt(2)) * (3 + 2*sqrt(2))
    let x_new = x * x1 + k * y * y1;
    let y_new = x * y1 + y * x1;
    x = x_new;
    y = y_new;
    
    let balance = x*x - k*y*y;
    console.log(`Exponenciação n=${n.toString().padEnd(2, ' ')}: X=${x.toString().padEnd(15, ' ')} Y=${y.toString().padEnd(15, ' ')}  =>  X^2 - ${k}Y^2 = ${balance}`);
}

console.log("\n(Mesmo com X e Y crescendo exponencialmente ao infinito, a estrutura absorve o crescimento para manter a constante 1 intacta.)\n");


console.log("=== PARTE 2: A Conservação 1 no Espaço dos Primos ( 6/pi^2 * pi^2/6 = 1 ) ===");

function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

// Pré-computa primos até 1 milhão
const primes = [];
for (let i = 2; i <= 1000000; i++) {
    if (isPrime(i)) primes.push(i);
}

// pi^2 / 6 (Zeta de 2)
const pi2_over_6 = (Math.PI * Math.PI) / 6.0;

console.log(`${'Limite do Primal (P)'.padEnd(22)} | ${'Densidade de Vazio (∏ 1 - 1/p²)'.padEnd(33)} | ${'(Densidade) * (π²/6)'}`);
console.log("-".repeat(85));

const limits = [10, 100, 1000, 10000, 100000, 500000, 1000000];
for (let limit of limits) {
    let density = 1.0;
    for (let p of primes) {
        if (p > limit) break;
        density *= (1.0 - 1.0 / (p * p));
    }
    
    // O Balanço deve tender exatamente para 1
    let balance = density * pi2_over_6;
    console.log(`Até p=${limit.toString().padEnd(16, ' ')} | ${density.toFixed(18).padEnd(33, ' ')} | ${balance.toFixed(18)}`);
}

console.log("\nConclusão: À medida que aplicamos mais primos (exponenciação da roda primorial), o Balanço tende rigorosamente a 1.000000000000000000.");
