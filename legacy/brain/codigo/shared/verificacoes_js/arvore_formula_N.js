// ANÁLISE: Fórmulas da Árvore (Tabela 3) → Conexão com N harmônico
//
// A Árvore Fórmula atribui a cada primo p uma fórmula: p ∈ {base×n + r}
// onde base = P_k# (primorial do nível) e r = p mod base (o spoke)
//
// Questão: como isso conecta com N = ⌊e^{p-γ} + 1/2⌋?

const gamma = 0.57721566490153286;

function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

const primosBase = [2, 3, 5, 7, 11, 13, 17, 19, 23];
const primorials = [];
let prod = 1;
for (const p of primosBase) { prod *= p; primorials.push({ primo: p, val: prod }); }

const LIMIT = 500;
const primos = sieve(LIMIT);

console.log("=".repeat(80));
console.log("ÁRVORE FÓRMULA × HARMÔNICA: Cada primo tem uma fórmula");
console.log("=".repeat(80));

// ============================================================
// 1. Reconstruir a Árvore Fórmula (lógica do app.js)
// ============================================================
console.log("\n=== 1. Fórmula de cada primo na árvore ===\n");

// Para cada primo p > 3, encontrar o nível k onde p < P_{k+1}#
// A base é P_k#, e o spoke é r = p mod P_k#
// A fórmula é: p = base × n + r

const formulaMap = new Map();

for (const p of primos) {
    if (p <= 3) continue;
    
    // Encontrar o menor primorial que contém p
    let bIndex = primorials.findIndex(b => p < b.val);
    if (bIndex === -1) bIndex = primorials.length;
    bIndex--;
    if (bIndex < 0) continue;
    
    const base = primorials[bIndex].val;
    const remainder = p % base;
    const n = Math.floor(p / base);
    
    // Propagar: verificar se o pai (p mod base) tem uma fórmula mais fina
    // O "spoke" real pode ser herdado do pai
    let spokeBase = base;
    let spokeR = remainder;
    
    // Verificar se o primo pertence a um spoke de nível superior
    for (let i = primorials.length - 1; i >= 0; i--) {
        const testBase = primorials[i].val;
        if (testBase > p) continue;
        const testR = p % testBase;
        // Verificar coprimalidade
        let coprime = true;
        for (let j = 0; j <= i; j++) {
            if (testR % primosBase[j] === 0) { coprime = false; break; }
        }
        if (coprime && testR > 0) {
            spokeBase = testBase;
            spokeR = testR;
            break;
        }
    }
    
    formulaMap.set(p, { base: spokeBase, remainder: spokeR, n: Math.floor(p / spokeBase) });
}

console.log("Primo\tBase\tSpoke(r)\tn\tFórmula\t\t\tVerif");
for (const p of primos.slice(0, 30)) {
    if (p <= 3) {
        console.log(`${p}\t-\t-\t\t-\t(primo da base)`);
        continue;
    }
    const f = formulaMap.get(p);
    const verif = f.base * f.n + f.remainder;
    console.log(`${p}\t${f.base}\t${f.remainder}\t\t${f.n}\t${f.base}×${f.n} + ${f.remainder} = ${verif}\t${verif === p ? '✅' : '❌'}`);
}

// ============================================================
// 2. O INSIGHT: A fórmula base×n + r define uma PA (progressão aritmética)
//    Cada spoke r gera a PA: {r, r+base, r+2×base, r+3×base, ...}
//    Os primos nessa PA são os primos de Dirichlet em (base, r)
// ============================================================
console.log("\n=== 2. Cada spoke = Progressão Aritmética de Dirichlet ===\n");
console.log("Spoke r na base B gera a PA: r, r+B, r+2B, r+3B, ...");
console.log("Dirichlet: se gcd(r, B) = 1, há infinitos primos nessa PA.\n");

// Agrupar primos por spoke
const spokeGroups = new Map();
for (const [p, f] of formulaMap) {
    const key = `${f.base}:${f.remainder}`;
    if (!spokeGroups.has(key)) spokeGroups.set(key, []);
    spokeGroups.get(key).push(p);
}

// Mostrar os spokes mais populados
const sorted = [...spokeGroups.entries()].sort((a,b) => b[1].length - a[1].length);
console.log("Spoke\t\tPrimos\tPrimeiros termos");
for (const [key, members] of sorted.slice(0, 15)) {
    const [base, r] = key.split(':').map(Number);
    console.log(`${base}n+${r}\t\t${members.length}\t${members.slice(0, 8).join(', ')}${members.length > 8 ? '...' : ''}`);
}

// ============================================================
// 3. CONEXÃO COM N: Para cada spoke (base×n + r), qual é o N harmônico?
//    N_p = ⌊e^{p-γ} + 1/2⌋ = ⌊e^{base×n + r - γ} + 1/2⌋
//    = ⌊e^{r-γ} × (e^{base})^n + 1/2⌋
// ============================================================
console.log("\n=== 3. DECOMPOSIÇÃO DE N VIA FÓRMULA DO SPOKE ===\n");
console.log("Se p = base×n + r, então:");
console.log("  N_p = e^{p-γ} = e^{base×n + r - γ} = e^{r-γ} × (e^base)^n\n");
console.log("Definindo:");
console.log("  A(r) = e^{r-γ}  (fator de SEED do spoke)");
console.log("  G(base) = e^{base}  (fator de GROWTH por ciclo)\n");
console.log("Então: N_p = A(r) × G(base)^n\n");
console.log("N é uma GEOMÉTRICA PURA dentro de cada spoke!\n");

console.log("--- Spokes da base 30 ---\n");
console.log("Spoke r\tA(r)=e^{r-γ}\tG(30)=e^30\t\tPrimos neste spoke e seus N");

const base30spokes = [1, 7, 11, 13, 17, 19, 23, 29];
const G30 = Math.exp(30);

for (const r of base30spokes) {
    const A = Math.exp(r - gamma);
    const membros = [];
    for (const p of primos) {
        if (p > 3 && p % 30 === r) membros.push(p);
    }
    
    console.log(`\n  Spoke ${r}:  A(${r}) = ${A.toFixed(4)},  G(30) = ${G30.toExponential(4)}`);
    
    for (const p of membros.slice(0, 5)) {
        const n = Math.floor(p / 30);
        const N = Math.floor(Math.exp(p - gamma) + 0.5);
        const N_formula = A * Math.pow(G30, n);
        const erro = Math.abs(N - N_formula) / N;
        console.log(`    p=${p} (n=${n}): N=${N.toExponential(4)},  A×G^n=${N_formula.toExponential(4)},  erro=${erro.toExponential(2)}`);
    }
}

// ============================================================
// 4. CONSEQUÊNCIA: Dentro de cada spoke, ln(N) é LINEAR em n!
// ============================================================
console.log("\n=== 4. DENTRO DE CADA SPOKE: ln(N) é LINEAR ===\n");
console.log("ln(N_p) = ln(A(r)) + n × base = (r - γ) + n × base\n");
console.log("Isso é uma RETA com inclinação = base e intercepto = (r - γ).\n");

console.log("Spoke 7 (base 30):");
console.log("  n\tp=30n+7\t\tln(N)\t\t(r-γ)+n×30\tErro");
for (const p of primos) {
    if (p % 30 !== 7 || p <= 3) continue;
    const n = Math.floor(p / 30);
    const N = Math.exp(p - gamma);
    const lnN = Math.log(N);
    const linear = (7 - gamma) + n * 30;
    console.log(`  ${n}\t${p}\t\t${lnN.toFixed(4)}\t\t${linear.toFixed(4)}\t\t${(lnN - linear).toExponential(2)}`);
}

// ============================================================
// 5. MAS: O PROBLEMA NÃO É CALCULAR N DADO p
//    É SABER QUAIS n DENTRO DA PA SÃO PRIMOS
// ============================================================
console.log("\n=== 5. O PROBLEMA REAL: quais termos da PA são primos? ===\n");

console.log("PA 30n+7: 7, 37, 67, 97, 127, 157, 187, 217, 247, 277, 307, ...\n");
console.log("n\t30n+7\tPrimo?\tSe primo: N = e^{p-γ}");
for (let n = 0; n <= 15; n++) {
    const val = 30 * n + 7;
    const isPrime = primos.includes(val);
    const Nval = isPrime ? Math.exp(val - gamma).toExponential(4) : '-';
    const fator = !isPrime ? `  (${factorize(val)})` : '';
    console.log(`${n}\t${val}\t${isPrime ? '★' : '✗'}${fator}\t${Nval}`);
}

function factorize(n) {
    const f = [];
    let d = 2;
    let temp = n;
    while (d * d <= temp) {
        while (temp % d === 0) { f.push(d); temp = Math.floor(temp / d); }
        d++;
    }
    if (temp > 1) f.push(temp);
    return f.join('×');
}

// ============================================================
// 6. DENSIDADES POR SPOKE: Dirichlet garante ~uniformidade
// ============================================================
console.log("\n=== 6. Densidade de primos por spoke (Dirichlet) ===\n");
console.log("Dirichlet: a densidade de primos é ~igual em cada spoke.");
console.log("Portanto π(x; base, r) ~ π(x) / φ(base)\n");

const LIMIT2 = 10000;
const primos2 = sieve(LIMIT2);
const totalPrimos = primos2.filter(p => p > 5).length;

console.log(`Total primos em (5, ${LIMIT2}]: ${totalPrimos}`);
console.log(`φ(30) = 8 → esperado por spoke: ${(totalPrimos/8).toFixed(0)}\n`);

console.log("Spoke\tContagem\tFração\t\tEsperado(1/8)");
for (const r of base30spokes) {
    const count = primos2.filter(p => p > 5 && p % 30 === r).length;
    console.log(`30n+${r}\t${count}\t\t${(count/totalPrimos).toFixed(4)}\t\t${(1/8).toFixed(4)}`);
}

// ============================================================
// 7. SÍNTESE: O que a Árvore Fórmula revela sobre N
// ============================================================
console.log("\n" + "=".repeat(80));
console.log("SÍNTESE: A Árvore Fórmula e o problema de N");
console.log("=".repeat(80));
console.log(`
A ÁRVORE FÓRMULA diz: cada primo p pertence a um spoke r na base B:
  p = B×n + r,  onde gcd(r, B) = 1

CONSEQUÊNCIA PARA N:
  N_p = e^{p-γ} = e^{r-γ} × (e^B)^n = A(r) × G(B)^n

ISSO SIGNIFICA:
1. Dentro de cada spoke, N cresce como GEOMÉTRICA PURA
   → ln(N) = (r-γ) + n×B  (RETA com inclinação B)

2. Cada spoke tem uma SEED diferente: A(r) = e^{r-γ}
   → Spoke 1: A = e^{1-γ} = 1.53
   → Spoke 7: A = e^{7-γ} = 609.0
   → Spoke 29: A = e^{29-γ} = 2.12×10¹²

3. O GROWTH FACTOR é igual para todos os spokes na mesma base:
   → G(6) = e^6 = 403.4
   → G(30) = e^30 = 1.07×10¹³
   → G(210) = e^210 = 10^91 (!!)

4. MAS: o problema não é calcular N dado p.
   O problema é QUAIS VALORES DE n produzem primos em cada PA.
   
5. Dirichlet garante que ~1/φ(B) dos primos caem em cada spoke.
   Mas NÃO diz QUAIS n são primos — isso é o problema original.

6. A CIRCULARIDADE PERMANECE:
   - A fórmula do spoke diz ONDE procurar (em qual PA)
   - Mas DENTRO da PA, saber quais termos são primos é equivalente
     a saber os gaps — que é o problema que estamos tentando resolver.

O GANHO REAL:
   A árvore ORGANIZA os primos em famílias (spokes).
   Dentro de cada família, N é previsível DADO n.
   A informação faltante é: qual é o próximo n primo em cada spoke.
`);
