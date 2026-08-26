// Paper 10 §4 — DE ONDE VEM O COEFICIENTE 2 da lei margem ≈ 2e^γ/√(lnN)?
//
// Hipotese (levantada na validacao independente): "1 vem da θ dentro do ln ln, 1 vem do lado Mertens".
// Teste: decompor a margem em duas parcelas e normalizar cada uma por √x/e^γ.
//
//   margem = Π_{p≤x} p/(p-1) − e^γ·ln(θ(x))
//          = [ Π p/(p-1) − e^γ·ln x ]  +  [ e^γ·(ln x − ln θ(x)) ]
//            \_____ A (Mertens) _____/     \____ B (lado θ) ____/
//
// Se a hipotese estiver certa, A·√x/e^γ → 1 e B·√x/e^γ → 1 (somando 2).
// B ≈ e^γ(x−θ(x))/x, isto e, a flutuacao normalizada de Chebyshev — logo B CARREGA os zeros.
//
// RESULTADO: a soma converge limpa para 2, mas as parcelas oscilam ±0.5 em torno de 1,
// ANTICORRELACIONADAS — as flutuacoes de primos se cancelam quase todas na soma. O que sobra
// desse cancelamento imperfeito e exatamente o residuo que o exp03 detecta como os zeros de ζ.
// Conclusao (§17): o "2" e contabilidade DETERMINISTICA (Mertens + ψ−θ≈√x). NAO reivindicar.

'use strict';
const G = 0.5772156649015328606, EG = Math.exp(G);

function sieve(L){const s=new Uint8Array(L+1),p=[];for(let i=2;i<=L;i++){if(!s[i]){p.push(i);for(let j=i*i;j<=L;j+=i)s[j]=1;}}return p;}

const X = 2e7;
console.time('sieve'); const P = sieve(X); console.timeEnd('sieve');

let ratio = 1, theta = 0, comp = 0;                  // Π p/(p-1) e θ(x)=Σ ln p (Kahan)
const marks = [1e4, 1e5, 1e6, 5e6, 1e7, 1.9e7];
let mi = 0;

console.log('\n       x        A·√x/e^γ    B·√x/e^γ     soma      margem·√θ/e^γ');
console.log('  ' + '-'.repeat(66));
for (const p of P) {
  ratio *= p / (p - 1);
  const y = Math.log(p) - comp, t = theta + y; comp = (t - theta) - y; theta = t;
  if (mi < marks.length && p >= marks[mi]) {
    const x = p;
    const A = ratio - EG * Math.log(x);              // lado Mertens
    const B = EG * (Math.log(x) - Math.log(theta));  // lado θ
    const m = ratio - EG * Math.log(theta);          // margem de Nicolas
    console.log('  ' + x.toExponential(1).padStart(8) + '     ' +
      (A * Math.sqrt(x) / EG).toFixed(4).padStart(8) + '    ' +
      (B * Math.sqrt(x) / EG).toFixed(4).padStart(8) + '   ' +
      ((A + B) * Math.sqrt(x) / EG).toFixed(4).padStart(8) + '      ' +
      (m * Math.sqrt(theta) / EG).toFixed(4).padStart(8));
    mi++;
  }
}
console.log('\n  A+B → 2 de forma limpa; A e B oscilam ±0.5 em torno de 1, anticorrelacionados.');
console.log('  ⇒ o coeficiente 2 = 1 (Mertens) + 1 (θ), DETERMINISTICO. As flutuacoes (zeros)');
console.log('    quase se cancelam na soma; o residuo do cancelamento e o sinal do exp03.');
