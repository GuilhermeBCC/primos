# Classes de Suporte da Expansao de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Analise experimental.

## Nivel de Rigor

R1.

## Resumo

A expansao por caracteres de `T5_linear` produziu `894` monomios nao nulos nos `10` pares de um 5-conjunto. Esta nota agrupa esses monomios por classe de isomorfismo do grafo de suporte em `5` vertices.

O objetivo e transformar a expansao bruta em um mapa de classes combinatorias. Isso e necessario antes de tentar uma prova: somar 894 monomios isoladamente e opaco; somar classes de suporte pode revelar quais partes sao polinomiais e quais carregam `T5`.

## Validacao Computacional

- Arquivo: `validacoes/analise_classes_suporte_t5_linear.py`
- Resultado: `resultados/analise_classes_suporte_t5_linear.txt`
- Entrada: expansao por caracteres validada em `validacoes/validacao_expansao_caracteres_t5_linear.py`
- Metodo:
  1. canonizar cada suporte por todas as permutacoes de `S_5`;
  2. agrupar os monomios pela classe canonica;
  3. contar padroes de aresta de todos os 5-conjuntos em Paley para `p<=53`;
  4. recompor a soma total classe a classe.

## Resultado

A recomposicao por classes passou nos primos testados. Isso confirma que a expansao de `T5_linear` pode ser estudada por classes de suporte, nao apenas por monomios rotulados.

## Red Team

**Risco de overclaim:** alto. A analise ainda nao identifica simbolicamente quais classes sao polinomiais e quais geram `T5`; ela apenas cria a decomposicao correta.

**Risco de escala:** medio. As contribuicoes por classe foram medidas em primos pequenos porque a enumeracao de 5-conjuntos cresce rapidamente.

**Risco de cancelamento oculto:** medio. Classes individuais podem conter cancelamentos internos entre suportes rotulados. A proxima etapa deve agrupar tambem por complemento, numero de arestas e orbitas de `S_5`.

## Proximo Passo

1. Ajustar as contribuicoes de cada classe contra uma base polinomial e contra `p(p-1)T5/512`.
2. Identificar classes cuja contribuicao e zero ou puramente polinomial.
3. Isolar as classes restantes como candidatas a suporte do momento vertical `T5`.
