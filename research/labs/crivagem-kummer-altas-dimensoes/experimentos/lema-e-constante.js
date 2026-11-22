// research-meta
// id: research.labs.crivagem-kummer-altas-dimensoes.experimentos.lema-e-constante
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Lema escalar da janela em P(t) = C(t,m): ruins <= m + [W*s_p(m)/(p-1) + m*h]/E, p^h >= max(W,m).
// Pergunta: somado nos primos, certifica fracao positiva de n com C(n,m) squarefree?
// Depois: c_k do Teorema 6 de Granville-Ramare por produto local exato.
'use strict';
const { P } = require('./contagem-k-free.js');
const s = (m, p) => { let r = 0; for (; m; m = Math.floor(m / p)) r += m % p; return r; };
const val = (t, m, p) => (s(m, p) + s(t - m, p) - s(t, p)) / (p - 1);
let testes = 0, falhas = 0, mutante = 0;
for (const p of [2, 3, 5, 7, 13]) for (let m = 1; m <= 30; m++) for (const W of [1, 2, 5, 16, 81, 400, 2000])
  for (const t0 of [0, 30, 97, 1000]) for (const E of [1, 2, 3]) {
    let h = 1; while (p ** h < Math.max(W, m)) h++;
    let q = 0; for (let t = t0; t < t0 + W; t++) if (t < m || val(t, m, p) >= E) q++;
    const teto = m + (W * s(m, p) / (p - 1) + m * h) / E;
    testes++; if (q > teto + 1e-9) falhas++; if (q > teto - m + 1e-9) mutante++;
  }
console.log(`lema: testes=${testes} falhas=${falhas} mutante_sem_raizes=${mutante}`);
for (const m of [1, 2, 3, 10]) {
  let u = 0, real = 0, ate = null; const W = 1e8;
  for (const p of P) {
    if (p * p > W) break;
    let h = 1; while (p ** h < Math.max(W, m)) h++;
    u += (m + (W * s(m, p) / (p - 1) + m * h) / 2) / W;
    if (u >= 1 && ate === null) ate = p;
  }
  for (let n = m; n < m + 100000; n++) {
    let ok = true; for (const p of P) { if (p * p > n) break; if (val(n, m, p) >= 2) { ok = false; break; } }
    if (ok) real++;
  }
  console.log(`uniao m=${m} W=${W}: soma_dos_tetos=${u.toFixed(3)} passa_de_um_em_p=${ate} fracao_livre_medida=${(real / 100000).toFixed(4)}`);
}
// densidade local de v_p C(t,m) < K: subtrai m de t digito a digito
function local(m, p, K) {
  let e = new Map([['0,0', 1]]);
  for (let x = m; x; x = Math.floor(x / p)) {
    const d = x % p, o = new Map();
    for (const [ch, w] of e) {
      const [b, c] = ch.split(',').map(Number), pe = Math.min(p, d + b) / p;
      if (pe > 0 && c + 1 < K) o.set(`1,${c + 1}`, (o.get(`1,${c + 1}`) || 0) + w * pe);
      if (pe < 1) o.set(`0,${c}`, (o.get(`0,${c}`) || 0) + w * (1 - pe));
    }
    e = o;
  }
  let r = 0;
  for (const [ch, w] of e) { const [b, c] = ch.split(',').map(Number); r += b ? w * (1 - p ** -(K - c)) : w; }
  return r;
}
let soma = 1;
for (let k = 1; k <= 1500; k++) {
  let ln = 0;
  for (const p of P) ln += Math.log(local(k, p, 2));
  const ult = P[P.length - 1]; ln -= k / (ult * Math.log(ult));   // cauda dos primos
  soma += Math.exp(ln);
  if ([10, 100, 500, 1500].includes(k)) console.log(`tau7 ate k=${k}: ${(2 * soma).toFixed(4)} artigo=10.66`);
}
