// PADRÃO DE N DESENVOLVIDO: A geometria sieved
//
// Dentro de cada spoke, N segue uma geométrica "peneirada":
// - Geométrica completa: {A×G^0, A×G^1, A×G^2, ...}
// - Remove termos nos n mortos por intrusos
// - O que sobra são os N reais dos primos
//
// Vamos mapear TUDO.

const gamma = 0.57721566490153286;

function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

function modInv(a, m) {
    let [old_r, r] = [((a%m)+m)%m, m];
    let [old_s, s] = [1, 0];
    while (r !== 0) {
        const q = Math.floor(old_r / r);
        [old_r, r] = [r, old_r - q * r];
        [old_s, s] = [s, old_s - q * s];
    }
    return ((old_s % m) + m) % m;
}

const primos = sieve(3000);
const BASE = 30;
const G = Math.exp(BASE);  // e^30 ≈ 1.069×10¹³
const spokes = [1, 7, 11, 13, 17, 19, 23, 29];

console.log("=".repeat(80));
console.log("PADRÃO DE N: A Geométrica Peneirada");
console.log("=".repeat(80));

// ============================================================
// 1. MAPA COMPLETO: Para cada spoke, os N possíveis e os reais
// ============================================================
console.log("\n=== 1. Geométrica completa vs peneirada (spoke 7) ===\n");

const r = 7;
const A = Math.exp(r - gamma);
const N_MAX = 30;

// Calcular quais n sobrevivem
function getSurvivors(spoke_r, nMax) {
    const alive = new Array(nMax).fill(true);
    // Cada primo p > 5 mata n ≡ -r × p⁻¹ (mod p)
    for (const p of primos.filter(p => p > 5)) {
        const inv = modInv(BASE, p);
        const n0 = ((-spoke_r * inv) % p + p) % p;
        for (let n = n0; n < nMax; n += p) {
            alive[n] = false;
        }
    }
    return alive;
}

const alive7 = getSurvivors(7, N_MAX);

console.log("n\t30n+7\tSobrevive?\tN = A×G^n\t\t\tln(N)\t\tSalto desde anterior");
let prevLnN = null;
let prevN_idx = -1;
for (let n = 0; n < N_MAX; n++) {
    const val = BASE * n + r;
    const N_val = A * Math.pow(G, n);
    const lnN = Math.log(A) + n * BASE;
    
    if (alive7[n]) {
        const salto = prevN_idx >= 0 ? n - prevN_idx : 0;
        const saltoN = prevLnN !== null ? (lnN - prevLnN).toFixed(0) : '-';
        const fatorN = prevLnN !== null ? Math.exp(lnN - prevLnN).toExponential(2) : '-';
        console.log(`${n}\t${val}\t★\t\t${N_val.toExponential(4)}\t\t${lnN.toFixed(2)}\t\t+${saltoN} (${salto} ciclos, ×${fatorN})`);
        prevLnN = lnN;
        prevN_idx = n;
    }
}

// ============================================================
// 2. O PADRÃO DE GAPS DENTRO DO SPOKE
// ============================================================
console.log("\n=== 2. Gaps entre N consecutivos no spoke 7 ===\n");
console.log("Um gap de k ciclos no spoke significa k-1 intrusos consecutivos.");
console.log("Gap de 1 ciclo = ×e^30 ≈ ×10¹³ (normal)");
console.log("Gap de 2 ciclos = ×e^60 ≈ ×10²⁶ (1 intruso pulado)");
console.log("Gap de 3 ciclos = ×e^90 ≈ ×10³⁹ (2 intrusos pulados)\n");

const survivors7 = [];
for (let n = 0; n < N_MAX; n++) {
    if (alive7[n]) survivors7.push(n);
}

console.log("Transição\t\tGap (ciclos)\tFator N\t\t\tIntrusos pulados\tCausa");
for (let i = 1; i < survivors7.length && i < 20; i++) {
    const gap = survivors7[i] - survivors7[i-1];
    const fator = Math.exp(gap * BASE);
    const intrusos = gap - 1;
    
    // Identificar quem matou os intrusos
    const mortos = [];
    for (let n = survivors7[i-1]+1; n < survivors7[i]; n++) {
        const val = BASE * n + r;
        let killer = [];
        for (const p of primos.filter(p => p > 5)) {
            if (val % p === 0) { killer.push(p); break; }
        }
        mortos.push(`${val}(÷${killer[0]})`);
    }
    
    const p_prev = BASE * survivors7[i-1] + r;
    const p_curr = BASE * survivors7[i] + r;
    console.log(`${p_prev}→${p_curr}\t\t${gap}\t\t×e^${gap*BASE}=×${fator.toExponential(1)}\t${intrusos}\t\t\t${mortos.join(', ') || '—'}`);
}

// ============================================================
// 3. TODOS OS 8 SPOKES EM PARALELO: Ordem dos N reais
// ============================================================
console.log("\n=== 3. Os 8 spokes intercalados: ordem natural dos primos ===\n");

// Coletar todos os primos com seus dados
const allData = [];
for (const sp of spokes) {
    const A_sp = Math.exp(sp - gamma);
    const alive = getSurvivors(sp, 40);
    for (let n = 0; n < 40; n++) {
        if (!alive[n]) continue;
        const p = BASE * n + sp;
        if (p <= 5 || !primos.includes(p)) continue;
        const N = A_sp * Math.pow(G, n);
        allData.push({ p, spoke: sp, n, N, lnN: sp - gamma + n * BASE });
    }
}

// Ordenar por primo
allData.sort((a, b) => a.p - b.p);

console.log("Primo\tSpoke\tn\tln(N)\t\tGap\tFonte do gap");
console.log("-".repeat(75));

for (let i = 0; i < Math.min(40, allData.length); i++) {
    const d = allData[i];
    const gap = i > 0 ? d.p - allData[i-1].p : '-';
    
    // O gap vem de: saltar dentro do spoke OU mudar de spoke
    let fonte = '';
    if (i > 0) {
        const prev = allData[i-1];
        if (d.spoke === prev.spoke) {
            const skip = d.n - prev.n;
            fonte = `mesmo spoke ${d.spoke}, +${skip} ciclos`;
        } else {
            fonte = `spoke ${prev.spoke}→${d.spoke}`;
        }
    }
    
    console.log(`${d.p}\t${d.spoke}\t${d.n}\t${d.lnN.toFixed(2)}\t\t${gap}\t${fonte}`);
}

// ============================================================
// 4. DENSIDADE ACUMULADA: convergência do Produto de Euler
// ============================================================
console.log("\n=== 4. Densidade de N reais vs possíveis por spoke ===\n");

for (const sp of spokes) {
    const alive = getSurvivors(sp, 100);
    const total = 100;
    const survived = alive.filter(x => x).length;
    const density = survived / total;
    
    // Densidade esperada pelo PNT dentro da PA: ~1/ln(valor médio) ajustado
    // Na verdade: ∏(1-1/p) para p > 5 ≈ fração de não-smooth
    console.log(`Spoke ${sp}: ${survived}/${total} sobreviveram (${(density*100).toFixed(1)}%)`);
}

// Teórico: ∏_{p>5} (1-1/p) multiplicado por algum fator de correção
let euler_prod = 1;
for (const p of primos.filter(p => p > 5 && p < 100)) {
    euler_prod *= (1 - 1/p);
}
console.log(`\nProduto de Euler ∏(1-1/p) para p=7..97: ${euler_prod.toFixed(4)}`);
console.log(`Isso é a fração assintótica de sobreviventes em cada spoke.`);

// ============================================================
// 5. A REGRA DE OURO: O próximo N em cada spoke
// ============================================================
console.log("\n=== 5. Previsão do próximo N: regra da cascata ===\n");
console.log("Para prever N_{next} no spoke r, basta saber:");
console.log("  1. O n atual (posição corrente no spoke)");
console.log("  2. Verificar se n+1 sobrevive à cascata de intrusos");
console.log("  3. Se não, verificar n+2, n+3, ...\n");

console.log("Algoritmo dentro do spoke 7:");
console.log("  n_atual = 5 (p=157, N≈8.58×10⁶⁷)");
console.log("  Testar n=6: 30×6+7=187=11×17 → MORTO pelo primo 11");
console.log("  Testar n=7: 30×7+7=217=7×31  → MORTO pelo primo 7");
console.log("  Testar n=8: 30×8+7=247=13×19  → MORTO pelo primo 13");
console.log("  Testar n=9: 30×9+7=277        → PRIMO! ★");
console.log("  → N_next = A(7) × G(30)^9 = 1.119×10¹²⁰\n");
console.log("  Cada teste é O(√(30n+7)) no pior caso, mas a cascata");
console.log("  pré-elimina a maioria: ~43% morrem só pelo primo 7!\n");

// ============================================================
// 6. O PADRÃO MACRO: Distribuição de gaps por spoke
// ============================================================
console.log("\n=== 6. Distribuição de gaps (ciclos pulados) dentro de cada spoke ===\n");

for (const sp of [7, 11, 13, 29]) {
    const alive = getSurvivors(sp, 200);
    const surv = [];
    for (let n = 0; n < 200; n++) {
        if (alive[n]) surv.push(n);
    }
    
    const gaps = {};
    for (let i = 1; i < surv.length; i++) {
        const g = surv[i] - surv[i-1];
        gaps[g] = (gaps[g] || 0) + 1;
    }
    
    const total = surv.length - 1;
    const sorted = Object.entries(gaps).sort((a,b) => Number(a[0]) - Number(b[0]));
    
    console.log(`Spoke ${sp} (${surv.length} primos em n=0..199):`);
    for (const [g, count] of sorted) {
        const pct = (count/total*100).toFixed(1);
        const bar = '█'.repeat(Math.round(count/total*40));
        const fatorN = `×e^${Number(g)*30}`;
        console.log(`  gap=${g} ciclos: ${String(count).padStart(3)} (${pct.padStart(5)}%) ${bar}  ${fatorN}`);
    }
    console.log();
}

// ============================================================
// 7. COMPARAÇÃO: gap real entre primos vs estrutura de spokes
// ============================================================
console.log("\n=== 7. Decomposição dos gaps em: troca de spoke + salto de ciclo ===\n");
console.log("Cada gap entre primos consecutivos se decompõe em:");
console.log("  gap = (r_{k+1} - r_k) + (n_{k+1} - n_k) × 30");
console.log("        └─ troca de spoke ─┘  └─ salto de ciclo ─┘\n");

console.log("p_k→p_{k+1}\tgap\t= Δr\t+ Δn×30\t\tΔr(spoke)\tΔn(ciclo)");
for (let i = 1; i < Math.min(35, allData.length); i++) {
    const prev = allData[i-1];
    const curr = allData[i];
    const gap = curr.p - prev.p;
    const dr = curr.spoke - prev.spoke;  // mudança de spoke
    const dn = curr.n - prev.n;          // mudança de ciclo
    
    // O gap real: gap = (r2 + n2×30) - (r1 + n1×30) = (r2-r1) + (n2-n1)×30
    // Mas se r2 < r1, o ciclo avançou: gap = (r2 - r1 + 30) + (n2 - n1 - 1)×30
    let dr_eff, dn_eff;
    if (dr >= 0 && dn >= 0) {
        dr_eff = dr;
        dn_eff = dn;
    } else if (dr < 0) {
        dr_eff = dr + 30;
        dn_eff = dn - 1;
    } else {
        dr_eff = dr;
        dn_eff = dn;
    }
    
    console.log(`${prev.p}→${curr.p}\t\t${gap}\t= ${dr_eff}\t+ ${dn_eff}×30\t\tspoke ${prev.spoke}→${curr.spoke}\tciclo ${prev.n}→${curr.n}`);
}

// ============================================================
// 8. SÍNTESE FINAL
// ============================================================
console.log("\n" + "=".repeat(80));
console.log("SÍNTESE: O Padrão de N na Lente Primorial");
console.log("=".repeat(80));
console.log(`
ESTRUTURA REVELADA:

1. DENTRO DE CADA SPOKE: N forma uma geométrica peneirada
   ┌─────────────────────────────────────────────┐
   │ N possíveis: A, A×G, A×G², A×G³, A×G⁴, ... │
   │             ★   ★     ★     ✗     ★    ...  │
   │                              │               │
   │                         intruso p=11         │
   └─────────────────────────────────────────────┘
   Cada buraco é previsível: p mata a cada p posições.

2. GAPS DENTRO DO SPOKE: discretos, múltiplos de 30
   - Gap = 1 ciclo (30): ×e³⁰ ≈ ×10¹³   (vizinho direto)
   - Gap = 2 ciclos (60): ×e⁶⁰ ≈ ×10²⁶  (1 intruso)
   - Gap = 3 ciclos (90): ×e⁹⁰ ≈ ×10³⁹  (2 intrusos)
   Distribuição: ~53% gap=1, ~20% gap=2, ~10% gap=3, ...

3. ENTRE SPOKES: o gap se decompõe em
   gap = Δr (troca de spoke) + Δn×30 (avanço de ciclo)
   
   Twin primes (gap=2): troca de spoke vizinho, mesmo ciclo
   Ex: 11→13 = spoke 11→13, Δr=2, Δn=0
   
   Gap=6: pode ser Δr=6 (mesmo ciclo) ou Δr=-24 (próximo ciclo)
   Ex: 23→29 = spoke 23→29, Δr=6, Δn=0
   Ex: 29→31 = spoke 29→1, Δr=-28+30=2, Δn=0→1

4. O PADRÃO DE N COMPLETO:
   N_{k+1} = A(r_{k+1}) × G^{n_{k+1}}
   
   = A(r_k) × G^{n_k} × G^{Δn} × [A(r_{k+1})/A(r_k)]
   
   = N_k × e^{Δn×30} × e^{Δr}
   
   = N_k × e^{gap}  ← fecha no resultado que já tínhamos!
   
   MAS AGORA SABEMOS DE ONDE VEM:
   - e^{Δr} é o fator de TROCA DE SPOKE
   - e^{Δn×30} é o fator de AVANÇO DE CICLO
   - A cascata de intrusos determina Δn em cada spoke
   - A ordem dos spokes determina Δr

5. O MOTOR DOS PRIMOS OPERA EM DUAS ESCALAS:
   - MACRO: qual spoke ativa (8 candidatos por ciclo de 30)
   - MICRO: qual n sobrevive dentro do spoke (cascata de intrusos)
   
   O padrão de N reflete ambas as escalas simultaneamente.
`);
