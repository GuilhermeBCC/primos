# Avancos iniciais

Atualizado em 28 de marco de 2026 (ciclo 2026-03-28T16-05).

## O que foi confirmado

- A sequencia `total_inf` e monotona crescente nos cortes testados.
- O complemento `restante = 1 - total_inf` e monotona decrescente.
- A recorrencia multiplicativa
  `restante_k = restante_{k-1} * (1 - 1 / p_k)`
  foi confirmada numericamente sem erro observavel relevante.
- A escala principal de Mertens apareceu de forma muito estavel:
  `restante * ln(p)` ficou proxima de `e^-gamma`.
- Ate o corte `5*10^7` (50M), um ajuste local do residual por `c / ln(p)^2` continuou
  reduzindo o erro medio absoluto em todas as janelas finais testadas.
- H2 confirmada empiricamente: `inf(p) * p * ln(p)` converge para `e^-gamma` com
  ratio = 0.99999140 em 50M (janela 200). Nota: e consequencia direta de H0 e H1.
- Em 50M, a correcao local `c/ln(p)^2` reduz o MAE a menos de 2,5% do baseline.
  A eficacia da correcao local AUMENTA com a escala.
- Em 50M, a variacao de c2 entre janelas e apenas 3,5% (min=0.0000858, max=0.0000887),
  muito mais estavel que em 10M (35% de variacao). O ansatz local esta convergindo.

## O que apareceu como sinal promissor

- No corte ate `10^6`, a aproximacao principal
  `1 - e^-gamma / ln(p)` ficou sempre abaixo do valor observado.
- O residual permaneceu positivo em todos os limites testados (ate 50M).
- O c2 em 10M e 50M sao proximos: ~0.000091 e ~0.000086, variacao de ~5%.
  Se essa tendencia continuar (convergencia lenta), c2 pode ter um valor assintótico
  no regime p >> 10M. Requer dados em 100M para confirmar.

## O que ainda nao pode ser chamado de descoberta

- A forma `c / ln(p)^2` e util como ajuste local, mas o coeficiente global nao e
  estavel: na comparacao entre `10^5` e `5*10^7`, a razao max/min de c2 e 22-24x.
- A anomalia de 5M (c2 similar a 1M, antes de cair em 10M) sugere componente
  oscilatoria, mas nao foi investigada sistematicamente.
- A correlacao entre lacunas entre primos consecutivos e as oscilacoes do ratio
  de Mertens permanece proxima de zero nas escalas testadas; sem sinal claro.
- A hipotese de terceira ordem (H6) ainda e conjectura sem dados.

## Escala dos experimentos

Experimentos de segunda ordem realizados ate o momento:
- `10^5`, `10^6`, `5*10^6`, `10^7`: ciclos anteriores
- `5*10^7`: ciclo 2026-03-28T16-05

## Avancos em Microestrutura Primorial (Abril 2026)

- **Sistema Nutricional Primorial (Árvore Genealógica):** 
  Conseguimos mapear perfeitamente a genealogia restrita e decrescente dos Primos usando as malhas base do *Wheel Factorization*. Comprovamos que a "Tabela 3" atua fatiando Primos Truncáveis no Sistema Numérico Primorial. Um primo $p$ sempre mapeia para um único Pai Absoluto em um modulo inferior, formando uma Árvore Fractal Estrita imutável (sem sobreposição de pais).
  *(A interface do app mapeia visualmente as Matrioskas Dinâmicas agora)*.
  
- **Descoberta do Elástico Estocástico / Viés Anti-Repetição:**
  Testes extensivos (até 5 Milhões) na Tabela 3 comprovaram categoricamente a quebra da aleatoriedade perfeita $50/50$ nos restos do crivo. Primos na coluna 1 ($1 \mod 6$) preferem saltar para a coluna 5 com ~58% de convicção em vez de repetir `1`. E a força oposta puxa o elástico reversamente nas repetições. Essa "Teoria do Balanço" ratificou computacionalmente a descoberta empírica (feita em 2016 pela equipe de Lemke-Oliver Soundararajan da Universidade de Stanford).
