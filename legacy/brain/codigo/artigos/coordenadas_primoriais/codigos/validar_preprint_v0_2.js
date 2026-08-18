#!/usr/bin/env node

/*
 * Validacao computacional do preprint_v0.2.md.
 *
 * Objetivos:
 * 1. Confirmar que a equacao linear modular conta exatamente os multiplos
 *    de q dentro do periodo mixed-radix enumerado.
 * 2. Separar o caso exato (q divide o periodo) do caso com erro de borda.
 * 3. Confirmar a inclusao-exclusao da roda 210 com e sem condicionamento c0=1.
 */

const primes = [2, 3, 5, 7, 11, 13, 17, 19];

function primorial(k) {
  let value = 1;
  for (let i = 0; i < k; i++) value *= primes[i];
  return value;
}

function coords(n, m) {
  const out = new Array(m + 1).fill(0);
  let r = n;
  for (let k = m; k >= 0; k--) {
    const weight = primorial(k);
    out[k] = Math.floor(r / weight);
    r -= out[k] * weight;
  }
  return out;
}

function valueFromCoords(cs) {
  return cs.reduce((acc, c, k) => acc + c * primorial(k), 0);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function countHyperplane(m, q) {
  const period = primorial(m + 1);
  let hyperplaneCount = 0;
  let multipleCount = 0;
  let badRoundTrip = 0;

  for (let n = 0; n < period; n++) {
    const cs = coords(n, m);
    if (valueFromCoords(cs) !== n) badRoundTrip++;

    let lhs = 0;
    for (let k = 0; k <= m; k++) {
      lhs = (lhs + cs[k] * (primorial(k) % q)) % q;
    }

    if (lhs === 0) hyperplaneCount++;
    if (n % q === 0) multipleCount++;
  }

  const expectedExact = period % q === 0 ? period / q : null;
  return {
    m,
    period,
    q,
    periodDivisibleByQ: period % q === 0,
    hyperplaneCount,
    multipleCount,
    expectedExact,
    idealFraction: period / q,
    deviationFromIdeal: hyperplaneCount - period / q,
    badRoundTrip,
  };
}

function inclusionExclusion(modulus, filters) {
  const total = 1 << filters.length;
  const byDegree = new Map();
  let sum = 0;

  for (let mask = 0; mask < total; mask++) {
    let divisor = 1;
    let degree = 0;
    for (let i = 0; i < filters.length; i++) {
      if (mask & (1 << i)) {
        divisor *= filters[i];
        degree++;
      }
    }
    const term = (degree % 2 === 0 ? 1 : -1) * (modulus / divisor);
    byDegree.set(degree, (byDegree.get(degree) || 0) + term);
    sum += term;
  }

  return {
    modulus,
    filters,
    byDegree: Array.from(byDegree.entries()).sort((a, b) => a[0] - b[0]),
    sum,
  };
}

function phi(n) {
  let count = 0;
  for (let r = 0; r < n; r++) {
    if (gcd(r, n) === 1) count++;
  }
  return count;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return Math.abs(a);
}

function main() {
  const hyperplaneCases = [
    countHyperplane(3, 7),
    countHyperplane(3, 11),
    countHyperplane(4, 11),
    countHyperplane(4, 13),
  ];

  for (const result of hyperplaneCases) {
    assert(result.badRoundTrip === 0, `round-trip falhou em m=${result.m}`);
    assert(
      result.hyperplaneCount === result.multipleCount,
      `hiperplano != multiplos para m=${result.m}, q=${result.q}`
    );
    if (result.periodDivisibleByQ) {
      assert(
        result.hyperplaneCount === result.expectedExact,
        `caso exato falhou para m=${result.m}, q=${result.q}`
      );
    } else {
      assert(
        Math.abs(result.deviationFromIdeal) < 1,
        `erro de borda >= 1 para m=${result.m}, q=${result.q}`
      );
    }
  }

  const full210 = inclusionExclusion(210, [2, 3, 5, 7]);
  const conditioned105 = inclusionExclusion(105, [3, 5, 7]);
  assert(full210.sum === phi(210), "inclusao-exclusao completa de 210 falhou");
  assert(conditioned105.sum === phi(210), "inclusao-exclusao condicionada c0=1 falhou");

  console.log("VALIDACAO preprint_v0.2 OK");
  console.log(JSON.stringify({ hyperplaneCases, full210, conditioned105 }, null, 2));
}

main();
