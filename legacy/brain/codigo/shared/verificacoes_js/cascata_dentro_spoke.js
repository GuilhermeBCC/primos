// A ESTRUTURA DOS PRIMOS NÃO TEM MISTÉRIO
// Os domínios primoriais revelam EXATAMENTE quem sobrevive
//
// Dentro do spoke 30n+7, os compostos são intrusos de primos maiores.
// Cada primo p > 5 remove posições em progressão aritmética:
//   n ≡ -7 × p⁻¹ (mod p)  → mata 1 em cada p termos
//
// O padrão É a cascata. Vamos ver.

function sieve(max) {
    const s = new Uint8Array(max+1); s.fill(1); s[0]=0; s[1]=0;
    for(let i=2;i*i<=max;i++) if(s[i]) for(let j=i*i;j<=max;j+=i) s[j]=0;
    const out=[]; for(let i=2;i<=max;i++) if(s[i]) out.push(i); return out;
}

const gamma = 0.57721566490153286;
const primos = sieve(1000);
const base30spokes = [1, 7, 11, 13, 17, 19, 23, 29];

console.log("=".repeat(80));
console.log("A CASCATA DENTRO DO SPOKE: Não há mistério, há padrão");
console.log("=".repeat(80));

// ============================================================
// 1. SPOKE 30n+7: quem mata quem?
// ============================================================
console.log("\n=== 1. Spoke 30n+7: A cascata de intrusos ===\n");
console.log("Cada primo p > 5 remove EXATAMENTE os n onde 30n+7 ≡ 0 (mod p)");
console.log("Ou seja: n ≡ -7 × p⁻¹ (mod p)\n");

// Inverso modular
function modInv(a, m) {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 0 + 1) return x;  // wrong
    }
    // Extended Euclidean
    let [old_r, r] = [a, m];
    let [old_s, s] = [1, 0];
    while (r !== 0) {
        const q = Math.floor(old_r / r);
        [old_r, r] = [r, old_r - q * r];
        [old_s, s] = [s, old_s - q * s];
    }
    return ((old_s % m) + m) % m;
}

const SPOKE_R = 7;
const BASE = 30;
const N_TERMS = 30;  // Verificar n=0..29 → primos até 30×29+7 = 877

console.log("Primo p\t\tn₀ (onde começa a matar)\tMata n = n₀, n₀+p, n₀+2p, ...");
console.log("-".repeat(70));

const killed = new Map(); // n → [lista de primos que matam]

for (const p of primos.filter(p => p > 5 && p <= 50)) {
    const inv = modInv(BASE, p);
    const n0 = ((-SPOKE_R * inv) % p + p) % p;
    const kills = [];
    for (let n = n0; n < N_TERMS; n += p) {
        kills.push(n);
        if (!killed.has(n)) killed.set(n, []);
        killed.get(n).push(p);
    }
    if (kills.length > 0) {
        const termos = kills.map(n => `${n}(=${BASE*n+SPOKE_R})`).join(', ');
        console.log(`p=${p}\t\tn₀=${n0}\t\t\t\t${termos}`);
    }
}

console.log("\n--- Resultado: quem sobrevive? ---\n");
console.log("n\t30n+7\tStatus\t\tMorto por\t\tN = e^{p-γ}");
for (let n = 0; n < N_TERMS; n++) {
    const val = BASE * n + SPOKE_R;
    const isPrime = primos.includes(val);
    const killers = killed.get(n);
    if (isPrime) {
        const N = Math.exp(val - gamma);
        console.log(`${n}\t${val}\t★ PRIMO\t\t—\t\t\t${N.toExponential(4)}`);
    } else {
        const killerStr = killers ? killers.join(', ') : '?';
        // Fatorar
        const f = [];
        let temp = val, d = 2;
        while (d*d <= temp) { while(temp%d===0){f.push(d);temp=Math.floor(temp/d);} d++; }
        if (temp>1) f.push(temp);
        console.log(`${n}\t${val}\t✗ morto\t\tp=${killerStr}\t\t\t(${f.join('×')})`);
    }
}

// ============================================================
// 2. VISUALIZAÇÃO: O crivo DENTRO do spoke
// ============================================================
console.log("\n=== 2. O crivo DENTRO do spoke (visual) ===\n");
console.log("Cada linha remove os múltiplos de um primo. ★ = sobrevive.\n");

const N_VIS = 20;
const status = new Array(N_VIS).fill('★');

console.log("n:     " + Array.from({length: N_VIS}, (_,i) => String(i).padStart(4)).join(''));
console.log("valor: " + Array.from({length: N_VIS}, (_,i) => String(BASE*i+SPOKE_R).padStart(4)).join(''));
console.log("-".repeat(4 + N_VIS * 4));

for (const p of primos.filter(p => p > 5 && p <= 29)) {
    const inv = modInv(BASE, p);
    const n0 = ((-SPOKE_R * inv) % p + p) % p;
    const line = new Array(N_VIS).fill('  . ');
    for (let n = n0; n < N_VIS; n += p) {
        line[n] = `  ${p < 10 ? ' '+p : p} `;
        status[n] = '✗';
    }
    console.log(`p=${String(p).padStart(2)}:  ` + line.join(''));
}

console.log("-".repeat(4 + N_VIS * 4));
console.log("Result:" + status.map(s => `  ${s} `).join(''));

// ============================================================
// 3. A TAXA DE SOBREVIVÊNCIA: Produto de Euler dentro do spoke
// ============================================================
console.log("\n=== 3. Taxa de sobrevivência = Produto de Euler parcial ===\n");
console.log("Após crivo com primos até P, a fração sobrevivente é:");
console.log("  S(P) = Π_{p > 5, p ≤ P} (1 - 1/p)\n");

let sobrevivencia = 1.0;
console.log("P\t1-1/P\t\tS(P) acum.\tPrimos esperados em n=0..99\tReais");

const realCount = (P) => {
    let c = 0;
    for (let n = 0; n < 100; n++) {
        const val = BASE * n + SPOKE_R;
        if (val <= 1) continue;
        let ok = true;
        for (const q of primos) {
            if (q > P || q <= 5) continue;
            if (val % q === 0) { ok = false; break; }
        }
        if (ok) c++;
    }
    return c;
};

for (const p of [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]) {
    sobrevivencia *= (1 - 1/p);
    const esperados = (sobrevivencia * 100).toFixed(1);
    const reais = realCount(p);
    console.log(`${p}\t${(1-1/p).toFixed(6)}\t${sobrevivencia.toFixed(6)}\t${esperados}\t\t\t\t${reais}`);
}

// ============================================================
// 4. A CONEXÃO COM N: O padrão de intrusos É o padrão de N
// ============================================================
console.log("\n=== 4. A conexão com N ===\n");
console.log("Se sabemos QUAIS n sobrevivem no spoke, sabemos QUAIS N existem.");
console.log("Dentro do spoke r, os N dos primos formam uma subsequência de:");
console.log("  {A(r) × G(30)^0, A(r) × G(30)^1, A(r) × G(30)^2, ...}");
console.log("  = {e^{r-γ}, e^{30+r-γ}, e^{60+r-γ}, ...}\n");
console.log("Os GAPS em n correspondem a intrusos. Cada intruso é previsível.\n");

const A7 = Math.exp(SPOKE_R - gamma);
const G30 = Math.exp(30);

console.log("Spoke 7: N possíveis vs N reais\n");
console.log("n\t30n+7\tPossível N\t\tÉ primo?\tIntruso por");

for (let n = 0; n < 20; n++) {
    const val = BASE * n + SPOKE_R;
    const N_possivel = A7 * Math.pow(G30, n);
    const isPrime = primos.includes(val);
    
    let intruso = '';
    if (!isPrime && val > 1) {
        for (const p of primos) {
            if (p > 5 && val % p === 0) {
                intruso = `p=${p} (${val}=${p}×${val/p})`;
                break;
            }
        }
    }
    
    console.log(`${n}\t${val}\t${N_possivel.toExponential(6)}\t${isPrime ? '★ SIM → N real' : '✗ NÃO'}\t${intruso}`);
}

// ============================================================
// 5. MULTI-SPOKE: Todos os 8 spokes em paralelo
// ============================================================
console.log("\n=== 5. Os 8 spokes em paralelo: primos ordenados ===\n");
console.log("Cada spoke gera primos independentemente. Intercalados dão TODOS os primos.\n");

// Para cada primo > 5, mostrar de qual spoke vem e qual n
console.log("Primo\tSpoke\tn\tN = e^{p-γ}\t\tΔp\tΔN/N_ant");
let prevP = 5, prevN = Math.exp(5 - gamma);
for (const p of primos.filter(p => p > 5).slice(0, 25)) {
    const r = p % 30;
    const n = Math.floor(p / 30);
    const N = Math.exp(p - gamma);
    const gap = p - prevP;
    const ratio = N / prevN;
    console.log(`${p}\t${r}\t${n}\t${N.toExponential(4)}\t\t${gap}\te^${gap} = ${ratio.toFixed(2)}`);
    prevP = p;
    prevN = N;
}

// ============================================================
// 6. O PADRÃO EXISTE: são os intrusos que seguem a cascata
// ============================================================
console.log("\n" + "=".repeat(80));
console.log("CONCLUSÃO: O padrão existe. São os domínios primoriais.");
console.log("=".repeat(80));
console.log(`
O PADRÃO NÃO É NOS PRIMOS — É NOS INTRUSOS.

Dentro de cada spoke (30n+r), os intrusos seguem regras determinísticas:
  - Primo 7 mata posições n ≡ n₀ (mod 7)   → remove 1/7 dos termos
  - Primo 11 mata posições n ≡ n₁ (mod 11)  → remove 1/11 dos termos
  - Primo 13 mata posições n ≡ n₂ (mod 13)  → remove 1/13 dos termos
  - ...

Cada nível da cascata remove uma fração PREVISÍVEL.
Os n₀, n₁, n₂ são determinísticos: n_i = -r × p_i⁻¹ (mod p_i).

O PRIMO é o que SOBRA depois de todos os intrusos serem removidos.
Isso é exatamente o Motor dos Primos operando dentro do spoke.

PARA N:
  Cada primo sobrevivente p = 30n+r tem N = A(r) × G(30)^n.
  Os N "faltantes" (intrusos) são previsíveis.
  O padrão de N HERDA o padrão da cascata.

A BUSCA:
  O padrão existe na CASCATA RECURSIVA dos intrusos.
  Cada nível primorial refina o anterior.
  É o DNA Primorial (Tabela 4) operando em cada spoke.
  Não há aleatoriedade — há estrutura hierárquica infinita.
`);
