// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.orcamento
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Orcamento de erro do Lean, so expoentes de x, com eps = 0 (constantes e x^eps somem):
//   errorBracketSizeWindows = nT aE (1 + m^2/k) + m (2 n m b + nT2 k b / n^2)
//   core: nT m b (delta2/2) G <= Err + desprezivel
//   RestSize: nT ~ n, nT2 ~ n, aE <= 2 x b.   RankVal: n = x^2, k = x^(9/2), m = raiz(x delta1)
// m = x^a. "p" = potencia de m no custo total (no Lean p=2). "v" = potencia de n no desconto de k (no Lean v=2).
function termos(a, { p = 2, v = 2, nu = 2, ka = 4.5 } = {}) {
  const ganho = nu + a;               // nT m b
  return {
    base_x_sobre_m: nu + 1 - ganho,
    sobra_m2_k: nu + 1 + 2 * a - ka - ganho,
    custo_lifts: nu + p * a - ganho,
    media_k_n2: a + nu + ka - v * nu - ganho,
  };
}
const erro = (a, o) => Math.max(...Object.values(termos(a, o)));
function otimo(o) { let b = [Infinity, 0]; for (let i = 0; i <= 600; i++) { const e = erro(i / 600, o); if (e < b[0] - 1e-12) b = [e, i / 600]; } return b; }
console.log('termos em m=x^0.5:', JSON.stringify(termos(0.5)));
for (const a of [0, 0.25, 1/3, 0.5, 0.75, 1]) console.log(`m=x^${a.toFixed(4)} -> G <= x^${erro(a).toFixed(4)}`);
for (const [nome, o] of [['como no Lean', {}], ['MUTANTE custo total m^3', { p: 3 }], ['MUTANTE sem um fator n da media', { v: 1 }]]) {
  const [e, a] = otimo(o);
  console.log(`${nome}: melhor expoente=${e.toFixed(4)} em a=${a.toFixed(4)}`);
}
console.log('custo do lift numero j, se o total e m^p: j=1,10,100');
for (const p of [1, 2, 3]) console.log(`total m^${p}:`, [1, 10, 100].map(j => j ** p - (j - 1) ** p).join(', '));
