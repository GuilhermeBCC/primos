// research-meta
// id: research.labs.curvas-elipticas-schoof.experimentos.ressonancia-prevista-por-anel
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Hipótese a refutar: se o Frobenius pi equidistribui em (O_K/q)^*, então rho(q,d) = freq(q | N_p) * q vale
//   q decomposto: q(2q-3)/(q-1)^2 ;  q inerte: q/(q^2-1) ;  q ramificado: q/(q-1)   (q ímpar; q=2 dá 2, 2/3, 2).
// Mede rho(q,d) = q * freq(q | N_p) sobre primos ordinários p <= pMax, curva y^2=x^3+Ax+B com j dado (gêmea quadrática de E/Q).
// Uso: node ressonancia-prevista-por-anel.js [pMax=6000]
'use strict';
const PMAX = Number(process.argv[2] || 6000);
const S = new Uint8Array(PMAX + 1), P = [];
for (let i = 2; i <= PMAX; i++) if (!S[i]) { P.push(i); for (let j = i * i; j <= PMAX; j += i) S[j] = 1; }
const kr = (d, q) => { const r = ((d % q) + q) % q; if (r === 0) return 0; if (q === 2) return ((d % 8 + 8) % 8 === 1) ? 1 : -1; for (let x = 1; x < q; x++) if (x * x % q === r) return 1; return -1; };
const prev = (s, q) => s === 1 ? q * (2 * q - 3) / ((q - 1) ** 2) : s === -1 ? q / (q * q - 1) : q / (q - 1);
const CM = [[-7, -3375], [-8, 8000], [-11, -32768], [-19, -884736], [-43, -884736000]];
const rows = [];
for (const [d, j] of CM) for (const q of [2, 3, 5, 7, 11]) {
  let n = 0, hit = 0;
  for (const p of P) {
    if (p <= 5 || p === q) continue;
    const jm = ((j % p) + p) % p, k = ((1728 - jm) % p + p) % p;
    const A = Number(3n * BigInt(jm) * BigInt(k) % BigInt(p)), B = Number(2n * BigInt(jm) * BigInt(k) * BigInt(k) % BigInt(p));
    let s = 0;
    const sq = new Int8Array(p); for (let x = 1; x < p; x++) sq[x * x % p] = 1;
    for (let x = 0; x < p; x++) { const v = (Number(BigInt(x) ** 3n % BigInt(p)) + A * x + B) % p; s += v === 0 ? 0 : (sq[v] ? 1 : -1); }
    const a = -s; if (a % p === 0) continue; // supersingular
    n++; if ((p + 1 - a) % q === 0) hit++;
  }
  const sg = kr(d, q);
  rows.push({ d, q, kronecker: sg, n, rho_medido: +(q * hit / n).toFixed(3), rho_previsto: +prev(sg, q).toFixed(3), desvio_padrao_aprox: +(q * Math.sqrt((1 / q) * (1 - 1 / q) / n)).toFixed(3) });
}
console.table(rows);
