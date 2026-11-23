// research-meta
// id: research.tarefas.T-288.outbox.codigo.ruido-kummer-componentes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
//
// T-288 / OP-981. Codigo proprio, independente de forma-fechada-ruido*.js (nao importa nada deles).
//
// OBJETO. Para pesos inteiros w_j (k partes), N = n*sum(w), x_j = w_j*n, v_p = v_p(N!/prod x_j!):
//   C(N) = (1/sqrt N) * sum_{p<=sqrt N} v_p * ln p,   v_p = sum_{i>=1} g(N/p^i),
//   g(u) = floor(u) - sum_j floor(theta_j u),  theta_j = w_j / sum(w).
// Decomposicao por i: S_i(N) = sum_{p<=N^(1/i)} ln p * g(N/p^i)  (p^i <= N; g=0 abaixo disso).
//
// PRE-REGISTRO (escrito antes de qualquer medicao desta execucao).
//  H: C(N) = (k-1)/2 + c_2 + sum_{i>=3} c_i N^(1/i-1/2) + o(N^(-1/6)) com c_i = -zeta(1/i)(sum theta^(1/i) - 1)
//     [c_1-termo (k-1)/2 = media de g, passo 1 = hipotese H1; i=2 e teorema (ver resultado.md)].
//  Sucesso (apoiada): para N >= 1e13, |C/pred - 1| <= 0,3 % em todos os casos e |media dos residuos| <= 0,1 %,
//     sem deriva monotona com N na faixa 1e12..8e15.
//  Morte: (a) |C/pred - 1| > 0,5 % em N >= 1e14 em algum caso, ou (b) residuo medio >= 0,2 % com mesmo sinal em
//     todos os casos nas tres maiores escalas, ou (c) passo 1 falso: |S_1/sqrt N - (k-1)/2| nao decresce de 1e12 a 8e15.
//  Rigor pretendido: R2 (numerico + prova do passo 2; passo 1 condicional).
//
// Uso: node ruido-kummer-componentes.js [curto]   (completo: crivo ate 1e8, N ate ~8e15; alguns minutos)
'use strict';
const CURTO = process.argv[2] === 'curto';
const NMAX = CURTO ? 1e12 : 8e15;
const LIM = Math.floor(Math.sqrt(NMAX)) + 2;
const SIEVE = Math.max(LIM, CURTO ? 1e7 : 1e8);

// ---------- crivo ----------
const comp = new Uint8Array(SIEVE + 1);
for (let i = 2; i * i <= SIEVE; i++) if (!comp[i]) for (let j = i * i; j <= SIEVE; j += i) comp[j] = 1;
const P = [];
for (let i = 2; i <= SIEVE; i++) if (!comp[i]) P.push(i);

// ---------- floor exato ----------
function fl(a, q) { let f = Math.floor(a / q); const r = a - f * q; if (r < 0) f--; else if (r >= q) f++; return f; }
function g(N, xs, q) { let v = fl(N, q); for (const x of xs) v -= fl(x, q); return v; }
// ground truth 2: v_p por BigInt (multinomial exato) contra Legendre-por-g, N pequeno
function vpBig(N, xs, p) { // v_p(N!/prod xs!) por fatoriais BigInt
  const fat = n => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return f; };
  let M = fat(N); for (const x of xs) M /= fat(x);
  let v = 0; const bp = BigInt(p); while (M % bp === 0n) { M /= bp; v++; } return v;
}
function vpLeg(N, xs, p) { let v = 0; for (let q = p; q <= N; q *= p) v += g(N, xs, q); return v; }
function sp(a, p) { let s = 0; while (a > 0) { s += a % p; a = (a - (a % p)) / p; } return s; }
// ---------- zeta(s), s real != 1, por Euler-Maclaurin (independente da serie eta) ----------
const B2k = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510];
function zeta(s) {
  const M = 30; let t = 0; for (let n = 1; n < M; n++) t += n ** -s;
  t += M ** (1 - s) / (s - 1) + 0.5 * M ** -s;
  let fat = 1, rising = s; // termo k: B2k/(2k)! * s(s+1)...(s+2k-2) * M^(-s-2k+1)
  for (let k = 1; k <= B2k.length; k++) {
    fat *= (2 * k - 1) * (2 * k); // (2k)!
    if (k > 1) rising *= (s + 2 * k - 3) * (s + 2 * k - 2);
    t += B2k[k - 1] / fat * rising * M ** (-s - 2 * k + 1);
  }
  return t;
}

// ---------- ground truth (AGENTS/papel secao 3) ----------
function verificarGroundTruth() {
function piDe(x) { let c = 0; for (const p of P) { if (p > x) break; c++; } return c; }
function psiDe(x) { let s = 0; for (const p of P) { if (p > x) break; let q = p; while (q <= x) { s += Math.log(p); q *= p; } } return s; }
const gt = [];
const TAB = [[1e6, 78498], [1e7, 664579], [1e8, 5761455]];
let ok = true;
for (const [x, v] of TAB) { if (x > SIEVE) continue; const got = piDe(x); gt.push(`pi(${x.toExponential(0)})=${got} esperado ${v} ${got === v ? 'OK' : 'FALHOU'}`); if (got !== v) ok = false; }
gt.push(`psi(1e6)/1e6=${(psiDe(1e6) / 1e6).toFixed(4)} (esperado ~0,9996)`);
if (SIEVE >= 1e8) gt.push(`psi(1e8)/1e8=${(psiDe(1e8) / 1e8).toFixed(5)} (esperado ~1,0000)`);


let multOK = true, multN = 0;
for (const xs of [[3, 4], [10, 10], [20, 30, 50], [7, 14, 28], [100, 1], [60, 60, 60, 60]]) {
  const N = xs.reduce((a, b) => a + b, 0);
  for (const p of P) { if (p > N) break; if (vpBig(N, xs, p) !== vpLeg(N, xs, p)) multOK = false; multN++; }
}
gt.push(`v_p Legendre-por-g == BigInt (6 multinomiais, ${multN} pares (multinomial,p)): ${multOK ? 'OK' : 'FALHOU'}`);
// ground truth 3: digitos de Kummer (soma de digitos) contra Legendre-por-g, N ~ 1e9
let kumOK = true, kumN = 0;
for (const xs of [[3e8, 7e8], [4e8, 6e8], [1e8, 2e8, 4e8]]) {
  const N = xs.reduce((a, b) => a + b, 0);
  for (const p of P) { if (p > 40000) break; const v1 = vpLeg(N, xs, p); let s = -sp(N, p); for (const x of xs) s += sp(x, p); const v2 = s / (p - 1); if (v1 !== v2) kumOK = false; kumN++; }
}
gt.push(`v_p Legendre-por-g == digitos (Kummer/soma de digitos), N=1e9, ${kumN} pares: ${kumOK ? 'OK' : 'FALHOU'}`);

gt.push(`controle zeta(1/2)=${ZH.toFixed(12)} (tabelado -1,460354508810); zeta(2)=${zeta(2).toFixed(10)} (pi^2/6=${(Math.PI ** 2 / 6).toFixed(10)}); zeta(0)=${zeta(1e-12).toFixed(6)} (esperado -0,5)`);
const zetaOK = Math.abs(ZH + 1.4603545088095868) < 1e-10 && Math.abs(zeta(2) - Math.PI ** 2 / 6) < 1e-10;
if (!ok || !multOK || !kumOK || !zetaOK) { console.log(gt.join('\n')); console.log('GROUND TRUTH FALHOU: nenhum resultado vale'); process.exit(1); }
return gt;
}
const ZH = zeta(0.5);

// ---------- previsoes ----------
const somaRaiz = (th, s) => th.reduce((a, t) => a + t ** s, 0) - 1;
const ci = (th, i) => -zeta(1 / i) * somaRaiz(th, 1 / i);               // coeficiente de N^(1/i-1/2)
const c2 = th => ci(th, 2);                                              // = -zeta(1/2)(sum sqrt theta - 1)
const lim = th => (th.length - 1) / 2 + c2(th);
const cauda = (th, N) => { let s = 0; for (let i = 3; N ** (1 / i) >= 2; i++) s += ci(th, i) * N ** (1 / i - 0.5); return s; };
const pred = (th, N) => lim(th) + cauda(th, N);

// ---------- medida por componente ----------
function medir(w, n) {
  const m = w.reduce((a, b) => a + b, 0), N = m * n, xs = w.map(x => x * n), r = Math.sqrt(N);
  const S = [0, 0, 0, 0]; // S[1], S[2], S[3] = soma i>=3
  for (const p of P) {
    if (p > r) break;
    const lp = Math.log(p); let i = 1;
    for (let q = p; q <= N; q *= p, i++) S[Math.min(i, 3)] += lp * g(N, xs, q);
  }
  return { N, C: (S[1] + S[2] + S[3]) / r, s1: S[1] / r, s2: S[2] / r, s3: S[3] / r };
}

// distribuicao esperada de g sobre um periodo (exata) e empirica de g(N/p) com peso ln p, p em (sqrt N/L, sqrt N]
function distEsperada(w) {
  const m = w.reduce((a, b) => a + b, 0), pts = new Set();
  for (let a = 0; a < m; a++) pts.add(a);
  for (const wj of w) for (let a = 0; a < wj; a++) pts.add(a * m / wj);
  const bs = [...pts].sort((a, b) => a - b); bs.push(m);
  const d = {};
  for (let i = 0; i + 1 < bs.length; i++) { const u = (bs[i] + bs[i + 1]) / 2; let v = Math.floor(u) - w.reduce((s, wj) => s + Math.floor(wj * u / m + 1e-12), 0); d[v] = (d[v] || 0) + (bs[i + 1] - bs[i]) / m; }
  return d;
}
function distEmpirica(w, n, L) {
  const m = w.reduce((a, b) => a + b, 0), N = m * n, xs = w.map(x => x * n), r = Math.sqrt(N), d = {}; let tot = 0;
  for (const p of P) { if (p > r) break; if (p <= r / L) continue; const v = g(N, xs, p), lp = Math.log(p); d[v] = (d[v] || 0) + lp; tot += lp; }
  for (const v in d) d[v] /= tot; return d;
}
const tv = (a, b) => { const ks = new Set([...Object.keys(a), ...Object.keys(b)]); let s = 0; for (const k of ks) s += Math.abs((a[k] || 0) - (b[k] || 0)); return s / 2; };

function principal() {
const gt = verificarGroundTruth();
// ---------- casos ----------
const CASOS = [
  ['binom 1/2 (ancora C-091)', [1, 1]], ['binom 2/5', [2, 3]], ['binom 3/7', [3, 4]], ['binom 1/3', [1, 2]], ['binom 1/10', [1, 9]],
  ['binom 1/7 [novo]', [1, 6]], ['binom 5/11 [novo]', [5, 6]], ['binom 3/10 [novo]', [3, 7]], ['binom 7/13 [novo]', [7, 6]], ['binom 1/20 [novo]', [1, 19]],
  ['central k=3', [1, 1, 1]], ['central k=4', [1, 1, 1, 1]], ['central k=6', [1, 1, 1, 1, 1, 1]], ['central k=7 [novo]', [1, 1, 1, 1, 1, 1, 1]],
  ['multi 1:2:4', [1, 2, 4]], ['multi 1:1:2 [novo]', [1, 1, 2]], ['multi 1:2:3:4 [novo]', [1, 2, 3, 4]], ['multi 2:3:5 [novo]', [2, 3, 5]],
];
const EXPS = CURTO ? [8, 10, 12] : [8, 10, 12, 13, 14, 15, 15.9];
const pc = x => (100 * x).toFixed(2) + '%';
const out = [];
out.push('# ruido-kummer-componentes.js - saida (T-288)'); out.push(`modo=${CURTO ? 'curto' : 'completo'} crivo<=${SIEVE} nprimos=${P.length}`);
out.push('## ground truth'); out.push(...gt);
out.push('');
out.push('## tabela A: C(N), previsao corrigida e componentes. rel = C/pred-1; relLim = C/lim-1');
out.push('caso | k | lim | N | C(N) | pred(N)=lim+cauda(i>=3) | rel | relLim | S1/sqrtN (alvo (k-1)/2) | S2/sqrtN (alvo c2) | S3+/sqrtN (alvo cauda)');
const resid = {}; // para a tabela de criterio
for (const [nome, w] of CASOS) {
  const m = w.reduce((a, b) => a + b, 0), th = w.map(x => x / m), L = lim(th);
  for (const e of EXPS) {
    const n = Math.floor(10 ** e / m); if (m * n > NMAX) continue;
    const R = medir(w, n), pr = pred(th, R.N), ca = cauda(th, R.N);
    (resid[nome] = resid[nome] || []).push({ e, N: R.N, rel: R.C / pr - 1, relLim: R.C / L - 1, r1: R.s1 - (th.length - 1) / 2, r2: R.s2 - c2(th), r3: R.s3 - ca });
    out.push(`${nome} | ${th.length} | ${L.toFixed(5)} | ${R.N} | ${R.C.toFixed(5)} | ${pr.toFixed(5)} | ${pc(R.C / pr - 1)} | ${pc(R.C / L - 1)} | ${R.s1.toFixed(5)} (${((th.length - 1) / 2).toFixed(4)}) | ${R.s2.toFixed(5)} (${c2(th).toFixed(5)}) | ${R.s3.toFixed(5)} (${ca.toFixed(5)})`);
  }
}
out.push('');
out.push('## tabela B: erro absoluto por componente (medido - alvo), em unidades de sqrt N: r1 = S1/sqrtN-(k-1)/2 [passo 1], r2 = S2/sqrtN-c2 [passo 2, teorema], r3 = S3+/sqrtN-cauda [heuristica i>=3]');
out.push('caso | N | r1 | r2 | r3 | r1*N^(1/4) | r2*N^(1/4)');
for (const nome in resid) for (const x of resid[nome]) out.push(`${nome} | ${x.N} | ${x.r1.toExponential(3)} | ${x.r2.toExponential(3)} | ${x.r3.toExponential(3)} | ${(x.r1 * x.N ** 0.25).toFixed(3)} | ${(x.r2 * x.N ** 0.25).toFixed(3)}`);
out.push('');
out.push('## tabela C: criterio pre-registrado, por escala. rel = C/pred-1 (media sobre os casos, min, max, nr de casos com rel>0)');
for (const e of EXPS) {
  const v = []; for (const nome in resid) { const x = resid[nome].find(z => z.e === e); if (x) v.push(x.rel); }
  if (!v.length) continue;
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  out.push(`N~1e${e}: casos=${v.length} media=${pc(mean)} min=${pc(Math.min(...v))} max=${pc(Math.max(...v))} maxabs=${pc(Math.max(...v.map(Math.abs)))} positivos=${v.filter(z => z > 0).length}/${v.length}`);
}
out.push('');
out.push('## tabela D: variacao de N perto de 1e14 (flutuacao; 8 valores de n, N entre 1e14 e 2e14)');
const FLU = CURTO ? [] : [['binom 1/2', [1, 1]], ['binom 2/5', [2, 3]], ['central k=3', [1, 1, 1]], ['multi 1:2:4', [1, 2, 4]]];
for (const [nome, w] of FLU) {
  const m = w.reduce((a, b) => a + b, 0), th = w.map(x => x / m), rs = [];
  for (let j = 0; j < 8; j++) { const n = Math.floor(1e14 * (1 + j / 7) / m); const R = medir(w, n); rs.push(R.C / pred(th, R.N) - 1); }
  const mu = rs.reduce((a, b) => a + b, 0) / 8, sd = Math.sqrt(rs.reduce((a, b) => a + (b - mu) ** 2, 0) / 7);
  out.push(`${nome}: rel por N = [${rs.map(pc).join(', ')}] media=${pc(mu)} dp=${pc(sd)}`);
}
out.push('');
out.push('## tabela E: passo 1, distribuicao de g(N/p) (peso ln p, p em (sqrt N/L, sqrt N]) contra a esperada por periodo; TV = distancia de variacao total');
const DST = CURTO ? [['binom 1/2', [1, 1]]] : [['binom 1/2', [1, 1]], ['binom 2/5', [2, 3]], ['central k=3', [1, 1, 1]], ['multi 1:2:4', [1, 2, 4]], ['multi 1:2:3:4', [1, 2, 3, 4]]];
for (const [nome, w] of DST) {
  const m = w.reduce((a, b) => a + b, 0), ex = distEsperada(w);
  for (const e of CURTO ? [12] : [10, 12, 14, 15.9]) for (const L of [4, 16]) {
    const n = Math.floor(10 ** e / m); if (m * n > NMAX) continue;
    out.push(`${nome} N~1e${e} L=${L}: TV=${tv(ex, distEmpirica(w, n, L)).toExponential(2)} esperada=${JSON.stringify(Object.fromEntries(Object.entries(ex).map(([a, b]) => [a, +b.toFixed(5)])))}`);
  }
}
console.log(out.join('\n'));
}
if (require.main === module) principal();

// interface reutilizavel (o modulo executa a medicao ao ser carregado; use apenas como referencia de nomes)
module.exports = { zeta, ci, c2, lim, cauda, pred, medir, g, fl };
