---
id: OP-946
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-272 (revisao critica, critico-T272-s1)
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# OP-946 — Bloqueios: tarefas que passaram por bloqueada carregam 42% das transicoes e 44% das rodadas (T-272)

## Oportunidade

Classificar por tipo de causa as 138 entradas em `bloqueada` (96 de 271 tarefas) e dizer se alguma causa com >= 20 entradas tem conserto de ferramenta ou de norma, partindo do estrato mais recente (T >= 200), porque as horas de bloqueio estao concentradas em tarefas antigas.

## Por que vale

Medido por mim em T-272 (scripts do scratchpad, reproduziveis a partir dos eventos): as 96 tarefas que passaram por bloqueada carregam 953 das 2161 rodadas de agente (44,1%; rodada = corrida de eventos do mesmo ator com intervalo <= 300 s) e 42,22% das transicoes (RES-T-272 sec. 3); as rodadas que ENTRAM em ou SAEM de bloqueada sao 246 (11,4%), contra 42 evitaveis por A e 7 a 15 por B. Em horas das 199 concluidas, bloqueada e 41,8% a 47,7% (a conta do cientista e a minha divergem por tratamento de reescopo); 32% dessas horas vem de 5 tarefas antigas (T-080, T-082, T-072, T-089, T-119) e, em T-201..T-271, so 8 de 60 concluidas passaram por bloqueada. As candidatas A-G mexem em menos de 12% das horas e em 1% a 2% das rodadas; esta e a maior parcela medida do custo e nao tem dono.

## Custo estimado

Uma tarefa de pesquisa: ler o motivo das 138 entradas (rotulo por causa, codificacao registrada antes de contar), estratificar por era (T < 120, 121-200, > 200). Barata em ferramenta (leitura de eventos); cara em leitura (138 motivos longos).

## Critério de morte

Morre se, classificados os 138 bloqueios por causa, nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel; ou se, restrito a T >= 200, o total de entradas em bloqueada for menor que 20 (o estrato recente nao tem massa).

## Busca de duplicata

Origem: RES-T-272 sec. 3 e proposta 5 do executor. Retrospectivas de bloqueio ja existem (ver bloqueios em revisao-critica.js bloqueios); a duplicata nao foi conferida com controle positivo, a triagem confere.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
