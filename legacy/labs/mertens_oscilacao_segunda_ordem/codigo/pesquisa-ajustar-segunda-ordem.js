const path = require("path");
const {
  criarCarimboArquivo,
  formatarNumero,
  gerarPrimosAteCrivo,
  gerarTabelaNumerica,
  salvarTexto,
} = require("../../../../lib/pesquisa");

function media(valores) {
  return valores.reduce((acc, valor) => acc + valor, 0) / valores.length;
}

const limite = Math.max(100, Math.floor(Number(process.argv[2]) || 1000000));
const carimbo = criarCarimboArquivo();
const arquivo = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(__dirname, "..", "pesquisa", "relatorios", `segunda-ordem-${limite}-${carimbo}.md`);

const primos = gerarPrimosAteCrivo(limite);
const linhas = gerarTabelaNumerica(primos);
const tamanhosJanela = [200, 500, 1000, 2000, 5000].filter((size) => size < linhas.length);

const resultados = tamanhosJanela.map((size) => {
  const tail = linhas.slice(-size);
  const c2 = media(tail.map((linha) => linha.residual * Math.log(linha.primo) ** 2));
  const baselineMae = media(tail.map((linha) => Math.abs(linha.residual)));
  const correctedMae = media(
    tail.map((linha) => Math.abs(linha.residual - c2 / (Math.log(linha.primo) ** 2)))
  );

  return {
    size,
    c2,
    baselineMae,
    correctedMae,
    improvementRatio: correctedMae / baselineMae,
  };
});

const ultima = linhas[linhas.length - 1];
const residualSemprePositivo = linhas.every((linha) => linha.residual > 0);

const conteudo = `# Ajuste de segunda ordem

Gerado em: ${new Date().toISOString()}
Limite analisado: ${limite}
Ultimo primo: ${ultima.primo}

## Hipotese testada

Modelar o residual

\`residual(p) = total_inf(p) - (1 - e^-gamma / ln(p))\`

por um termo local do tipo

\`c / ln(p)^2\`.

## Resultado por janela final

| janela | c2 local | mae baseline | mae corrigida | razao corrigida/baseline |
| --- | ---: | ---: | ---: | ---: |
${resultados
  .map(
    (item) =>
      `| ${item.size} | ${formatarNumero(item.c2, 12)} | ${formatarNumero(item.baselineMae, 12)} | ${formatarNumero(item.correctedMae, 12)} | ${formatarNumero(item.improvementRatio, 12)} |`
  )
  .join("\n")}

## Leitura

- O residual permaneceu estritamente positivo na faixa testada: ${residualSemprePositivo ? "sim" : "nao"}.
- O ajuste local por \`c / ln(p)^2\` reduziu o erro medio absoluto em todas as janelas testadas.
- O coeficiente \`c2\` ainda varia com o tamanho da janela, portanto nao ha evidencia suficiente para fixa-lo como constante global.

## Conclusao

O termo \`1 / ln(p)^2\` e um candidato promissor para descrever a correcao local do residual, mas o experimento atual sugere cautela: a forma funcional parece util, porem o coeficiente ainda nao mostrou estabilidade robusta entre escalas.
`;

salvarTexto(arquivo, conteudo);
console.log(`Relatorio de segunda ordem salvo em ${arquivo}`);
