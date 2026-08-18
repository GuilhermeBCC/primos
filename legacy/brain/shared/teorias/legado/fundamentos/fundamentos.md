# Fundamentos

## O que e um numero primo

Um numero primo e um inteiro maior que `1` com exatamente dois divisores
positivos: `1` e ele mesmo.

Exemplos:

- primos pequenos: `2, 3, 5, 7, 11, 13`;
- `2` e o unico primo par;
- todo numero inteiro maior que `1` pode ser fatorado de forma unica em primos.

Esse ultimo fato e o **Teorema Fundamental da Aritmetica**.

## Ha infinitos primos

A prova mais classica e de Euclides: dado qualquer conjunto finito de primos,
o numero obtido pelo produto deles mais `1` nao pode ser divisivel por nenhum
dos primos da lista. Logo, sempre existe um primo novo.

## Como os primos se distribuem

A distribuicao local dos primos parece irregular, mas em escala grande existe
uma lei estatistica muito forte:

`pi(x) ~ x / ln(x)`

onde `pi(x)` conta quantos primos sao menores ou iguais a `x`. Esse e o
**Teorema dos Numeros Primos**.

Interpretacao pratica:

- perto de `x`, a densidade media de primos e aproximadamente `1 / ln(x)`;
- portanto, quanto maior o numero, mais raro e encontrar um primo;
- ainda assim, a quantidade total de primos continua crescendo sem limite.

## Progressoes, residuos e padroes

Alguns resultados classicos mostram que os primos nao sao aleatorios puros:

- **Dirichlet**: existem infinitos primos em qualquer progressao aritmetica
  `a, a + d, a + 2d, ...`, desde que `gcd(a, d) = 1`;
- **Green-Tao**: existem progressoes aritmeticas de primos com comprimento
  arbitrariamente grande;
- resultados sobre lacunas entre primos mostram que ha pares de primos mais
  proximos do que parecia acessivel ha algumas decadas, embora a Conjectura dos
  Primos Gemeos siga aberta.

## O produto de Mertens e a ideia por tras de `total_inf`

O projeto usa o produto

`prod_{p <= x} (1 - 1/p)`.

Esse produto mede, de certa forma, a fracao de inteiros que "escapa" da
divisibilidade pelos primos ate `x`. O complemento dessa quantidade e

`total_inf(x) = 1 - prod_{p <= x} (1 - 1/p)`.

Pelo teorema de Mertens,

`prod_{p <= x} (1 - 1/p) ~ e^-gamma / ln(x)`,

entao

`total_inf(x) ~ 1 - e^-gamma / ln(x)`.

Consequencias para a visualizacao do projeto:

- `total_inf(x)` cresce com `x`;
- o crescimento e lento, porque depende de `1 / ln(x)`;
- o limite assintotico e `1`.

## Onde a teoria encosta na pratica

Mesmo resultados teoricos profundos acabam guiando algoritmos:

- a densidade aproximada `1 / ln(x)` ajuda a estimar quantas tentativas sao
  necessarias para encontrar um primo grande;
- formulas assintoticas ajudam a validar simulacoes e tabelas;
- congruencias e estrutura modular reduzem muito o espaco de busca.
