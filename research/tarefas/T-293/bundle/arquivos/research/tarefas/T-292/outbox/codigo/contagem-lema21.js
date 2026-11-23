// research-meta
// id: COD-T-292-CONTAGEM-LEMA21
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t292)
// criado_em: 2026-11-23
//
// PRE-REGISTRO (gravado antes da primeira execucao).
//  Objeto: D(M,N;delta) = #{(m,m',n,n') : m,m' em (M,2M], n,n' em (N,2N], |m/m' - n/n'| <= delta}, o Lema 2.1 de LWY (atribuido a Fouvry-Iwaniec, nao lido).
//  Cota citada: D(M,N;delta) << MN log(2MN) + (MN)^2 delta  (constante absoluta).
//  Quantidade medida: razao = D / (MN log(2MN) + (MN)^2 delta), sem unidade, por forca bruta; a desigualdade e testada em ponto flutuante sobre produtos inteiros (empates de fronteira podem oscilar por 1 ulp, efeito desprezivel nesta escala).
//  Hipotese: a razao e limitada por uma constante pequena e nao cresce quando M,N dobram.
//  Criterio de sucesso: razao <= 2 em toda a grade e razao maxima nao cresce de (M,N)=(8,8) a (64,64).
//  Criterio de morte: razao > 4 em algum ponto, ou crescimento monotono com o tamanho nos tres ultimos tamanhos.
//  Nao exercita: o lema para M,N grandes nem para delta em outras escalas; so grade finita pequena. Apoio, nao prova.
//  Rigor: R1.

function principal() {
  const grade = [[8, 8], [16, 16], [32, 32], [64, 64], [16, 64], [64, 16]];
  const deltasRel = [['1/(MN)', (M, N) => 1 / (M * N)], ['4/(MN)', (M, N) => 4 / (M * N)], ['1/M', (M, N) => 1 / M], ['0,05', () => 0.05], ['0,3', () => 0.3]];
  console.log('M\tN\tdelta\tcontagem\tcota=MN log(2MN)+(MN)^2 delta\trazao');
  let maxRazao = 0; const maxPorTamanho = {};
  for (const [M, N] of grade) {
    for (const [nome, f] of deltasRel) {
      const delta = f(M, N); let cnt = 0;
      // |m/m' - n/n'| <= delta  <=>  |m n' - n m'| <= delta m' n'  (ponto flutuante; ver nota do cabecalho)
      for (let m = M + 1; m <= 2 * M; m++) for (let mp = M + 1; mp <= 2 * M; mp++) for (let n = N + 1; n <= 2 * N; n++) for (let np = N + 1; np <= 2 * N; np++) {
        if (Math.abs(m * np - n * mp) <= delta * mp * np) cnt++;
      }
      const cota = M * N * Math.log(2 * M * N) + (M * N) * (M * N) * delta;
      const r = cnt / cota; maxRazao = Math.max(maxRazao, r); maxPorTamanho[`${M}x${N}`] = Math.max(maxPorTamanho[`${M}x${N}`] || 0, r);
      console.log(`${M}\t${N}\t${nome}\t${cnt}\t${cota.toFixed(1)}\t${r.toFixed(3)}`);
    }
  }
  console.log('razao maxima por tamanho: ' + JSON.stringify(maxPorTamanho));
  console.log(`razao maxima global: ${maxRazao.toFixed(3)}  (morte: >4; sucesso: <=2)  ${maxRazao <= 2 ? 'SUCESSO' : maxRazao > 4 ? 'MORTE' : 'INTERMEDIARIO'}`);
}
if (require.main === module) principal();
module.exports = { principal };
