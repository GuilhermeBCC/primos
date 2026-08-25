---
id: OP-385
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-052 rodada 3
papel_alvo: revisor-critico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-385 — atorDe retorna so o executor mais recente, entao numa tarefa de varias rodadas o autor da entrega sob revisao recebe a ordem de revisor-critico: em T-052 a rodada 3 foi uma edicao de 2 linhas de agente-1 sobre o RES-T-052 de 31.253 B que agente-2 escreveu na rodada 2, e o despertar serviu revisor-critico de T-052 a agente-2

## Oportunidade

`atorDe` (`research/ferramentas/tarefas.js:406-414`) varre os eventos de tras para frente e
retorna **o primeiro** ator que casa com o degrau pedido, isto e, **so o mais recente**. A
guarda de julgamento de `exigirSeparacao` (`:477`) le o executor por
`atorDe(eventos, "resultado_entregue", "executando")`. Numa tarefa que passa por mais de uma
rodada de execucao, os executores das rodadas anteriores ficam invisiveis a guarda, e o
despertar pode servir `revisor-critico` ao autor do documento que esta sob revisao.

## Por que vale

Medido em `T-052`, 2026-08-25. A rodada 2 (evento `000018`, `agente-2`) escreveu
`outbox/resultado.md` inteiro — 31.253 B, as duas pecas destinadas a superficie canonica, a
retratacao e a contestacao. A rodada 3 (evento `000026`, `agente-1`) aplicou o menor conserto
de `RC-T-052-r2`: **2 insercoes e 2 delecoes num arquivo** (commit `3965756`), e nao produziu
documento novo — `resultado.md` continua se declarando "rodada 2" na linha 15 e no seu §12.
No despertar seguinte (evento `000027`) `agente-2` recebeu `revisor-critico` de `T-052`, com
`recusadas: []`: a guarda leu `agente-1` como executor e nao barrou.

O que se perde ao nao fazer: `revisor-critico.md` §10 declara que julgar o merito da propria
entrega e "a que o codigo impoe, e a que protege o parecer" — e aqui o codigo nao a impos. O
efeito nao e teorico: a mesma configuracao ja tinha aparecido na rodada 2, quando `agente-3`
(executor da rodada 1) critico a rodada 2 e declarou o conflito na abertura de
`RC-T-052-r2`. Duas ocorrencias na mesma tarefa, ambas sobrevivendo so porque o agente parou
a mao e declarou — que e o mesmo padrao que `DESPERTAR.md` §1 registra para as tres recusas
antes de elas virarem codigo.

Distinta das vizinhas: `OP-220` mede `atorDe` na cadeia critico/integrador da reentrada por
`devolvida`; `OP-241`, `OP-312`, `OP-322` e `OP-323` medem as guardas montador/executor
chaveadas no estado errado; `OP-383` mede o merito lido em um degrau so. Nenhuma mede o
executor de rodada anterior perdido pela busca de tras para frente.

## Custo estimado

Baixa, e o conserto e local: trocar a leitura pontual por acumulacao — todos os atores que
fecharam `executando -> resultado_entregue`, nao so o ultimo — e comparar o `ator` contra o
conjunto. O que a torna cara e a excecao legitima ja instalada em `:459-468`: o executor
original **pode** retomar por `devolvida -> reivindicada`, entao acumular sem cuidado
transforma a excecao da devolucao em travamento. O conserto tem de acumular na guarda de
**julgamento** sem tocar na de reentrada.

## Critério de morte

Construir uma tarefa com dois ciclos `executando -> resultado_entregue` de atores distintos e
pedir `resultado_entregue -> em_revisao` com o `--ator` do **primeiro** executor. Se a
transicao for recusada com `SEPARACAO_VIOLADA` no codigo de hoje, o defeito nao existe e esta
oportunidade morre.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rl "executor mais recente"` (0 arquivos),
`grep -rli "exigirsepara"` (20 arquivos, lidos os titulos dos 20) e `grep -rli "rodada
anterior"` (6 arquivos). Encontradas e lidas `OP-220`, `OP-221`, `OP-241`, `OP-302`,
`OP-312`, `OP-322`, `OP-323` e `OP-383`: todas abertas, nenhuma sobre o executor de rodada
anterior na guarda de julgamento. `OP-384` e do despertar servindo parecer velho, eixo
vizinho e nao este.

## Decisão

**Encerrada por absorcao em 2026-08-25.** A ocorrencia de `T-052` foi incorporada a
`OP-220`, causa-raiz anterior que ja exige substituir a leitura singular de `atorDe` pela
memoria plural entre rodadas. Nao gera tarefa nem linha de triagem separada.
