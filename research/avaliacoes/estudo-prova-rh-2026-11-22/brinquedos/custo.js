// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.custo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// modelo de brinquedo: erro(m) = q/m + m^k, onde k e quanto custa comprar multiplicidade m
for (const k of [1, 2, 3]) {
  const ln = [1e12, 1e24].map(q => {
    let b = Infinity;
    for (let l = 0; l <= Math.log(q); l += 0.0005) b = Math.min(b, q / Math.exp(l) + Math.exp(k * l));
    return Math.log(b);
  });
  console.log(`custo m^${k}: expoente do erro = ${((ln[1] - ln[0]) / Math.log(1e12)).toFixed(4)}`);
}
console.log('raiz(2/3) =', Math.sqrt(2/3).toFixed(3), '| 2 raiz(6) =', (2*Math.sqrt(6)).toFixed(3));
