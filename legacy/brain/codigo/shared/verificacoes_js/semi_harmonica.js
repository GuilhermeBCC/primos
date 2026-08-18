// SEMI-HARMÔNICA: Remover primos anteriores de H(N)
//
// H(N_k) ≈ p_k
// Removendo os termos 1/p_i para i < k:
//   H'(N_k) = H(N_k) - Σ_{i=1}^{k-1} 1/p_i
//
// Ou: removendo TODOS os primos até p_k (inclusive):
//   H''(N_k) = H(N_k) - Σ_{i=1}^{k} 1/p_i
//
// Sabemos que Σ 1/p ~ ln(ln(p)) + M (Mertens' 2nd theorem)
// onde M ≈ 0.2615 é a constante de Meissel-Mertens

const gamma = 0.57721566490153286;
const M_mertens = 0.2614972128476427838;  // Constante de Meissel-Mertens

// Dados exatos
const dados = [
    { k: 1, p:  2, N: 4 },
    { k: 2, p:  3, N: 11 },
    { k: 3, p:  5, N: 83 },
    { k: 4, p:  7, N: 616 },
    { k: 5, p: 11, N: 33617 },
    { k: 6, p: 13, N: 248397 },
    { k: 7, p: 17, N: 13562027 },
    { k: 8, p: 19, N: 100210581 },
];

const primes_all = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

// Calcular H(N) exato (usando Euler-Maclaurin para N grandes)
function H_exact(N) {
    if (N <= 10000) {
        let s = 0;
        for (let i = 1; i <= N; i++) s += 1/i;
        return s;
    }
    // Euler-Maclaurin para N grande
    return Math.log(N) + gamma + 1/(2*N) - 1/(12*N*N) + 1/(120*N*N*N*N);
}

// Soma dos recíprocos dos primos até p_k
function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

console.log("=".repeat(80));
console.log("SEMI-HARMÔNICA: Removendo primos da soma harmônica");
console.log("=".repeat(80));

// ============================================================
// VERSÃO 1: Remover apenas os termos 1/p_i (primos anteriores)
// ============================================================
console.log("\n=== VERSÃO 1: H(N_k) - Σ 1/p_i  (remover os k-1 primos anteriores) ===\n");
console.log("k\tp\tN\t\tH(N)\t\tΣ1/p (ant)\tH - Σ1/p\tValor");

let sum_recip_primes = 0;
for (const d of dados) {
    const H = H_exact(d.N);
    const H_minus = H - sum_recip_primes;
    console.log(`${d.k}\t${d.p}\t${d.N}\t\t${H.toFixed(6)}\t\t${sum_recip_primes.toFixed(6)}\t${H_minus.toFixed(6)}\t← H(N_${d.k}) sem primos < ${d.p}`);
    sum_recip_primes += 1/d.p;  // Adicionar p_k para o próximo
}

// ============================================================
// VERSÃO 2: Remover TODOS os primos até p_k (inclusive p_k)
// ============================================================
console.log("\n=== VERSÃO 2: H(N_k) - Σ_{i=1}^{k} 1/p_i  (incluindo p_k) ===\n");
console.log("k\tp\tH(N)≈p\t\tΣ1/p (até p)\tH-Σ1/p\t\tp - Σ1/p\tln(ln(p))+M");

let sum_rp = 0;
for (const d of dados) {
    sum_rp += 1/d.p;
    const H = H_exact(d.N);
    const H_minus = H - sum_rp;
    const p_minus = d.p - sum_rp;
    const mertens_approx = d.p > 2 ? Math.log(Math.log(d.p)) + M_mertens : NaN;
    const residuo = d.p - sum_rp;
    console.log(`${d.k}\t${d.p}\t${H.toFixed(4)}\t\t${sum_rp.toFixed(6)}\t\t${H_minus.toFixed(4)}\t\t${residuo.toFixed(4)}\t\t${isNaN(mertens_approx) ? 'N/A' : (d.p - mertens_approx).toFixed(4)}`);
}

// ============================================================
// VERSÃO 3: Soma harmônica APENAS sobre não-primos até N
// H_composite(N) = Σ_{k=1, k∉primes}^{N} 1/k = H(N) - Σ_{p≤N} 1/p
// ============================================================
console.log("\n=== VERSÃO 3: Soma APENAS sobre compostos (e 1) até N_k ===\n");
console.log("H_comp(N) = H(N) - Σ_{p≤N} 1/p");
console.log("         = H(N) - [ln(ln(N)) + M + O(1/ln N)]  (Mertens 2nd)\n");
console.log("k\tp\tN\t\tH(N)≈p\t\tΣ1/p(p≤N)\tH_comp\t\tp-Σ1/p(p≤N)\tln(ln(N))+M");

for (const d of dados) {
    const H = H_exact(d.N);
    // Para N pequeno, calcular exatamente
    let sum_p = 0;
    if (d.N <= 1000000) {
        const ps = sieve(d.N);
        for (const p of ps) sum_p += 1/p;
    } else {
        // Mertens' 2nd theorem: Σ 1/p ≈ ln(ln(N)) + M
        sum_p = Math.log(Math.log(d.N)) + M_mertens;
    }
    const H_comp = H - sum_p;
    const residuo = d.p - sum_p;
    const mertens_val = Math.log(Math.log(d.N)) + M_mertens;
    console.log(`${d.k}\t${d.p}\t${d.N}\t\t${H.toFixed(4)}\t\t${sum_p.toFixed(6)}\t\t${H_comp.toFixed(4)}\t\t${residuo.toFixed(4)}\t\t${mertens_val.toFixed(6)}`);
}

// ============================================================
// VERSÃO 4: O que sobra é p - ln(ln(N)) - M?
// ============================================================
console.log("\n=== VERSÃO 4: O resíduo p_k - Σ_{p≤N_k} 1/p ===\n");
console.log("Se H(N) ≈ p e Σ1/p ≈ ln(ln(N)) + M, então:");
console.log("  H_comp(N) ≈ p - ln(ln(N)) - M");
console.log("            = p - ln(ln(e^{p-γ})) - M");
console.log("            = p - ln(p - γ) - M\n");

console.log("k\tp\tp - ln(p-γ) - M\tp - ln(p) - M\tH_comp real\tErro");

for (const d of dados) {
    const H = H_exact(d.N);
    let sum_p = 0;
    if (d.N <= 1000000) {
        const ps = sieve(d.N);
        for (const p of ps) sum_p += 1/p;
    } else {
        sum_p = Math.log(Math.log(d.N)) + M_mertens;
    }
    const H_comp = H - sum_p;
    const formula1 = d.p - Math.log(d.p - gamma) - M_mertens;
    const formula2 = d.p - Math.log(d.p) - M_mertens;
    const erro = Math.abs(formula1 - H_comp);
    console.log(`${d.k}\t${d.p}\t${formula1.toFixed(6)}\t${formula2.toFixed(6)}\t${H_comp.toFixed(6)}\t${erro.toExponential(2)}`);
}

// ============================================================
// VERSÃO 5: Soma sobre coprimais a P# (apenas spokes!)
// Esta é a conexão com o primorial
// ============================================================
console.log("\n=== VERSÃO 5: Soma harmônica APENAS sobre coprimos a P_k# ===\n");
console.log("H_spoke(N) = Σ_{1≤m≤N, gcd(m,P#)=1} 1/m\n");

function gerarSpokes(raizes) {
    let M = 1; raizes.forEach(r => M *= r);
    let offsets = [];
    for (let i = 1; i < M; i += 2) {
        let ok = true;
        for (let r of raizes) { if (i % r === 0) { ok = false; break; } }
        if (ok) offsets.push(i);
    }
    return { M, offsets };
}

for (const d of dados.filter(d => d.k >= 3 && d.k <= 6)) {
    const raizes = primes_all.slice(0, d.k);
    const { M, offsets } = gerarSpokes(raizes);
    const phi_ratio = offsets.length / M;

    // Soma sobre coprimos a P# até N
    let H_spoke = 0;
    let count_spoke = 0;
    const limit = Math.min(d.N, 500000);  // Limitar para não demorar
    for (let n = 1; n <= limit; n++) {
        let coprime = true;
        for (const p of raizes) {
            if (n % p === 0) { coprime = false; break; }
        }
        if (coprime) {
            H_spoke += 1/n;
            count_spoke++;
        }
    }

    // Fórmula teórica: Σ_{gcd(m,P#)=1} 1/m ≈ (φ/P#) × [ln(N) + γ + ...] × (P#/φ)
    // Na verdade: Σ_{gcd(m,P#)=1, m≤N} 1/m = (φ(P#)/P#) × ln(N) + ... ???
    // Não é tão simples. Vamos calcular empiricamente.

    const H_total = H_exact(limit);
    const ratio = H_spoke / H_total;
    const ratio_vs_phi = H_spoke / (phi_ratio * H_total);

    console.log(`p=${d.p}, P#=${M}, φ/P#=${phi_ratio.toFixed(4)}, N=${limit}`);
    console.log(`  H(N) total      = ${H_total.toFixed(6)}`);
    console.log(`  H_spoke(N)      = ${H_spoke.toFixed(6)}`);
    console.log(`  H_spoke/H_total = ${ratio.toFixed(6)} (φ/P# = ${phi_ratio.toFixed(6)})`);
    console.log(`  H_spoke × P#/φ  = ${(H_spoke / phi_ratio).toFixed(6)} ← comparar com H(N)=${H_total.toFixed(6)}`);
    console.log(`  Spokes contados = ${count_spoke} (esperado ≈ N×φ/P# = ${(limit * phi_ratio).toFixed(0)})`);
    console.log();
}

// ============================================================
// VERSÃO 6: O Produto de Euler parcial — a conexão direta
// ============================================================
console.log("\n=== VERSÃO 6: Produto de Euler parcial ===\n");
console.log("Σ_{gcd(m,P#)=1} 1/m^s = Σ 1/n^s × Π_{p|P#} (1 - 1/p^s)");
console.log("Para s=1: H_spoke(N) ≈ H(N) × Π(1-1/p) = H(N) × φ(P#)/P#\n");
console.log("Portanto: H_spoke(N_k) ≈ p_k × φ(P#)/P# ≈ p_k × e^{-γ}/ln(p_k)  (Mertens)\n");

console.log("k\tp\tφ/P#\t\tp × φ/P#\tp × e^{-γ}/ln(p)\tH_spoke(≈)");
for (const d of dados) {
    const raizes = primes_all.slice(0, d.k);
    let phi_ratio = 1;
    for (const p of raizes) phi_ratio *= (1 - 1/p);

    const prod_value = d.p * phi_ratio;
    const mertens_value = d.p * Math.exp(-gamma) / Math.log(d.p);

    console.log(`${d.k}\t${d.p}\t${phi_ratio.toFixed(6)}\t${prod_value.toFixed(6)}\t${mertens_value.toFixed(6)}\t\t← p × filtro primorial`);
}

console.log("\n" + "=".repeat(80));
console.log("RESUMO");
console.log("=".repeat(80));
console.log(`
TRÊS SEMI-HARMÔNICAS:

1. H(N) - Σ_{p≤p_k} 1/p_i  (remover os k primos da base)
   → Resultado: p_k - Σ1/p ≈ p - ln(ln(N)) - M
   → Tende a: p - ln(p-γ) - M
   → Cresce como p (os primos removem ~ln(ln(p)), quase nada)

2. H_composite(N) = Σ_{n≤N, n∉primes} 1/n  (soma SÓ sobre compostos)
   → Igual à versão 1 mas com TODOS os primos até N removidos
   → Resultado: p - ln(ln(N)) - M ≈ p - ln(p) - 0.26
   → A maioria do "peso" da harmônica vem dos COMPOSTOS

3. H_spoke(N) = Σ_{gcd(m,P#)=1} 1/m  (soma SÓ nos spokes)
   → Resultado: ≈ p × φ(P#)/P# ≈ p × e^{-γ}/ln(p)
   → Pelo Produto de Euler: H_spoke ≈ H(N) × Π(1-1/p)
   → A FRAÇÃO que sobra nos spokes é governada por Mertens!

CONEXÃO COM O PRIMORIAL:
  H(N) × φ(P#)/P# ≈ p × e^{-γ}/ln(p)
  
  A harmônica nos SPOKES (coprimos ao primorial) converge para
  p multiplicado pelo filtro de Mertens. É o primo DILUÍDO pelo vazio.
`);
