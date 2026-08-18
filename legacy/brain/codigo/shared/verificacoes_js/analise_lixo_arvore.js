// Análise dos compostos (lixo) que aparecem na Árvore da Tabela 3
// Simula a construção da árvore e cataloga todos os nós compostos

function gerarPrimosAte(limite) {
  const max = Math.max(2, Math.floor(limite));
  const lista = [];
  for (let n = 2; n <= max; n++) {
    let primo = true;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) { primo = false; break; }
    }
    if (primo) lista.push(n);
  }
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
  if (n <= 1) return [];
  const fatores = [];
  let v = n;
  let d = 2;
  while (d * d <= v) {
    while (v % d === 0) { fatores.push(d); v /= d; }
    d += (d === 2 ? 1 : 2);
  }
  if (v > 1) fatores.push(v);
  return fatores;
}

const X = 1000;
const Y = 50; // bases primoriais até primo 50

const listaPrimos = gerarPrimosAte(X);
const primosParaBases = gerarPrimosAte(Y);

// Construir bases primoriais
const bases = [];
let currentPrimorial = 1n;
primosParaBases.forEach((p, idx) => {
  currentPrimorial *= BigInt(p);
  bases.push({ label: `Base ${currentPrimorial}`, val: currentPrimorial });
});

console.log("=== BASES PRIMORIAIS ===");
bases.forEach(b => console.log(`  ${b.label}`));
console.log();

// Construir a árvore (mesma lógica do app.js)
const refPrimos = new Set(listaPrimos.map(p => p.toString()));
const ady = {};
const parentMap = new Map();
const processados = new Set();
const fila = [];
const nodeInfo = new Map(); // nodeKey -> { base, parentKey, parentVal }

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
  nodeInfo.set(pKey, { base: Number(bVal), parentKey, parentVal: Number(parent) });

  if (!ady[parentKey]) ady[parentKey] = [];
  if (!ady[parentKey].includes(pKey)) ady[parentKey].push(pKey);

  if (parent > 3n && !processados.has(parentKey)) {
    fila.push(parent);
  }
}

// Coletar todos os nós da árvore
const todosNos = new Set();
for (const [nodeKey] of parentMap) todosNos.add(nodeKey);
for (const parentKey of Object.keys(ady)) todosNos.add(parentKey);

// Separar primos e compostos
const nosCompostos = [];
const nosPrimos = [];

for (const nodeKey of todosNos) {
  const val = Number(nodeKey);
  if (val <= 1) continue; // raiz
  if (isPrime(val)) {
    nosPrimos.push(val);
  } else {
    nosCompostos.push(val);
  }
}

nosCompostos.sort((a, b) => a - b);
nosPrimos.sort((a, b) => a - b);

console.log(`=== RESUMO (X = ${X}) ===`);
console.log(`Total de nós na árvore: ${todosNos.size}`);
console.log(`  Primos: ${nosPrimos.length}`);
console.log(`  Compostos (lixo): ${nosCompostos.length}`);
console.log(`  Raízes (0, 1): ${todosNos.has("0") ? 1 : 0} + ${todosNos.has("1") ? 1 : 0}`);
console.log();

// Para comparação: total de lixo no vazio da base 30 até 210
const lixoBase30Total = [];
for (let n = 2; n < 210; n++) {
  if (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0 && !isPrime(n)) {
    lixoBase30Total.push(n);
  }
}
console.log(`=== COMPARAÇÃO COM LIXO TOTAL ===`);
console.log(`Lixo possível no vazio base-30 (< 210): ${lixoBase30Total.length} compostos`);
console.log(`  [${lixoBase30Total.join(', ')}]`);
const lixoArvoreBase30 = nosCompostos.filter(c => c < 210);
console.log(`Lixo que APARECE na árvore (< 210): ${lixoArvoreBase30.length} compostos`);
console.log(`  [${lixoArvoreBase30.join(', ')}]`);
const lixoAusente = lixoBase30Total.filter(c => !lixoArvoreBase30.includes(c));
console.log(`Lixo AUSENTE da árvore: ${lixoAusente.length} compostos`);
console.log(`  [${lixoAusente.join(', ')}]`);
console.log(`Taxa de filtragem: ${((1 - lixoArvoreBase30.length / lixoBase30Total.length) * 100).toFixed(1)}% eliminado`);
console.log();

// Análise detalhada de cada composto na árvore
console.log(`=== ANÁLISE DETALHADA DOS COMPOSTOS NA ÁRVORE ===`);
console.log();

// Agrupar por nível (base usada para conectar ao pai)
const porNivel = {};
for (const c of nosCompostos) {
  const info = nodeInfo.get(c.toString());
  const baseStr = info ? info.base.toString() : "raiz";
  if (!porNivel[baseStr]) porNivel[baseStr] = [];
  porNivel[baseStr].push(c);
}

for (const [base, compostos] of Object.entries(porNivel).sort((a, b) => Number(a[0]) - Number(b[0]))) {
  console.log(`── Base ${base} ──`);
  for (const c of compostos.sort((a, b) => a - b)) {
    const fat = fatorar(c);
    const info = nodeInfo.get(c.toString());
    const filhos = ady[c.toString()] || [];
    const filhosPrimos = filhos.filter(f => refPrimos.has(f)).map(Number).sort((a,b) => a-b);
    const filhosCompostos = filhos.filter(f => !refPrimos.has(f) && f !== "0" && f !== "1").map(Number).sort((a,b) => a-b);
    
    // Quais primos geraram este nó? (primos p onde p % base = c)
    const primosGeradores = listaPrimos.filter(p => p > c && p % Number(base === "raiz" ? 1 : base) === c).slice(0, 5);
    // Qual é a fórmula do spoke?
    const primorials = [2, 6, 30, 210, 2310, 30030];
    const spokeBase = primorials.find(p => p > c) || "?";
    
    console.log(`  ${c} = ${fat.join(' × ')}`);
    console.log(`    Pai: ${info ? info.parentVal : '?'} (via base ${base})`);
    console.log(`    Spoke: ${spokeBase}n + ${c % spokeBase === c ? c : c % spokeBase}`);
    console.log(`    Filhos primos: [${filhosPrimos.join(', ')}]${filhosPrimos.length === 0 ? ' (folha!)' : ''}`);
    if (filhosCompostos.length > 0) console.log(`    Filhos compostos: [${filhosCompostos.join(', ')}]`);
    console.log(`    Gerado por primos: [${primosGeradores.join(', ')}${primosGeradores.length === 5 ? '...' : ''}]`);
    console.log();
  }
}

// Análise de padrões nos compostos
console.log(`=== PADRÕES NOS COMPOSTOS ===`);
console.log();

// Quais fatores primos aparecem?
const fatoresUsados = {};
for (const c of nosCompostos) {
  for (const f of new Set(fatorar(c))) {
    fatoresUsados[f] = (fatoresUsados[f] || 0) + 1;
  }
}
console.log("Fatores primos mais comuns nos compostos da árvore:");
for (const [fator, count] of Object.entries(fatoresUsados).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${fator}: aparece em ${count} compostos (${(count / nosCompostos.length * 100).toFixed(1)}%)`);
}
console.log();

// Quantos são quadrados perfeitos, semi-primos, etc.?
const quadrados = nosCompostos.filter(c => { const s = Math.sqrt(c); return s === Math.floor(s); });
const semiPrimos = nosCompostos.filter(c => fatorar(c).length === 2);
const triPrimos = nosCompostos.filter(c => fatorar(c).length === 3);
const maisFatores = nosCompostos.filter(c => fatorar(c).length >= 4);

console.log("Classificação dos compostos:");
console.log(`  Quadrados perfeitos (p²): ${quadrados.length} → [${quadrados.join(', ')}]`);
console.log(`  Semi-primos (p×q): ${semiPrimos.length}`);
console.log(`  Tri-primos (p×q×r): ${triPrimos.length}`);
console.log(`  4+ fatores: ${maisFatores.length}`);
console.log();

// Compostos que são FOLHAS (sem filhos) vs INTERNOS (com filhos)
const folhas = nosCompostos.filter(c => !ady[c.toString()] || ady[c.toString()].length === 0);
const internos = nosCompostos.filter(c => ady[c.toString()] && ady[c.toString()].length > 0);
console.log("Topologia:");
console.log(`  Compostos FOLHA (sem filhos): ${folhas.length} → [${folhas.join(', ')}]`);
console.log(`  Compostos INTERNOS (com filhos): ${internos.length} → [${internos.join(', ')}]`);
console.log();

// Taxa de lixo por nível
console.log("=== TAXA DE LIXO POR NÍVEL DA ÁRVORE ===");
for (const base of bases) {
  const bVal = Number(base.val);
  const nextBase = bases.find(b => Number(b.val) > bVal);
  if (!nextBase) continue;
  const nextVal = Number(nextBase.val);
  
  // Total de nós neste nível (valores < nextVal que são coprimos à base)
  const nosNesteNivel = [...todosNos].map(Number).filter(n => n >= bVal && n < nextVal);
  const primosNivel = nosNesteNivel.filter(n => isPrime(n));
  const compostosNivel = nosNesteNivel.filter(n => !isPrime(n) && n > 1);
  
  if (nosNesteNivel.length > 0) {
    console.log(`  ${base.label} (nós de ${bVal} a ${nextVal - 1}):`);
    console.log(`    Total nós: ${nosNesteNivel.length}, Primos: ${primosNivel.length}, Compostos: ${compostosNivel.length}`);
    console.log(`    % lixo: ${(compostosNivel.length / nosNesteNivel.length * 100).toFixed(1)}%`);
  }
}

// Comparação geral
console.log();
console.log("=== RESUMO FINAL ===");
const totalVazioAte1000 = [];
for (let n = 2; n <= 1000; n++) {
  if (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0) totalVazioAte1000.push(n);
}
const compostosVazio = totalVazioAte1000.filter(n => !isPrime(n));
console.log(`Compostos no vazio base-30 até ${X}: ${compostosVazio.length}`);
console.log(`Compostos na árvore: ${nosCompostos.length}`);
console.log(`Redução: ${((1 - nosCompostos.length / compostosVazio.length) * 100).toFixed(1)}% menos lixo`);
console.log(`Ratio primos/compostos no vazio: ${(listaPrimos.filter(p=>p>5).length / compostosVazio.length).toFixed(3)}`);
console.log(`Ratio primos/compostos na árvore: ${(nosPrimos.length / Math.max(nosCompostos.length, 1)).toFixed(3)}`);
