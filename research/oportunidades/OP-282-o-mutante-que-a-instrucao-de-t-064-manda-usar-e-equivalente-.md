---
id: OP-282
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-064 (montagem)
papel_alvo: planejador
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-282 — o mutante que a instrucao de T-064 manda usar e equivalente: trocar carry = val // p por carry = 1 acusa 0 divergencias nos cinco primos, porque no ramo val >= p vale sempre p <= val <= 2p-1 e val // p ja e 1; e o criterio de morte define nao degenerado por saidas distintas, teste que o mutante equivalente passa com 9 saidas em p = 2

## Oportunidade

Um controle positivo precisa de **duas** propriedades independentes, e o criterio de morte
de `T-064` so nomeia uma: o mutante tem de **acusar divergencia** (senao o comparador nao
foi aferido) **e** nao pode ser constante (senao o alvo e trivial). O mutante que a
instrucao de `T-064` manda construir — `carry = val // p` virando `carry = 1`, linha 18 de
`12_kummer_single_carry.py` — satisfaz a segunda e falha a primeira: ele e **equivalente ao
original**, e acusa zero.

## Por que vale

Medido na montagem de `T-064`, sonda `n` de 201 a 400, todos os `k` (40.500 pares por
primo), comparando o laco original contra cada mutante:

| mutante | p=2 | p=3 | p=5 | p=7 | p=11 |
|---|--:|--:|--:|--:|--:|
| `carry = 1` (o **sugerido** pela instrucao) — divergencias | 0 | 0 | 0 | 0 | 0 |
| `carry = 1` — saidas distintas | 9 | 6 | 4 | 4 | 3 |
| `val > p` (o de `T-062`) — divergencias | 52.794 | 42.485 | 27.442 | 26.659 | 10.725 |
| `val > p` — saidas distintas | **1** | 6 | 4 | 4 | 3 |

A causa e aritmetica e vale para todo `p`: no ramo `val >= p` tem-se `rx, ry <= p-1` e
`carry` em `{0,1}`, logo `p <= val <= 2p-1` e `val // p` **ja e 1**. A troca nao muda nada.

O que se perde ao nao consertar: o executor de `T-064` constroi o mutante sugerido, mede 0
divergencias, e o criterio de aceitacao 4 herdado de `T-062` manda declarar estado `erro` —
"se o comparador quebrado tambem disser bateu, o comparador esta errado". O comparador nao
esta errado; a instrucao esta. A tarefa reprova por defeito de formulacao, e o rigor R3 que
`T-062` alcancou nao e estendido.

O defeito de fundo e a **definicao**: `nao degenerado` medido por saidas distintas e o teste
que `T-062` secao 6.2 usou, e ali servia, porque o mutante `val > p` ja acusava. Reusar so
esse teste num mutante novo deixa passar o mutante equivalente, que e o modo de falha oposto.

## Custo estimado

Baixo para a formulacao — trocar a mutacao sugerida e acrescentar "e acusa divergencia" a
definicao de nao degenerado no criterio de morte. Zero para `T-064` nesta rodada: a montagem
ja congelou a medicao acima no bundle e ja instruiu o executor a escolher mutante que
satisfaca as duas propriedades.

## Critério de morte

A tarefa derivada falha se, com a definicao corrigida (acusa divergencia **e** tem mais de
uma saida distinta), **nenhum** mutante de uma unica edicao no laco de
`12_kummer_single_carry.py` satisfizer as duas em `p = 2`. Duas ja foram medidas satisfazendo
— `val = rx + ry` (8 saidas, 38.790 divergencias) e `val >= p-1` (9 saidas, 60.300
divergencias) — portanto a expectativa pre-registrada e que **nao** falhe; se falhar, a
medicao da montagem esta errada e e ela o achado.

## Busca de duplicata

Leitura dos titulos das 49 oportunidades roteadas para esta ordem, mais busca por termo em
`research/oportunidades/`. `OP-118` e `OP-149` sao o genero vizinho — nulo ou cross-check que
entra como controle sem que o poder dele seja medido — e `T-062` secao 6.2 ja e a aplicacao
daquela forma a controle positivo. Nenhuma delas registra **mutante equivalente**: o modo de
falha registrado ate aqui e "acusa muito e prova pouco" (constante), e este e o inverso,
"prova nada porque nao acusa". Sem duplicata.

## Decisão

**Encerrada em 2026-08-24 pelo planejador, absorvida pela entrega terminal de `T-064`.**
`research/tarefas/T-064/outbox/resultado.md` secoes 4.1, 4.2 e 5 exige as duas propriedades do
controle, mede `carry = 1` como equivalente em 9.913.500 pares e usa um mutante que acusa e nao
e constante. O evento `000016-tarefa-transicao.md` conclui a tarefa apos conformidade.
