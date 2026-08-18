// ANÁLISE: O que a relação N_{k+1}/N_k = e^{gap} revela?
//
// Fato exato: N_k ≈ e^{p_k - γ}
// Portanto: N_{k+1}/N_k = e^{p_{k+1} - p_k} = e^{gap}
//
// O que isso implica?

const gamma = 0.57721566490153286;

// A004080 completa nos índices primos (e também em TODOS os inteiros para referência)
const A004080_all = [
    0, 1, 4, 11, 31, 83, 227, 616, 1674, 4550, 12367, 33617, 91380, 248397,
    675214, 1835421, 4989191, 13562027, 36865412, 100210581, 272400600,
    740461601, 2012783315, 5471312310, 14872568831, 40427833596,
    109894245429, 298723530401, 812014744422, 2207284924203,
    6000022499693, 16309752131262, 44334502845080, 120513673457548,
    327590128640500, 890482293866031, 2420581837980561, 6579823624480555,
    17885814992891026, 48618685882356024, 132159290357566703,
    359246197441016284, 976532410446924923, 2654490306219185926
];

// Primos
const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43];

console.log("=".repeat(80));
console.log("O QUE A RELAÇÃO N_{k+1}/N_k = e^{gap} REVELA?");
console.log("=".repeat(80));

// ============================================================
// 1. INSIGHT FUNDAMENTAL: ln(N) é uma escada com degraus = gaps
// ============================================================
console.log("\n=== 1. ln(N) É UMA ESCADA — degraus = gaps ===\n");
console.log("Se N_k = e^{p_k - γ}, então ln(N_k) = p_k - γ");
console.log("E ln(N_{k+1}) - ln(N_k) = p_{k+1} - p_k = gap\n");
console.log("k\tp_k\tN_k\t\t\tln(N_k)\t\tp_k - γ\t\tErro");

for (let k = 0; k < primes.length && primes[k] <= 43; k++) {
    const p = primes[k];
    const N = A004080_all[p];
    if (!N) continue;
    const lnN = Math.log(N);
    const esperado = p - gamma;
    const erro = lnN - esperado;
    console.log(`${k+1}\t${p}\t${N.toExponential(4).padEnd(18)}\t${lnN.toFixed(6)}\t\t${esperado.toFixed(6)}\t\t${erro.toExponential(2)}`);
}

// ============================================================
// 2. O gap DETERMINA o fator multiplicativo — e é UNIVERSAL
// ============================================================
console.log("\n=== 2. TABELA UNIVERSAL: gap → fator multiplicativo ===\n");
console.log("Um gap de tamanho g SEMPRE multiplica N por e^g, independente de ONDE ocorre.\n");

const gaps_possiveis = [1, 2, 4, 6, 8, 10, 12, 14, 18, 20, 22, 30];
console.log("Gap\te^{gap}\t\t\tSignificado");
for (const g of gaps_possiveis) {
    const fator = Math.exp(g);
    let significado = '';
    if (g === 1) significado = '(2→3, único gap ímpar)';
    if (g === 2) significado = '(primos gêmeos: 11→13, 29→31, 41→43, ...)';
    if (g === 4) significado = '(primos primos: 7→11, 13→17, 37→41, ...)';
    if (g === 6) significado = '(primos sexy: 23→29, 31→37, ...)';
    if (g === 8) significado = '(ex: 89→97)';
    if (g === 12) significado = '(ex: 199→211)';
    if (g === 14) significado = '(ex: 113→127)';
    if (g === 18) significado = '(ex: 523→541)';
    if (g === 20) significado = '(ex: 887→907)';
    if (g === 30) significado = '(menor gap > P#/5 = 30)';
    console.log(`${g}\t${fator.toFixed(6).padEnd(18)}\t${significado}`);
}

// ============================================================
// 3. TELESCÓPIO MULTIPLICATIVO
// ============================================================
console.log("\n=== 3. TELESCÓPIO: N_k = N_1 × Π e^{gap_i} ===\n");
console.log("N_k = e^{2-γ} × e^{Σ gaps} = e^{p_k - γ}");
console.log("Isso é trivialmente verdade, MAS tem consequências profundas:\n");

console.log("A sequência N é um PRODUTO de fatores que dependem APENAS dos gaps.");
console.log("O histórico de gaps se acumula multiplicativamente.\n");

let produto = A004080_all[2]; // N_1 = 4
console.log("p\tgap\tfator\t\tN acumulado (produto)\tN real\t\tOK?");
let prevP = 2;
for (let k = 1; k < primes.length && primes[k] <= 43; k++) {
    const p = primes[k];
    const gap = p - prevP;
    const fator = Math.exp(gap);
    produto *= fator;
    const N_real = A004080_all[p];
    const ok = Math.abs(produto - N_real) / N_real < 0.01;
    console.log(`${p}\t${gap}\t${fator.toFixed(4)}\t\t${produto.toExponential(6).padEnd(20)}\t${N_real}\t\t${ok ? '✅' : '❌'}`);
    prevP = p;
}

// ============================================================
// 4. GAP MÉDIO e a razão N_k/p_k
// ============================================================
console.log("\n=== 4. GAP MÉDIO perto de p ≈ ln(p) → razão N_{k+1}/N_k ≈ p_k ===\n");
console.log("Pelo PNT, o gap médio perto de p é ~ ln(p).");
console.log("Portanto: <N_{k+1}/N_k> ≈ e^{ln(p)} = p!\n");
console.log("A razão MÉDIA entre N consecutivos é o próprio primo.\n");

console.log("k\tp_k\tgap real\tln(p_k)\t\tN_{k+1}/N_k\tp_k\t\t<ratio>/p");
prevP = 2;
for (let k = 1; k < primes.length && primes[k] <= 43; k++) {
    const p = primes[k];
    const gap = p - prevP;
    const lnp = Math.log(prevP);
    const ratio = A004080_all[p] / A004080_all[prevP];
    const ratio_over_p = ratio / prevP;
    console.log(`${k}\t${prevP}\t${gap}\t\t${lnp.toFixed(4)}\t\t${ratio.toFixed(4)}\t\t${prevP}\t\t${ratio_over_p.toFixed(4)}`);
    prevP = p;
}

// ============================================================
// 5. CONJECTURAS TRADUZIDAS
// ============================================================
console.log("\n=== 5. CONJECTURAS sobre gaps → Conjecturas sobre N ===\n");

console.log("Cada conjectura sobre gaps se traduz diretamente:\n");
console.log("| Conjectura sobre gaps          | Tradução para N                              |");
console.log("|-------------------------------|----------------------------------------------|");
console.log("| Twin primes: gap=2 ∞ vezes    | N_{k+1}/N_k = e² ≈ 7.389 aparece ∞ vezes    |");
console.log("| Cramér: gap ≤ C(ln p)²        | N_{k+1}/N_k ≤ e^{C(ln p)²} = p^{C·ln p}     |");
console.log("| Gap médio ~ ln(p) (PNT)       | N_{k+1}/N_k ~ p em média                     |");
console.log("| Goldbach gap: max gap < p^0.525| N_{k+1}/N_k < e^{p^0.525}                    |");
console.log("| Bertrand: gap < p             | N_{k+1}/N_k < e^p = N_k/e^γ                  |");

// ============================================================
// 6. A INFORMAÇÃO ESCONDIDA: A SEQUÊNCIA COMPLETA a(n) para TODO n
// ============================================================
console.log("\n=== 6. INFORMAÇÃO ESCONDIDA: A sequência COMPLETA a(n) ===\n");
console.log("A004080 dá a(n) para TODOS os inteiros n, não só primos.");
console.log("A razão a(n+1)/a(n) → e para TODO n (Wilson 2001).\n");
console.log("Mas nos NOSSOS índices primos, a razão SALTA:\n");

console.log("n\tn+1\ta(n+1)/a(n)\te^1\t\tgap_unitário?");
for (let n = 2; n <= 20; n++) {
    if (n+1 >= A004080_all.length) break;
    const ratio = A004080_all[n+1] / A004080_all[n];
    const isPrime_n = primes.includes(n);
    const marker = isPrime_n ? ' ◄ PRIMO' : '';
    console.log(`${n}\t${n+1}\t${ratio.toFixed(6)}\t\t${Math.E.toFixed(6)}\t${marker}`);
}

console.log("\nObserve: a(n+1)/a(n) → e para inteiros consecutivos.");
console.log("Mas a(p_{k+1})/a(p_k) = e^{gap} >> e quando gap > 1.");
console.log("Nossa subsequência PULA degraus na escada uniforme.");

// ============================================================
// 7. O TELESCÓPIO INVERTIDO: dos N, reconstruir os gaps
// ============================================================
console.log("\n=== 7. TELESCÓPIO INVERTIDO: de ln(N_{k+1}/N_k), reconstruir gaps ===\n");
console.log("Se tivéssemos os N, poderíamos CALCULAR os gaps:\n");
console.log("  gap_k = ln(N_{k+1}/N_k) = ln(N_{k+1}) - ln(N_k)\n");

console.log("k\tp_k\tgap real\tln(N_{k+1}/N_k)\tDiferença");
prevP = 2;
for (let k = 1; k < primes.length && primes[k] <= 43; k++) {
    const p = primes[k];
    const gap_real = p - prevP;
    const ln_ratio = Math.log(A004080_all[p]) - Math.log(A004080_all[prevP]);
    const diff = Math.abs(ln_ratio - gap_real);
    console.log(`${k}\t${prevP}\t${gap_real}\t\t${ln_ratio.toFixed(10)}\t${diff.toExponential(2)}`);
    prevP = p;
}

// ============================================================
// 8. ENERGIA DA ESCADA: gap² e variância
// ============================================================
console.log("\n=== 8. ENERGIA DA ESCADA: Σ gap² e variância ===\n");
console.log("Se os degraus fossem uniformes (gap = ln(p)), a escada seria suave.");
console.log("A irregularidade vem da VARIÂNCIA dos gaps.\n");

let sum_gap = 0, sum_gap2 = 0, count = 0;
console.log("k\tp_k→p_{k+1}\tgap\tgap/ln(p)\t(gap/ln(p))²");
prevP = 2;
for (let k = 1; k < primes.length && primes[k] <= 43; k++) {
    const p = primes[k];
    const gap = p - prevP;
    const norm = gap / Math.log(prevP);
    sum_gap += norm;
    sum_gap2 += norm * norm;
    count++;
    console.log(`${k}\t${prevP}→${p}\t\t${gap}\t${norm.toFixed(4)}\t\t${(norm*norm).toFixed(4)}`);
    prevP = p;
}
const media = sum_gap / count;
const variancia = sum_gap2 / count - media * media;
console.log(`\nMédia de gap/ln(p): ${media.toFixed(4)} (esperado: 1.0 pelo PNT)`);
console.log(`Variância: ${variancia.toFixed(4)}`);
console.log(`\nEm termos de N: a variância dos gaps gera OSCILAÇÕES em ln(N_{k+1}/N_k)/ln(p_k).`);
console.log(`Se variância → 0, a escada seria lisa e N previsível. Mas ela não vai a zero.`);

// ============================================================
// 9. A FÓRMULA PRODUTÓRIA
// ============================================================
console.log("\n=== 9. FÓRMULA PRODUTÓRIA FINAL ===\n");
console.log("Combinando tudo:\n");
console.log("  N_k = e^{p_k - γ}");
console.log("      = e^{2 - γ} × Π_{i=1}^{k-1} e^{gap_i}");
console.log("      = e^{2 - γ} × e^{Σ gaps}");
console.log("      = e^{2 - γ} × e^{p_k - 2}");
console.log("      = e^{p_k - γ}  ← fecha o ciclo (telescópio)\n");

console.log("A produtória é TAUTOLÓGICA — mas revela que:");
console.log("• N vive numa escala exponencial governada pelos gaps");
console.log("• Cada gap contribui multiplicativamente");
console.log("• A irregularidade de N vem INTEIRAMENTE da irregularidade dos gaps");
console.log("• Não há informação adicional em N além dos gaps");

// ============================================================
// 10. MAS... e os N entre primos?
// ============================================================
console.log("\n=== 10. A PISTA: o que acontece ENTRE os primos? ===\n");
console.log("A sequência a(n) para n NÃO primo também obedece a(n+1)/a(n) → e.");
console.log("Portanto: a(n) = e^{n-γ} para TODO n (Hickerson).\n");
console.log("A razão entre a(p) e a(p-1) é simplesmente e^1 ≈ 2.718:");
console.log("  a(p)/a(p-1) = e^{p-γ} / e^{(p-1)-γ} = e\n");

console.log("n\ta(n)\t\t\ta(n)/a(n-1)\tpn?\tgap desde anterior primo");
for (let n = 10; n <= 20; n++) {
    if (n >= A004080_all.length) break;
    const ratio = A004080_all[n] / A004080_all[n-1];
    const isPrime = primes.includes(n);
    // Qual o primo anterior?
    let prevPrime = 0;
    for (const p of primes) { if (p < n) prevPrime = p; else break; }
    const dist = n - prevPrime;
    console.log(`${n}\t${A004080_all[n].toExponential(4).padEnd(18)}\t${ratio.toFixed(6)}\t${isPrime ? '★' : ' '}\t${dist} depois de ${prevPrime}`);
}

console.log("\nCada degrau unitário (n→n+1) multiplica por e ≈ 2.718.");
console.log("O gap entre primos é o NÚMERO DE DEGRAUS PULADOS.");
console.log("gap=2 → pula 2 degraus → e² ≈ 7.389");
console.log("gap=6 → pula 6 degraus → e⁶ ≈ 403.4");
console.log("\nA escada é UNIFORME. Os primos escolhem ONDE parar nela.");
