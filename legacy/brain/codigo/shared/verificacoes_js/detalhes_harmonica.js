/**
 * Respostas detalhadas:
 * 1. Valores exatos de H(N) quando atinge cada primo
 * 2. Por que a smooth harmônica "quebra" em 5
 * 3. O que significa "Tabela 4 = Euler Product"
 * 
 * node detalhes_harmonica.js
 */

console.log(`\n${'═'.repeat(70)}`);
console.log(`  PERGUNTA 1: A tabela é exata? Qual o valor de H(N)?`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  H(N) = 1 + 1/2 + 1/3 + ... + 1/N\n`);

let H = 0;
const targets = [2, 3, 5, 7, 11, 13];
let ti = 0;

for (let n = 1; n <= 500000 && ti < targets.length; n++) {
    H += 1 / n;
    if (H >= targets[ti]) {
        // Mostrar os últimos termos antes de atingir
        const Hprev = H - 1/n;
        console.log(`  Para atingir ${targets[ti]}:`);
        console.log(`    H(${n-1}) = ${Hprev.toFixed(10)}  ← ainda menor que ${targets[ti]}`);
        console.log(`    H(${n})   = ${H.toFixed(10)}  ← PRIMEIRA VEZ ≥ ${targets[ti]}`);
        console.log(`    Último termo somado: 1/${n} = ${(1/n).toExponential(6)}`);
        console.log(`    Foram necessários ${n} termos para a soma atingir ${targets[ti]}\n`);
        ti++;
    }
}

console.log(`  RESUMO:`);
console.log(`  ┌────────┬──────────┬──────────────────┬────────────────────────────────┐`);
console.log(`  │ Primo  │ N termos │      H(N)        │ Os N primeiros termos somados  │`);
console.log(`  ├────────┼──────────┼──────────────────┼────────────────────────────────┤`);

H = 0;
ti = 0;
for (let n = 1; n <= 500000 && ti < targets.length; n++) {
    H += 1/n;
    if (H >= targets[ti]) {
        const termos = n <= 11
            ? Array.from({length: Math.min(n, 8)}, (_, i) => `1/${i+1}`).join(' + ') + (n > 8 ? ' + ...' : '')
            : `1 + 1/2 + 1/3 + ... + 1/${n}`;
        console.log(`  │ ${String(targets[ti]).padStart(6)} │ ${String(n).padStart(8)} │ ${H.toFixed(12).padStart(16)} │ ${termos.padEnd(30)} │`);
        ti++;
    }
}
console.log(`  └────────┴──────────┴──────────────────┴────────────────────────────────┘`);
console.log(`\n  SIM, a tabela é exata. ✅\n`);


console.log(`\n${'═'.repeat(70)}`);
console.log(`  PERGUNTA 2: Por que a smooth harmônica "quebra" em 5?`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  A soma smooth para base {p₁,...,p_k} = Π p_i/(p_i-1)\n`);
console.log(`  Vamos ver PASSO A PASSO:\n`);

const primes = [2,3,5,7,11,13];
let prod = 1;
for (let k = 0; k < 6; k++) {
    const p = primes[k];
    const fator = p / (p - 1);
    const prodAntes = prod;
    prod *= fator;

    console.log(`  Nível ${k+1} — absorvendo primo ${p}:`);
    console.log(`    Produto anterior = ${prodAntes.toFixed(6)}`);
    console.log(`    Novo fator: ${p}/(${p}-1) = ${p}/${p-1} = ${fator.toFixed(6)}`);
    console.log(`    Produto agora = ${prodAntes.toFixed(6)} × ${fator.toFixed(6)} = ${prod.toFixed(6)}`);

    if (prod === p) {
        console.log(`    ✅ RESULTADO = ${p} = o próprio primo! (coincidência exata)`);
        console.log(`       Isso acontece porque ${prodAntes} × ${p}/${p-1} = ${prodAntes} × ${p}/${p-1}`);
        console.log(`       E ${prodAntes.toFixed(0)} = ${p}-1 = ${p-1}, então ${p-1} × ${p}/${p-1} = ${p}`);
    } else {
        console.log(`    ❌ RESULTADO = ${prod.toFixed(6)} ≠ ${p}`);
        console.log(`       Para dar ${p}, precisaríamos que o produto anterior = ${p}-1 = ${p-1}`);
        console.log(`       Mas o produto anterior = ${prodAntes.toFixed(6)}, e ${prodAntes.toFixed(6)} ≠ ${p-1}`);
    }
    console.log();
}

console.log(`  POR QUE FUNCIONA PARA 2 E 3 MAS NÃO PARA 5?\n`);
console.log(`  Para dar p_k, precisamos: Π_{i<k} p_i/(p_i-1) = p_k - 1\n`);
console.log(`  k=1: produto anterior = 1.       p₁-1 = 2-1 = 1.    1 = 1   ✅`);
console.log(`  k=2: produto anterior = 2.       p₂-1 = 3-1 = 2.    2 = 2   ✅`);
console.log(`  k=3: produto anterior = 3.       p₃-1 = 5-1 = 4.    3 ≠ 4   ❌`);
console.log(`\n  A "quebra" acontece porque os primos crescem MAIS RÁPIDO`);
console.log(`  que o produto P#/φ(P#). O produto cresce como e^γ × ln(p),`);
console.log(`  mas os primos crescem linearmente. A coincidência p₁=2 e p₂=3`);
console.log(`  é um acidente dos primeiros primos, não uma lei geral.\n`);


console.log(`\n${'═'.repeat(70)}`);
console.log(`  PERGUNTA 3: "A Tabela 4 é o Produto de Euler" — O que isso significa?`);
console.log(`${'═'.repeat(70)}\n`);

console.log(`  O Produto de Euler EXPANDIDO é:\n`);
console.log(`  (1 + 1/2 + 1/4 + 1/8 + ...) × (1 + 1/3 + 1/9 + ...) × (1 + 1/5 + ...) × ...\n`);
console.log(`  Quando MULTIPLICAMOS esses parênteses, o que acontece?\n`);
console.log(`  É como distribuir: escolher UM termo de cada parêntese e multiplicar.\n`);
console.log(`  ┌────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ EULER EXPANDIDO                                                   │`);
console.log(`  │                                                                   │`);
console.log(`  │ Parêntese do 2: (1, 1/2, 1/4, 1/8, 1/16, ...)  ← série geom.    │`);
console.log(`  │ Parêntese do 3: (1, 1/3, 1/9, 1/27, ...)       ← série geom.    │`);
console.log(`  │ Parêntese do 5: (1, 1/5, 1/25, ...)             ← série geom.    │`);
console.log(`  │ Parêntese do 7: (1, 1/7, 1/49, ...)             ← série geom.    │`);
console.log(`  │                                                                   │`);
console.log(`  │ Cada TERMO do produto = escolher 1 de cada parêntese e multiplicar│`);
console.log(`  └────────────────────────────────────────────────────────────────────┘\n`);

console.log(`  AGORA OLHE A TABELA 4:\n`);
console.log(`  ┌────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ TABELA 4                                                          │`);
console.log(`  │                                                                   │`);
console.log(`  │ Coluna do 2: c₁ ∈ {0, 1, 2}           ← 3 escolhas (p₂=3)       │`);
console.log(`  │ Coluna do 6: c₂ ∈ {0, 1, 2, 3, 4}     ← 5 escolhas (p₃=5)       │`);
console.log(`  │ Coluna do 30: c₃ ∈ {0, 1, 2, 3, 4, 5, 6} ← 7 escolhas (p₄=7)   │`);
console.log(`  │ Coluna do 210: c₄ ∈ {0,...,10}         ← 11 escolhas (p₅=11)     │`);
console.log(`  │                                                                   │`);
console.log(`  │ Cada NÚMERO = escolher 1 valor de cada coluna e SOMAR             │`);
console.log(`  └────────────────────────────────────────────────────────────────────┘\n`);

console.log(`  COMPARAÇÃO LADO A LADO:\n`);
console.log(`  ┌──────────────────────────────┬──────────────────────────────┐`);
console.log(`  │    PRODUTO DE EULER           │      TABELA 4               │`);
console.log(`  ├──────────────────────────────┼──────────────────────────────┤`);
console.log(`  │ Cada parêntese = um primo     │ Cada coluna = uma base      │`);
console.log(`  │ Escolher um TERMO de cada     │ Escolher um COEFICIENTE     │`);
console.log(`  │ MULTIPLICAR as escolhas       │ SOMAR as escolhas × base    │`);
console.log(`  │ Resultado: cada inteiro n     │ Resultado: cada número N    │`);
console.log(`  │ Peso: 1/n                     │ Peso: 1 (contagem)          │`);
console.log(`  │ Soma total: P#/φ(P#)          │ Total: P# candidatos        │`);
console.log(`  └──────────────────────────────┴──────────────────────────────┘\n`);

console.log(`  EXEMPLO CONCRETO — o número 60:\n`);
console.log(`  No Euler: 60 = 2² × 3 × 5`);
console.log(`    → escolho 1/4 da série do 2, 1/3 da série do 3, 1/5 da série do 5`);
console.log(`    → termo = 1/4 × 1/3 × 1/5 = 1/60\n`);

const bases = [2, 6, 30, 210];
let curr = 60;
const coefs = [];
for (let i = bases.length - 1; i >= 0; i--) {
    coefs.unshift(Math.floor(curr / bases[i]));
    curr = curr % bases[i];
}
console.log(`  Na Tabela 4: 60 = ${coefs[3]}×210 + ${coefs[2]}×30 + ${coefs[1]}×6 + ${coefs[0]}×2 + ${curr}`);
console.log(`    → c₁=${coefs[0]} (na coluna base-2), c₂=${coefs[1]} (base-6), c₃=${coefs[2]} (base-30)`);
console.log(`    → coordenada: (${coefs.join(', ')}, semente=${curr})\n`);

console.log(`  A DIFERENÇA é que:`);
console.log(`  • Euler é MULTIPLICATIVO: n = 2^a × 3^b × 5^c (produto de potências)`);
console.log(`  • Tabela 4 é ADITIVA: N = c₁×2 + c₂×6 + c₃×30 (soma de bases)\n`);
console.log(`  São dois "jeitos" de navegar o mesmo espaço:`);
console.log(`  • Euler navega MULTIPLICANDO potências de primos`);
console.log(`  • Tabela 4 navega SOMANDO múltiplos de primorials\n`);
console.log(`  Ambos cobrem TODOS os inteiros. Ambos usam os mesmos primos como eixos.`);
console.log(`  A Tabela 4 é a versão FINITA e COMBINATÓRIA (discreta) do Euler product.`);
console.log(`  O Euler product é a versão INFINITA e ANALÍTICA (contínua) da Tabela 4.\n`);

console.log(`  ┌────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ RESUMO FINAL:                                                     │`);
console.log(`  │                                                                   │`);
console.log(`  │ Produto de Euler: (série do 2)(série do 3)(série do 5)...          │`);
console.log(`  │ = "MENU" infinito — escolher 1 prato de cada série e multiplicar  │`);
console.log(`  │ = gera TODOS os inteiros, cada um com peso 1/n                    │`);
console.log(`  │                                                                   │`);
console.log(`  │ Tabela 4: [coluna 2][coluna 6][coluna 30][coluna 210]...          │`);
console.log(`  │ = "MENU" finito — escolher 1 coeficiente de cada coluna e somar   │`);
console.log(`  │ = gera TODOS os candidatos no domínio P#, cada um com peso 1      │`);
console.log(`  │                                                                   │`);
console.log(`  │ São o MESMO "menu" — um multiplicativo, outro aditivo.            │`);
console.log(`  └────────────────────────────────────────────────────────────────────┘\n`);
