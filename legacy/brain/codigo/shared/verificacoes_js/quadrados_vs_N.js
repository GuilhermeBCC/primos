// Exploração: Quadrados Perfeitos × Domínio Primorial × Trajetória de N
function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

const gamma = 0.57721566490153286;
const primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43];
const Ns = [4,11,83,616,33617,248397,13562027,100210581];

// ============================================================
// 1. p² vs N vs P# — as três quantidades
// ============================================================
console.log("=== 1. TRÊS QUANTIDADES: p², N_k, P_k# ===");
console.log("p\tp²\t\tN_k\t\tP#\t\t\tp²/N\t\tp²/P#\t\tN/P#");
let primorial = 1n;
for (let i = 0; i < 8; i++) {
    const p = primes[i];
    primorial *= BigInt(p);
    const p2 = p * p;
    const N = Ns[i];
    console.log(`${p}\t${p2}\t\t${N}\t\t${primorial}\t\t\t${(p2/N).toFixed(6)}\t${(p2/Number(primorial)).toFixed(6)}\t${(N/Number(primorial)).toFixed(4)}`);
}

// ============================================================
// 2. p² vs e^{p-γ}: quando p² perde para N?
// ============================================================
console.log("\n=== 2. p² vs e^{p-γ}: cruzamento ===");
console.log("p\tp²\t\te^{p-γ}\t\tp²/e^{p-γ}\tln(p²)\tp-γ");
for (const p of [2,3,5,7,11,13,17,19,23,29,37,47,71,97]) {
    const p2 = p*p;
    const epg = Math.exp(p - gamma);
    const ratio = p2 / epg;
    console.log(`${p}\t${p2}\t\t${epg.toFixed(1)}\t\t${ratio.toExponential(3)}\t\t${(2*Math.log(p)).toFixed(3)}\t${(p-gamma).toFixed(3)}`);
}
console.log(">> p² = e^{2ln(p)}, N ≈ e^{p-γ}. Cruzamento quando 2ln(p) = p-γ");
console.log(">> Para p≥7: p-γ >> 2ln(p), então N >> p² SEMPRE");

// ============================================================
// 3. Quadrados no domínio primorial: p² mod P#
// ============================================================
console.log("\n=== 3. p² mod P# (posição do quadrado no domínio) ===");
const primorials_list = [2,6,30,210,2310,30030,510510,9699690];
const allPrimes = sieve(200);

console.log("p\tp²\tp² mod 2\tmod 6\tmod 30\tmod 210\tmod 2310");
for (const p of allPrimes.slice(0, 25)) {
    const p2 = p * p;
    const m2 = p2 % 2;
    const m6 = p2 % 6;
    const m30 = p2 % 30;
    const m210 = p2 % 210;
    const m2310 = p2 % 2310;
    console.log(`${p}\t${p2}\t${m2}\t\t${m6}\t${m30}\t${m210}\t${m2310}`);
}

// ============================================================
// 4. N_k mod P# — onde N cai no domínio?
// ============================================================
console.log("\n=== 4. N_k mod P_k# vs p_{k+1}² mod P_k# ===");
console.log("(Comparando a posição de N e do próximo quadrado dentro do primorial)");
primorial = 1n;
console.log("p_k\tP_k#\t\tN_k\tN mod P#\tp²_{k+1}\tp²_{k+1} mod P#\tDist");
for (let i = 0; i < 7; i++) {
    const p = primes[i];
    primorial *= BigInt(p);
    const N = Ns[i];
    const N_mod = N % Number(primorial);
    const pnext = primes[i + 1];
    const p2next = pnext * pnext;
    const p2_mod = p2next % Number(primorial);
    const dist = Math.abs(N_mod - p2_mod);
    console.log(`${p}\t${primorial}\t\t${N}\t${N_mod}\t\t${p2next}\t\t${p2_mod}\t\t\t${dist}`);
}

// ============================================================
// 5. Spokes de quadrados vs spokes de N
// ============================================================
console.log("\n=== 5. SPOKES MOD 30: p² sempre em {1,19}, e N_k? ===");
console.log("p\tp²\tp² mod 30\tN_k\tN mod 30\tMesmo spoke?");
for (let i = 2; i < 8; i++) { // skip p=2,3 (base de 30)
    const p = primes[i];
    const p2 = p * p;
    const N = Ns[i];
    console.log(`${p}\t${p2}\t${p2 % 30}\t\t${N}\t${N % 30}\t\t${p2%30 === N%30 ? '✅' : '❌'}`);
}

// ============================================================
// 6. Quantos quadrados existem entre N_k e N_{k+1}?
// ============================================================
console.log("\n=== 6. QUADRADOS PERFEITOS entre N_k e N_{k+1} ===");
console.log("p_k→p_{k+1}\tN_k\t\tN_{k+1}\t\t√N_k\t√N_{k+1}\tQuadrados no intervalo");
for (let i = 0; i < Ns.length - 1; i++) {
    const sqrtLo = Math.ceil(Math.sqrt(Ns[i]));
    const sqrtHi = Math.floor(Math.sqrt(Ns[i + 1]));
    const count = sqrtHi - sqrtLo + 1;
    console.log(`${primes[i]}→${primes[i+1]}\t\t${Ns[i]}\t\t${Ns[i+1]}\t\t${sqrtLo}\t${sqrtHi}\t\t${count}`);
}

// ============================================================
// 7. A razão N_k / p_k² ao longo do tempo
// ============================================================
console.log("\n=== 7. N_k / p_k² (N cresce muito mais rápido que p²) ===");
console.log("k\tp\tp²\t\tN_k\t\tN/p²\t\tln(N/p²)");
for (let i = 0; i < 8; i++) {
    const p = primes[i];
    const ratio = Ns[i] / (p * p);
    console.log(`${i+1}\t${p}\t${p*p}\t\t${Ns[i]}\t\t${ratio.toFixed(4)}\t\t${Math.log(ratio).toFixed(4)}`);
}

// ============================================================
// 8. Gap primo vs p_{k+1}² - p_k² (gaps de quadrados)
// ============================================================
console.log("\n=== 8. GAPS: primos vs quadrados de primos ===");
console.log("Se gaps de p² tivessem padrão, derivaríamos gaps de p");
console.log("p_k→p_{k+1}\tΔp\tp²_{k+1}-p²_k\tRazão Δp²/Δp\t≈ p_k+p_{k+1}");
for (let i = 0; i < 7; i++) {
    const dp = primes[i+1] - primes[i];
    const dp2 = primes[i+1]**2 - primes[i]**2;
    const ratio = dp2 / dp;
    const sum = primes[i] + primes[i+1];
    console.log(`${primes[i]}→${primes[i+1]}\t\t${dp}\t${dp2}\t\t${ratio.toFixed(1)}\t\t${sum}`);
}
console.log(">> Δp² = Δp × (p_k + p_{k+1}), identidade algébrica trivial (a²-b²=(a+b)(a-b))");

// ============================================================
// 9. Spokes de p² no domínio primorial EXPANDIDO
// ============================================================
console.log("\n=== 9. p² mod P# para primos maiores (padrão nos spokes?) ===");
console.log("p\tp² mod 30\tp² mod 210\tp² mod 2310\tSpoke mod 30");
const bigPrimes = sieve(200);
for (const p of bigPrimes.slice(3)) { // p > 5
    console.log(`${p}\t${p*p % 30}\t\t${p*p % 210}\t\t${p*p % 2310}\t\t${p*p%30===1?'spoke 1':'spoke 19'}`);
}

// ============================================================
// 10. TESTE CHAVE: Se N_k e p² estão ambos no domínio,
//     a distância entre eles tem padrão?
// ============================================================
console.log("\n=== 10. DISTÂNCIA N_k - p_k² ===");
console.log("p\tN_k - p²\t(N-p²)/p\t(N-p²)/N\tln(N-p²) vs p");
for (let i = 0; i < 8; i++) {
    const p = primes[i];
    const diff = Ns[i] - p*p;
    if (diff > 0) {
        console.log(`${p}\t${diff}\t\t${(diff/p).toFixed(2)}\t\t${(diff/Ns[i]).toExponential(3)}\t${Math.log(diff).toFixed(3)} vs ${p}`);
    } else {
        console.log(`${p}\t${diff}\t\tN < p² !`);
    }
}

// ============================================================
// 11. Fração do vazio φ(P#)/P# vs N_k/P#
// ============================================================
console.log("\n=== 11. VAZIO vs N: φ(P#)/P# e N/P# ===");
primorial = 1n;
let euler_totient = 1;
console.log("p\tP#\t\tφ(P#)/P#\tN/P#\t\t(N/P#)/(φ/P#)\t= N/φ(P#)");
for (let i = 0; i < 8; i++) {
    const p = primes[i];
    primorial *= BigInt(p);
    euler_totient *= (p - 1);
    const voidFrac = euler_totient / Number(primorial);
    const nRatio = Ns[i] / Number(primorial);
    const rel = nRatio / voidFrac;
    console.log(`${p}\t${primorial}\t\t${voidFrac.toFixed(6)}\t${nRatio.toFixed(6)}\t${rel.toFixed(4)}\t\t= ${Ns[i]}/${euler_totient}`);
}
