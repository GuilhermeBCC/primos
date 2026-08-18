const fs = require('fs');

/**
 * A ENGRENAGEM DE CADA PRIMO: E(Fp) como Spoke
 * 
 * Insight do usuário: a Roda Primorial é um PRODUTO de primos.
 * A Curva Elíptica opera sobre UM primo por vez.
 * Cada primo p é um spoke. A curva gera uma engrenagem nesse spoke.
 * 
 * Para cada primo p, o grupo E(Fp) tem:
 *   - Ordem: N_p = p + 1 - a_p
 *   - Estrutura: Z/N_p (cíclico) ou Z/d × Z/(N_p/d)
 *   - Gerador(es)
 * 
 * Pergunta: quando sequenciamos esses "spokes" (p=5, 7, 11, 13, ...),
 * que padrão emerge na engrenagem interna de cada um?
 */

function isPrime(num) {
    if (num <= 1n) return false;
    if (num <= 3n) return true;
    if (num % 2n === 0n || num % 3n === 0n) return false;
    for (let i = 5n; i * i <= num; i += 6n) {
        if (num % i === 0n || num % (i + 2n) === 0n) return false;
    }
    return true;
}

function powerMod(base, exp, mod) {
    let res = 1n;
    base = ((base % mod) + mod) % mod;
    while (exp > 0n) {
        if (exp % 2n === 1n) res = (res * base) % mod;
        base = (base * base) % mod;
        exp = exp / 2n;
    }
    return res;
}

// Encontrar todos os pontos de E(Fp): y² = x³ + 7
function encontrarPontos(p) {
    let pontos = [{ x: 'O', y: 'O' }]; // ponto no infinito
    for (let x = 0n; x < p; x++) {
        let rhs = (x * x * x + 7n) % p;
        if (rhs === 0n) {
            pontos.push({ x: Number(x), y: 0 });
        } else {
            // Verificar se é resíduo quadrático
            let euler = powerMod(rhs, (p - 1n) / 2n, p);
            if (euler === 1n) {
                // Encontrar y via Tonelli-Shanks simplificado
                let y = tonelliSqrt(rhs, p);
                if (y !== null) {
                    let y2 = (p - y) % p;
                    pontos.push({ x: Number(x), y: Number(y) });
                    if (y !== y2) pontos.push({ x: Number(x), y: Number(y2) });
                }
            }
        }
    }
    return pontos;
}

function tonelliSqrt(n, p) {
    n = ((n % p) + p) % p;
    if (n === 0n) return 0n;
    if (powerMod(n, (p - 1n) / 2n, p) !== 1n) return null;
    if (p % 4n === 3n) return powerMod(n, (p + 1n) / 4n, p);
    
    let q = p - 1n, s = 0n;
    while (q % 2n === 0n) { q /= 2n; s++; }
    let z = 2n;
    while (powerMod(z, (p - 1n) / 2n, p) !== p - 1n) z++;
    let M = s, c = powerMod(z, q, p);
    let t = powerMod(n, q, p), R = powerMod(n, (q + 1n) / 2n, p);
    while (true) {
        if (t === 1n) return R;
        let i = 1n, tmp = (t * t) % p;
        while (tmp !== 1n) { tmp = (tmp * tmp) % p; i++; }
        let b = c;
        for (let j = 0n; j < M - i - 1n; j++) b = (b * b) % p;
        M = i; c = (b * b) % p; t = (t * c) % p; R = (R * b) % p;
    }
}

// Adição de pontos na curva y² = x³ + 7 mod p
function somarPontos(P, Q, p) {
    if (P.x === 'O') return Q;
    if (Q.x === 'O') return P;
    
    let px = BigInt(P.x), py = BigInt(P.y);
    let qx = BigInt(Q.x), qy = BigInt(Q.y);
    
    if (px === qx && py === (p - qy) % p) return { x: 'O', y: 'O' }; // P + (-P) = O
    
    let lambda;
    if (px === qx && py === qy) {
        // Duplicação: λ = (3x² + a) / (2y)  (a=0 para secp256k1)
        let num = (3n * px * px) % p;
        let den = (2n * py) % p;
        let denInv = powerMod(den, p - 2n, p);
        lambda = (num * denInv) % p;
    } else {
        // Adição: λ = (y2 - y1) / (x2 - x1)
        let num = ((qy - py) % p + p) % p;
        let den = ((qx - px) % p + p) % p;
        let denInv = powerMod(den, p - 2n, p);
        lambda = (num * denInv) % p;
    }
    
    let rx = ((lambda * lambda - px - qx) % p + p) % p;
    let ry = ((lambda * (px - rx) - py) % p + p) % p;
    
    return { x: Number(rx), y: Number(ry) };
}

// Multiplicação escalar: k * P
function mulEscalar(k, P, p) {
    if (k === 0) return { x: 'O', y: 'O' };
    let result = { x: 'O', y: 'O' };
    let temp = { ...P };
    let kn = k;
    while (kn > 0) {
        if (kn % 2 === 1) result = somarPontos(result, temp, p);
        temp = somarPontos(temp, temp, p);
        kn = Math.floor(kn / 2);
    }
    return result;
}

// Encontrar a ordem de um ponto P no grupo
function ordemPonto(P, Np, p) {
    // A ordem de P divide N_p
    // Encontrar o menor k tal que k*P = O
    let fatores = fatorar(Np);
    let ordem = Np;
    for (let [fator, _] of fatores) {
        while (ordem % fator === 0) {
            let teste = mulEscalar(ordem / fator, P, p);
            if (teste.x === 'O') ordem = ordem / fator;
            else break;
        }
    }
    return ordem;
}

// Fatoração simples
function fatorar(n) {
    let fatores = [];
    let d = 2;
    while (d * d <= n) {
        let count = 0;
        while (n % d === 0) { n /= d; count++; }
        if (count > 0) fatores.push([d, count]);
        d++;
    }
    if (n > 1) fatores.push([n, 1]);
    return fatores;
}

// === EXECUÇÃO PRINCIPAL ===

console.log("=== A ENGRENAGEM DE CADA PRIMO: E(Fp) como Spoke ===\n");

const LIMIT = 200n; // Primos pequenos para análise profunda

console.log("p\tN_p\ta_p\tOrdem Max\tCíclico?\tEstrutura\tN_p fatorado");
console.log("─".repeat(100));

let csvData = "p,N_p,a_p,ordem_max,ciclico,estrutura,N_p_fatorado,p_mod30\n";

for (let p = 5n; p <= LIMIT; p++) {
    if (!isPrime(p)) continue;
    // Pular p = 7 (má redução para secp256k1)
    if (p === 7n) continue;
    
    let pontos = encontrarPontos(p);
    let Np = pontos.length;
    let ap = Number(p) + 1 - Np;
    
    // Encontrar ponto de ordem máxima (gerador candidato)
    let ordemMax = 0;
    let gerador = null;
    
    // Testar os primeiros pontos afins (não o infinito)
    for (let i = 1; i < Math.min(pontos.length, 20); i++) {
        let pt = pontos[i];
        let ord = ordemPonto(pt, Np, p);
        if (ord > ordemMax) {
            ordemMax = ord;
            gerador = pt;
        }
    }
    
    let ciclico = ordemMax === Np;
    let fatoresNp = fatorar(Np);
    let fatoresStr = fatoresNp.map(([f,e]) => e > 1 ? `${f}^${e}` : `${f}`).join("×");
    
    let estrutura;
    if (ciclico) {
        estrutura = `Z/${Np}`;
    } else {
        // Se não é cíclico, é Z/d × Z/(Np/d) onde d = Np/ordemMax
        let d = Np / ordemMax;
        estrutura = `Z/${d} × Z/${ordemMax}`;
    }
    
    let mod30 = Number(p % 30n);
    
    console.log(`${p}\t${Np}\t${ap}\t${ordemMax}\t\t${ciclico ? "SIM" : "NÃO"}\t\t${estrutura}\t\t${fatoresStr}`);
    csvData += `${p},${Np},${ap},${ordemMax},${ciclico},${estrutura},${fatoresStr},${mod30}\n`;
}

fs.writeFileSync('engrenagem_spoke.csv', csvData);

// === SEGUNDA ANÁLISE: O "dente" de cada engrenagem ===
// Para cada primo p, o grupo E(Fp) tem N_p pontos.
// Qual a relação entre N_p e p? É N_p/p que revela a "densidade" da engrenagem.

console.log("\n\n=== DENSIDADE DA ENGRENAGEM: N_p / p ===");
console.log("(Quão 'cheia' é a engrenagem em relação ao tamanho do corpo)");
console.log("p\tN_p\tN_p/p\t\tp mod 3\tObservação");

for (let p = 5n; p <= LIMIT; p++) {
    if (!isPrime(p) || p === 7n) continue;
    let pontos = encontrarPontos(p);
    let Np = pontos.length;
    let ratio = Np / Number(p);
    let mod3 = Number(p % 3n);
    let obs = "";
    if (mod3 === 2) obs = "← silencioso (a_p=0, ratio≈1)";
    else if (ratio > 1.3) obs = "← engrenagem DENSA";
    else if (ratio < 0.7) obs = "← engrenagem ESPARSA";
    
    console.log(`${p}\t${Np}\t${ratio.toFixed(4)}\t\tp≡${mod3}(3)\t${obs}`);
}

console.log("\nDados salvos em engrenagem_spoke.csv");
