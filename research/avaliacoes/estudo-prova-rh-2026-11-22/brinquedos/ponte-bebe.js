// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.ponte-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe da ponte (Theorem I). Conta inteira, exata.
// A. caixa grande = soma de caixinhas, nenhuma passa de cheia => buracos das caixinhas <= buraco da grande (keyIneq_of).
// B. cada caixinha aparece em varias caixas grandes vizinhas => media das caixinhas <= media das grandes / delta (avg_abs).
// C. sanduiche: cada lado tem muitas direcoes boas => muitas atravessam: r >= n1 + n2 - dim (cloud_count).
// D. em fracao: r/dim do meio >= 1 - (k1 + 2 k2 + eps), se topo <= 2 base e copias cobrem 1-eps (cloud_bound_of_prop).
// Fora do modelo: reticulado, profundidade, mapas reais, e de onde vem a caixa grande boa.
'use strict';
let contas = 0, falhas = 0;
const q = { 'caixinha passa de cheia': 0, 'janela sem folga': 0, 'sanduiche so com um lado': 0, 'fracao sem o dobro': 0, 'fracao sem eps': 0 };

// A
for (let d0 = 1; d0 <= 4; d0++) for (let d1 = 1; d1 <= 4; d1++) for (let d2 = 1; d2 <= 4; d2++)
for (let n0 = 0; n0 <= 5; n0++) for (let n1 = 0; n1 <= 5; n1++) for (let n2 = 0; n2 <= 5; n2++) {
  const buracoGrande = d0 + d1 + d2 - (n0 + n1 + n2), algumas = (d0 - n0) + (d1 - n1);
  if (n0 <= d0 && n1 <= d1 && n2 <= d2) { contas++; if (algumas > buracoGrande) falhas++; }
  else if (algumas > buracoGrande) q['caixinha passa de cheia']++;
}

// B: pesos inteiros, delta = menor soma de pesos por caixinha
for (const W of [2, 3, 4]) for (const J of [1, 2]) for (let f = 0; f < 2 ** W; f++) for (let sem = 0; sem < 3 ** (J + 1); sem++) {
  const k = Array.from({ length: W }, (_, i) => (f >> i) & 1);
  const peso = Array.from({ length: J + 1 }, (_, j) => Math.floor(sem / 3 ** j) % 3);
  const delta = peso.reduce((a, b) => a + b, 0), pequena = k.reduce((a, b) => a + b, 0);
  let grande = 0, semFolga = 0;
  for (let A = 0; A < W + J; A++) for (let j = 0; j <= J; j++) if (A - j >= 0 && A - j < W) {
    grande += k[A - j] * peso[j];
    if (A < W) semFolga += k[A - j] * peso[j];
  }
  contas++;
  if (delta * pequena > grande) falhas++;
  if (delta * pequena > semFolga) q['janela sem folga']++;
}

// C: todos os pares de subespacos sobre o corpo de dois elementos
function posto(v) {
  const base = [];
  for (let x of v) { for (const b of base) x = Math.min(x, x ^ b); if (x) base.push(x); }
  return base.length;
}
const bits = x => { let n = 0; for (; x; x &= x - 1) n++; return n; };
for (let d = 1; d <= 5; d++) {
  const subs = new Map([['0', []]]), fila = [[]];
  while (fila.length) {
    const b = fila.pop();
    for (let v = 1; v < 2 ** d; v++) {
      if (posto(b.concat(v)) === b.length) continue;
      const nova = b.concat(v), todos = new Set([0]);
      for (const g of nova) for (const x of [...todos]) todos.add(x ^ g);
      const chave = [...todos].sort((a, c) => a - c).join();
      if (!subs.has(chave)) { subs.set(chave, nova); fila.push(nova); }
    }
  }
  for (const X of subs.values()) for (const Y of subs.values()) {
    const r = posto(X.map(x => Y.reduce((s, y, i) => s | ((bits(x & y) % 2) << i), 0)));
    contas++;
    if (r < X.length + Y.length - d) falhas++;
    if (r < X.length) q['sanduiche so com um lado']++;
  }
}

// D: tudo multiplicado para ficar inteiro
for (let dH = 1; dH <= 6; dH++) for (let dP = dH; dP <= 2 * dH; dP++) for (let nb = 1; nb <= 3; nb++)
for (let dM = nb * dH; dM <= nb * dH + 3; dM++) for (let n1 = 0; n1 <= dH; n1++) for (let n2 = 0; n2 <= dP; n2++) {
  const r = Math.max(0, n1 + n2 - dP) * nb, L = dH * dP * dM;
  const k1 = (dH - n1) * dP * dM, k2 = (dP - n2) * dH * dM, eps = (dM - nb * dH) * dH * dP, tem = r * dH * dP;
  contas++;
  if (tem < L - k1 - 2 * k2 - eps) falhas++;
  if (tem < L - k1 - k2 - eps) q['fracao sem o dobro']++;
  if (tem < L - k1 - 2 * k2) q['fracao sem eps']++;
}
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
