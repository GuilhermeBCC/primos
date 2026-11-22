// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.htop-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// hTop bebe, m=1 (Chebyshev/Legendre): a divisibilidade que existe de graca nos inteiros.
//   prod_p p^(v_p(x!)) = x!   =>   soma Lambda(n) piso(x/n) = log x!  <= x log x - x + log x + 1
// Como x/n - 1 < piso(x/n), para x inteiro:
//   G(x) = soma Lambda(n)(x/n - 1) - x log x + (1+gama)x  <=  gama x + log x + 1
const N = 1e7, g = 0.5772156649015329, L = new Float64Array(N + 1), c = new Uint8Array(N + 1);
for (let p = 2; p <= N; p++) if (!c[p]) {
  const l = Math.log(p);
  for (let q = p; q <= N; q *= p) L[q] = l;
  for (let j = p * p; j <= N; j += p) c[j] = 1;
}
let A = 0, P = 0, F = 0, falhas = 0;
for (let x = 1; x <= N; x++) {
  A += L[x] / x; P += L[x]; F += Math.log(x);
  const lx = Math.log(x), G = x * (A - lx + 1 + g) - P;
  if (G > g * x + lx + 1 + 1e-6) falhas++;
  if ([10, 1000, 100000, N].includes(x)) {
    let S = 0; for (let n = 1; n <= x; n++) if (L[n]) S += L[n] * Math.floor(x / n);
    console.log(`x=${x} soma_primos=${S.toFixed(3)} log(x!)=${F.toFixed(3)} | G=${G.toFixed(2)} teto_bebe=${(g * x + lx + 1).toFixed(1)} teto_RH=${((2 + g - Math.log(4 * Math.PI)) * Math.sqrt(x) + Math.log(2 * Math.PI)).toFixed(2)}`);
  }
}
console.log('falhas do teto bebe ate', N, ':', falhas);
