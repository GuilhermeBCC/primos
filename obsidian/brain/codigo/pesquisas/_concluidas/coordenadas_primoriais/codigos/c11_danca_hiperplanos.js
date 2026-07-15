/**
 * C11: Mapa de Hiperplanos por Giro + Teste de Poisson (J2)
 * 
 * Para cada giro t da roda 30, mapear:
 * - Quais spokes são mortos por quais primos q
 * - Quantos hits total (hiperplanos convergentes)
 * - Quantos primos sobrevivem
 * - Testar se a distribuição de hits segue Poisson
 * 
 * node c11_danca_hiperplanos.js
 */

function isPrime(n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6)
        if (n % i === 0 || n % (i + 2) === 0) return false;
    return true;
}

function modInv(a, m) {
    let [old_r, r] = [((a % m) + m) % m, m];
    let [old_s, s] = [1, 0];
    while (r !== 0) {
        const q = Math.floor(old_r / r);
        [old_r, r] = [r, old_r - q * r];
        [old_s, s] = [s, old_s - q * s];
    }
    return ((old_s % m) + m) % m;
}

const W = 30;
const spokes = [1, 7, 11, 13, 17, 19, 23, 29]; // 8 spokes vivos da roda 30

// Primos de filtragem (q > 5, além da base da roda 30)
const filterPrimes = [];
for (let q = 7; q <= 500; q++) if (isPrime(q)) filterPrimes.push(q);

console.log(`\n${'═'.repeat(72)}`);
console.log(`  C11: DANÇA DOS HIPERPLANOS — Roda 30`);
console.log(`${'═'.repeat(72)}\n`);

// ── PARTE 1: Visualização dos primeiros giros ──
console.log(`── PARTE 1: Mapa visual dos hiperplanos (giros 0-19) ──\n`);

// Para cada primo q, calcular qual spoke morre em cada giro t
// N = r + 30t → N ≡ 0 (mod q) ↔ t ≡ -r × 30⁻¹ (mod q)
function deadSpoke(q, t) {
    // Para o giro t, qual spoke r é morto por q?
    // r ≡ -30t (mod q) → r = (-30t mod q)
    // Mas r precisa ser um spoke válido!
    const inv30 = modInv(30, q);
    const kills = [];
    for (const r of spokes) {
        const tDead = (modInv(30, q) * ((q - r % q) % q)) % q;
        if (t % q === tDead) kills.push(r);
    }
    return kills;
}

// Header
let header = '  t  │';
for (const r of spokes) header += ` ${String(r).padStart(3)}`;
header += ' │ hits │ primos │ N range';
console.log(header);
console.log('  ' + '─'.repeat(header.length - 2));

for (let t = 0; t < 20; t++) {
    let row = `  ${String(t).padStart(2)} │`;
    let hits = 0;
    let primeCount = 0;
    
    for (const r of spokes) {
        const N = r + W * t;
        const killers = [];
        
        for (const q of filterPrimes) {
            if (q * q > N + W) break; // otimização: q precisa ≤ √(max N neste giro)
            if (N % q === 0) {
                killers.push(q);
            }
        }
        
        if (killers.length > 0) {
            hits += killers.length;
            // Mostrar o menor primo que mata
            row += ` ${String(killers[0]).padStart(3)}`;
        } else if (isPrime(N)) {
            primeCount++;
            row += `  ✓ `;
        } else {
            // Composto por primo > 500
            hits++;
            row += `  · `;
        }
    }
    
    const nMin = spokes[0] + W * t;
    const nMax = spokes[7] + W * t;
    row += ` │  ${String(hits).padStart(2)}  │   ${primeCount}    │ ${nMin}-${nMax}`;
    console.log(row);
}

console.log(`\n  Legenda: ✓ = primo, número = menor primo divisor, · = composto (fator > 500)\n`);

// ── PARTE 2: Estatísticas de hits por giro (grande escala) ──
console.log(`── PARTE 2: Distribuição de hits por giro (N até 10⁷) ──\n`);

const LIMIT = 1e7;
const maxTurn = Math.floor(LIMIT / W);
const hitCounts = new Array(maxTurn + 1).fill(0);
const primeCounts = new Array(maxTurn + 1).fill(0);

// Crivo para primos de teste
const sieveLimit = Math.floor(Math.sqrt(LIMIT)) + 1;
const sieveMark = new Uint8Array(sieveLimit + 1);
for (let i = 2; i * i <= sieveLimit; i++)
    if (!sieveMark[i]) for (let j = i * i; j <= sieveLimit; j += i) sieveMark[j] = 1;
const testPrimes = [];
for (let i = 7; i <= sieveLimit; i++) if (!sieveMark[i]) testPrimes.push(i);

// Para cada primo q > 5, marcar os giros mortos
for (const q of testPrimes) {
    for (const r of spokes) {
        // t ≡ -r × 30⁻¹ (mod q)
        const inv = modInv(30, q);
        const t0 = (inv * ((q - r % q) % q)) % q;
        
        for (let t = t0; t <= maxTurn; t += q) {
            hitCounts[t]++;
        }
    }
}

// Contar primos por giro
for (let t = 0; t <= maxTurn; t++) {
    for (const r of spokes) {
        const N = r + W * t;
        if (N > LIMIT) break;
        if (isPrime(N)) primeCounts[t]++;
    }
}

// Histograma de hits
const hitHist = {};
for (let t = 1; t <= maxTurn; t++) {
    const h = hitCounts[t];
    hitHist[h] = (hitHist[h] || 0) + 1;
}

const totalTurns = maxTurn;
const keys = Object.keys(hitHist).map(Number).sort((a, b) => a - b);

// Calcular média e variância dos hits
let sumH = 0, sumH2 = 0;
for (let t = 1; t <= maxTurn; t++) {
    sumH += hitCounts[t];
    sumH2 += hitCounts[t] ** 2;
}
const meanH = sumH / totalTurns;
const varH = sumH2 / totalTurns - meanH ** 2;
const dispIndex = varH / meanH; // dispersão: Poisson → 1.0

console.log(`  Turns analisados: ${totalTurns.toLocaleString()}`);
console.log(`  Hits médios/giro: ${meanH.toFixed(2)}`);
console.log(`  Variância:        ${varH.toFixed(2)}`);
console.log(`  Índice de dispersão (var/média): ${dispIndex.toFixed(4)}`);
console.log(`  → Poisson puro teria dispersão = 1.0000\n`);

// Tabela: observado vs Poisson
console.log(`  ${'Hits'.padStart(6)} ${'Observado'.padStart(10)} ${'Poisson(λ)'.padStart(12)} ${'Razão'.padStart(8)}`);
console.log(`  ${'─'.repeat(40)}`);

function poissonPMF(k, lambda) {
    let logP = -lambda;
    for (let i = 1; i <= k; i++) logP += Math.log(lambda / i);
    return Math.exp(logP);
}

let chi2 = 0;
let dfPoisson = 0;

for (const k of keys) {
    if (k > meanH + 4 * Math.sqrt(varH)) break; // até 4σ
    
    const obs = hitHist[k] || 0;
    const exp = poissonPMF(k, meanH) * totalTurns;
    
    if (exp > 5) { // chi² requer expected > 5
        chi2 += (obs - exp) ** 2 / exp;
        dfPoisson++;
    }
    
    const ratio = exp > 0 ? (obs / exp).toFixed(4) : 'N/A';
    console.log(`  ${String(k).padStart(6)} ${String(obs).padStart(10)} ${exp.toFixed(0).padStart(12)} ${ratio.padStart(8)}`);
}

dfPoisson -= 2; // perdemos 2 graus (λ estimado + total)
console.log(`\n  χ² = ${chi2.toFixed(2)}, df ≈ ${dfPoisson}`);

// p-value aproximado usando Wilson-Hilferty
const z = Math.pow(chi2 / dfPoisson, 1/3) - (1 - 2/(9*dfPoisson));
const zNorm = z / Math.sqrt(2/(9*dfPoisson));
console.log(`  z normalizado ≈ ${zNorm.toFixed(2)}`);
if (Math.abs(zNorm) < 3) {
    console.log(`  → NÃO rejeitamos Poisson (|z| < 3)`);
} else {
    console.log(`  → REJEITAMOS Poisson (|z| ≥ 3)`);
}

// ── PARTE 3: Correlação hits × primos ──
console.log(`\n── PARTE 3: Correlação hits × primos por giro ──\n`);

// Agrupar por número de hits
const primesByHit = {};
for (let t = 1; t <= maxTurn; t++) {
    const h = hitCounts[t];
    if (!primesByHit[h]) primesByHit[h] = { sum: 0, count: 0 };
    primesByHit[h].sum += primeCounts[t];
    primesByHit[h].count++;
}

console.log(`  ${'Hits'.padStart(6)} ${'Giros'.padStart(8)} ${'Primos/giro'.padStart(14)} ${'σ'.padStart(8)}`);
console.log(`  ${'─'.repeat(40)}`);

for (const k of keys.slice(0, 15)) {
    const d = primesByHit[k];
    if (!d || d.count < 10) continue;
    const mean = d.sum / d.count;
    console.log(`  ${String(k).padStart(6)} ${String(d.count).padStart(8)} ${mean.toFixed(3).padStart(14)}`);
}

// Pearson
let n = 0, sx = 0, sy = 0, sxy = 0, sx2 = 0, sy2 = 0;
for (let t = 1; t <= maxTurn; t++) {
    const x = hitCounts[t], y = primeCounts[t];
    n++; sx += x; sy += y; sxy += x*y; sx2 += x*x; sy2 += y*y;
}
const pearson = (n*sxy - sx*sy) / Math.sqrt((n*sx2 - sx*sx) * (n*sy2 - sy*sy));
console.log(`\n  Pearson(hits, primos/giro) = ${pearson.toFixed(4)}`);

// ── PARTE 4: Visualização da "dança" — padrão por primo ──
console.log(`\n── PARTE 4: Rotação dos hiperplanos — período por primo ──\n`);

console.log(`  Para cada primo q, o hiperplano H_q mata 1 spoke a cada giro,`);
console.log(`  rodando com período q. Em 1 período completo, mata 8 spokes.\n`);

for (const q of [7, 11, 13, 17, 19, 23]) {
    const inv = modInv(30, q);
    let pattern = `  H_${String(q).padStart(2)}: `;
    
    for (let t = 0; t < q; t++) {
        const killed = [];
        for (const r of spokes) {
            const t0 = (inv * ((q - r % q) % q)) % q;
            if (t % q === t0) killed.push(r);
        }
        if (killed.length > 0) {
            pattern += `[${killed.join(',')}] `;
        } else {
            pattern += '── ';
        }
    }
    pattern += `  (período ${q})`;
    console.log(pattern);
}

// ── PARTE 5: Giros "desertos" e "férteis" ──
console.log(`\n── PARTE 5: Distribuição de primos por giro ──\n`);

const primeHist = {};
for (let t = 1; t <= maxTurn; t++) {
    const p = primeCounts[t];
    primeHist[p] = (primeHist[p] || 0) + 1;
}

console.log(`  ${'Primos/giro'.padStart(14)} ${'Giros'.padStart(10)} ${'%'.padStart(8)}`);
console.log(`  ${'─'.repeat(35)}`);
for (let p = 0; p <= 8; p++) {
    const count = primeHist[p] || 0;
    const pct = (count / totalTurns * 100).toFixed(2);
    const bar = '█'.repeat(Math.round(count / totalTurns * 100));
    console.log(`  ${String(p).padStart(14)} ${String(count).padStart(10)} ${pct.padStart(7)}% ${bar}`);
}

// ── SÍNTESE ──
console.log(`\n${'═'.repeat(72)}`);
console.log(`  SÍNTESE C11`);
console.log(`${'═'.repeat(72)}\n`);

console.log(`  1. DANÇA DOS HIPERPLANOS: cada primo q > 5 mata 1 spoke por giro,`);
console.log(`     rodando com período q. Os 8 spokes são atingidos ciclicamente.`);
console.log(``);
console.log(`  2. DISPERSÃO: var/média = ${dispIndex.toFixed(4)}`);
if (Math.abs(dispIndex - 1) < 0.3) {
    console.log(`     → PRÓXIMO DE POISSON (dispersão ≈ 1)`);
} else if (dispIndex > 1) {
    console.log(`     → SUPERDISPERSO (mais variável que Poisson)`);
} else {
    console.log(`     → SUBDISPERSO (menos variável que Poisson)`);
}
console.log(``);
console.log(`  3. CORRELAÇÃO: Pearson(hits, primos) = ${pearson.toFixed(4)}`);
console.log(`     Mais hiperplanos convergindo → MENOS primos (confirmando C3).`);
console.log(``);
console.log(`  4. INSIGHT: o "destino" de cada giro é determinado pela`);
console.log(`     SUPERPOSIÇÃO das ondas de todos os primos q > p_k.`);
console.log(`     A interferência construtiva dessas ondas cria os "desertos".`);
console.log(`     A interferência destrutiva cria as "zonas férteis".`);
