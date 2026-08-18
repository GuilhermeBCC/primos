const gamma = 0.57721566490153286;

// ---- Sieve ----
function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

// ---- Exact N: smallest N where H(N) >= target ----
function findN(target) {
    let sum = 0;
    for (let n = 1; n <= 200000000; n++) {
        sum += 1/n;
        if (sum >= target) return { N: n, H: sum };
    }
    return null;
}

const primes = [2,3,5,7,11,13,17,19];
const Ns = [];
for (const p of primes) { Ns.push(findN(p)); }

// ============================================================
// ABORDAGEM 1: M_j para TODOS os inteiros j (não só primos)
// N_k dos primos é um SUBCONJUNTO de M_j
// ============================================================
console.log("=== ABORDAGEM 1: M_j = menor N onde H(N) >= j ===");
console.log("j\tM_j\t\te^{j-γ}\t\tM_j/e^{j-γ}\tj primo?");
for (let j = 1; j <= 19; j++) {
    const r = findN(j);
    if (!r) break;
    const expected = Math.exp(j - gamma);
    const ratio = r.N / expected;
    const isPrime = [2,3,5,7,11,13,17,19].includes(j);
    console.log(`${j}\t${r.N}\t\t${expected.toFixed(1)}\t\t${ratio.toFixed(6)}\t${isPrime ? '★ PRIMO' : ''}`);
}

// ============================================================
// ABORDAGEM 2: Autorecorrência — prever N_{k+1} só de N_k?
// ============================================================
console.log("\n=== ABORDAGEM 2: Existe f tal que N_{k+1} = f(N_k)? ===");
console.log("k\tN_k\t\tN_{k+1}\t\tN_{k+1}/N_k\tln(ratio)\t= gap primo");
for (let i = 0; i < Ns.length-1; i++) {
    const ratio = Ns[i+1].N / Ns[i].N;
    const lnR = Math.log(ratio);
    const gap = primes[i+1] - primes[i];
    console.log(`${i+1}\t${Ns[i].N}\t\t${Ns[i+1].N}\t\t${ratio.toFixed(4)}\t\t${lnR.toFixed(6)}\t\t${gap}`);
}
console.log(">> Conclusão: ln(N_{k+1}/N_k) = gap primo. Sem gap, sem previsão.");

// ============================================================
// ABORDAGEM 3: Parte fracionária — {ln(N_k) + γ} tem padrão?
// ============================================================
console.log("\n=== ABORDAGEM 3: Parte fracionária de ln(N_k) + γ ===");
console.log("Se tem padrão, podemos prever quando H(N) 'cruza' um primo");
console.log("k\tp\tN\t\tln(N)+γ\t\t\tParte frac\t1/(2N)");
for (let i = 0; i < Ns.length; i++) {
    const N = Ns[i].N;
    const val = Math.log(N) + gamma;
    const frac = val - Math.floor(val);
    const correction = 1/(2*N);
    console.log(`${i+1}\t${primes[i]}\t${N}\t\t${val.toFixed(8)}\t\t${frac.toFixed(8)}\t${correction.toExponential(3)}`);
}

// ============================================================
// ABORDAGEM 4: Fórmula assintótica N_k ≈ e^{k·lnk + k·ln(lnk) - k - γ}
// (usando PNT: p_k ~ k·lnk + k·ln(lnk))
// ============================================================
console.log("\n=== ABORDAGEM 4: N_k via PNT (sem usar primos diretamente) ===");
console.log("p_k ~ k·ln(k) + k·ln(ln(k)), então N_k ~ e^{p_k_approx - γ}");
console.log("k\tp_real\tp_PNT\t\tN_real\t\tN_PNT\t\tErro N(%)");
for (let i = 0; i < primes.length; i++) {
    const k = i + 1;
    let p_pnt;
    if (k === 1) p_pnt = 2;
    else if (k === 2) p_pnt = 3;
    else p_pnt = k * Math.log(k) + k * Math.log(Math.log(k));
    const N_real = Ns[i].N;
    const N_pnt = Math.round(Math.exp(p_pnt - gamma));
    const err = Math.abs(N_pnt - N_real) / N_real * 100;
    console.log(`${k}\t${primes[i]}\t${p_pnt.toFixed(2)}\t\t${N_real}\t\t${N_pnt}\t\t${err.toFixed(1)}%`);
}

// ============================================================
// ABORDAGEM 5: Usar a SOMA HARMÔNICA como "oráculo"
// H(N) cresce suavemente. Quando cruza um primo, registramos N.
// Isso NÃO precisa dos primos — precisa saber quais inteiros são primos.
// ============================================================
console.log("\n=== ABORDAGEM 5: Scan direto de H(N) ===");
console.log("Somamos 1/1 + 1/2 + 1/3 + ... e observamos cruzamentos com inteiros");
let sum = 0;
let nextTarget = 2;
const allPrimes = new Set(sieve(30));
console.log("N\tH(N) cruza\tÉ primo?\tN_k?");
for (let n = 1; n <= 1000; n++) {
    sum += 1/n;
    if (sum >= nextTarget) {
        const isPrime = allPrimes.has(nextTarget);
        console.log(`${n}\t${nextTarget}\t\t${isPrime ? '✅ SIM':'❌ NÃO'}\t\t${isPrime ? 'N_'+nextTarget : '-'}`);
        nextTarget++;
    }
}

// ============================================================
// ABORDAGEM 6: DIFERENÇAS entre M_j consecutivos
// Se M_j = menor N com H(N)>=j, as diferenças M_{j+1}-M_j têm padrão?
// ============================================================
console.log("\n=== ABORDAGEM 6: Diferenças M_{j+1} - M_j ===");
console.log("j\tM_j\t\tM_{j+1}\t\tΔM\t\tΔM/M_j\t\te-1=1.718");
const Ms = [];
for (let j = 1; j <= 19; j++) { const r = findN(j); if(r) Ms.push(r); }
for (let j = 0; j < Ms.length-1; j++) {
    const delta = Ms[j+1].N - Ms[j].N;
    const ratio = delta / Ms[j].N;
    console.log(`${j+1}\t${Ms[j].N}\t\t${Ms[j+1].N}\t\t${delta}\t\t${ratio.toFixed(4)}\t\t${(Math.E-1).toFixed(4)}`);
}

// ============================================================
// ABORDAGEM 7: TESTE CRUCIAL — os 5 items são independentes?
// Ou todos derivam de uma única equação?
// ============================================================
console.log("\n=== ABORDAGEM 7: Independência das 5 propriedades ===");
console.log("Propriedade base: N_k = e^{p_k - γ} + ε_k");
console.log("Derivação de cada item:");
console.log("  Item 1: N/e^p = e^{-γ} · (1+ε/e^{p-γ}) → e^{-γ}  [divisão direta]");
console.log("  Item 2: ln(N)+γ+1/2N ≈ p  [Euler-Maclaurin é a FONTE]");
console.log("  Item 3: N_{k+1}/N_k = e^{p_{k+1}-γ}/e^{p_k-γ} = e^{gap}  [razão]");
console.log("  Item 4: Δln(N)/Δp = (p_{k+1}-γ-(p_k-γ))/(p_{k+1}-p_k) = 1  [logaritmo da razão]");
console.log("  Item 5: Erro ~ 1/2N ~ e^{-(p-γ)}, casas = (p-γ)/ln10 ≈ p/ln10  [precisão]");
console.log("");
console.log(">> TODOS derivam de UMA equação: ln(N) + γ ≈ p");
console.log(">> São 5 FACES da mesma moeda, não 5 restrições independentes.");

// ============================================================
// ABORDAGEM 8: E se olharmos para o ERRO ε_k = N_k - e^{p_k-γ}?
// ============================================================
console.log("\n=== ABORDAGEM 8: Erro ε_k = N_k - e^{p_k-γ} ===");
console.log("k\tp\tN_real\t\te^{p-γ}\t\tε = N-e^{p-γ}\tε/√(e^{p-γ})");
for (let i = 0; i < Ns.length; i++) {
    const p = primes[i];
    const N = Ns[i].N;
    const exact = Math.exp(p - gamma);
    const eps = N - exact;
    const normalized = eps / Math.sqrt(exact);
    console.log(`${i+1}\t${p}\t${N}\t\t${exact.toFixed(2)}\t\t${eps.toFixed(2)}\t\t${normalized.toFixed(4)}`);
}
