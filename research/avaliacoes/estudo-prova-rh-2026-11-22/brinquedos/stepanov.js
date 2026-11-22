// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.stepanov
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Metodo de Stepanov (classico) para y^2 = f(x) em F_p, f monico livre de quadrados, d = grau impar, g = (p-1)/2.
//
//   R(x) = f^m * soma_{j<J} (r_j(x) + s_j(x) f^g) x^(p j),      grau r_j, s_j <= D < (p-d)/2
//
// 1. R != 0: os blocos tem restos de grau disjuntos mod p.
// 2. Nos pontos com f^g = a vale x^p = x, e a derivada de Hasse de ordem 0<k<p de x^(pj) e zero.
//    Exigir que as m primeiras derivadas zerem ali e um sistema linear com menos equacoes que incognitas.
// 3. Logo cada ponto com chi(f)=a, e cada raiz de f, e zero de R com multiplicidade >= m:
//       m (S_a + r0) <= grau R.
// 4. a=+1 da o teto de N = 2 S_+ + r0; a=-1 (curva torcida) da o piso.
'use strict';
const inv = (a, p) => { let r = 1, e = p - 2; while (e) { if (e & 1) r = r * a % p; a = a * a % p; e >>= 1; } return r; };
const mul = (a, b, p) => {
  if (!a.length || !b.length) return [];
  const r = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) if (a[i]) for (let j = 0; j < b.length; j++) r[i + j] = (r[i + j] + a[i] * b[j]) % p;
  return r;
};
const val = (f, x, p) => f.reduceRight((s, c) => (s * x + c) % p, 0);

function parametros(q, d, m) {
  let D = Math.ceil((q - d) / 2) - 1;
  const T = (d - 1) * m * (m - 1) / 2;
  if (2 * (D + 1) <= m) return null;
  const J = Math.floor((m * D + T) / (2 * (D + 1) - m)) + 1;
  // menor D que ainda deixa incognitas > equacoes
  if (2 * J > m) D = Math.min(D, Math.max(0, Math.floor((T + m * J - 2 * J) / (2 * J - m)) + 1));
  const grau = m * d + (q - 1) / 2 * d + D + q * (J - 1);
  return { m, J, D, inc: 2 * J * (D + 1), eq: m * (D + J) + T, grau, erro: 2 * grau / m - q };
}
function melhor(q, d) {
  let b = null;
  for (let m = 1; m < q && m <= 4 * Math.sqrt(q) + 5; m = Math.max(m + 1, Math.floor(m * 1.002))) {
    const r = parametros(q, d, m);
    if (r && (!b || r.erro < b.erro)) b = r;
  }
  return b;
}

function certificado(p, f, a, { m, J, D, eq, inc }) {
  const d = f.length - 1, g = (p - 1) / 2, pf = [[1]];
  while (pf.length <= m + g) pf.push(mul(pf[pf.length - 1], f, p));
  const df = f.slice(1).map((c, i) => c * (i + 1) % p);
  const Ps = [m, m + g].map(e => {
    const P = [[1]];
    for (let l = 0; l + 1 < m; l++) {
      const u = mul(f, P[l].slice(1).map((c, i) => c * (i + 1) % p), p), v = mul(df, P[l], p), k = inv(l + 1, p);
      const n = new Array(Math.max(u.length, v.length)).fill(0);
      for (let i = 0; i < n.length; i++) n[i] = ((u[i] || 0) + ((e - l) % p) * (v[i] || 0)) * k % p;
      P.push(n);
    }
    return P;
  });
  const C = [[1]];
  for (let i = 1; i <= D; i++) C.push(Array.from({ length: i + 1 }, (_, k) => ((C[i - 1][k - 1] || 0) + (C[i - 1][k] || 0)) % p));
  const M = Array.from({ length: eq }, () => new Int32Array(inc));
  let lin = 0;
  for (let k = 0; k < m; k++) {
    for (let t = 0; t < 2; t++) {
      const sinal = t && a < 0 ? p - 1 : 1, termos = [];
      for (let l = 0; l <= k; l++) termos.push(mul(Ps[t][l], pf[k - l], p));
      for (let i = 0; i <= D; i++) for (let l = Math.max(0, k - i); l <= k; l++) {
        const z = C[i][k - l] * sinal % p, T = termos[l];
        for (let u = 0; u < T.length; u++) if (T[u]) {
          const v = T[u] * z % p;
          for (let j = 0; j < J; j++) {
            const L = M[lin + u + i - k + l + j], c = 2 * (j * (D + 1) + i) + t;
            L[c] = (L[c] + v) % p;
          }
        }
      }
    }
    lin += D + k * (d - 1) + J;
  }
  // um vetor do nucleo: elimina ate a primeira coluna livre
  const piv = []; let livre = -1, r = 0;
  for (let c = 0; c < inc; c++) {
    let s = r; while (s < eq && M[s][c] === 0) s++;
    if (s >= eq) { livre = c; break; }
    [M[r], M[s]] = [M[s], M[r]];
    const L = M[r], z = inv(L[c], p);
    for (let j = c; j < inc; j++) L[j] = L[j] * z % p;
    for (let i = r + 1; i < eq; i++) if (M[i][c]) {
      const h = p - M[i][c], Q = M[i];
      for (let j = c; j < inc; j++) if (L[j]) Q[j] = (Q[j] + h * L[j]) % p;
    }
    piv.push(c); r++;
  }
  const v = new Array(inc).fill(0); v[livre] = 1;
  for (let i = r - 1; i >= 0; i--) {
    let s = 0; for (let j = piv[i] + 1; j <= livre; j++) if (v[j]) s = (s + M[i][j] * v[j]) % p;
    v[piv[i]] = (p - s) % p;
  }
  const monta = w => {
    const R = new Array(m * d + g * d + D + p * (J - 1) + 1).fill(0);
    for (let c = 0; c < inc; c++) if (w[c]) {
      const t = c % 2, b = c >> 1, des = b % (D + 1) + p * Math.floor(b / (D + 1));
      pf[m + t * g].forEach((x, i) => { R[i + des] = (R[i + des] + x * w[c]) % p; });
    }
    while (R.length && !R[R.length - 1]) R.pop();
    return R;
  };
  const estragado = v.slice(); estragado[0] = (estragado[0] + 1) % p;
  return { R: monta(v), ruim: monta(estragado) };
}
// verificador burro: nao sabe nada da construcao, so divide R por (x-x0) varias vezes
function multiplicidade(R, x0, p, max) {
  let A = R;
  for (let k = 0; k < max; k++) {
    if (!A.length) return max;
    const Q = new Array(A.length - 1); let s = 0;
    for (let i = A.length - 1; i >= 0; i--) { s = (s * x0 + A[i]) % p; if (i) Q[i - 1] = s; }
    if (s) return k;
    A = Q;
  }
  return max;
}
function classes(p, f) {
  const qr = new Array(p).fill(-1); qr[0] = 0;
  for (let i = 1; i < p; i++) qr[i * i % p] = 1;
  return Array.from({ length: p }, (_, x) => qr[val(f, x, p)]);
}
function confere(p, f, par) {
  const cl = classes(p, f), N = cl.reduce((s, c) => s + 1 + c, 0), o = { ok: true, N, pegouRuim: true, outroLado: Infinity };
  for (const a of [1, -1]) {
    const { R, ruim } = certificado(p, f, a, par), alvo = [], outros = [];
    cl.forEach((c, x) => (c === -a ? outros : alvo).push(x));
    const grau = R.length - 1, teto = Math.floor(grau / par.m);
    if (!R.length || grau > par.grau || alvo.some(x => multiplicidade(R, x, p, par.m) < par.m) || alvo.length > teto) o.ok = false;
    if (alvo.length && alvo.every(x => multiplicidade(ruim, x, p, par.m) >= par.m)) o.pegouRuim = false;
    for (const x of outros) o.outroLado = Math.min(o.outroLado, multiplicidade(R, x, p, par.m));
    const r0 = cl.filter(c => c === 0).length;
    if (a === 1) o.alto = 2 * teto - r0; else o.baixo = 2 * p - 2 * teto + r0;
  }
  return o;
}

console.log('== A. certificados explicitos');
for (const [p, f] of [[101, [3, 2, 0, 1]], [211, [3, 2, 0, 1]], [101, [3, 2, 0, 0, 0, 1]]]) {
  const b = melhor(p, f.length - 1), t = Date.now(), o = confere(p, f, b);
  console.log(`p=${p} d=${f.length - 1} m=${b.m} J=${b.J} D=${b.D} incognitas=${b.inc} equacoes=${b.eq} grau<=${b.grau} | ok=${o.ok} | PROVADO ${o.baixo} <= N <= ${o.alto} | contado N=${o.N} | R estragado reprovado=${o.pegouRuim} | menor mult. no lado errado=${o.outroLado} | ${Date.now() - t}ms`);
}

console.log('== B. todas as curvas cubicas em p pequeno');
for (const p of [31, 43]) {
  const b = melhor(p, 3); let n = 0, falhas = 0, naoPegou = 0, pior = 0;
  for (let A = 0; A < p; A++) for (let B = 0; B < p; B++) {
    if ((4 * A * A * A + 27 * B * B) % p === 0) continue;
    const o = confere(p, [B, A, 0, 1], b); n++;
    if (!o.ok || o.N < o.baixo || o.N > o.alto) falhas++;
    if (!o.pegouRuim) naoPegou++;
    pior = Math.max(pior, Math.abs(o.N - p));
  }
  console.log(`p=${p} m=${b.m}: curvas=${n} falhas=${falhas} estragado_nao_pego=${naoPegou} | pior erro real=${pior} | erro provado=${b.erro.toFixed(2)}`);
}

console.log('== C. quanto de multiplicidade usar, p=10007 d=3 (erro trivial = p)');
for (const m of [1, 2, 4, 8, 16, 32, 64, 100, 128, 256, 512, 1024, 2048]) {
  const r = parametros(10007, 3, m);
  console.log(`m=${m} erro provado=${r ? r.erro.toFixed(1) : 'impossivel'}`);
}

console.log('== D. melhor m e o expoente 1/2');
for (const q of [1009, 10007, 100003, 1000003, 10000019, 100000007, 1000000007]) {
  const b = melhor(q, 3);
  console.log(`q=${q} m=${b.m} m/raiz(q)=${(b.m / Math.sqrt(q)).toFixed(3)} erro/raiz(q)=${(b.erro / Math.sqrt(q)).toFixed(3)}`);
}

console.log('== E. truque das potencias: constante ruim vira constante exata; p=101');
const C = 8;
for (const tr of [20, 21, 25, 30]) {
  let s0 = 2, s1 = tr / Math.sqrt(101), n = 1;
  while (Math.abs(s1) <= C && n < 100000) { [s0, s1] = [s1, tr / Math.sqrt(101) * s1 - s0]; n++; }
  console.log(`traco=${tr}: ${Math.abs(s1) > C ? 'fura erro<=' + C + '*raiz(q^n) em n=' + n : 'nunca fura ate n=' + n}`);
}
