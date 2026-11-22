// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.contagem-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe da contagem (ExtendedModelRank). Conta inteira, exata.
// A. juntar por restos: soma sd(m,(g-soma rho)/P) = sd(m,g) (digit_sum).
// B. familias com peso enchem a caixa: soma das dimensoes = produto de binomiais (ChainDimAt); o numero de familias nao cresce com r (ideia de pc_shape).
// C. sobra <= numero de familias * pior familia ruim (tail_core).
// D. cortar o fim: rabo <= theta^m * total (cl_sd_ratio_le); descer M custa no maximo m*M/A (cl_sd_margin).
// E. o expoente fecha com C0 >= 880 (tail_num): 64x + 2 <= C0*(1/5 - 1/8)*x, x >= 1.
// Fora do modelo: o limite de cada familia ruim (Bracket, WtBound), os cortes reais (KeptPair), casar familia com bloco, posto de verdade.
'use strict';
let contas = 0, falhas = 0;
const q = { 'esquecer o resto': 0, 'familia sem peso': 0, 'pior familia uma vez': 0, 'potencia a mais': 0, 'descer sem m': 0, 'C0 um a menos': 0 };
const ok = b => { contas++; if (!b) falhas++; };
function C(n, k) { if (k < 0 || k > n) return 0n; let r = 1n; for (let i = 1; i <= k; i++) r = r * BigInt(n - k + i) / BigInt(i); return r; }
const sd = (m, g) => C(g + m, m);
const soma = v => v.reduce((a, b) => a + b, 0);
const tuplas = (n, b) => Array.from({ length: b ** n }, (_, x) => Array.from({ length: n }, (_, i) => Math.floor(x / b ** i) % b));

// A
for (let m = 1; m <= 3; m++) for (const P of [2, 3, 5]) for (let g = 0; g <= 14; g++) {
  let t = 0n, sem = 0n;
  for (const r of tuplas(m + 1, P)) {
    const s = soma(r);
    if (s <= g && (g - s) % P === 0) { t += sd(m, (g - s) / P); sem += sd(m, Math.floor(g / P)); }
  }
  ok(t === sd(m, g));
  if (sem !== sd(m, g)) q['esquecer o resto']++;
}

// B e C: faixa horizontal, letra normal soma, letra espelho tira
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
for (const N of [1, 3, 5]) for (const d of tuplas(N, N === 5 ? 3 : 5)) {
  let antes = null;
  for (const r of [N, N + 1, N + 2]) {
    let fim = [Array(r).fill(0)];
    d.forEach((g, n) => { fim = fim.flatMap(v => passo(v, g, n === 0 || n % 2 === 1)); });
    const pesos = fim.map(dim), total = pesos.reduce((a, b) => a + b, 0n);
    const caixa = d.reduce((a, g) => a * C(g + r - 1, r - 1), 1n);
    ok(total === caixa);
    if (BigInt(fim.length) !== caixa) q['familia sem peso']++;
    if (antes !== null) ok(fim.length === antes);
    antes = fim.length;
    for (let corte = 0; corte <= 3; corte++) {
      let fica = 0n, pior = 0n;
      fim.forEach((v, i) => { if (v[0] <= corte) fica += pesos[i]; else if (pesos[i] > pior) pior = pesos[i]; });
      ok(fica >= total - BigInt(fim.length) * pior);
      if (fica < total - pior) q['pior familia uma vez']++;
    }
  }
}

// D
for (let m = 1; m <= 8; m++) for (let B = 1; B <= 30; B++) for (let M = 1; M <= B; M++) {
  const rabo = sd(m, B - M), total = sd(m, B), alto = BigInt(B + m - M), baixo = BigInt(B + m);
  ok(rabo * baixo ** BigInt(m) <= alto ** BigInt(m) * total);
  if (rabo * baixo ** BigInt(m + 1) > alto ** BigInt(m + 1) * total) q['potencia a mais']++;
  ok(BigInt(B - m * M) * total <= BigInt(B) * rabo);
  if (BigInt(B - M) * total > BigInt(B) * rabo) q['descer sem m']++;
}

// E
for (let x = 1; x <= 50; x++) for (let c = 880; c <= 900; c++) {
  ok(40 * (64 * x + 2) <= 3 * c * x);
  if (c === 880 && 40 * (64 * x + 2) > 3 * 879 * x) q['C0 um a menos']++;
}

console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
