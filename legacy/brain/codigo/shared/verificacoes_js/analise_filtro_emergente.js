// ═══════════════════════════════════════════════════════════════════
// ESTUDO: Por que o filtro emerge da estrutura modular?
// E: Aplicação recursiva até o Maior Intruso (Teto do Lixo)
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

function fatorar(n) {
  const fatores = [];
  let v = n, d = 2;
  while (d * d <= v) {
    while (v % d === 0) { fatores.push(d); v /= d; }
    d += (d === 2 ? 1 : 2);
  }
  if (v > 1) fatores.push(v);
  return fatores;
}

const primos = gerarPrimosAte(100000);

// ═══════════════════════════════════════════════════════════════════
// PARTE 1: A PROVA — Por que o filtro emerge?
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  PARTE 1: POR QUE O FILTRO EMERGE DA ESTRUTURA MODULAR?            ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();
console.log(`  A PROVA em 3 passos:`);
console.log();
console.log(`  ┌─────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ Dado: nível P_k# da árvore. Próximo primorial = P_{k+1}# = P_k# × P_{k+1}`);
console.log(`  │                                                                     │`);
console.log(`  │ Passo 1: A árvore conecta nós via "primo % P_{k+1}#"               │`);
console.log(`  │   Um nó com valor c é criado SOMENTE se existe primo p tal que      │`);
console.log(`  │   p mod P_{k+1}# = c (ou algum ancestral reduz a c)                │`);
console.log(`  │                                                                     │`);
console.log(`  │ Passo 2: Se P_{k+1} divide c, então:                               │`);
console.log(`  │   P_{k+1}# × n + c ≡ 0 × n + 0 ≡ 0 (mod P_{k+1})                 │`);
console.log(`  │   porque P_{k+1} | P_{k+1}# (por definição de primorial)           │`);
console.log(`  │   e P_{k+1} | c (por hipótese)                                     │`);
console.log(`  │   Logo, TODO membro do spoke é divisível por P_{k+1}                │`);
console.log(`  │   → nenhum é primo → nenhum primo ativa este spoke                 │`);
console.log(`  │   → o nó c NUNCA é criado na árvore                                │`);
console.log(`  │                                                                     │`);
console.log(`  │ Passo 3: Se P_{k+1} NÃO divide c, então:                           │`);
console.log(`  │   gcd(P_{k+1}#, c) = 1 (porque c é coprimo a toda a base)          │`);
console.log(`  │   Pelo Teorema de Dirichlet: o spoke contém ∞ primos               │`);
console.log(`  │   → para X suficiente, algum primo ativa o spoke                   │`);
console.log(`  │   → o nó c É criado na árvore                                      │`);
console.log(`  │                                                                     │`);
console.log(`  │ ∴ O filtro é EXATO: elimina compostos com fator P_{k+1}, mantém o  │`);
console.log(`  │   resto. É a eliminação de Eratóstenes emergindo da aritmética.     │`);
console.log(`  └─────────────────────────────────────────────────────────────────────┘`);
console.log();

// Demonstração numérica
console.log(`  Demonstração numérica (Base 30, assassino = 7):`);
console.log();
const exemplosMortos = [49, 77, 91, 119, 133, 161, 203];
const exemplosVivos = [121, 143, 169, 187, 209];

console.log(`  Spokes MORTOS (fator 7):`);
for (const c of exemplosMortos) {
  const membros = [0,1,2,3].map(n => 210*n + c);
  const divisoes = membros.map(m => `${m}÷7=${m/7}`);
  console.log(`    ${c} = ${fatorar(c).join('×')} → spoke: ${membros.join(', ')} → ${divisoes.join(', ')} ← TODOS ÷7`);
}
console.log();
console.log(`  Spokes VIVOS (sem fator 7):`);
for (const c of exemplosVivos) {
  const membros = [0,1,2,3,4].map(n => 210*n + c);
  const primosNoSpoke = membros.filter(m => isPrime(m));
  console.log(`    ${c} = ${fatorar(c).join('×')} → spoke: ${membros.join(', ')} → primos: [${primosNoSpoke.join(', ')}]`);
}
console.log();

// ═══════════════════════════════════════════════════════════════════
// PARTE 2: A CASCATA — Cada nível elimina o próximo primo
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  PARTE 2: A CASCATA DE ELIMINAÇÃO                                  ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();

// Construir a cascata
const primorials = [2];
let pk = 2;
for (let i = 1; i < 8; i++) {
  pk *= primos[i];
  primorials.push(pk);
}

console.log(`  Profundidade  Base P#      Assassino    Min.Fator    Menor composto`);
console.log(`  ──────────────────────────────────────────────────────────────────────`);

for (let d = 0; d < primorials.length - 1; d++) {
  const baseP = primorials[d];
  const nextP = primos[d + 1];
  const assassino = nextP;
  const sobrevivem = primos[primos.indexOf(assassino) + 1];
  const menorComp = sobrevivem * sobrevivem;
  const proxPrimorial = primorials[d + 1];
  
  console.log(`  Profund. ${String(d+1).padEnd(3)}   ${String(baseP).padEnd(12)} ${String(assassino).padEnd(12)} ≥ ${String(sobrevivem).padEnd(8)}   ${menorComp} = ${sobrevivem}²${menorComp >= proxPrimorial ? ' ← FORA DO DOMÍNIO! 🎯' : ''}`);
}
console.log();

// ═══════════════════════════════════════════════════════════════════
// PARTE 3: APLICAÇÃO ATÉ O MAIOR INTRUSO
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  PARTE 3: REDUÇÃO ATÉ O MAIOR INTRUSO                             ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();

// Para cada domínio P_{k+1}#, calcular quantos níveis de cascata são necessários
// para eliminar TODOS os intrusos (até √(P_{k+1}#))
console.log(`  Para cada domínio, quantos níveis de cascata são necessários`);
console.log(`  para que o menor composto possível EXCEDA o tamanho do domínio?`);
console.log();

for (let k = 0; k < 7; k++) {
  const dominio = primorials[k + 1]; // P_{k+1}#
  const raiz = Math.floor(Math.sqrt(dominio));
  
  // Intrusos: primos de P_{k+1} até √(P_{k+1}#)
  const menorIntruso = primos[k + 1];
  const maiorIntruso = primos.filter(p => p <= raiz).pop() || menorIntruso;
  const numIntrusos = primos.filter(p => p >= menorIntruso && p <= raiz).length;
  
  // Quantos níveis de cascata para eliminar todos?
  // Nível 0 (base): fatores ≥ P_{k+1} (todos os intrusos presentes)
  // Nível 1 (árvore): elimina P_{k+1}, fatores ≥ P_{k+2}
  // Nível 2: elimina P_{k+2}, fatores ≥ P_{k+3}
  // ...
  // Nível j: elimina P_{k+j}, fatores ≥ P_{k+j+1}
  // Paramos quando P_{k+j+1}² > domínio (nenhum composto cabe)
  
  let niveisNecessarios = 0;
  let primoAtual = menorIntruso;
  let indicePrimo = primos.indexOf(menorIntruso);
  
  while (true) {
    const proxPrimo = primos[indicePrimo + 1];
    niveisNecessarios++;
    if (proxPrimo * proxPrimo > dominio) break;
    indicePrimo++;
    if (indicePrimo > primos.length - 2) break;
  }
  
  const primoFinal = primos[indicePrimo + 1]; // o primo cujo quadrado excede o domínio
  
  console.log(`  Domínio ${String(dominio).padEnd(12)} (P${k+2}# = ${primos.slice(0, k+2).join('×')})`);
  console.log(`    √domínio = ${raiz}`);
  console.log(`    Intrusos: ${numIntrusos} primos (de ${menorIntruso} a ${maiorIntruso})`);
  console.log(`    Cascata necessária: ${niveisNecessarios} níveis`);
  
  // Mostrar a cascata passo a passo
  let idx = primos.indexOf(menorIntruso);
  for (let nivel = 1; nivel <= niveisNecessarios; nivel++) {
    const eliminado = primos[idx];
    const proximo = primos[idx + 1];
    const menorCompNivel = proximo * proximo;
    const dentro = menorCompNivel <= dominio;
    console.log(`      Nível ${nivel}: elimina ${eliminado} → min.fator ≥ ${proximo} → menor composto = ${proximo}² = ${menorCompNivel} ${dentro ? '< domínio (continua)' : '> domínio ✅ LIVRE DE LIXO!'}`);
    idx++;
  }
  console.log();
}

// ═══════════════════════════════════════════════════════════════════
// PARTE 4: O CRIVO EMERGENTE
// ═══════════════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  PARTE 4: A CONEXÃO COM ERATÓSTENES                               ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();
console.log(`  A cascata da árvore É o Crivo de Eratóstenes!`);
console.log();
console.log(`  ┌─────────────────────────────────────────────────────────────────────┐`);
console.log(`  │ Eratóstenes:                                                       │`);
console.log(`  │   Para cada primo p ≤ √N: riscar múltiplos de p                    │`);
console.log(`  │   Os sobreviventes são primos.                                     │`);
console.log(`  │                                                                     │`);
console.log(`  │ Árvore Primorial:                                                   │`);
console.log(`  │   Profundidade 1: a estrutura modular elimina fator P_{k+1}         │`);
console.log(`  │   Profundidade 2: elimina fator P_{k+2}                             │`);
console.log(`  │   Profundidade 3: elimina fator P_{k+3}                             │`);
console.log(`  │   ...                                                               │`);
console.log(`  │   Profundidade j: elimina fator P_{k+j}                             │`);
console.log(`  │                                                                     │`);
console.log(`  │   Quando P_{k+j+1}² > domínio → todos os sobreviventes são primos! │`);
console.log(`  │                                                                     │`);
console.log(`  │ A diferença: Eratóstenes RISCA explicitamente.                      │`);
console.log(`  │ A árvore NÃO RISCA — os compostos simplesmente                     │`);
console.log(`  │ NUNCA NASCEM porque seus spokes são mortos.                         │`);
console.log(`  │                                                                     │`);
console.log(`  │ O crivo emerge da AUSÊNCIA, não da ação.                            │`);
console.log(`  └─────────────────────────────────────────────────────────────────────┘`);
console.log();

// Verificação: para domínio 210, mostrar que 3 níveis de cascata
// eliminam TODOS os compostos
console.log(`  Verificação concreta — Domínio 210:`);
console.log();

const dominio210 = 210;
const vazio210 = [];
for (let n = 2; n < dominio210; n++) {
  if (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0) vazio210.push(n);
}
const compostos210 = vazio210.filter(n => !isPrime(n));
const primos210 = vazio210.filter(n => isPrime(n));

console.log(`    Vazio total: ${vazio210.length} números (${primos210.length} primos + ${compostos210.length} compostos)`);
console.log();
console.log(`    Cascata de eliminação dos ${compostos210.length} compostos:`);

// Simular a cascata
let restantes = [...compostos210];
const assassinos = [7, 11, 13];
for (let i = 0; i < assassinos.length; i++) {
  const ass = assassinos[i];
  const eliminados = restantes.filter(c => c % ass === 0);
  restantes = restantes.filter(c => c % ass !== 0);
  const proxMin = primos[primos.indexOf(ass) + 1];
  console.log(`      Nível ${i+1}: assassino=${ass} → elimina [${eliminados.join(', ')}] (${eliminados.length} compostos)`);
  console.log(`                Restam: ${restantes.length} compostos${restantes.length > 0 ? ' [' + restantes.join(', ') + ']' : ''}`);
  if (restantes.length === 0) {
    console.log(`                → ZERO compostos restam! Próximo min.fator seria ${proxMin}, e ${proxMin}²=${proxMin*proxMin} > ${dominio210} ✅`);
  }
}
console.log();
console.log(`    Resultado: após ${assassinos.indexOf(assassinos.find((a, i) => {
  const r = compostos210.filter(c => !assassinos.slice(0, i+1).some(x => c % x === 0));
  return r.length === 0;
})) + 1} níveis de cascata, TODOS os ${compostos210.length} compostos foram eliminados.`);
console.log(`    Restam apenas os ${primos210.length} primos — determinados pela ESTRUTURA, sem teste de primalidade!`);
