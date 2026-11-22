// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.bracket-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe de Bracket (por que familia ruim e minuscula). Conta inteira, exata.
// A. cada degrau nao cresce: rho*(c+A-u-rho) <= c*A (nk_iv).
// B. degrau ruim encolhe: se u > 2*t*max(c,A), fica <= (1-t)*c*A (nk_vi).
// C. repetir k-2 vezes vira exp(2-La/5): as duas contas de nk_exponent.
// D. dimensao da familia <= produto de binomiais de poucas alturas (WtBoundAt), em familias de verdade pequenas.
// Fora do modelo: ajustes 4/p^2 e eta de brk_core, KeptPair real, de onde vem c, A, C grandes.
'use strict';
let contas = 0, falhas = 0;
const q = { 'sem teto c': 0, 'minimo no lugar de maximo': 0, 'perda quadruplicada': 0, 'k nove': 0, 'sem repetir': 0, 'esquecer altura rho': 0 };
const ok = b => { contas++; if (!b) falhas++; };

// A e B
for (let c = 1; c <= 10; c++) for (let A = 1; A <= 10; A++) for (let rho = 0; rho <= A; rho++) for (let u = 0; u <= 10; u++) {
  const fica = rho * (c + A - u - rho);
  if (rho > c) { if (fica > c * A) q['sem teto c']++; continue; }
  ok(fica <= c * A);
  for (let T = 5; T <= 16; T++) for (let t = 1; 4 * t < T; t++) {
    if (u * T > 2 * t * Math.max(c, A)) {
      ok(T * fica <= (T - t) * c * A);
      if (T * fica > (T - 4 * t) * c * A) q['perda quadruplicada']++;
    } else if (u * T > 2 * t * Math.min(c, A) && T * fica > (T - t) * c * A) q['minimo no lugar de maximo']++;
  }
}

// C
for (let k = 10; k <= 80; k++) {
  for (let s = 0; 2 * s + 1 <= k - 1; s++) ok((k - 2) * (4 * s + 1) <= 2 * k * k);
  ok(5 * (k - 2) >= 4 * k);
  if (5 < 4 * k) q['sem repetir']++;
}
if (5 * (9 - 2) < 4 * 9) q['k nove']++;

// D
function C(n, k) { if (k < 0 || k > n) return 0n; let r = 1n; for (let i = 1; i <= k; i++) r = r * BigInt(n - k + i) / BigInt(i); return r; }
function passo(v, g, normal) {
  const u = normal ? v : v.map(x => -x).reverse(), sai = [];
  (function faz(i, resto, w) {
    if (i === u.length) { if (!resto) sai.push(normal ? w : w.map(x => -x).reverse()); return; }
    const teto = i ? Math.min(resto, u[i - 1] - u[i]) : resto;
    for (let a = 0; a <= teto; a++) faz(i + 1, resto - a, w.concat(u[i] + a));
  })(0, g, []);
  return sai;
}
function dim(v) {
  let a = 1n, b = 1n;
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { a *= BigInt(v[i] - v[j] + j - i); b *= BigInt(j - i); }
  return a / b;
}
for (const s of [0, 1, 2]) for (const r of [2 * s + 1, 2 * s + 2]) {
  const N = 2 * s + 1, base = s === 2 ? 3 : 5;
  for (let x = 0; x < base ** N; x++) {
    const d = Array.from({ length: N }, (_, i) => Math.floor(x / base ** i) % base);
    let cad = [[Array(r + 1).fill(0)]];
    d.forEach((g, n) => { cad = cad.flatMap(h => passo(h[h.length - 1], g, n === 0 || n % 2 === 1).map(v => h.concat([v]))); });
    const B = y => C(y + r - 1, r - 1);
    for (const mu of cad) {
      const fim = mu[N];
      (function entre(i, lam) {
        if (i < r) { for (let v = fim[i + 1]; v <= fim[i]; v++) entre(i + 1, lam.concat(v)); return; }
        let teto = B(Math.max(0, lam[0])), semRho = teto;
        for (let j = 0; j < s; j++) {
          const n = B(Math.max(0, -lam[r - s + j]));
          teto *= B(Math.max(0, mu[2 * j + 2][1])) * n;
          semRho *= n;
        }
        const w = dim(lam);
        ok(w <= teto);
        if (w > semRho) q['esquecer altura rho']++;
      })(0, []);
    }
  }
}
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
