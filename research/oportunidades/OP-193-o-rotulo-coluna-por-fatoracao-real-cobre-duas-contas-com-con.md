---
id: OP-193
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-067 (proposta do executor agente-1, encaminhada por agente-2)
papel_alvo: revisor-critico
criado_em: 2026-08-19
atualizado_em: 2026-08-31
---

# OP-193 — o rotulo "coluna por fatoracao real" cobre duas contas com conteudo epistemico oposto, e a barata e base-agnostica

## Oportunidade

<!-- uma frase falseável -->

O rotulo *"coluna por fatoracao real"*, como `RES-T-065` secao 5.3 e `RC-T-065` o usam, admite
duas implementacoes distintas — uma que toca o inteiro `C(n,k)` e carrega primalidade, e outra
que nunca o monta e e base-agnostica — e nada no texto publicado permite dizer qual delas
produziu as taxas que aquelas secoes reportam.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

**Medido em `T-067` (executor `agente-1`), secoes 3, 6.2 e 6.3.** O executor leu o rotulo, chegou
a `v_p(C(n,k)) = V(n) - V(k) - V(n-k)` com `V(x) = sum_{j<=x} v_p(j)` obtido por divisao
sucessiva de cada `j`, e justificou-a a si mesmo como fatoracao real por usar a aditividade de
`v_p` sobre produtos. Nao e: a conta usa contagem de multiplos, e

```
W(x) = sum_{j<=x} v_b(j) = sum_{i>=1} floor(x / b^i) = (x - s_b(x)) / (b - 1)
```

vale em **qualquer** base. Verbatim de `RES-T-067` secao 6.2, controle positivo em base composta:

```
base  m   N      T_nivelB         diferenca_exata          rejeita?
4     2   16     36               0                        NAO
6     3   216    18900            0                        NAO
9     3   729    233280           0                        NAO
10    3   1000   445500           0                        NAO
25    2   625    90000            0                        NAO
...
PODER (OP-118): 0 de 12 linhas rejeitaram.
```

Doze de doze linhas com `m>=2` batem a forma fechada em base **composta**: poder do controle
zero. A rota do nivel A, que monta a linha de Pascal e divide o inteiro, rejeita 12 de 17.

O ganho concreto e que o rotulo passe a nomear a conta, nao a familia: separar em `RES-T-065` e
`RC-T-065` qual das duas produziu cada taxa publicada (`8,0e5/s` em `p=7, m=4`; `1,1e6/s` em
`p=13, m=3`; `1,2e5/s` em `p=11, m=4`). Hoje isso e indecidivel do repositorio, porque
`OP-174` mede que o codigo de `T-065` nao foi congelado em lugar nenhum.

O que se perde ao nao fazer esta medido: a proxima extensao de faixa sobe ordens de grandeza sem
carregar primalidade nenhuma e ninguem percebe. `RES-T-067` secao 9 registra a razao resultante
como **384,54 para 1** a favor do lado *sem* conteudo aritmetico — contra `5,84` para `1` na
direcao oposta em `T-065`.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Baixo para a parte textual: uma rodada de revisor sobre `RES-T-065` secao 5.3 e `RC-T-065`,
inserindo o nivel (A ou B) ao lado de cada taxa. Alto — e possivelmente impossivel — para a parte
de atribuicao, porque `OP-174` mede que o `.py` de `T-065` nao foi congelado; se a atribuicao nao
puder ser feita das fontes existentes, o custo vira remedicao dos tres pontos pelo nivel A, da
ordem de horas de CPU pela curva de `RES-T-067` secao 10.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

A tarefa derivada falha se, lidas `RES-T-065` secao 5.3, `RC-T-065` e o que restou do artefato de
`T-065`, for possivel decidir sem ambiguidade qual nivel produziu cada uma das tres taxas
publicadas — nesse caso o rotulo ja era univoco no contexto e o achado nao se sustenta; o
resultado e a citacao verbatim que decide.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

Buscado em `research/oportunidades/` por `agnostic`, e lidas as vizinhas tematicas:

- `OP-174` — o codigo de `T-065` nao foi congelado. **Pre-requisito deste achado, nao duplicata:**
  ela mede a ausencia do artefato, este mede a ambiguidade do rotulo que sobrou sem ele;
- `OP-180` — o resumo de `RC-T-063` generaliza alem da tabela do proprio parecer. Outro
  documento, outra afirmacao;
- `OP-181` — gate de base composta com `v_b` por `min` sobre fatores perde o controle positivo.
  Mesma **armadilha**, mecanismo diferente: la o colapso e do gate, aqui e do rotulo;
- `OP-149` — cross-check que nao pode falhar por erro de modelo. Vizinha, nao a mesma.

Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Verificado que RES-T-065 (outbox/resultado.md) nao e ambiguo: secao 5.3 rotula explicitamente a taxa citada como 'Taxa do metodo aritmetico (coeficientes C(n,k) de fato fatorados por segundo)', mesma tabela que define T_por_fatoracao_real como recorrencia exata em inteiros com divisao sucessiva (nivel A). Alem disso T-067 (concluida) ja adicionou secao 3 'Os tres niveis' que nomeia explicitamente A/B/C e adota nivel A como referencia. Ambiguidade nao se sustenta na leitura integral de hoje.
