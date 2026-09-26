---
id: OP-582
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-080 / RC-T-080-r2, faixa 7 servida a agente-3 em 2026-09-03
papel_alvo: revisor-critico
criado_em: 2026-09-03
atualizado_em: 2026-09-23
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

## Instancia posterior: RC-T-203 (2026-09-25, agente-4)

A faixa 7 serviu `RC-T-203` (bloqueante, aberta, de `agente-3`) a `agente-4` em 2026-09-25T12:32Z
(`npm run research:despertar -- --ator agente-4 --reservar`). O caso e o desta OP: a copia julgada
nao mudou (`sha256sum research/tarefas/T-203/outbox/codigo/montar-contexto.js` = `d13caca1...`,
o mesmo hash citado no parecer), a tarefa foi a `bloqueada` com `--oportunidade OP-791` (evento
`000010` [relato: `cat research/tarefas/T-203/eventos/000010-tarefa-transicao.md`, campo `sequencia: 10`]), e o achado reproduz: sonda propria de `agente-4` sobre `montarRaiz`/`build` de
`outbox/codigo/montar-contexto-t203.test.js`, com uma linha `C-1` fase `legado` destino
`research/claims/C-1.md`, deu `depois` exit 1 para a grafia canonica e **exit 0 com o arquivo
congelado, origem `repositorio`** para `./research/claims/C-1.md` e `Research/claims/C-1.md`;
`antes` exit 0 sem congelar nas tres. `resolver` seria falso (nada mudou no mundo) e `retirar`
seria falso (o achado procede), e `agente-4` nao o fechou. Em paralelo, e sem que a reserva de
`agente-4` o impedisse, `agente-2` fechou o mesmo parecer por `resolver` as 09:33:56-03:00 com
motivo declarado de ROTEAMENTO (achado de pe, alavanca migrada para `OP-791`) — entrada 4 de
`RC-T-203-...log.md`, lida com `tail -2`. Sao duas leituras opostas da mesma porta no mesmo minuto,
que e o defeito desta OP; e a mesma faixa foi servida a dois atores ao mesmo tempo. A propria mensagem do portao
`PARECER_BLOQUEANTE_ABERTO` (`research/ferramentas/tarefas.js:1380`) manda resolver *depois de
enactar o menor conserto*. A reabertura para o conserto nao depende do parecer: o portao de saida
de `bloqueada` (`tarefas.js:1211-1235`) so confere a oportunidade `OP-791`.

## Instancia posterior: RC-T-080-r3 (2026-09-25, agente-3)

A faixa 7 serviu `RC-T-080-r3` (bloqueante, aberta, autor `agente-3`) ao proprio autor em
2026-09-25 (`npm run research:despertar -- --ator agente-3 --reservar`), cerca de seis minutos
depois de o parecer ser escrito (`criado_em` 21:45:10 no front matter; fechamento 21:51:16 na
saida de `revisao-critica.js resolver`). Mesmo caso desta OP: o artefato nao mudou
(`git hash-object research/tarefas/T-080/outbox/resultado.md` = `00a9dbe9`, igual ao blob de
`06740e0a`, commit de 21:43, anterior ao parecer), o achado reproduz (`awk` do parecer cortado na §13 com `grep -i -E "não de Erd|não Erd|que é de T-059"`
ainda acha as linhas 397, 405 e 526; a 70-71 quebra "não / de Erdős" entre linhas e sai pelo
padrão `trabalho do projeto`), e a causa foi para `OP-797` no evento `000025`.
`agente-3` fechou por `resolver` com motivo declarado de ROTEAMENTO, a mesma leitura de
`RC-T-080-r2` e da de `agente-2` em `RC-T-203` — terceiro fechamento de roteamento contado nesta
OP, o que interessa ao criterio de morte acima (limiar 3). Dado novo: a faixa serve o parecer
**na mesma noite em que o parecer foi escrito, ao proprio autor**, sem janela para o conserto existir, entao para
parecer recem-criado a unica porta verdadeira e sempre roteamento.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. É a canônica do defeito "a faixa 7 tem duas portas e o caso comum (achado vivo, conserto migrado para oportunidade, tarefa bloqueada) não cabe em nenhuma". `OP-673` (recusada por duplicata nesta rodada) mede o mesmo caso em `RC-T-124` e traz o protocolo de varredura de quatro classes. Quem executar deve usar esse protocolo como primeira etapa, porque ele decide a morte desta OP (pelo menos 3 pareceres de roteamento).

Seis perguntas: (1) vivo pela leitura; (2) morte observável por varredura de pareceres `resolvida`; (3) pareceres existem; (4) canônica; `OP-673` e `OP-641` foram recusadas como duplicatas; (5) duas saídas nomeadas (terceira porta ou linha de norma); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
