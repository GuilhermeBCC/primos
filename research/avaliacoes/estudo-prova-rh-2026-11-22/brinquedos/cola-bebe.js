// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.cola-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Brinquedo da cola (main_ind do Lean, em algebra linear). NAO e theta lift: so a logica do cupom.
//  K_j = passo j da cadeia, sempre divisivel por p^g0.
//  y   = cupom aplicado no inicio. Z_j K_{j-1}..K_0 = K_{j-1}..K_0 y (troca).
//  Z_j K_{j-1} e divisivel por p^(g0+h): com o cupom o passo rende mais.
//  preco = indice de y^m(L) em L.
'use strict';
let semente = 12345;
const ale = n => { semente = (semente * 48271) % 2147483647; return Math.floor(semente / 2147483647 * n); };
const P = 7n, R = 6, H = 3, G0 = 1;
const I = () => Array.from({ length: R }, (_, i) => Array.from({ length: R }, (_, j) => (i === j ? 1n : 0n)));
const mul = (A, B) => A.map(l => B[0].map((_, j) => l.reduce((s, a, k) => s + a * B[k][j], 0n)));
const v = x => { if (x === 0n) return Infinity; let e = 0; while (x % P === 0n) { x /= P; e++; } return e; };
const vM = A => Math.min(...A.flat().map(v));
const diag = f => I().map((l, i) => l.map(a => a * P ** BigInt(f(i))));
function unimodular() {
  let U = I(), V = I();
  for (let k = 0; k < 3 * R; k++) {
    const i = ale(R), j = (i + 1 + ale(R - 1)) % R, a = BigInt(1 + ale(4)), E = I(), F = I();
    E[i][j] = a; F[i][j] = -a; U = mul(U, E); V = mul(F, V);
  }
  return [U, V];
}
function vDet(A) {                         // Bareiss, exato
  A = A.map(l => l.slice()); let ant = 1n;
  for (let k = 0; k < R - 1; k++) {
    if (A[k][k] === 0n) { const i = A.findIndex((l, x) => x > k && l[k] !== 0n); [A[k], A[i]] = [A[i], A[k]]; }
    for (let i = k + 1; i < R; i++) for (let j = k + 1; j < R; j++) A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / ant;
    ant = A[k][k];
  }
  return v(A[R - 1][R - 1]);
}
for (const r of [1, 3]) for (const m of [4, 8, 12]) {
  let falhas = 0, trocaFalha = 0, quebradaEscapa = 0, exemplo;
  for (let t = 0; t < 100; t++) {
    const U = Array.from({ length: m + 1 }, unimodular), cupom = i => (i < R - r ? 0 : H);
    const y = mul(mul(U[0][0], diag(cupom)), U[0][1]);
    const w = unimodular(), ruim = mul(mul(w[0], diag(cupom)), w[1]);  // mutante: cupom que nao comuta
    let C = I();
    for (let j = 0; j < m; j++) {
      C = mul(mul(mul(U[j + 1][0], diag(i => G0 + (i < R - r ? H : 0))), U[j][1]), C);
      const Z = mul(mul(U[j + 1][0], diag(cupom)), U[j + 1][1]);
      if (String(mul(Z, C)) !== String(mul(C, y))) trocaFalha++;
    }
    let ym = I(), rm = I();
    for (let j = 0; j < m; j++) { ym = mul(ym, y); rm = mul(rm, ruim); }
    const cheio = m * (G0 + H);
    const o = { sem: vM(C), com: vM(mul(C, ym)), quebrado: vM(mul(C, rm)), preco: vDet(ym) / R };
    if (o.sem !== m * G0 || o.com !== cheio || o.preco !== m * H * r / R) falhas++;
    if (o.quebrado >= cheio) quebradaEscapa++;
    exemplo = o;
  }
  console.log(`r=${r}/${R} m=${m}: falhas=${falhas} troca_falha=${trocaFalha} mutante_escapa=${quebradaEscapa}/100 | sem cupom=${exemplo.sem} com cupom=${exemplo.com} mutante=${exemplo.quebrado} | ganho extra=${exemplo.com - exemplo.sem} preco=${exemplo.preco} lucro=${exemplo.com - exemplo.sem - exemplo.preco}`);
}
