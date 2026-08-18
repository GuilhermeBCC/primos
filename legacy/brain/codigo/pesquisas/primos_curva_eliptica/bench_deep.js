const fs = require('fs');
const S = require('./schoof.js');

function isPrime(n) {
    if (n <= 1n) return false;
    if (n <= 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;
    for (let i = 5n; i * i <= n; i += 6n)
        if (n % i === 0n || n % (i + 2n) === 0n) return false;
    return true;
}

let startP = 10000000000n; // 10^10
let count = 0;
let t0 = Date.now();

for (let p = startP; count < 5; p++) {
    if (!isPrime(p)) continue;
    let t_start = Date.now();
    let ap = S.schoof(0n, 7n, p);
    let t_end = Date.now();
    console.log(`p = ${p}, a_p = ${ap}, time: ${t_end - t_start}ms`);
    count++;
}
let t1 = Date.now();
console.log(`Total time for 5 primes: ${t1 - t0}ms`);
