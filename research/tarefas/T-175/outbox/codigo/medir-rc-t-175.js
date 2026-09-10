// T-175 reentrega: confere os numeros de RC-T-175 contra os dados da saida congelada.
"use strict";

function crivo(lim) {
  const composto = new Uint8Array(lim + 1);
  const primos = [];
  for (let i = 2; i <= lim; i++) {
    if (!composto[i]) { primos.push(i); for (let j = i * i; j <= lim; j += i) composto[j] = 1; }
  }
  return primos;
}

// kronecker(-3/q): q=2 pela regra do simbolo de Kronecker (a = -3 = 5 mod 8 -> -1); q=3 ramifica
function kron(q) {
  if (q === 2) { const r = (((-3) % 8) + 8) % 8; return r === 1 || r === 7 ? 1 : -1; }
  if (q === 3) return 0;
  return q % 3 === 1 ? 1 : -1;
}

function classes(primos, teto) {
  const ate = primos.filter((p) => p <= teto);
  const res = ate.filter((q) => q !== 2 && q !== 3 && q % 3 === 1);
  const non = ate.filter((q) => q !== 2 && q !== 3 && q % 3 === 2);
  const sobram = ate.filter((q) => !res.includes(q) && !non.includes(q));
  return { ate, res, non, sobram };
}

function tetoHasse(p) { return p + 1 + 2 * Math.sqrt(p); }

function produtos(lista, kmax, teto) {
  const linhas = [];
  let prod = 1;
  for (let k = 1; k <= kmax; k++) {
    prod *= lista[k - 1];
    linhas.push({ k, qs: lista.slice(0, k), prod, cabe: prod <= teto, multiplos: Math.floor(teto / prod) });
  }
  return linhas;
}

function esperado(n, frac, densidade) {
  const lambda = n * frac * densidade;
  return { lambda, p0: Math.exp(-lambda) };
}

function main() {
  const LIM = 10_000_000;
  const primos = crivo(LIM);
  console.log("ground truth pi(1e6) =", primos.filter((p) => p <= 1e6).length, "(esperado 78498)");
  console.log("ground truth pi(1e7) =", primos.length, "(esperado 664579)");

  const { ate, res, non, sobram } = classes(primos, 199);
  console.log("\n(2a) pi(199) =", ate.length);
  console.log("     impares != 3 com q=1 mod 3 (ressonantes):", res.length);
  console.log("     impares != 3 com q=2 mod 3 (nao-ressonantes):", non.length);
  console.log("     sobram:", sobram);
  console.log("     kronecker(-3/2) =", kron(2), " kronecker(-3/3) =", kron(3));

  console.log("\n(2b) Formulacao Precisa: 1/(q-1) em q=7 =", (1 / 6).toFixed(4), " tabela k=1 ress = 0.2246  razao =", (0.2246 * 6).toFixed(3));
  console.log("     1/(q+1) em q=5 =", (1 / 6).toFixed(4), " tabela k=1 non = 0.1629  razao =", (0.1629 * 6).toFixed(3));
  console.log("     vizinhos 191 (", kron(191), ") e 193 (", kron(193), "): formula da 1/(191+1) =", (1 / 192).toFixed(6), "e 1/(193-1) =", (1 / 192).toFixed(6));
  console.log("     clusters exigiriam f_pred(191)/f_pred(193) = 1.40/0.60 =", (1.40 / 0.60).toFixed(3));

  const pmax = primos[primos.length - 1];
  const hasse = tetoHasse(pmax);
  console.log("\n(1) maior primo <= 1e7:", pmax, " teto de Hasse N_p <= p+1+2sqrt(p) =", hasse.toFixed(1));
  for (const [nome, lista] of [["ress", res], ["non", non]]) {
    for (const l of produtos(lista, 6, hasse)) {
      console.log(`    ${nome} k=${l.k}: q=${l.qs.join(",")} produto=${l.prod} ${l.cabe ? "<= Hasse" : "> Hasse (impossivel)"} multiplos<=teto=${l.multiplos}`);
    }
  }
  const N = 664579;
  console.log("\n    contagem k=4 non = 664579 x 0.000041 =", (N * 0.000041).toFixed(1));
  for (const [rot, d] of [["0.5/29 (RC-T-175)", 0.5 / 29], ["0.60/29 (excesso da Fase 2 sobre 1/q)", 0.60 / 29], ["1/30 (Formulacao Precisa, 1/(q+1))", 1 / 30]]) {
    const { lambda, p0 } = esperado(N, 0.000041, d);
    console.log(`    k=5 non esperado com ${rot}: lambda=${lambda.toFixed(3)}  P(0)=exp(-lambda)=${p0.toFixed(3)}`);
  }
  console.log("    contagem k=5 ress = 664579 x 0.000011 =", (N * 0.000011).toFixed(1));
}

module.exports = { crivo, kron, classes, tetoHasse, produtos, esperado };

if (require.main === module) main();
