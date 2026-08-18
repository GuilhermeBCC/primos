// Análise dos compostos na Árvore até o primorial 2310
// Usa X grande o suficiente para popular todos os spokes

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

function fatoracaoStr(n) {
  const f = fatorar(n);
  if (f.length === 1) return `${f[0]} (primo)`;
  // Agrupar fatores iguais
  const contagem = {};
  f.forEach(p => contagem[p] = (contagem[p] || 0) + 1);
  return Object.entries(contagem).map(([p, e]) => e > 1 ? `${p}^${e}` : p).join(' × ');
}

// X grande para popular os spokes até 2310
const X = 50000;
const Y = 50;

const listaPrimos = gerarPrimosAte(X);
const primosParaBases = gerarPrimosAte(Y);

const bases = [];
let currentPrimorial = 1n;
primosParaBases.forEach((p, idx) => {
  currentPrimorial *= BigInt(p);
  bases.push({ label: `Base ${currentPrimorial}`, val: currentPrimorial });
});

// Construir a árvore
const refPrimos = new Set(listaPrimos.map(p => p.toString()));
const ady = {};
const parentMap = new Map();
const nodeBaseMap = new Map();
const processados = new Set();
const fila = [];

for (const pNum of listaPrimos) {
  if (pNum > 3) fila.push(BigInt(pNum));
}

while (fila.length > 0) {
  const pBig = fila.pop();
  const pKey = pBig.toString();
  if (processados.has(pKey)) continue;
  processados.add(pKey);

  const b = bases.findIndex(base => pBig < base.val);
  const bIdx = (b === -1 ? bases.length : b) - 1;
  if (bIdx < 0) continue;

  const bVal = bases[bIdx].val;
  const parent = pBig % bVal;
  const parentKey = parent.toString();

  parentMap.set(pKey, parentKey);

  const nextPrimorial = b < bases.length ? Number(bases[b].val) : 0;
  if (nextPrimorial > 0) {
    nodeBaseMap.set(pKey, { base: nextPrimorial, remainder: Number(pBig) % nextPrimorial });
  }

  if (!ady[parentKey]) ady[parentKey] = [];
  if (!ady[parentKey].includes(pKey)) ady[parentKey].push(pKey);

  if (parent > 3n && !processados.has(parentKey)) {
    fila.push(parent);
  }
}

// Coletar todos os nós
const todosNos = new Set();
for (const [k] of parentMap) todosNos.add(k);
for (const k of Object.keys(ady)) todosNos.add(k);

// Filtrar compostos com valor ≤ 2310
const nosCompostos = [];
for (const nodeKey of todosNos) {
  const val = Number(nodeKey);
  if (val <= 1 || val > 2310) continue;
  if (!isPrime(val)) nosCompostos.push(val);
}
nosCompostos.sort((a, b) => a - b);

// ─── Análise por nível ───
const niveisPrimorial = [
  { nome: "Base 6 (2–5)", min: 2, max: 5, primorial: 6 },
  { nome: "Base 30 (6–29)", min: 6, max: 29, primorial: 30 },
  { nome: "Base 210 (30–209)", min: 30, max: 209, primorial: 210 },
  { nome: "Base 2310 (210–2309)", min: 210, max: 2309, primorial: 2310 },
];

console.log(`╔══════════════════════════════════════════════════════════════╗`);
console.log(`║  ANÁLISE DOS COMPOSTOS NA ÁRVORE ATÉ 2310                  ║`);
console.log(`║  X = ${X} (primos usados para popular spokes)            ║`);
console.log(`║  Primos encontrados: ${listaPrimos.length}                              ║`);
console.log(`╚══════════════════════════════════════════════════════════════╝`);
console.log();

// Análise por nível
for (const nivel of niveisPrimorial) {
  const compostosDeste = nosCompostos.filter(c => c >= nivel.min && c <= nivel.max);
  const nosDeste = [...todosNos].map(Number).filter(n => n >= nivel.min && n <= nivel.max);
  const primosDeste = nosDeste.filter(n => isPrime(n));
  
  // Contar lixo total possível no vazio deste nível
  const lixoTotal = [];
  const primeBase = [];
  if (nivel.primorial <= 30) {
    const basePrimes = nivel.primorial === 6 ? [2,3] : nivel.primorial === 30 ? [2,3,5] : [2];
    for (let n = nivel.min; n <= nivel.max; n++) {
      let coprimo = true;
      for (const p of basePrimes) { if (n % p === 0) { coprimo = false; break; } }
      if (coprimo && !isPrime(n) && n > 1) lixoTotal.push(n);
    }
  } else {
    // Para base 210 e 2310, verificar coprimalidade com todos os primos da base
    const basePrimes = nivel.primorial === 210 ? [2,3,5] : [2,3,5,7];
    for (let n = nivel.min; n <= nivel.max; n++) {
      let coprimo = true;
      for (const p of basePrimes) { if (n % p === 0) { coprimo = false; break; } }
      if (coprimo && !isPrime(n) && n > 1) lixoTotal.push(n);
    }
  }
  
  if (compostosDeste.length === 0 && lixoTotal.length === 0) continue;
  
  console.log(`┌──────────────────────────────────────────────────────────────┐`);
  console.log(`│  ${nivel.nome.padEnd(58)}│`);
  console.log(`├──────────────────────────────────────────────────────────────┤`);
  console.log(`│  Nós na árvore: ${nosDeste.length}, Primos: ${primosDeste.length}, Compostos: ${compostosDeste.length}`.padEnd(63) + `│`);
  console.log(`│  Lixo total possível no vazio: ${lixoTotal.length}`.padEnd(63) + `│`);
  if (lixoTotal.length > 0) {
    const taxa = ((1 - compostosDeste.length / lixoTotal.length) * 100).toFixed(1);
    console.log(`│  Filtragem da árvore: ${taxa}% eliminado`.padEnd(63) + `│`);
  }
  console.log(`└──────────────────────────────────────────────────────────────┘`);
  
  if (compostosDeste.length > 0) {
    console.log();
    for (const c of compostosDeste) {
      const fat = fatorar(c);
      const numFatores = fat.length;
      const tipo = numFatores === 2 ? "semi-primo" : numFatores === 3 ? "TRI-PRIMO" : `${numFatores}-primo`;
      const parentKey = parentMap.get(c.toString());
      const filhos = (ady[c.toString()] || []).map(Number).sort((a,b) => a-b);
      const filhosPrimos = filhos.filter(f => isPrime(f));
      const filhosComp = filhos.filter(f => !isPrime(f) && f > 1);
      
      // Verificar se o spoke está vivo
      const spokeBase = [2, 6, 30, 210, 2310, 30030].find(p => p > c) || "?";
      const spokeGCD = typeof spokeBase === 'number' ? gcd(spokeBase, c) : 1;
      const spokeMorto = spokeGCD > 1;
      
      // Menor primo no spoke
      let menorPrimoSpoke = null;
      if (typeof spokeBase === 'number') {
        for (let n = 0; n <= 100; n++) {
          const candidato = spokeBase * n + c;
          if (isPrime(candidato)) { menorPrimoSpoke = candidato; break; }
        }
      }
      
      const tag = `[${tipo}]`;
      console.log(`  ${c} = ${fatoracaoStr(c)}  ${tag}`);
      console.log(`    Pai: ${parentKey || '?'} │ Spoke: ${spokeBase}n + ${c % spokeBase}`);
      console.log(`    Filhos primos: ${filhosPrimos.length} ${filhosPrimos.length <= 8 ? '[' + filhosPrimos.join(', ') + ']' : '[' + filhosPrimos.slice(0,5).join(', ') + ', ...]'}`);
      if (filhosComp.length > 0) console.log(`    Filhos compostos: [${filhosComp.join(', ')}]`);
      if (menorPrimoSpoke) console.log(`    Menor primo no spoke: ${menorPrimoSpoke}`);
      console.log();
    }
  }
  console.log();
}

function gcd(a, b) { while(b) { [a,b] = [b, a%b]; } return a; }

// ─── Análise de padrões ───
console.log(`╔══════════════════════════════════════════════════════════════╗`);
console.log(`║  ANÁLISE DE PADRÕES                                        ║`);
console.log(`╚══════════════════════════════════════════════════════════════╝`);
console.log();

// Classificar por tipo
const semiPrimos = nosCompostos.filter(c => fatorar(c).length === 2);
const triPrimos = nosCompostos.filter(c => fatorar(c).length === 3);
const maisPrimos = nosCompostos.filter(c => fatorar(c).length >= 4);

console.log(`  Total de compostos na árvore (≤ 2310): ${nosCompostos.length}`);
console.log(`    Semi-primos (p×q):    ${semiPrimos.length}`);
console.log(`    Tri-primos (p×q×r):   ${triPrimos.length}${triPrimos.length > 0 ? ' ← ' + triPrimos.map(c => `${c}=${fatoracaoStr(c)}`).join(', ') : ''}`);
console.log(`    4+ fatores:           ${maisPrimos.length}${maisPrimos.length > 0 ? ' ← ' + maisPrimos.map(c => `${c}=${fatoracaoStr(c)}`).join(', ') : ''}`);
console.log();

// Fatores primos usados
const fatoresUsados = {};
for (const c of nosCompostos) {
  for (const f of new Set(fatorar(c))) {
    fatoresUsados[f] = (fatoresUsados[f] || 0) + 1;
  }
}
console.log(`  Fatores primos presentes nos compostos:`);
for (const [fator, count] of Object.entries(fatoresUsados).sort((a, b) => Number(a[0]) - Number(b[0]))) {
  const pct = (count / nosCompostos.length * 100).toFixed(1);
  const barra = '█'.repeat(Math.round(count / nosCompostos.length * 30));
  console.log(`    ${fator.padStart(3)}: ${count.toString().padStart(3)} compostos (${pct.padStart(5)}%) ${barra}`);
}
console.log();

// Folhas vs internos
const folhas = nosCompostos.filter(c => !ady[c.toString()] || ady[c.toString()].length === 0);
const internos = nosCompostos.filter(c => ady[c.toString()] && ady[c.toString()].length > 0);
console.log(`  Topologia:`);
console.log(`    Compostos FOLHA (sem filhos):  ${folhas.length}${folhas.length > 0 ? ' → [' + folhas.join(', ') + ']' : ''}`);
console.log(`    Compostos INTERNOS (com filhos): ${internos.length}`);
console.log();

// ─── Análise: quais fatores matam spokes? ───
console.log(`╔══════════════════════════════════════════════════════════════╗`);
console.log(`║  ANÁLISE: POR QUE COMPOSTOS DESAPARECEM?                   ║`);
console.log(`╚══════════════════════════════════════════════════════════════╝`);
console.log();

// Para o nível Base 210 (nós 30-209), compostos ausentes
const compostosBase210 = nosCompostos.filter(c => c >= 30 && c < 210);
const lixoBase210Total = [];
for (let n = 30; n < 210; n++) {
  if (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0 && !isPrime(n)) lixoBase210Total.push(n);
}
const ausentesBase210 = lixoBase210Total.filter(c => !compostosBase210.includes(c));

console.log(`  Nível Base 210 (30–209): ${ausentesBase210.length} compostos AUSENTES de ${lixoBase210Total.length}`);
const fatorAusente210 = {};
for (const c of ausentesBase210) {
  for (const f of new Set(fatorar(c))) fatorAusente210[f] = (fatorAusente210[f] || 0) + 1;
}
console.log(`  Fator dominante nos ausentes: ${Object.entries(fatorAusente210).sort((a,b)=>b[1]-a[1]).map(([f,c])=>`${f}(${c}×)`).join(', ')}`);
console.log(`  Motivo: 7 divide 210 → spokes com fator 7 são mortos`);
console.log();

// Para o nível Base 2310 (nós 210-2309)
const compostosBase2310 = nosCompostos.filter(c => c >= 210 && c < 2310);
const lixoBase2310Total = [];
for (let n = 210; n < 2310; n++) {
  if (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0 && n % 7 !== 0 && !isPrime(n)) lixoBase2310Total.push(n);
}
const ausentesBase2310 = lixoBase2310Total.filter(c => !compostosBase2310.includes(c));
const presentesBase2310 = lixoBase2310Total.filter(c => compostosBase2310.includes(c));

console.log(`  Nível Base 2310 (210–2309): ${compostosBase2310.length} presentes, ${ausentesBase2310.length} ausentes de ${lixoBase2310Total.length}`);

// Verificar se ausentes têm fator 11
const comFator11 = ausentesBase2310.filter(c => c % 11 === 0);
const semFator11 = ausentesBase2310.filter(c => c % 11 !== 0);
console.log(`  Ausentes com fator 11: ${comFator11.length}`);
console.log(`  Ausentes SEM fator 11: ${semFator11.length}${semFator11.length > 0 ? ' ← [' + semFator11.slice(0, 15).join(', ') + (semFator11.length > 15 ? '...' : '') + ']' : ''}`);
if (semFator11.length > 0) {
  console.log(`  Motivo dos sem-fator-11 estarem ausentes: spoke não contém primo ≤ ${X}`);
  // Verificar: são spokes com poucos primos?
  let verificados = 0;
  for (const c of semFator11.slice(0, 5)) {
    // Buscar menor primo no spoke 2310n + c
    let menorP = null;
    for (let n = 0; n * 2310 + c <= X + 50000; n++) {
      const cand = n * 2310 + c;
      if (isPrime(cand)) { menorP = cand; break; }
    }
    console.log(`    ${c} = ${fatoracaoStr(c)}: menor primo no spoke = ${menorP || '> ' + (X + 50000)}`);
    verificados++;
  }
}
console.log(`  Motivo principal: 11 divide 2310 → spokes com fator 11 mortos`);
console.log();

// ─── Resumo final ───
console.log(`╔══════════════════════════════════════════════════════════════╗`);
console.log(`║  RESUMO FINAL                                              ║`);
console.log(`╚══════════════════════════════════════════════════════════════╝`);
console.log();

const totalLixoVazio = lixoBase210Total.length + lixoBase2310Total.length;
console.log(`  Lixo total no vazio (30–2309):  ${totalLixoVazio}`);
console.log(`  Lixo na árvore:                 ${nosCompostos.filter(c => c >= 30).length}`);
console.log(`  Filtragem:                      ${((1 - nosCompostos.filter(c => c >= 30).length / totalLixoVazio) * 100).toFixed(1)}%`);
console.log();

const totalNosPrimos = [...todosNos].map(Number).filter(n => n > 1 && n <= 2310 && isPrime(n)).length;
console.log(`  Primos na árvore (≤ 2310):      ${totalNosPrimos}`);
console.log(`  Compostos na árvore (≤ 2310):   ${nosCompostos.length}`);
console.log(`  Ratio primos/compostos:          ${(totalNosPrimos / Math.max(nosCompostos.length, 1)).toFixed(1)} : 1`);
