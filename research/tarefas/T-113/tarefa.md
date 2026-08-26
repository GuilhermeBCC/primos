---
id: T-113
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-113
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se sobre as duas grades de `RES-T-107` secao 3 a ordenacao de `Q` restrita aos `W` que `C2` admite (cobertura mediana <= 0,50) for identica a ordenacao de `Q` sobre os sete `W`, entao `C2` nao filtra nada em cima de `Q` e a pergunta nao existe — a tarefa **falha** por medir uma interacao que nao ha.
criado_em: 2026-08-26T10:26:25.214Z
atualizado_em: 2026-08-26T11:53:05.339Z
---

# T-113 — reconciliar Q(W) com o criterio C2 de cobertura, porque Q sozinha promove a janela cumulativa

## Objetivo

`RES-T-107` secao 7.1 mede que `Q` sobe `W = 10d` do posto 5 para o posto 3 na grade primaria e do 5 para o 3 na secundaria, e `RES-T-106` secao 4 mede a cobertura mediana de `W = 10d` em 0,871, que o criterio `C2` daquela entrega reprova por ser "a cumulativa com outro nome"; decidir, com criterio declarado antes, se `C2` continua sendo um filtro separado de `Q` ou se a admissibilidade por cobertura deve entrar na propria definicao da estatistica de selecao.

## Instrucoes

Proposta pelo executor de T-107, confirmada por agente-2. Motivo declarado: medido em `RES-T-107` secao 7.1: a serie de `10d` na grade primaria e `17,7 / 15,2 / 15,7 / 7,2 / 7,3`, dois patamares separados pela troca de gargalo que `RES-T-072` secao 9.1 datou em `2026-08-22T16:00Z`, e `Q` le corretamente a distancia entre patamares como dispersao interior enquanto `A` a diluia contra o extremo. O ganho concreto: hoje `RES-T-107` secao 10 item 4 declara, como limitacao, que `Q` sozinha nao seleciona `W` — e uma limitacao escrita em prosa que nenhum criterio executavel captura, e quem trocar `C3` por `Q` sem ler essa linha seleciona a cumulativa. O que se perde ao nao fazer: a candidata entra em uso com um modo de falha conhecido e nao codificado, que e a mesma anatomia de `RC-T-106` achado 5 (um `C1` apresentado como parcimonia cujo efeito medido e inercia). Nao e duplicata da proposta anterior: aquela mede invariancia a **forma da grandeza**, esta mede interacao com o **filtro de admissibilidade**. CRITERIO DE MORTE: se sobre as duas grades de `RES-T-107` secao 3 a ordenacao de `Q` restrita aos `W` que `C2` admite (cobertura mediana <= 0,50) for identica a ordenacao de `Q` sobre os sete `W`, entao `C2` nao filtra nada em cima de `Q` e a pergunta nao existe — a tarefa **falha** por medir uma interacao que nao ha. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
