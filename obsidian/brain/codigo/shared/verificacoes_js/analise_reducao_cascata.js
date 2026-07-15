// Análise: ganho acumulado da cascata (cada nível trabalha sobre conjunto menor)
const primos = [];
for (let n = 2; n < 100000; n++) {
  let ok = true;
  for (let i = 2; i*i <= n; i++) if (n%i===0) { ok=false; break; }
  if (ok) primos.push(n);
}

console.log(`╔═══════════════════════════════════════════════════════════════╗`);
console.log(`║  GANHO ACUMULADO DA CASCATA vs ERATÓSTENES                  ║`);
console.log(`╚═══════════════════════════════════════════════════════════════╝\n`);

const basePrimos = [2, 3, 5, 7, 11, 13, 17, 19];
let primorial = 1;

for (let k = 2; k <= 7; k++) {
  primorial = 1;
  for (let i = 0; i < k; i++) primorial *= basePrimos[i];
  const N = primorial * basePrimos[k]; // P_{k+1}#
  const raiz = Math.floor(Math.sqrt(N));
  
  // φ(P_k#) / P_k# = ∏(1-1/p)
  let fracVazio = 1;
  for (let i = 0; i < k; i++) fracVazio *= (1 - 1/basePrimos[i]);
  const tamVazio = Math.round(N * fracVazio);
  
  // Intrusos
  const intrusos = primos.filter(p => p > basePrimos[k-1] && p <= raiz);
  
  // ERATÓSTENES: trabalho = Σ(N/p) para todo primo p ≤ √N
  let trabalhoErat = 0;
  for (const p of primos.filter(p => p <= raiz)) trabalhoErat += Math.floor(N/p);
  
  // CASCATA: cada nível trabalha sobre conjunto que ENCOLHE
  let trabalhoTotal = 0;
  let candidatosAtuais = tamVazio;
  let detalhes = [];
  
  for (let i = 0; i < intrusos.length; i++) {
    const p = intrusos[i];
    const trabalhoNivel = Math.floor(candidatosAtuais / p);
    trabalhoTotal += trabalhoNivel;
    const eliminados = Math.floor(candidatosAtuais / p);
    candidatosAtuais -= eliminados;
    
    if (i < 5 || i === intrusos.length - 1) {
      detalhes.push({ p, trabalho: trabalhoNivel, restam: candidatosAtuais });
    }
  }
  
  const razao = (trabalhoErat / trabalhoTotal).toFixed(1);
  const razaoN = (N / trabalhoTotal).toFixed(1);
  
  console.log(`  ── Domínio P${k+1}# = ${N} ──`);
  console.log(`  Vazio inicial: ${tamVazio} candidatos (${(fracVazio*100).toFixed(1)}% de N)`);
  console.log(`  Intrusos: ${intrusos.length} (de ${intrusos[0]} a ${intrusos[intrusos.length-1]})`);
  console.log();
  console.log(`  Nível │ Assassino │ Trabalho │ Restam após`);
  console.log(`  ──────┼───────────┼──────────┼────────────`);
  for (const d of detalhes) {
    console.log(`  ${String(intrusos.indexOf(intrusos.find(x=>x===d.p))+1).padEnd(5)} │ ${String(d.p).padEnd(9)} │ ${String(d.trabalho).padEnd(8)} │ ${d.restam}`);
    if (detalhes.indexOf(d) === 4 && intrusos.length > 6) console.log(`  ...   │ ...       │ ...      │ ...`);
  }
  console.log();
  console.log(`  Eratóstenes:  ${trabalhoErat} operações`);
  console.log(`  Cascata:      ${trabalhoTotal} operações`);
  console.log(`  Ganho:        ${razao}× menos trabalho`);
  console.log(`  Ops/N:        ${razaoN} (Erat = ~ln(ln(N))=${Math.log(Math.log(N)).toFixed(2)})`);
  console.log();
}

// Análise do fator de ganho
console.log(`╔═══════════════════════════════════════════════════════════════╗`);
console.log(`║  EVOLUÇÃO DO FATOR DE GANHO                                 ║`);
console.log(`╚═══════════════════════════════════════════════════════════════╝\n`);

console.log(`  Domínio      │ Ganho vs Erat │ ln(P_k) │ Ganho/ln(P_k) │ Fonte extra`);
console.log(`  ─────────────┼──────────────┼─────────┼──────────────┼────────────`);

primorial = 1;
for (let k = 2; k <= 7; k++) {
  primorial = 1;
  for (let i = 0; i < k; i++) primorial *= basePrimos[i];
  const N = primorial * basePrimos[k];
  const raiz = Math.floor(Math.sqrt(N));
  
  let fracVazio = 1;
  for (let i = 0; i < k; i++) fracVazio *= (1 - 1/basePrimos[i]);
  const tamVazio = Math.round(N * fracVazio);
  
  const intrusos = primos.filter(p => p > basePrimos[k-1] && p <= raiz);
  
  let trabalhoErat = 0;
  for (const p of primos.filter(p => p <= raiz)) trabalhoErat += Math.floor(N/p);
  
  let trabalhoTotal = 0;
  let cands = tamVazio;
  for (const p of intrusos) {
    const elim = Math.floor(cands / p);
    trabalhoTotal += elim;
    cands -= elim;
  }
  
  const ganho = trabalhoErat / trabalhoTotal;
  const lnPk = Math.log(basePrimos[k-1]);
  const extra = ganho / lnPk;
  
  console.log(`  P${k+1}#=${String(N).padEnd(10)}│ ${ganho.toFixed(1).padEnd(13)}│ ${lnPk.toFixed(2).padEnd(8)}│ ${extra.toFixed(2).padEnd(13)}│ encolhimento`);
}

console.log();
console.log(`  O ganho NÃO é apenas ln(P_k)!`);
console.log(`  Há um fator EXTRA que cresce, vindo do encolhimento progressivo`);
console.log(`  do conjunto de candidatos a cada nível da cascata.\n`);

// Análise: o encolhimento é um segundo fator multiplicativo?
console.log(`╔═══════════════════════════════════════════════════════════════╗`);
console.log(`║  O FATOR DE ENCOLHIMENTO PROGRESSIVO                       ║`);
console.log(`╚═══════════════════════════════════════════════════════════════╝\n`);

console.log(`  Eratóstenes faz Σ(N/p) — cada nível trabalha sobre N fixo.`);
console.log(`  Cascata faz Σ(C_i/p_i) onde C_i < C_{i-1} — base encolhe!\n`);

primorial = 1;
for (let i = 0; i < 5; i++) primorial *= basePrimos[i]; // P5# = 2310
const N = primorial * basePrimos[5]; // P6# = 30030
const raiz = Math.floor(Math.sqrt(N));
let fracVazio = 1;
for (let i = 0; i < 5; i++) fracVazio *= (1 - 1/basePrimos[i]);

const intrusos = primos.filter(p => p > basePrimos[4] && p <= raiz);
let cands = Math.round(N * fracVazio);
let trabalhoSemEncolh = 0;
let trabalhoComEncolh = 0;

console.log(`  Domínio P6# = ${N}, vazio inicial = ${cands}\n`);
console.log(`  Nível │ p   │ Sem encolh.(C₀/p) │ Com encolh.(Cᵢ/p) │ Economia`);
console.log(`  ──────┼─────┼───────────────────┼───────────────────┼─────────`);

const C0 = cands;
for (let i = 0; i < intrusos.length; i++) {
  const p = intrusos[i];
  const semEncolh = Math.floor(C0 / p);
  const comEncolh = Math.floor(cands / p);
  trabalhoSemEncolh += semEncolh;
  trabalhoComEncolh += comEncolh;
  cands -= comEncolh;
  
  const economia = ((1 - comEncolh/semEncolh) * 100).toFixed(1);
  console.log(`  ${String(i+1).padEnd(5)} │ ${String(p).padEnd(3)} │ ${String(semEncolh).padEnd(17)} │ ${String(comEncolh).padEnd(17)} │ ${economia}%`);
}

console.log();
console.log(`  Total sem encolhimento: ${trabalhoSemEncolh}`);
console.log(`  Total COM encolhimento: ${trabalhoComEncolh}`);
console.log(`  Ganho do encolhimento:  ${(trabalhoSemEncolh/trabalhoComEncolh).toFixed(2)}×`);
console.log();
console.log(`  O encolhimento dá um fator ADICIONAL de ~${(trabalhoSemEncolh/trabalhoComEncolh).toFixed(2)}× além do ln(P_k)!`);
console.log(`  Isso porque cada nível elimina ~1/p dos candidatos,`);
console.log(`  então o nível seguinte trabalha sobre (1-1/p) vezes menos dados.\n`);

// Fator total
console.log(`╔═══════════════════════════════════════════════════════════════╗`);
console.log(`║  COMPLEXIDADE REFINADA                                      ║`);
console.log(`╚═══════════════════════════════════════════════════════════════╝\n`);
console.log(`  Eratóstenes:    W_E = N × Σ(1/p)      para p ≤ √N`);
console.log(`  Cascata:        W_C = φ(P#) × Σ(1/p × ∏_{q<p}(1-1/q))`);
console.log(`                                         para P_{k+1} ≤ p ≤ √N\n`);
console.log(`  O produto ∏(1-1/q) é o FATOR DE ENCOLHIMENTO.`);
console.log(`  Ele faz cada nível subsequente custar menos.\n`);
console.log(`  W_C = φ(P#) × [1 - ∏_{p≤√N}(1-1/p) + ∏_{p≤P_k}(1-1/p)]`);
console.log(`       ≈ N × [e^(-γ)/ln(√N) - e^(-γ)/ln(P#)]  (por Mertens)\n`);

// Calcular a expressão exata
console.log(`  Verificação numérica:\n`);
primorial = 1;
for (let k = 2; k <= 7; k++) {
  primorial = 1;
  for (let i = 0; i < k; i++) primorial *= basePrimos[i];
  const N = primorial * basePrimos[k];
  const raiz = Math.floor(Math.sqrt(N));
  
  let fracVazio = 1;
  for (let i = 0; i < k; i++) fracVazio *= (1 - 1/basePrimos[i]);
  const tamVazio = Math.round(N * fracVazio);
  
  const intrusos = primos.filter(p => p > basePrimos[k-1] && p <= raiz);
  let cands2 = tamVazio;
  let trabalho = 0;
  for (const p of intrusos) {
    const elim = Math.floor(cands2 / p);
    trabalho += elim;
    cands2 -= elim;
  }
  
  let trabalhoErat = 0;
  for (const p of primos.filter(p => p <= raiz)) trabalhoErat += Math.floor(N/p);
  
  const ganho = trabalhoErat / trabalho;
  const opsPerN = trabalho / N;
  console.log(`    P${k+1}#=${String(N).padEnd(10)} Ganho total: ${ganho.toFixed(1)}×  Ops/N: ${opsPerN.toFixed(4)}  (Erat Ops/N: ${(trabalhoErat/N).toFixed(4)})`);
}
