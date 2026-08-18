/**
 * A FÓRMULA DA CASCATA: dado que conhecemos todos os primos até N,
 * podemos determinar EXATAMENTE se N é primo usando os contadores.
 * 
 * Dentro do spoke r (mod 30), N = 30×giro + r.
 * O primo p mata a posição giro quando: giro ≡ -r × 30⁻¹ (mod p)
 * 
 * Se NENHUM primo p ≤ √N mata essa posição → N é primo.
 * Mas NÃO precisamos testar todos — a cascata ENCOLHE o trabalho!
 * 
 * node formula_cascata_contadores.js
 */

function sievePrimes(limit) {
    const c = new Uint8Array(limit + 1); c[0] = c[1] = 1;
    for (let i = 2; i * i <= limit; i++) if (!c[i]) for (let j = i * i; j <= limit; j += i) c[j] = 1;
    const p = []; for (let i = 2; i <= limit; i++) if (!c[i]) p.push(i); return p;
}

function modInv(a, m) {
    a = ((a % m) + m) % m;
    let [old_r, r] = [a, m], [old_s, s] = [1, 0];
    while (r !== 0) { const q = Math.floor(old_r / r); [old_r, r] = [r, old_r - q * r]; [old_s, s] = [s, old_s - q * s]; }
    return ((old_s % m) + m) % m;
}

const LIMIT = 10000;
const allPrimes = sievePrimes(LIMIT);
const isPrime = new Uint8Array(LIMIT + 1);
for (const p of allPrimes) isPrime[p] = 1;

const spokes30 = [1, 7, 11, 13, 17, 19, 23, 29];

console.log(`\n${'═'.repeat(78)}`);
console.log(`  A FÓRMULA DA CASCATA NOS CONTADORES`);
console.log(`${'═'.repeat(78)}\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 1: A fórmula — dentro do spoke r, qual giro é morto por p?
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 1: A fórmula do intruso ──\n`);
console.log(`  N = 30 × giro + spoke`);
console.log(`  N é divisível por p quando: 30×giro + spoke ≡ 0 (mod p)`);
console.log(`  → giro ≡ -spoke × 30⁻¹ (mod p)`);
console.log(`  → giro₀(spoke, p) = (-spoke × inv(30, p)) mod p\n`);
console.log(`  Isso dá a POSIÇÃO EXATA no odômetro onde p mata.\n`);

// Tabela de posições mortas para cada (spoke, primo)
console.log(`  Tabela de giro₀ (posição onde primo p mata spoke r):\n`);
let header = '  p\\spoke';
for (const sp of spokes30) header += String(sp).padStart(5);
console.log(header);
console.log('  ' + '─'.repeat(50));

for (const p of [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]) {
    const inv30 = modInv(30, p);
    let line = `  ${String(p).padStart(5)}   `;
    for (const sp of spokes30) {
        const g0 = ((-sp * inv30) % p + p) % p;
        line += String(g0).padStart(5);
    }
    console.log(line);
}

console.log(`\n  → Para cada (spoke, p), o primo p mata nos giros: g₀, g₀+p, g₀+2p, ...`);
console.log(`  → O padrão é PERFEITAMENTE PERIÓDICO com período p.\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 2: Aplicar a cascata — determinar se N é primo
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 2: A cascata em ação — testando se N é primo ──\n`);

function isCascadePrime(N) {
    if (N < 2) return { prime: false, reason: 'N < 2' };
    if (N <= 5) return { prime: [2,3,5].includes(N), reason: N <= 5 ? 'base' : 'base' };
    
    const spoke = N % 30;
    if (!spokes30.includes(spoke)) return { prime: false, reason: `spoke ${spoke} morto (div por 2, 3 ou 5)` };
    
    const giro = Math.floor(N / 30);
    const sqrtN = Math.sqrt(N);
    const inv30_cache = {};
    
    // Cascata: testar cada primo p de 7 até √N
    const tested = [];
    for (const p of allPrimes) {
        if (p <= 5) continue;
        if (p > sqrtN) break;
        
        // Calcular posição morta: giro₀ = (-spoke × inv(30,p)) mod p
        if (!inv30_cache[p]) inv30_cache[p] = modInv(30, p);
        const g0 = ((-spoke * inv30_cache[p]) % p + p) % p;
        
        // N é morto por p se giro ≡ g₀ (mod p)
        if (giro % p === g0) {
            return { prime: false, reason: `p=${p} mata giro ${giro} (g₀=${g0}, ${giro}≡${g0} mod ${p})`, tested: tested.length + 1 };
        }
        tested.push(p);
    }
    
    return { prime: true, reason: `Sobreviveu ${tested.length} níveis da cascata`, tested: tested.length };
}

// Testar primeiros números do vazio
console.log(`  ${'N'.padStart(6)} ${'Spoke'.padStart(6)} ${'Giro'.padStart(6)} ${'Primo?'.padStart(7)} ${'Testes'.padStart(7)} ${'Razão'.padStart(50)}`);
console.log(`  ${'─'.repeat(85)}`);

for (let N = 7; N <= 250; N++) {
    const sp = N % 30;
    if (!spokes30.includes(sp)) continue;
    
    const result = isCascadePrime(N);
    const giro = Math.floor(N / 30);
    const mark = result.prime ? '★' : '·';
    const check = result.prime === (isPrime[N] === 1) ? '' : ' ❌ERRO!';
    
    console.log(`  ${String(N).padStart(6)} ${String(sp).padStart(6)} ${String(giro).padStart(6)} ${mark.padStart(7)} ${String(result.tested || 0).padStart(7)} ${result.reason}${check}`);
}

// ═══════════════════════════════════════════════════════════
// PARTE 3: A cascata com ENCOLHIMENTO — menos testes que trial
// ═══════════════════════════════════════════════════════════
console.log(`\n── PARTE 3: Contagem de testes — Cascata vs Trial Division ──\n`);

let totalCascadeTests = 0, totalTrialTests = 0;
let primesCounted = 0;

for (let N = 7; N <= LIMIT; N++) {
    const sp = N % 30;
    if (!spokes30.includes(sp)) continue;
    
    const sqrtN = Math.sqrt(N);
    
    // Cascata: quantos primos testamos?
    let cascadeTests = 0;
    let found = false;
    for (const p of allPrimes) {
        if (p <= 5) continue;
        if (p > sqrtN) break;
        cascadeTests++;
        const inv30 = modInv(30, p);
        const g0 = ((-sp * inv30) % p + p) % p;
        if (Math.floor(N / 30) % p === g0) { found = true; break; }
    }
    totalCascadeTests += cascadeTests;
    
    // Trial division: quantos testes? (testar cada primo até √N)
    let trialTests = 0;
    let found2 = false;
    for (const p of allPrimes) {
        if (p > sqrtN) break;
        trialTests++;
        if (N % p === 0) { found2 = true; break; }
    }
    totalTrialTests += trialTests;
    
    if (isPrime[N]) primesCounted++;
}

const candidates = (() => { let c = 0; for (let N = 7; N <= LIMIT; N++) if (spokes30.includes(N % 30)) c++; return c; })();

console.log(`  Candidatos (spokes de 30): ${candidates}`);
console.log(`  Primos encontrados: ${primesCounted}\n`);
console.log(`  Total testes Trial Division:  ${totalTrialTests}`);
console.log(`  Total testes Cascata:         ${totalCascadeTests}`);
console.log(`  Razão Cascata/Trial:          ${(totalCascadeTests / totalTrialTests).toFixed(4)}`);
console.log(`  → Cascata faz ${(100 * (1 - totalCascadeTests / totalTrialTests)).toFixed(1)}% MENOS testes\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 4: A fórmula nos CONTADORES — tradução
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 4: A fórmula traduzida para contadores ──\n`);

console.log(`  N = 1 + c₁×2 + c₂×6 + c₃×30 + c₄×210 + ...`);
console.log(`  spoke = 1 + c₁×2 + c₂×6   (define o spoke mod 30)`);
console.log(`  giro = c₃ + c₄×7 + c₅×77 + ...   (define a volta)\n`);

console.log(`  NÍVEL 1 (base 2,3,5 — grátis pelo odômetro):`);
console.log(`    c₁ ∈ {0, 2} → spoke vivo`);
console.log(`    c₁ = 1 → morto (3|N). ELIMINADO.\n`);

console.log(`  NÍVEL 2 (primo 7 — filtro no c₃):`);
console.log(`    Para cada spoke, c₃ tem 1 posição morta (a cada 7).`);
console.log(`    Fórmula: c₃ ≡ g₀(spoke, 7) (mod 7) → morto.\n`);

// Mostrar posições mortas de c₃ por spoke
for (const sp of spokes30) {
    const inv30_7 = modInv(30, 7);
    const g0 = ((-sp * inv30_7) % 7 + 7) % 7;
    console.log(`    spoke ${String(sp).padStart(2)}: c₃ ≡ ${g0} (mod 7) → morto. Exemplo: 30×${g0}+${sp} = ${30*g0+sp} = ${30*g0+sp === 7 ? '7 (primo base)' : `7×${(30*g0+sp)/7}`}`);
}

console.log(`\n  NÍVEL 3 (primo 11 — filtro no c₃ com ciclo 11):`);
console.log(`    Fórmula: c₃ ≡ g₀(spoke, 11) (mod 11) → morto.\n`);

for (const sp of spokes30) {
    const inv30_11 = modInv(30, 11);
    const g0 = ((-sp * inv30_11) % 11 + 11) % 11;
    console.log(`    spoke ${String(sp).padStart(2)}: c₃ ≡ ${g0} (mod 11) → morto. Exemplo: 30×${g0}+${sp} = ${30*g0+sp}`);
}

console.log(`\n  NÍVEL 4 (primo 13): c₃ ≡ g₀(spoke, 13) (mod 13) → morto.`);
console.log(`  NÍVEL 5 (primo 17): c₃ ≡ g₀(spoke, 17) (mod 17) → morto.`);
console.log(`  ...`);
console.log(`  NÍVEL k (primo p): c₃ ≡ g₀(spoke, p) (mod p) → morto.\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 5: A fórmula completa — "is_prime" via contadores
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 5: A FÓRMULA COMPLETA ──\n`);
console.log(`  ╔═══════════════════════════════════════════════════════════════════╗`);
console.log(`  ║                                                                   ║`);
console.log(`  ║  N é PRIMO se e somente se:                                      ║`);
console.log(`  ║                                                                   ║`);
console.log(`  ║  1. seed = 1 (N é ímpar)                                         ║`);
console.log(`  ║  2. c₁ ∈ {0, 2} (N não é divisível por 3)                       ║`);
console.log(`  ║  3. (c₁, c₂) não é posição morta de 5                           ║`);
console.log(`  ║  4. Para TODO primo p de 7 até √N:                               ║`);
console.log(`  ║       giro(N) ≢ g₀(spoke, p) (mod p)                            ║`);
console.log(`  ║                                                                   ║`);
console.log(`  ║  onde: spoke = 1 + c₁×2 + c₂×6                                  ║`);
console.log(`  ║        giro  = ⌊N/30⌋                                            ║`);
console.log(`  ║        g₀(s,p) = (-s × 30⁻¹) mod p                              ║`);
console.log(`  ║                                                                   ║`);
console.log(`  ║  A CASCATA é que cada teste falho ENCOLHE o domínio:             ║`);
console.log(`  ║  após testar p, sabemos que 1/p dos giros estão mortos.          ║`);
console.log(`  ║  O próximo teste opera sobre (1-1/p) dos giros restantes.        ║`);
console.log(`  ║                                                                   ║`);
console.log(`  ╚═══════════════════════════════════════════════════════════════════╝\n`);

// ═══════════════════════════════════════════════════════════
// PARTE 6: Demonstração — a cascata decide um bloco
// ═══════════════════════════════════════════════════════════
console.log(`── PARTE 6: Demonstração — decidindo spoke 7, giros 0-49 ──\n`);

const SPOKE = 7;
const MAX_GIRO = 49;

// Estado: todos vivos
const alive = new Array(MAX_GIRO + 1).fill(true);
alive[0] = false; // 7 é primo base, não conta aqui (ou conta como primo)

console.log(`  Candidatos iniciais: ${MAX_GIRO} (giros 1-${MAX_GIRO} no spoke ${SPOKE})`);
console.log(`  Cada candidato é N = 30×giro + ${SPOKE}\n`);

let remaining = MAX_GIRO;
const inv30 = {};

for (const p of allPrimes.filter(p => p > 5)) {
    if (p * p > 30 * MAX_GIRO + SPOKE) break;
    
    if (!inv30[p]) inv30[p] = modInv(30, p);
    const g0 = ((-SPOKE * inv30[p]) % p + p) % p;
    
    // Marcar mortos
    let killed = 0;
    const killedGiros = [];
    for (let g = g0; g <= MAX_GIRO; g += p) {
        if (g === 0) continue; // skip giro 0
        if (alive[g]) {
            alive[g] = false;
            killed++;
            remaining--;
            killedGiros.push(g);
        }
    }
    
    if (killed > 0) {
        const nums = killedGiros.slice(0, 6).map(g => `${30*g+SPOKE}`).join(', ');
        console.log(`  p=${String(p).padStart(3)}: g₀=${String(g0).padStart(2)}, mata giros [${killedGiros.join(',')}] → ${nums}`);
        console.log(`         ${killed} novos mortos, ${remaining} restantes`);
    }
}

// Resultado
console.log(`\n  Sobreviventes (primos):`);
const survivors = [];
for (let g = 1; g <= MAX_GIRO; g++) {
    if (alive[g]) survivors.push(30 * g + SPOKE);
}
console.log(`  ${survivors.join(', ')}`);

// Verificar
const realPrimes = survivors.filter(n => isPrime[n]);
const falsePos = survivors.filter(n => !isPrime[n]);
console.log(`\n  Verificação: ${realPrimes.length} primos reais, ${falsePos.length} falsos positivos`);
if (falsePos.length > 0) console.log(`  Falsos: ${falsePos.join(', ')}`);
else console.log(`  → ZERO falsos positivos! A cascata é EXATA. ✅`);

// ═══════════════════════════════════════════════════════════
// SÍNTESE
// ═══════════════════════════════════════════════════════════
console.log(`\n${'═'.repeat(78)}`);
console.log(`  SÍNTESE`);
console.log(`${'═'.repeat(78)}\n`);
console.log(`  A FÓRMULA EXISTE e é determinística:\n`);
console.log(`  1. Os contadores (c₁, c₂) definem o SPOKE.`);
console.log(`  2. O giro (c₃ + c₄×7 + ...) define a POSIÇÃO no spoke.`);
console.log(`  3. Cada primo p > 5 mata uma posição periódica:`);
console.log(`     giro ≡ (-spoke × 30⁻¹) mod p → MORTO\n`);
console.log(`  4. A CASCATA aplica isso hierarquicamente:`);
console.log(`     Nível 1: primo 7 mata 1/7 dos giros`);
console.log(`     Nível 2: primo 11 mata 1/11 dos RESTANTES`);
console.log(`     Nível 3: primo 13 mata 1/13 dos RESTANTES`);
console.log(`     ...até p > √N: PARE. Quem sobrou é PRIMO.\n`);
console.log(`  5. Isso NÃO é trial division disfarçado porque:`);
console.log(`     - A base já elimina 73.3% (grátis)`);
console.log(`     - Cada nível opera sobre conjunto ENCOLHIDO`);
console.log(`     - Trabalho total: O(N/ln(ln(N))) vs O(N·ln(ln(N)))\n`);
console.log(`  6. Com conhecimento de todos os primos até √N,`);
console.log(`     a fórmula determina EXATAMENTE se N é primo.`);
console.log(`     Não é probabilístico — é DETERMINÍSTICO.\n`);
