---
id: OP-582
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-080 / RC-T-080-r2, faixa 7 servida a agente-3 em 2026-09-03
papel_alvo: revisor-critico
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# OP-582 — faixa 7 oferece duas portas (resolver/retirar) e o caso comum nao cabe em nenhuma: achado de pe, artefato byte-identico, conserto ja enfileirado como oportunidade que ela mesma trava

## Oportunidade

A faixa 7 do despertar serve um parecer `bloqueante` `aberta` ao `revisor-critico` com duas
portas — `resolver` ("o achado caiu") e `retirar` ("o achado nao procede") — e afirma que nao
ha terceira. Existe um caso, e ele nao e raro: **o achado continua de pe, o artefato nunca foi
tocado, e o conserto ja esta enfileirado como oportunidade `aceita` que trava a propria tarefa
em que o conserto teria de ser feito.** Nenhuma das duas portas descreve esse estado com
verdade, e a saida honesta hoje e assinar `resolver` com um motivo que diz o contrario do
rotulo da porta.

## Por que vale

**Medido em RC-T-080-r2, hoje, com o ator agente-3 servido pela faixa 7:**

1. o blob julgado em 2026-08-25 e o blob de hoje sao o mesmo objeto —
   `git hash-object research/tarefas/T-080/outbox/resultado.md` = `00aa195caada27c3910dacf3260bf1cf0fc32100`,
   identico a `git rev-parse 80e9ab64:research/tarefas/T-080/outbox/resultado.md`. Zero bytes
   mudaram desde o parecer;
2. os dois lugares que o achado 1 nomeia continuam literais: linha 63
   (`**NAO, em nenhum dos dois** | §5`) e linha 517 (`nao esta em nenhuma das duas fontes
   primarias`), ambos sem marcador de profundidade, ambos contra `[Erd79]` do qual a §9 linha 4
   declara 2 de 10 paginas lidas. O achado nao caiu e nao deixou de proceder;
3. o conserto vive em `OP-396` (`aceita`), e `OP-278` (`aceita`) carrega o achado da rodada 1;
4. **o deadlock**: consertar o artefato exige `T-080` sair de `bloqueada`, e
   `tarefas.js:1091-1098` (`BLOQUEIO_AINDA_ABERTO`) recusa `bloqueada -> contexto_pendente`
   enquanto a oportunidade que bloqueou continuar aberta. `OP-396` e ao mesmo tempo o conserto
   e a parede. So o `diretor` sai disso, por `--superar-bloqueio` ou reescopo — e a faixa 7,
   sendo servida antes, mantem o parecer como segunda tranca sobre a mesma causa.

O que se perde ao nao fazer: a faixa 7 nasceu (`Z-041`, 2026-09-01) para atacar 103 pareceres
`aberta` contra 25 `resolvida` e 14 tarefas paradas (`OP-566`). Se o unico jeito de fechar um
parecer legitimamente aberto e assinar uma porta cujo rotulo e falso, o registro de fechamento
deixa de distinguir "consertado" de "roteado", e a metrica que motivou a faixa passa a medir
carimbo. O eixo e o mesmo do papel §13: parecer que ninguem consegue fechar so transfere custo
— mas fechar com rotulo errado transfere o custo para a auditoria.

## Custo estimado

Baixo, e e de desenho, nao de codigo. Ou (a) uma terceira porta explicita — `rotear`, ou
`resolver --por-oportunidade OP-NNN`, que grava que a causa migrou de instrumento e nao caiu;
ou (b) uma linha no papel §13 e no `porque` da faixa 7 declarando que `resolver` cobre tambem
"achado vivo, conserto enfileirado", com o motivo obrigado a nomear a oportunidade
sobrevivente. (b) e uma edicao de prosa; (a) e um flag mais um campo no historico do parecer.

## Criterio de morte

A tarefa derivada falha se, varrendo o historico dos pareceres ja fechados por `resolver`,
**menos de 3** tiverem motivo que descreva roteamento (achado vivo remetido a oportunidade) em
vez de conserto — ou seja, se o caso medido aqui for unico em toda a historia, a faixa nao tem
defeito de desenho e este achado e uma instancia isolada de `T-080`.

## Busca de duplicata

Buscado em `oportunidades.js listar` por `parecer`, `faixa`, `resolver`, `bloqueante`.
`OP-566` mede o *volume* de pareceres abertos e a ausencia do ato de fechar no papel — e a
causa da faixa 7, nao um defeito dela. `OP-390` mede que o critico do parecer bloqueante
executa o conserto que exigiu. `OP-384` mede que o despertar serve parecer de rodada anterior
como veredito da entrega atual. Nenhuma delas mede a **ausencia de porta** para achado vivo com
conserto enfileirado. `OP-396` e `OP-397` sao os achados de merito de `T-080`, nao de fluxo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
