// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.tamanho-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe do tamanho (RecNums / NumFacts / DivInputs0). Conta inteira, exata.
// A. ganchos: produto dos ganchos * produto das diferencas = produto de fatoriais (hookProd_mul_prod).
// B. um degrau em forma de brinquedo, linhas (a+w, w, ..., w): os ganchos do retangulo pagam as linhas w;
//    subir de a para a+w custa no maximo w*log(a+w) (phF_sub_le). Nao e o RowsStepEOrigin geral.
// C. caixa: nucleo - ganchos + covolume - kapa + folga dos primos deixa m*(ph(a)-a*Om) - a*logT (hu, L3main, rhs).
//    So contabilidade: ph e Om sao inteiros inventados, erros eE e delta sao zero.
// Fora do modelo: por que nucleo, ganchos e covolume tem esses tamanhos (hn, eig6, L3main sao entradas),
//    periodo com gama, congruencias, indice da serie theta, existencia dos dados.
'use strict';
let contas = 0, falhas = 0;
const q = { 'ganchos sem diferencas': 0, 'ganchos viram um': 0, 'e pequeno demais': 0, 'sem covolume': 0, 'sem ganchos': 0, 'topo uma vez': 0, 'T sinal trocado': 0, 'kapa contado duas vezes': 0 };
const ok = b => { contas++; if (!b) falhas++; };
const fat = n => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
const ganchos = v => {
  let r = 1n;
  v.forEach((x, i) => {
    for (let c = 0; c < x; c++) r *= BigInt(x - c + v.filter((y, l) => l > i && y > c).length);
  });
  return r;
};

// A
(function gera(v) {
  if (v.length) {
    const n = v.length;
    let dif = 1n, num = 1n;
    v.forEach((x, i) => {
      num *= fat(x + n - 1 - i);
      for (let l = i + 1; l < n; l++) dif *= BigInt(x - v[l] + l - i);
    });
    const h = ganchos(v);
    ok(h * dif === num);
    if (h !== num) q['ganchos sem diferencas']++;
  }
  if (v.length === 5) return;
  for (let x = 1; x <= (v.length ? v[v.length - 1] : 7); x++) gera(v.concat(x));
})([]);

// B: e entre 271828/100000 e 271829/100000
const [baixo, alto, den] = [271828n, 271829n, 100000n];
for (let w = 1; w <= 24; w++) {
  const W = BigInt(w);
  for (let k = 2; k <= 7; k++) {
    const n = BigInt(k - 1), h = ganchos(Array(k - 1).fill(w));
    // logH >= (k-1)*(w log w - w)
    ok(h * baixo ** (W * n) >= W ** (W * n) * den ** (W * n));
    if (baixo ** (W * n) < W ** (W * n) * den ** (W * n)) q['ganchos viram um']++;
  }
  for (const a of [1n, 2n, 5n, 20n, 100n, 300n]) {
    // ph(a+w) - ph(a) <= w*log(a+w)
    const esq = (a + W) ** a * den ** W, dir = a ** a;
    ok(esq <= dir * alto ** W);
    if (esq > dir * 200000n ** W) q['e pequeno demais']++;
  }
}

// C
const ph = y => y * y * y + 2 * y + 1;
for (let m = 2; m <= 5; m++) for (let k = 3; k <= 6; k++) for (const a of [10, 25, 70]) for (const Om of [-2, 1, 4])
  for (const T of [1, 3]) for (const kap of [0, 7]) for (const Fo of [0, 5]) for (let w0 = 1; w0 <= 4; w0++) {
    let nucleo = 0, gan = 0, cov = 0;
    for (let j = 0; j < m; j++) for (const topo of [true, false]) {
      const w = w0 + j, linhas = [(topo ? a : 0) + w, ...Array(k - 1).fill(w)];
      const soma = linhas.reduce((s, y) => s + y, 0), som = linhas.reduce((s, y) => s + ph(y), 0);
      nucleo += som - soma * Om;
      gan += som - (topo ? ph(a) : 0);
      cov += k * w * Om;
    }
    const h = -a * T + nucleo - gan - kap, muCC = kap + cov + 2 * Fo;
    const fica = muCC + h - 2 * Fo, meta = m * (ph(a) - a * Om) - a * T;
    ok(fica === meta);
    if (fica - cov !== meta) q['sem covolume']++;
    if (fica + gan !== meta) q['sem ganchos']++;
    if (fica !== ph(a) - a * Om - a * T) q['topo uma vez']++;
    if (fica + 2 * a * T !== meta) q['T sinal trocado']++;
    if (fica - kap !== meta) q['kapa contado duas vezes']++;
  }
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
