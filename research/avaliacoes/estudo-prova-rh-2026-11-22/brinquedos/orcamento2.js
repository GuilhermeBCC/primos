// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.orcamento2
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Confere a frase "sem a media o expoente vira 2.5": agora k tambem pode mudar.
// Mesmos quatro termos de orcamento.js (n = x^2, m = x^a, k = x^ka), so expoentes, eps = 0.
'use strict';
function erro(a, ka, v) {
  const nu = 2, ganho = nu + a;
  return Math.max(nu + 1 - ganho, nu + 1 + 2 * a - ka - ganho, nu + 2 * a - ganho, a + nu + ka - v * nu - ganho);
}
for (const v of [2, 1, 0]) {
  let b = [Infinity], fixo = [Infinity];
  for (let i = 0; i <= 120; i++) {
    const a = i / 120;
    for (let j = 0; j <= 720; j++) { const ka = j / 120, e = erro(a, ka, v); if (e < b[0] - 1e-12) b = [e, a, ka]; }
    const f = erro(a, 4.5, v);
    if (f < fixo[0] - 1e-12) fixo = [f, a];
  }
  console.log(`fatores de n=${v}: k preso em 4.5 -> ${fixo[0].toFixed(4)} | k livre -> ${b[0].toFixed(4)} (a=${b[1].toFixed(4)}, k=x^${b[2].toFixed(4)})`);
}
