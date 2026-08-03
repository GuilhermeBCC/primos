# B-001. Estrutura do residuo de segunda ordem

Emitido em: 2026-07-19
Executor: Sonnet
Entregavel: nota N-001 em `pesquisa/lab/notas/`

## Pergunta aberta

O residuo `total_inf - (1 - e^-gamma / ln(p))` tem estrutura alem do termo
`c / ln(p)^2` de H3? Explorar sem hipotese fixa:

- estabilidade de `c2` entre janelas e escalas (o relatorio
  `segunda-ordem-1000000-*` ja mostrou instabilidade — caracterizar o
  padrao dessa instabilidade, nao apenas constata-la);
- formas rivais: `c/ln^2`, `c/ln^2 + d/ln^3`, e o comportamento do residuo
  apos remover cada uma;
- sinal e forma do residuo remanescente (monotono? oscilante? correlato
  com gaps?).

## Faixas de dados autorizadas

Ate `10^6` (limites 10^5, 5*10^5, 10^6). Tudo isso fica CONTAMINADO:
qualquer proposta derivada devera confirmar em 10^6..10^7 ou contra
oraculos independentes (nulos, confronto teorico).

## Orcamento da exploracao

- 1 sessao de executor;
- scripts descartaveis apenas em `pesquisa/lab/scratch/`;
- pode usar `research:nulos` em modo exploratorio (os nulos nao se
  contaminam — sao regeneraveis com outra seed na confirmacao).

## Formato da nota esperada

Observacoes numericas com scripts; separacao clara entre "parece
estrutura" e "parece transiente"; recomendacao final.
