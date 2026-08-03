# Avancos iniciais

Atualizado em 28 de marco de 2026.

## O que foi confirmado

- A sequencia `total_inf` e monotona crescente nos cortes testados.
- O complemento `restante = 1 - total_inf` e monotona decrescente.
- A recorrencia multiplicativa
  `restante_k = restante_{k-1} * (1 - 1 / p_k)`
  foi confirmada numericamente sem erro observavel relevante.
- A escala principal de Mertens apareceu de forma muito estavel:
  `restante * ln(p)` ficou proxima de `e^-gamma`.

## O que apareceu como sinal promissor

- No corte ate `10^6`, a aproximacao principal
  `1 - e^-gamma / ln(p)` ficou sempre abaixo do valor observado.
- Um ajuste local do residual por `c / ln(p)^2` melhorou bastante o erro medio,
  o que sugere uma correcao de segunda ordem plausivel.

## O que ainda nao pode ser chamado de descoberta

- O coeficiente do termo `c / ln(p)^2` ainda nao estabilizou entre diferentes
  janelas e escalas.
- A correlacao simples entre lacunas locais entre primos e a oscilacao global da
  sequencia ficou muito proxima de zero nos cortes iniciais, o que enfraquece
  leituras precipitadas sobre esse efeito.

## Regra de honestidade do projeto

Nesta pasta, "avanco" significa apenas:

1. um padrao reprodutivel;
2. com script;
3. com relatorio;
4. e com uma leitura cuidadosa sobre o que ainda falta provar.
