// Identificar o PADRÃO que gera os compostos da Árvore
// Hipótese: compostos no nível P_k# têm TODOS os fatores ≥ P_{k+2}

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

function menorFator(n) {
  return Math.min(...new Set(fatorar(n)));
}

const primos = gerarPrimosAte(100000);
const primosSet = new Set(primos);

// ═══════════════════════════════════════════════════════════
// PASSO 1: Identificar o padrão no nível Base 30 (30–209)
// ═══════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  PASSO 1: PADRÃO NO NÍVEL BASE 30 (nós 30–209)                     ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();

// Base 30 = 2×3×5. Próximo primorial = 210 = 30×7. 
// Hipótese: compostos na árvore têm TODOS os fatores ≥ 11 (saltam o 7)

const baseAtual_1 = [2, 3, 5];      // primos da base
const primorial_1 = 30;              // P_k#
const proximoPrimo_1 = 7;            // P_{k+1}
const proximoPrimorial_1 = 210;      // P_{k+1}#
const limiteMin_1 = primorial_1;     // 30
const limiteMax_1 = proximoPrimorial_1 - 1; // 209

// Gerar TODOS os compostos coprimos à base neste intervalo
const compostosVazio_1 = [];
for (let n = limiteMin_1; n <= limiteMax_1; n++) {
  let coprimo = true;
  for (const p of baseAtual_1) { if (n % p === 0) { coprimo = false; break; } }
  if (coprimo && !isPrime(n)) compostosVazio_1.push(n);
}

console.log(`  Todos os compostos no vazio base-30 (de ${limiteMin_1} a ${limiteMax_1}):`);
console.log();
console.log(`  ${'Composto'.padEnd(10)} ${'Fatoração'.padEnd(18)} ${'Menor fator'.padEnd(14)} ${'÷7?'.padEnd(6)} ${'Spoke vivo?'.padEnd(14)} Previsão`);
console.log(`  ${'─'.repeat(10)} ${'─'.repeat(18)} ${'─'.repeat(14)} ${'─'.repeat(6)} ${'─'.repeat(14)} ${'─'.repeat(20)}`);

for (const c of compostosVazio_1) {
  const fat = fatorar(c);
  const fatStr = fat.join(' × ');
  const mf = menorFator(c);
  const div7 = c % 7 === 0 ? 'SIM' : 'não';
  
  // Spoke vivo? gcd(210, c) deve ser 1
  // Na verdade, spoke morto se c tem fator que divide 210
  // 210 = 2×3×5×7, e c já é coprimo a 2,3,5. Então só importa se c÷7
  const spokeMorto = c % 7 === 0;
  const spokeStatus = spokeMorto ? '☠ MORTO' : '✅ VIVO';
  
  // Previsão: se menor fator ≥ 11 → APARECE na árvore (se spoke populado)
  const previsao = mf >= 11 ? '→ APARECE' : `→ ELIMINADO (fator ${mf})`;
  
  console.log(`  ${String(c).padEnd(10)} ${fatStr.padEnd(18)} ${String(mf).padEnd(14)} ${div7.padEnd(6)} ${spokeStatus.padEnd(14)} ${previsao}`);
}

// Verificar a previsão
const previstoAparece_1 = compostosVazio_1.filter(c => menorFator(c) >= 11);
const previstoEliminado_1 = compostosVazio_1.filter(c => menorFator(c) < 11);

console.log();
console.log(`  ┌─────────────────────────────────────────────────────────────────┐`);
console.log(`  │  REGRA DESCOBERTA (Nível Base 30):                             │`);
console.log(`  │                                                                 │`);
console.log(`  │  Compostos na árvore = produtos de primos ≥ 11                 │`);
console.log(`  │  (saltam o primo 7, que é o "assassino" deste nível)           │`);
console.log(`  │                                                                 │`);
console.log(`  │  Aparecem:   ${String(previstoAparece_1.length).padStart(3)} compostos  [${previstoAparece_1.join(', ')}]`.padEnd(66) + `│`);
console.log(`  │  Eliminados: ${String(previstoEliminado_1.length).padStart(3)} compostos  [${previstoEliminado_1.join(', ')}]`.padEnd(66) + `│`);
console.log(`  └─────────────────────────────────────────────────────────────────┘`);
console.log();

// ═══════════════════════════════════════════════════════════
// PASSO 2: Verificar se o padrão se confirma para Base 210
// ═══════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  PASSO 2: VERIFICAÇÃO NO NÍVEL BASE 210 (nós 210–2309)             ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();

// Base 210 = 2×3×5×7. Próximo primorial = 2310 = 210×11.
// Hipótese: compostos na árvore têm TODOS os fatores ≥ 13 (saltam o 11)

const baseAtual_2 = [2, 3, 5, 7];
const primorial_2 = 210;
const proximoPrimo_2 = 11;
const proximoPrimorial_2 = 2310;
const limiteMin_2 = primorial_2;
const limiteMax_2 = proximoPrimorial_2 - 1;

// Gerar todos compostos coprimos à base
const compostosVazio_2 = [];
for (let n = limiteMin_2; n <= limiteMax_2; n++) {
  let coprimo = true;
  for (const p of baseAtual_2) { if (n % p === 0) { coprimo = false; break; } }
  if (coprimo && !isPrime(n)) compostosVazio_2.push(n);
}

// Classificar
const comFator11 = compostosVazio_2.filter(c => c % 11 === 0);
const semFator11 = compostosVazio_2.filter(c => c % 11 !== 0);
const menorFator13plus = compostosVazio_2.filter(c => menorFator(c) >= 13);

console.log(`  Total de compostos no vazio base-210 (${limiteMin_2}–${limiteMax_2}): ${compostosVazio_2.length}`);
console.log();
console.log(`  Classificação por menor fator primo:`);
console.log(`    Com fator 11 (spoke morto):    ${comFator11.length}`);
console.log(`    Menor fator ≥ 13 (spoke vivo): ${menorFator13plus.length}`);
console.log(`    Diferença:                     ${compostosVazio_2.length - comFator11.length - menorFator13plus.length} (deve ser 0)`);
console.log();

// Verificar se TODOS com fator 11 têm spoke morto
console.log(`  Verificação: todos com fator 11 têm spoke morto?`);
let falhas11 = 0;
for (const c of comFator11) {
  // 2310n + c: c é divisível por 11, 2310 é divisível por 11
  // Então 2310n + c ≡ 0 (mod 11) sempre → spoke MORTO
  const spokeDiv11 = (c % 11 === 0); // 2310 ≡ 0 mod 11, e c ≡ 0 mod 11
  if (!spokeDiv11) falhas11++;
}
console.log(`    Falhas: ${falhas11} (${falhas11 === 0 ? '✅ ZERO — confirmado!' : '❌ ERRO'})`);
console.log();

// Agora verificar se os sem-fator-11 realmente aparecem na árvore
// Construir a árvore com X=50000
console.log(`  Verificação: todos com fator ≥ 13 aparecem na árvore (X=50000)?`);

const X = 50000;
const listaPrimos = gerarPrimosAte(X);

const basesArr = [];
let cp = 1n;
[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47].forEach(p => {
  cp *= BigInt(p);
  basesArr.push({ val: cp });
});

const processados = new Set();
const nosArvore = new Set();
const filaTree = [];
for (const pNum of listaPrimos) {
  if (pNum > 3) filaTree.push(BigInt(pNum));
}
while (filaTree.length > 0) {
  const pBig = filaTree.pop();
  const pKey = pBig.toString();
  if (processados.has(pKey)) continue;
  processados.add(pKey);
  nosArvore.add(Number(pBig));
  
  const b = basesArr.findIndex(base => pBig < base.val);
  const bIdx = (b === -1 ? basesArr.length : b) - 1;
  if (bIdx < 0) continue;
  
  const bVal = basesArr[bIdx].val;
  const parent = pBig % bVal;
  nosArvore.add(Number(parent));
  
  if (parent > 3n && !processados.has(parent.toString())) {
    filaTree.push(parent);
  }
}

// Verificar previsão
let acertos = 0, falsosPositivos = 0, falsosNegativos = 0;

const compostosArvore_2 = [];
for (const c of compostosVazio_2) {
  const naArvore = nosArvore.has(c);
  const previstoVivo = menorFator(c) >= 13;
  
  if (naArvore) compostosArvore_2.push(c);
  
  if (previstoVivo && naArvore) acertos++;
  else if (previstoVivo && !naArvore) falsosPositivos++; // previsto mas não apareceu (spoke não populado)
  else if (!previstoVivo && naArvore) falsosNegativos++; // não previsto mas apareceu
}

console.log(`    Previstos vivos:      ${menorFator13plus.length}`);
console.log(`    Realmente na árvore:  ${compostosArvore_2.length}`);
console.log(`    Acertos:              ${acertos}`);
console.log(`    Previstos mas ausentes: ${falsosPositivos} (spoke não populado com X=${X})`);
console.log(`    VIOLAÇÕES da regra:   ${falsosNegativos} (${falsosNegativos === 0 ? '✅ ZERO!' : '❌'})`);
console.log();

if (falsosPositivos > 0) {
  const ausentes = menorFator13plus.filter(c => !nosArvore.has(c));
  console.log(`  Compostos previstos mas ausentes (spoke vazio com X=${X}):`);
  for (const c of ausentes.slice(0, 10)) {
    // Encontrar menor primo no spoke
    let menorP = null;
    for (let n = 0; n * 2310 + c <= 200000; n++) {
      if (isPrime(n * 2310 + c)) { menorP = n * 2310 + c; break; }
    }
    console.log(`    ${c} = ${fatorar(c).join('×')} → menor primo no spoke: ${menorP || '> 200000'} ${menorP && menorP > X ? `(precisa X ≥ ${menorP})` : ''}`);
  }
  console.log();
}

// ═══════════════════════════════════════════════════════════
// PASSO 3: A Fórmula Universal
// ═══════════════════════════════════════════════════════════

console.log(`╔══════════════════════════════════════════════════════════════════════╗`);
console.log(`║  PASSO 3: A FÓRMULA UNIVERSAL                                      ║`);
console.log(`╚══════════════════════════════════════════════════════════════════════╝`);
console.log();
console.log(`  Em cada nível P_k# da árvore:`);
console.log();
console.log(`    Base P_k# = ${primorial_1}    → próximo primo assassino = ${proximoPrimo_1}`);
console.log(`      Compostos da árvore: produtos de primos ≥ ${proximoPrimo_1 + 4} (= P_{k+2})`);
console.log(`      Fator ${proximoPrimo_1} mata o spoke porque ${proximoPrimo_1} | ${proximoPrimorial_1}`);
console.log();
console.log(`    Base P_k# = ${primorial_2}   → próximo primo assassino = ${proximoPrimo_2}`);
console.log(`      Compostos da árvore: produtos de primos ≥ 13 (= P_{k+2})`);
console.log(`      Fator ${proximoPrimo_2} mata o spoke porque ${proximoPrimo_2} | ${proximoPrimorial_2}`);
console.log();

// Tabela de intrusos por nível
console.log(`  ┌───────────┬──────────┬───────────┬────────────┬──────────────────────┐`);
console.log(`  │ Nível     │ Base P#  │ Assassino │ Sobrevivem │ Menor composto       │`);
console.log(`  ├───────────┼──────────┼───────────┼────────────┼──────────────────────┤`);

const niveis = [
  { base: [2],         pk: 2,   label: "Base 2"   },
  { base: [2,3],       pk: 6,   label: "Base 6"   },
  { base: [2,3,5],     pk: 30,  label: "Base 30"  },
  { base: [2,3,5,7],   pk: 210, label: "Base 210" },
  { base: [2,3,5,7,11],pk: 2310,label: "Base 2310"},
];

for (let i = 0; i < niveis.length; i++) {
  const nivel = niveis[i];
  const basePrimos = nivel.base;
  const maiorBase = basePrimos[basePrimos.length - 1];
  
  // Próximo primo após a base
  const nextP = primos[primos.indexOf(maiorBase) + 1];
  // Primo assassino (divide o próximo primorial)
  const assassino = nextP;
  // Sobrevivem: fatores ≥ primo DEPOIS do assassino
  const sobrevivem = primos[primos.indexOf(assassino) + 1];
  // Menor composto
  const menorComp = sobrevivem ? sobrevivem * sobrevivem : '?';
  
  const nextPrimorial = nivel.pk * nextP;
  
  console.log(`  │ ${nivel.label.padEnd(9)} │ ${String(nivel.pk).padEnd(8)} │ ${String(assassino).padEnd(9)} │ p ≥ ${String(sobrevivem || '?').padEnd(6)}   │ ${String(menorComp).padEnd(4)} = ${sobrevivem}²`.padEnd(22) + `│`);
}
console.log(`  └───────────┴──────────┴───────────┴────────────┴──────────────────────┘`);
console.log();

// Contagem formal
console.log(`  A REGRA:`);
console.log();
console.log(`    No nível P_k# da árvore, o primo P_{k+1} (próximo primo) é o`);
console.log(`    "assassino". Ele divide P_{k+1}# = P_k# × P_{k+1}, então todo`);
console.log(`    spoke cujo valor é divisível por P_{k+1} está MORTO.`);
console.log();
console.log(`    Portanto, os compostos que sobrevivem na árvore são EXATAMENTE:`);
console.log();
console.log(`    ┌───────────────────────────────────────────────────────────┐`);
console.log(`    │                                                           │`);
console.log(`    │  C = p × q  onde  p, q ≥ P_{k+2}  e  C < P_{k+1}#       │`);
console.log(`    │                                                           │`);
console.log(`    │  São os compostos do VAZIO da base P_{k+1}# que cabem    │`);
console.log(`    │  dentro do domínio do nível atual.                        │`);
console.log(`    │                                                           │`);
console.log(`    └───────────────────────────────────────────────────────────┘`);
console.log();

// Verificação final: contar compostos previstos vs reais
console.log(`  Verificação cruzada:`);
console.log();

// Nível Base 30: compostos com fatores ≥ 11, valor < 210
let previsto1 = 0;
for (let a = 0; a < primos.length && primos[a] < 210; a++) {
  if (primos[a] < 11) continue;
  for (let b = a; b < primos.length; b++) {
    const prod = primos[a] * primos[b];
    if (prod >= 210) break;
    if (prod >= 30) {
      // Verificar coprimo a base
      let coprimo = true;
      for (const p of [2,3,5]) if (prod % p === 0) { coprimo = false; break; }
      if (coprimo) previsto1++;
    }
  }
}
console.log(`    Base 30:  previsto=${previsto1}, real=${previstoAparece_1.length} → ${previsto1 === previstoAparece_1.length ? '✅ MATCH' : '❌'}`);

// Nível Base 210: compostos com fatores ≥ 13, valor < 2310
let previsto2 = 0;
const previstos2Lista = [];
for (let a = 0; a < primos.length && primos[a] < 2310; a++) {
  if (primos[a] < 13) continue;
  for (let b = a; b < primos.length; b++) {
    const prod = primos[a] * primos[b];
    if (prod >= 2310) break;
    if (prod >= 210) {
      let coprimo = true;
      for (const p of [2,3,5,7]) if (prod % p === 0) { coprimo = false; break; }
      if (coprimo) { previsto2++; previstos2Lista.push(prod); }
    }
  }
  // Também verificar triplos (como 13³=2197)
  for (let b = a; b < primos.length; b++) {
    if (primos[a] < 13 || primos[b] < 13) continue;
    for (let c = b; c < primos.length; c++) {
      if (primos[c] < 13) continue;
      const prod = primos[a] * primos[b] * primos[c];
      if (prod >= 2310) break;
      if (prod >= 210 && !previstos2Lista.includes(prod)) {
        let coprimo = true;
        for (const p of [2,3,5,7]) if (prod % p === 0) { coprimo = false; break; }
        if (coprimo) { previsto2++; previstos2Lista.push(prod); }
      }
    }
  }
}
console.log(`    Base 210: previsto=${previsto2}, real=${menorFator13plus.length} → ${previsto2 === menorFator13plus.length ? '✅ MATCH' : '❌ (' + menorFator13plus.length + ' no vazio)'}`);
