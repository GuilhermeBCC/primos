// ═══════════════════════════════════════════════════════════════════
// ANÁLISE ASSINTÓTICA: O Crivo Emergente da Árvore
// ═══════════════════════════════════════════════════════════════════

function gerarPrimosAte(limite) {
  const max = Math.max(2, Math.floor(limite));
  const sieve = new Uint8Array(max + 1);
  sieve[0] = sieve[1] = 1;
  for (let i = 2; i * i <= max; i++) {
    if (!sieve[i]) for (let j = i * i; j <= max; j += i) sieve[j] = 1;
  }
  const lista = [];
  for (let i = 2; i <= max; i++) if (!sieve[i]) lista.push(i);
  return lista;
}

function isPrime(n) {
  if (n < 2) return false;
  if (n < 4) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

const primos = gerarPrimosAte(200000);
const EULER_GAMMA = 0.5772156649;

// ═══════════════════════════════════════════════════════════════════
// PARTE 1: VERIFICAÇÃO — Após cascata completa, sobram APENAS primos?
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  VERIFICAÇÃO: A cascata gera APENAS primos?                        ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();

const dominios = [
  { base: [2], pk: 2, nome: "P2#=6" },
  { base: [2,3], pk: 6, nome: "P3#=30" },
  { base: [2,3,5], pk: 30, nome: "P4#=210" },
  { base: [2,3,5,7], pk: 210, nome: "P5#=2310" },
  { base: [2,3,5,7,11], pk: 2310, nome: "P6#=30030" },
];

for (const dom of dominios) {
  const basePrimos = dom.base;
  const primorial = dom.pk * primos[basePrimos.length]; // P_{k+1}#
  const raiz = Math.floor(Math.sqrt(primorial));
  
  // Gerar vazio
  const vazio = [];
  for (let n = 2; n < primorial; n++) {
    let coprimo = true;
    for (const p of basePrimos) { if (n % p === 0) { coprimo = false; break; } }
    if (coprimo) vazio.push(n);
  }
  
  // Aplicar cascata: eliminar compostos com fatores P_{k+1}, P_{k+2}, ...
  let candidatos = [...vazio];
  const intrusos = primos.filter(p => p > basePrimos[basePrimos.length - 1] && p <= raiz);
  let niveisUsados = 0;
  
  for (const intruso of intrusos) {
    const antes = candidatos.length;
    candidatos = candidatos.filter(c => c % intruso !== 0);
    niveisUsados++;
  }
  
  // Verificar: os sobreviventes são TODOS primos?
  const todosPrimos = candidatos.every(c => isPrime(c));
  const falsosPositivos = candidatos.filter(c => !isPrime(c));
  const primosReais = gerarPrimosAte(primorial - 1).filter(p => {
    let coprimo = true;
    for (const bp of basePrimos) { if (p % bp === 0) { coprimo = false; break; } }
    return coprimo;
  });
  const primosPerdidos = primosReais.filter(p => !candidatos.includes(p));
  
  const status = todosPrimos && primosPerdidos.length === 0 ? '✅ PERFEITO' : '❌ FALHA';
  
  console.log(`  ${dom.nome} (domínio = ${primorial})`);
  console.log(`    Vazio: ${vazio.length} │ Intrusos: ${intrusos.length} │ Níveis: ${niveisUsados}`);
  console.log(`    Após cascata: ${candidatos.length} sobreviventes`);
  console.log(`    Primos reais no vazio: ${primosReais.length}`);
  console.log(`    Compostos entre sobreviventes: ${falsosPositivos.length}`);
  console.log(`    Primos perdidos: ${primosPerdidos.length}`);
  console.log(`    ${status}`);
  console.log();
}

// ═══════════════════════════════════════════════════════════════════
// PARTE 2: ANÁLISE ASSINTÓTICA
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  ANÁLISE ASSINTÓTICA                                               ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();

console.log(`  O método tem 3 custos:`);
console.log();
console.log(`  1. GERAR o vazio de P_k#`);
console.log(`  2. ELIMINAR compostos em cada nível da cascata`);
console.log(`  3. ARMAZENAR os candidatos`);
console.log();

// Calcular custos para cada domínio
console.log(`  ┌──────────┬──────────┬─────────┬───────────┬──────────┬──────────────────────────┐`);
console.log(`  │ Domínio  │ Tam. N   │ Vazio   │ Intrusos  │ Cascata  │ Trabalho total           │`);
console.log(`  │          │          │ φ(P#)   │ π(√N)-k   │ (níveis) │ (operações de ÷)         │`);
console.log(`  ├──────────┼──────────┼─────────┼───────────┼──────────┼──────────────────────────┤`);

let primorial = 1;
const primosBase = [2, 3, 5, 7, 11, 13, 17, 19];

for (let k = 1; k <= 7; k++) {
  primorial *= primosBase[k - 1];
  const N = primorial * primosBase[k]; // P_{k+1}# = domínio
  const raizN = Math.floor(Math.sqrt(N));
  
  // φ(P#)/P# = ∏(1 - 1/p)
  let fracVazio = 1;
  for (let i = 0; i < k; i++) fracVazio *= (1 - 1/primosBase[i]);
  const tamVazio = Math.round(N * fracVazio);
  
  // Intrusos: primos de P_{k+1} até √N
  const intrusos = primos.filter(p => p > primosBase[k-1] && p <= raizN);
  const numIntrusos = intrusos.length;
  
  // Trabalho: para cada intruso p, eliminar N/p candidatos (aproximadamente)
  // Mas trabalhamos sobre o VAZIO, não sobre N inteiro
  // Trabalho = φ(P#) × Σ(1/p) para p de P_{k+1} a √N
  let somaInversos = 0;
  for (const p of intrusos) somaInversos += 1/p;
  const trabalho = Math.round(tamVazio * somaInversos);
  
  // Para comparação: Eratóstenes sobre N
  // Trabalho_Erat = N × Σ(1/p) para p de 2 a √N  ≈ N × ln(ln(√N))
  let somaErat = 0;
  for (const p of primos.filter(p => p <= raizN)) somaErat += 1/p;
  const trabalhoErat = Math.round(N * somaErat);
  
  const razao = (trabalhoErat / Math.max(trabalho, 1)).toFixed(1);
  
  console.log(`  │ P${k+1}#`.padEnd(11) + `│ ${String(N).padEnd(9)}│ ${String(tamVazio).padEnd(8)}│ ${String(numIntrusos).padEnd(10)}│ ${String(numIntrusos).padEnd(9)}│ ${String(trabalho).padEnd(10)} (Erat: ${trabalhoErat})`.padEnd(27) + `│`);
}
console.log(`  └──────────┴──────────┴─────────┴───────────┴──────────┴──────────────────────────┘`);
console.log();

// ═══════════════════════════════════════════════════════════════════
// PARTE 3: COMPARAÇÃO FORMAL COM ERATÓSTENES
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  COMPARAÇÃO FORMAL COM ERATÓSTENES                                ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();

console.log(`  Eratóstenes clássico para N números:`);
console.log(`    Trabalho = Σ(N/p) para p primo ≤ √N`);
console.log(`             = N × Σ(1/p) para p ≤ √N`);
console.log(`             ≈ N × ln(ln(√N))`);
console.log(`             = O(N log log N)`);
console.log();
console.log(`  Cascata primorial para domínio P_{k+1}#:`);
console.log(`    Candidatos = φ(P_k#) = P_{k+1}# × ∏(1 - 1/p) para p ≤ P_k`);
console.log(`    Trabalho   = φ(P_k#) × Σ(1/p) para P_{k+1} ≤ p ≤ √P_{k+1}#`);
console.log();

// Calcular a vantagem assintótica
console.log(`  ┌────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ A vantagem da cascata:                                            │`);
console.log(`  │                                                                    │`);
console.log(`  │ Eratóstenes: trata TODOS os N números                             │`);
console.log(`  │ Cascata:     trata apenas φ(P_k#) ≈ N × e^(-γ)/ln(P_k) números   │`);
console.log(`  │                                                                    │`);
console.log(`  │ Fator de redução: ln(P_k) / e^(-γ) ≈ ln(P_k) × 1.781            │`);
console.log(`  └────────────────────────────────────────────────────────────────────┘`);
console.log();

// Tabela de fatores
console.log(`  Fator de redução (N/vazio) por nível:`);
console.log();
primorial = 1;
for (let k = 1; k <= 7; k++) {
  primorial *= primosBase[k - 1];
  const N = primorial * primosBase[k];
  let fracVazio = 1;
  for (let i = 0; i < k; i++) fracVazio *= (1 - 1/primosBase[i]);
  const fator = (1 / fracVazio).toFixed(2);
  const mertens = (Math.exp(EULER_GAMMA) * Math.log(primosBase[k-1])).toFixed(2);
  console.log(`    P${k+1}#=${String(N).padEnd(10)} N/φ = ${fator.padEnd(7)} (Mertens prediz: ${mertens})`);
}
console.log();

// ═══════════════════════════════════════════════════════════════════
// PARTE 4: O VEREDITO
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  O VEREDITO                                                        ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();
console.log(`  ┌────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ COMPLEXIDADE:                                                      │`);
console.log(`  │                                                                    │`);
console.log(`  │   Eratóstenes:        O(N log log N)                              │`);
console.log(`  │   Cascata primorial:   O(N log log N / log P_k)                   │`);
console.log(`  │                                                                    │`);
console.log(`  │   São da MESMA classe assintótica: O(N log log N)                 │`);
console.log(`  │   A cascata ganha um fator constante de ln(P_k)/e^(-γ),           │`);
console.log(`  │   que é o fator de pré-filtragem da roda (wheel sieve).           │`);
console.log(`  │                                                                    │`);
console.log(`  │ O QUE ISSO SIGNIFICA:                                              │`);
console.log(`  │                                                                    │`);
console.log(`  │   A cascata da árvore NÃO é mais rápida que Eratóstenes           │`);
console.log(`  │   assintoticamente. Ela É Eratóstenes, re-derivado da estrutura   │`);
console.log(`  │   modular primorial.                                               │`);
console.log(`  │                                                                    │`);
console.log(`  │   Mas ela revela algo que Eratóstenes esconde:                    │`);
console.log(`  │   ────────────────────────────────────────────────                 │`);
console.log(`  │   A eliminação de compostos NÃO É UMA AÇÃO.                       │`);
console.log(`  │   É uma CONSEQUÊNCIA ESTRUTURAL da aritmética modular.            │`);
console.log(`  │   Os compostos não precisam ser "riscados" — eles são             │`);
console.log(`  │   IMPOSSÍVEIS de criar porque seus spokes são algebricamente      │`);
console.log(`  │   mortos.                                                          │`);
console.log(`  │                                                                    │`);
console.log(`  │   Eratóstenes pergunta: "este número é divisível por p?"          │`);
console.log(`  │   A cascata responde:   "a classe inteira é divisível por p,      │`);
console.log(`  │                          então nenhum primo pode existir aqui."    │`);
console.log(`  │                                                                    │`);
console.log(`  │   É a mesma operação, mas vista de cima:                          │`);
console.log(`  │   individual → coletiva.                                           │`);
console.log(`  └────────────────────────────────────────────────────────────────────┘`);
console.log();

// Benchmark rápido
console.log(`  Benchmark prático (cronometrado):`);
console.log();

const N_bench = 30030; // P6#

// Eratóstenes clássico
const t0_erat = performance.now();
for (let iter = 0; iter < 100; iter++) {
  const sieve = new Uint8Array(N_bench + 1);
  sieve[0] = sieve[1] = 1;
  for (let i = 2; i * i <= N_bench; i++) {
    if (!sieve[i]) for (let j = i * i; j <= N_bench; j += i) sieve[j] = 1;
  }
  let count = 0;
  for (let i = 2; i <= N_bench; i++) if (!sieve[i]) count++;
}
const t1_erat = performance.now();

// Cascata primorial (roda base-30)
const t0_casc = performance.now();
for (let iter = 0; iter < 100; iter++) {
  // Gerar vazio base-30
  const vazio = [];
  for (let n = 2; n < N_bench; n++) {
    if (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0) vazio.push(n);
  }
  // Cascata: eliminar compostos com fatores 7, 11, ..., até √30030 ≈ 173
  let cands = vazio;
  const assassinos = primos.filter(p => p >= 7 && p * p <= N_bench);
  for (const p of assassinos) {
    cands = cands.filter(c => c % p !== 0);
  }
}
const t1_casc = performance.now();

// Cascata otimizada (roda + set)
const t0_opt = performance.now();
for (let iter = 0; iter < 100; iter++) {
  // Gerar vazio como bitset
  const bits = new Uint8Array(N_bench + 1);
  // Marcar não-coprimos
  for (let p of [2,3,5]) {
    for (let j = p; j <= N_bench; j += p) bits[j] = 1;
  }
  // Crivo sobre o vazio
  const assassinos = primos.filter(p => p >= 7 && p * p <= N_bench);
  for (const p of assassinos) {
    for (let j = p * p; j <= N_bench; j += p) bits[j] = 1;
  }
  let count = 0;
  for (let i = 2; i <= N_bench; i++) if (!bits[i]) count++;
}
const t1_opt = performance.now();

console.log(`    N = ${N_bench} (P6#), 100 iterações cada:`);
console.log(`    Eratóstenes clássico:     ${(t1_erat - t0_erat).toFixed(1)} ms`);
console.log(`    Cascata (array filter):   ${(t1_casc - t0_casc).toFixed(1)} ms`);
console.log(`    Cascata (bitset, wheel):  ${(t1_opt - t0_opt).toFixed(1)} ms`);
console.log();
console.log(`    A cascata-bitset É o wheel sieve — a formulação mais eficiente`);
console.log(`    do Crivo de Eratóstenes já conhecida (usada pelo primesieve).`);
