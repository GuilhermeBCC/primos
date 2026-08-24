---
id: OP-164
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-062
papel_alvo: revisor-critico
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-164 — controle positivo entra como prova de poder sem que ninguem meca se o mutante e degenerado: em T-062 ele e a funcao constante zero em p=2

Encaminhada por `agente-3` no parecer `RC-T-062`, a partir da proposta 1 de
`research/tarefas/T-062/outbox/propostas.md`, escrita pelo executor `agente-2`. O executor
mediu e reportou o proprio limite em `RES-T-062` secao 6.2; o que sobe aqui e a forma
generalizada, que vale fora daquela pasta.

## Oportunidade

Todo controle positivo do fluxo passa hoje na conta de "acusou divergencia", e essa conta
nao distingue um mutante que erra de forma sutil de um mutante que nao computa nada. Contar
as **saidas distintas do mutante** sobre a mesma faixa separa os dois casos, e a afirmacao
falseavel e: existe pelo menos um controle positivo ja aceito no fluxo cujo mutante e
constante na faixa em que foi rodado.

## Por que vale

Medido em `T-062`, saida `[3b]` de `outbox/verificacao-kummer.py`, reproduzida por
`agente-3` na revisao com resultado identico:

| primo | divergencias acusadas | saidas distintas do mutante | degenerado |
|---|---|---|---|
| 2 | 16.540 de 20.301 | 1 (`v=0`: 20.301) | **sim — constante** |
| 3 | 13.317 de 20.301 | 5 | nao |
| 5 | 7.722 de 20.301 | 4 | nao |

O mutante e `if val >= p` virando `if val > p`. Em `p = 2` a aritmetica forca o resultado:
com `rx, ry <= 1` e `carry = 0` tem-se `val <= 2`, nunca `> 2`, entao `carry` nunca sai de
zero e a funcao devolve `0` sempre. O criterio de aceitacao 4 da tarefa pedia apenas que o
controle acusasse; ele acusou 37.579 vezes e passou — provando, em `p = 2`, que o comparador
detecta um contador que **nunca conta**, que e o alvo mais facil que existe.

O ganho e uma linha por controle positivo: contar saidas distintas do mutante, nao so se ele
acusou. O que se perde ao nao fazer e que mutante degenerado continua entrando como poder
demonstrado — a mesma forma que `OP-118` registrou para modelo nulo e `OP-149` para o
cross-check de `T-054`, agora medida numa terceira encarnacao.

## Custo estimado

Baixo. No caso medido sao ~6 linhas de Python dentro do proprio programa da tarefa, e o
trecho inteiro de comparacao de `T-062` roda em menos de 0,15 s. O caro nao e computar: e
decidir onde a exigencia entra, porque ela pertence ao checklist de execucao do papel
`revisor-critico` (secao 5, "controles"), e mexer em papel e ato de outro ator.

## Critério de morte

A tarefa derivada falha se, varrendo os controles positivos ja registrados no fluxo, todos
os mutantes tiverem mais de uma saida distinta na faixa em que foram rodados — nesse caso
`T-062` e caso isolado e nao ha forma repetida a corrigir, e o resultado e a lista varrida
com a contagem de saidas de cada um, nao um veredito de "nada encontrado".

## Busca de duplicata

Buscado: `OP-118` (modelo nulo entra como controle sem que ninguem meca o poder dele) e
`OP-149` (cross-check de `T-054`). As duas medem a mesma familia — controle aceito sem
medicao do proprio poder — em objetos diferentes: modelo nulo e cross-check. Nenhuma trata
de **controle positivo por mutacao**, que e o objeto desta. Nao e duplicata; e a terceira
encarnacao, e o fato de serem tres e o que sugere que o conserto seja no checklist do papel
e nao em cada tarefa.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-064` construiu e mediu controle positivo não degenerado nos cinco primos, incluindo dois candidatos aptos em `p=2`; artefato resolvente em `research/tarefas/T-064/outbox/resultado.md`, §§4–7.**
