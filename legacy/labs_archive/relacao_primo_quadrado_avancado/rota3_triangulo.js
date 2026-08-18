const fs = require('fs');

// Gerar primos
function getPrimes(max_k) {
    let primes = [];
    let p = 2;
    while (primes.length < max_k) {
        let isPrime = true;
        for (let i = 2; i * i <= p; i++) {
            if (p % i === 0) { isPrime = false; break; }
        }
        if (isPrime) primes.push(p);
        p++;
    }
    return primes;
}

const K = 20; // Analisar as primeiras 20 "camadas" do Triângulo
const primes = getPrimes(K);
const target = 6 / (Math.PI * Math.PI); // 0.607927...

let out = "Camada_K,Produto_Total,Termos_Pascal,Erro_Relativo\n";
console.log("=== Construindo o Triângulo Primorial Quadrático ===");
console.log(`Alvo de ancoragem (6/pi^2): ${target.toFixed(6)}`);

let running_product = 1.0;

for (let k = 1; k <= K; k++) {
    let p = primes[k-1];
    running_product *= (1.0 - 1.0 / (p * p));
    
    // O número de termos na expansão combinatória é exatamente a soma da k-ésima linha de Pascal
    let terms = Math.pow(2, k); 
    let erro = Math.abs(running_product - target);
    
    out += `${k},${running_product.toFixed(6)},${terms},${erro.toExponential(4)}\n`;
    
    if (k <= 5 || k % 5 === 0) {
        console.log(`k=${k} (Primos até ${p}) | Nós em Pascal: 2^${k}=${terms} | Valor: ${running_product.toFixed(6)}`);
    }
}

// Para provar a convergência profunda, calcular k=100.000 (sem a matriz inteira de termos)
let K_deep = 100000;
let deep_primes = getPrimes(K_deep);
let deep_prod = 1.0;
for(let p of deep_primes) {
    deep_prod *= (1.0 - 1.0/(p*p));
}
console.log(`\nProfundidade Extrema (k=${K_deep}): ${deep_prod.toFixed(6)}`);
console.log(`Erro Absoluto na profundidade: ${Math.abs(deep_prod - target).toExponential(4)}`);

fs.writeFileSync('rota3_resultados.csv', out);
