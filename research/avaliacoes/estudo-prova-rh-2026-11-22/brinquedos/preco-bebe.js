// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.preco-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Brinquedo exato do passo lido: media pequena em cada primo => UMA escolha de pesos boa para a soma.
// Coluna = escolha de pesos, linha = primo, v = preco Sig em unidades inteiras, w = peso do primo (log p/p no Lean).
// Penalidade: w*( [v>T] + v ), multiplicada por T. Teto: (1+T)*soma w*media.
// NAO e o objeto do Lean e NAO testa que a media e pequena.
'use strict';
const w = [5, 3, 2], T = 2, C = 4, max = 3;
let n = 0, falhas = 0, semMedia = 0, todasBoas = 0, zeroEmTodos = 0;
const v = new Array(w.length * C).fill(0);
for (;;) {
  const custo = [], media = w.map((_, i) => v.slice(i * C, i * C + C).reduce((a, b) => a + b, 0));
  for (let j = 0; j < C; j++) custo.push(w.reduce((s, x, i) => s + x * ((v[i * C + j] > T ? T : 0) + T * v[i * C + j]), 0));
  const teto = k => w.slice(0, k).reduce((s, x, i) => s + x * (1 + T) * media[i], 0);
  const melhor = Math.min(...custo) * C, t = teto(w.length);
  n++;
  if (melhor > t) falhas++;
  if (melhor > teto(w.length - 1)) semMedia++;            // mutante: esquecer a media de um primo
  if (Math.max(...custo) * C > t) todasBoas++;            // mutante: dizer que qualquer peso serve
  if (Math.min(...custo) > 0 && w.every((_, i) => v.slice(i * C, i * C + C).includes(0))) zeroEmTodos++; // mutante: um bom por primo basta
  let k = 0; while (k < v.length && v[k] === max) v[k++] = 0;
  if (k === v.length) break;
  v[k]++;
}
console.log(`tabelas=${n} falhas=${falhas} | mutante sem media de um primo quebra=${semMedia} | mutante qualquer peso serve quebra=${todasBoas} | mutante um bom por primo quebra=${zeroEmTodos}`);
