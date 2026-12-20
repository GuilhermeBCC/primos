// research-meta
// id: T-212-codigo-modelo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-04
// atualizado_em: 2026-10-04
//
// T-212 — modelo P(p) de RES-T-082 secao 2.3 avaliado primo a primo (pi exato), e utilidades
// inteiras exatas. NAO conta divisores de C(N,M): isso e de contagem.js.
//
//   P(p) = 1 - 2^{-(J-1)} (1 - f_J(p)),  J = max{ j : p^j <= N } (comparacao inteira),
//   f_J(p) = floor(N/p^J) - floor(M/p^J) - floor(R/p^J)  (parcela J de Legendre, em {0,1}).
//
// Todos os inteiros ficam abaixo de 2^53 (N <= 10^10 na grade; p^J <= N); a funcao
// conferirFaixa aborta se nao ficarem.
//
// Uso: node modelo.js ponto --n 50 --k 1000000   (imprime E, V, pi(sqrt N) do ponto)
'use strict';

const fs = require('fs');
const crypto = require('crypto');

function sha256LF(caminho) {
  const bruto = fs.readFileSync(caminho);
  const lf = Buffer.from(bruto.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
  return crypto.createHash('sha256').update(lf).digest('hex');
}

// crivo de Eratostenes simples (Uint8Array), primos ate lim inclusive
function crivo(lim) {
  const comp = new Uint8Array(lim + 1);
  let conta = 0;
  for (let i = 2; i <= lim; i++) {
    if (comp[i]) continue;
    conta++;
    if (i <= Math.floor(lim / i)) for (let j = i * i; j <= lim; j += i) comp[j] = 1;
  }
  const primos = new Uint32Array(conta);
  let q = 0;
  for (let i = 2; i <= lim; i++) if (!comp[i]) primos[q++] = i;
  return primos;
}

function piDe(primos, x) {
  let lo = 0;
  let hi = primos.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (primos[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const quoc = (a, b) => (a - (a % b)) / b; // floor(a/b), inteiros >= 0 exatos

// raiz inteira: maior s com s*s <= N
function isqrt(N) {
  let s = Math.floor(Math.sqrt(N));
  while (s * s > N) s--;
  while ((s + 1) * (s + 1) <= N) s++;
  return s;
}

function conferirFaixa(N) {
  if (!Number.isSafeInteger(N) || N * 2 > Number.MAX_SAFE_INTEGER) throw new Error('N fora da faixa segura de Number: ' + N);
}

// J(p) e a lista de parcelas de Legendre d_j, j = 1..J
function parcelas(N, M, R, p) {
  const d = [];
  let pj = p;
  while (pj <= N) {
    d.push(quoc(N, pj) - quoc(M, pj) - quoc(R, pj));
    if (pj > Math.floor(N / p) + 1) break; // proxima potencia passaria de N (evita estouro)
    pj *= p;
  }
  return d; // d.length = J
}

// probabilidade-modelo P(p) e J
function Pmodelo(N, M, R, p) {
  const d = parcelas(N, M, R, p);
  const J = d.length;
  const fJ = d[J - 1];
  if (fJ !== 0 && fJ !== 1) throw new Error('parcela fora de {0,1}');
  return { J, fJ, P: 1 - Math.pow(2, -(J - 1)) * (1 - fJ), d };
}

// E, V e decomposicao por J sobre os primos p <= sqrt(N)
function modeloPonto(primos, n, m, k) {
  const N = n * k;
  const M = m * k;
  const R = N - M;
  conferirFaixa(N);
  const raiz = isqrt(N);
  if (primos[primos.length - 1] < raiz) throw new Error('crivo nao cobre sqrt(N)');
  let E = 0;
  let V = 0;
  let piRaiz = 0;
  const porJ = {};
  for (let i = 0; i < primos.length; i++) {
    const p = primos[i];
    if (p > raiz) break;
    piRaiz++;
    const { J, P } = Pmodelo(N, M, R, p);
    E += P;
    V += P * (1 - P);
    const chave = J >= 3 ? 'J>=3' : 'J=' + J;
    if (!porJ[chave]) porJ[chave] = { primos: 0, E: 0, V: 0 };
    porJ[chave].primos++;
    porJ[chave].E += P;
    porJ[chave].V += P * (1 - P);
  }
  return { n, m, k, N, M, R, raiz, piRaiz, E, V, porJ };
}

module.exports = { sha256LF, crivo, piDe, quoc, isqrt, conferirFaixa, parcelas, Pmodelo, modeloPonto };

if (require.main === module) {
  const a = {};
  const argv = process.argv.slice(2);
  for (let i = 1; i < argv.length; i += 2) a[argv[i].replace(/^--/, '')] = argv[i + 1];
  if (argv[0] !== 'ponto') {
    process.stderr.write('uso: node modelo.js ponto --n N --k K [--m 1]\n');
    process.exitCode = 2;
  } else {
    const n = Number(a.n);
    const m = Number(a.m || 1);
    const k = Number(a.k);
    const primos = crivo(isqrt(n * k) + 10);
    process.stdout.write(JSON.stringify(modeloPonto(primos, n, m, k), null, 2) + '\n');
  }
}
