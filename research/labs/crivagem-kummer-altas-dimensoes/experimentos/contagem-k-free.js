// research-meta
// id: research.labs.crivagem-kummer-altas-dimensoes.experimentos.contagem-k-free
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Contagem EXATA de (x_1..x_D), x_i >= 0, soma <= N, com (soma x)!/prod x_i! K-free.
// Poda: C(n,k) e o multinomial de n-k dividem o inteiro. Primos a testar: p <= raiz(n) ou
// p < (n-max)/(K-1), pois com p^2 > n vale v = piso(soma(x_i mod p)/p).
'use strict';
const TETO = 20000, P = [];
for (let i = 2; i <= TETO; i++) { let ok = true; for (const p of P) { if (p * p > i) break; if (i % p === 0) { ok = false; break; } } if (ok) P.push(i); }
function v(n, xs, p) { let r = 0; for (let q = p; q <= n; q *= p) { r += Math.floor(n / q); for (const x of xs) r -= Math.floor(x / q); } return r; }
function livre(n, xs, K) {
  let m = 0; for (const x of xs) m = Math.max(m, x);
  for (const p of P) { if (p * p > n && p * (K - 1) >= n - m) break; if (v(n, xs, p) >= K) return false; }
  return true;
}
function bruto(D, K, N) {
  let c = 0;
  const f = (xs, soma) => {
    if (xs.length === D) { for (const p of P) { if (p > soma) break; if (v(soma, xs, p) >= K) return; } c++; return; }
    for (let x = 0; soma + x <= N; x++) f([...xs, x], soma + x);
  };
  f([], 0); return c;
}
function rapido(D, K, N, marcas) {
  if (N > TETO) throw new Error('N acima do teto de primos: ' + TETO);
  const bin = []; let maiorMenor = 0, onde = 0;
  for (let n = 0; n <= N; n++) {
    const s = [];
    for (let k = 0; 2 * k <= n; k++) {
      let ok = true;
      for (const p of P) {           // binomial: p^K > n nao alcanca K carries
        if (p ** K > n) break;
        let c = 0, vai = 0, a = k, b = n - k;
        while (a || b || vai) { vai = (a % p + b % p + vai >= p) ? 1 : 0; c += vai; a = Math.floor(a / p); b = Math.floor(b / p); }
        if (c >= K) { ok = false; break; }
      }
      if (!ok) continue;
      s.push(k); if (2 * k !== n) s.push(n - k);
      if (k > maiorMenor) { maiorMenor = k; onde = n; }
    }
    bin.push(s);
  }
  let F = bin.map((s, n) => s.map(k => [k, n - k]));
  for (let d = 3; d <= D; d++) F = bin.map((s, n) => {
    const o = [];
    for (const k of s) for (const r of F[n - k]) { const x = [k, ...r]; if (livre(n, x, K)) o.push(x); }
    return o;
  });
  const out = {}; let c = 0;
  for (let n = 0; n <= N; n++) { c += F[n].length; if (marcas.includes(n)) out[n] = c; }
  return { out, maiorMenor, onde };
}
const vol = (D, N) => { let r = 1; for (let i = 1; i <= D; i++) r = r * (N + i) / i; return r; };
module.exports = { P, v, bruto, rapido, vol };
if (require.main === module) {
  let iguais = 0, testes = 0;
  for (const D of [2, 3, 4, 5]) for (const K of [2, 3, 4]) {
    const N = [0, 0, 80, 40, 24, 16][D]; testes++;
    if (bruto(D, K, N) === rapido(D, K, N, [N]).out[N]) iguais++; else console.log(`DIVERGE D=${D} K=${K}`);
  }
  console.log(`controle forca_bruta: iguais=${iguais}/${testes}`);
  const leg = { 10: 41.61, 40: 7.43, 80: 3.10, 120: 1.53 };
  const r = rapido(3, 2, 120, [10, 40, 80, 120]).out;
  for (const N in leg) console.log(`controle legado D=3 K=2 N=${N} medido=${(100 * r[N] / vol(3, +N)).toFixed(4)}% legado=${leg[N]}%`);
  for (const [D, K, N] of [[2, 2, 16000], [2, 3, 8000], [2, 4, 4000], [3, 2, 8000], [3, 3, 2000], [4, 2, 4000], [4, 3, 1000], [5, 2, 1000]]) {
    const ms = [N / 8, N / 4, N / 2, N], { out, maiorMenor, onde } = rapido(D, K, N, ms);
    console.log(`D=${D} K=${K} maior_menor_parte_binomial=${maiorMenor} em n=${onde}`);
    ms.forEach((m, i) => {
      const d = out[m] / vol(D, m);
      const b = i ? Math.log((out[ms[i - 1]] / vol(D, ms[i - 1])) / d) / Math.LN2 : NaN;
      console.log(`  N=${m} contagem=${out[m]} contagem/N=${(out[m] / m).toFixed(3)} beta_local=${b.toFixed(3)} D-1=${D - 1}`);
    });
  }
}
