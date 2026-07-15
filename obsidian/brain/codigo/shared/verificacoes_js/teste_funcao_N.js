const fs = require('fs');

// Primes up to ~100
const primes = [
    2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97
];

const gamma = 0.57721566490153286060651209;

// Calculate exact N using Euler-Maclaurin inverted via binary search
// p = ln(N) + gamma + 1/(2N) => N approx e^(p - gamma)
function getExactN(p) {
    let lower = Math.floor(Math.exp(p - gamma) * 0.9);
    let upper = Math.ceil(Math.exp(p - gamma) * 1.1);
    
    // Find smallest integer N where ln(N) + gamma + 1/(2N) >= p
    for (let N = lower; N <= upper; N++) {
        let H_approx = Math.log(N) + gamma + 1/(2*N);
        if (H_approx >= p) return N;
    }
    return Math.round(Math.exp(p - gamma));
}

let P_prev = 1n;
let P_curr = 1n;

console.log("k\tp\tN_k\t\tP_k#\t\tN_k / P_{k-1}#\tN_k / P_k#\t(N_k % P_{k-1}#) / P_{k-1}#\t\te^(p-gamma)");
for (let k = 0; k < Math.min(20, primes.length); k++) {
    const p = primes[k];
    const N = getExactN(p);
    P_curr = P_prev * BigInt(p);
    
    let N_big = BigInt(N);
    let ratio_prev = Number(N_big) / Number(P_prev);
    let ratio_curr = Number(N_big) / Number(P_curr);
    
    let mod_prev = Number(N_big % P_prev) / Number(P_prev);
    
    let e_p_gamma = Math.exp(p - gamma);
    
    console.log(`${k+1}\t${p}\t${N}\t\t${P_curr}\t\t${ratio_prev.toFixed(4)}\t\t${ratio_curr.toFixed(4)}\t\t${mod_prev.toFixed(4)}\t\t\t\t${e_p_gamma.toFixed(2)}`);
    
    P_prev = P_curr;
}
