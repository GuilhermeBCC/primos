const fs = require('fs');

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const gamma = 0.57721566490153286;

function getExactN(p) {
    let guess = Math.exp(p - gamma);
    let N = Math.floor(guess) - 5;
    if (N < 1) N = 1;
    while (true) {
        let H_approx = Math.log(N) + gamma + 1/(2*N) - 1/(12*N*N);
        if (H_approx >= p) return BigInt(N);
        N++;
    }
}

// Generate primorials
const primorials = [];
let p_prod = 1n;
for (let i = 0; i < 10; i++) {
    p_prod *= BigInt(primes[i]);
    primorials.push(p_prod);
}

// Decompose a number into Primorial Base
// N = c_k * P_k# + c_{k-1} * P_{k-1}# + ... + c_1 * P_1# + semente
function toPrimorialBase(n_big) {
    let coords = [];
    let rem = n_big;
    for (let i = primorials.length - 1; i >= 0; i--) {
        let p_val = primorials[i];
        if (p_val <= rem || coords.length > 0) {
            let c = rem / p_val;
            coords.push(c.toString());
            rem = rem % p_val;
        } else {
            coords.push("0");
        }
    }
    coords.push(rem.toString()); // Semente
    // Remove leading zeros
    while(coords.length > 1 && coords[0] === "0") {
        coords.shift();
    }
    return coords.join(":");
}

console.log("k\tp\tN_k\t\t\tPrimorial Base Coords (.. : c3 : c2 : c1 : semente)");
for (let k = 0; k < primes.length; k++) {
    const p = primes[k];
    const N = getExactN(p);
    const primBase = toPrimorialBase(N);
    console.log(`${k+1}\t${p}\t${N.toString().padEnd(15, ' ')}\t${primBase}`);
}
