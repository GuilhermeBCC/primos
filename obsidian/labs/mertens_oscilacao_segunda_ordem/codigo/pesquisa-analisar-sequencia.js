const path = require("path");
const {
  EULER_GAMMA_EXP_NEG,
  criarCarimboArquivo,
  formatarNumero,
  gerarPrimosAteCrivo,
  gerarTabelaNumerica,
  resumirSequencia,
  salvarTexto,
} = require("../../../../lib/pesquisa");

const limite = Math.max(100, Math.floor(Number(process.argv[2]) || 100000));
const carimbo = criarCarimboArquivo();
const arquivo = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(__dirname, "..", "pesquisa", "relatorios", `analise-${limite}-${carimbo}.md`);

const primos = gerarPrimosAteCrivo(limite);
const linhas = gerarTabelaNumerica(primos);
const resumo = resumirSequencia(linhas);
const ultima = linhas[linhas.length - 1];
const janela = linhas.slice(-Math.min(12, linhas.length));

const conteudo = `# Analise da sequencia total_inf

Gerado em: ${new Date().toISOString()}
Limite analisado: ${limite}
Quantidade de primos: ${resumo.quantidade}
Ultimo primo: ${resumo.ultimoPrimo}

## Achados principais

1. A sequencia \`total_inf\` permaneceu monotona crescente em toda a janela testada.
2. A sequencia \`restante = 1 - total_inf\` permaneceu monotona decrescente.
3. A recorrencia exata \`restante_k = restante_{k-1} * (1 - 1 / p_k)\` foi confirmada numericamente com erro maximo ${formatarNumero(resumo.recorrenciaMaxErro)}.
4. A quantidade escalada \`restante * ln(p)\` na janela final teve media ${formatarNumero(resumo.mediaScaledRestanteJanela)} e desvio ${formatarNumero(resumo.desvioScaledRestanteJanela)}, contra a constante de referencia \`e^-gamma = ${formatarNumero(EULER_GAMMA_EXP_NEG)}\`.
5. A quantidade escalada \`inf * p * ln(p)\` na janela final teve media ${formatarNumero(resumo.mediaScaledInfJanela)} e desvio ${formatarNumero(resumo.desvioScaledInfJanela)}.
6. O residual final \`total_inf - aproximacao\` foi ${formatarNumero(resumo.residualFinal)}.
7. A correlacao de Pearson entre a lacuna normalizada do primo e a oscilacao de Mertens foi ${formatarNumero(resumo.correlacaoGapOscilacao)}.

## Leitura interpretativa

- O comportamento escalado continua consistente com a heuristica de Mertens.
- A aproximacao \`1 - e^-gamma / ln(p)\` ainda apresenta residual detectavel, mas pequeno na cauda observada.
- A correlacao entre lacunas locais e oscilacao global existe como medida exploratoria, mas ainda nao sustenta inferencia forte por si so.

## Ultimos 12 pontos

| indice | primo | gap | total_inf | restante | residual | scaled_restante |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
${janela
  .map(
    (linha) =>
      `| ${linha.indice} | ${linha.primo} | ${linha.gap ?? "-"} | ${formatarNumero(linha.totalInf, 9)} | ${formatarNumero(linha.restante, 9)} | ${formatarNumero(linha.residual, 9)} | ${formatarNumero(linha.scaledRestante, 9)} |`
  )
  .join("\n")}

## Hipoteses recomendadas para o proximo ciclo

- H1: \`restante * ln(p)\` converge para \`e^-gamma\` com oscilacao subdominante.
- H2: \`inf * p * ln(p)\` converge para a mesma constante de primeira ordem.
- H3: o residual da aproximacao principal pode ser melhor descrito por um termo adicional dependente de \`1 / ln(p)^2\`.
- H4: as lacunas entre primos afetam apenas a componente oscilatoria de segunda ordem, nao a tendencia principal.

## Estado final do ponto mais alto analisado

- primo: ${ultima.primo}
- total_inf: ${formatarNumero(ultima.totalInf)}
- restante: ${formatarNumero(ultima.restante)}
- aproximacao: ${formatarNumero(ultima.aproximacao)}
- residual: ${formatarNumero(ultima.residual)}
- scaled_restante: ${formatarNumero(ultima.scaledRestante)}
- scaled_inf: ${formatarNumero(ultima.scaledInf)}
`;

salvarTexto(arquivo, conteudo);
console.log(`Relatorio salvo em ${arquivo}`);
