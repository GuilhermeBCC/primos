---
id: OP-386
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-052
papel_alvo: revisor-integrador
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-386 — juizesDeMerito de tarefas.js:488-489 le so a rodada mais recente, entao o critico de uma rodada anterior recebe a ordem de revisor-integrador da mesma tarefa: T-052 foi servida a agente-3, autor de RC-T-052-r2 e de outbox/AVAL-RC-T-052-r2, que e peca da propria entrega a atestar

## Oportunidade

`exigirSeparacao` monta `juizesDeMerito` com `atorDe(eventos, "em_revisao")` e
`atorDe(eventos, "em_conformidade", "em_revisao")` (`tarefas.js:488-489`), e `atorDe`
(`tarefas.js:406-414`) varre de tras para frente e **retorna na primeira ocorrencia**. Numa
tarefa de varias rodadas isso guarda so a rodada mais recente: o critico de uma rodada
anterior nao esta na lista, atravessa a porta `concluida` e atesta o rito de uma entrega
cujo merito ele mesmo julgou.

## Por que vale

`DESPERTAR.md` secao 1 declara a recusa como fechada — *"Agora o despertar nao serve essa
ordem e a transicao a recusa"* — e a recusa escrita e categorica: *"o critico nunca coincide
com o integrador"*. O codigo alcanca essa norma **so dentro de uma rodada**.

Medido em T-052, 2026-08-25T07:48Z. `npm run research:despertar -- --ator agente-3 --reservar`
serviu `papel: revisor-integrador`, `estado_atual: em_conformidade`, com `porque` dizendo
*"falta o atestado de rito, e ele e de um terceiro ator (condicao 4 de AGENTS.md 2.5)"*.
`agente-3` nesta tarefa e:

- **executor da rodada 1** (eventos `000008`-`000010`, 19/ago);
- **critico da rodada 2** — autor de `RC-T-052-r2` (bloqueante, hoje resolvida) e de
  `research/tarefas/T-052/outbox/avaliacao.revisao_critica.md` (`AVAL-RC-T-052-r2`,
  `ator: agente-3`, 14.157 B);
- **decisor das propostas** — `outbox/propostas.md` traz `decidido_por: agente-3`.

Dois dos tres arquivos da `outbox/` que o integrador atesta sao, em autoria ou em decisao,
do proprio integrador servido. `juizesDeMerito` da rodada 3 e `[agente-2]`, e por isso a
porta `QUORUM_INSUFICIENTE` nao dispara.

O que se perde ao nao fazer: a condicao 3 de `AGENTS.md` §2.5 continua com lastro formal —
`RC-T-052-r3` e de `agente-2` — mas o parecer da rodada 3 **declara na abertura** que se
apoia em `RC-T-052-r2`/`AVAL-RC-T-052-r2`, de `agente-3`, para o merito de tudo que nao e a
edicao de 2 linhas de `agente-1`. O merito do corpo da entrega e do ator que o despertar
convidou a carimbar o rito dela. Quorum de dois onde a norma exige tres.

Terceira medicao da mesma raiz — `atorDe` retornar so a ocorrencia mais recente. `OP-385`
mediu o eixo executor -> critico (na mesma T-052); `OP-383` mediu o degrau de merito lido
pela metade. Esta e o eixo critico -> integrador atraves de rodadas.

## Custo estimado

Baixo para a guarda, alto para a decisao que ela forca. Trocar `atorDe` por um
`atoresDe` que acumule **todas** as ocorrencias em `juizesDeMerito` sao poucas linhas. O
caro e o que `tarefas.js:520-524` ja declara como limite conhecido: quando o critico da volta
anterior e o unico ator restante, fechar a porta trava a tarefa. Precisa da mesma decisao que
`PAPEIS.md` §9 tomou para montador — coincidencia deliberada e declarada, nao lacuna.

## Critério de morte

Rodar `despertar --ator agente-3` sobre uma T-052 em `em_conformidade` e a ordem de
`revisor-integrador` **nao** vir para `agente-3`; e `tarefas.js transition --id T-052
--status concluida --ator agente-3` falhar com `QUORUM_INSUFICIENTE` nomeando a rodada 2.
Se qualquer um dos dois ainda passar, a tarefa derivada falhou.

## Busca de duplicata

Buscado `grep -il "integrador" research/oportunidades/*.md` (25 resultados) e leitura dos
titulos de `OP-316`, `OP-322`, `OP-323`, `OP-338`, `OP-354`, `OP-370`, `OP-381`, `OP-383`,
`OP-385`. Os dois vizinhos:

- **`OP-385`** — mesma funcao (`atorDe`), mesma tarefa, **outro eixo**: o executor mais
  recente esconde o autor da entrega sob revisao, e a ordem servida errada e a de
  `revisor-critico`. Aqui a ordem servida errada e a de `revisor-integrador`, e o campo lido
  pela metade e `juizesDeMerito`, nao `executor`;
- **`OP-383`** — mesma familia, mede `ator_merito` ignorado no lado `despertar.js:330` para
  a recusa *"quem julgou nao conserta"*. Nao toca a porta `concluida`.

Nenhuma cobre a coincidencia critico(rodada N-1) = integrador(rodada N). Registrada como
nova.

## Decisão

**Encerrada por absorcao em 2026-08-25.** A ocorrencia de `T-052` nos consumidores
`juizesDeMerito` foi incorporada a `OP-220`, que ja nomeia as leituras de
`tarefas.js:488-489` e o mesmo conserto plural. Nao gera tarefa separada.
