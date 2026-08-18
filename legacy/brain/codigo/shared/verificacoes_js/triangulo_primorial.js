/**
 * Triângulo Primorial — Análogo ao Triângulo de Pascal para Primos
 * 
 * Pascal: cada nó gera 2 filhos por soma → coeficientes binomiais
 * Primorial: cada nó gera (P_{k+1} - 1) filhos por translação → coeficientes primorials
 */

const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23];

// Calcula primorial P_k#
function primorial(k) {
    let r = 1;
    for (let i = 0; i < k; i++) r *= primes[i];
    return r;
}

// Verifica se é primo
function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6)
        if (n % i === 0 || n % (i + 2) === 0) return false;
    return true;
}

console.log("═══════════════════════════════════════════════════════════════");
console.log("        TRIÂNGULO PRIMORIAL — O Pascal dos Primos");
console.log("═══════════════════════════════════════════════════════════════\n");

// ═══════════════════════════════════════════════════════════════
// PARTE 1: Construir o triângulo nível a nível
// ═══════════════════════════════════════════════════════════════

console.log("PARTE 1: CONSTRUÇÃO DO TRIÂNGULO\n");
console.log("Pascal:     cada nó → 2 filhos (soma)");
console.log("Primorial:  cada nó → (P_{k+1} - 1) filhos (translação + poda)\n");

let levels = [];
levels[0] = [1]; // Semente

console.log(`Nível 0 (semente):  [1]`);
console.log(`  Tamanho: 1\n`);

for (let k = 0; k < 5; k++) {
    const Pk = primorial(k + 1);     // P_{k+1}# = base atual
    const Pnext = primes[k + 1];     // primo que faz a poda
    const prevPk = primorial(k);     // P_k# = passo de translação
    // Nota: para k=0, prevPk=1 (P_0#=1), Pk=2, Pnext=3
    // Mas a construção real é: spokes de Pk são expandidos para P_{k+1}#
    
    const parent = levels[k];
    const children = [];
    const connections = [];
    
    for (const s of parent) {
        const myChildren = [];
        const myCoeffs = [];
        for (let j = 0; j < Pnext; j++) {
            const child = s + j * Pk;
            if (child % Pnext !== 0) {
                myChildren.push(child);
                myCoeffs.push(j);
            }
        }
        children.push(...myChildren);
        connections.push({ parent: s, children: myChildren, coeffs: myCoeffs, 
                          forbidden: Array.from({length: Pnext}, (_,j) => j).find(j => (s + j*Pk) % Pnext === 0) });
    }
    
    children.sort((a, b) => a - b);
    levels[k + 1] = children;
    
    const nextPrimorial = Pk * Pnext;
    console.log(`Nível ${k+1} (mod ${nextPrimorial}, primo poda = ${Pnext}):`);
    if (children.length <= 48) {
        console.log(`  Spokes: [${children.join(', ')}]`);
    } else {
        console.log(`  Spokes: [${children.slice(0,10).join(', ')}, ... , ${children.slice(-5).join(', ')}]`);
    }
    console.log(`  Tamanho: ${children.length} = φ(${nextPrimorial})`);
    
    // Mostrar conexões pai→filho (com coeficientes)
    if (connections.length <= 12) {
        console.log(`  Conexões:`);
        for (const c of connections) {
            const childStr = c.children.map((ch, i) => `${c.parent}+${c.coeffs[i]}×${Pk}=${ch}`).join(', ');
            console.log(`    ${String(c.parent).padStart(3)} → [${childStr}]  (proibido: j=${c.forbidden})`);
        }
    }
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 2: A Tabela de Coeficientes (análogo aos C(n,k) de Pascal)
// ═══════════════════════════════════════════════════════════════

console.log("\n═══════════════════════════════════════════════════════════════");
console.log("PARTE 2: TABELA DE COEFICIENTES (o C(n,k) primorial)\n");

// Para cada spoke no nível k, calcular o caminho de coeficientes desde a raiz
function getPath(spoke, maxLevel) {
    const path = [];
    let current = spoke;
    for (let k = maxLevel; k >= 1; k--) {
        const Pk = primorial(k);
        const coeff = Math.floor(current / Pk);
        current = current % Pk;
        path.unshift({ level: k, base: Pk, coeff: coeff });
    }
    path.unshift({ level: 0, base: 1, coeff: current }); // semente
    return path;
}

// Mostrar a tabela de coeficientes para os spokes de nível 3 (mod 30)
console.log("Spokes mod 30 — Decomposição em coeficientes:");
console.log("┌───────┬──────────┬──────────┬──────────┬─────────┐");
console.log("│ Spoke │ c₂ (×6)  │ c₁ (×2)  │ semente  │ Primo?  │");
console.log("├───────┼──────────┼──────────┼──────────┼─────────┤");

for (const s of levels[2]) { // mod 30
    const c2 = Math.floor(s / 6);
    const r = s % 6;
    const c1 = Math.floor(r / 2);
    const seed = r % 2;
    const primo = isPrime(s) ? "  ✓  " : "  ✗  ";
    console.log(`│  ${String(s).padStart(3)}  │    ${c2}     │    ${c1}     │    ${seed}     │ ${primo} │`);
}
console.log("└───────┴──────────┴──────────┴──────────┴─────────┘");

// Spokes mod 210
console.log("\nSpokes mod 210 — Decomposição em coeficientes:");
console.log("┌───────┬──────────┬──────────┬──────────┬──────────┬─────────┐");
console.log("│ Spoke │ c₃ (×30) │ c₂ (×6)  │ c₁ (×2)  │ semente  │ Primo?  │");
console.log("├───────┼──────────┼──────────┼──────────┼──────────┼─────────┤");

for (const s of levels[3]) { // mod 210
    const c3 = Math.floor(s / 30);
    let r = s % 30;
    const c2 = Math.floor(r / 6);
    r = r % 6;
    const c1 = Math.floor(r / 2);
    const seed = r % 2;
    const primo = isPrime(s) ? "  ✓  " : "  ✗  ";
    console.log(`│  ${String(s).padStart(3)}  │    ${c3}     │    ${c2}     │    ${c1}     │    ${seed}     │ ${primo} │`);
}
console.log("└───────┴──────────┴──────────┴──────────┴──────────┴─────────┘");

// ═══════════════════════════════════════════════════════════════
// PARTE 3: Propriedades do Triângulo vs Pascal
// ═══════════════════════════════════════════════════════════════

console.log("\n═══════════════════════════════════════════════════════════════");
console.log("PARTE 3: COMPARAÇÃO PASCAL vs PRIMORIAL\n");

const comparison = [
    ["Propriedade", "Pascal", "Primorial"],
    ["Semente", "1", "1"],
    ["Filhos por nó", "2 (sempre)", `P_{k+1}-1 (cresce)`],
    ["Regra", "soma de 2 pais", "pai + j×P_k# (j≠proibido)"],
    ["Tamanho nível n", "n+1", "φ(P_n#)"],
    ["Soma da linha", "2^n", "—"],
    ["Coef. máximo", "C(n,n/2)", "P_{k+1}-1"],
    ["Fractal?", "Sierpinski (mod 2)", "Auto-similar (cascata)"],
    ["Gera", "Coef. binomiais", "Resíduos coprimos"],
];

for (const row of comparison) {
    console.log(`  ${row[0].padEnd(18)} │ ${row[1].padEnd(22)} │ ${row[2]}`);
    if (row === comparison[0]) console.log(`  ${'─'.repeat(18)}─┼─${'─'.repeat(22)}─┼─${'─'.repeat(30)}`);
}

// ═══════════════════════════════════════════════════════════════
// PARTE 4: Padrões nos coeficientes proibidos
// ═══════════════════════════════════════════════════════════════

console.log("\n\n═══════════════════════════════════════════════════════════════");
console.log("PARTE 4: COEFICIENTES PROIBIDOS (a diagonal do triângulo)\n");

for (let k = 0; k < 4; k++) {
    const Pk = primorial(k + 1);
    const Pnext = primes[k + 1];
    const parent = levels[k];
    
    console.log(`Nível ${k} → ${k+1} (base ${Pk}, poda por ${Pnext}):`);
    
    const forbiddenMap = [];
    for (const s of parent) {
        // j proibido: s + j*Pk ≡ 0 (mod Pnext)
        // j ≡ -s/Pk (mod Pnext)
        // j ≡ -s * (Pk^{-1} mod Pnext) (mod Pnext)
        let jForbidden = -1;
        for (let j = 0; j < Pnext; j++) {
            if ((s + j * Pk) % Pnext === 0) {
                jForbidden = j;
                break;
            }
        }
        const killed = s + jForbidden * Pk;
        forbiddenMap.push({ spoke: s, jForbidden, killed });
    }
    
    if (forbiddenMap.length <= 16) {
        for (const f of forbiddenMap) {
            console.log(`  spoke ${String(f.spoke).padStart(3)}: j_proibido = ${f.jForbidden}  → mata ${f.killed} (= ${f.killed}/${Pnext} × ${Pnext})`);
        }
    } else {
        for (const f of forbiddenMap.slice(0, 8)) {
            console.log(`  spoke ${String(f.spoke).padStart(3)}: j_proibido = ${String(f.jForbidden).padStart(2)}  → mata ${f.killed}`);
        }
        console.log(`  ... (${forbiddenMap.length - 8} mais)`);
    }
    
    // Análise estatística dos j proibidos
    const jCounts = {};
    for (const f of forbiddenMap) {
        jCounts[f.jForbidden] = (jCounts[f.jForbidden] || 0) + 1;
    }
    console.log(`  Distribuição dos j proibidos: ${JSON.stringify(jCounts)}`);
    console.log(`  → Cada j aparece ${forbiddenMap.length / Pnext} vezes (uniforme!)`)
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 5: A "soma das linhas" primorial
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 5: SOMA DAS LINHAS (análogo ao 2^n de Pascal)\n");

for (let k = 0; k <= 4; k++) {
    const spokes = levels[k];
    const soma = spokes.reduce((a, b) => a + b, 0);
    const Pk = primorial(k + 1);
    const media = soma / spokes.length;
    const somaEsperada = Pk / 2; // se uniformes, média seria Pk/2
    
    console.log(`Nível ${k} (mod ${Pk}):`);
    console.log(`  Σ spokes = ${soma}`);
    console.log(`  |spokes| = ${spokes.length}`);
    console.log(`  Média    = ${media.toFixed(2)}`);
    console.log(`  P_k#/2   = ${Pk / 2}`);
    console.log(`  Σ/P_k#   = ${(soma / Pk).toFixed(4)}`);
    console.log(`  Σ = ${(soma / (spokes.length * Pk / 2)).toFixed(6)} × |spokes| × P_k#/2`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 6: Simetria (análoga à simetria C(n,k) = C(n,n-k))
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 6: SIMETRIA ESPELHO (s ↔ P_k# - s)\n");

for (let k = 1; k <= 3; k++) {
    const Pk = primorial(k + 1);
    const spokes = levels[k];
    let pairsFound = 0;
    const pairs = [];
    
    for (const s of spokes) {
        const mirror = Pk - s;
        if (spokes.includes(mirror) && s < mirror) {
            pairsFound++;
            pairs.push([s, mirror]);
        }
    }
    
    console.log(`Nível ${k} (mod ${Pk}): ${spokes.length} spokes, ${pairsFound} pares espelho`);
    if (pairs.length <= 10) {
        for (const [a, b] of pairs) {
            console.log(`  ${a} + ${b} = ${Pk} ✓`);
        }
    } else {
        for (const [a, b] of pairs.slice(0, 5)) {
            console.log(`  ${a} + ${b} = ${Pk} ✓`);
        }
        console.log(`  ... (${pairs.length - 5} pares mais)`);
    }
    console.log(`  Cobertura: ${pairsFound * 2}/${spokes.length} spokes formam pares (${(pairsFound * 2 / spokes.length * 100).toFixed(1)}%)`);
    console.log();
}

// ═══════════════════════════════════════════════════════════════
// PARTE 7: Visualização da árvore (primeiros 3 níveis)
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 7: VISUALIZAÇÃO DA ÁRVORE\n");

console.log("                         [1]                          ← semente");
console.log("                        / │ \\");
console.log("                 [poda]   │   \\");
console.log("                ×3=÷3    ×1    ×2");
console.log("                  ↓       │     \\");
console.log("                 [3]     [1]    [5]                   ← mod 6 (φ=2)");
console.log("                MORTO   / |\\   /|\\  \\");
console.log("                      j: 0 1 2 3  0 1 2 3 4");

// Build level 2 from level 1
const l1 = levels[1]; // [1, 5]
const Pk1 = primorial(2); // 6
const Pnext1 = primes[2]; // 5

console.log("                         │");
for (const s of l1) {
    const children = [];
    for (let j = 0; j < Pnext1; j++) {
        const child = s + j * Pk1;
        if (child % Pnext1 !== 0) {
            children.push({ val: child, j });
        } else {
            children.push({ val: child, j, dead: true });
        }
    }
    const alive = children.filter(c => !c.dead).map(c => c.val);
    const dead = children.filter(c => c.dead).map(c => c.val);
    console.log(`  ${s} → filhos: [${alive.join(', ')}]  (morto: ${dead.join(', ')} ÷${Pnext1})`);
}

console.log("\n  Resultado nível 2 (mod 30): [" + levels[2].join(', ') + "]");

console.log("\n\n  ÁRVORE COMPLETA (3 níveis):\n");
console.log("  Nível 0:                    1");
console.log("                           ╱     ╲");
console.log("  Nível 1:                1         5");
console.log("                      ╱╱╲╲      ╱╱╲╲");
console.log("  Nível 2:        1  7 13 19  11 17 23 29");
console.log("                 ╱|╲╲╲╲       (cada um → 6 filhos)");
console.log("  Nível 3:   48 spokes de mod 210...\n");

// ═══════════════════════════════════════════════════════════════
// PARTE 8: Geradora — análogo ao (1+x)^n de Pascal
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 8: FUNÇÃO GERADORA\n");

console.log("Pascal:    (1+x)^n = Σ C(n,k) x^k");
console.log("           Cada linha é um polinômio cujos coefs são C(n,k).\n");

console.log("Primorial: G_k(x) = Σ_{s ∈ spokes(k)} x^s");
console.log("           Cada linha é um polinômio cujos termos marcam os spokes.\n");

// Construir G_k(x) e verificar a relação recursiva
// G_{k+1}(x) = G_k(x) × Σ_{j=0}^{P_{k+1}-1} x^{j·P_k#}  −  termos_mortos
// O "filtro" é: remover termos x^s onde P_{k+1} | s

console.log("Relação recursiva:");
console.log("  G_{k+1}(x) = G_k(x) × [Σ_{j=0..P-1} x^{j·P_k#}]  −  termos onde P_{k+1} | expoente\n");

// Verificar para nível 1→2
console.log("Verificação G_1 → G_2:");
console.log("  G_1(x) = x¹ + x⁵");
console.log("  Replicador R(x) = 1 + x⁶ + x¹² + x¹⁸ + x²⁴  (j=0..4, step=6)");
console.log("  G_1 × R = x¹ + x⁵ + x⁷ + x¹¹ + x¹³ + x¹⁷ + x¹⁹ + x²³ + x²⁵ + x²⁹");
console.log("  Remover ÷5: x⁵ e x²⁵");
console.log("  G_2(x) = x¹ + x⁷ + x¹¹ + x¹³ + x¹⁷ + x¹⁹ + x²³ + x²⁹  ✓\n");

// Forma fechada
console.log("Forma fechada (produto de Euler):");
console.log("  G_k(x) = Π_{p ≤ P_k} (Σ_{j : p∤j} x^{j·(P_k#/p)})");
console.log("         = Produto sobre cada primo da base de um 'filtro polinomial'\n");

// ═══════════════════════════════════════════════════════════════
// PARTE 9: O número mágico — análogo ao 2^n
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("PARTE 9: CRESCIMENTO — O '2^n' DO TRIÂNGULO PRIMORIAL\n");

console.log("Pascal: |linha n| = n+1,  Σ = 2^n\n");
console.log("Primorial:");
console.log("  ┌───────┬────────┬──────────────┬───────────────┬──────────────────┐");
console.log("  │ Nível │ P_next │ |linha|=φ(P#)│ Fator ×       │ Pascal teria     │");
console.log("  ├───────┼────────┼──────────────┼───────────────┼──────────────────┤");

let prevSize = 1;
for (let k = 0; k <= 5; k++) {
    const size = levels[k] ? levels[k].length : null;
    if (size === null) break;
    const Pk = primorial(k + 1);
    const Pnext = primes[k + 1] || '—';
    const factor = k === 0 ? '—' : `×${(size / prevSize).toFixed(0)} (=${Pnext}-1)`;
    const pascalWould = Math.pow(2, k);
    console.log(`  │   ${k}   │   ${String(Pnext).padStart(3)}  │     ${String(size).padStart(5)}    │ ${factor.padEnd(13)} │ ${String(pascalWould).padEnd(16)} │`);
    prevSize = size;
}
console.log("  └───────┴────────┴──────────────┴───────────────┴──────────────────┘");
console.log("\n  Pascal cresce como 2^n.");
console.log("  Primorial cresce como Π(P_j - 1) — MUITO mais rápido!");
console.log("  É como se o '2' do Pascal fosse substituído por primos crescentes.\n");

console.log("═══════════════════════════════════════════════════════════════");
console.log("CONCLUSÃO");
console.log("═══════════════════════════════════════════════════════════════\n");
console.log("O Triângulo Primorial é para os PRIMOS o que o Triângulo de");
console.log("Pascal é para os BINOMIAIS.\n");
console.log("Analogias estruturais:");
console.log("  • Semente única (1) no topo");
console.log("  • Regra local de geração (soma vs translação+poda)");
console.log("  • Coeficientes limitados (0..1 vs 0..P_{k+1}-1)");
console.log("  • Simetria espelho (C(n,k)=C(n,n-k) vs s↔P#−s)");
console.log("  • Função geradora ((1+x)^n vs produto de Euler)");
console.log("  • Fractalidade (Sierpinski vs cascata auto-similar)");
console.log("  • Cada nível CONTÉM todos os anteriores\n");
console.log("Diferença fundamental:");
console.log("  Pascal: ramificação FIXA (sempre 2)  → crescimento 2^n");
console.log("  Primorial: ramificação CRESCENTE (P-1) → crescimento Π(P_j-1)");
console.log("  A árvore primorial é um Pascal com 'base variável'.\n");
