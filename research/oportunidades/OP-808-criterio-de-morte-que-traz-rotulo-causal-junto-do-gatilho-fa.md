---
id: OP-808
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: recusada
origem: T-106 / RES-T-106 secao 13.7 (transferencia), encaminhada por RC-T-106-r2
papel_alvo: diretor
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# OP-808 — criterio de morte que traz rotulo causal junto do gatilho faz o rotulo ser herdado como diagnostico sem medicao (caso medido: T-106, 'falha por falta de dado'); grep -h '^criterio_de_morte:' research/tarefas/*/tarefa.md casa 'falha por |falhou por |porque ' em 37 de 172 linhas, candidatas nao lidas uma a uma

## Oportunidade

Hipotese (da resposta de transferencia de `RES-T-106` secao 13.7, do executor): quando um `criterio_de_morte` traz, alem do gatilho mensuravel, um ROTULO causal (*"falha por X"*), o rotulo e herdado como diagnostico no resultado sem ter sido medido. Falseavel: ler as candidatas e contar em quantas o resultado repete o rotulo como causa.

## Por que vale

Caso medido: `T-106`. O criterio dizia *"falha por falta de dado"*; a entrega de 2026-08-25 repetiu o rotulo como causa, `RC-T-106` a bloqueou, e a troca custou uma segunda volta inteira (eventos `000011` a `000017`) — que por sua vez trocou o rotulo por outro mecanismo mais especifico que a medicao (`RC-T-106-r2`, achado 1). `grep -h '^criterio_de_morte:' research/tarefas/*/tarefa.md` devolve 172 linhas; 37 casam `falha por |falhou por |porque ` (`grep -c -i`). O que se perde ao nao fazer: cada uma dessas pode repetir o ciclo.

## Custo estimado

Baixo: leitura das 37 linhas e, nas que tiverem resultado entregue, da secao de veredito. Nao medido. O que encarece e separar rotulo causal de simples conjuncao — o `grep` e literal e casa as duas coisas.

## Critério de morte

Se, lidas as 37, nenhuma alem de `T-106` tiver resultado que repete o rotulo do criterio como causa sem medicao propria, a estrutura nao transfere e a tarefa derivada falha. Risco de falsa analogia declarado pelo executor: alto onde o rotulo e de fato a unica causa possivel do gatilho.

## Busca de duplicata

`grep -il "rotulo causal" research/oportunidades/*.md` (com e sem acento) nao devolveu arquivo nenhum em 2026-10-02T13:28Z, antes da criacao desta. Busca literal por um termo so; nao varri por sinonimo.

## Decisão

**Recusada pelo planejador em 2026-10-02 por `planejador-g1`**. O dono pode reverter.

**Duas respostas negativas.** (4) A anatomia já foi registrada e consertada na norma: `grep -n 'OP-455' research/governanca/papeis/planejador.md` devolve a regra da seção 5 — *não embuta mecanismo junto do gatilho observável* —, medida em `T-074`; `OP-455` está `encerrada` (`grep -m1 '^estado:'`). `T-106` é segunda instância da mesma classe, não classe nova. (5) Depois de ler as 37 linhas não há conserto nomeado: critério de tarefa já criada só muda por reescopo do `diretor`, caso a caso, e 19 das tarefas do acervo estão `falhou` e 131 `concluida` (`listTasks`, 2026-10-02), onde não há o que reescopar.

O número da OP foi reconferido só em parte: `grep -h '^criterio_de_morte:' research/tarefas/*/tarefa.md` não foi recontado pelo planejador. Reabrir se alguém mostrar tarefa **viva** cujo critério traz rótulo causal — aí o ato é reescopo dela, com a OP apontando qual.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
