// research-meta
// id: research.avaliacoes.e-ou-e-menos-1-2026-11-24.ponte-goldbach
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Confere a ponte entre o atomo u_b(s) = 1/(b^s - 1) do produto de Euler e o 1/(m-1) de Goldbach-Euler.
//   (1) multiplicativa: zeta(s)-1 = (+)_p u_p(s), soma ⊕ sobre primos (produto de 1+u menos 1)
//   (2) exponencial:    zeta(s)-1 = sum_r u_r(s), soma comum sobre r que NAO sao potencia perfeita
//   (3) somando (2) em s>=2: sum_{m potencia perfeita, sem repeticao} 1/(m-1) = 1  (Goldbach-Euler)
// Uso: node research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-goldbach.js > research/avaliacoes/e-ou-e-menos-1-2026-11-24/ponte-goldbach.saida.txt
'use strict';

const f = (v, d = 9) => v.toFixed(d);
const zeta = (s) => { let t = 0; for (let n = 1; n <= 5e6; n++) { const v = n ** -s; if (v < 1e-22) break; t += v; } return t; };

// marca potencias perfeitas ate R
const R = 2e6, ePP = new Uint8Array(R + 1);
for (let b = 2; b * b <= R; b++) { let m = b * b; while (m <= R) { ePP[m] = 1; m *= b; } }
let qPP = 0; for (let n = 2; n <= R; n++) if (ePP[n]) qPP++;
console.log(`## 0. potencias perfeitas ate ${R}: ${qPP} (as primeiras: ${[...Array(70).keys()].filter((n) => n >= 2 && ePP[n]).join(', ')})`);

// (0) unicidade n = r^k: cada n em 2..20000 tem exatamente uma escrita com r nao-PP, k>=1
{ let ruins = 0; for (let n = 2; n <= 20000; n++) { let q = 0;
    for (let k = 1; 2 ** k <= n; k++) { const r = Math.round(n ** (1 / k)); for (const rr of [r - 1, r, r + 1]) if (rr >= 2 && !ePP[rr] && rr ** k === n) q++; }
    if (q !== 1) ruins++; }
  console.log(`unicidade de n = r^k (r nao potencia perfeita, k>=1), n=2..20000: escritas fora de 1 = ${ruins}`); }

console.log('\n## 1 e 2. zeta(s)-1 de tres jeitos');
const crivo = new Uint8Array(R + 1), primos = [];
for (let i = 2; i <= R; i++) if (!crivo[i]) { primos.push(i); for (let j = i * i; j <= R; j += i) crivo[j] = 1; }
for (const s of [2, 3, 4]) {
  const z = zeta(s) - 1;
  let prod = 1; for (const p of primos) prod *= 1 + 1 / (p ** s - 1);
  let somaR = 0; for (let r = 2; r <= R; r++) if (!ePP[r]) somaR += 1 / (r ** s - 1);
  console.log(`s=${s}: zeta(s)-1=${f(z)}  (+)_primos u_p=${f(prod - 1)}  soma_r(nao PP) u_r=${f(somaR)}  corte=${R}`);
}

console.log('\n## 3. Goldbach-Euler: soma de 1/(m-1) sobre potencias perfeitas m <= M, sem repeticao');
for (const M of [1e4, 1e6, 1e8, 1e10, 1e12]) {
  const vistos = new Set(); let soma = 0;
  for (let b = 2; b * b <= M; b++) { let m = b * b; while (m <= M) { if (!vistos.has(m)) { vistos.add(m); soma += 1 / (m - 1); } m *= b; } }
  console.log(`M=${M}: potencias=${vistos.size}  soma=${f(soma)}  1-soma=${(1 - soma).toExponential(3)}  1/sqrt(M)=${(1 / Math.sqrt(M)).toExponential(3)}`);
}

console.log('\n## 4. mesma soma pela ponte: sum_{s>=2} sum_{r nao PP} 1/(r^s - 1), r <= R');
{ let t = 0; for (let r = 2; r <= R; r++) if (!ePP[r]) for (let s = 2; s <= 80; s++) { const v = 1 / (r ** s - 1); if (v < 1e-22) break; t += v; }
  console.log(`soma = ${f(t)}  1-soma=${(1 - t).toExponential(3)}`); }

console.log('\nmotor=node ' + process.version);
