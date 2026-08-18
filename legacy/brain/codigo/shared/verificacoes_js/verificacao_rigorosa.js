// ============================================================
// VERIFICAÇÃO RIGOROSA DE TODAS AS AFIRMAÇÕES
// ============================================================

const gamma = 0.57721566490153286060651209;

// ---- Utilidades ----
function sieve(max) {
    const isPrime = new Uint8Array(max + 1);
    isPrime.fill(1); isPrime[0] = 0; isPrime[1] = 0;
    for (let i = 2; i * i <= max; i++)
        if (isPrime[i]) for (let j = i * i; j <= max; j += i) isPrime[j] = 0;
    const out = [];
    for (let i = 2; i <= max; i++) if (isPrime[i]) out.push(i);
    return out;
}

// Compute H(N) exactly via direct summation (for small N)
function harmonicExact(N) {
    let sum = 0;
    for (let i = 1; i <= N; i++) sum += 1 / i;
    return sum;
}

// Compute H(N) via Euler-Maclaurin (for large N)
function harmonicEM(N) {
    return Math.log(N) + gamma + 1/(2*N) - 1/(12*N*N) + 1/(120*N*N*N*N);
}

// Find exact N where H(N) >= p (brute force for small p, then binary search)
function findExactN(p) {
    if (p <= 19) {
        // Brute force for reliability
        let sum = 0;
        for (let n = 1; n <= 200000000; n++) {
            sum += 1 / n;
            if (sum >= p) return { N: n, H: sum };
        }
    }
    // For larger p, use Euler-Maclaurin to narrow range, then sweep
    let guess = Math.exp(p - gamma);
    let lo = Math.floor(guess * 0.999);
    let hi = Math.ceil(guess * 1.001);
    for (let N = lo; N <= hi; N++) {
        let H = harmonicEM(N);
        if (H >= p) return { N, H };
    }
    return { N: Math.round(guess), H: harmonicEM(Math.round(guess)) };
}

const primes8 = [2, 3, 5, 7, 11, 13, 17, 19];

// ============================================================
// VERIFICAÇÃO 1: A tabela N/e^p → e^{-γ} = 0.561459
// ============================================================
console.log("=" .repeat(80));
console.log("VERIFICAÇÃO 1: N/e^p → e^{-γ} ?");
console.log("Valor teórico de e^{-γ} =", Math.exp(-gamma));
console.log("=" .repeat(80));
console.log("p\tN\t\tH(N)\t\tErro H-p\t\tN/e^p\t\te^{p-γ}");

const Ns = [];
for (const p of primes8) {
    const { N, H } = findExactN(p);
    Ns.push(N);
    const ep = Math.exp(p);
    const ratio = N / ep;
    const epg = Math.exp(p - gamma);
    console.log(`${p}\t${N}\t\t${H.toFixed(8)}\t${(H - p).toExponential(2)}\t\t${ratio.toFixed(6)}\t\t${epg.toFixed(2)}`);
}

// ============================================================
// VERIFICAÇÃO 2: Euler-Maclaurin prevê N exato?
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 2: ln(N) + γ + 1/(2N) ≥ p prevê N exato?");
console.log("=" .repeat(80));
console.log("p\tN_exato\t\tln(N)+γ+1/2N\t\t≥ p?\tln(N-1)+γ+1/2(N-1)\t< p?");

for (let i = 0; i < primes8.length; i++) {
    const p = primes8[i];
    const N = Ns[i];
    const val_N = Math.log(N) + gamma + 1 / (2 * N);
    const val_Nm1 = Math.log(N - 1) + gamma + 1 / (2 * (N - 1));
    const ok_upper = val_N >= p;
    const ok_lower = val_Nm1 < p;
    console.log(`${p}\t${N}\t\t${val_N.toFixed(8)}\t${ok_upper ? '✅' : '❌'}\t${val_Nm1.toFixed(8)}\t\t${ok_lower ? '✅' : '❌'}`);
}

// ============================================================
// VERIFICAÇÃO 3: Razões N_{k+1}/N_k ≈ e^{Δp} ?
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 3: N_{k+1}/N_k ≈ e^{gap} ?");
console.log("=" .repeat(80));
console.log("p_k → p_{k+1}\tgap\tN_{k+1}/N_k\te^{gap}\t\tErro relativo");

for (let i = 0; i < Ns.length - 1; i++) {
    const gap = primes8[i + 1] - primes8[i];
    const ratio = Ns[i + 1] / Ns[i];
    const expected = Math.exp(gap);
    const err = Math.abs(ratio - expected) / expected;
    console.log(`${primes8[i]} → ${primes8[i + 1]}\t${gap}\t${ratio.toFixed(4)}\t\t${expected.toFixed(4)}\t\t${(err * 100).toFixed(4)}%`);
}

// ============================================================
// VERIFICAÇÃO 4: P#/N → e^γ = 1.78 ??? (AFIRMAÇÃO DO DOCUMENTO)
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 4: P#/N → e^γ = 1.78 ? (Afirmação doc Seção 7)");
console.log("Valor teórico de e^γ =", Math.exp(gamma));
console.log("=" .repeat(80));

let primorial = 1n;
let theta = 0;
console.log("p\tP#\t\t\tN\t\tP#/N\t\tθ(p)\t\tθ(p)-p\t\te^{θ(p)-p+γ}");

for (let i = 0; i < primes8.length; i++) {
    const p = primes8[i];
    primorial *= BigInt(p);
    theta += Math.log(p);
    
    const N = Ns[i];
    const ratio = Number(primorial) / N;
    const diff = theta - p;
    const predicted_ratio = Math.exp(diff + gamma);
    
    console.log(`${p}\t${primorial.toString().padEnd(15)}\t${N}\t\t${ratio.toFixed(6)}\t${theta.toFixed(4)}\t\t${diff.toFixed(4)}\t\t${predicted_ratio.toFixed(6)}`);
}

// ============================================================
// VERIFICAÇÃO 5: θ(p)/p → 1 vs θ(p) - p → 0 ???
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 5: θ(p)/p → 1 é DIFERENTE de θ(p)-p → 0");
console.log("PNT garante θ(p)/p → 1, mas θ(p)-p NÃO tende a zero!");
console.log("=" .repeat(80));

const allPrimes = sieve(1000000);
theta = 0;
console.log("p\t\tθ(p)\t\t\tθ(p)/p\t\tθ(p)-p\t\t|θ-p|/√p");

const checkpoints = [10, 100, 1000, 10000, 100000, 500000, 999983];
let cpIdx = 0;
for (const p of allPrimes) {
    theta += Math.log(p);
    if (p >= checkpoints[cpIdx]) {
        const ratio = theta / p;
        const diff = theta - p;
        const normalized = Math.abs(diff) / Math.sqrt(p);
        console.log(`${p}\t\t${theta.toFixed(2)}\t\t\t${ratio.toFixed(6)}\t${diff.toFixed(2)}\t\t${normalized.toFixed(4)}`);
        cpIdx++;
        if (cpIdx >= checkpoints.length) break;
    }
}

// ============================================================
// VERIFICAÇÃO 6: P#/e^p → 1 ??? (AFIRMAÇÃO DO DOCUMENTO)
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 6: P#/e^p = e^{θ(p)-p} → 1 ???");
console.log("=" .repeat(80));

primorial = 1n;
theta = 0;
console.log("p\te^{θ(p)-p} (=P#/e^p)\tθ(p)/p");

for (let i = 0; i < Math.min(12, allPrimes.length); i++) {
    const p = allPrimes[i];
    theta += Math.log(p);
    primorial *= BigInt(p);
    const val = Math.exp(theta - p);
    console.log(`${p}\t${val.toExponential(6)}\t\t${(theta/p).toFixed(6)}`);
}

// ============================================================
// VERIFICAÇÃO 7: Δln(N)/Δp = 1.000 ???
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 7: Δln(N)/Δp = 1 exatamente?");
console.log("=" .repeat(80));
console.log("p_k → p_{k+1}\tΔp\tΔln(N)\t\tΔln(N)/Δp");

for (let i = 0; i < Ns.length - 1; i++) {
    const dp = primes8[i + 1] - primes8[i];
    const dlnN = Math.log(Ns[i + 1]) - Math.log(Ns[i]);
    const ratio = dlnN / dp;
    console.log(`${primes8[i]} → ${primes8[i + 1]}\t${dp}\t${dlnN.toFixed(6)}\t${ratio.toFixed(8)}`);
}

// ============================================================
// VERIFICAÇÃO 8: Casas decimais corretas ≈ p / ln(10)?
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 8: Casas corretas = p / ln(10)?");
console.log("=" .repeat(80));
console.log("p\tErro H(N)-p\t\t-log10(erro)\tp/ln(10)\tDiferença");

for (let i = 0; i < primes8.length; i++) {
    const p = primes8[i];
    const N = Ns[i];
    const H = (N <= 200000000) ? harmonicExact(N) : harmonicEM(N);
    const erro = H - p;
    const casas = -Math.log10(erro);
    const pred = p / Math.log(10);
    console.log(`${p}\t${erro.toExponential(3)}\t\t${casas.toFixed(2)}\t\t${pred.toFixed(2)}\t\t${(casas - pred).toFixed(2)}`);
}

// ============================================================
// VERIFICAÇÃO 9: A semente na base primorial é sempre 1?
// (Sua Tabela 4 diz que primos têm semente=1)
// ============================================================
console.log("\n" + "=" .repeat(80));
console.log("VERIFICAÇÃO 9: N_k mod 2 (a 'semente' mais básica)");
console.log("=" .repeat(80));
console.log("p\tN\t\tN mod 2\tN mod 6\tN mod 30\tN mod 210");

for (let i = 0; i < primes8.length; i++) {
    const N = Ns[i];
    console.log(`${primes8[i]}\t${N}\t\t${N % 2}\t${N % 6}\t${N % 30}\t\t${N % 210}`);
}

console.log("\n" + "=" .repeat(80));
console.log("RESUMO FINAL");
console.log("=" .repeat(80));
