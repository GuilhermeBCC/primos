#!/usr/bin/env node
/**
 * VALIDACAO — "Todo primo = soma de bases primoriais + 1" (Tabela 4 do dashboard)
 *
 * Autor da pesquisa: Guilherme Farias Lima
 * Agente: organizou a validacao.
 *
 * Testa quatro coisas, nesta ordem:
 *   T0  ground truth (AGENTS.md §30) — pi(10^6) = 78498
 *   T1  a representacao e exata e unica para os primos?
 *   T2  GATE DE TAUTOLOGIA (AGENTS.md §44) — ela vale tambem para NAO-primos?
 *   T3  o que sobra de conteudo real: hiperplanos e contagem de spokes
 *
 * Representacao testada:  n - 1 = c1*2 + c2*6 + c3*30 + c4*210 + ...
 * com 0 <= c_k <= p_{k+1} - 1   (sistema numerico primorial / base mista)
 *
 * Uso:  node validacao_representacao_primorial.js [N]
 */

const N = Number(process.argv[2] || 1e6);

const PRIMOS_BASE = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];

// primoriais P_k# = 2, 6, 30, 210, 2310, ...
const PRIMORIAIS = [];
{
  let acc = 1;
  for (const p of PRIMOS_BASE) { acc *= p; PRIMORIAIS.push(acc); }
}

function crivo(limite) {
  const eh = new Uint8Array(limite + 1).fill(1);
  eh[0] = eh[1] = 0;
  for (let i = 2; i * i <= limite; i++) {
    if (eh[i]) for (let j = i * i; j <= limite; j += i) eh[j] = 0;
  }
  return eh;
}

/**
 * Decompoe n na base primoria mista.
 * n - 1 = sum c_k * P_k#   =>   (n-1)/2 = c1 + c2*3 + c3*15 + ...
 * logo c_k sai por divisoes sucessivas pelos primos 3, 5, 7, 11, ...
 * Retorna null se n for par (a forma "+1" so cobre impares).
 */
function decompor(n) {
  if (n % 2 === 0) return null;
  let M = (n - 1) / 2;
  const coefs = [];
  for (let k = 1; k < PRIMOS_BASE.length; k++) {
    const p = PRIMOS_BASE[k];        // 3, 5, 7, 11, ...
    coefs.push(M % p);               // c_k, limitado a 0..p-1
    M = (M - (M % p)) / p;
    if (M === 0) break;
  }
  return M === 0 ? coefs : null;     // estourou a tabela de primoriais
}

function reconstruir(coefs) {
  let s = 1;
  for (let i = 0; i < coefs.length; i++) s += coefs[i] * PRIMORIAIS[i];
  return s;
}

function forma(coefs) {
  return coefs.join(',').replace(/,0+$/, '') || '0';
}

const linha = (c = '-') => console.log(c.repeat(72));
const eh = crivo(N);

console.log('[VALIDACAO] representacao primorial "base + 1"');
console.log(`escala: N = ${N.toLocaleString('pt-BR')}`);
linha('=');

// ─────────────────────────────────────────────────────────────── T0
console.log('\nT0 — GROUND TRUTH (§30)');
const GT = { 1e6: 78498, 1e7: 664579, 1e8: 5761455 };
let contaPrimos = 0;
for (let i = 2; i <= N; i++) if (eh[i]) contaPrimos++;
const esperado = GT[N];
if (esperado !== undefined) {
  const ok = contaPrimos === esperado;
  console.log(`  pi(${N.toExponential(0)}) esperado=${esperado}  obtido=${contaPrimos}  ${ok ? 'OK' : 'FALHOU'}`);
  if (!ok) { console.log('\n  ABORTADO: crivo incorreto, nenhum resultado abaixo e valido.'); process.exit(1); }
} else {
  console.log(`  pi(${N}) = ${contaPrimos}  (sem valor tabelado para esta escala)`);
}

// ─────────────────────────────────────────────────────────────── T1
console.log('\nT1 — A REPRESENTACAO E EXATA PARA OS PRIMOS?');
let primosTestados = 0, primosOK = 0, primosFalha = 0;
const falhasP = [];
for (let n = 3; n <= N; n++) {
  if (!eh[n]) continue;
  primosTestados++;
  const c = decompor(n);
  if (c && reconstruir(c) === n) primosOK++;
  else { primosFalha++; if (falhasP.length < 5) falhasP.push(n); }
}
console.log(`  primos impares testados : ${primosTestados}`);
console.log(`  reconstruidos exatos    : ${primosOK}`);
console.log(`  falhas                  : ${primosFalha}${falhasP.length ? ' -> ' + falhasP.join(', ') : ''}`);
console.log(`  status                  : ${primosFalha === 0 ? 'PASSOU — representacao exata' : 'FALHOU'}`);

// ─────────────────────────────────────────────────────────────── T2
console.log('\nT2 — GATE DE TAUTOLOGIA (§44): vale para NAO-primos?');
console.log('  Regra §44: se a formula continua valendo fora do dominio que ela');
console.log('  pretende descrever, ela nao tem conteudo aritmetico.');
let compTestados = 0, compOK = 0;
const falhasC = [];
for (let n = 3; n <= N; n += 2) {          // so impares: a forma "+1" e sobre impares
  if (eh[n]) continue;
  compTestados++;
  const c = decompor(n);
  if (c && reconstruir(c) === n) compOK++;
  else if (falhasC.length < 5) falhasC.push(n);
}
const pct = (100 * compOK / compTestados).toFixed(6);
console.log(`  COMPOSTOS impares testados : ${compTestados}`);
console.log(`  reconstruidos exatos       : ${compOK}  (${pct}%)`);
console.log(`  falhas                     : ${compTestados - compOK}${falhasC.length ? ' -> ' + falhasC.join(', ') : ''}`);
console.log(`  status                     : ${compOK === compTestados
  ? 'GATE §44 DISPARADO — a estrutura NAO distingue primo de composto'
  : 'gate nao disparado'}`);

// contraexemplos: composto com a MESMA forma de coeficientes que um primo
console.log('\n  Contraexemplos (mesma "forma", primalidade oposta):');
const porForma = new Map();
for (let n = 7; n <= Math.min(N, 100000); n += 2) {
  const c = decompor(n);
  if (!c) continue;
  const f = forma(c.slice(0, 2));                    // spoke: (c1, c2) = n mod 30
  if (!porForma.has(f)) porForma.set(f, { primos: [], comps: [] });
  const b = porForma.get(f);
  if (eh[n]) { if (b.primos.length < 3) b.primos.push(n); }
  else if (b.comps.length < 3) b.comps.push(n);
}
let mostrados = 0;
for (const [f, b] of porForma) {
  if (b.primos.length && b.comps.length && mostrados < 5) {
    console.log(`    (c1,c2)=(${f})  primos: ${b.primos.join(', ')}   compostos: ${b.comps.join(', ')}`);
    mostrados++;
  }
}

// ─────────────────────────────────────────────────────────────── T3
console.log('\nT3 — O QUE SOBRA DE CONTEUDO: hiperplanos e spokes');
console.log('  Divisibilidade por q e condicao LINEAR nos coeficientes:');
console.log('    n = 2*c1 + 6*c2 + 30*c3 + 1  =>  n mod 3 = (2*c1 + 1) mod 3');
console.log('    logo c1 = 1  =>  n = 3*(1 + 2*c2 + 10*c3)  =>  3 | n  (hiperplano de p=3)');

// verificacao direta do hiperplano de 3
let viol3 = 0, casos3 = 0;
for (let n = 7; n <= Math.min(N, 200000); n += 2) {
  const c = decompor(n);
  if (!c || c.length < 1) continue;
  if (c[0] === 1) { casos3++; if (n % 3 !== 0) viol3++; }
}
console.log(`    verificado: c1=1 em ${casos3} casos, violacoes (n nao divisivel por 3): ${viol3}  ${viol3 === 0 ? 'OK' : 'FALHOU'}`);

// contagem de spokes sobreviventes vs phi(P_k#)
console.log('\n  Pares (c1,c2) que sobrevivem ao crivo de 3 e 5:');
const vivos = new Set();
for (let c1 = 0; c1 <= 2; c1++) {
  for (let c2 = 0; c2 <= 4; c2++) {
    const r = (2 * c1 + 6 * c2 + 1) % 30;
    if (r % 3 !== 0 && r % 5 !== 0) vivos.add(`${c1},${c2}->${r}`);
  }
}
const phi30 = 8;
console.log(`    combinacoes possiveis : 3 x 5 = 15`);
console.log(`    sobreviventes         : ${vivos.size}`);
console.log(`    phi(30)               : ${phi30}   ${vivos.size === phi30 ? 'OK — bate' : 'DIVERGE'}`);
console.log(`    spokes: ${[...vivos].map(s => s.split('->')[1]).sort((a, b) => a - b).join(', ')}`);

// poder discriminante: densidade de primos entre os sobreviventes
let sobrev = 0, sobrevPrimos = 0;
for (let n = 7; n <= N; n += 2) {
  const r = n % 30;
  if (r % 3 === 0 || r % 5 === 0) continue;
  sobrev++;
  if (eh[n]) sobrevPrimos++;
}
const dens = sobrevPrimos / sobrev;
const densBruta = contaPrimos / N;
console.log('\n  Poder discriminante da roda:');
console.log(`    candidatos que passam o filtro : ${sobrev}`);
console.log(`    destes, quantos sao primos     : ${sobrevPrimos}  (${(100 * dens).toFixed(2)}%)`);
console.log(`    ou seja, ${(100 * (1 - dens)).toFixed(2)}% dos sobreviventes sao COMPOSTOS`);
console.log(`    ganho sobre densidade bruta    : ${(dens / densBruta).toFixed(3)}x`);
console.log(`    ganho previsto pela roda 30/phi(30) = ${(30 / 8).toFixed(3)}x  ->  filtro de fator CONSTANTE`);

// ─────────────────────────────────────────────────────────────── veredito
linha('=');
console.log('\n[RESULTADO]');
console.log('  hipotese          : "todo primo tem estrutura de bases primoriais + 1"');
console.log('  arquivo_teste     : validacao_representacao_primorial.js');
console.log(`  entrada           : todos os inteiros impares ate ${N.toLocaleString('pt-BR')}`);
console.log('  resultado_esperado: se for propriedade dos PRIMOS, deve falhar em compostos');
console.log(`  resultado_obtido  : vale para ${pct}% dos compostos impares tambem`);
console.log(`  status            : ${compOK === compTestados ? 'TAUTOLOGIA (§44) — verdadeira, porem vazia como caracterizacao' : 'INCONCLUSIVO'}`);
console.log('  nivel_rigor       : R0 para a alegacao de "padrao dos primos"');
console.log('  observacoes       : a representacao e o SISTEMA NUMERICO PRIMORIAL (base mista),');
console.log('                      valido para todo inteiro. O conteudo real esta em T3:');
console.log('                      divisibilidade = hiperplano linear nos coeficientes, e o');
console.log('                      numero de spokes vivos = phi(P_k#). Isso e a RODA do crivo');
console.log('                      de Eratostenes — filtro de fator constante, nao caracterizacao.');
console.log();
