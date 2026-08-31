#!/usr/bin/env node
// research-meta
// id: T-101.gate-tautologia-cli
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-24
// atualizado_em: 2026-08-31
"use strict";

// Gate direto para candidatas em q e a. A candidata entra como JSON de
// monomios racionais; nenhum texto fornecido pelo usuario vira codigo.
//
// Contrato do JSON da candidata (conserto de RC-T-101 / OP-355):
//   name   string  rotulo livre [A-Za-z0-9_.-]+, SEM efeito semantico;
//   target string  obrigatorio, exatamente "c3" ou "c4"; e o UNICO campo que
//                  escolhe a coluna de contagem confrontada. Ausente ou
//                  desconhecido e rejeitado com erro (codigo de saida 1);
//   terms  lista   monomios {coef, q, a}, nao vazia.
// Trocar somente `name` nao pode alterar o veredito; a regressao
// `controle_renomeacao` fixa isso.

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

class Rational {
  constructor(n, d = 1n) {
    if (d === 0n) throw new Error("denominador zero");
    if (d < 0n) [n, d] = [-n, -d];
    const g = gcd(n, d);
    this.n = n / g;
    this.d = d / g;
  }
  add(other) { return new Rational(this.n * other.d + other.n * this.d, this.d * other.d); }
  mulInt(value) { return new Rational(this.n * value, this.d); }
  equalsInt(value) { return this.d === 1n && this.n === value; }
  toString() { return this.d === 1n ? String(this.n) : `${this.n}/${this.d}`; }
}

const TARGETS = new Set(["c3", "c4"]);

function parseCoefficient(text) {
  if (typeof text !== "string" || !/^[+-]?\d+(?:\/[1-9]\d*)?$/.test(text)) {
    throw new Error(`coeficiente racional invalido: ${JSON.stringify(text)}`);
  }
  const [n, d = "1"] = text.split("/");
  return new Rational(BigInt(n), BigInt(d));
}

function parseCandidate(text) {
  let value;
  try { value = JSON.parse(text); } catch (error) { throw new Error(`JSON de candidata invalido: ${error.message}`); }
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("candidata deve ser objeto JSON");
  const allowedTop = new Set(["name", "target", "terms"]);
  for (const key of Object.keys(value)) if (!allowedTop.has(key)) throw new Error(`campo nao autorizado na candidata: ${key}`);
  if (typeof value.name !== "string" || !/^[A-Za-z0-9_.-]+$/.test(value.name)) throw new Error("name ausente ou invalido");
  if (typeof value.target !== "string" || !TARGETS.has(value.target)) {
    throw new Error(`target ausente ou desconhecido: use ${[...TARGETS].map((t) => JSON.stringify(t)).join(" ou ")}`);
  }
  if (!Array.isArray(value.terms) || value.terms.length === 0) throw new Error("terms deve ser lista nao vazia");
  const terms = value.terms.map((term, index) => {
    if (!term || typeof term !== "object" || Array.isArray(term)) throw new Error(`termo ${index} invalido`);
    const allowed = new Set(["coef", "q", "a"]);
    for (const key of Object.keys(term)) if (!allowed.has(key)) throw new Error(`variavel nao autorizada no termo ${index}: ${key}`);
    const qPower = term.q === undefined ? 0 : term.q;
    const aPower = term.a === undefined ? 0 : term.a;
    if (!Number.isInteger(qPower) || qPower < 0 || qPower > 16) throw new Error(`expoente q invalido no termo ${index}`);
    if (!Number.isInteger(aPower) || aPower < 0 || aPower > 16) throw new Error(`expoente a invalido no termo ${index}`);
    return { coefficient: parseCoefficient(term.coef), qPower, aPower };
  });
  return { name: value.name, target: value.target, terms };
}

function powBigInt(base, exponent) {
  let result = 1n;
  for (let i = 0; i < exponent; i += 1) result *= base;
  return result;
}

function evaluateCandidate(candidate, q, a) {
  const qb = BigInt(q), ab = BigInt(a);
  return candidate.terms.reduce((sum, term) => {
    const monomial = powBigInt(qb, term.qPower) * powBigInt(ab, term.aPower);
    return sum.add(term.coefficient.mulInt(monomial));
  }, new Rational(0n));
}

function mod(value, prime) { const r = value % prime; return r < 0 ? r + prime : r; }

function primeFactors(value) {
  const factors = [];
  let n = value;
  for (let p = 2; p * p <= n; p += 1) {
    if (n % p !== 0) continue;
    factors.push(p);
    while (n % p === 0) n /= p;
  }
  if (n > 1) factors.push(n);
  return factors;
}

function makeField(r, e, modulus) {
  const q = r ** e;
  function digits(value) {
    const out = new Array(e).fill(0);
    for (let i = 0; i < e; i += 1) { out[i] = value % r; value = Math.floor(value / r); }
    return out;
  }
  function encode(coefficients) {
    let value = 0, place = 1;
    for (let i = 0; i < e; i += 1) { value += mod(coefficients[i] || 0, r) * place; place *= r; }
    return value;
  }
  function add(x, y) {
    const xd = digits(x), yd = digits(y);
    return encode(xd.map((v, i) => v + yd[i]));
  }
  function neg(x) { return encode(digits(x).map((v) => -v)); }
  function multiply(x, y) {
    const xd = digits(x), yd = digits(y), product = new Array(2 * e - 1).fill(0);
    for (let i = 0; i < e; i += 1) for (let j = 0; j < e; j += 1) product[i + j] += xd[i] * yd[j];
    for (let degree = product.length - 1; degree >= e; degree -= 1) {
      const coefficient = mod(product[degree], r);
      if (coefficient === 0) continue;
      for (let i = 0; i < e; i += 1) product[degree - e + i] -= coefficient * modulus[i];
    }
    return encode(product);
  }
  function power(x, exponent) {
    let result = 1, base = x, n = exponent;
    while (n > 0) {
      if (n % 2 === 1) result = multiply(result, base);
      base = multiply(base, base);
      n = Math.floor(n / 2);
    }
    return result;
  }
  return { r, e, q, modulus, add, neg, multiply, power };
}

function findField(r, e) {
  const q = r ** e, factors = primeFactors(q - 1), x = r;
  for (let encoded = 1; encoded < q; encoded += 1) {
    const coefficients = [];
    let cursor = encoded;
    for (let i = 0; i < e; i += 1) { coefficients.push(cursor % r); cursor = Math.floor(cursor / r); }
    if (coefficients[0] === 0) continue;
    const field = makeField(r, e, coefficients);
    if (field.power(x, q - 1) !== 1) continue;
    if (factors.some((factor) => field.power(x, (q - 1) / factor) === 1)) continue;
    return field;
  }
  throw new Error(`nao foi encontrado polinomio primitivo para GF(${r}^${e})`);
}

function popcount(bits) {
  let count = 0;
  while (bits) { bits &= bits - 1n; count += 1; }
  return count;
}

function bitIndices(bits) {
  const result = [];
  let index = 0;
  while (bits) {
    if (bits & 1n) result.push(index);
    bits >>= 1n;
    index += 1;
  }
  return result;
}

function countCliques(field) {
  const { q } = field;
  const squares = new Set();
  for (let x = 1; x < q; x += 1) squares.add(field.multiply(x, x));
  const adjacency = new Array(q).fill(0n);
  for (let i = 0; i < q; i += 1) {
    for (let j = i + 1; j < q; j += 1) {
      const difference = field.add(j, field.neg(i));
      if (!squares.has(difference)) continue;
      adjacency[i] |= 1n << BigInt(j);
      adjacency[j] |= 1n << BigInt(i);
    }
  }
  let c3 = 0n, c4 = 0n;
  for (let i = 0; i < q; i += 1) {
    const laterI = adjacency[i] & ~((1n << BigInt(i + 1)) - 1n);
    for (const j of bitIndices(laterI)) {
      const common = adjacency[i] & adjacency[j] & ~((1n << BigInt(j + 1)) - 1n);
      c3 += BigInt(popcount(common));
      for (const k of bitIndices(common)) {
        const fourth = common & adjacency[k] & ~((1n << BigInt(k + 1)) - 1n);
        c4 += BigInt(popcount(fourth));
      }
    }
  }
  return { c3, c4 };
}

function representations(q) {
  const result = [];
  for (let b = 0; b * b <= q; b += 2) {
    const remaining = q - b * b, absA = Math.floor(Math.sqrt(remaining));
    if (absA * absA !== remaining || absA % 2 !== 1) continue;
    const a = mod(absA, 4) === 1 ? absA : -absA;
    result.push({ a, b });
  }
  return result;
}

const CASES = [
  { q: 9, r: 3, e: 2, c3: 6n, c4: 0n },
  { q: 25, r: 5, e: 2, c3: 250n, c4: 75n },
  { q: 49, r: 7, e: 2, c3: 2156n, c4: 2450n },
  { q: 81, r: 3, e: 4, c3: 10260n, c4: 21870n },
  { q: 121, r: 11, e: 2, c3: 35090n, c4: 118580n },
  { q: 169, r: 13, e: 2, c3: 97006n, c4: 462553n },
  { q: 289, r: 17, e: 2, c3: 492456n, c4: 4234428n },
  { q: 361, r: 19, e: 2, c3: 963870n, c4: 10483440n },
];

const C3_JSON = JSON.stringify({ name: "c3", target: "c3", terms: [
  { coef: "1/48", q: 3 }, { coef: "-1/8", q: 2 }, { coef: "5/48", q: 1 },
] });
const C4_JSON = JSON.stringify({ name: "c4", target: "c4", terms: [
  { coef: "1/1536", q: 4 }, { coef: "-23/1536", q: 3 },
  { coef: "103/1536", q: 2 }, { coef: "-81/1536", q: 1 },
  { coef: "4/1536", q: 2, a: 2 }, { coef: "-4/1536", q: 1, a: 2 },
] });

function computeCases() {
  return CASES.map((entry) => {
    const field = findField(entry.r, entry.e), counted = countCliques(field);
    return { ...entry, modulus: field.modulus, ...counted, reps: representations(entry.q) };
  });
}

function avaliarCandidata(candidate, measured) {
  const linhas = measured.map((row) => {
    const esperado = candidate.target === "c3" ? row.c3 : row.c4;
    const valores = row.reps.map(({ a, b }) => ({ a, b, value: evaluateCandidate(candidate, row.q, a) }));
    const correspondentes = valores.filter((item) => item.value.equalsInt(esperado));
    return { row, esperado, valores, correspondentes };
  });
  return { passou: linhas.every((linha) => linha.correspondentes.length > 0), linhas };
}

function runCandidate(candidate, measured, options = {}) {
  const quiet = options.quiet === true;
  if (!quiet) {
    console.log(`\ncandidata: ${candidate.name} (rotulo livre, sem efeito semantico)`);
    console.log(`alvo: ${candidate.target} (unico seletor da coluna confrontada)`);
    console.log("regime: DIRETO (contagem no grafo de Paley sobre GF(q) nao-primo)");
  }
  const avaliacao = avaliarCandidata(candidate, measured);
  for (const { row, esperado, valores, correspondentes } of avaliacao.linhas) {
    if (!quiet) {
      console.log(`q=${row.q} GF(${row.r}^${row.e}) c3=${row.c3} c4=${row.c4} esperado(${candidate.target})=${esperado} reps=${valores.map((v) => `(a=${v.a},b=${v.b})->${v.value}`).join(";")} match=${correspondentes.length}`);
    }
  }
  if (!quiet) {
    const multiplas = avaliacao.linhas.filter(({ valores }) => valores.length > 1);
    console.log("semantica_aceitacao: para cada q, existe ao menos uma representacao que reproduz a contagem; concordancia entre representacoes e relatada, nao exigida");
    console.log(`perfil_representacoes_multiplas: ${multiplas.map(({ row, valores, correspondentes }) => `q=${row.q} match=${correspondentes.length}/${valores.length}`).join("; ") || "nenhuma"}`);
    console.log(`veredito: ${avaliacao.passou ? "continua_valendo_em_nao_primo" : "nao_reproduz_contagem"} regra=existe_match_por_q`);
  }
  return avaliacao.passou;
}

function regression() {
  console.log("T-101 gate de tautologia CLI — regressao");
  console.log(`comando_regressao_c3: node codigo/gate-tautologia-cli.js --candidate-json '${C3_JSON}'`);
  console.log(`comando_regressao_c4: node codigo/gate-tautologia-cli.js --candidate-json '${C4_JSON}'`);
  const measured = computeCases();
  const first = measured[0];
  const groundTruth = first.c3 === 6n && first.c4 === 0n;
  console.log(`ground_truth_GF9: esperado_c3=6 obtido_c3=${first.c3} esperado_c4=0 obtido_c4=${first.c4} estado=${groundTruth ? "PASSOU" : "FALHOU"}`);
  if (!groundTruth) return 2;
  let countsOk = true;
  for (const row of measured) {
    const ok = row.c3 === CASES.find((x) => x.q === row.q).c3 && row.c4 === CASES.find((x) => x.q === row.q).c4;
    countsOk = countsOk && ok;
    console.log(`regressao_contagem q=${row.q} esperado=(${CASES.find((x) => x.q === row.q).c3},${CASES.find((x) => x.q === row.q).c4}) obtido=(${row.c3},${row.c4}) estado=${ok ? "PASSOU" : "FALHOU"}`);
  }
  const c3Ok = runCandidate(parseCandidate(C3_JSON), measured);
  const c4Ok = runCandidate(parseCandidate(C4_JSON), measured);
  const multiplasEsperadas = [25, 169, 289];
  const perfil = (json) => avaliarCandidata(parseCandidate(json), measured).linhas
    .filter(({ valores }) => valores.length > 1)
    .map(({ row, valores, correspondentes }) => ({ q: row.q, reps: valores.length, matches: correspondentes.length }));
  const perfilC3 = perfil(C3_JSON), perfilC4 = perfil(C4_JSON);
  const perfilOk = JSON.stringify(perfilC3) === JSON.stringify(multiplasEsperadas.map((q) => ({ q, reps: 2, matches: 2 })))
    && JSON.stringify(perfilC4) === JSON.stringify(multiplasEsperadas.map((q) => ({ q, reps: 2, matches: 1 })));
  console.log(`controle_semantica_existencial multiplas=${multiplasEsperadas.join(",")} c3=${perfilC3.map((x) => `${x.q}:${x.matches}/${x.reps}`).join(",")} c4=${perfilC4.map((x) => `${x.q}:${x.matches}/${x.reps}`).join(",")} estado=${perfilOk ? "PASSOU" : "FALHOU"}`);
  let missingOk = false, invalidOk = false, zeroOk = false;
  try { parseCandidate(undefined); } catch (error) { missingOk = /JSON/.test(error.message); }
  try { parseCandidate('{"name":"x","target":"c3","terms":[{"coef":"1","p":1}]}'); } catch (error) { invalidOk = /nao autorizada/.test(error.message); }
  try { parseCandidate('{"name":"x","target":"c3","terms":[{"coef":"1/0","q":1}]}'); } catch (error) { zeroOk = /coeficiente racional invalido|denominador zero/.test(error.message); }
  let targetMissingOk = false, targetUnknownOk = false;
  try { parseCandidate('{"name":"c3","terms":[{"coef":"1","q":1}]}'); } catch (error) { targetMissingOk = /target ausente ou desconhecido/.test(error.message); }
  try { parseCandidate('{"name":"c3","target":"c5","terms":[{"coef":"1","q":1}]}'); } catch (error) { targetUnknownOk = /target ausente ou desconhecido/.test(error.message); }
  console.log(`\ncontrole_argumento_ausente: ${missingOk ? "PASSOU" : "FALHOU"}`);
  console.log(`controle_variavel_nao_autorizada: ${invalidOk ? "PASSOU" : "FALHOU"}`);
  console.log(`controle_denominador_zero: ${zeroOk ? "PASSOU" : "FALHOU"}`);
  console.log(`controle_target_ausente: ${targetMissingOk ? "PASSOU" : "FALHOU"}`);
  console.log(`controle_target_desconhecido: ${targetUnknownOk ? "PASSOU" : "FALHOU"}`);
  // Renomeacao: monomios e target fixos, so o rotulo muda. Os rotulos incluem
  // "c3" e "c4" de proposito, porque eram exatamente eles que a versao anterior
  // usava como seletor oculto (RC-T-101, achado 1).
  const LABELS = ["c3", "c4", "renamed", "rotulo.qualquer-1"];
  const TERMS_BY_TARGET = { c3: JSON.parse(C3_JSON).terms, c4: JSON.parse(C4_JSON).terms };
  let renameOk = true;
  for (const target of ["c3", "c4"]) {
    const verdicts = LABELS.map((name) => runCandidate(
      parseCandidate(JSON.stringify({ name, target, terms: TERMS_BY_TARGET[target] })), measured, { quiet: true }));
    const stable = verdicts.every((v) => v === verdicts[0]);
    renameOk = renameOk && stable;
    console.log(`controle_renomeacao target=${target} rotulos=${LABELS.join(",")} vereditos=${verdicts.map((v) => (v ? "continua_valendo_em_nao_primo" : "nao_reproduz_contagem")).join(",")} estado=${stable ? "PASSOU" : "FALHOU"}`);
  }
  const passed = countsOk && c3Ok && c4Ok && missingOk && invalidOk && zeroOk
    && targetMissingOk && targetUnknownOk && renameOk && perfilOk;
  console.log(`estado_execucao: ${passed ? "passou" : "falhou"}`);
  console.log("limite_epistemologico: continuar valendo em GF(q) nao-primo e o veredito literal do gate; nao implica que a formula seja nova nem vazia.");
  return passed ? 0 : 2;
}

function main(argv) {
  if (argv.length === 1 && argv[0] === "--regression") return regression();
  const index = argv.indexOf("--candidate-json");
  if (index < 0 || !argv[index + 1]) {
    console.error("uso: gate-tautologia-cli.js --candidate-json '{\"name\":\"<rotulo>\",\"target\":\"c3|c4\",\"terms\":[{\"coef\":\"1/48\",\"q\":3}]}' | --regression");
    return 1;
  }
  try {
    const candidate = parseCandidate(argv[index + 1]);
    const measured = computeCases();
    const first = measured[0];
    console.log(`ground_truth_GF9: esperado_c3=6 obtido_c3=${first.c3} esperado_c4=0 obtido_c4=${first.c4} estado=${first.c3 === 6n && first.c4 === 0n ? "PASSOU" : "FALHOU"}`);
    return runCandidate(candidate, measured) ? 0 : 2;
  } catch (error) {
    console.error(`erro: ${error.message}`);
    return 1;
  }
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { avaliarCandidata, countCliques, evaluateCandidate, findField, parseCandidate, representations };
