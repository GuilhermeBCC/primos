// research-meta
// id: research.avaliacoes.e-ou-e-menos-1-2026-11-24.contar-formulas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Teste do §2 da nota: contar simbolos de cada formula em duas convencoes.
//   Mundo A: primitivas e e exp(x).
//   Mundo B: primitivas c = e-1 e E(x) = exp(x)-1 (expm1).
//   Traducao: e = 1+c, exp(y) = 1+E(y). Cada par e conferido numericamente.
// Metrica: tokens da regex /[A-Za-z]+|\d+|\S/ na forma linear (nome de varias letras = 1 token).
// Grupo 1: formulas que ja estavam na nota ou na conversa ANTES do teste (lista herdada).
// Grupo 2: formulas famosas escolhidas pelo agente ao escrever este script (vies possivel).
// Uso: node research/avaliacoes/e-ou-e-menos-1-2026-11-24/contar-formulas.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/contar-formulas.saida.txt
'use strict';

const e = Math.E, c = e - 1, exp = Math.exp, E = Math.expm1;
const fat = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const tok = (s) => (s.match(/[A-Za-z]+|\d+|\S/g) || []).length;
// exponencial complexa de i*t nas duas convencoes, como [re, im]
const expi = (t) => [Math.cos(t), Math.sin(t)];
const Ei = (t) => [Math.cos(t) - 1, Math.sin(t)];

// cada item: [grupo, nome, A, B, valorA(x), valorB(x)]; x varia em pontos de teste
const F = [
  [1, 'serie de 1/k!', 'e = sum(k=0..inf, 1/k!)', 'c = sum(k=1..inf, 1/k!)',
    () => { let s = 0; for (let k = 0; k < 20; k++) s += 1 / fat(k); return s - e; },
    () => { let s = 0; for (let k = 1; k < 20; k++) s += 1 / fat(k); return s - c; }],
  [1, 'juros continuos', 'lim (1+1/n)^n = e', 'lim (1+1/n)^n = 1+c',
    () => e, () => 1 + c],
  [1, 'Stirling', 'n! ~ sqrt(2*pi*n)*(n/e)^n', 'n! ~ sqrt(2*pi*n)*(n/(1+c))^n',
    (x) => Math.sqrt(2 * Math.PI * x) * (x / e) ** x, (x) => Math.sqrt(2 * Math.PI * x) * (x / (1 + c)) ** x],
  [1, 'desarranjos', 'D(n)/n! -> 1/e', 'D(n)/n! -> 1/(1+c)', () => 1 / e, () => 1 / (1 + c)],
  [1, 'Bell, funcao geradora', 'exp(exp(x)-1)', '1+E(E(x))', (x) => exp(exp(x) - 1), (x) => 1 + E(E(x))],
  [1, 'Dobinski', 'B(n) = (1/e)*sum(k^n/k!)', 'B(n) = (1/(1+c))*sum(k^n/k!)', () => 1 / e, () => 1 / (1 + c)],
  [1, 'Mertens', 'prod(1-1/p) ~ exp(-g)/ln(x)', 'prod(1-1/p) ~ 1/((1+E(g))*ln(x))',
    (x) => exp(-0.5772156649) / Math.log(x + 2), (x) => 1 / ((1 + E(0.5772156649)) * Math.log(x + 2))],
  [1, 'derivada da exponencial', "exp'(x) = exp(x)", "E'(x) = 1+E(x)", (x) => exp(x), (x) => 1 + E(x)],
  [1, 'ln da constante', 'ln(e) = 1', 'ln(1+c) = 1', () => Math.log(e), () => Math.log(1 + c)],
  [1, "g(0)=0, g'=g+1", 'g(x) = exp(x)-1', 'g(x) = E(x)', (x) => exp(x) - 1, (x) => E(x)],
  [2, 'identidade de Euler', 'exp(i*pi)+1 = 0', 'E(i*pi)+2 = 0',
    () => Math.hypot(expi(Math.PI)[0] + 1, expi(Math.PI)[1]), () => Math.hypot(Ei(Math.PI)[0] + 2, Ei(Math.PI)[1])],
  [2, 'formula de Euler', 'exp(i*x) = cos(x)+i*sin(x)', 'E(i*x) = cos(x)-1+i*sin(x)',
    (x) => expi(x)[0] - Math.cos(x), (x) => Ei(x)[0] - (Math.cos(x) - 1)],
  [2, 'densidade normal', 'exp(-x^2/2)/sqrt(2*pi)', '(1+E(-x^2/2))/sqrt(2*pi)',
    (x) => exp(-x * x / 2) / Math.sqrt(2 * Math.PI), (x) => (1 + E(-x * x / 2)) / Math.sqrt(2 * Math.PI)],
  [2, 'Poisson', 'L^k*exp(-L)/k!', 'L^k*(1+E(-L))/k!', (x) => x ** 3 * exp(-x) / 6, (x) => x ** 3 * (1 + E(-x)) / 6],
  [2, 'decaimento', 'N*exp(-L*t)', 'N*(1+E(-L*t))', (x) => 5 * exp(-0.3 * x), (x) => 5 * (1 + E(-0.3 * x))],
  [2, 'funcao Gama', 'G(s) = int(t^(s-1)*exp(-t))', 'G(s) = int(t^(s-1)*(1+E(-t)))',
    (x) => exp(-x), (x) => 1 + E(-x)],
  [2, 'soma no expoente', 'exp(a+b) = exp(a)*exp(b)', 'E(a+b) = E(a)+E(b)+E(a)*E(b)',
    (x) => exp(x + 0.7) - exp(x) * exp(0.7), (x) => E(x + 0.7) - (E(x) + E(0.7) + E(x) * E(0.7))],
  [2, 'cosh', '(exp(x)+exp(-x))/2', '1+(E(x)+E(-x))/2', (x) => (exp(x) + exp(-x)) / 2, (x) => 1 + (E(x) + E(-x)) / 2],
  [2, 'sinh', '(exp(x)-exp(-x))/2', '(E(x)-E(-x))/2', (x) => (exp(x) - exp(-x)) / 2, (x) => (E(x) - E(-x)) / 2],
  [2, 'tanh', '(exp(2*x)-1)/(exp(2*x)+1)', 'E(2*x)/(E(2*x)+2)',
    (x) => (exp(2 * x) - 1) / (exp(2 * x) + 1), (x) => E(2 * x) / (E(2 * x) + 2)],
  [2, 'sigmoide', '1/(1+exp(-x))', '1/(2+E(-x))', (x) => 1 / (1 + exp(-x)), (x) => 1 / (2 + E(-x))],
  [2, 'Bose-Einstein', '1/(exp(x)-1)', '1/E(x)', (x) => 1 / (exp(x) - 1), (x) => 1 / E(x)],
  [2, 'Fermi-Dirac', '1/(exp(x)+1)', '1/(E(x)+2)', (x) => 1 / (exp(x) + 1), (x) => 1 / (E(x) + 2)],
  [2, 'Bernoulli, funcao geradora', 'x/(exp(x)-1)', 'x/E(x)', (x) => x / (exp(x) - 1), (x) => x / E(x)],
  [2, 'sobrejecoes, funcao geradora', '1/(2-exp(x))', '1/(1-E(x))', (x) => 1 / (2 - exp(x)), (x) => 1 / (1 - E(x))],
];

const pontos = [0.3, 1.1, 2.5, 4.0];
let ruins = 0;
const tot = { 1: { A: 0, B: 0, ganhaA: 0, ganhaB: 0, empate: 0, n: 0 }, 2: { A: 0, B: 0, ganhaA: 0, ganhaB: 0, empate: 0, n: 0 } };
console.log('grupo | formula | tokens A | tokens B | B-A | traducao confere | A | B');
for (const [g, nome, A, B, fa, fb] of F) {
  let ok = true;
  for (const x of pontos) { const a = fa(x), b = fb(x); if (!(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a)))) ok = false; }
  if (!ok) ruins++;
  const ta = tok(A), tb = tok(B), t = tot[g];
  t.A += ta; t.B += tb; t.n++;
  if (ta < tb) t.ganhaA++; else if (tb < ta) t.ganhaB++; else t.empate++;
  console.log(`${g} | ${nome} | ${ta} | ${tb} | ${tb - ta} | ${ok ? 'sim' : 'NAO'} | ${A} | ${B}`);
}
for (const g of [1, 2]) {
  const t = tot[g];
  console.log(`\nGRUPO ${g}: formulas=${t.n} tokensA=${t.A} tokensB=${t.B} mais_curta_em_A=${t.ganhaA} mais_curta_em_B=${t.ganhaB} empate=${t.empate}`);
}
const A = tot[1].A + tot[2].A, B = tot[1].B + tot[2].B;
console.log(`TOTAL: formulas=${F.length} tokensA=${A} tokensB=${B} traducoes_que_nao_conferem=${ruins}`);
console.log('motor=node ' + process.version);
process.exit(ruins ? 1 : 0);
