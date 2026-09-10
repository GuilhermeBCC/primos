// T-175 reentrega 2: confere RC-T-175-r2 por rota independente da do parecer.
// #E(F_p) de E: y^2 = x^3 + 7 para todo primo p <= 1e7 (2, 3 e 7 de ma reducao, fora).
// Inerte (p = 2 mod 3): N_p = p + 1. Split (p = 1 mod 3): pelo simbolo de resto sextico,
// N_p = p + 1 + 2 Re(conj(chi) * pi), com pi primario (pi = 2 mod 3 em Z[w]) e chi = (4D/pi)_6,
// D = 7 (Ireland e Rosen, cap. 18, sec. 3). O parecer escolhe o traco por ordem de ponto;
// aqui nao ha ordem de ponto, Tonelli-Shanks nem Cornacchia: p = x^2 + 3y^2 sai por busca direta.
// Antes de medir, o programa confere pi(10^6), pi(10^7) e N_p por forca bruta em todo 7 < p <= 1e5.
"use strict";

function crivo(lim) {
  const composto = new Uint8Array(lim + 1);
  const primos = [];
  for (let i = 2; i <= lim; i++) {
    if (!composto[i]) { primos.push(i); for (let j = i * i; j <= lim; j += i) composto[j] = 1; }
  }
  return { primos, composto };
}

function powmod(b, e, m) {
  let r = 1;
  b %= m;
  while (e > 0) {
    if (e % 2 === 1) r = (r * b) % m;
    b = (b * b) % m;
    e = Math.floor(e / 2);
  }
  return r;
}

const mod = (a, m) => ((a % m) + m) % m;

// elementos de Z[w] como [c, d] = c + d*w, com w^2 = -1 - w
const mulZw = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c - b * d];
const conjZw = ([c, d]) => [c - d, -d];
const doisRe = ([c, d]) => 2 * c - d;
const normaZw = ([c, d]) => c * c - c * d + d * d;
const UNIDADES = [[1, 0], [-1, 0], [0, 1], [0, -1], [-1, -1], [1, 1]];

function representar(p) {
  for (let y = 1; 3 * y * y < p; y++) {
    const r = p - 3 * y * y;
    const x = Math.round(Math.sqrt(r));
    if (x * x === r) return [x, y];
  }
  throw new Error("sem representacao x^2 + 3y^2 para " + p);
}

function primario(p) {
  const [x, y] = representar(p);
  let z = [x + y, 2 * y];
  if (normaZw(z) !== p) throw new Error("norma " + p);
  const achados = [];
  for (let s = 0; s < 2; s++) {
    for (let k = 0; k < 3; k++) {
      if (mod(z[0], 3) === 2 && mod(z[1], 3) === 0) achados.push(z);
      z = [-z[1], z[0] - z[1]];
    }
    z = [-z[0], -z[1]];
  }
  if (achados.length !== 1) throw new Error("primario nao unico " + p);
  return achados[0];
}

function nSplit(p) {
  const pi = primario(p);
  const w = mod(-pi[0] * powmod(mod(pi[1], p), p - 2, p), p);
  if ((w * w + w + 1) % p !== 0) throw new Error("w nao e raiz cubica da unidade mod " + p);
  const r = powmod(28 % p, (p - 1) / 6, p);
  const chi = UNIDADES.find(([c, d]) => mod(c + d * w, p) === r);
  if (!chi) throw new Error("simbolo sextico fora das unidades " + p);
  return p + 1 + doisRe(mulZw(conjZw(chi), pi));
}

const nCurva = (p) => (p % 3 === 2 ? p + 1 : nSplit(p));

function bruto(p, conta) {
  conta.fill(0, 0, p);
  for (let y = 0; y < p; y++) conta[(y * y) % p]++;
  let n = 1;
  for (let x = 0; x < p; x++) n += conta[(((x * x) % p) * x + 7) % p];
  return n;
}

function fatorar(n) {
  const f = [];
  for (let d = 2; d * d <= n; d++) while (n % d === 0) { f.push(d); n /= d; }
  if (n > 1) f.push(n);
  return f;
}

// K_crit a partir de uma coluna de fracoes: numero de k iniciais com fracao >= t (t = 0: ate o primeiro zero)
function kCrit(col, t) {
  let k = 0;
  while (k < col.length && (t === 0 ? col[k] > 0 : col[k] >= t)) k++;
  return k;
}

const SAIDA_R = [0.2246, 0.0283, 0.00257, 0.000147, 0.000011, 0];
const SAIDA_N = [0.1629, 0.0147, 0.00088, 0.000041, 0, 0];

function main() {
  const LIM = 10_000_000, BRUTO = 100_000;
  const t0 = Date.now();
  const { primos, composto } = crivo(LIM);
  console.log("ground truth pi(1e6) =", primos.filter((p) => p <= 1e6).length, "(esperado 78498)");
  console.log("ground truth pi(1e7) =", primos.length, "(esperado 664579)");

  const conta = new Uint32Array(BRUTO + 1);
  let conf = 0, confSplit = 0;
  for (const p of primos) {
    if (p > BRUTO) break;
    if (p === 2 || p === 3 || p === 7) continue;
    const n = bruto(p, conta);
    if (nCurva(p) !== n) throw new Error(`diverge da forca bruta em p=${p}: ${nCurva(p)} x ${n}`);
    conf++;
    if (p % 3 === 1) confSplit++;
  }
  console.log(`forca bruta: ${conf} primos 7 < p <= ${BRUTO} iguais (${confSplit} split), zero divergencias`);

  const D = primos.length;
  const qs = primos.filter((q) => q <= 199);
  const R = [7, 13, 19, 31, 37, 43], NR = [5, 11, 17, 23, 29, 41];
  const cq = new Map(qs.map((q) => [q, 0]));
  const cR = Array(6).fill(0), cN = Array(6).fill(0);
  const nrImpares = qs.filter((q) => q > 3 && q % 3 === 2);
  let max = 0, split = 0, semQuadrado = 0;
  for (const p of primos) {
    if (p === 2 || p === 3 || p === 7) continue;
    const n = nCurva(p);
    if (n > max) max = n;
    for (const q of qs) if (n % q === 0) cq.set(q, cq.get(q) + 1);
    for (const [L, C] of [[R, cR], [NR, cN]]) {
      let a = 1;
      for (let k = 0; k < 6; k++) { a *= L[k]; if (n % a !== 0) break; C[k]++; }
    }
    if (p % 3 === 1) {
      split++;
      for (const q of nrImpares) if (n % q === 0 && n % (q * q) !== 0) semQuadrado++;
    }
  }
  console.log(`\nprimos <= 1e7: ${D} (denominador das fracoes, como na saida); max N_p = ${max}; teto de Hasse em 9999991 = ${(9999991 + 1 + 2 * Math.sqrt(9999991)).toFixed(1)}`);
  console.log(`split com q nao-ressonante impar <= 199 dividindo N_p sem q^2: ${semQuadrado} (em ${split} primos split)`);

  console.log("\nFase 3, q1..qk = k menores de cada classe");
  console.log("k | R contagem frac saida razao | N contagem frac saida razao");
  for (let k = 0; k < 6; k++) {
    const fr = cR[k] / D, fn = cN[k] / D;
    const rr = fr > 0 ? (SAIDA_R[k] / fr).toFixed(3) : "-", rn = fn > 0 ? (SAIDA_N[k] / fn).toFixed(3) : "-";
    console.log(`${k + 1} | ${cR[k]} ${fr.toPrecision(4)} ${SAIDA_R[k]} ${rr} | ${cN[k]} ${fn.toPrecision(4)} ${SAIDA_N[k]} ${rn}`);
  }

  const fr = (q) => cq.get(q) / D;
  for (const alvo of [0.2246, 0.1629]) {
    const perto = qs.slice().sort((a, b) => Math.abs(fr(a) - alvo) - Math.abs(fr(b) - alvo)).slice(0, 2);
    console.log(`q <= 199 mais perto de ${alvo}: ` + perto.map((q) => `q=${q} ${fr(q).toFixed(4)}`).join("; "));
  }

  console.log("\nFase 2, excesso = frac / f_pred");
  for (const [nome, s, plato] of [["R", 1, 1.40], ["N", 2, 0.60]]) {
    const L = qs.filter((q) => q > 3 && q % 3 === s);
    for (const [rot, f] of [["1/q", (q) => q], ["1/(q-1)", (q) => q - 1]]) {
      const e = L.map((q) => fr(q) * f(q));
      const m = e.reduce((a, b) => a + b) / e.length;
      const dp = Math.sqrt(e.reduce((a, b) => a + (b - m) ** 2, 0) / (e.length - 1));
      console.log(`${nome} (${L.length} q) f_pred=${rot}: media ${m.toFixed(3)} dp ${dp.toFixed(3)} min ${Math.min(...e).toFixed(3)} max ${Math.max(...e).toFixed(3)}; |media - ${plato.toFixed(2)}| / dp = ${(Math.abs(m - plato) / dp).toFixed(2)}`);
    }
  }

  console.log("\nzeros sem traco nenhum (so inertes podem ter q^2-livre; split exigiria o quadrado do produto)");
  const p4 = 5 * 11 * 17 * 23, p5 = p4 * 29;
  console.log(`k=4 N: produto ${p4}, quadrado ${p4 * p4} > teto de Hasse`);
  const inertes4 = primos.filter((p) => (p + 1) % (3 * p4) === 0).length;
  console.log(`k=4 N: primos p <= 1e7 com p = -1 mod ${3 * p4} (inertes com ${p4} | p+1): ${inertes4}; pela curva: ${cN[3]}`);
  const cand = [];
  for (let m = 1; p5 * m - 1 <= LIM; m++) {
    const p = p5 * m - 1;
    if (p % 2 === 1 && p % 3 === 2) cand.push(`${p} = ${fatorar(p).join(" * ")}${composto[p] ? " composto" : " PRIMO"}`);
  }
  console.log(`k=5 N: candidatos inertes p = ${p5}m - 1 <= 1e7: ${cand.join(", ")}`);

  console.log("\nK_crit(R)/K_crit(N) lidos da tabela da Fase 3 da saida");
  console.log(`ate o primeiro zero: ${kCrit(SAIDA_R, 0)}/${kCrit(SAIDA_N, 0)}`);
  for (const t of [0.00001, 0.000011, 0.00002, 0.000041, 0.00005, 0.0001, 0.000147, 0.0002, 0.00088, 0.001]) {
    console.log(`limiar t = ${t}: ${kCrit(SAIDA_R, t)}/${kCrit(SAIDA_N, t)}`);
  }
  const lo = Math.max(SAIDA_R[4], SAIDA_N[3]), hi = Math.min(SAIDA_R[3], SAIDA_N[2]);
  console.log(`faixa que da 4/3: ${lo} < t <= ${hi}`);
  console.log(`K_crit pela curva ate o primeiro zero: ${kCrit(cR, 0)}/${kCrit(cN, 0)}`);
  console.error(`tempo de parede: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}

module.exports = { crivo, powmod, primario, nSplit, nCurva, bruto, fatorar, kCrit };

if (require.main === module) main();
