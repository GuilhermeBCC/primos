/**
 * UNIVERSALIDADE DO RESSONADOR — Teste para class number h > 1
 * 
 * Conjectura: q é amplificado em N_p ⟺ (disc/q) = +1
 * Confirmada para h=1 (8 discriminantes).
 * Agora testamos para h > 1:
 *   disc -15 (h=2), disc -20 (h=2), disc -23 (h=3), disc -24 (h=2)
 * 
 * Para h > 1, existem MÚLTIPLAS curvas não-isomorfas por discriminante.
 * Pergunta: o filtro depende SÓ do discriminante, ou da curva específica?
 * 
 * Método: para cada disc D e primo p com (D/p)=1, encontramos TODAS
 * as representações 4p = t² + |D|f², e para cada a_p=t, testamos
 * se q | (p+1-a_p) correlaciona com (D/q)=+1.
 */

function isPrime(n) {
    if (n <= 1) return false; if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6)
        if (n % i === 0 || n % (i + 2) === 0) return false;
    return true;
}

function legendreSymbol(a, p) {
    a = ((a % p) + p) % p;
    if (a === 0) return 0;
    let res = 1;
    // Euler criterion
    let exp = (p - 1) / 2;
    let base = a, e = exp;
    while (e > 0) {
        if (e % 2 === 1) res = Number(BigInt(res) * BigInt(base) % BigInt(p));
        base = Number(BigInt(base) * BigInt(base) % BigInt(p));
        e = Math.floor(e / 2);
    }
    return res === p - 1 ? -1 : (res === 1 ? 1 : 0);
}

// Encontrar TODAS as representações 4p = t² + |D|·f²
// Retorna array de {t, f} com t > 0, f > 0
function representacoes(p, absD) {
    let target = 4 * p;
    let reps = [];
    for (let f = 1; f * f * absD < target; f++) {
        let rem = target - absD * f * f;
        if (rem <= 0) break;
        let t = Math.round(Math.sqrt(rem));
        if (t * t === rem && t > 0) {
            reps.push({ t, f });
        }
    }
    return reps;
}

// Calcular N_p por força bruta para verificação
function calcNp_bruto(A, B, p) {
    let Np = 1; // ponto no infinito
    for (let x = 0; x < p; x++) {
        let rhs = (((x * x % p) * x % p) + A * x % p + B) % p;
        rhs = ((rhs % p) + p) % p;
        if (rhs === 0) Np += 1;
        else {
            let leg = legendreSymbol(rhs, p);
            if (leg === 1) Np += 2;
        }
    }
    return Np;
}

// Para cada discriminante, construir a curva a partir do j-invariante
// j → curva: y² = x³ - (27j/(j-1728))x - (54j/(j-1728))
// Simplificado: y² = x³ + Ax + B com A = -3j·k, B = -2j·k onde k = 1/(j-1728)
// Na prática, trabalhamos mod p

function curvaDeJ(j, p) {
    if (j === 0) return { A: 0, B: 1 }; // y² = x³ + 1
    if (j === 1728) return { A: 1, B: 0 }; // y² = x³ + x
    
    let jmod = ((j % p) + p) % p;
    let denom = ((jmod - 1728) % p + p) % p;
    if (denom === 0) return null;
    let denom_inv = Number(BigInt(denom) ** BigInt(p - 2) % BigInt(p));
    let k = Number(BigInt(jmod) * BigInt(denom_inv) % BigInt(p));
    
    // A = -3k, B = -2k (simplificado; é um twist)
    let A = ((-3 * k) % p + p) % p;
    let B = ((-2 * k) % p + p) % p;
    return { A, B };
}

// ═══ DADOS CM PARA h > 1 ═══
// Discriminante → j-invariantes (raízes do Hilbert class polynomial)
// Para h > 1, o j é algébrico (não racional)
// Vamos usar a abordagem DIRETA: testar a conjectura via representações

const DISCS = [
    // h = 1 (controle)
    { D: -3, h: 1, label: "y²=x³+1" },
    { D: -4, h: 1, label: "y²=x³+x" },
    { D: -7, h: 1, label: "y²=x³-x²+x" },
    
    // h = 2
    { D: -15, h: 2, label: "h=2" },
    { D: -20, h: 2, label: "h=2" },
    { D: -24, h: 2, label: "h=2" },
    
    // h = 3
    { D: -23, h: 3, label: "h=3" },
    { D: -31, h: 3, label: "h=3" },
    
    // h = 4
    { D: -39, h: 4, label: "h=4" },
    { D: -55, h: 4, label: "h=4" },
    { D: -56, h: 4, label: "h=4" },
];

const SMALL_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
const LIMIT = 5000;

console.log("═".repeat(90));
console.log("UNIVERSALIDADE DO RESSONADOR — Teste h > 1");
console.log("═".repeat(90));

for (let disc of DISCS) {
    let absD = Math.abs(disc.D);
    
    // Para cada primo p com (D/p) = 1, encontrar representações 4p = t² + |D|f²
    let primeCount = 0;
    
    // Estatística por q: { q: { split: contagem_q_divide, total_split, inert: contagem_q_divide, total_inert } }
    let stats = {};
    for (let q of SMALL_PRIMES) {
        if (absD % q === 0) continue; // q | D → ramificado
        stats[q] = {
            legendre: legendreSymbol(disc.D, q),
            // Para cada representação (curva), contar separadamente
            divides: 0, total: 0
        };
    }
    
    // Contar para TODAS as representações
    // (cada representação corresponde a uma curva/classe ideal diferente)
    let perCurva = {}; // {rep_index: {q: {divides, total}}}
    
    for (let p = 5; p <= LIMIT; p++) {
        if (!isPrime(p)) continue;
        if (absD % p === 0) continue; // má redução
        if (legendreSymbol(disc.D, p) !== 1) continue; // p inerte
        
        let reps = representacoes(p, absD);
        if (reps.length === 0) continue;
        primeCount++;
        
        for (let ri = 0; ri < reps.length; ri++) {
            let { t, f } = reps[ri];
            // a_p = ±t. Testar ambos sinais (correspondem a curva e twist)
            for (let sign of [1, -1]) {
                let a_p = sign * t;
                let N_p = p + 1 - a_p;
                
                let curvaKey = `rep${ri}_sign${sign > 0 ? '+' : '-'}`;
                if (!perCurva[curvaKey]) {
                    perCurva[curvaKey] = {};
                    for (let q in stats) {
                        perCurva[curvaKey][q] = { divides: 0, total: 0 };
                    }
                }
                
                for (let q in stats) {
                    let qn = parseInt(q);
                    perCurva[curvaKey][q].total++;
                    if (N_p % qn === 0) {
                        perCurva[curvaKey][q].divides++;
                    }
                }
            }
        }
    }
    
    // Analisar: para cada q, o excesso de divisibilidade é consistente com (D/q)?
    console.log(`\n${"─".repeat(90)}`);
    console.log(`Disc ${disc.D} (h=${disc.h}, ${disc.label})`);
    console.log(`Primos split testados: ${primeCount}`);
    console.log(`Representações encontradas: ${Object.keys(perCurva).length}`);
    
    // Para cada representação, mostrar resultado
    for (let curvaKey of Object.keys(perCurva).sort()) {
        let curvaStats = perCurva[curvaKey];
        let matches = 0, total_q = 0;
        let details = [];
        
        for (let q in curvaStats) {
            let s = curvaStats[q];
            if (s.total === 0) continue;
            let qn = parseInt(q);
            let ratio = s.divides / s.total;
            let expected = 1.0 / qn; // frequência "neutra"
            let excesso = ratio / expected;
            let leg = stats[q].legendre;
            
            // Amplificado (excesso > 1.2) deve correlacionar com leg = +1
            // Silenciado (excesso < 0.8) deve correlacionar com leg = -1
            let amplificado = excesso > 1.2;
            let silenciado = excesso < 0.8;
            let neutro = !amplificado && !silenciado;
            
            let match;
            if (neutro) match = true; // zona neutra
            else match = (amplificado && leg === 1) || (silenciado && leg === -1);
            
            if (!neutro) {
                details.push({ q: qn, excesso: excesso.toFixed(2), leg, match });
                if (match) matches++;
                total_q++;
            }
        }
        
        if (total_q > 0) {
            let pct = (100 * matches / total_q).toFixed(0);
            let first3 = details.slice(0, 5).map(d => 
                `q=${d.q}:exc=${d.excesso},(D/q)=${d.leg>0?'+':'-'}${d.match?'✓':'✗'}`
            ).join(' | ');
            console.log(`  ${curvaKey}: ${matches}/${total_q} (${pct}%) — ${first3}`);
        }
    }
    
    // Resultado consolidado: agregar sobre todas as curvas
    // A conjectura diz: (D/q) determina amplificação INDEPENDENTE da curva
    let consolidado = {};
    for (let q in stats) {
        consolidado[q] = { ampAll: true, silAll: true, excMin: 999, excMax: 0 };
    }
    for (let curvaKey in perCurva) {
        for (let q in perCurva[curvaKey]) {
            let s = perCurva[curvaKey][q];
            if (s.total === 0) continue;
            let qn = parseInt(q);
            let excesso = (s.divides / s.total) / (1.0 / qn);
            consolidado[q].excMin = Math.min(consolidado[q].excMin, excesso);
            consolidado[q].excMax = Math.max(consolidado[q].excMax, excesso);
        }
    }
    
    console.log(`\n  Consolidado por q:`);
    console.log(`  q\t(D/q)\tExcesso[min-max]\tConjectura`);
    let matchCount = 0, totalQ = 0;
    for (let q of SMALL_PRIMES) {
        if (!consolidado[q] || consolidado[q].excMin === 999) continue;
        let c = consolidado[q];
        let leg = stats[q]?.legendre;
        if (leg === undefined) continue;
        
        // Para a conjectura: se (D/q)=+1, TODAS as curvas devem ter excesso > 1
        // Se (D/q)=-1, TODAS devem ter excesso < 1
        let conj;
        if (leg === 1) {
            conj = c.excMin > 0.9; // pelo menos alguma amplificação
        } else {
            conj = c.excMax < 1.1; // silenciamento
        }
        
        totalQ++;
        if (conj) matchCount++;
        console.log(`  ${q}\t${leg>0?'+1':'-1'}\t[${c.excMin.toFixed(2)} — ${c.excMax.toFixed(2)}]\t${conj ? '✓' : '✗'}`);
    }
    console.log(`  RESULTADO: ${matchCount}/${totalQ} (${(100*matchCount/totalQ).toFixed(0)}%)`);
}

console.log(`\n${"═".repeat(90)}`);
console.log("CONCLUSÃO");
console.log("═".repeat(90));
