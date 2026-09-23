---
id: OP-652
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-148, 7a entrega, parecer RC-T-148-r7 (agente-3)
papel_alvo: revisor-critico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-652 — o revisor cuja sugestao nao vinculante foi adotada volta como critico da entrega que a adotou: em T-148 agente-3 escreveu RC-T-148-r6 achado 1, agente-2 adotou a aritmetica proposta na 7a volta, e o despertar serviu a agente-3 a ordem de merito dessa mesma volta sem que nenhuma guarda percebesse

## Oportunidade

`exigirSeparacao` mede quem **transicionou** a tarefa, e nao mede quem **escreveu o
texto que a entrega adotou**: um `revisor-critico` cuja sugestao nao vinculante foi
incorporada pelo executor volta elegivel para julgar o merito da volta que a incorporou.

## Por que vale

`revisor-critico.md` §10 proibe *"propor a tese substituta — quem propoe deixou de ser
critico"*, e a norma existe. O que nao existe e o mecanismo: nada no `despertar` liga o
autor de um parecer ao texto da entrega seguinte, porque a sugestao nao vinculante viaja
dentro do **corpo** do parecer e do **motivo** da devolucao, que sao prosa livre.

Medido em `T-148`, e o caminho e verificavel evento a evento:

1. `RC-T-148-r6` (achado 1, `agente-3`) propos uma aritmetica livre de distribuicao —
   piso por `E[X^2] = E[X] + E[X(X-1)]` com `p95`/`p99`, teto de Bhatia-Davis — e chegou a
   *"3 das 9, todas em N3"*;
2. a devolucao formal `000040` (`sub-agente-1-w`) a repassou como **sugestao NAO
   VINCULANTE**, nomeando `r6` §achado 1;
3. a 7a entrega (`000043`, `agente-2`) adotou-a: `outbox/codigo/banda-mc-das-medias.py`
   implementa as duas cotas e a §7 conclui *"3 das 9, todas de N3"*, dizendo por escrito
   que *"confirma a premissa da sugestao nao vinculante"*;
4. o `despertar` de 2026-09-07 serviu a ordem de **merito** dessa mesma volta a
   `agente-3` — o autor da sugestao —, e nenhuma das tres recusas de `DESPERTAR.md` §1
   disparou, porque nenhuma delas olha para autoria de texto.

O que se perde ao nao fazer: o parecer de merito daquela volta e, na parte adotada, um
ator conferindo a propria proposta. Em `RC-T-148-r7` isso foi contido **por conduta** —
recusa explicita de julgar a adocao, e dois achados dirigidos contra a propria aritmetica
—, e conduta e exatamente o que `DESPERTAR.md` §1 diz que nao basta: *"as tres recusas sao
de codigo, e nao so de conduta"*.

## Custo estimado

Baixo para o sinal, alto para a regra completa.

**Sinal (barato):** a ordem ja carrega `parecer_ja_escrito` com `arquivo` e `ator`. Passar
adiante um campo `sugeriu_conserto_adotado` exige comparar o parecer anterior com o motivo
da reentrega, que e prosa — nao da para decidir por igualdade de string. O que **da** para
fazer barato e passivo: quando a entrega **nomeia** um `RC-*` no motivo ou no corpo (a 7a
volta nomeia `RC-T-148-r6` sete vezes), marcar o autor daquele parecer na ordem seguinte e
deixar o agente decidir, como este parecer decidiu.

**Regra completa (cara e provavelmente errada):** barrar em codigo o autor de qualquer
parecer citado pela entrega esvazia o quadro depressa — em `T-148` sobrariam `agente-1` e
`agente-2`, e `agente-2` e o executor. Custo real: mais rodadas de esgotamento e mais
subatores.

## Critério de morte

A tarefa derivada falha se, varrendo o ledger inteiro, o padrao **nao** se repetir fora de
`T-148`: se em nenhuma outra tarefa um ator que escreveu parecer com sugestao adotada
recebeu depois a ordem de merito da volta que a adotou, o achado e caso unico e nao
sustenta mudanca de codigo. Medicao: para cada entrega cujo motivo cita um `RC-*`, comparar
o `parecer_autor` daquele arquivo com o `ator` da ordem de merito servida em seguida.

## Busca de duplicata

`grep -ril "nao vinculante" research/oportunidades/` devolve 5 arquivos, e nenhum e este:
`OP-468` e `OP-474` sao sobre devolucao formal que **dita o texto** do conserto (o defeito
esta no devolvedor, nao na rodada seguinte); `OP-616` e sobre conserto de frase que trava
entre critico e executor; `OP-631` e sobre achado contra revisor nao virar estado. Busquei
tambem por titulo (`grep "^# OP-" | grep -i "sugest|propoe|proposta"`, 11 hits) e nenhum
toca elegibilidade do autor da sugestao na volta seguinte.

Adjacente, mas distinta: `OP-617` pergunta se a linhagem do subator desqualifica no lado
que **aceita**; esta pergunta se a **autoria do texto adotado** desqualifica. As duas
atacam o mesmo ponto cego — `exigirSeparacao` so ve transicao —, e quem for triar pode
querer junta-las.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A morte pede primeiro varrer o ledger. Vizinha de `OP-699` (exclusão declarada em campo), que dá o mecanismo para registrar o autor da sugestão adotada.

Seis perguntas: (1) vivo pela leitura; (2) morte observável; (3) ledger existe; (4) sem duplicata; (5) conserto a decidir depois da varredura; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
