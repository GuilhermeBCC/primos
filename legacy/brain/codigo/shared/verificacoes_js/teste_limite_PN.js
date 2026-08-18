const fs = require('fs');

function sieve(max) {
    let isPrime = new Uint8Array(max + 1);
    isPrime.fill(1);
    isPrime[0] = 0; isPrime[1] = 0;
    for (let i = 2; i * i <= max; i++) {
        if (isPrime[i]) {
            for (let j = i * i; j <= max; j += i) isPrime[j] = 0;
        }
    }
    let primes = [];
    for (let i = 2; i <= max; i++) {
        if (isPrime[i]) primes.push(i);
    }
    return primes;
}

const primes = sieve(1000000);
let theta = 0;

console.log("p\ttheta(p)\ttheta(p)-p\tRatio P#/N");
const gamma = 0.5772156649;

let steps = [10, 100, 1000, 10000, 100000, 1000000];
let stepIdx = 0;

for (let i = 0; i < primes.length; i++) {
    const p = primes[i];
    theta += Math.log(p);
    
    if (p >= steps[stepIdx]) {
        let diff = theta - p;
        let ratio = Math.exp(diff + gamma);
        console.log(`${p}\t${theta.toFixed(2)}\t${diff.toFixed(2)}\t\t${ratio.toExponential(4)}`);
        stepIdx++;
        if (stepIdx >= steps.length) break;
    }
}
