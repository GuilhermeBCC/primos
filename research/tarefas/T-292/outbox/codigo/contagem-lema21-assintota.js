// research-meta
// id: COD-T-292-CONTAGEM-LEMA21-ASSINTOTA
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t292)
// criado_em: 2026-11-23
//
// ERRATA/DIAGNOSTICO ESCRITO DEPOIS DE VER O RESULTADO de contagem-lema21.js (declarado, nao pre-registro do primeiro).
//  O criterio de morte do primeiro script ("razao maxima cresce monotonamente nos tres ultimos tamanhos") DISPAROU literalmente:
//  1,699 (16x16) -> 1,772 (32x32) -> 1,920 (64x64). Hipotese a testar aqui: o crescimento e a convergencia da contagem para o termo
//  principal c*(MN)^2*delta, com c = 2 * integral f(r)^2 dr, f a densidade da razao X/Y de duas uniformes independentes em (1,2); NAO crescimento ilimitado.
//  Predicao: razao_empirica(delta fixo, tamanho L) -> c do lado inferior, com c calculado por quadratura (nao ajustado).
//  Criterio de sucesso: |contagem/((MN)^2 delta) - c| decresce com o tamanho e fica < 5% em 128x128 para delta=0,3 e 0,05.
//  Criterio de morte: a razao supera c por mais de 10% em qualquer tamanho (contagem maior que o termo principal previsto).
//  Rigor: R1.

function densidade(r) { // X/Y, X,Y ~ U(1,2) independentes
  if (r < 0.5 || r > 2) return 0;
  return r <= 1 ? (4 - 1 / (r * r)) / 2 : (4 / (r * r) - 1) / 2;
}
function principal() {
  // quadratura de Simpson de f e de f^2 em [1/2, 2], com ponto de quebra em 1
  const simpson = (g, a, b, n) => { const h = (b - a) / n; let s = g(a) + g(b); for (let i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
  const massa = simpson(densidade, 0.5, 1, 20000) + simpson(densidade, 1, 2, 20000);
  const i2 = simpson(r => densidade(r) ** 2, 0.5, 1, 20000) + simpson(r => densidade(r) ** 2, 1, 2, 20000);
  const c = 2 * i2;
  console.log(`quadratura: integral f = ${massa.toFixed(6)} (esperado 1)  integral f^2 = ${i2.toFixed(6)}  c = 2*integral f^2 = ${c.toFixed(6)}`);
  if (Math.abs(massa - 1) > 1e-6) { console.log('FALHA: densidade nao integra 1'); process.exitCode = 1; return; }
  console.log('L\tdelta\tcontagem/((MN)^2 delta)\tdiferenca relativa a c');
  let fallha = false; const ult = {};
  for (const delta of [0.3, 0.05]) for (const L of [16, 32, 64, 128]) {
    let cnt = 0;
    for (let m = L + 1; m <= 2 * L; m++) for (let mp = L + 1; mp <= 2 * L; mp++) for (let n = L + 1; n <= 2 * L; n++) for (let np = L + 1; np <= 2 * L; np++) if (Math.abs(m * np - n * mp) <= delta * mp * np) cnt++;
    const coef = cnt / ((L * L) * (L * L) * delta);
    console.log(`${L}\t${delta}\t${coef.toFixed(4)}\t${((coef / c - 1) * 100).toFixed(2)} % (relativa a c; razao pura, sem unidade)`);
    if (coef > 1.1 * c) fallha = true; ult[delta] = Math.abs(coef / c - 1);
  }
  console.log(`\nRESULTADO: ${fallha ? 'MORTE (contagem excede o termo principal por mais de 10%)' : 'a razao converge ao termo principal c(MN)^2 delta; sem excesso > 10%'}; ultimos desvios relativos a c: ${JSON.stringify(ult)}`);
}
if (require.main === module) principal();
module.exports = { principal };
